import React, { useState, useEffect } from 'react';
import Sidebar from '../../../shared/components/Sidebar';
import { useAuth } from '../../authentification/hooks/useAuth';
import apiClient from '../../../shared/utils/api';
import {
    FileText,
    PlayCircle,
    Download,
    Search as SearchIcon,
    ChevronRight,
    ExternalLink,
    Loader2,
    Layers,
    User,
    Plus,
    X,
    Upload,
    Trash2
} from 'lucide-react';
import './Academic.css';

const CourseList = () => {
    const { utilisateur } = useAuth();
    const role = utilisateur?.role;
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCourse, setActiveCourse] = useState(null);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    // Teacher specific
    const [showAddResource, setShowAddResource] = useState(false);
    const [newResource, setNewResource] = useState({ titre: '', typeFichier: 'PDF', urlFichier: '' });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (utilisateur?.id) {
            fetchCourses();
        }
    }, [utilisateur]);

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const endpoint = role === 'TEACHER'
                ? `/teacher/courses/${utilisateur.id}`
                : `/student/courses/${utilisateur.id}`;
            const data = await apiClient.get(endpoint);
            setCourses(data);
        } catch (error) {
            console.error('Erreur chargement cours:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddResource = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await apiClient.post(`/teacher/courses/${activeCourse}/resources`, newResource);
            setShowAddResource(false);
            setNewResource({ titre: '', typeFichier: 'PDF', urlFichier: '' });
            fetchCourses();
        } catch (error) {
            alert('Erreur: ' + error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const filteredCourses = courses.filter(c => {
        const name = c.name || c.nom; // Support both DTO and Entity field names
        const teacherStr = c.teacher || '';
        return name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            teacherStr.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const getResIcon = (type) => {
        switch (type?.toUpperCase()) {
            case 'PDF': return <FileText size={20} color="#ef4444" />;
            case 'VIDEO': return <PlayCircle size={20} color="#8b5cf6" />;
            default: return <Download size={20} color="#f59e0b" />;
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <header className="dashboard-header flex-header">
                    <div className="header-text">
                        <h1 className="gradient-text">{role === 'TEACHER' ? 'Gestion de mes Cours' : 'Mes Cours & Ressources'}</h1>
                        <p>{role === 'TEACHER' ? 'Organisez vos modules et partagez des ressources avec vos étudiants.' : 'Explorez vos modules d\'apprentissage et supports pédagogiques.'}</p>
                    </div>
                </header>

                <div className="course-search-bar glass-pane">
                    <SearchIcon size={20} color="var(--text-muted)" />
                    <input
                        type="text"
                        placeholder="Rechercher une matière..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {loading ? (
                    <div className="loader-container">
                        <Loader2 className="animate-spin" size={48} />
                    </div>
                ) : (
                    <div className="courses-list-stack">
                        {filteredCourses.length === 0 && <p className="text-muted">Aucun cours trouvé.</p>}
                        {filteredCourses.map(course => (
                            <div key={course.id} className={`course-expandable-card glass-pane card-hover ${activeCourse === course.id ? 'active' : ''}`}>
                                <div className="course-main-info" onClick={() => setActiveCourse(activeCourse === course.id ? null : course.id)}>
                                    <div className="course-brand-icon">
                                        <Layers size={24} />
                                    </div>
                                    <div className="course-text-meta">
                                        <h3>{course.name || course.nom}</h3>
                                        <div className="course-subtitle">
                                            <User size={14} />
                                            <span>{course.teacher || (utilisateur.nomUtilisateur)}</span>
                                            <span className="dot">•</span>
                                            <span className="res-count">{course.resources?.length || 0} ressources</span>
                                        </div>
                                    </div>
                                    <button className={`expand-btn ${activeCourse === course.id ? 'is-expanded' : ''}`}>
                                        <ChevronRight size={20} />
                                    </button>
                                </div>

                                {activeCourse === course.id && (
                                    <div className="course-details-expand fade-in">
                                        <div className="course-desc-box">
                                            <div className="flex-justify-between">
                                                <label>Description du cours</label>
                                                {role === 'TEACHER' && (
                                                    <button className="btn-primary btn-sm" onClick={() => setShowAddResource(true)}>
                                                        <Plus size={14} /> Ajouter une ressource
                                                    </button>
                                                )}
                                            </div>
                                            <p>{course.description || "Aucune description disponible."}</p>
                                        </div>

                                        <div className="resources-section">
                                            <h4>Supports pédagogiques</h4>
                                            <div className="resources-grid-pro">
                                                {course.resources?.map(res => (
                                                    <div key={res.id} className="resource-pro-item glass-pane">
                                                        <div className="res-type-badge">
                                                            {getResIcon(res.typeFichier)}
                                                        </div>
                                                        <div className="res-info-pro">
                                                            <span className="res-title-text">{res.titre}</span>
                                                            <span className="res-subtitle-text">{res.typeFichier} • {new Date(res.datePublication || Date.now()).toLocaleDateString()}</span>
                                                        </div>
                                                        <div className="res-actions">
                                                            <a href={res.urlFichier} target="_blank" rel="noreferrer" className="res-download-btn">
                                                                <ExternalLink size={18} />
                                                            </a>
                                                            {role === 'TEACHER' && (
                                                                <button className="res-download-btn delete"><Trash2 size={16} /></button>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Add Resource Modal */}
                {showAddResource && (
                    <div className="modal-overlay">
                        <div className="modal-content glass-pane">
                            <div className="modal-header">
                                <h3>Nouvelle Ressource</h3>
                                <button className="close-btn" onClick={() => setShowAddResource(false)}><X size={20} /></button>
                            </div>
                            <form className="admin-form" onSubmit={handleAddResource}>
                                <div className="form-group-pro">
                                    <label>Titre du document</label>
                                    <input
                                        type="text"
                                        value={newResource.titre}
                                        onChange={(e) => setNewResource({ ...newResource, titre: e.target.value })}
                                        placeholder="Ex: Chapitre 1 - Introduction"
                                        required
                                    />
                                </div>
                                <div className="form-grid">
                                    <div className="form-group-pro">
                                        <label>Type</label>
                                        <select
                                            value={newResource.typeFichier}
                                            onChange={(e) => setNewResource({ ...newResource, typeFichier: e.target.value })}
                                        >
                                            <option value="PDF">Document PDF</option>
                                            <option value="VIDEO">Lien Vidéo</option>
                                            <option value="ZIP">Archive ZIP</option>
                                        </select>
                                    </div>
                                    <div className="form-group-pro">
                                        <label>URL du fichier</label>
                                        <input
                                            type="text"
                                            value={newResource.urlFichier}
                                            onChange={(e) => setNewResource({ ...newResource, urlFichier: e.target.value })}
                                            placeholder="Lien vers le support (Drive, etc.)"
                                            required
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="btn-primary full-width mt-2" disabled={submitting}>
                                    {submitting ? 'Publication...' : 'Publier la ressource'}
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default CourseList;
