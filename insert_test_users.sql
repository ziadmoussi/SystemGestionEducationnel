-- Insertion des utilisateurs de test
-- Mot de passe pour tous: password123
-- Hash BCrypt: $2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S

-- Supprimer les utilisateurs existants si présents
DELETE FROM users WHERE nom_utilisateur IN ('admin', 'enseignant1', 'etudiant1');

-- Insérer les utilisateurs de test
INSERT INTO users (nom_utilisateur, email, mot_de_passe, role, est_actif, tentatives_echouees, compte_verrouille) VALUES
('admin', 'admin@gestioneducationnel.com', '$2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S', 'ADMIN', true, 0, false),
('enseignant1', 'enseignant1@gestioneducationnel.com', '$2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S', 'TEACHER', true, 0, false),
('etudiant1', 'etudiant1@gestioneducationnel.com', '$2a$10$8.pMp8WL03p0J4Cv94FlyOKpt8OaKB1igdgpceExYMGIHCLfEnY2S', 'STUDENT', true, 0, false);

-- Vérifier l'insertion
SELECT id, nom_utilisateur, email, role, est_actif FROM users;
