"use client";

import Button from '@/components/ui/Button';
import styles from './IncomingRequestModal.module.css';
import { useState, useEffect } from 'react';

interface IncomingRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    senderName: string;
}

export default function IncomingRequestModal({ isOpen, onClose, senderName }: IncomingRequestModalProps) {
    const [step, setStep] = useState<'initial' | 'success'>('initial');

    // Reset step when modal opens
    if (!isOpen && step !== 'initial') {
        const timer = setTimeout(() => setStep('initial'), 500);
        // We'll handle reset logic better or just rely on re-mount if it was unmounted.
        // Actually since it's controlled, parent unmounts it. But we should reset if it opens again.
    }

    // Better reset approach: Use effect or key. 
    // Since component likely stays mounted but hidden/shown:
    // We should reset when !isOpen via Effect.

    if (!isOpen) return null;

    const handleApprove = () => {
        setStep('success');
    };

    const handleClose = () => {
        onClose();
        setTimeout(() => setStep('initial'), 300);
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.logo}>
                    <div className={styles.crescentIcon}>🌙</div>
                </div>
                <h2 className={styles.brandName}>NikahConnect</h2>

                {step === 'initial' ? (
                    <>
                        <div className={styles.content}>
                            <p className={styles.title}>
                                Your photo has been requested by <br />
                                <strong>{senderName}</strong>.
                            </p>
                            <p className={styles.subtitle}>
                                If you approve, your mehram will be able to review his photos.
                            </p>
                        </div>

                        <div className={styles.actions}>
                            <button className={styles.declineBtn} onClick={handleClose}>
                                Decline
                            </button>
                            <Button className={styles.approveBtn} onClick={handleApprove}>
                                Approve
                            </Button>
                        </div>
                    </>
                ) : (
                    <>
                        <div className={styles.content}>
                            <p className={styles.title} style={{ color: '#1B4D3E' }}>
                                Request Approved!
                            </p>
                            <p className={styles.subtitle}>
                                You have granted access. You can now communicate further.
                            </p>
                        </div>
                        <div className={styles.actions}>
                            <Button className={styles.approveBtn} onClick={handleClose}>
                                Done
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
