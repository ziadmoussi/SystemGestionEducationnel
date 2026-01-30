package com.example.backend.authentification.security;

import com.example.backend.authentification.entity.Utilisateur;
import com.example.backend.authentification.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

/**
 * Service pour charger les détails utilisateur depuis la base de données
 * Module: Authentification
 */
@Service
@RequiredArgsConstructor
public class ServiceDetailsUtilisateur implements UserDetailsService {

        private final UtilisateurRepository utilisateurRepository;

        @Override
        public UserDetails loadUserByUsername(String nomUtilisateur) throws UsernameNotFoundException {
                Utilisateur utilisateur = utilisateurRepository.findByNomUtilisateur(nomUtilisateur)
                                .orElseThrow(() -> new UsernameNotFoundException(
                                                "Utilisateur non trouvé: " + nomUtilisateur));

                return org.springframework.security.core.userdetails.User.builder()
                                .username(utilisateur.getNomUtilisateur())
                                .password(utilisateur.getMotDePasse())
                                .authorities(
                                                Collections.singletonList(new SimpleGrantedAuthority(
                                                                "ROLE_" + utilisateur.getRole().name())))
                                .accountExpired(false)
                                .accountLocked(!utilisateur.getEstActif())
                                .credentialsExpired(false)
                                .disabled(!utilisateur.getEstActif())
                                .build();
        }
}
