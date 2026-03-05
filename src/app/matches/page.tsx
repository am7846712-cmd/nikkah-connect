"use client";

import ProfileCard from '@/components/ProfileCard';
import styles from '../dashboard/page.module.css';
import matchStyles from './page.module.css';
import { useRouter } from 'next/navigation';

// Mock Data for Matches - Only show profiles where photo request was accepted
const ALL_POTENTIAL_MATCHES = [
    {
        id: '1',
        name: 'Fatima',
        age: 24,
        location: 'London, UK',
        profession: 'Pharmacist',
        education: 'Masters',
        bio: 'Family oriented, seeking someone who values deen and character. I love traveling and reading.',
        tags: ['Hijabi', 'Practicing', 'Calm'],
        matchScore: 92,
        photoRequestAccepted: true,
        isVerified: true
    },
    {
        id: '2',
        name: 'Aisha',
        age: 27,
        location: 'Manchester, UK',
        profession: 'Teacher',
        education: 'Bachelors',
        bio: 'Looking for someone with strong Islamic values and family commitment.',
        tags: ['Modest', 'Family-oriented'],
        matchScore: 88,
        photoRequestAccepted: false,
        isVerified: false
    }
];

// Filter to only show accepted matches
const MATCHES = ALL_POTENTIAL_MATCHES.filter(match => match.photoRequestAccepted);

export default function MatchesPage() {
    const router = useRouter();

    const handleViewPhoto = (id: string) => {
        alert('Photo viewing feature - Coming soon!');
    };

    const handleMessage = (id: string) => {
        router.push(`/messages?chatId=${id}`);
    };

    const handleViewJourney = (id: string) => {
        router.push(`/progress/${id}`);
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Your Matches</h1>
                <p>Connections ready for conversation</p>
            </header>

            <div className={styles.feed}>
                {MATCHES.length === 0 ? (
                    <div className={matchStyles.emptyState}>
                        <p>No matches yet. Send photo requests to potential matches to start connecting!</p>
                    </div>
                ) : (
                    MATCHES.map(profile => (
                        <div key={profile.id} className={matchStyles.matchItem}>
                            <ProfileCard
                                {...profile}
                                onRequestPhoto={undefined}
                                hideRequestButton={true}
                                source="matches"
                            />
                            <div className={matchStyles.actionButtons}>
                                <button
                                    onClick={() => handleViewPhoto(profile.id)}
                                    className={matchStyles.viewPhotoBtn}
                                >
                                    📷 View Photo
                                </button>
                                <button
                                    onClick={() => handleMessage(profile.id)}
                                    className={matchStyles.messageBtn}
                                >
                                    💬 Message
                                </button>
                                <button
                                    onClick={() => handleViewJourney(profile.id)}
                                    className={matchStyles.viewJourneyBtn}
                                >
                                    🗓️ View Journey
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
