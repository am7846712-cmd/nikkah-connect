"use client";

import { useState, useEffect } from 'react';
import Button from '@/components/ui/Button';
import { X, User, ChevronRight } from 'lucide-react';
import styles from './PhotoRequestModal.module.css';

interface PhotoRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    candidateName: string; // e.g. "Fatima"
    wards?: { id: string; name: string; avatar?: string }[];
}

export default function PhotoRequestModal({ isOpen, onClose, candidateName, wards }: PhotoRequestModalProps) {
    const [step, setStep] = useState<'select_ward' | 'confirm' | 'sent'>('confirm');
    const [selectedWardName, setSelectedWardName] = useState<string>('');

    useEffect(() => {
        if (isOpen) {
            if (wards && wards.length > 0) {
                setStep('select_ward');
            } else {
                setStep('confirm');
            }
        }
    }, [isOpen, wards]);

    if (!isOpen) return null;

    const handleSelectWard = (wardName: string) => {
        setSelectedWardName(wardName);
        setStep('confirm');
    };

    const handleSend = () => {
        // Simulate API call
        setTimeout(() => {
            setStep('sent');
        }, 500);
    };

    const handleClose = () => {
        if (wards && wards.length > 0) setStep('select_ward');
        else setStep('confirm');
        onClose();
    };

    return (
        <div className={styles.overlay}>
            <div className={`${styles.modal} ${step === 'select_ward' ? styles.modalSelectWard : ''}`}>
                <div className={styles.header}>
                    {step === 'select_ward' ? (
                        <>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#111827', margin: 0 }}>Request Photo for</h2>
                            <button className={styles.closeBtn} onClick={handleClose}><X size={20} /></button>
                        </>
                    ) : (
                        <div className={styles.logo}>
                            <span>💎</span> NikkahConnect
                        </div>
                    )}
                </div>

                <div className={styles.content}>
                    {step === 'select_ward' && wards ? (
                        <div className={styles.wardList}>
                            {wards.map(ward => (
                                <button key={ward.id} className={styles.wardSelectBtn} onClick={() => handleSelectWard(ward.name)}>
                                    <div className={styles.wardSelectInfo}>
                                        <div className={styles.wardSelectAvatar}>
                                            {ward.avatar ? <img src={ward.avatar} alt={ward.name} /> : <User size={20} />}
                                        </div>
                                        <div className={styles.wardSelectText}>
                                            <span className={styles.wardSelectName}>{ward.name}</span>
                                            <span className={styles.wardSelectLabel}>WARD</span>
                                        </div>
                                    </div>
                                    <ChevronRight size={20} color="#D1D5DB" />
                                </button>
                            ))}
                        </div>
                    ) : step === 'confirm' ? (
                        <>
                            <h2 className={styles.title}>Send Photo Request</h2>
                            <div className={styles.avatarPlaceholder}>
                                <div className={styles.silhouette}></div>
                            </div>
                            <p className={styles.description}>
                                A photo request will be sent to <strong>{candidateName}</strong> and her mahram for their approval.
                                {selectedWardName && <span><br />Requesting on behalf of: <strong>{selectedWardName}</strong></span>}
                            </p>
                            <Button onClick={handleSend} className={styles.actionBtn}>
                                Send Request
                            </Button>
                        </>
                    ) : (
                        <>
                            <h2 className={styles.title}>Photo Request Sent</h2>
                            <div className={styles.avatarPlaceholder}>
                                <div className={styles.silhouette}></div>
                            </div>
                            <p className={styles.description}>
                                Your request has been successfully sent to <strong>{candidateName}'s Mahram</strong>.
                                <br /><br />
                                You will be notified once they have reviewed your profile and approved the photo exchange.
                            </p>
                            <Button onClick={handleClose} className={`${styles.actionBtn} ${styles.doneBtn}`}>
                                Done
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
