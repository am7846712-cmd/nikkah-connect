"use client";

import { LayoutGrid, Compass, Heart, MessageCircle, Users } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './BottomNav.module.css';

export default function GuardianBottomNav() {
    const pathname = usePathname();

    const navItems = [
        { label: 'Home', icon: LayoutGrid, href: '/guardian/home' },
        { label: 'Discover', icon: Compass, href: '/guardian/discover' },
        { label: 'Requests', icon: Heart, href: '/guardian/requests', badge: 3 },
        { label: 'Chat', icon: MessageCircle, href: '/guardian/messages' },
        { label: 'Wards', icon: Users, href: '/guardian/wards' },
    ];

    return (
        <nav className={styles.nav}>
            {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                    <Link key={item.label} href={item.href} className={`${styles.item} ${isActive ? styles.active : ''}`}>
                        <div style={{ position: 'relative' }}>
                            <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            {item.badge && (
                                <span style={{
                                    position: 'absolute',
                                    top: -4,
                                    right: -4,
                                    background: '#EF4444',
                                    color: 'white',
                                    fontSize: '10px',
                                    fontWeight: 'bold',
                                    borderRadius: '50%',
                                    width: '16px',
                                    height: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: '2px solid white'
                                }}>
                                    {item.badge}
                                </span>
                            )}
                        </div>
                        <span className={styles.label}>{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
