package com.example.backend.authentification.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO pour la demande de connexion
 * Module: Authentification
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DemandeConnexion {

    @NotBlank(message = "Le nom d'utilisateur est obligatoire")
    private String nomUtilisateur;

    @NotBlank(message = "Le mot de passe est obligatoire")
    private String motDePasse;
}
