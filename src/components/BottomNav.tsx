"use client";

import { Home, Users, MessageCircle, User, Heart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './BottomNav.module.css';

export default function BottomNav() {
    const pathname = usePathname();

    const navItems = [
        { label: 'Discover', icon: Home, href: '/dashboard' },
        { label: 'Requests', icon: Heart, href: '/requests' },
        { label: 'Matches', icon: Users, href: '/matches' },
        { label: 'Chat', icon: MessageCircle, href: '/messages' },
        { label: 'Profile', icon: User, href: '/profile' },
    ];

    return (
        <nav className={styles.nav}>
            {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                    <Link key={item.label} href={item.href} className={`${styles.item} ${isActive ? styles.active : ''}`}>
                        <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                        <span className={styles.label}>{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
