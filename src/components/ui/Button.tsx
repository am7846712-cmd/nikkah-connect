"use strict";

import { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';
import { Loader2 } from 'lucide-react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'ghost';
    isLoading?: boolean;
}

export default function Button({
    className,
    children,
    variant = 'primary',
    isLoading,
    disabled,
    ...props
}: ButtonProps) {
    return (
        <button
            className={clsx(styles.btn, styles[variant], className)}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && <Loader2 className={styles.spinner} size={18} />}
            {children}
        </button>
    );
}
