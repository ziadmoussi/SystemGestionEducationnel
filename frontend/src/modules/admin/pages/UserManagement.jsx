import React, { useState, useEffect } from 'react';
import Sidebar from '../../../shared/components/Sidebar';
import apiClient from '../../../shared/utils/api';
import {
    Users,
    UserPlus,
    Search,
    Filter,
    MoreVertical,
    Edit2,
    Trash2,
    Shield,
    Mail,
    CheckCircle,
    XCircle,
    X,
    ChevronDown,
    Loader2
} from 'lucide-react';
import './Admin.css';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('ALL');
    const [showAddModal, setShowAddModal] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [newUser, setNewUser] = useState({
        name: '',
        email: '',
        role: 'STUDENT',
        department: '',
        password: 'password123'
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const data = await apiClient.get('/admin/users');
            // Mapping backend fields to frontend names/roles
            const mappedUsers = data.map(u => ({
                id: u.id,
                name: u.nomUtilisateur,
                email: u.email,
                role: u.role,
                status: u.estActif ? 'ACTIVE' : 'INACTIVE',
                department: u.role === 'STUDENT' ? 'Étudiant' : (u.role === 'TEACHER' ? 'Professeur' : 'Admin')
            })).filter(u => u.role === 'STUDENT');
            setUsers(mappedUsers);
        } catch (error) {
            console.error('Failed to fetch users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await apiClient.post('/admin/users', newUser);
            setShowAddModal(false);
            setNewUser({ name: '', email: '', role: 'STUDENT', department: '', password: 'password123' });
            fetchUsers();
        } catch (error) {
            alert('Erreur lors de la création : ' + error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const toggleStatus = async (id) => {
        try {
            await apiClient.patch(`/admin/users/${id}/toggle-active`);
            fetchUsers();
        } catch (error) {
            alert('Erreur lors de la modification : ' + error.message);
        }
    };

    const deleteUser = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
            try {
                await apiClient.delete(`/admin/users/${id}`);
                fetchUsers();
            } catch (error) {
                alert('Erreur lors de la suppression : ' + error.message);
            }
        }
    };

    const filteredUsers = users.filter(u => {
        const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = filterRole === 'ALL' || u.role === filterRole;
        return matchesSearch && matchesRole;
    });

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main admin-view">
                <header className="dashboard-header flex-header">
                    <div className="header-text">
                        <h1 className="gradient-text">Gestion des Étudiants</h1>
                        <p>Administrez les comptes et les accès des étudiants.</p>
                    </div>
                    <button className="btn-primary" onClick={() => setShowAddModal(true)}>
                        <UserPlus size={18} /> Ajouter un étudiant
                    </button>
                </header>

                <div className="admin-controls glass-pane">
                    <div className="search-box-pro">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher par nom ou email..."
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
                                    <th>Utilisateur</th>
                                    <th>Rôle</th>
                                    <th>Informations</th>
                                    <th>Statut</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.map(user => (
                                    <tr key={user.id}>
                                        <td>
                                            <div className="user-cell">
                                                <div className="user-avatar-mini">{user.name.charAt(0)}</div>
                                                <div className="user-info-text">
                                                    <span className="user-name-bold">{user.name}</span>
                                                    <span className="user-email-small">{user.email}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`role-badge ${user.role.toLowerCase()}`}>
                                                <Shield size={12} /> {user.role}
                                            </span>
                                        </td>
                                        <td>{user.department}</td>
                                        <td>
                                            <div className={`status-pill ${user.status.toLowerCase()}`}>
                                                {user.status === 'ACTIVE' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                                                {user.status === 'ACTIVE' ? 'Actif' : 'Suspendu'}
                                            </div>
                                        </td>
                                        <td>
                                            <div className="action-btns-pro">
                                                <button className="icon-action edit" title="Modifier"><Edit2 size={16} /></button>
                                                <button
                                                    className="icon-action toggle"
                                                    title={user.status === 'ACTIVE' ? 'Désactiver' : 'Activer'}
                                                    onClick={() => toggleStatus(user.id)}
                                                >
                                                    {user.status === 'ACTIVE' ? <XCircle size={16} /> : <CheckCircle size={16} />}
                                                </button>
                                                <button className="icon-action delete" title="Supprimer" onClick={() => deleteUser(user.id)}><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Add User Modal */}
                {showAddModal && (
                    <div className="modal-overlay">
                        <div className="modal-content glass-pane">
                            <div className="modal-header">
                                <h3>Nouvel Étudiant</h3>
                                <button className="close-btn" onClick={() => setShowAddModal(false)}><X size={20} /></button>
                            </div>
                            <form className="admin-form" onSubmit={handleAddUser}>
                                <div className="form-grid">
                                    <div className="form-group-pro">
                                        <label>Nom d'utilisateur</label>
                                        <input
                                            type="text"
                                            value={newUser.name}
                                            onChange={(e) => setNewUser({ ...newUser, name: e.target.value, role: 'STUDENT' })}
                                            placeholder="Ex: pvalery"
                                            required
                                        />
                                    </div>
                                    <div className="form-group-pro">
                                        <label>Email portail</label>
                                        <input
                                            type="email"
                                            value={newUser.email}
                                            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                            placeholder="email@edunext.com"
                                            required
                                        />
                                    </div>
                                    <div className="form-group-pro">
                                        <label>Matricule</label>
                                        <input
                                            type="text"
                                            value={newUser.department}
                                            onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
                                            placeholder="Ex: 2024-001"
                                            required
                                        />
                                    </div>
                                    <div className="form-group-pro">
                                        <label>Mot de passe temporaire</label>
                                        <input
                                            type="password"
                                            value={newUser.password}
                                            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="modal-actions-pro mt-2">
                                    <button type="submit" className="btn-primary full-width" disabled={submitting}>
                                        {submitting ? 'Création en cours...' : 'Créer le compte'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default UserManagement;
