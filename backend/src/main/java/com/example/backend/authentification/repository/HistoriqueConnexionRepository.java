package com.example.backend.authentification.repository;

import com.example.backend.authentification.entity.HistoriqueConnexion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HistoriqueConnexionRepository extends JpaRepository<HistoriqueConnexion, Long> {
    // Permettra de retrouver l'historique d'un utilisateur spécifique plus tard
    List<HistoriqueConnexion> findByNomUtilisateurOrderByDateConnexionDesc(String nomUtilisateur);
}
