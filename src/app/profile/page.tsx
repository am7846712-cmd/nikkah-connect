"use client";

import { useState, useEffect } from 'react';

import Button from '@/components/ui/Button';
import {
    User,
    Settings,
    Edit3,
    Shield,
    LogOut,
    ChevronRight,
    Award,
    Eye,
    Star,
    Bell,
    HelpCircle,
    Lock
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function ProfilePage() {
    const router = useRouter();
    const [profileName, setProfileName] = useState('Ahmed Mustafa');
    const [membership, setMembership] = useState('Premium Member');

    useEffect(() => {
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser === 'sara') {
            setProfileName('Sara Khan');
            setMembership('Standard Member');
        }
    }, []);

    const handleLogout = () => {
        router.replace('/');
    };

    return (
        <div className={styles.container}>
            <div className={styles.profileHeader}>
                <div className={styles.avatarWrapper}>
                    <div className={styles.avatar}>
                        <User size={48} />
                    </div>
                    <div className={styles.premiumBadge}>
                        <Award size={16} />
                    </div>
                </div>
                <div className={styles.userDetails}>
                    <h1>{profileName}</h1>
                    <p className={styles.membership}>{membership}</p>
                </div>
            </div>

            <div className={styles.statsRow}>
                <div className={styles.statCard} style={{ gridColumn: 'span 2' }}>
                    <span className={styles.statValue}>124</span>
                    <span className={styles.statLabel}>Total Profile Views</span>
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Profile Management</h3>
                <div className={styles.glassCard}>
                    <button className={styles.menuItem} onClick={() => router.push('/profile/edit')}>
                        <div className={styles.iconWrapper}>
                            <Edit3 size={20} />
                        </div>
                        <span>Edit Profile</span>
                        <ChevronRight size={18} className={styles.chevron} />
                    </button>
                    <button className={styles.menuItem} onClick={() => router.push('/profile/verification')}>
                        <div className={styles.iconWrapper}>
                            <Shield size={20} />
                        </div>
                        <span>Verifications</span>
                        <span className={styles.badge}>Pending</span>
                        <ChevronRight size={18} className={styles.chevron} />
                    </button>
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Account & Privacy</h3>
                <div className={styles.glassCard}>
                    <button className={styles.menuItem} onClick={() => router.push('/settings')}>
                        <div className={styles.iconWrapper}>
                            <Lock size={20} />
                        </div>
                        <span>Privacy & Safety</span>
                        <ChevronRight size={18} className={styles.chevron} />
                    </button>
                    <button className={styles.menuItem}>
                        <div className={styles.iconWrapper}>
                            <Bell size={20} />
                        </div>
                        <span>Notifications</span>
                        <ChevronRight size={18} className={styles.chevron} />
                    </button>
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Support</h3>
                <div className={styles.glassCard}>
                    <button className={styles.menuItem}>
                        <div className={styles.iconWrapper}>
                            <HelpCircle size={20} />
                        </div>
                        <span>Help & Support</span>
                        <ChevronRight size={18} className={styles.chevron} />
                    </button>
                </div>
            </div>

            <Button
                variant="outline"
                className={styles.logoutBtn}
                onClick={handleLogout}
            >
                <LogOut size={18} style={{ marginRight: '8px' }} />
                Log Out
            </Button>
        </div>
    );
}
