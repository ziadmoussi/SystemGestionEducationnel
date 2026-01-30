package com.example.backend.authentification.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class ServiceEmail {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:noreply@gestioneducationnel.com}")
    private String sender;

    @Autowired(required = false)
    public ServiceEmail(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void envoyerEmailReinitialisation(String destinataireOriginal, String token) {
        String lien = "http://localhost:5174/reinitialiser-mot-de-passe?token=" + token;

        // Vérifier si le mailSender est disponible
        if (mailSender == null) {
            System.err.println("⚠️ SERVICE EMAIL NON CONFIGURÉ - Affichage du lien dans la console");
            System.out.println("=== LIEN DE RÉINITIALISATION (CONSOLE) ===");
            System.out.println("Destinataire: " + destinataireOriginal);
            System.out.println("LIEN : " + lien);
            System.out.println("==========================================");
            return;
        }

        // ADRESSE DE TEST UNIQUEMENT (Mode Développement)
        String emailRedirectionTest = "soufianemoslih0@gmail.com";

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(sender);

            // REDIRECTION : On envoie toujours à votre adresse de test
            message.setTo(emailRedirectionTest);

            message.setSubject("Réinitialisation de mot de passe (Test)");
            message.setText("⚠️ MODE TEST : Cet email était destiné à " + destinataireOriginal + "\n\n" +
                    "Bonjour,\n\n" +
                    "Cliquez sur le lien ci-dessous pour réinitialiser votre mot de passe :\n" +
                    lien + "\n\n" +
                    "Ce lien expire dans 24 heures.");

            mailSender.send(message);
            System.out.println(
                    "✅ EMAIL (TEST) ENVOYÉ À : " + emailRedirectionTest + " (Au lieu de " + destinataireOriginal + ")");

        } catch (Exception e) {
            // En cas d'erreur (ex: pas de config SMTP), on affiche dans la console
            System.err.println("⚠️ IMPOSSIBLE D'ENVOYER L'EMAIL : " + e.getMessage());
            System.out.println("=== LIEN DE SECOURS (CONSOLE) ===");
            System.out.println("LIEN : " + lien);
            System.out.println("================================");
        }
    }
}
