"use client";

import Button from '@/components/ui/Button';
import PhotoRevealModal from '@/components/PhotoRevealModal';
import IncomingRequestModal from '@/components/IncomingRequestModal';
import { useState, useEffect } from 'react';
import { User, Check, X, Clock, Send } from 'lucide-react';
import styles from './page.module.css';

const MOCK_REQUESTS = [
    { id: '101', name: 'Umemah', age: 28, status: 'pending', type: 'incoming' },
    { id: '102', name: 'Fatima', age: 24, status: 'approved', type: 'outgoing' },
    { id: '103', name: 'Sobia', age: 29, status: 'rejected', type: 'outgoing' },
    { id: '104', name: 'Sarah', age: 24, status: 'pending', type: 'incoming' }
];

export default function RequestsPage() {
    const [requests, setRequests] = useState(MOCK_REQUESTS);
    const [activeTab, setActiveTab] = useState<'incoming' | 'outgoing'>('incoming');
    const [showPhotoModal, setShowPhotoModal] = useState(false);
    const [showIncomingModal, setShowIncomingModal] = useState(false);

    useEffect(() => {
        if (localStorage.getItem('currentUser') === 'sara') {
            setRequests([
                { id: 'a1', name: 'Omar Farooq', age: 26, status: 'pending', type: 'incoming' },
                { id: 'a2', name: 'Zubair Ahmed', age: 28, status: 'pending', type: 'incoming' },
                { id: 'a3', name: 'Hamza Malik', age: 27, status: 'pending', type: 'incoming' },
                { id: 'a4', name: 'Bilal Khan', age: 30, status: 'pending', type: 'incoming' },
                { id: 'a5', name: 'Zaid Ali', age: 28, status: 'pending', type: 'incoming' },
                { id: 'a6', name: 'Usman Jamil', age: 29, status: 'pending', type: 'incoming' },
                { id: 'a7', name: 'Faisal Amin', age: 31, status: 'pending', type: 'incoming' },
                { id: 'a8', name: 'Saad Ahmed', age: 28, status: 'pending', type: 'incoming' },
            ]);
        }
    }, []);

    const handleAction = (id: string, action: 'approve' | 'reject') => {
        // In a real app, this would be an API call
        setRequests(current =>
            current.map(r => r.id === id ? { ...r, status: action === 'approve' ? 'approved' : 'rejected' } : r)
        );
    };

    const filteredRequests = requests.filter(req => req.type === activeTab);

    return (
        <div className={styles.container}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h1 className={styles.title} style={{ marginBottom: 0 }}>Photo Requests</h1>
                <button
                    onClick={() => setShowIncomingModal(true)}
                    style={{
                        background: 'transparent',
                        border: '1px solid #E5E7EB',
                        borderRadius: '6px',
                        padding: '4px 8px',
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                        color: '#6B7280'
                    }}
                >
                    Simulate Request
                </button>
            </div>

            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'incoming' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('incoming')}
                >
                    Incoming
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'outgoing' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('outgoing')}
                >
                    Sent
                </button>
            </div>

            <div className={styles.list}>
                {filteredRequests.length === 0 && (
                    <div className={styles.card} style={{ textAlign: 'center', padding: '2rem' }}>
                        <Clock size={40} style={{ color: '#9CA3AF', marginBottom: '1rem' }} />
                        <p>No {activeTab} requests found.</p>
                    </div>
                )}

                {filteredRequests.map(req => (
                    <div key={req.id} className={styles.card}>
                        <div className={styles.info}>
                            <div className={styles.avatar}>
                                {req.type === 'incoming' ? <User size={20} /> : <Send size={20} />}
                            </div>
                            <div className={styles.details}>
                                <h3 className={styles.name}>{req.name}, {req.age}</h3>
                                <p className={styles.status}>
                                    {req.status === 'pending' && <span className={styles.pending}><Clock size={12} /> {req.type === 'incoming' ? 'Pending your review' : 'Waiting for approval'}</span>}
                                    {req.status === 'approved' && <span className={styles.approved}><Check size={12} /> {req.type === 'incoming' ? 'You approved' : 'Request Accepted'}</span>}
                                    {req.status === 'rejected' && <span className={styles.rejected}><X size={12} /> {req.type === 'incoming' ? 'You declined' : 'Request Declined'}</span>}
                                </p>
                            </div>
                        </div>

                        {req.status === 'pending' && req.type === 'incoming' && (
                            <div className={styles.actions}>
                                <button onClick={() => handleAction(req.id, 'reject')} className={styles.rejectBtn}>Decline</button>
                                <button onClick={() => handleAction(req.id, 'approve')} className={styles.approveBtn}>Approve</button>
                            </div>
                        )}

                        {req.status === 'approved' && req.type === 'outgoing' && (
                            <Button
                                variant="outline"
                                style={{ fontSize: '0.8rem', padding: '0.5rem', width: 'auto' }}
                                onClick={() => setShowPhotoModal(true)}
                            >
                                View Photo
                            </Button>
                        )}
                    </div>
                ))}
            </div>

            <PhotoRevealModal
                isOpen={showPhotoModal}
                onClose={() => setShowPhotoModal(false)}
            />

            {/* Kept component import but removed trigger button for final view */}
            <IncomingRequestModal
                isOpen={showIncomingModal}
                onClose={() => setShowIncomingModal(false)}
                senderName="Mohammed Saleem"
            />
        </div>
    );
}
