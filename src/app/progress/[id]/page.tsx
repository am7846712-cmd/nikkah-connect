"use client";

import { useRouter, useParams } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './page.module.css';

// Mock data for different journey types
const JOURNEY_DATA: Record<string, any> = {
    '1': {
        type: 'Arranged Marriage',
        location: 'New York, NY',
        steps: [
            { id: 1, label: 'Video Call', status: 'Finished', date: null },
            { id: 2, label: 'Questionnaires', status: 'Finished', date: null },
            { id: 3, label: 'Meeting with Parents', status: null, date: 'March 6, 2024' },
            { id: 4, label: 'Meeting with Siblings', status: null, date: 'March 9, 2024' },
            { id: 5, label: 'Physical Meeting', status: null, date: 'March 16, 2024' },
            { id: 6, label: '1-on-1 Meetings', status: 'Scheduled', date: null },
            { id: 7, label: 'Engagement', status: 'Scheduled', date: null },
        ]
    },
    '2': {
        type: 'Traditional Courtship',
        location: 'London, UK',
        steps: [
            { id: 1, label: 'Initial Meeting', status: 'Finished', date: null },
            { id: 2, label: 'Background Check', status: 'Finished', date: null },
            { id: 3, label: 'Family Introduction', status: null, date: 'February 15, 2024' },
            { id: 4, label: 'Engagement Ceremony', status: 'Scheduled', date: null },
        ]
    }
};

export default function ProgressPage() {
    const router = useRouter();
    const params = useParams();
    const journeyId = params?.id as string || '1';

    const journey = JOURNEY_DATA[journeyId] || JOURNEY_DATA['1'];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button className={styles.backBtn} onClick={() => router.back()}>
                    <ChevronLeft size={24} />
                    <span>Back</span>
                </button>
            </header>

            <div className={styles.content}>
                <h1 className={styles.title}>{journey.type}</h1>
                <p className={styles.location}>{journey.location}</p>

                <div className={styles.timelineList}>
                    {journey.steps.map((step: any) => (
                        <div key={step.id} className={styles.stepItem}>
                            <div className={styles.stepLabel}>{step.label}</div>
                            <div className={styles.stepRight}>
                                <span className={step.status === 'Finished' ? styles.statusFinished : styles.statusText}>
                                    {step.status || step.date}
                                </span>
                                <ChevronRight size={18} className={styles.chevron} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
