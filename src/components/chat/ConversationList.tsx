import styles from './ConversationList.module.css';
import { MOCK_CONVERSATIONS, MOCK_USERS } from '@/data/mockData';

const AVATAR_COLORS = ['#1B4D3E', '#D4AF37', '#1E40AF', '#B91C1C', '#6D28D9'];

export default function ConversationList({
    onSelect,
    activeId
}: {
    onSelect: (id: string) => void;
    activeId: string | null;
}) {
    // Enrich mock conversations with user names
    const conversations = MOCK_CONVERSATIONS.map(conv => {
        const user = MOCK_USERS[conv.userId as keyof typeof MOCK_USERS];
        return { ...conv, name: user?.name || 'Unknown' };
    });

    return (
        <div className={styles.list}>
            {conversations.map((conv, index) => {
                const initial = conv.name.charAt(0);
                const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];

                return (
                    <div
                        key={conv.id}
                        className={`${styles.item} ${activeId === conv.userId ? styles.active : ''}`}
                        onClick={() => onSelect(conv.userId)}
                    >
                        <div className={styles.avatar} style={{ backgroundColor: avatarColor }}>
                            {initial}
                        </div>
                        <div className={styles.info}>
                            <div className={styles.header}>
                                <span className={styles.name}>{conv.name}</span>
                                <span className={styles.time}>{conv.time}</span>
                            </div>
                            <div className={styles.footer}>
                                <p className={styles.message}>{conv.lastMessage}</p>
                                {conv.unread > 0 && (
                                    <span className={styles.unreadBadge}>{conv.unread}</span>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
