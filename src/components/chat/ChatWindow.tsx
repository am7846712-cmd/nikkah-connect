"use client";

import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Phone, Send, Check, CheckCheck, Calendar, Route } from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from './ChatWindow.module.css';
import { MOCK_USERS, MOCK_MESSAGES } from '@/data/mockData';

interface ChatWindowProps {
    chatId: string | null;
    onBack: () => void;
}

export default function ChatWindow({ chatId, onBack }: ChatWindowProps) {
    const [newMessage, setNewMessage] = useState('');
    const [messages, setMessages] = useState<any[]>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const conversation = chatId ? MOCK_MESSAGES[chatId as keyof typeof MOCK_MESSAGES] : [];
    const conversationUser = chatId ? MOCK_USERS[chatId as keyof typeof MOCK_USERS] : null;

    useEffect(() => {
        if (conversation) {
            setMessages(conversation);
        } else {
            setMessages([]);
        }
    }, [chatId, conversation]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const msg = {
            id: Date.now(),
            text: newMessage,
            sender: 'me',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'sent'
        };

        setMessages([...messages, msg]);
        setNewMessage('');
    };

    const handleScheduleMeeting = () => {
        const meetingMsg = {
            id: Date.now(),
            text: 'Would you like to schedule a formal family meeting?',
            type: 'meeting_request',
            sender: 'me',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages([...messages, meetingMsg]);
    };

    const handleViewJourney = () => {
        if (chatId) {
            router.push(`/progress/${chatId}`);
        }
    };

    if (!chatId || !conversationUser) {
        return (
            <div className={styles.emptyContainer}>
                <p>Select a conversation to start chatting</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button className={styles.backBtn} onClick={onBack}>
                    <ArrowLeft size={24} />
                </button>
                <div className={styles.headerTitle}>
                    <div className={styles.avatar}>
                        {conversationUser.name.charAt(0)}
                    </div>
                    <div className={styles.headerText}>
                        <h2>{conversationUser.name}</h2>
                        <span className={styles.status}>
                            <span className={styles.statusDot} />
                            {conversationUser.status || 'Active now'}
                        </span>
                    </div>
                </div>
                <div className={styles.headerActions}>
                    <button className={styles.actionBtn} onClick={handleScheduleMeeting} title="Schedule Meeting"><Calendar size={20} /></button>
                    <button className={styles.actionBtn}><Phone size={20} /></button>
                    <button className={styles.actionBtn} onClick={handleViewJourney} title="View Journey"><Route size={20} /></button>
                </div>
            </header>

            <div className={styles.messagesArea}>
                <div className={styles.dateDivider}>
                    <span>Today</span>
                </div>

                {messages.map((msg) => (
                    msg.type === 'meeting_request' ? (
                        <div key={msg.id} className={styles.meetingCardWrapper}>
                            <div className={styles.meetingCard}>
                                <div className={styles.meetingHeader}>
                                    <Calendar size={24} className={styles.meetingIcon} />
                                    <h3>Family Meeting Request</h3>
                                </div>
                                <p>Proposing a formal introduction between families.</p>
                                <div className={styles.meetingActions}>
                                    <button className={styles.acceptBtn}>Accept Request</button>
                                    <button className={styles.declineBtn}>Maybe Later</button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div key={msg.id} className={`${styles.messageWrapper} ${msg.sender === 'me' ? styles.me : styles.them}`}>
                            <div className={styles.bubble}>
                                {msg.text}
                                <div className={styles.messageFooter}>
                                    <span className={styles.time}>{msg.time}</span>
                                    {msg.sender === 'me' && (
                                        <span className={styles.statusIcon}>
                                            {msg.status === 'read' ? <CheckCheck size={14} /> : <Check size={14} />}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    )
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className={styles.inputContainer}>
                <form className={styles.inputForm} onSubmit={handleSend}>
                    <div className={styles.pillInput}>
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            className={styles.input}
                        />
                        <button type="submit" className={styles.sendIconBtn} disabled={!newMessage.trim()}>
                            <Send size={20} />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
