"use client";

import Button from '@/components/ui/Button';
import PhotoRevealModal from '@/components/PhotoRevealModal';
import IncomingRequestModal from '@/components/IncomingRequestModal';
import { useState } from 'react';
import { User, Check, X, Clock, Send, ShieldCheck, MoreVertical, Plus } from 'lucide-react';
import styles from './page.module.css';

const MOCK_REQUESTS = [
    { id: '101', name: 'Ahmed Ali', age: 29, status: 'pending', type: 'incoming' },
    { id: '102', name: 'Zaid Hassan', age: 27, status: 'pending', type: 'incoming' },
    { id: '103', name: 'Hamza Malik', age: 26, status: 'matched', type: 'matches', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' }
];

export default function GuardianRequestsPage() {
    const [requests, setRequests] = useState(MOCK_REQUESTS);
    const [activeTab, setActiveTab] = useState<'incoming' | 'outgoing' | 'matches'>('incoming');
    const [selectedWard, setSelectedWard] = useState<'sara' | 'zainab'>('sara');
    const [showPhotoModal, setShowPhotoModal] = useState(false);
    const [showIncomingModal, setShowIncomingModal] = useState(false);

    const handleAction = (id: string, action: 'approve' | 'reject') => {
        setRequests(current =>
            current.map(r => r.id === id ? { ...r, status: action === 'approve' ? 'approved' : 'rejected' } : r)
        );
    };

    const filteredRequests = requests.filter(req => req.type === activeTab);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Photo Requests</h1>
            </div>

            <div className={styles.wardPills}>
                <button
                    className={`${styles.wardPill} ${selectedWard === 'sara' ? styles.activePill : ''}`}
                    onClick={() => setSelectedWard('sara')}
                >
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Sara Khan" />
                    Sara Khan
                </button>
                <button
                    className={`${styles.wardPill} ${selectedWard === 'zainab' ? styles.activePill : ''}`}
                    onClick={() => setSelectedWard('zainab')}
                >
                    <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" alt="Zainab Khan" />
                    Zainab Khan
                </button>
                <button className={styles.addWardBtn}>
                    <Plus size={16} />
                </button>
            </div>

            <div className={styles.tabsHeader}>
                <div className={styles.tabsContainer}>
                    <button className={`${styles.tab} ${activeTab === 'incoming' ? styles.activeTab : ''}`} onClick={() => setActiveTab('incoming')}>INCOMING <span className={styles.badge}>2</span></button>
                    <button className={`${styles.tab} ${activeTab === 'outgoing' ? styles.activeTab : ''}`} onClick={() => setActiveTab('outgoing')}>SENT</button>
                    <button className={`${styles.tab} ${activeTab === 'matches' ? styles.activeTab : ''}`} onClick={() => setActiveTab('matches')}>MY MATCHES</button>
                </div>
            </div>

            <div className={styles.contentArea}>
                <div className={styles.list}>
                    {filteredRequests.length === 0 && (
                        <div className={styles.card} style={{ textAlign: 'center', padding: '2rem', boxShadow: 'none', background: 'transparent' }}>
                            <p style={{ color: '#9CA3AF' }}>No {activeTab} found.</p>
                        </div>
                    )}
                    {filteredRequests.map(req => (
                        <div key={req.id} className={styles.glassCard}>
                            <div className={styles.cardHeader}>
                                <div className={styles.glassAvatarContainer}>
                                    {req.avatar ? (
                                        <img src={req.avatar} alt={req.name} className={styles.avatarImg} />
                                    ) : (
                                        <div className={styles.placeholderAvatar}>
                                            <User size={24} color="#6366f1" />
                                        </div>
                                    )}
                                    {req.type === 'matches' && (
                                        <div className={styles.verifiedBadge}>
                                            <ShieldCheck size={12} color="white" />
                                        </div>
                                    )}
                                </div>
                                <div className={styles.cardInfo}>
                                    <h3>{req.name}, {req.age}</h3>
                                    {req.type === 'incoming' && (
                                        <div className={styles.statusLabelOrange}>
                                            <Clock size={12} /> PENDING YOUR REVIEW
                                        </div>
                                    )}
                                    {req.type === 'matches' && (
                                        <div className={styles.statusLabelGrey}>
                                            MATCHED RECENTLY
                                        </div>
                                    )}
                                </div>
                                {req.type === 'matches' && (
                                    <button className={styles.moreOptionsBtn}>
                                        <MoreVertical size={18} />
                                    </button>
                                )}
                            </div>

                            <div className={styles.cardActions}>
                                {req.type === 'incoming' && (
                                    <>
                                        <button onClick={() => handleAction(req.id, 'reject')} className={styles.declineBtn}>Decline</button>
                                        <button onClick={() => handleAction(req.id, 'approve')} className={styles.approveSolidBtn}>Approve</button>
                                    </>
                                )}
                                {req.type === 'matches' && (
                                    <>
                                        <button className={styles.removeOutlineBtn}>
                                            <User size={16} /> Remove
                                        </button>
                                        <button className={styles.chatSolidBtn}>
                                            <Send size={16} /> Chat
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <PhotoRevealModal isOpen={showPhotoModal} onClose={() => setShowPhotoModal(false)} />
            <IncomingRequestModal isOpen={showIncomingModal} onClose={() => setShowIncomingModal(false)} senderName="Mohammed Saleem" />
        </div>
    );
}
