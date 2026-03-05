"use client";

import { X } from 'lucide-react';
import styles from './PhotoRevealModal.module.css';

interface PhotoRevealModalProps {
    isOpen: boolean;
    onClose: () => void;
    imageUrl?: string; // In real app
}

export default function PhotoRevealModal({ isOpen, onClose }: PhotoRevealModalProps) {
    if (!isOpen) return null;

    return (
        <>
            <div className={styles.overlay} onClick={onClose} />
            <div className={styles.modal}>
                <button className={styles.closeBtn} onClick={onClose}><X size={24} /></button>

                <div className={styles.imageContainer}>
                    <div className={styles.placeholder}>
                        {/* Simulating a real photo */}
                        <span style={{ fontSize: '3rem' }}>🧕</span>
                    </div>
                </div>

                <div className={styles.content}>
                    <h3>Photo Unlocked</h3>
                    <p>You have been granted access to view this profile photo for <strong>7 days</strong>.</p>
                    <p className={styles.disclaimer}>Please maintain privacy and fear Allah in your conduct.</p>
                </div>
            </div>
        </>
    );
}
