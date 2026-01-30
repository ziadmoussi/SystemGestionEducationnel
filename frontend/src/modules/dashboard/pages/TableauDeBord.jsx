import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../authentification/hooks/useAuth';
import Sidebar from '../../../shared/components/Sidebar';
import apiClient from '../../../shared/utils/api';
import {
    Calendar,
    Clock,
    BookOpen,
    Bell,
    MessageSquare,
    CheckCircle,
    TrendingUp,
    FileText,
    Users,
    ChevronRight,
    ArrowUpRight,
    Download,
    ClipboardList
} from 'lucide-react';
import './TableauDeBord.css';

const TableauDeBord = () => {
    const { utilisateur } = useAuth();
    const navigate = useNavigate();
    const role = utilisateur?.role;
    const [stats, setStats] = useState(null);

    useEffect(() => {
        if (role === 'ADMIN') {
            fetchAdminStats();
        } else if (role === 'TEACHER') {
            fetchTeacherStats();
        }
    }, [role]);

    const fetchAdminStats = async () => {
        try {
            const response = await apiClient.get('/admin/stats');
            setStats(response);
        } catch (error) {
            console.error('Failed to fetch admin stats:', error);
        }
    };

    const fetchTeacherStats = async () => {
        try {
            const response = await apiClient.get(`/teacher/dashboard-stats/${utilisateur.id}`);
            setStats(response);
        } catch (error) {
            console.error('Failed to fetch teacher stats:', error);
        }
    };

    // Data mocks refined
    const statistics = role === 'STUDENT' ? [
        { label: 'Taux de présence', value: '94%', icon: TrendingUp, color: '#10b981', path: '/absences' },
        { label: 'Cours suivis', value: '12', icon: BookOpen, color: '#4338ca', path: '/cours' },
        { label: 'Devoirs en attente', value: '03', icon: Clock, color: '#f59e0b', path: '/devoirs' },
        { label: 'Notifications', value: '05', icon: Bell, color: '#ef4444', path: '#' },
    ] : (role === 'ADMIN' ? [
        { label: 'Étudiants Total', value: stats?.totalStudents || '...', icon: Users, color: '#4338ca', path: '/admin/users' },
        { label: 'Enseignants', value: stats?.totalTeachers || '...', icon: Users, color: '#10b981', path: '/admin/teachers' },
        { label: 'Cours Actifs', value: stats?.totalCourses || '...', icon: BookOpen, color: '#f59e0b', path: '/admin/programmes' },
        { label: 'Classes', value: stats?.totalClasses || '...', icon: Users, color: '#ef4444', path: '/admin/classes' },
    ] : [ // TEACHER
        { label: 'Mes Cours', value: stats?.coursesCount || '...', icon: BookOpen, color: '#4338ca', path: '/cours' },
        { label: 'Copies à corriger', value: stats?.pendingGrades || '0', icon: FileText, color: '#f59e0b', path: '/devoirs' },
        { label: 'Séances du jour', value: stats?.todayClasses || '0', icon: Calendar, color: '#10b981', path: '/emploi-du-temps' },
        { label: 'Devoirs Actifs', value: stats?.activeHomeworks || '0', icon: ClipboardList, color: '#ef4444', path: '/devoirs' },
    ]);

    const upcomingClasses = [
        { time: '08:30 - 10:30', subject: 'Mathématiques Appliquées', room: 'Amphi A', teacher: 'Prof. Lambert' },
        { time: '11:00 - 13:00', subject: 'Architecture Réseaux', room: 'Salle 302', teacher: 'Mme. Durand' },
        { time: '14:30 - 17:30', subject: 'Intelligence Artificielle', room: 'Labo 01', teacher: 'Dr. Martin' },
    ];

    return (
        <div className="dashboard-layout-pro">
            <Sidebar />

            <main className="dashboard-main-pro">
                <header className="dashboard-top-bar">
                    <div className="greeting-section">
                        <h1>Bonjour, <span className="user-name-highlight">{utilisateur?.nomUtilisateur}</span></h1>
                        <p>Voici l'état actuel de votre portail académique.</p>
                    </div>
                    <div className="top-bar-actions">
                        <button className="icon-badge-btn" onClick={() => alert('Aucune nouvelle notification.')}>
                            <Bell size={20} />
                            <span className="dot-active"></span>
                        </button>
                    </div>
                </header>

                <section className="stats-container-pro">
                    {statistics.map((stat, index) => (
                        <div
                            key={index}
                            className="stat-card-pro card-hover"
                            style={{ cursor: 'pointer' }}
                            onClick={() => stat.path !== '#' && navigate(stat.path)}
                        >
                            <div className="stat-card-inner">
                                <div className="stat-icon-wrap" style={{ color: stat.color, background: `${stat.color}15` }}>
                                    <stat.icon size={22} />
                                </div>
                                <div className="stat-meta">
                                    <span className="stat-label-text">{stat.label}</span>
                                    <span className="stat-value-text">{stat.value}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </section>

                <div className="main-grid-pro">
                    {/* Schedule Widget */}
                    <div className="grid-cell-pro glass-pane span-2">
                        <div className="cell-header">
                            <h3><Calendar size={18} /> Emploi du temps du jour</h3>
                            <button className="action-link" onClick={() => navigate('/emploi-du-temps')}>
                                Tout voir <ChevronRight size={14} />
                            </button>
                        </div>
                        <div className="schedule-mini-list">
                            {upcomingClasses.map((cl, i) => (
                                <div key={i} className="mini-class-item" onClick={() => navigate('/emploi-du-temps')} style={{ cursor: 'pointer' }}>
                                    <div className="class-time-badge">{cl.time}</div>
                                    <div className="class-info-mini">
                                        <h4>{cl.subject}</h4>
                                        <div className="class-meta-mini">
                                            <span>{cl.room}</span>
                                            <span className="sep">•</span>
                                            <span>{cl.teacher}</span>
                                        </div>
                                    </div>
                                    <div className="status-dot-active"></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Homework Widget */}
                    <div className="grid-cell-pro glass-pane">
                        <div className="cell-header">
                            <h3><Clock size={18} /> Devoirs prioritaires</h3>
                            <button className="action-link" onClick={() => navigate('/devoirs')}>Gérer</button>
                        </div>
                        <div className="homework-mini-stack">
                            <div className="hw-mini-pro alert-warning" onClick={() => navigate('/devoirs')} style={{ cursor: 'pointer' }}>
                                <div className="hw-mini-header">
                                    <span className="course-tag">Algorithmique</span>
                                    <span className="deadline">Demain</span>
                                </div>
                                <p>Projet de structures de données complexes</p>
                            </div>
                            <div className="hw-mini-pro alert-danger" onClick={() => navigate('/devoirs')} style={{ cursor: 'pointer' }}>
                                <div className="hw-mini-header">
                                    <span className="course-tag">Anglais</span>
                                    <span className="deadline">Aujourd'hui</span>
                                </div>
                                <p>Final technical report submission</p>
                            </div>
                        </div>
                    </div>

                    {/* Messages Widget - No Avatars */}
                    <div className="grid-cell-pro glass-pane">
                        <div className="cell-header">
                            <h3><MessageSquare size={18} /> Communications récentes</h3>
                        </div>
                        <div className="message-mini-stack">
                            <div className="msg-mini-pro" onClick={() => navigate('/messages')} style={{ cursor: 'pointer' }}>
                                <div className="msg-user-initial">A</div>
                                <div className="msg-text-pro">
                                    <strong>Administration</strong>
                                    <p>Modification de l'emploi du temps...</p>
                                </div>
                            </div>
                            <div className="msg-mini-pro" onClick={() => navigate('/messages')} style={{ cursor: 'pointer' }}>
                                <div className="msg-user-initial">L</div>
                                <div className="msg-text-pro">
                                    <strong>Prof. Lambert</strong>
                                    <p>Questions sur le prochain examen ?</p>
                                </div>
                            </div>
                        </div>
                        <button className="full-width-btn" onClick={() => navigate('/messages')}>
                            Aller à la messagerie <ArrowUpRight size={16} />
                        </button>
                    </div>

                    {role === 'ADMIN' && (
                        <div className="grid-cell-pro glass-pane span-2">
                            <div className="cell-header">
                                <h3><FileText size={18} /> Génération de Rapports Officiels</h3>
                            </div>
                            <div className="reports-actions-grid">
                                <div className="report-action-card" onClick={() => window.open(`${import.meta.env.VITE_API_URL || 'http://localhost:8081/api'}/admin/reports/users`, '_blank')}>
                                    <div className="ra-icon"><Users size={24} /></div>
                                    <div className="ra-text">
                                        <h4>Liste des Utilisateurs</h4>
                                        <p>Rapport complet (Admin, Profs, Étudiants)</p>
                                    </div>
                                    <Download size={20} className="download-icon-pro" />
                                </div>
                                <div className="report-action-card" onClick={() => navigate('/admin/classes')}>
                                    <div className="ra-icon"><BookOpen size={24} /></div>
                                    <div className="ra-text">
                                        <h4>Listes par Classe</h4>
                                        <p>Générer la liste d'émargement par classe</p>
                                    </div>
                                    <ChevronRight size={20} className="download-icon-pro" />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default TableauDeBord;
