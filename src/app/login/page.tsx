"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import styles from './page.module.css';
import Link from 'next/link';
import Image from 'next/image';
import { User, Users, Check, ChevronRight, Lock } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [selectedRole, setSelectedRole] = useState<'seeker' | 'guardian'>('seeker');
    const [rememberMe, setRememberMe] = useState(false);
    const [showFirstTimePopup, setShowFirstTimePopup] = useState(false);

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [firstTimeData, setFirstTimeData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        setIsLoading(false);
        if (selectedRole === 'guardian') {
            if (formData.email.toLowerCase() === 'guardian@example.com') {
                localStorage.setItem('currentGuardian', 'sara_guardian');
                router.replace('/guardian/home');
            } else {
                localStorage.setItem('currentGuardian', 'other');
                setShowFirstTimePopup(true);
            }
        } else {
            if (formData.email.toLowerCase() === 'sara@example.com') {
                localStorage.setItem('currentUser', 'sara');
            } else {
                localStorage.removeItem('currentUser');
            }
            router.replace('/dashboard');
        }
    };

    const handlePasswordUpdate = async () => {
        setIsLoading(true);
        // Simulate update
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsLoading(false);
        setShowFirstTimePopup(false);
        router.replace('/guardian/home');
    };

    const isPasswordValid = firstTimeData.newPassword.length >= 3;

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <header className={styles.header}>
                    <div className={styles.logoWrapper}>
                        <div className={styles.professionalLogo}>
                            <span>🕌</span>
                        </div>
                    </div>
                    <h1 className={styles.brandTitle}>NIKKAH CONNECT</h1>
                    <p className={styles.brandSubtitle}>YOUR FAMILY. YOUR JOURNEY.</p>
                </header>

                <div className={styles.loginContent}>

                    <form className={styles.form} onSubmit={handleLogin}>
                        <Input
                            label="EMAIL OR WHATSAPP NUMBER"
                            placeholder="e.g. name@example.com or +44..."
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                        <Input
                            label="PASSWORD"
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />

                        <label className={styles.rememberMe}>
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            <span>Remember me</span>
                        </label>

                        <Button type="submit" isLoading={isLoading} className={styles.signInBtn}>
                            Sign In
                        </Button>
                    </form>

                    <div className={styles.roleSelection}>
                        <h3>SELECT ROLE</h3>
                        <div className={styles.roleGrid}>
                            <button
                                className={`${styles.roleCard} ${selectedRole === 'seeker' ? styles.activeRole : ''}`}
                                onClick={() => setSelectedRole('seeker')}
                            >
                                <div className={styles.roleIcon}>
                                    <User size={20} />
                                </div>
                                <div className={styles.roleInfo}>
                                    <h4>Self Account</h4>
                                    <p>your personal seeker account</p>
                                </div>
                            </button>

                            <button
                                className={`${styles.roleCard} ${selectedRole === 'guardian' ? styles.activeRole : ''}`}
                                onClick={() => setSelectedRole('guardian')}
                            >
                                <div className={styles.roleIcon}>
                                    <Users size={20} />
                                </div>
                                <div className={styles.roleInfo}>
                                    <h4>Guardian Account</h4>
                                    <p>Login with credentials sent to your email</p>
                                </div>
                            </button>
                        </div>
                    </div>

                    <div className={styles.troubleSection}>
                        <h3>HAVING TROUBLE?</h3>
                        <ul className={styles.troubleLinks}>
                            <li><Link href="/forgot-password">• Forgot password?</Link></li>
                            <li><Link href="/resend-credentials">• Resend guardian credentials</Link></li>
                        </ul>
                        <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#6B7280' }}>
                            <p><strong>Demo Credentials:</strong></p>
                            <p>Seeker (Sara): sara@example.com</p>
                            <p>Guardian (Sara/Zainab): guardian@example.com</p>
                        </div>
                    </div>
                </div>
            </div>

            {showFirstTimePopup && (
                <div className={styles.modalOverlay}>
                    <div className={styles.firstTimePopup}>
                        <div className={styles.lockIcon}>
                            <Lock size={32} />
                        </div>
                        <h2 className={styles.modalTitle}>First-Time Login Detected</h2>
                        <p className={styles.modalSubtitle}>Welcome, <strong>Ahmed [Guardian Name]</strong></p>

                        <div className={styles.noticeBox}>
                            <p>For security reasons, you must change your system-generated password before continuing to the guardian dashboard.</p>
                        </div>

                        <div className={styles.modalFields}>
                            <Input
                                label="CURRENT PASSWORD"
                                type="password"
                                placeholder="••••••••••••"
                                value={firstTimeData.currentPassword}
                                onChange={(e) => setFirstTimeData({ ...firstTimeData, currentPassword: e.target.value })}
                            />

                            <div className={styles.passwordRow}>
                                <Input
                                    label="NEW PASSWORD"
                                    type="password"
                                    placeholder="Enter new password"
                                    value={firstTimeData.newPassword}
                                    onChange={(e) => setFirstTimeData({ ...firstTimeData, newPassword: e.target.value })}
                                />
                                <Input
                                    label="CONFIRM NEW PASSWORD"
                                    type="password"
                                    placeholder="Repeat password"
                                    value={firstTimeData.confirmPassword}
                                    onChange={(e) => setFirstTimeData({ ...firstTimeData, confirmPassword: e.target.value })}
                                />
                            </div>

                            <div className={styles.requirementsBox}>
                                <h3>PASSWORD REQUIREMENTS</h3>
                                <div className={styles.requirementsGrid}>
                                    <div className={`${styles.requirement} ${firstTimeData.newPassword.length >= 8 ? styles.reqMet : ''}`}>
                                        <Check size={14} /> 8+ characters
                                    </div>
                                    <div className={`${styles.requirement} ${/[A-Z]/.test(firstTimeData.newPassword) ? styles.reqMet : ''}`}>
                                        <Check size={14} /> 1 uppercase
                                    </div>
                                    <div className={`${styles.requirement} ${/[0-9]/.test(firstTimeData.newPassword) ? styles.reqMet : ''}`}>
                                        <Check size={14} /> 1 number
                                    </div>
                                    <div className={`${styles.requirement} ${/[!@#$%^&*(),.?":{}|<>]/.test(firstTimeData.newPassword) ? styles.reqMet : ''}`}>
                                        <Check size={14} /> 1 special char
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Button
                            className={styles.updateBtn}
                            onClick={handlePasswordUpdate}
                            disabled={!isPasswordValid || firstTimeData.newPassword !== firstTimeData.confirmPassword || !firstTimeData.currentPassword}
                            isLoading={isLoading}
                        >
                            Update Password & Continue <ChevronRight size={20} />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
