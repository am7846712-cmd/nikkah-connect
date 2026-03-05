"use client";

import ConversationList from '@/components/chat/ConversationList';
import ChatWindow from '@/components/chat/ChatWindow';
import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import styles from './page.module.css';

import { Suspense } from 'react';

function MessagesContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const urlChatId = searchParams.get('chatId');
    const [selectedChat, setSelectedChat] = useState<string | null>(null);

    useEffect(() => {
        if (urlChatId) {
            setSelectedChat(urlChatId);
        }
    }, [urlChatId]);

    const handleSelectChat = (id: string) => {
        setSelectedChat(id);
        router.push(`/messages?chatId=${id}`, { scroll: false });
    };

    return (
        <div className={styles.container}>
            <div className={`${styles.pane} ${styles.left} ${selectedChat ? styles.hiddenMobile : ''}`}>
                <header className={styles.header}>
                    <h1>Messages</h1>
                </header>
                <ConversationList activeId={selectedChat} onSelect={handleSelectChat} />
            </div>

            <div className={`${styles.pane} ${styles.right} ${!selectedChat ? styles.hiddenMobile : ''}`}>
                {selectedChat ? (
                    <ChatWindow
                        chatId={selectedChat}
                        onBack={() => {
                            setSelectedChat(null);
                            router.push('/messages', { scroll: false });
                        }}
                    />
                ) : (
                    <div className={styles.empty}>Select a conversation</div>
                )}
            </div>
        </div>
    );
}

export default function MessagesPage() {
    return (
        <Suspense fallback={<div className={styles.container}>Loading Messages...</div>}>
            <MessagesContent />
        </Suspense>
    );
}
