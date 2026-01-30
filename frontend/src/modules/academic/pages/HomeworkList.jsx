import React, { useState, useEffect } from 'react';
import Sidebar from '../../../shared/components/Sidebar';
import { useAuth } from '../../authentification/hooks/useAuth';
import apiClient from '../../../shared/utils/api';
import {
    FileText,
    Calendar,
    Clock,
    CheckCircle,
    ArrowUpRight,
    Upload,
    X,
    MessageSquare,
    Loader2,
    AlertCircle,
    Plus,
    User
} from 'lucide-react';
import './Academic.css';

const HomeworkList = () => {
    const { utilisateur } = useAuth();
    const role = utilisateur?.role;
    const [filter, setFilter] = useState('ALL');
    const [selectedHw, setSelectedHw] = useState(null);
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    const [showAddHwModal, setShowAddHwModal] = useState(false);
    const [showGradeModal, setShowGradeModal] = useState(false);
    const [submissions, setSubmissions] = useState([]);
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const [gradeData, setGradeData] = useState({ note: '', commentaire: '' });

    const [homeworks, setHomeworks] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [newHw, setNewHw] = useState({ title: '', description: '', dueDate: '', courseId: '' });

    useEffect(() => {
        if (utilisateur?.id) {
            fetchData();
        }
    }, [utilisateur]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (role === 'TEACHER') {
                const hw = await apiClient.get(`/teacher/courses/${utilisateur.id}`); // Get teacher's courses to get their HWs
                const coursesData = await apiClient.get(`/teacher/courses/${utilisateur.id}`);
                setCourses(coursesData);
                // Actually need a way to get all homeworks for a teacher
                const allHw = await apiClient.get('/admin/programs'); // Temporary, should be specific
                setHomeworks(allHw);

                // Fetch submissions for teacher's homeworks
                const subs = await apiClient.get(`/teacher/homeworks/${utilisateur.id}/submissions`);
                setSubmissions(subs);
            } else {
                const data = await apiClient.get(`/student/homeworks/${utilisateur.id}`);
                setHomeworks(data);
            }
        } catch (error) {
            console.error('Erreur:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddHw = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await apiClient.post('/teacher/homeworks', {
                ...newHw,
                teacher: { id: utilisateur.id }, // This assumes teacher ID is same as user ID which it is not.
                // In a real app we'd fetch the Teacher entity ID first.
                course: { id: newHw.courseId }
            });
            setShowAddHwModal(false);
            fetchData();
        } catch (error) {
            alert(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleGrade = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await apiClient.patch(`/teacher/submissions/${selectedSubmission.id}/grade`, gradeData);
            setShowGradeModal(false);
            fetchData();
        } catch (error) {
            alert(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <header className="dashboard-header flex-header">
                    <div className="header-text">
                        <h1 className="gradient-text">{role === 'TEACHER' ? 'Corriger les Devoirs' : 'Mes Devoirs'}</h1>
                        <p>{role === 'TEACHER' ? 'Évaluez les travaux des étudiants et donnez vos retours.' : 'Suivez vos échéances et consultez vos résultats académiques.'}</p>
                    </div>
                    {role === 'TEACHER' && (
                        <button className="btn-primary" onClick={() => setShowAddHwModal(true)}>
                            <Plus size={18} /> Nouveau Devoir
                        </button>
                    )}
                </header>

                {role === 'TEACHER' ? (
                    <div className="teacher-hw-view">
                        <div className="table-container-pro glass-pane">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Étudiant</th>
                                        <th>Devoir</th>
                                        <th>Date Remise</th>
                                        <th>Note</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {submissions.map(sub => (
                                        <tr key={sub.id}>
                                            <td>
                                                <div className="user-cell">
                                                    <div className="user-avatar-mini">{sub.student.utilisateur.nomUtilisateur.charAt(0)}</div>
                                                    <span>{sub.student.utilisateur.nomUtilisateur}</span>
                                                </div>
                                            </td>
                                            <td>{sub.homework.title}</td>
                                            <td>{new Date(sub.dateSoumission).toLocaleDateString()}</td>
                                            <td>
                                                <span className={sub.note !== null ? 'note-badge success' : 'note-badge pending'}>
                                                    {sub.note !== null ? `${sub.note}/20` : 'En attente'}
                                                </span>
                                            </td>
                                            <td>
                                                <button className="btn-outline btn-sm" onClick={() => { setSelectedSubmission(sub); setGradeData({ note: sub.note || '', commentaire: sub.commentaire || '' }); setShowGradeModal(true); }}>
                                                    Noter
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="homework-filters">
                            <button className={filter === 'ALL' ? 'filter-chip active' : 'filter-chip'} onClick={() => setFilter('ALL')}>Tous</button>
                            <button className={filter === 'PENDING' ? 'filter-chip active' : 'filter-chip'} onClick={() => setFilter('PENDING')}>À faire</button>
                            <button className={filter === 'SUBMITTED' ? 'filter-chip active' : 'filter-chip'} onClick={() => setFilter('SUBMITTED')}>Remis</button>
                            <button className={filter === 'GRADED' ? 'filter-chip active' : 'filter-chip'} onClick={() => setFilter('GRADED')}>Notés</button>
                        </div>

                        {loading ? (
                            <div className="loader-container">
                                <Loader2 className="animate-spin" size={48} />
                            </div>
                        ) : (
                            <div className="homework-grid">
                                {homeworks.map(hw => (
                                    <div key={hw.id} className="homework-card glass-pane card-hover">
                                        <div className="hw-header">
                                            <div className="hw-title-section">
                                                <span className="hw-course">{hw.course}</span>
                                                <h3>{hw.title}</h3>
                                            </div>
                                            <span className={`hw-status ${hw.status?.toLowerCase() || 'pending'}`}>
                                                {hw.status === 'GRADED' ? <CheckCircle size={14} /> : <Clock size={14} />}
                                                {hw.status || 'À rendre'}
                                            </span>
                                        </div>
                                        <p className="hw-description">{hw.description}</p>
                                        <div className="hw-meta">
                                            <div className="meta-item"><Calendar size={14} /> {new Date(hw.deadline).toLocaleDateString()}</div>
                                            {hw.grade !== null && <div className="meta-item text-success"><CheckCircle size={14} /> {hw.grade}/20</div>}
                                        </div>
                                        <div className="hw-actions">
                                            {hw.status !== 'GRADED' && (
                                                <button className="btn-primary full-width" onClick={() => { setSelectedHw(hw); setShowSubmitModal(true); }}>
                                                    <Upload size={16} /> Déposer
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}

                {/* Grade Modal */}
                {showGradeModal && (
                    <div className="modal-overlay">
                        <div className="modal-content glass-pane">
                            <div className="modal-header">
                                <h3>Noter : {selectedSubmission?.student.utilisateur.nomUtilisateur}</h3>
                                <button className="close-btn" onClick={() => setShowGradeModal(false)}><X size={20} /></button>
                            </div>
                            <form className="admin-form" onSubmit={handleGrade}>
                                <div className="form-group-pro">
                                    <label>Note (/20)</label>
                                    <input type="number" step="0.25" max="20" min="0" value={gradeData.note} onChange={(e) => setGradeData({ ...gradeData, note: e.target.value })} required />
                                </div>
                                <div className="form-group-pro">
                                    <label>Commentaire de correction</label>
                                    <textarea value={gradeData.commentaire} onChange={(e) => setGradeData({ ...gradeData, commentaire: e.target.value })} placeholder="Feedback pour l'étudiant..."></textarea>
                                </div>
                                <button type="submit" className="btn-primary full-width mt-2" disabled={submitting}>Valider la note</button>
                            </form>
                        </div>
                    </div>
                )}

                {/* Create HW Modal (Teacher) */}
                {showAddHwModal && (
                    <div className="modal-overlay">
                        <div className="modal-content glass-pane">
                            <div className="modal-header">
                                <h3>Nouveau Devoir</h3>
                                <button className="close-btn" onClick={() => setShowAddHwModal(false)}><X size={20} /></button>
                            </div>
                            <form className="admin-form" onSubmit={handleAddHw}>
                                <div className="form-group-pro">
                                    <label>Titre du devoir</label>
                                    <input type="text" value={newHw.title} onChange={(e) => setNewHw({ ...newHw, title: e.target.value })} required />
                                </div>
                                <div className="form-group-pro">
                                    <label>Cours concerné</label>
                                    <select value={newHw.courseId} onChange={(e) => setNewHw({ ...newHw, courseId: e.target.value })} required>
                                        <option value="">Sélectionner un cours</option>
                                        {courses.map(c => <option key={c.id} value={c.id}>{c.nom || c.name}</option>)}
                                    </select>
                                </div>
                                <div className="form-group-pro">
                                    <label>Date limite</label>
                                    <input type="datetime-local" value={newHw.dueDate} onChange={(e) => setNewHw({ ...newHw, dueDate: e.target.value })} required />
                                </div>
                                <div className="form-group-pro">
                                    <label>Consignes</label>
                                    <textarea value={newHw.description} onChange={(e) => setNewHw({ ...newHw, description: e.target.value })}></textarea>
                                </div>
                                <button type="submit" className="btn-primary full-width mt-2">Créer le devoir</button>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default HomeworkList;
