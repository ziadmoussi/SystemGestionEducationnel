package com.example.backend.authentification.repository;

import com.example.backend.authentification.entity.TokenReinitialisation;
import com.example.backend.authentification.entity.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TokenReinitialisationRepository extends JpaRepository<TokenReinitialisation, Long> {
    Optional<TokenReinitialisation> findByToken(String token);

    Optional<TokenReinitialisation> findByUtilisateur(Utilisateur utilisateur);

    void deleteByToken(String token);
}
