import { Check } from 'lucide-react';
import styles from './VerificationBadge.module.css';
import clsx from 'clsx';

interface VerificationBadgeProps {
    className?: string;
    size?: number;
}

export default function VerificationBadge({ className, size = 14 }: VerificationBadgeProps) {
    return (
        <div className={clsx(styles.badge, className)} title="Verified Profile">
            <Check size={size} strokeWidth={4} />
        </div>
    );
}
