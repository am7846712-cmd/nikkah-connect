"use client";

import GuardianConversationList from '@/components/chat/GuardianConversationList';
import ChatWindow from '@/components/chat/ChatWindow';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Settings, User } from 'lucide-react';
import styles from './page.module.css';

export default function GuardianMessagesPage() {
    const router = useRouter();
    const [selectedChat, setSelectedChat] = useState<string | null>(null);
    const [msgTab, setMsgTab] = useState<'guardian' | 'personal'>('guardian');
    const [selectedWard, setSelectedWard] = useState<'sara' | 'zainab'>('sara');

    const handleSelectChat = (id: string) => {
        setSelectedChat(id);
    };

    return (
        <div className={styles.container}>
            <div className={`${styles.pane} ${styles.left} ${selectedChat ? styles.hiddenMobile : ''}`}>
                <header className={styles.header}>
                    <div className={styles.headerTop}>
                        <h1>Messages</h1>
                        <button className={styles.settingsBtn}><Settings size={20} /></button>
                    </div>

                    <div className={styles.mainTabs}>
                        <button
                            className={`${styles.mainTab} ${msgTab === 'guardian' ? styles.activeMainTab : ''}`}
                            onClick={() => setMsgTab('guardian')}
                        >
                            <User size={16} /> GUARDIAN
                        </button>
                        <button
                            className={`${styles.mainTab} ${msgTab === 'personal' ? styles.activeMainTab : ''}`}
                            onClick={() => setMsgTab('personal')}
                        >
                            <User size={16} /> PERSONAL
                        </button>
                    </div>

                    {msgTab === 'guardian' && (
                        <div className={styles.wardPills}>
                            <button
                                className={`${styles.wardPill} ${selectedWard === 'sara' ? styles.activePill : ''}`}
                                onClick={() => setSelectedWard('sara')}
                            >
                                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Sara" />
                                Sara
                            </button>
                            <button
                                className={`${styles.wardPill} ${selectedWard === 'zainab' ? styles.activePill : ''}`}
                                onClick={() => setSelectedWard('zainab')}
                            >
                                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" alt="Zainab" />
                                Zainab
                            </button>
                        </div>
                    )}
                </header>

                {msgTab === 'guardian' && (
                    <div className={styles.monitoringLabel}>
                        MONITORING {selectedWard === 'sara' ? 'SARA' : 'ZAINAB'} KHAN
                    </div>
                )}

                <GuardianConversationList onSelect={handleSelectChat} />
            </div>

            <div className={`${styles.pane} ${styles.right} ${!selectedChat ? styles.hiddenMobile : ''}`}>
                {selectedChat ? (
                    <ChatWindow
                        chatId={selectedChat}
                        onBack={() => setSelectedChat(null)}
                    />
                ) : (
                    <div className={styles.empty}>Select a guardian to chat</div>
                )}
            </div>
        </div>
    );
}
