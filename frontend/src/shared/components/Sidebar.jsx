import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../modules/authentification/hooks/useAuth';
import {
    LayoutDashboard,
    BookOpen,
    ClipboardList,
    Calendar,
    Users,
    MessageSquare,
    UserCircle,
    LogOut,
    GraduationCap,
    School,
    Settings,
    Bell
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const { utilisateur, seDeconnecter } = useAuth();
    const role = utilisateur?.role;

    const commonItems = [
        { icon: LayoutDashboard, label: 'Tableau de bord', path: '/' },
        { icon: MessageSquare, label: 'Messagerie', path: '/messages' },
        { icon: UserCircle, label: 'Mon Profil', path: '/profil' },
    ];

    const studentItems = [
        { icon: BookOpen, label: 'Mes Cours', path: '/cours' },
        { icon: ClipboardList, label: 'Mes Devoirs', path: '/devoirs' },
        { icon: Calendar, label: 'Emploi du temps', path: '/emploi-du-temps' },
        { icon: Bell, label: 'Mes Absences', path: '/absences' },
    ];

    const teacherItems = [
        { icon: BookOpen, label: 'Gestion des Cours', path: '/cours' },
        { icon: ClipboardList, label: 'Gestion Devoirs', path: '/devoirs' },
        { icon: Calendar, label: 'Emploi du temps', path: '/emploi-du-temps' },
        { icon: Users, label: 'Appel / Absences', path: '/absences' },
    ];

    const adminItems = [
        { icon: Users, label: 'Étudiants', path: '/admin/users' },
        { icon: GraduationCap, label: 'Enseignants', path: '/admin/teachers' },
        { icon: School, label: 'Classes', path: '/admin/classes' },
        { icon: BookOpen, label: 'Programmes', path: '/admin/programmes' },
    ];

    let menuItems = [...commonItems];
    if (role === 'STUDENT') menuItems = [commonItems[0], ...studentItems, ...commonItems.slice(1)];
    if (role === 'TEACHER') menuItems = [commonItems[0], ...teacherItems, ...commonItems.slice(1)];
    if (role === 'ADMIN') menuItems = [commonItems[0], ...adminItems, ...commonItems.slice(1)];

    return (
        <aside className="sidebar-professional">
            <div className="sidebar-brand">
                <div className="brand-logo">
                    <GraduationCap size={28} />
                </div>
                <div className="brand-info">
                    <span className="brand-name">EduNext</span>
                    <span className="brand-tag">Academic Portal</span>
                </div>
            </div>

            <div className="sidebar-divider"></div>

            <div className="sidebar-user-mini">
                <div className="user-initials">
                    {utilisateur?.nomUtilisateur?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="user-details-mini">
                    <span className="user-name-text">{utilisateur?.nomUtilisateur}</span>
                    <span className="user-role-text">{role}</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section-title">Navigation</div>
                {menuItems.map((item, index) => (
                    <NavLink
                        key={index}
                        to={item.path}
                        className={({ isActive }) => `nav-link-pro ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={18} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button onClick={seDeconnecter} className="nav-link-pro logout-btn-sidebar">
                    <LogOut size={18} />
                    <span>Se déconnecter</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
