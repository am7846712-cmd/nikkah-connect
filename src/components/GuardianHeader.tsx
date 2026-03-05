"use client";

import React from 'react';
import { Bell, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from './GuardianHeader.module.css';

interface GuardianHeaderProps {
    userName?: string;
}

const GuardianHeader: React.FC<GuardianHeaderProps> = ({ userName = "AHMED KHAN" }) => {
    const router = useRouter();

    return (
        <header className={styles.header}>
            <div className={styles.userSection}>
                <p className={styles.welcomeSub}>Welcome,</p>
                <h1 className={styles.welcomeName}>{userName}</h1>
            </div>
            <div className={styles.actions}>
                <button className={styles.notifBtn}>
                    <Bell size={24} />
                    <span className={styles.notifBadge} />
                </button>
                <button
                    className={styles.profileBtn}
                    onClick={() => router.push('/guardian/profile')}
                >
                    <User size={24} />
                </button>
            </div>
        </header>
    );
};

export default GuardianHeader;
