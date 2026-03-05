"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Edit2, LogOut, Shield, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

export default function GuardianProfilePage() {
    const router = useRouter();
    const [isActive, setIsActive] = useState(true);

    const guardianInfo = {
        name: "Ahmed Khan",
        role: "Primary Guardian",
        email: "ahmed.khan@example.com",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button className={styles.backBtn} onClick={() => router.back()}>
                    <ChevronLeft size={24} />
                </button>
                <h1>Profile Settings</h1>
                <div style={{ width: 24 }} /> {/* Spacer */}
            </header>

            <div className={styles.profileCard}>
                <div className={styles.avatarSection}>
                    <img src={guardianInfo.avatar} alt={guardianInfo.name} className={styles.avatar} />
                    <div className={styles.editBadge}>
                        <Edit2 size={14} />
                    </div>
                </div>
                <div className={styles.infoSection}>
                    <h2>{guardianInfo.name}</h2>
                    <p>{guardianInfo.role}</p>
                </div>
                <Button className={styles.editProfileBtn}>
                    Edit Profile
                </Button>
            </div>

            <div className={styles.settingsList}>
                <div className={styles.settingItem}>
                    <div className={styles.settingLabel}>
                        <Shield size={20} className={styles.icon} />
                        <div>
                            <h3>Active Status</h3>
                            <p>Show as active to other guardians</p>
                        </div>
                    </div>
                    <label className={styles.switch}>
                        <input
                            type="checkbox"
                            checked={isActive}
                            onChange={() => setIsActive(!isActive)}
                        />
                        <span className={styles.slider} />
                    </label>
                </div>

                <div className={styles.settingItem} onClick={() => { }}>
                    <div className={styles.settingLabel}>
                        <div className={`${styles.iconContainer} ${styles.blueIcon}`}>
                            <Edit2 size={20} />
                        </div>
                        <h3>Account Details</h3>
                    </div>
                    <ArrowRight size={20} className={styles.chevron} />
                </div>

                <div className={`${styles.settingItem} ${styles.signOut}`} onClick={() => router.push('/login')}>
                    <div className={styles.settingLabel}>
                        <div className={`${styles.iconContainer} ${styles.redIcon}`}>
                            <LogOut size={20} />
                        </div>
                        <h3>Sign Out</h3>
                    </div>
                </div>
            </div>
        </div>
    );
}
