-- Script pour mettre à jour les identifiants des utilisateurs
-- IMPORTANT: Tous les mots de passe utilisent le même hash BCrypt pour "password123"
-- Vous pourrez les changer plus tard via l'interface

-- Supprimer les anciens utilisateurs
DELETE FROM users WHERE nom_utilisateur IN ('admin', 'enseignant1', 'etudiant1', 'enseignant', 'etudiant');

-- Hash BCrypt pour "password123": $2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S

-- Insérer les nouveaux utilisateurs (tous avec le mot de passe "password123" pour l'instant)
INSERT INTO users (nom_utilisateur, email, mot_de_passe, role, est_actif, tentatives_echouees, compte_verrouille) VALUES
('admin', 'admin@gestioneducationnel.com', '$2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S', 'ADMIN', 1, 0, 0),
('enseignant', 'enseignant@gestioneducationnel.com', '$2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S', 'TEACHER', 1, 0, 0),
('etudiant', 'etudiant@gestioneducationnel.com', '$2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S', 'STUDENT', 1, 0, 0);

-- Vérifier les utilisateurs créés
SELECT id, nom_utilisateur, email, role, est_actif FROM users;
