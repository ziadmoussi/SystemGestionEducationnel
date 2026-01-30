package com.example.backend.authentification.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO pour la réponse de connexion
 * Module: Authentification
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReponseConnexion {

    private String token;
    private String type = "Bearer";
    private Long id;
    private String nomUtilisateur;
    private String email;
    private String role;

    public ReponseConnexion(String token, Long id, String nomUtilisateur, String email, String role) {
        this.token = token;
        this.id = id;
        this.nomUtilisateur = nomUtilisateur;
        this.email = email;
        this.role = role;
    }
}
