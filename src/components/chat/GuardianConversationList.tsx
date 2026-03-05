"use client";

import styles from './GuardianConversationList.module.css';
import { Search } from 'lucide-react';

const MOCK_GUARDIAN_CONVS = [
    { id: 'g1', name: 'Ibrahim', ward: 'Fatima', message: 'As-salamu alaykum, are you available?', time: '10:15 AM', unread: true },
    { id: 'g2', name: 'Yusuf', ward: 'Zaid', message: 'The meeting went well, alhamdulillah.', time: 'Yesterday', unread: false },
    { id: 'g3', name: 'Dr. Bilal', ward: 'Sarah', message: 'Waiting for your confirmation.', time: '2 days ago', unread: false },
];

export default function GuardianConversationList({ onSelect }: { onSelect: (id: string) => void }) {
    return (
        <div className={styles.container}>
            <div className={styles.searchWrapper}>
                <div className={styles.searchBar}>
                    <Search size={18} className={styles.searchIcon} />
                    <input type="text" placeholder="Search guardians..." />
                </div>
            </div>

            <div className={styles.list}>
                {MOCK_GUARDIAN_CONVS.map(conv => (
                    <div key={conv.id} className={styles.item} onClick={() => onSelect(conv.id)}>
                        <div className={styles.avatar}>
                            {conv.name.charAt(0)}
                        </div>
                        <div className={styles.content}>
                            <div className={styles.header}>
                                <div className={styles.nameSection}>
                                    <span className={styles.name}>{conv.name}</span>
                                    <span className={styles.guardianOf}>(Guardian of {conv.ward})</span>
                                </div>
                                <span className={styles.time}>{conv.time}</span>
                            </div>
                            <div className={styles.footer}>
                                <p className={styles.message}>{conv.message}</p>
                                {conv.unread && <div className={styles.unreadDot} />}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
