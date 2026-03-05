"use client";

import BottomNav from '@/components/BottomNav';
import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isProfileDetail = pathname.startsWith('/profile/') && pathname.split('/').length === 3;

    return (
        <div style={{ paddingBottom: isProfileDetail ? 0 : '80px' }}>
            {children}
            {!isProfileDetail && <BottomNav />}
        </div>
    );
}
