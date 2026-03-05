"use client";

import { Sparkles, Heart } from 'lucide-react';
import styles from './WelcomeModal.module.css';
import Button from './ui/Button';

interface WelcomeModalProps {
    isOpen: boolean;
    onStart: () => void;
}

export default function WelcomeModal({ isOpen, onStart }: WelcomeModalProps) {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.iconContainer}>
                    <Sparkles className={styles.icon} size={40} />
                    <div className={styles.dot} />
                </div>

                <h1 className={styles.title}>AHLAN WA SAHLAN!</h1>
                <p className={styles.subtitle}>Your profile is now discoverable.</p>

                <div className={styles.quoteCard}>
                    <Heart className={styles.heartIcon} size={24} />
                    <p className={styles.quoteText}>
                        "May Allah (SWT) grant you barakah in your search and unite you with a spouse who will be the coolness of your eyes and a companion in this life and the next."
                    </p>
                    <div className={styles.ameen}>
                        <div className={styles.divider} />
                        <span>ALLAHUMMA AMEEN</span>
                        <div className={styles.divider} />
                    </div>
                </div>

                <Button className={styles.startBtn} onClick={onStart}>
                    Start My Journey
                </Button>
            </div>
        </div>
    );
}
