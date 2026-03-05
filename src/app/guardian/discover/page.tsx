"use client";

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ProfileCard from '@/components/ProfileCard';
import FilterSidebar from '@/components/FilterSidebar';
import PhotoRequestModal from '@/components/PhotoRequestModal';
import { useGuardian } from '@/context/GuardianContext';
import { SlidersHorizontal } from 'lucide-react';
import styles from './page.module.css';

// Guardian discovers on behalf of wards — show male candidates only
const MOCK_PROFILES = [
    {
        id: 'a1', name: 'Omar Farooq', gender: 'male', age: 26, location: 'London, UK',
        profession: 'Software Engineer', education: 'Bachelors',
        bio: 'Tech enthusiast, love traveling and finding new halal spots. Looking for a serious, righteous partner.',
        tags: ['Practicing', 'Techie', 'Ambitious'], matchScore: 92, isVerified: true,
        sect: 'Sunni', height: "5'10\"", maritalStatus: 'Single', ethnicity: 'South Asian', hijab: 'No'
    },
    {
        id: 'a2', name: 'Zubair Ahmed', gender: 'male', age: 28, location: 'Manchester, UK',
        profession: 'Doctor', education: 'Doctorate',
        bio: 'Committed to deen and my profession. Looking for a supportive, family-oriented partner.',
        tags: ['Ambitious', 'Family-oriented', 'Practicing'], matchScore: 88, isVerified: true,
        sect: 'Sunni', height: "6'0\"", maritalStatus: 'Single', ethnicity: 'Arab', hijab: 'No'
    },
    {
        id: 'a3', name: 'Hamza Malik', gender: 'male', age: 27, location: 'Birmingham, UK',
        profession: 'Data Scientist', education: 'Masters',
        bio: 'Simple guy, love reading and outdoor activities. Seeking a calm, practicing Muslimah.',
        tags: ['Introvert', 'Nature Lover', 'Calm'], matchScore: 85, isVerified: true,
        sect: 'Sunni', height: "5'11\"", maritalStatus: 'Single', ethnicity: 'Mixed', hijab: 'No'
    },
    {
        id: 'a4', name: 'Bilal Khan', gender: 'male', age: 30, location: 'Leeds, UK',
        profession: 'Marketing Manager', education: 'Bachelors',
        bio: 'Creative professional seeking a righteous spouse. Value family and deen above all.',
        tags: ['Creative', 'Practicing', 'Family-oriented'], matchScore: 81, isVerified: true,
        sect: 'Sunni', height: "5'9\"", maritalStatus: 'Single', ethnicity: 'South Asian', hijab: 'No'
    },
    {
        id: 'a5', name: 'Zaid Ali', gender: 'male', age: 28, location: 'Glasgow, UK',
        profession: 'Civil Engineer', education: 'Masters',
        bio: 'Practical and grounded. Enjoys spending time with family and community volunteering.',
        tags: ['Traditional', 'Volunteer', 'Family-oriented'], matchScore: 78, isVerified: false,
        sect: 'Sunni', height: "5'10\"", maritalStatus: 'Single', ethnicity: 'South Asian', hijab: 'No'
    },
    {
        id: 'a6', name: 'Usman Jamil', gender: 'male', age: 29, location: 'Liverpool, UK',
        profession: 'Teacher', education: 'Bachelors',
        bio: 'Dedicated educator and community person. Looking for a like-minded partner.',
        tags: ['Educator', 'Community-oriented', 'Calm'], matchScore: 74, isVerified: false,
        sect: 'Sunni', height: "5'8\"", maritalStatus: 'Single', ethnicity: 'Arab', hijab: 'No'
    },
    {
        id: 'a7', name: 'Faisal Amin', gender: 'male', age: 31, location: 'Bristol, UK',
        profession: 'Architect', education: 'Masters',
        bio: 'Creative by nature. I believe in building a home both physically and spiritually.',
        tags: ['Creative', 'Practicing', 'Ambitious'], matchScore: 71, isVerified: true,
        sect: 'Sunni', height: "5'11\"", maritalStatus: 'Single', ethnicity: 'Mixed', hijab: 'No'
    },
    {
        id: 'a8', name: 'Saad Ahmed', gender: 'male', age: 28, location: 'Sheffield, UK',
        profession: 'Graphic Designer', education: 'Bachelors',
        bio: 'Passionate about design and art. Looking for a creative, kind Muslimah to build a life with.',
        tags: ['Artistic', 'Calm', 'Traveler'], matchScore: 68, isVerified: false,
        sect: 'Sunni', height: "5'9\"", maritalStatus: 'Single', ethnicity: 'South Asian', hijab: 'No'
    },
];

function GuardianDiscoverContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { wards } = useGuardian();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeFilters, setActiveFilters] = useState<any>(null);
    const [modalConfig, setModalConfig] = useState<{ isOpen: boolean; name: string }>({ isOpen: false, name: '' });

    const handleRequestPhoto = (id: string) => {
        const profile = MOCK_PROFILES.find(p => p.id === id);
        if (profile) setModalConfig({ isOpen: true, name: profile.name });
    };

    const filteredProfiles = MOCK_PROFILES.filter(p => {
        const ageMin = searchParams.get('ageMin') ? parseInt(searchParams.get('ageMin')!) : null;
        const ageMax = searchParams.get('ageMax') ? parseInt(searchParams.get('ageMax')!) : null;
        const gender = searchParams.get('gender');
        const maritalStatus = searchParams.get('maritalStatus');
        const sect = searchParams.get('sect');
        const education = searchParams.get('education');
        const ethnicity = searchParams.get('ethnicity');
        const profession = searchParams.get('profession');

        // Gender filter
        if (gender && gender !== 'Any' && p.gender !== gender) return false;
        // Age filter
        if (ageMin && p.age < ageMin) return false;
        if (ageMax && p.age > ageMax) return false;
        // Marital status
        if (maritalStatus && maritalStatus !== 'Any' && p.maritalStatus !== maritalStatus) return false;
        // Sect: 'Just Muslim' means no preference — skip filtering
        if (sect && sect !== 'Any' && sect !== 'Just Muslim' && p.sect !== sect) return false;
        // Education
        if (education && education !== 'Any' && p.education !== education) return false;
        // Ethnicity
        if (ethnicity && ethnicity !== 'Any' && p.ethnicity !== ethnicity) return false;
        if (profession && profession !== 'Any' && p.profession !== profession) return false;
        // Extra sidebar filters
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
                    <p>Browse on behalf of your ward</p>
                </div>
                {/* Routes to guardian-specific search — NOT /search */}
                <button className={styles.filterBtn} onClick={() => router.push('/guardian/search')}>
                    <SlidersHorizontal size={20} />
                </button>
            </header>

            <div className={styles.feed}>
                {filteredProfiles.length === 0 && (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#6B7280' }}>
                        No matches found for these filters.
                    </div>
                )}
                {filteredProfiles.map(profile => (
                    <ProfileCard
                        key={profile.id}
                        {...profile}
                        onRequestPhoto={handleRequestPhoto}
                        source="guardian"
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
                wards={wards}
            />
        </div>
    );
}

export default function GuardianDiscoverPage() {
    return (
        <Suspense fallback={<div style={{ padding: '2rem' }}>Loading...</div>}>
            <GuardianDiscoverContent />
        </Suspense>
    );
}
