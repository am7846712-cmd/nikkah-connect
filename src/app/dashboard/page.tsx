"use client";

import ProfileCard from '@/components/ProfileCard';
import FilterSidebar from '@/components/FilterSidebar';
import { useState, useEffect } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import styles from './page.module.css';

// Mock Data
const MOCK_PROFILES = [
    {
        id: '1',
        name: 'Fatima',
        gender: 'female',
        age: 24,
        location: 'London, UK',
        profession: 'Pharmacist',
        education: 'Masters',
        bio: 'Family oriented, seeking someone who values deen and character. I love traveling and reading.',
        tags: ['Hijabi', 'Practicing', 'Calm'],
        matchScore: 92,
        isVerified: true,
        sect: 'Sunni',
        height: "5'4\"",
        maritalStatus: 'Single',
        ethnicity: 'South Asian',
        hijab: 'Yes'
    },
    {
        id: '2',
        name: 'Aisha',
        gender: 'female',
        age: 27,
        location: 'Manchester, UK',
        profession: 'Teacher',
        education: 'Bachelors',
        bio: 'Simple person, love nature and family gatherings. Looking for a serious partner.',
        tags: ['Niqabi', 'Family-Oriented', 'Teacher'],
        matchScore: 88,
        isVerified: false,
        sect: 'Sunni',
        height: "5'6\"",
        maritalStatus: 'Single',
        ethnicity: 'Arab',
        hijab: 'Yes'
    },
    {
        id: '3',
        name: 'Zainab',
        gender: 'female',
        age: 23,
        location: 'Birmingham, UK',
        profession: 'Student',
        education: 'Masters',
        bio: 'Currently studying medicine. Value education and deen above all.',
        tags: ['Practicing', 'Ambitious', 'Traveller'],
        matchScore: 85,
        isVerified: true,
        sect: 'Sunni',
        height: "5'5\"",
        maritalStatus: 'Single',
        ethnicity: 'South Asian',
        hijab: 'Yes'
    },
    {
        id: '4',
        name: 'Omar',
        gender: 'male',
        age: 29,
        location: 'New York, USA',
        profession: 'Engineer',
        education: 'Masters',
        bio: 'Residing in NY. Looking for a compatible partner.',
        tags: ['Practicing', 'Career-Focused'],
        matchScore: 80,
        isVerified: false,
        sect: 'Sunni',
        height: "6'0\"",
        maritalStatus: 'Single',
        ethnicity: 'Mixed',
        hijab: 'No'
    },
    {
        id: '5',
        name: 'Hafsa',
        gender: 'female',
        age: 25,
        location: 'London, UK',
        profession: 'Doctor',
        education: 'Doctorate',
        bio: 'Dedicated to my deen and career. Looking for someone supportive.',
        tags: ['Hijabi', 'Ambitious', 'Family'],
        matchScore: 98,
        isVerified: true,
        sect: 'Sunni',
        height: "5'5\"",
        maritalStatus: 'Single',
        ethnicity: 'Arab',
        hijab: 'Yes'
    },
    {
        id: '6',
        name: 'Mariam',
        gender: 'female',
        age: 28,
        location: 'Bradford, UK',
        profession: 'Designer',
        education: 'Bachelors',
        bio: 'Creative soul, love art and history. Seeking a kind partner.',
        tags: ['Artistic', 'Calm'],
        matchScore: 65,
        isVerified: false,
        sect: 'Sunni',
        height: "5'3\"",
        maritalStatus: 'Divorced',
        ethnicity: 'South Asian',
        hijab: 'Yes'
    },
    {
        id: '7',
        name: 'Yusra',
        gender: 'female',
        age: 22,
        location: 'Leeds, UK',
        profession: 'Student',
        education: 'Bachelors',
        bio: 'Just focusing on studies right now but open to serious proposals.',
        tags: ['Student', 'Traveller'],
        matchScore: 45,
        isVerified: false,
        sect: 'Shia',
        height: "5'4\"",
        maritalStatus: 'Single',
        ethnicity: 'Mixed',
        hijab: 'No'
    }
];

const MOCK_MALE_PROFILES = [
    {
        id: 'm1',
        name: 'Omar Farooq',
        gender: 'male',
        age: 26,
        location: 'London, UK',
        profession: 'Software Engineer',
        education: 'Bachelors',
        bio: 'Tech enthusiast, love traveling and finding new halal spots.',
        tags: ['Practicing', 'Techie', 'Foodie'],
        matchScore: 92,
        isVerified: true,
        sect: 'Sunni',
        height: "5'10\"",
        maritalStatus: 'Single',
        ethnicity: 'South Asian',
        hijab: 'No'
    },
    {
        id: 'm2',
        name: 'Zubair Ahmed',
        gender: 'male',
        age: 28,
        location: 'Manchester, UK',
        profession: 'Doctor',
        education: 'Doctorate',
        bio: 'Committed to deen and my profession. Looking for a supportive partner.',
        tags: ['Ambitious', 'Family-oriented'],
        matchScore: 88,
        isVerified: true,
        sect: 'Sunni',
        height: "6'0\"",
        maritalStatus: 'Single',
        ethnicity: 'Arab',
        hijab: 'No'
    },
    {
        id: 'm3',
        name: 'Hamza Malik',
        gender: 'male',
        age: 27,
        location: 'Birmingham, UK',
        profession: 'Data Scientist',
        education: 'Masters',
        bio: 'Simple guy, love reading and outdoor activities.',
        tags: ['Introvert', 'Nature Lover'],
        matchScore: 85,
        isVerified: false,
        sect: 'Sunni',
        height: "5'11\"",
        maritalStatus: 'Single',
        ethnicity: 'Mixed',
        hijab: 'No'
    },
    {
        id: 'm4',
        name: 'Bilal Khan',
        gender: 'male',
        age: 30,
        location: 'Leeds, UK',
        profession: 'Marketing Manager',
        education: 'Bachelors',
        bio: 'Creative professional seeking a righteous spouse.',
        tags: ['Creative', 'Practicing'],
        matchScore: 81,
        isVerified: true,
        sect: 'Sunni',
        height: "5'9\"",
        maritalStatus: 'Single',
        ethnicity: 'South Asian',
        hijab: 'No'
    }
];

import { Suspense } from 'react';
import PhotoRequestModal from '@/components/PhotoRequestModal';
import WelcomeModal from '@/components/WelcomeModal';

function DashboardContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeFilters, setActiveFilters] = useState<any>(null);
    const [modalConfig, setModalConfig] = useState<{ isOpen: boolean, name: string }>({
        isOpen: false,
        name: ''
    });
    const [showWelcome, setShowWelcome] = useState(false);
    const [isSara, setIsSara] = useState(false);

    useEffect(() => {
        if (searchParams.get('welcome') === 'true') {
            setShowWelcome(true);
        }
        if (localStorage.getItem('currentUser') === 'sara') {
            setIsSara(true);
        }
    }, [searchParams]);

    const handleStartJourney = () => {
        setShowWelcome(false);
        // Clean up the URL
        router.replace('/dashboard');
    };

    const handleRequestPhoto = (id: string) => {
        const profileSource = isSara ? MOCK_MALE_PROFILES : MOCK_PROFILES;
        const profile = profileSource.find(p => p.id === id);
        if (profile) {
            setModalConfig({
                isOpen: true,
                name: profile.name
            });
        }
    };

    const baseProfiles = isSara ? MOCK_MALE_PROFILES : MOCK_PROFILES;

    const filteredProfiles = baseProfiles.filter(p => {
        const ageMin = searchParams.get('ageMin') ? parseInt(searchParams.get('ageMin')!) : null;
        const ageMax = searchParams.get('ageMax') ? parseInt(searchParams.get('ageMax')!) : null;
        const height = searchParams.get('height');
        const maritalStatus = searchParams.get('maritalStatus');
        const sect = searchParams.get('sect');
        const education = searchParams.get('education');
        const ethnicity = searchParams.get('ethnicity');
        const profession = searchParams.get('profession');

        if (ageMin && p.age < ageMin) return false;
        if (ageMax && p.age > ageMax) return false;
        if (height && height !== 'Any' && p.height !== height) return false;
        if (maritalStatus && maritalStatus !== 'Any' && p.maritalStatus !== maritalStatus) return false;
        if (sect && sect !== 'Any' && p.sect !== sect) return false;
        if (education && education !== 'Any' && p.education !== education) return false;
        if (ethnicity && ethnicity !== 'Any' && p.ethnicity !== ethnicity) return false;
        if (profession && profession !== 'Any' && p.profession !== profession) return false;

        if (activeFilters) {
            if (activeFilters.ageMax && p.age > activeFilters.ageMax) return false;
            if (activeFilters.sect && activeFilters.sect !== 'Any' && p.sect !== activeFilters.sect) return false;
        }

        return true;
    });

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div>
                    <h1>Discover</h1>
                    <p>Based on your preferences</p>
                </div>
                <button className={styles.filterBtn} onClick={() => router.push('/search')}>
                    <SlidersHorizontal size={20} />
                </button>
            </header>

            <div className={styles.feed}>
                {filteredProfiles.length === 0 && (
                    <div className={styles.noResults}>
                        No matches found for these filters.
                    </div>
                )}
                {filteredProfiles.map(profile => (
                    <ProfileCard
                        key={profile.id}
                        {...profile}
                        onRequestPhoto={handleRequestPhoto}
                    />
                ))}
            </div>

            <FilterSidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                onApply={setActiveFilters}
            />

            <PhotoRequestModal
                isOpen={modalConfig.isOpen}
                onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
                candidateName={modalConfig.name}
            />

            <WelcomeModal
                isOpen={showWelcome}
                onStart={handleStartJourney}
            />
        </div>
    );
}

export default function Dashboard() {
    return (
        <Suspense fallback={<div className={styles.container}>Loading Dashboard...</div>}>
            <DashboardContent />
        </Suspense>
    );
}
