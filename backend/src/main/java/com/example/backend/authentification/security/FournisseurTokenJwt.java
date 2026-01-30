package com.example.backend.authentification.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

/**
 * Fournisseur de tokens JWT pour l'authentification
 * Module: Authentification
 */
@Component
public class FournisseurTokenJwt {

    @Value("${jwt.secret}")
    private String cleSecrete;

    @Value("${jwt.expiration}")
    private long dureeExpiration;

    /**
     * Obtenir la clé de signature pour JWT
     */
    private SecretKey getCleSignature() {
        return Keys.hmacShaKeyFor(cleSecrete.getBytes(StandardCharsets.UTF_8));
    }

    /**
     * Générer un token JWT pour un utilisateur
     */
    public String genererToken(String nomUtilisateur, String role) {
        return Jwts.builder()
                .claim("role", role)
                .subject(nomUtilisateur)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + dureeExpiration))
                .signWith(getCleSignature())
                .compact();
    }

    /**
     * Extraire le nom d'utilisateur depuis un token JWT
     */
    public String extraireNomUtilisateur(String token) {
        return Jwts.parser()
                .verifyWith(getCleSignature())
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();
    }

    /**
     * Valider un token JWT par rapport à un nom d'utilisateur
     */
    public boolean estTokenValide(String token, String nomUtilisateur) {
        final String nomUtilisateurExtrait = extraireNomUtilisateur(token);
        return (nomUtilisateurExtrait.equals(nomUtilisateur) && !estTokenExpire(token));
    }

    private boolean estTokenExpire(String token) {
        return Jwts.parser()
                .verifyWith(getCleSignature())
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getExpiration()
                .before(new Date());
    }
}
