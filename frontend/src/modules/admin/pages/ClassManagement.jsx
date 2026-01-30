import React, { useState, useEffect } from 'react';
import Sidebar from '../../../shared/components/Sidebar';
import apiClient from '../../../shared/utils/api';
import {
    School,
    Plus,
    Users,
    BookOpen,
    MoreVertical,
    ChevronRight,
    Search,
    X,
    LayoutGrid,
    List,
    Loader2,
    Trash2,
    FileText
} from 'lucide-react';
import './Admin.css';

const ClassManagement = () => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [viewMode, setViewMode] = useState('grid');
    const [submitting, setSubmitting] = useState(false);

    const [newClass, setNewClass] = useState({
        nom: '',
        niveau: '',
        anneeAcademique: '2025-2026'
    });

    useEffect(() => {
        fetchClasses();
    }, []);

    const fetchClasses = async () => {
        setLoading(true);
        try {
            const data = await apiClient.get('/admin/classes');
            setClasses(data);
        } catch (error) {
            console.error('Failed to fetch classes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddClass = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await apiClient.post('/admin/classes', newClass);
            setShowAddModal(false);
            setNewClass({ nom: '', niveau: '', anneeAcademique: '2025-2026' });
            fetchClasses();
        } catch (error) {
            alert('Erreur lors de la création : ' + error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDownloadReport = async (classId, className) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8081/api'}/admin/reports/class/${classId}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
                }
            });
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `liste_${className}.pdf`;
            document.body.appendChild(a);
            a.click();
            a.remove();
        } catch (error) {
            alert('Erreur lors de la génération du rapport');
        }
    };

    const deleteClass = async (id) => {
        if (window.confirm('Voulez-vous supprimer cette classe ?')) {
            try {
                await apiClient.delete(`/admin/classes/${id}`);
                fetchClasses();
            } catch (error) {
                alert('Erreur lors de la suppression');
            }
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main admin-view">
                <header className="dashboard-header flex-header">
                    <div className="header-text">
                        <h1 className="gradient-text">Gestion des Classes</h1>
                        <p>Structurez les groupes d'étudiants et gérez les niveaux académiques.</p>
                    </div>
                    <div className="header-actions">
                        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
                            <Plus size={18} /> Créer une classe
                        </button>
                    </div>
                </header>

                <div className="admin-controls glass-pane">
                    <div className="search-box-pro">
                        <Search size={18} />
                        <input type="text" placeholder="Rechercher une classe..." />
                    </div>
                    <div className="view-toggle glass-pane">
                        <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => setViewMode('grid')}><LayoutGrid size={18} /></button>
                        <button className={viewMode === 'list' ? 'active' : ''} onClick={() => setViewMode('list')}><List size={18} /></button>
                    </div>
                </div>

                {loading ? (
                    <div className="loader-container">
                        <Loader2 className="animate-spin" size={48} />
                    </div>
                ) : (
                    <div className={viewMode === 'grid' ? 'classes-grid' : 'classes-list-view'}>
                        {classes.length === 0 && <p className="text-muted">Aucune classe trouvée.</p>}
                        {classes.map(cls => (
                            <div key={cls.id} className="class-card-pro glass-pane card-hover">
                                <div className="c-card-top">
                                    <div className="c-icon-box">
                                        <School size={24} />
                                    </div>
                                    <button className="icon-btn-pro delete-btn" onClick={() => deleteClass(cls.id)}>
                                        <Trash2 size={16} color="#ef4444" />
                                    </button>
                                </div>
                                <div className="c-card-content">
                                    <h3>{cls.nom}</h3>
                                    <span className="c-level">{cls.niveau}</span>
                                    <div className="c-stats-row">
                                        <div className="c-stat">
                                            <Users size={16} />
                                            <span>Session : {cls.anneeAcademique}</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="btn-outline full-width mt-1" onClick={() => handleDownloadReport(cls.id, cls.nom)}>
                                    <FileText size={16} /> Générer Liste (PDF)
                                </button>
                                <div className="c-card-footer">
                                    <button className="btn-text-action">Voir les détails <ChevronRight size={16} /></button>
                                    <button className="icon-btn-pro"><MoreVertical size={18} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Add Class Modal */}
                {showAddModal && (
                    <div className="modal-overlay">
                        <div className="modal-content glass-pane">
                            <div className="modal-header">
                                <h3>Nouvelle Classe</h3>
                                <button className="close-btn" onClick={() => setShowAddModal(false)}><X size={20} /></button>
                            </div>
                            <form className="admin-form" onSubmit={handleAddClass}>
                                <div className="form-group-pro">
                                    <label>Nom de la classe</label>
                                    <input
                                        type="text"
                                        value={newClass.nom}
                                        onChange={(e) => setNewClass({ ...newClass, nom: e.target.value })}
                                        placeholder="Ex: Informatique G1"
                                        required
                                    />
                                </div>
                                <div className="form-grid">
                                    <div className="form-group-pro">
                                        <label>Niveau</label>
                                        <input
                                            type="text"
                                            value={newClass.niveau}
                                            onChange={(e) => setNewClass({ ...newClass, niveau: e.target.value })}
                                            placeholder="Ex: Bac+3"
                                            required
                                        />
                                    </div>
                                    <div className="form-group-pro">
                                        <label>Année</label>
                                        <input
                                            type="text"
                                            value={newClass.anneeAcademique}
                                            onChange={(e) => setNewClass({ ...newClass, anneeAcademique: e.target.value })}
                                            placeholder="2025-2026"
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="btn-primary full-width mt-2" disabled={submitting}>
                                    {submitting ? 'Enregistrement...' : 'Enregistrer la classe'}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default ClassManagement;
