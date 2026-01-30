/**
 * Configuration de l'API backend
 * Utilitaire partagé
 */

const API_BASE_URL = 'http://localhost:8081/api';

/**
 * Configuration par défaut pour les requêtes
 */
const defaultHeaders = {
    'Content-Type': 'application/json',
};

/**
 * Fonction utilitaire pour faire des requêtes HTTP
 */
export const apiClient = {
    /**
     * Requête PATCH
     */
    async patch(endpoint, data, options = {}) {
        return this.request(endpoint, 'PATCH', data, options);
    },

    /**
     * Requête DELETE
     */
    async delete(endpoint, options = {}) {
        return this.request(endpoint, 'DELETE', null, options);
    },

    /**
     * Méthode générique pour les requêtes
     */
    async request(endpoint, method, data = null, options = {}) {
        const token = localStorage.getItem('auth_token');
        const headers = {
            ...defaultHeaders,
            ...options.headers,
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method,
            headers,
            body: data ? JSON.stringify(data) : null,
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || `Erreur HTTP: ${response.status}`);
        }

        if (response.status === 204) return null;
        return response.json();
    },

    /**
     * Requête GET
     */
    async get(endpoint, options = {}) {
        return this.request(endpoint, 'GET', null, options);
    },

    /**
     * Requête POST
     */
    async post(endpoint, data, options = {}) {
        return this.request(endpoint, 'POST', data, options);
    }
};

export default apiClient;
