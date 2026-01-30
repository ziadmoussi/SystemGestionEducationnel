import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import serviceAuth from '../services/serviceAuth';

export const PageReinitialisation = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();

    const [nouveauMotDePasse, setNouveauMotDePasse] = useState('');
    const [confirmation, setConfirmation] = useState('');
    const [message, setMessage] = useState('');
    const [erreur, setErreur] = useState('');
    const [chargement, setChargement] = useState(false);

    useEffect(() => {
        if (!token) {
            setErreur("Token manquant. Veuillez utiliser le lien reçu par email.");
        }
    }, [token]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (nouveauMotDePasse !== confirmation) {
            setErreur("Les mots de passe ne correspondent pas");
            return;
        }

        setChargement(true);
        setErreur('');
        setMessage('');

        try {
            const reponse = await serviceAuth.reinitialiserMotDePasse(token, nouveauMotDePasse);
            setMessage(reponse.message);
            // Redirection après 3 secondes
            setTimeout(() => navigate('/connexion'), 3000);
        } catch (err) {
            setErreur(err.message || "Erreur lors de la réinitialisation");
        } finally {
            setChargement(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="glass-card">
                    <h2>Nouveau Mot de Passe</h2>
                    <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>
                        Définissez votre nouveau mot de passe sécurisé.
                    </p>

                    {message && (
                        <div style={{ padding: '1rem', background: 'rgba(72, 187, 120, 0.2)', color: '#68d391', borderRadius: '8px', marginBottom: '1rem' }}>
                            {message}
                            <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Redirection vers la connexion...</div>
                        </div>
                    )}

                    {erreur && (
                        <div style={{ padding: '1rem', background: 'rgba(229, 62, 62, 0.2)', color: '#fc8181', borderRadius: '8px', marginBottom: '1rem' }}>
                            {erreur}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', color: '#cbd5e1', marginBottom: '0.5rem' }}>Nouveau mot de passe</label>
                            <input
                                type="password"
                                value={nouveauMotDePasse}
                                onChange={(e) => setNouveauMotDePasse(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.8rem',
                                    borderRadius: '8px',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    background: 'rgba(0,0,0,0.2)',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', color: '#cbd5e1', marginBottom: '0.5rem' }}>Confirmer le mot de passe</label>
                            <input
                                type="password"
                                value={confirmation}
                                onChange={(e) => setConfirmation(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.8rem',
                                    borderRadius: '8px',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    background: 'rgba(0,0,0,0.2)',
                                    color: 'white',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={chargement || !token}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: '8px',
                                border: 'none',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                fontWeight: 'bold',
                                cursor: chargement || !token ? 'not-allowed' : 'pointer',
                                opacity: chargement || !token ? 0.7 : 1
                            }}
                        >
                            {chargement ? 'Enregistrement...' : 'Réinitialiser'}
                        </button>
                    </form>

                    <div style={{ marginTop: '2rem' }}>
                        <Link to="/connexion" style={{ color: '#a78bfa', textDecoration: 'none' }}>
                            Retour à la connexion
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
