"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
    ChevronLeft,
    CheckCircle
} from 'lucide-react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';

export default function VerificationPage() {
    const router = useRouter();
    // For demonstration, we'll assume the user signed up with email
    // In a real app, this would come from auth context
    const [signupMethod] = useState<'email' | 'phone'>('email');

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button className={styles.backBtn} onClick={() => router.back()}>
                    <ChevronLeft size={24} />
                </button>
                <h1>Verifications</h1>
                <div style={{ width: 40 }} />
            </header>

            <div className={styles.content}>
                <div className={styles.heroSection}>
                    <h2 className={styles.title}>Trust & Safety</h2>
                    <p className={styles.subtitle}>
                        Earning verification badges increases your visibility and builds trust within the community.
                    </p>
                </div>

                {/* Identity Verification */}
                <div className={styles.glassCard}>
                    <div className={styles.cardHeader}>
                        <h3>Identity Verification</h3>
                    </div>
                    <div className={styles.itemList}>
                        <div className={styles.item}>
                            <div className={styles.itemMain}>
                                <div className={styles.info}>
                                    <span className={styles.label}>Upload ID</span>
                                    <span className={styles.desc}>
                                        National ID, Passport or Driving License
                                    </span>
                                </div>
                            </div>
                            <div className={styles.status}>
                                <div className={styles.verifiedBadge}>
                                    <CheckCircle size={14} /> Verified
                                </div>
                            </div>
                        </div>

                        <div className={styles.item}>
                            <div className={styles.itemMain}>
                                <div className={styles.info}>
                                    <span className={styles.label}>Selfie Liveliness</span>
                                    <span className={styles.desc}>3D face scan for identity matching</span>
                                </div>
                            </div>
                            <div className={styles.status}>
                                <div className={styles.verifiedBadge}>
                                    <CheckCircle size={14} /> Verified
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Verification */}
                <div className={styles.glassCard}>
                    <div className={styles.cardHeader}>
                        <h3>Contact Verification</h3>
                    </div>
                    <div className={styles.itemList}>
                        <div className={styles.item}>
                            <div className={styles.itemMain}>
                                <div className={styles.info}>
                                    <span className={styles.label}>Email Address</span>
                                    <span className={styles.desc}>ahmed***@example.com</span>
                                </div>
                            </div>
                            <div className={styles.status}>
                                {signupMethod === 'email' ? (
                                    <div className={styles.verifiedBadge}>
                                        <CheckCircle size={14} /> Verified
                                    </div>
                                ) : (
                                    <button className={styles.actionBtn}>Add</button>
                                )}
                            </div>
                        </div>

                        <div className={styles.item}>
                            <div className={styles.itemMain}>
                                <div className={styles.info}>
                                    <span className={styles.label}>Phone Number</span>
                                    <span className={styles.desc}>+44 7700 *** 111</span>
                                </div>
                            </div>
                            <div className={styles.status}>
                                {signupMethod === 'phone' ? (
                                    <div className={styles.verifiedBadge}>
                                        <CheckCircle size={14} /> Verified
                                    </div>
                                ) : (
                                    <button className={styles.actionBtn}>Add</button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.footer}>
                <div className={styles.trustNote}>
                    <span>Your data is encrypted and secure.</span>
                </div>
                <Button
                    className={styles.submitBtn}
                    onClick={() => router.back()}
                >
                    Done
                </Button>
            </div>
        </div>
    );
}
