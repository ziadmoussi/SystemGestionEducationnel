import React, { useState } from 'react';
import { User, Lock, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import './FormConnexion.css';

export const FormConnexion = ({ onSucces }) => {
    const [formData, setFormData] = useState({
        nomUtilisateur: '',
        motDePasse: '',
    });

    const { seConnecter, chargement, erreur } = useAuth();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await seConnecter(formData.nomUtilisateur, formData.motDePasse);
            if (onSucces) onSucces();
        } catch (err) {
            console.error('Erreur de connexion:', err);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="auth-form-pro">
            {erreur && (
                <div className="auth-alert-error">
                    <AlertCircle size={18} />
                    <span>{erreur}</span>
                </div>
            )}

            <div className="input-group-pro">
                <label htmlFor="nomUtilisateur">Nom d'utilisateur</label>
                <div className="input-with-icon">
                    <User size={18} />
                    <input
                        id="nomUtilisateur"
                        type="text"
                        name="nomUtilisateur"
                        value={formData.nomUtilisateur}
                        onChange={handleChange}
                        placeholder="Ex: etudiant1"
                        required
                    />
                </div>
            </div>

            <div className="input-group-pro">
                <label htmlFor="motDePasse">Mot de passe</label>
                <div className="input-with-icon">
                    <Lock size={18} />
                    <input
                        id="motDePasse"
                        type="password"
                        name="motDePasse"
                        value={formData.motDePasse}
                        onChange={handleChange}
                        placeholder="••••••••"
                        required
                    />
                </div>
            </div>

            <div className="form-utils">
                <label className="checkbox-container">
                    <input type="checkbox" />
                    <span className="checkmark"></span>
                    Se souvenir de moi
                </label>
                <a href="#" className="forgot-pass">Mot de passe oublié ?</a>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={chargement}>
                {chargement ? (
                    <Loader2 className="animate-spin" size={20} />
                ) : (
                    <>
                        Accéder au portail <ArrowRight size={18} />
                    </>
                )}
            </button>
        </form>
    );
};

export default FormConnexion;
