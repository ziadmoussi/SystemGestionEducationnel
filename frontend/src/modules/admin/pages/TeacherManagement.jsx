import React, { useState, useEffect } from 'react';
import Sidebar from '../../../shared/components/Sidebar';
import apiClient from '../../../shared/utils/api';
import {
    Users,
    UserPlus,
    Search,
    Filter,
    Edit2,
    Trash2,
    Shield,
    CheckCircle,
    XCircle,
    X,
    Loader2,
    GraduationCap
} from 'lucide-react';
import './Admin.css';

const TeacherManagement = () => {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [newTeacher, setNewTeacher] = useState({
        name: '',
        email: '',
        department: '', // Used as department for teachers
        role: 'TEACHER',
        password: 'password123'
    });

    useEffect(() => {
        fetchTeachers();
    }, []);

    const fetchTeachers = async () => {
        setLoading(true);
        try {
            const data = await apiClient.get('/admin/users');
            // Filter only teachers
            const filtered = data.filter(u => u.role === 'TEACHER').map(u => ({
                id: u.id,
                name: u.nomUtilisateur,
                email: u.email,
                status: u.estActif ? 'ACTIVE' : 'INACTIVE',
                // We don't have department in the basic user entity, 
                // but we can show role or placeholder if not fetched from profile
                department: 'Enseignant'
            }));
            setTeachers(filtered);
        } catch (error) {
            console.error('Failed to fetch teachers:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTeacher = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await apiClient.post('/admin/users', newTeacher);
            setShowAddModal(false);
            setNewTeacher({ name: '', email: '', department: '', role: 'TEACHER', password: 'password123' });
            fetchTeachers();
        } catch (error) {
            alert('Erreur lors de la création : ' + error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const toggleStatus = async (id) => {
        try {
            await apiClient.patch(`/admin/users/${id}/toggle-active`);
            fetchTeachers();
        } catch (error) {
            alert('Erreur : ' + error.message);
        }
    };

    const deleteTeacher = async (id) => {
        if (window.confirm('Supprimer cet enseignant ?')) {
            try {
                await apiClient.delete(`/admin/users/${id}`);
                fetchTeachers();
            } catch (error) {
                alert('Erreur : ' + error.message);
            }
        }
    };

    const filteredTeachers = teachers.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main admin-view">
                <header className="dashboard-header flex-header">
                    <div className="header-text">
                        <h1 className="gradient-text">Gestion des Enseignants</h1>
                        <p>Inscrivez et gérez le corps professoral de l'établissement.</p>
                    </div>
                    <button className="btn-primary" onClick={() => setShowAddModal(true)}>
                        <UserPlus size={18} /> Ajouter un enseignant
                    </button>
                </header>

                <div className="admin-controls glass-pane">
                    <div className="search-box-pro">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher un professeur..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="loader-container">
                        <Loader2 className="animate-spin" size={48} />
                    </div>
                ) : (
                    <div className="table-container-pro glass-pane">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Enseignant</th>
                                    <th>Département</th>
                                    <th>Statut</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTeachers.map(teacher => (
                                    <tr key={teacher.id}>
                                        <td>
                                            <div className="user-cell">
                                                <div className="user-avatar-mini" style={{ background: '#ec4899' }}>{teacher.name.charAt(0)}</div>
                                                <div className="user-info-text">
                                                    <span className="user-name-bold">{teacher.name}</span>
                                                    <span className="user-email-small">{teacher.email}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{teacher.department}</td>
                                        <td>
                                            <div className={`status-pill ${teacher.status.toLowerCase()}`}>
                                                {teacher.status === 'ACTIVE' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                                                {teacher.status === 'ACTIVE' ? 'Actif' : 'Suspendu'}
                                            </div>
                                        </td>
                                        <td>
                                            <div className="action-btns-pro">
                                                <button className="icon-action edit"><Edit2 size={16} /></button>
                                                <button className="icon-action toggle" onClick={() => toggleStatus(teacher.id)}>
                                                    {teacher.status === 'ACTIVE' ? <XCircle size={16} /> : <CheckCircle size={16} />}
                                                </button>
                                                <button className="icon-action delete" onClick={() => deleteTeacher(teacher.id)}><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {showAddModal && (
                    <div className="modal-overlay">
                        <div className="modal-content glass-pane">
                            <div className="modal-header">
                                <h3>Nouvel Enseignant</h3>
                                <button className="close-btn" onClick={() => setShowAddModal(false)}><X size={20} /></button>
                            </div>
                            <form className="admin-form" onSubmit={handleAddTeacher}>
                                <div className="form-group-pro">
                                    <label>Nom Complet</label>
                                    <input type="text" onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })} placeholder="Ex: Jean Paul" required />
                                </div>
                                <div className="form-group-pro">
                                    <label>Email Professionnel</label>
                                    <input type="email" onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })} placeholder="prof@edunext.com" required />
                                </div>
                                <div className="form-group-pro">
                                    <label>Département / Spécialisation</label>
                                    <input type="text" onChange={(e) => setNewTeacher({ ...newTeacher, department: e.target.value })} placeholder="Ex: Mathématiques" required />
                                </div>
                                <div className="form-group-pro">
                                    <label>Mot de passe temporaire</label>
                                    <input type="password" onChange={(e) => setNewTeacher({ ...newTeacher, password: e.target.value })} defaultValue="password123" />
                                </div>
                                <button type="submit" className="btn-primary full-width mt-2" disabled={submitting}>
                                    {submitting ? 'Création...' : 'Créer le profil enseignant'}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default TeacherManagement;
