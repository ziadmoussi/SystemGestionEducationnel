import React from 'react';
import Sidebar from '../../../shared/components/Sidebar';
import { useAuth } from '../../authentification/hooks/useAuth';
import {
    User,
    Mail,
    Shield,
    Calendar,
    MapPin,
    Edit,
    LogOut,
    Award,
    BookOpen,
    ClipboardCheck,
    Star,
    Download
} from 'lucide-react';
import './Academic.css';

const ProfilePage = () => {
    const { utilisateur, seDeconnecter } = useAuth();
    const initials = utilisateur?.nomUtilisateur?.charAt(0).toUpperCase() || 'U';

    // Dummy academic stats for premium feel
    const stats = [
        { label: 'Cours Validés', value: '8', icon: BookOpen, color: '#6366f1' },
        { label: 'Moyenne G.', value: '16.5', icon: Star, color: '#f59e0b' },
        { label: 'Assiduité', value: '98%', icon: ClipboardCheck, color: '#10b981' }
    ];

    const handleDownloadBulletin = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8081/api'}/student/export-bulletin/${utilisateur.id}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
                }
            });
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `bulletin_${utilisateur.nomUtilisateur}.pdf`;
            document.body.appendChild(a);
            a.click();
            a.remove();
        } catch (error) {
            alert('Erreur lors du téléchargement du bulletin');
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <header className="dashboard-header flex-header">
                    <div className="header-text">
                        <h1 className="gradient-text">Mon Profil Académique</h1>
                        <p>Gérez vos informations personnelles et consultez votre progression.</p>
                    </div>
                    <button className="btn-outline" onClick={handleDownloadBulletin}>
                        <Download size={18} /> Exporter Bulletin (PDF)
                    </button>
                </header>

                <div className="profile-container">
                    <div className="profile-main-card glass-pane">
                        <div className="profile-banner">
                            <div className="banner-overlay"></div>
                        </div>

                        <div className="profile-content">
                            <div className="profile-avatar-initials">
                                {initials}
                                <button className="edit-avatar-btn" title="Changer la photo">
                                    <Edit size={16} />
                                </button>
                            </div>

                            <div className="profile-info-header">
                                <h2>{utilisateur?.nomUtilisateur}</h2>
                                <div className="role-tag-container">
                                    <Shield size={14} />
                                    <span>{utilisateur?.role === 'STUDENT' ? 'Étudiant' : 'Enseignant'}</span>
                                </div>
                            </div>

                            <div className="profile-stats-row-mini">
                                {stats.map((s, i) => (
                                    <div key={i} className="mini-stat-item">
                                        <s.icon size={18} style={{ color: s.color }} />
                                        <div className="ms-text">
                                            <span className="ms-val">{s.value}</span>
                                            <span className="ms-lab">{s.label}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="profile-details-grid">
                                <div className="detail-item">
                                    <Mail size={20} color="var(--primary-light)" />
                                    <div className="di-content">
                                        <label>Email Institutionnel</label>
                                        <p>{utilisateur?.email}</p>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <Award size={20} color="var(--primary-light)" />
                                    <div className="di-content">
                                        <label>Département / Filière</label>
                                        <p>Sciences de l'Ingénieur & IA</p>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <Calendar size={20} color="var(--primary-light)" />
                                    <div className="di-content">
                                        <label>Année Universitaire</label>
                                        <p>2025 - 2026</p>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <MapPin size={20} color="var(--primary-light)" />
                                    <div className="di-content">
                                        <label>Campus</label>
                                        <p>Site Central - Agadir, Maroc</p>
                                    </div>
                                </div>
                            </div>

                            <div className="profile-actions">
                                <button className="btn-primary full-width">Modifier mes informations</button>
                                <button className="btn-outline logout-btn-profile" onClick={seDeconnecter}>
                                    <LogOut size={18} /> Déconnexion du portail
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProfilePage;
