import React, { useState } from 'react';
import Sidebar from '../../../shared/components/Sidebar';
import { Search, Send, Paperclip, MoreVertical, Phone, Video, MessageSquare } from 'lucide-react';
import './Messaging.css';

const MessagingView = () => {
    const [conversations] = useState([
        { id: 1, name: 'M. Lambert', role: 'Enseignant', lastMsg: 'N\'oubliez pas vos calculatrices.', time: '14:20', unread: 2, online: true },
        { id: 2, name: 'Administration', role: 'Staff', lastMsg: 'La réunion est annulée.', time: 'Hier', unread: 0, online: false },
        { id: 3, name: 'Groupe Classe A', role: 'Groupe', lastMsg: 'Qui a fini le TP ?', time: '12:05', unread: 5, online: true },
        { id: 4, name: 'Mme Durand', role: 'Enseignant', lastMsg: 'Merci pour votre retour.', time: 'Lundi', unread: 0, online: false },
    ]);

    const [activeConv, setActiveConv] = useState(conversations[0]);
    const [messages, setMessages] = useState([
        { id: 1, text: "Bonjour, j'ai bien reçu votre demande concernant le TP d'informatique.", time: '14:15', sender: 'them' },
        { id: 2, text: "Merci Monsieur. Est-ce que le délai est reporté ?", time: '14:18', sender: 'me' },
        { id: 3, text: "Oui, vous avez jusqu'à vendredi prochain. N'oubliez pas vos calculatrices.", time: '14:20', sender: 'them' },
    ]);
    const [newMessage, setNewMessage] = useState('');

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const msg = {
            id: Date.now(),
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            sender: 'me'
        };

        setMessages([...messages, msg]);
        setNewMessage('');

        // Auto scroll (simulé) would be here
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main messaging-layout-pro">
                <div className="messaging-container-pro glass-pane">
                    {/* Sidebar Conversations */}
                    <aside className="conv-sidebar-pro">
                        <div className="conv-search-pro">
                            <div className="search-wrap-pro">
                                <Search size={16} />
                                <input type="text" placeholder="Rechercher une discussion..." />
                            </div>
                        </div>
                        <div className="conv-list-pro">
                            {conversations.map(conv => (
                                <div
                                    key={conv.id}
                                    className={`conv-item-pro ${activeConv?.id === conv.id ? 'active' : ''}`}
                                    onClick={() => setActiveConv(conv)}
                                >
                                    <div className="initial-avatar-pro">
                                        {conv.name.charAt(0)}
                                    </div>
                                    <div className="conv-details-pro">
                                        <div className="conv-top-pro">
                                            <span className="conv-name-pro">{conv.name}</span>
                                            <span className="conv-time-pro">{conv.time}</span>
                                        </div>
                                        <div className="conv-bottom-pro">
                                            <span className="conv-msg-pro">{conv.lastMsg}</span>
                                            {conv.unread > 0 && <span className="conv-unread-pro">{conv.unread}</span>}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </aside>

                    {/* Chat Area */}
                    <section className="chat-display-pro">
                        {activeConv ? (
                            <>
                                <header className="chat-header-pro">
                                    <div className="chat-user-pro">
                                        <div className="initial-avatar-pro">{activeConv.name.charAt(0)}</div>
                                        <div>
                                            <h3>{activeConv.name}</h3>
                                            <span className="status-label">{activeConv.online ? 'En ligne' : 'Hors ligne'}</span>
                                        </div>
                                    </div>
                                    <div className="chat-actions-pro">
                                        <button className="icon-btn-pro" onClick={() => alert('Appel audio indisponible')}><Phone size={18} /></button>
                                        <button className="icon-btn-pro" onClick={() => alert('Appel vidéo indisponible')}><Video size={18} /></button>
                                        <button className="icon-btn-pro"><MoreVertical size={18} /></button>
                                    </div>
                                </header>

                                <div className="chat-scroller-pro">
                                    {messages.map(m => (
                                        <div key={m.id} className={`msg-row-pro ${m.sender === 'me' ? 'outgoing' : 'incoming'}`}>
                                            <div className="msg-content-pro">
                                                <p>{m.text}</p>
                                                <span className="msg-time-pro">{m.time}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <form className="chat-input-pro" onSubmit={handleSendMessage}>
                                    <button type="button" className="icon-btn-pro"><Paperclip size={20} /></button>
                                    <input
                                        type="text"
                                        placeholder="Écrire un message académique..."
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                    />
                                    <button type="submit" className="send-btn-pro" disabled={!newMessage.trim()}>
                                        <Send size={18} />
                                    </button>
                                </form>
                            </>
                        ) : (
                            <div className="empty-chat-pro">
                                <MessageSquare size={48} />
                                <p>Sélectionnez une discussion pour commencer</p>
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
};

export default MessagingView;
