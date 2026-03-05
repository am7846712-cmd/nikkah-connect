"use client";

import { Plus, ChevronRight, UserPlus, Edit2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useGuardian } from '@/context/GuardianContext';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function GuardianWardsPage() {
    const { wards, updateWardStatus } = useGuardian();
    const router = useRouter();

    const toggleStatus = (id: string, currentStatus: 'Active' | 'Inactive') => {
        updateWardStatus(id, currentStatus === 'Active' ? 'Inactive' : 'Active');
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>My Wards</h1>
                <Button className={styles.addBtn}>
                    <UserPlus size={18} /> Add New
                </Button>
            </header>

            <div className={styles.wardList}>
                {wards.map(ward => (
                    <div key={ward.id} className={styles.wardItem}>
                        <div className={styles.wardMain}>
                            <div className={styles.avatar}>
                                <img src={ward.avatar} alt={ward.name} />
                            </div>
                            <div className={styles.info}>
                                <h3>{ward.name}</h3>
                                <span className={`${styles.statusBadge} ${ward.status === 'Active' ? styles.statusActive : styles.statusInactive}`}>
                                    {ward.status}
                                </span>
                            </div>
                            <div className={styles.actions}>
                                <div className={styles.toggleContainer}>
                                    <label className={styles.switch}>
                                        <input
                                            type="checkbox"
                                            checked={ward.status === 'Active'}
                                            onChange={() => toggleStatus(ward.id, ward.status)}
                                        />
                                        <span className={styles.slider} />
                                    </label>
                                </div>
                                <Button className={styles.editBtn} variant="outline" onClick={() => router.push(`/guardian/wards/${ward.id}/edit`)}>
                                    <Edit2 size={14} /> Edit Profile
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
