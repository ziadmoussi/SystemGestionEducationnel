import React from 'react';
import { useNavigate } from 'react-router-dom';
import FormConnexion from '../components/FormConnexion';
import { GraduationCap, ShieldCheck, Globe } from 'lucide-react';
import './PageConnexion.css';

export const PageConnexion = () => {
    const navigate = useNavigate();

    const handleSuccesConnexion = () => {
        navigate('/');
    };

    return (
        <div className="auth-page">
            <div className="auth-visual-side">
                <div className="visual-overlay"></div>
                <div className="visual-content">
                    <div className="academic-badge">
                        <GraduationCap size={48} />
                    </div>
                    <h1>Excellence en Éducation Numérique</h1>
                    <p>Accédez à votre plateforme académique sécurisée pour gérer vos cours, examens et collaborations de manière professionnelle.</p>

                    <div className="visual-features">
                        <div className="v-feature">
                            <ShieldCheck size={20} />
                            <span>Sécurisé par EduGuard 2.0</span>
                        </div>
                        <div className="v-feature">
                            <Globe size={20} />
                            <span>Accès multi-campus</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="auth-form-side">
                <div className="form-container-pro">
                    <div className="mobile-logo">
                        <GraduationCap size={40} color="var(--primary-light)" />
                    </div>
                    <div className="auth-header-pro">
                        <h2>Connexion Portail Académique</h2>
                        <p>Veuillez entrer vos identifiants fournis par l'administration.</p>
                    </div>

                    <FormConnexion onSucces={handleSuccesConnexion} />

                    <div className="auth-footer-pro">
                        <div className="footer-links">
                            <a href="#">Assistance Technique</a>
                            <span className="dot">•</span>
                            <a href="#">Conditions d'utilisation</a>
                        </div>
                        <p className="copyright">© 2026 EduNext - Système de Gestion Éducationnel</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageConnexion;
