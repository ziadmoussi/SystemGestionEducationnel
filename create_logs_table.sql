CREATE TABLE IF NOT EXISTS historique_connexions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nom_utilisateur VARCHAR(50) NOT NULL,
    statut VARCHAR(20) NOT NULL COMMENT 'SUCCES ou ECHEC',
    date_connexion DATETIME NOT NULL,
    message_erreur VARCHAR(255)
);
