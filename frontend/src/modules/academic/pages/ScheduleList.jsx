import React, { useState } from 'react';
import Sidebar from '../../../shared/components/Sidebar';
import { Calendar as CalendarIcon, Clock, MapPin, ChevronLeft, ChevronRight, User, Info, X } from 'lucide-react';
import './Schedule.css';

const ScheduleList = () => {
    const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

    const [scheduleData] = useState([
        { id: 1, day: 'Lundi', start: '08:30', end: '10:30', subject: 'Mathématiques Appliquées', room: 'Salle 102', teacher: 'Prof. Lambert', color: '#6366f1', type: 'CM' },
        { id: 2, day: 'Lundi', start: '10:45', end: '12:45', subject: 'Architecture Réseaux', room: 'Labo 02', teacher: 'Mme. Durand', color: '#ec4899', type: 'TP' },
        { id: 3, day: 'Mardi', start: '09:00', end: '12:00', subject: 'Intelligence Artificielle', room: 'Salle PC 1', teacher: 'Dr. Martin', color: '#8b5cf6', type: 'CM' },
        { id: 4, day: 'Mercredi', start: '14:00', end: '17:00', subject: 'Algorithmique Avancée', room: 'Salle 105', teacher: 'Dr. Martin', color: '#f59e0b', type: 'TD' },
        { id: 5, day: 'Jeudi', start: '08:00', end: '10:00', subject: 'Anglais Technique IT', room: 'Salle 201', teacher: 'Mme. White', color: '#10b981', type: 'TP' },
        { id: 6, day: 'Vendredi', start: '10:00', end: '12:00', subject: 'Gestion de Projet', room: 'Salle 108', teacher: 'M. Petit', color: '#ef4444', type: 'CM' },
    ]);

    const [selectedEvent, setSelectedEvent] = useState(null);

    const getPosition = (time) => {
        const [hours, minutes] = time.split(':').map(Number);
        const startHour = 8;
        return ((hours - startHour) * 60 + minutes) * (100 / 600);
    };

    const getHeight = (start, end) => {
        const [sH, sM] = start.split(':').map(Number);
        const [eH, eM] = end.split(':').map(Number);
        const duration = (eH - sH) * 60 + (eM - sM);
        return duration * (100 / 600);
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div className="header-text">
                        <h1 className="gradient-text">Emploi du Temps</h1>
                        <p>Planning hebdomadaire interactif de vos séances de cours.</p>
                    </div>
                    <div className="header-actions">
                        <div className="week-selector-pro glass-pane">
                            <button className="icon-btn-pro"><ChevronLeft size={18} /></button>
                            <span>Semaine du 26 Janvier - 31 Janvier</span>
                            <button className="icon-btn-pro"><ChevronRight size={18} /></button>
                        </div>
                    </div>
                </header>

                <div className="schedule-container-pro glass-pane">
                    <div className="schedule-grid-wrap">
                        <div className="time-col-pro">
                            <div className="time-cell-header"></div>
                            {timeSlots.map(time => (
                                <div key={time} className="time-cell-label">{time}</div>
                            ))}
                        </div>

                        <div className="days-col-container">
                            <div className="days-row-header">
                                {days.map(day => (
                                    <div key={day} className="day-label-pro">{day}</div>
                                ))}
                            </div>

                            <div className="grid-canvas">
                                {timeSlots.map((_, i) => (
                                    <div key={i} className="grid-h-line" style={{ top: `${(i * 60) * (100 / 600)}%` }}></div>
                                ))}
                                {days.map((_, i) => (
                                    <div key={i} className="grid-v-line" style={{ left: `${(i * 100) / 6}%` }}></div>
                                ))}

                                {scheduleData.map((item) => (
                                    <div
                                        key={item.id}
                                        className="schedule-event-pro"
                                        style={{
                                            left: `${days.indexOf(item.day) * (100 / 6)}%`,
                                            top: `${getPosition(item.start)}%`,
                                            height: `${getHeight(item.start, item.end)}%`,
                                            width: `${(100 / 6)}%`,
                                            borderColor: item.color,
                                            background: `${item.color}15`
                                        }}
                                        onClick={() => setSelectedEvent(item)}
                                    >
                                        <div className="event-inner-pro">
                                            <span className="ev-time">{item.start} - {item.end}</span>
                                            <span className="ev-subject">{item.subject}</span>
                                            <div className="ev-meta">
                                                <div className="ev-meta-sub"><MapPin size={10} /> {item.room}</div>
                                                <div className="ev-meta-sub"><User size={10} /> {item.teacher}</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Event Details Modal */}
                {selectedEvent && (
                    <div className="modal-overlay">
                        <div className="modal-content glass-pane">
                            <div className="modal-header">
                                <h3>Détails de la séance</h3>
                                <button className="close-btn" onClick={() => setSelectedEvent(null)}><X size={20} /></button>
                            </div>
                            <div className="modal-body-pro">
                                <span className="type-badge-pro" style={{ background: selectedEvent.color }}>{selectedEvent.type}</span>
                                <h2 className="mt-1">{selectedEvent.subject}</h2>
                                <div className="event-info-list">
                                    <div className="info-item-pro">
                                        <Clock size={18} />
                                        <span>{selectedEvent.day}, {selectedEvent.start} - {selectedEvent.end}</span>
                                    </div>
                                    <div className="info-item-pro">
                                        <User size={18} />
                                        <span>Enseignant : {selectedEvent.teacher}</span>
                                    </div>
                                    <div className="info-item-pro">
                                        <MapPin size={18} />
                                        <span>Salle : {selectedEvent.room}</span>
                                    </div>
                                </div>
                                <div className="modal-actions-pro mt-2">
                                    <button className="btn-primary full-width" onClick={() => alert('Ouverture du support de cours...')}>Accéder au cours</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default ScheduleList;
