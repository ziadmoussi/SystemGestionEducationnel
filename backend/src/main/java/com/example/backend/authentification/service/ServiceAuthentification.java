package com.example.backend.authentification.service;

import com.example.backend.authentification.dto.DemandeConnexion;
import com.example.backend.authentification.dto.ReponseConnexion;
import com.example.backend.authentification.entity.Utilisateur;
import com.example.backend.authentification.repository.UtilisateurRepository;
import com.example.backend.authentification.security.FournisseurTokenJwt;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.stereotype.Service;
import com.example.backend.authentification.entity.TokenReinitialisation;
import com.example.backend.authentification.repository.TokenReinitialisationRepository;
import com.example.backend.authentification.entity.HistoriqueConnexion;
import com.example.backend.authentification.repository.HistoriqueConnexionRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Service de gestion de l'authentification
 * Module: Authentification - Étape 1
 */
@Service
@RequiredArgsConstructor
public class ServiceAuthentification {

    private final AuthenticationManager gestionnaireAuthentification;
    private final UtilisateurRepository utilisateurRepository;
    private final FournisseurTokenJwt fournisseurTokenJwt;
    private final TokenReinitialisationRepository tokenReinitialisationRepository;
    private final ServiceEmail serviceEmail;
    private final PasswordEncoder passwordEncoder;
    private final HistoriqueConnexionRepository historiqueConnexionRepository;

    /**
     * Authentifier un utilisateur et générer un token JWT
     * 
     * @param demandeConnexion Informations de connexion
     * @return Réponse contenant le token et les infos utilisateur
     */
    public ReponseConnexion seConnecter(DemandeConnexion demandeConnexion) {
        // 1. Récupérer l'utilisateur (s'il existe) pour vérifier son statut
        Utilisateur utilisateur = utilisateurRepository.findByNomUtilisateur(demandeConnexion.getNomUtilisateur())
                .orElse(null);

        // 2. Vérifier si le compte est bloqué
        if (utilisateur != null && utilisateur.getDateDeblocage() != null) {
            if (utilisateur.getDateDeblocage().isAfter(LocalDateTime.now())) {
                String erreur = "Compte bloqué suite à trop de tentatives. Réessayez dans 15 minutes.";
                enregistrerLogConnexion(demandeConnexion.getNomUtilisateur(), "BLOQUE", erreur);
                throw new RuntimeException(erreur);
            } else {
                // Le temps de blocage est écoulé, on débloque
                utilisateur.setDateDeblocage(null);
                utilisateur.setTentativesEchouees(0);
                utilisateurRepository.save(utilisateur);
            }
        }

        try {
            // 3. Tenter l'authentification
            Authentication authentication = gestionnaireAuthentification.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            demandeConnexion.getNomUtilisateur(),
                            demandeConnexion.getMotDePasse()));

            // 4. Si succès : Réinitialiser les compteurs
            if (utilisateur != null) {
                utilisateur.setTentativesEchouees(0);
                utilisateur.setDateDeblocage(null);
                utilisateurRepository.save(utilisateur);
            }

            // Générer le token JWT (Récupération propre de l'utilisateur si nécessaire)
            if (utilisateur == null) {
                utilisateur = utilisateurRepository.findByNomUtilisateur(demandeConnexion.getNomUtilisateur())
                        .orElseThrow();
            }

            String token = fournisseurTokenJwt.genererToken(
                    utilisateur.getNomUtilisateur(),
                    utilisateur.getRole().name());

            // Enregistrer le log de succès
            enregistrerLogConnexion(utilisateur.getNomUtilisateur(), "SUCCES", null);

            // Retourner la réponse avec toutes les informations
            return new ReponseConnexion(
                    token,
                    utilisateur.getId(),
                    utilisateur.getNomUtilisateur(),
                    utilisateur.getEmail(),
                    utilisateur.getRole().name());

        } catch (AuthenticationException e) {
            // 5. Si échec : Gérer les tentatives
            if (utilisateur != null) {
                int nouvellesTentatives = utilisateur.getTentativesEchouees() + 1;
                utilisateur.setTentativesEchouees(nouvellesTentatives);

                if (nouvellesTentatives >= 3) {
                    utilisateur.setDateDeblocage(LocalDateTime.now().plusMinutes(15));
                    utilisateurRepository.save(utilisateur);

                    String erreur = "Compte bloqué (3 échecs). Réessayez dans 15 minutes.";
                    enregistrerLogConnexion(demandeConnexion.getNomUtilisateur(), "BLOCAGE", erreur);
                    throw new RuntimeException(erreur);
                } else {
                    utilisateurRepository.save(utilisateur);
                }
            }

            // Enregistrer le log d'échec standard en français
            enregistrerLogConnexion(demandeConnexion.getNomUtilisateur(), "ECHEC",
                    "Nom d'utilisateur ou mot de passe incorrect");
            throw new RuntimeException("Nom d'utilisateur ou mot de passe incorrect");
        }
    }

    private void enregistrerLogConnexion(String nomUtilisateur, String statut, String erreur) {
        try {
            HistoriqueConnexion log = HistoriqueConnexion.builder()
                    .nomUtilisateur(nomUtilisateur)
                    .statut(statut)
                    .dateConnexion(LocalDateTime.now())
                    .messageErreur(erreur)
                    .build();
            historiqueConnexionRepository.save(log);
        } catch (Exception e) {
            // Ne pas bloquer la connexion si le log échoue
            System.err.println("Erreur lors de l'enregistrement du log de connexion : " + e.getMessage());
        }
    }

    /**
     * Demander la réinitialisation du mot de passe
     */
    public void demanderReinitialisationMotDePasse(String email) {
        Utilisateur utilisateur = utilisateurRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Aucun compte associé à cet email."));

        // Générer un token unique
        String token = UUID.randomUUID().toString();

        // Sauvegarder le token
        TokenReinitialisation tokenReinitialisation = TokenReinitialisation.builder()
                .token(token)
                .utilisateur(utilisateur)
                .dateExpiration(LocalDateTime.now().plusHours(24))
                .build();

        tokenReinitialisationRepository.save(tokenReinitialisation);

        // Envoyer l'email
        serviceEmail.envoyerEmailReinitialisation(email, token);
    }

    /**
     * Réinitialiser le mot de passe avec le token
     */
    public void reinitialiserMotDePasse(String token, String nouveauMotDePasse) {
        TokenReinitialisation tokenReinitialisation = tokenReinitialisationRepository.findByToken(token)
                .orElseThrow(() -> new RuntimeException("Lien de réinitialisation invalide ou inexistant."));

        if (tokenReinitialisation.estExpire()) {
            throw new RuntimeException("Le lien de réinitialisation a expiré.");
        }

        Utilisateur utilisateur = tokenReinitialisation.getUtilisateur();
        utilisateur.setMotDePasse(passwordEncoder.encode(nouveauMotDePasse));
        utilisateurRepository.save(utilisateur);

        // Supprimer le token après utilisation
        tokenReinitialisationRepository.delete(tokenReinitialisation);
    }
}
