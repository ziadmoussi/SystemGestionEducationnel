package com.example.backend.authentification.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Entité représentant un utilisateur du système
 * Module: Authentification
 */
@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Utilisateur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nom_utilisateur", unique = true, nullable = false, length = 50)
    private String nomUtilisateur;

    @Column(unique = true, nullable = false, length = 100)
    private String email;

    @Column(name = "mot_de_passe", nullable = false)
    private String motDePasse;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @Column(name = "est_actif")
    private Boolean estActif = true;

    @Column(name = "date_creation", updatable = false)
    private LocalDateTime dateCreation;

    @Column(name = "date_modification")
    private LocalDateTime dateModification;

    @Column(name = "tentatives_echouees")
    private int tentativesEchouees = 0;

    @Column(name = "date_deblocage")
    private LocalDateTime dateDeblocage;

    @PrePersist
    protected void avantCreation() {
        dateCreation = LocalDateTime.now();
        dateModification = LocalDateTime.now();
    }

    @PreUpdate
    protected void avantModification() {
        dateModification = LocalDateTime.now();
    }

    /**
     * Énumération des rôles utilisateur
     */
    public enum Role {
        STUDENT, // Étudiant
        TEACHER, // Enseignant
        ADMIN // Administrateur
    }
}
