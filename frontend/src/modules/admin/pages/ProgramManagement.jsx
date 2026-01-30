import React, { useState, useEffect } from 'react';
import Sidebar from '../../../shared/components/Sidebar';
import apiClient from '../../../shared/utils/api';
import {
    BookOpen,
    Plus,
    FileText,
    Clock,
    Settings,
    ChevronRight,
    MoreVertical,
    Book,
    X,
    FolderPlus,
    Loader2,
    Trash2
} from 'lucide-react';
import './Admin.css';

const ProgramManagement = () => {
    const [programs, setPrograms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [newProgram, setNewProgram] = useState({
        nom: '',
        description: ''
    });

    useEffect(() => {
        fetchPrograms();
    }, []);

    const fetchPrograms = async () => {
        setLoading(true);
        try {
            const data = await apiClient.get('/admin/programs');
            setPrograms(data);
        } catch (error) {
            console.error('Failed to fetch programs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddProgram = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await apiClient.post('/admin/programs', newProgram);
            setShowAddModal(false);
            setNewProgram({ nom: '', description: '' });
            fetchPrograms();
        } catch (error) {
            alert('Erreur lors de la création : ' + error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const deleteProgram = async (id) => {
        if (window.confirm('Voulez-vous supprimer ce programme ?')) {
            try {
                await apiClient.delete(`/admin/programs/${id}`);
                fetchPrograms();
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
                        <h1 className="gradient-text">Programmes Académiques</h1>
                        <p>Définissez les cursus, les modules et les descriptions des enseignements.</p>
                    </div>
                    <button className="btn-primary" onClick={() => setShowAddModal(true)}>
                        <FolderPlus size={18} /> Nouveau Programme
                    </button>
                </header>

                {loading ? (
                    <div className="loader-container">
                        <Loader2 className="animate-spin" size={48} />
                    </div>
                ) : (
                    <div className="admin-grid-layout">
                        {programs.length === 0 && <p className="text-muted">Aucun programme défini.</p>}
                        {programs.map(prog => (
                            <div key={prog.id} className="program-card-pro glass-pane card-hover">
                                <div className="p-card-header">
                                    <div className="p-icon-wrap">
                                        <BookOpen size={20} />
                                    </div>
                                    <div className="p-meta-top">
                                        <span className="p-dept">CURSUS</span>
                                        <h3>{prog.nom}</h3>
                                    </div>
                                    <button className="icon-btn-pro" onClick={() => deleteProgram(prog.id)}>
                                        <Trash2 size={18} color="#ef4444" />
                                    </button>
                                </div>

                                <div className="p-courses-preview">
                                    <p className="description-text">{prog.description || "Aucune description fournie."}</p>
                                </div>

                                <div className="p-card-footer">
                                    <div className="p-update">
                                        <Clock size={12} /> ID: {prog.id}
                                    </div>
                                    <button className="btn-outline btn-sm">Gérer les modules <ChevronRight size={14} /></button>
                                </div>
                            </div>
                        ))}

                        <div className="add-program-dotted" onClick={() => setShowAddModal(true)}>
                            <Plus size={32} />
                            <span>Ajouter un nouveau cursus</span>
                        </div>
                    </div>
                )}

                {/* Add Program Modal */}
                {showAddModal && (
                    <div className="modal-overlay">
                        <div className="modal-content glass-pane">
                            <div className="modal-header">
                                <h3>Créer un Programme</h3>
                                <button className="close-btn" onClick={() => setShowAddModal(false)}><X size={20} /></button>
                            </div>
                            <form className="admin-form" onSubmit={handleAddProgram}>
                                <div className="form-group-pro">
                                    <label>Nom du programme</label>
                                    <input
                                        type="text"
                                        value={newProgram.nom}
                                        onChange={(e) => setNewProgram({ ...newProgram, nom: e.target.value })}
                                        placeholder="Ex: Mastère Cybersécurité"
                                        required
                                    />
                                </div>
                                <div className="form-group-pro">
                                    <label>Description du cursus</label>
                                    <textarea
                                        value={newProgram.description}
                                        onChange={(e) => setNewProgram({ ...newProgram, description: e.target.value })}
                                        placeholder="Objectifs pédagogiques..."
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn-primary full-width mt-2" disabled={submitting}>
                                    {submitting ? 'Enregistrement...' : 'Valider le nouveau programme'}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default ProgramManagement;
