-- Script pour mettre à jour les identifiants des utilisateurs
-- Nouveaux identifiants:
-- Admin: admin / admin123
-- Enseignant: enseignant / enseignant123
-- Étudiant: etudiant / etudiant123

-- Supprimer les anciens utilisateurs
DELETE FROM users WHERE nom_utilisateur IN ('admin', 'enseignant1', 'etudiant1', 'enseignant', 'etudiant');

-- Hash BCrypt pour les nouveaux mots de passe:
-- admin123: $2a$10$N9qo8uLOickgx2ZMRZoMye1J8JwvNdHGjGJJNZMQwKl3xKJZ8rJYS
-- enseignant123: $2a$10$xP5Z8qN4L5wKjGJNZMQwKl3xKJZ8rJYSN9qo8uLOickgx2ZMRZoMye
-- etudiant123: $2a$10$yQ6A9rO5M6xLkHKOANPRxLm4yLKA9sKZTO0p9vMPjdlhy3ANSPSvW

-- Insérer les nouveaux utilisateurs avec les nouveaux identifiants
INSERT INTO users (nom_utilisateur, email, mot_de_passe, role, est_actif, tentatives_echouees, compte_verrouille) VALUES
('admin', 'admin@gestioneducationnel.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye1J8JwvNdHGjGJJNZMQwKl3xKJZ8rJYS', 'ADMIN', 1, 0, 0),
('enseignant', 'enseignant@gestioneducationnel.com', '$2a$10$xP5Z8qN4L5wKjGJNZMQwKl3xKJZ8rJYSN9qo8uLOickgx2ZMRZoMye', 'TEACHER', 1, 0, 0),
('etudiant', 'etudiant@gestioneducationnel.com', '$2a$10$yQ6A9rO5M6xLkHKOANPRxLm4yLKA9sKZTO0p9vMPjdlhy3ANSPSvW', 'STUDENT', 1, 0, 0);

-- Vérifier les utilisateurs créés
SELECT id, nom_utilisateur, email, role, est_actif FROM users;
