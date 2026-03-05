"use client";

import { useState } from 'react';
import { Bell, Plus, ChevronRight, Lock } from 'lucide-react';
import { useGuardian } from '@/context/GuardianContext';
import GuardianHeader from '@/components/GuardianHeader';
import styles from './page.module.css';

export default function GuardianHomePage() {
    const { wards } = useGuardian();
    const [selectedWardId, setSelectedWardId] = useState('1');
    const [allowChat, setAllowChat] = useState(false);
    const [monitorChat, setMonitorChat] = useState(false);
    const [independentSearch, setIndependentSearch] = useState(true);
    const [showAllApprovals, setShowAllApprovals] = useState(false);

    const activeWard = wards.find(w => w.id === selectedWardId) || wards[0];

    const displayedApprovals = showAllApprovals
        ? activeWard.approvals
        : activeWard.approvals.slice(0, 2);

    return (
        <div className={styles.container}>
            <GuardianHeader />

            <div className={styles.wardSelector}>
                {wards.map(ward => (
                    <button
                        key={ward.id}
                        className={`${styles.wardItem} ${selectedWardId === ward.id ? styles.activeWardItem : ''}`}
                        onClick={() => {
                            setSelectedWardId(ward.id);
                            setShowAllApprovals(false);
                        }}
                    >
                        <div className={styles.wardAvatar}>
                            <img src={ward.avatar} alt={ward.name} />
                        </div>
                        <span>{ward.name}</span>
                    </button>
                ))}
                <button className={styles.addWardBtn}>
                    <div className={styles.addIcon}>
                        <Plus size={20} />
                    </div>
                    <span>Add New</span>
                </button>
            </div>

            <div className={styles.activeWardCard}>
                <div className={styles.wardProfile}>
                    <div className={styles.profileAvatar}>
                        <img src={activeWard.avatar} alt={activeWard.name} />
                    </div>
                    <div className={styles.profileInfo}>
                        <h2 style={{ color: '#000000', fontWeight: 800 }}>{activeWard.name}</h2>
                    </div>
                </div>
                <div className={styles.statsGrid}>
                    <div className={styles.statBox}>
                        <p>INTERESTS</p>
                        <h3>{activeWard.interests}</h3>
                    </div>
                </div>
            </div>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2>Pending Approvals</h2>
                    {activeWard.approvals.length > 2 && (
                        <button
                            className={styles.seeAll}
                            onClick={() => setShowAllApprovals(!showAllApprovals)}
                        >
                            {showAllApprovals ? 'See Less' : 'See All'}
                        </button>
                    )}
                </div>
                <div className={styles.approvalList}>
                    {displayedApprovals.length === 0 && (
                        <p className={styles.emptyState}>No pending approvals for {activeWard.name}.</p>
                    )}
                    {displayedApprovals.map(app => (
                        <div key={app.id} className={styles.approvalItem}>
                            <div className={styles.avatarInitial}>{app.initial}</div>
                            <div className={styles.approvalInfo}>
                                <h3>{app.name}</h3>
                                <div className={styles.approvalMeta}>
                                    <p className={styles.profession}>{app.profession}</p>
                                    <p className={styles.location}>{app.location}</p>
                                </div>
                            </div>
                            <ChevronRight size={20} className={styles.chevron} />
                        </div>
                    ))}
                </div>
            </section>

            <div className={styles.controlCard}>
                <div className={styles.controlHeader}>
                    <div className={styles.lockIcon}>
                        <Lock size={20} />
                    </div>
                    <div>
                        <h3>Manage {activeWard.name.split(' ')[0]}'s Permissions</h3>
                        <p>Control what {activeWard.name.split(' ')[0]} can do on the platform</p>
                    </div>
                </div>

                <div className={styles.toggleRow}>
                    <span>Allow Chat</span>
                    <label className={styles.switch}>
                        <input
                            type="checkbox"
                            checked={allowChat}
                            onChange={() => {
                                const newVal = !allowChat;
                                setAllowChat(newVal);
                                if (!newVal) setMonitorChat(false);
                            }}
                        />
                        <span className={styles.slider} />
                    </label>
                </div>

                <div className={styles.toggleRow}>
                    <span style={{ opacity: allowChat ? 1 : 0.5 }}>Monitor Chat</span>
                    <label className={`${styles.switch} ${!allowChat ? styles.disabledSwitch : ''}`}>
                        <input
                            type="checkbox"
                            checked={monitorChat}
                            disabled={!allowChat}
                            onChange={() => setMonitorChat(!monitorChat)}
                        />
                        <span className={styles.slider} />
                    </label>
                </div>

                <div className={`${styles.toggleRow} ${styles.toggleRowLarge}`}>
                    <div className={styles.toggleLabelGroup}>
                        <span>Independent Search</span>
                        <p className={styles.toggleSubtext}>Allow {activeWard.name.split(' ')[0]} to search candidates on discover</p>
                    </div>
                    <label className={styles.switch}>
                        <input
                            type="checkbox"
                            checked={independentSearch}
                            onChange={() => setIndependentSearch(!independentSearch)}
                            className={styles.purpleInput}
                        />
                        <span className={`${styles.slider} ${styles.purpleSlider}`} />
                    </label>
                </div>
            </div>
        </div>
    );
}
