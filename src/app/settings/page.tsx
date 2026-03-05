"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    ChevronLeft,
    Trash2
} from 'lucide-react';
import styles from './page.module.css';

export default function SettingsPage() {
    const router = useRouter();
    const [discoverable, setDiscoverable] = useState(true);
    const [autoShare, setAutoShare] = useState(false);
    const [notifications, setNotifications] = useState(true);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button className={styles.backBtn} onClick={() => router.back()}>
                    <ChevronLeft size={24} />
                </button>
                <h1>Privacy & Safety</h1>
                <div style={{ width: 40 }} />
            </header>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Visibility</h3>
                <div className={styles.glassCard}>
                    <div className={styles.settingItem}>
                        <div className={styles.settingInfo}>
                            <span className={styles.label}>Profile Discoverability</span>
                            <span className={styles.description}>Show profile in the discover section for potential matches.</span>
                        </div>
                        <label className={styles.toggle}>
                            <input
                                type="checkbox"
                                checked={discoverable}
                                onChange={(e) => setDiscoverable(e.target.checked)}
                            />
                            <span className={styles.slider}></span>
                        </label>
                    </div>
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Photo Privacy</h3>
                <div className={styles.glassCard}>
                    <div className={styles.settingItem}>
                        <div className={styles.settingInfo}>
                            <span className={styles.label}>Smart Photo Share</span>
                            <span className={styles.description}>Show profile photo automatically when requesting another person's photo.</span>
                        </div>
                        <label className={styles.toggle}>
                            <input
                                type="checkbox"
                                checked={autoShare}
                                onChange={(e) => setAutoShare(e.target.checked)}
                            />
                            <span className={styles.slider}></span>
                        </label>
                    </div>
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Security</h3>
                <div className={styles.glassCard}>
                    <div className={styles.settingItem}>
                        <div className={styles.settingInfo}>
                            <span className={styles.label}>Account Security</span>
                            <span className={styles.description}>Manage password and two-factor authentication.</span>
                        </div>
                        <ChevronLeft size={18} style={{ transform: 'rotate(180deg)', color: '#CBD5E1' }} />
                    </div>
                    <div className={styles.settingItem}>
                        <div className={styles.settingInfo}>
                            <span className={styles.label}>Push Notifications</span>
                            <span className={styles.description}>Receive alerts for new matches and messages.</span>
                        </div>
                        <label className={styles.toggle}>
                            <input
                                type="checkbox"
                                checked={notifications}
                                onChange={(e) => setNotifications(e.target.checked)}
                            />
                            <span className={styles.slider}></span>
                        </label>
                    </div>
                </div>
            </div>

            <div className={styles.section}>
                <button className={styles.dangerBtn}>
                    Delete Account Permanently
                </button>
            </div>
        </div>
    );
}
