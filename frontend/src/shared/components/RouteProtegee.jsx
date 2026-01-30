import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../modules/authentification/hooks/useAuth';

const RouteProtegee = ({ children }) => {
    const { utilisateur, chargement } = useAuth();

    if (chargement) {
        return <div>Chargement...</div>;
    }

    if (!utilisateur) {
        // Rediriger vers la page de connexion si pas d'utilisateur
        return <Navigate to="/connexion" replace />;
    }

    return children;
};

export default RouteProtegee;
