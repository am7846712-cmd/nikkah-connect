"use client";

import { useState, useRef, useEffect } from 'react';
import { X, Mail, Phone } from 'lucide-react';
import styles from './OTPModal.module.css';
import Button from './ui/Button';

interface OTPModalProps {
    isOpen: boolean;
    onClose: () => void;
    onVerify: (code: string) => void;
    contactType: 'email' | 'phone';
    contactValue: string;
}

export default function OTPModal({ isOpen, onClose, onVerify, contactType, contactValue }: OTPModalProps) {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        if (isOpen && inputRefs.current[0]) {
            inputRefs.current[0]?.focus();
        }
    }, [isOpen]);

    const handleChange = (index: number, value: string) => {
        if (value.length > 1) return; // Only single digit
        if (!/^\d*$/.test(value)) return; // Only numbers

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError('');

        // Auto-advance to next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        // Auto-verify when all digits filled
        if (index === 5 && value) {
            const code = newOtp.join('');
            handleVerify(code);
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = async (code: string) => {
        setIsVerifying(true);
        setError('');

        // Mock verification (in real app, this would be an API call)
        setTimeout(() => {
            if (code === '123456' || code.length === 6) {
                onVerify(code);
            } else {
                setError('Invalid code. Please try again.');
                setOtp(['', '', '', '', '', '']);
                inputRefs.current[0]?.focus();
            }
            setIsVerifying(false);
        }, 1000);
    };

    const handleResend = () => {
        setOtp(['', '', '', '', '', '']);
        setError('');
        alert(`Code resent to ${contactValue}`);
        inputRefs.current[0]?.focus();
    };

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>
                    <X size={24} />
                </button>

                <div className={styles.icon}>
                    {contactType === 'email' ? <Mail size={48} /> : <Phone size={48} />}
                </div>

                <h2 className={styles.title}>Verify Your {contactType === 'email' ? 'Email' : 'Phone'}</h2>
                <p className={styles.subtitle}>
                    Enter the 6-digit code sent to<br />
                    <strong>{contactValue}</strong>
                </p>

                <div className={styles.otpContainer}>
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            ref={(el) => {
                                inputRefs.current[index] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            className={`${styles.otpInput} ${error ? styles.error : ''}`}
                            disabled={isVerifying}
                        />
                    ))}
                </div>

                {error && <p className={styles.errorText}>{error}</p>}

                <button className={styles.resendBtn} onClick={handleResend} disabled={isVerifying}>
                    Didn't receive code? <strong>Resend</strong>
                </button>

                {isVerifying && (
                    <div className={styles.verifying}>
                        <div className={styles.spinner} />
                        Verifying...
                    </div>
                )}
            </div>
        </div>
    );
}
