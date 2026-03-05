"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Approval {
    id: string;
    name: string;
    profession: string;
    location: string;
    initial: string;
}

export interface Ward {
    id: string;
    name: string;
    avatar: string;
    status: 'Active' | 'Inactive';
    interests: number;
    approvals: Approval[];
}

interface GuardianContextType {
    wards: Ward[];
    updateWardStatus: (id: string, status: 'Active' | 'Inactive') => void;
}

const INITIAL_WARDS: Ward[] = [
    {
        id: '1',
        name: 'Sara Khan',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
        status: 'Active',
        interests: 8,
        approvals: [
            { id: 'a1', name: 'Omar Farooq', profession: 'Software Engineer', location: 'London, UK', initial: 'O' },
            { id: 'a2', name: 'Zubair Ahmed', profession: 'Doctor', location: 'Manchester, UK', initial: 'Z' },
            { id: 'a3', name: 'Hamza Malik', profession: 'Data Scientist', location: 'Birmingham, UK', initial: 'H' },
            { id: 'a4', name: 'Bilal Khan', profession: 'Marketing Manager', location: 'Leeds, UK', initial: 'B' },
            { id: 'a5', name: 'Zaid Ali', profession: 'Civil Engineer', location: 'Glasgow, UK', initial: 'Z' },
            { id: 'a6', name: 'Usman Jamil', profession: 'Teacher', location: 'Liverpool, UK', initial: 'U' },
            { id: 'a7', name: 'Faisal Amin', profession: 'Architect', location: 'Bristol, UK', initial: 'F' },
            { id: 'a8', name: 'Saad Ahmed', profession: 'Graph Designer', location: 'Sheffield, UK', initial: 'S' },
        ]
    },
    {
        id: '2',
        name: 'Zainab Khan',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
        status: 'Inactive',
        interests: 2,
        approvals: [
            { id: 'b1', name: 'Ahmed Raza', profession: 'Mechanical Engineer', location: 'London, UK', initial: 'A' },
            { id: 'b2', name: 'Mustafa Ali', profession: 'Accountant', location: 'Bradford, UK', initial: 'M' },
        ]
    },
];

const GuardianContext = createContext<GuardianContextType | undefined>(undefined);

export function GuardianProvider({ children }: { children: ReactNode }) {
    const [wards, setWards] = useState<Ward[]>(INITIAL_WARDS);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const currentGuardian = localStorage.getItem('currentGuardian');
            if (currentGuardian === 'other') {
                setWards([]);
            }
        }
    }, []);

    const updateWardStatus = (id: string, status: 'Active' | 'Inactive') => {
        setWards(prevWards => prevWards.map(ward =>
            ward.id === id ? { ...ward, status } : ward
        ));
    };

    return (
        <GuardianContext.Provider value={{ wards, updateWardStatus }}>
            {children}
        </GuardianContext.Provider>
    );
}

export function useGuardian() {
    const context = useContext(GuardianContext);
    if (context === undefined) {
        throw new Error('useGuardian must be used within a GuardianProvider');
    }
    return context;
}
