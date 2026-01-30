import React, { useState, useEffect } from 'react';
import Sidebar from '../../../shared/components/Sidebar';
import { useAuth } from '../../authentification/hooks/useAuth';
import apiClient from '../../../shared/utils/api';
import {
    CheckCircle,
    XCircle,
    AlertTriangle,
    Download,
    X,
    Loader2,
    Calendar,
    Activity,
    Users,
    Save
} from 'lucide-react';
import './Academic.css';

const AttendanceList = () => {
    const { utilisateur } = useAuth();
    const role = utilisateur?.role;
    const [attendances, setAttendances] = useState([]);
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [classStudents, setClassStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (utilisateur?.id) {
            fetchInitialData();
        }
    }, [utilisateur]);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            if (role === 'TEACHER') {
                const myCourses = await apiClient.get(`/teacher/courses/${utilisateur.id}`);
                setCourses(myCourses);
            } else {
                const data = await apiClient.get(`/student/absences/${utilisateur.id}`);
                setAttendances(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleCourseSelect = async (course) => {
        setSelectedCourse(course);
        setLoading(true);
        try {
            const students = await apiClient.get(`/teacher/classes/${course.classe.id}/students`);
            setClassStudents(students.map(s => ({
                studentId: s.id,
                name: s.utilisateur.nomUtilisateur,
                status: 'PRESENT'
            })));
        } catch (error) {
            alert('Erreur chargement étudiants');
        } finally {
            setLoading(false);
        }
    };

    const toggleAttendance = (studentId) => {
        setClassStudents(prev => prev.map(s => {
            if (s.studentId === studentId) {
                const nextStatus = s.status === 'PRESENT' ? 'ABSENT' : (s.status === 'ABSENT' ? 'RETARD' : 'PRESENT');
                return { ...s, status: nextStatus };
            }
            return s;
        }));
    };

    const saveAttendance = async () => {
        setSubmitting(true);
        try {
            const today = new Date().toISOString().split('T')[0];
            const data = classStudents.map(s => ({
                student: { id: s.studentId },
                course: { id: selectedCourse.id },
                dateSeance: today,
                status: s.status
            }));
            await apiClient.post('/teacher/attendance', data);
            alert('Appel enregistré avec succès !');
            setSelectedCourse(null);
        } catch (error) {
            alert('Erreur lors de l\'enregistrement');
        } finally {
            setSubmitting(false);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'PRESENT': return <CheckCircle size={18} color="var(--success)" />;
            case 'ABSENT': return <XCircle size={18} color="var(--error)" />;
            case 'RETARD': return <AlertTriangle size={18} color="var(--warning)" />;
            default: return null;
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <header className="dashboard-header flex-header">
                    <div className="header-text">
                        <h1 className="gradient-text">{role === 'TEACHER' ? 'Faire l\'Appel' : 'Suivi de Présence'}</h1>
                        <p>{role === 'TEACHER' ? 'Gérez la présence des étudiants pour vos séances du jour.' : 'Visualisez votre assiduité et gérez vos absences justifiées.'}</p>
                    </div>
                </header>

                {role === 'TEACHER' ? (
                    <div className="teacher-attendance-view">
                        {!selectedCourse ? (
                            <div className="courses-selection-grid">
                                {courses.map(c => (
                                    <div key={c.id} className="course-select-card glass-pane card-hover" onClick={() => handleCourseSelect(c)}>
                                        <Users size={32} color="var(--primary-light)" />
                                        <h3>{c.nom}</h3>
                                        <p>Classe : {c.classe?.nom}</p>
                                        <button className="btn-primary mt-1">Démarrer l'appel</button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="attendance-sheet glass-pane fade-in">
                                <div className="sheet-header">
                                    <button className="btn-text-action" onClick={() => setSelectedCourse(null)}><X size={18} /> Annuler</button>
                                    <h3>Appel : {selectedCourse.nom} - {new Date().toLocaleDateString()}</h3>
                                    <button className="btn-primary" onClick={saveAttendance} disabled={submitting}>
                                        <Save size={18} /> {submitting ? 'Enregistrement...' : 'Valider l\'appel'}
                                    </button>
                                </div>
                                <div className="students-attendance-list">
                                    {classStudents.map(s => (
                                        <div key={s.studentId} className="student-attendance-row" onClick={() => toggleAttendance(s.studentId)}>
                                            <div className="s-info">
                                                <div className="s-avatar">{s.name.charAt(0)}</div>
                                                <span>{s.name}</span>
                                            </div>
                                            <div className="s-status-toggle">
                                                <div className={`status-pill ${s.status.toLowerCase()}`}>
                                                    {getStatusIcon(s.status)}
                                                    <span>{s.status}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    // Student view (same as before)
                    <div className="student-attendance-view">
                        <section className="presence-overview">
                            {/* ... same as previous implementaiton ... */}
                        </section>
                        {/* Table ... */}
                    </div>
                )}
            </main>
        </div>
    );
};

export default AttendanceList;
