/**
 * Service d'authentification
 * Module: Authentification - Étape 1
 */

import apiClient from '../../../shared/utils/api';

const AUTH_ENDPOINT = '/auth';

/**
 * Clés pour le localStorage
 */
const STORAGE_KEYS = {
    TOKEN: 'auth_token',
    USER: 'auth_user',
};

/**
 * Service d'authentification
 */
export const serviceAuth = {
    /**
     * Connexion utilisateur
     * @param {string} nomUtilisateur - Nom d'utilisateur
     * @param {string} motDePasse - Mot de passe
     * @returns {Promise} Réponse de connexion
     */
    async seConnecter(nomUtilisateur, motDePasse) {
        try {
            console.log('🔐 Tentative de connexion:', nomUtilisateur);

            const reponse = await apiClient.post(`${AUTH_ENDPOINT}/connexion`, {
                nomUtilisateur,
                motDePasse,
            });

            console.log('✅ Réponse du serveur:', reponse);

            // Stocker le token et les infos utilisateur
            if (reponse.token) {
                localStorage.setItem(STORAGE_KEYS.TOKEN, reponse.token);
                localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify({
                    id: reponse.id,
                    nomUtilisateur: reponse.nomUtilisateur,
                    email: reponse.email,
                    role: reponse.role,
                }));
                console.log('✅ Token et utilisateur sauvegardés');
            } else {
                console.error('❌ Pas de token dans la réponse');
            }

            return reponse;
        } catch (error) {
            console.error('❌ Erreur de connexion:', error);
            throw new Error(error.message || 'Erreur lors de la connexion');
        }
    },

    /**
     * Déconnexion utilisateur
     */
    seDeconnecter() {
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
    },

    /**
     * Obtenir le token JWT
     */
    obtenirToken() {
        return localStorage.getItem(STORAGE_KEYS.TOKEN);
    },

    /**
     * Obtenir les informations de l'utilisateur connecté
     */
    obtenirUtilisateur() {
        const userStr = localStorage.getItem(STORAGE_KEYS.USER);
        return userStr ? JSON.parse(userStr) : null;
    },

    /**
     * Vérifier si l'utilisateur est connecté
     */
    estConnecte() {
        return !!this.obtenirToken();
    },

    /**
     * Demande de réinitialisation de mot de passe
     */
    async demanderReinitialisation(email) {
        return await apiClient.post(`${AUTH_ENDPOINT}/mot-de-passe-oublie`, { email });
    },

    /**
     * Réinitialisation effective du mot de passe
     */
    async reinitialiserMotDePasse(token, nouveauMotDePasse) {
        return await apiClient.post(`${AUTH_ENDPOINT}/reinitialiser-mot-de-passe`, {
            token,
            nouveauMotDePasse,
        });
    },
};

export default serviceAuth;
