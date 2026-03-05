"use client";

import { type FC } from 'react';
import styles from './ProfileCard.module.css';
import Button from '@/components/ui/Button';
import { Lock, MapPin, Briefcase, GraduationCap, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import VerificationBadge from './ui/VerificationBadge';

interface ProfileProps {
    id: string;
    name?: string;
    gender?: string;
    age: number;
    location: string;
    profession: string;
    education: string;
    bio: string;
    tags: string[];
    matchScore: number;
    isVerified?: boolean;
    onRequestPhoto?: (id: string) => void;
    hideRequestButton?: boolean;
    source?: string; // To track where the navigation came from
}

const ProfileCard: FC<ProfileProps> = ({
    id, name, gender, age, location, profession, education, bio, tags, matchScore, isVerified, onRequestPhoto, hideRequestButton, source
}) => {
    const router = useRouter();

    const getMatchColorClass = (score: number) => {
        if (score >= 80) return styles.matchHigh;
        if (score >= 60) return styles.matchMedium;
        return styles.matchLow;
    };

    const handleCardClick = () => {
        const url = source ? `/profile/${id}?source=${source}` : `/profile/${id}`;
        router.push(url);
    };

    return (
        <div className={`${styles.card} ${getMatchColorClass(matchScore)}`} onClick={handleCardClick}>
            <div className={styles.header}>
                <div className={styles.avatarContainer}>
                    <User size={40} className={styles.avatarImage} />
                </div>
                {/* Dynamically colored match badge */}
                <div className={styles.matchBadge}>
                    {matchScore}% Match
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.headlineWrapper}>
                    <div className={styles.nameInfo}>
                        <h2 className={styles.headline}>{name || (gender === 'female' ? 'Muslimah' : 'Muslim')}, {age}</h2>
                        {isVerified && <VerificationBadge size={18} />}
                    </div>
                </div>

                <div className={styles.details}>
                    <div className={styles.detail}>
                        <MapPin size={16} className={styles.icon} />
                        <span>{location}</span>
                    </div>
                    <div className={styles.detail}>
                        <Briefcase size={16} className={styles.icon} />
                        <span>{profession}</span>
                    </div>
                    <div className={styles.detail}>
                        <GraduationCap size={16} className={styles.icon} />
                        <span>{education}</span>
                    </div>
                </div>

                <p className={styles.bio}>{bio}</p>

                <div className={styles.tags}>
                    {tags.slice(0, 3).map((tag, idx) => (
                        <span key={idx} className={styles.tag}>{tag}</span>
                    ))}
                </div>

                {onRequestPhoto && !hideRequestButton && (
                    <div className={styles.footerActions}>
                        <Button
                            variant="primary"
                            className={styles.requestBtn}
                            onClick={(e: React.MouseEvent) => {
                                e.stopPropagation();
                                onRequestPhoto(id);
                            }}
                        >
                            <Lock size={18} />
                            Request Photo
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfileCard;
