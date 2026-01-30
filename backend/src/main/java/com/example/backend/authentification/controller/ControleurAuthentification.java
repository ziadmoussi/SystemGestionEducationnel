package com.example.backend.authentification.controller;

import com.example.backend.authentification.dto.DemandeConnexion;
import com.example.backend.authentification.dto.ReponseConnexion;
import com.example.backend.authentification.service.ServiceAuthentification;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * Contrôleur pour la gestion de l'authentification
 * Module: Authentification
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174" }, allowCredentials = "true")
public class ControleurAuthentification {

    private final ServiceAuthentification serviceAuthentification;

    /**
     * Endpoint de test pour vérifier que l'API fonctionne
     */
    @GetMapping("/test")
    public ResponseEntity<Map<String, String>> test() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "API Backend fonctionne correctement!");
        response.put("timestamp", java.time.LocalDateTime.now().toString());
        return ResponseEntity.ok(response);
    }

    /**
     * Connexion utilisateur
     */
    @PostMapping("/connexion")
    public ResponseEntity<ReponseConnexion> connexion(@RequestBody DemandeConnexion demande) {
        try {
            ReponseConnexion reponse = serviceAuthentification.seConnecter(demande);
            return ResponseEntity.ok(reponse);
        } catch (Exception e) {
            // Log l'erreur pour le débogage
            System.err.println("Erreur de connexion: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    /**
     * Demande de réinitialisation de mot de passe
     */
    @PostMapping("/mot-de-passe-oublie")
    public ResponseEntity<Map<String, String>> motDePasseOublie(@RequestBody Map<String, String> demande) {
        String email = demande.get("email");
        serviceAuthentification.demanderReinitialisationMotDePasse(email);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Un email de réinitialisation a été envoyé");
        return ResponseEntity.ok(response);
    }

    /**
     * Réinitialisation du mot de passe
     */
    @PostMapping("/reinitialiser-mot-de-passe")
    public ResponseEntity<Map<String, String>> reinitialiserMotDePasse(@RequestBody Map<String, String> demande) {
        String token = demande.get("token");
        String nouveauMotDePasse = demande.get("nouveauMotDePasse");

        serviceAuthentification.reinitialiserMotDePasse(token, nouveauMotDePasse);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Mot de passe réinitialisé avec succès");
        return ResponseEntity.ok(response);
    }
}
