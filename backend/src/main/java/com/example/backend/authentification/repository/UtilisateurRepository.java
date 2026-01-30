package com.example.backend.authentification.repository;

import com.example.backend.authentification.entity.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository pour l'entité Utilisateur
 * Module: Authentification
 */
@Repository
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {

    /**
     * Trouver un utilisateur par son nom d'utilisateur
     */
    Optional<Utilisateur> findByNomUtilisateur(String nomUtilisateur);

    /**
     * Trouver un utilisateur par son email
     */
    Optional<Utilisateur> findByEmail(String email);

    /**
     * Vérifier si un nom d'utilisateur existe déjà
     */
    Boolean existsByNomUtilisateur(String nomUtilisateur);

    /**
     * Vérifier si un email existe déjà
     */
    Boolean existsByEmail(String email);
}
