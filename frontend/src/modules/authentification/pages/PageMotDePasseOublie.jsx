import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import serviceAuth from '../services/serviceAuth';

export const PageMotDePasseOublie = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [erreur, setErreur] = useState('');
    const [chargement, setChargement] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setChargement(true);
        setErreur('');
        setMessage('');

        try {
            const reponse = await serviceAuth.demanderReinitialisation(email);
            setMessage(reponse.message);
        } catch (err) {
            setErreur(err.message || "Erreur lors de la demande");
        } finally {
            setChargement(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="glass-card">
                    <h2>Mot de passe oublié</h2>
                    <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>
                        Entrez votre email pour recevoir un lien de réinitialisation.
                    </p>

                    {message && (
                        <div style={{ padding: '1rem', background: 'rgba(72, 187, 120, 0.2)', color: '#68d391', borderRadius: '8px', marginBottom: '1rem' }}>
                            {message}
                        </div>
                    )}

                    {erreur && (
                        <div style={{ padding: '1rem', background: 'rgba(229, 62, 62, 0.2)', color: '#fc8181', borderRadius: '8px', marginBottom: '1rem' }}>
                            {erreur}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', color: '#cbd5e1', marginBottom: '0.5rem' }}>Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
                            disabled={chargement}
                            style={{
                                width: '100%',
                                padding: '0.8rem',
                                borderRadius: '8px',
                                border: 'none',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                fontWeight: 'bold',
                                cursor: chargement ? 'not-allowed' : 'pointer',
                                opacity: chargement ? 0.7 : 1
                            }}
                        >
                            {chargement ? 'Envoi...' : 'Envoyer le lien'}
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
