package com.example.backend.authentification.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

/**
 * Utilitaire pour générer des hash BCrypt
 * Utilisation temporaire pour créer les mots de passe hashés
 */
public class GenerateurHashMotDePasse {

    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        String motDePasse = "password123";
        String hash = encoder.encode(motDePasse);

        System.out.println("========================================");
        System.out.println("Générateur de Hash BCrypt");
        System.out.println("========================================");
        System.out.println("Mot de passe: " + motDePasse);
        System.out.println("Hash BCrypt: " + hash);
        System.out.println("========================================");
        System.out.println("\nUtilisez ce hash dans votre database.sql");
    }
}
