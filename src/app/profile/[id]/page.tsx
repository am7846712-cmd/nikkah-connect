"use client";

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Button from '@/components/ui/Button';
import { ChevronLeft, MapPin, Briefcase, GraduationCap, Heart, Users, BookOpen, Star, MessageCircle, Camera, Shield } from 'lucide-react';
import styles from './page.module.css';
import PhotoRequestModal from '@/components/PhotoRequestModal';
import VerificationBadge from '@/components/ui/VerificationBadge';

// Full mock data for each profile — male candidates for both Guardian and Sara's discover feed
const MOCK_PROFILES: any = {
    // Male profiles (used in guardian + sara's feed)
    'a1': {
        id: 'a1', name: 'Omar Farooq', gender: 'male', age: 26,
        location: 'London, UK', profession: 'Software Engineer', education: 'Bachelor\'s in Computer Science',
        isVerified: true, height: "5'10\"", ethnicity: 'South Asian', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Moderate', bio: 'Tech enthusiast with a love for travel and halal food. Looking for a serious, practicing Muslimah to build a home and family with. Value deen, family, and continuous self-improvement.',
        tags: ['Practicing', 'Techie', 'Ambitious', 'Traveler'],
        matchInsight: { keywords: 'Ambitious, Practicing', score: 92 },
        family: 'Close-knit family, parents in East London, 2 sisters',
        hobbies: 'Travel, Islamic lectures, cycling, cooking',
        preferences: { lookingFor: 'Female', age: '22-28', height: "5'3\" - 5'7\"", religiosity: 'Practicing Muslim' },
        guardianContact: { name: 'Tariq Farooq (Father)', whatsapp: '+44 7700 900301' }
    },
    'a2': {
        id: 'a2', name: 'Zubair Ahmed', gender: 'male', age: 28,
        location: 'Manchester, UK', profession: 'Doctor (Junior Registrar)', education: 'MBBS + MSc',
        isVerified: true, height: "6'0\"", ethnicity: 'Arab', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Very Practicing', bio: 'Dedicated to medicine and deen. I pray 5 times, fast, and actively volunteer at my local mosque. Seeking a righteous, family-oriented Muslimah who shares my values.',
        tags: ['Ambitious', 'Family-oriented', 'Practicing', 'Community'],
        matchInsight: { keywords: 'Righteous, Family-oriented', score: 88 },
        family: 'Syrian background, parents in Manchester, only child',
        hobbies: 'Quran recitation, football, hiking, medical volunteering',
        preferences: { lookingFor: 'Female', age: '24-30', height: "Any", religiosity: 'Very Practicing' },
        guardianContact: { name: 'Dr. Khalid Ahmed (Father)', whatsapp: '+44 7700 900302' }
    },
    'a3': {
        id: 'a3', name: 'Hamza Malik', gender: 'male', age: 27,
        location: 'Birmingham, UK', profession: 'Data Scientist', education: 'Master\'s in Data Science',
        isVerified: true, height: "5'11\"", ethnicity: 'Mixed', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Moderate', bio: 'Quiet, thoughtful, and grounded. I enjoy nature walks, reading, and spending quality time with family. Looking for a calm and practicing Muslimah with a good heart.',
        tags: ['Introvert', 'Nature Lover', 'Calm', 'Intellectual'],
        matchInsight: { keywords: 'Calm, Intellectual', score: 85 },
        family: 'Birmingham based, close family, parents originally from Pakistan',
        hobbies: 'Reading, hiking, cooking, astrophysics',
        preferences: { lookingFor: 'Female', age: '22-28', height: "5'3\" or above", religiosity: 'Moderate' },
        guardianContact: { name: 'Yusuf Malik (Uncle)', whatsapp: '+44 7700 900303' }
    },
    'a4': {
        id: 'a4', name: 'Bilal Khan', gender: 'male', age: 30,
        location: 'Leeds, UK', profession: 'Marketing Manager', education: 'Bachelor\'s in Business',
        isVerified: true, height: "5'9\"", ethnicity: 'South Asian', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Moderate', bio: 'Creative professional with a passion for brand storytelling. I believe marriage is an act of worship. Seeking a kind, ambitious Muslimah to build a meaningful life with.',
        tags: ['Creative', 'Practicing', 'Family-oriented', 'Entrepreneur'],
        matchInsight: { keywords: 'Creative, Ambitious', score: 81 },
        family: 'Leeds based, large family, 3 brothers and 1 sister',
        hobbies: 'Photography, basketball, calligraphy, travel',
        preferences: { lookingFor: 'Female', age: '24-30', height: "Any", religiosity: 'Moderate to Practicing' },
        guardianContact: { name: 'Irfan Khan (Father)', whatsapp: '+44 7700 900304' }
    },
    'a5': {
        id: 'a5', name: 'Zaid Ali', gender: 'male', age: 28,
        location: 'Glasgow, UK', profession: 'Civil Engineer', education: 'Master\'s in Civil Engineering',
        isVerified: false, height: "5'10\"", ethnicity: 'South Asian', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Moderate', bio: 'Practical, grounded, and community-focused. I enjoy building things — both in my career and in life. Looking for a partner who values family, honesty, and growth.',
        tags: ['Traditional', 'Volunteer', 'Family-oriented', 'Practical'],
        matchInsight: { keywords: 'Grounded, Traditional', score: 78 },
        family: 'Glasgow based, Pakistani origin, close-knit extended family',
        hobbies: 'Community volunteering, carpentry, cycling, cooking',
        preferences: { lookingFor: 'Female', age: '22-28', height: "5'2\" or above", religiosity: 'Moderate' },
        guardianContact: { name: 'Hassan Ali (Father)', whatsapp: '+44 7700 900305' }
    },
    'a6': {
        id: 'a6', name: 'Usman Jamil', gender: 'male', age: 29,
        location: 'Liverpool, UK', profession: 'Secondary School Teacher', education: 'PGCE + BA',
        isVerified: false, height: "5'8\"", ethnicity: 'Arab', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Moderate', bio: 'Educator by profession, community person by nature. I care deeply about youth, education, and building a strong Muslim family. Seeking a supportive, like-minded Muslimah.',
        tags: ['Educator', 'Community-oriented', 'Calm', 'Caring'],
        matchInsight: { keywords: 'Community, Caring', score: 74 },
        family: 'Jordanian origin, parents in Liverpool, 2 brothers',
        hobbies: 'Mentoring, football, reading, mosque volunteering',
        preferences: { lookingFor: 'Female', age: '24-30', height: "Any", religiosity: 'Moderate' },
        guardianContact: { name: 'Nasser Jamil (Father)', whatsapp: '+44 7700 900306' }
    },
    'a7': {
        id: 'a7', name: 'Faisal Amin', gender: 'male', age: 31,
        location: 'Bristol, UK', profession: 'Architect', education: 'Master\'s in Architecture',
        isVerified: true, height: "5'11\"", ethnicity: 'Mixed', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Moderate', bio: 'I design buildings for a living but I believe the most important thing to build is a solid family. Creative, thoughtful, and serious about marriage. Looking for a companion, not just a partner.',
        tags: ['Creative', 'Practicing', 'Ambitious', 'Thoughtful'],
        matchInsight: { keywords: 'Creative, Thoughtful', score: 71 },
        family: 'Bristol based, Egyptian-British background, divorced parents but good family ties',
        hobbies: 'Sketching, Islamic art, travel, cooking',
        preferences: { lookingFor: 'Female', age: '26-32', height: "Any", religiosity: 'Moderate to Practicing' },
        guardianContact: { name: 'Ibrahim Amin (Uncle)', whatsapp: '+44 7700 900307' }
    },
    'a8': {
        id: 'a8', name: 'Saad Ahmed', gender: 'male', age: 28,
        location: 'Sheffield, UK', profession: 'Graphic Designer', education: 'Bachelor\'s in Graphic Design',
        isVerified: false, height: "5'9\"", ethnicity: 'South Asian', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Moderate', bio: 'Passionate about design and art. I see the beauty in details — in design, in people, in life. Looking for a creative, kind Muslimah to build a colourful life with.',
        tags: ['Artistic', 'Calm', 'Traveler', 'Creative'],
        matchInsight: { keywords: 'Artistic, Calm', score: 68 },
        family: 'Sheffield based, Pakistani origin, large family',
        hobbies: 'Photography, painting, travel, cooking halal food',
        preferences: { lookingFor: 'Female', age: '22-28', height: "Any", religiosity: 'Moderate' },
        guardianContact: { name: 'Waheed Ahmed (Father)', whatsapp: '+44 7700 900308' }
    },
    // Female profiles (used in original seeker dashboard for non-sara users)
    '1': {
        id: '1', name: 'Fatima', gender: 'female', age: 24,
        location: 'London, UK', profession: 'Pharmacist', education: 'Master\'s in Pharmacy',
        isVerified: true, height: "5'4\"", ethnicity: 'South Asian', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Practicing', bio: 'Family oriented, seeking someone who values deen and character. I love traveling and reading Islamic books. Looking for a partner who is serious about marriage.',
        tags: ['Hijabi', 'Practicing', 'Calm', 'Family-oriented'],
        matchInsight: { keywords: 'Calm, Family-Oriented', score: 92 },
        family: 'London based, Pakistani origin, 2 brothers',
        hobbies: 'Reading, cooking, traveling, calligraphy',
        preferences: { lookingFor: 'Male', age: '26-32', height: "Above 5'8\"", religiosity: 'Practicing Muslim' },
        guardianContact: { name: 'Yusuf Rahman (Father)', whatsapp: '+44 7700 900101' }
    },
    '2': {
        id: '2', name: 'Aisha', gender: 'female', age: 27,
        location: 'Manchester, UK', profession: 'Teacher', education: 'Bachelor\'s in Education',
        isVerified: false, height: "5'6\"", ethnicity: 'Arab', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Very Practicing', bio: 'Simple person who loves nature and family gatherings. I wear niqab and look for someone with the same commitment to deen. Looking for a serious and kind partner.',
        tags: ['Niqabi', 'Family-Oriented', 'Teacher', 'Practicing'],
        matchInsight: { keywords: 'Ambitious, Traveler', score: 88 },
        family: 'Broad-minded family, 2 brothers, Moroccan origin',
        hobbies: 'Cooking, hiking, traveling, nature photography',
        preferences: { lookingFor: 'Male', age: '28-34', height: "Above 5'9\"", religiosity: 'Very Practicing' },
        guardianContact: { name: 'Khalid Rahman (Father)', whatsapp: '+44 7700 900542' }
    },
    'm1': {
        id: 'm1', name: 'Omar Farooq', gender: 'male', age: 26,
        location: 'London, UK', profession: 'Software Engineer', education: 'Bachelor\'s in Computer Science',
        isVerified: true, height: "5'10\"", ethnicity: 'South Asian', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Moderate', bio: 'Tech enthusiast with a love for travel and halal food. Seeking a serious, practicing Muslimah.',
        tags: ['Practicing', 'Techie', 'Ambitious', 'Foodie'],
        matchInsight: { keywords: 'Ambitious, Practicing', score: 92 },
        family: 'East London based, close knit family, 2 sisters',
        hobbies: 'Travel, Islamic lectures, cycling, cooking',
        preferences: { lookingFor: 'Female', age: '22-28', height: "5'3\" or above", religiosity: 'Practicing' },
        guardianContact: { name: 'Tariq Farooq (Father)', whatsapp: '+44 7700 900301' }
    },
    'm2': {
        id: 'm2', name: 'Zubair Ahmed', gender: 'male', age: 28,
        location: 'Manchester, UK', profession: 'Doctor', education: 'MBBS + MSc',
        isVerified: true, height: "6'0\"", ethnicity: 'Arab', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Very Practicing', bio: 'Committed to deen and profession. Looking for a supportive, family-oriented partner.',
        tags: ['Ambitious', 'Family-oriented', 'Practicing'],
        matchInsight: { keywords: 'Righteous, Family-oriented', score: 88 },
        family: 'Syrian background, Manchester based, only child',
        hobbies: 'Quran recitation, football, hiking',
        preferences: { lookingFor: 'Female', age: '24-30', height: "Any", religiosity: 'Very Practicing' },
        guardianContact: { name: 'Dr. Khalid Ahmed (Father)', whatsapp: '+44 7700 900302' }
    },
    'm3': {
        id: 'm3', name: 'Hamza Malik', gender: 'male', age: 27,
        location: 'Birmingham, UK', profession: 'Data Scientist', education: 'Master\'s in Data Science',
        isVerified: false, height: "5'11\"", ethnicity: 'Mixed', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Moderate', bio: 'Simple guy, love reading and outdoor activities. Seeking a calm and practicing Muslimah.',
        tags: ['Introvert', 'Nature Lover', 'Calm'],
        matchInsight: { keywords: 'Calm, Nature Lover', score: 85 },
        family: 'Birmingham based, Pakistani origin',
        hobbies: 'Reading, hiking, cooking',
        preferences: { lookingFor: 'Female', age: '22-28', height: "5'2\" or above", religiosity: 'Moderate' },
        guardianContact: { name: 'Yusuf Malik (Uncle)', whatsapp: '+44 7700 900303' }
    },
    'm4': {
        id: 'm4', name: 'Bilal Khan', gender: 'male', age: 30,
        location: 'Leeds, UK', profession: 'Marketing Manager', education: 'Bachelor\'s in Business',
        isVerified: true, height: "5'9\"", ethnicity: 'South Asian', maritalStatus: 'Single',
        sect: 'Sunni', practiceLevel: 'Moderate', bio: 'Creative professional seeking a righteous spouse. Value family and deen above all.',
        tags: ['Creative', 'Practicing', 'Family-oriented'],
        matchInsight: { keywords: 'Creative, Ambitious', score: 81 },
        family: 'Leeds based, large family with 3 brothers',
        hobbies: 'Photography, basketball, calligraphy',
        preferences: { lookingFor: 'Female', age: '24-30', height: "Any", religiosity: 'Moderate' },
        guardianContact: { name: 'Irfan Khan (Father)', whatsapp: '+44 7700 900304' }
    }
};

const InfoCard = ({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) => (
    <div className={styles.infoCard}>
        <div className={styles.cardTitleRow}>
            <span className={styles.cardIcon}>{icon}</span>
            <h3 className={styles.cardTitle}>{title}</h3>
        </div>
        <div className={styles.cardBody}>{children}</div>
    </div>
);

const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <div className={styles.infoRow}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{value}</span>
    </div>
);

export default function ProfileDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [profile, setProfile] = useState<any>(null);
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

    const source = searchParams.get('source');
    const isFromMatches = source === 'matches';

    useEffect(() => {
        if (params.id) {
            const data = MOCK_PROFILES[params.id as string] || MOCK_PROFILES['a1'];
            setProfile(data);
        }
    }, [params.id]);

    if (!profile) return <div className={styles.loading}>Loading...</div>;

    const isMale = profile.gender === 'male';

    return (
        <div className={styles.container}>
            {/* Glassmorphic background orbs */}
            <div className={styles.bgOrb1} />
            <div className={styles.bgOrb2} />

            <header className={styles.header}>
                <button className={styles.backBtn} onClick={() => router.back()}>
                    <ChevronLeft size={22} />
                </button>
                <div className={styles.headerTitleWrapper}>
                    <h1>{profile.name}</h1>
                    {profile.isVerified && <VerificationBadge size={18} />}
                </div>
                <div style={{ width: 40 }} />
            </header>

            <div className={styles.scrollContent}>

                {/* Hero Card */}
                <div className={styles.heroCard}>
                    <div className={styles.avatarRing}>
                        <div className={styles.avatarCircle}>
                            <span className={styles.avatarInitial}>{profile.name[0]}</span>
                        </div>
                    </div>
                    <div className={styles.heroInfo}>
                        <h2 className={styles.heroName}>{profile.name}, {profile.age}</h2>
                        <div className={styles.heroBadges}>
                            <span className={styles.heroBadge}><MapPin size={13} /> {profile.location}</span>
                            <span className={styles.heroBadge}><Briefcase size={13} /> {profile.profession}</span>
                        </div>
                    </div>
                    <div className={styles.matchBadge}>
                        <Star size={14} />
                        <span>{profile.matchInsight.score}% Match</span>
                    </div>
                </div>

                {/* Bio */}
                <div className={styles.bioCard}>
                    <p className={styles.bioText}>&ldquo;{profile.bio}&rdquo;</p>
                    <div className={styles.tagsRow}>
                        {profile.tags.map((tag: string, i: number) => (
                            <span key={i} className={styles.tag}>{tag}</span>
                        ))}
                    </div>
                </div>

                {/* Personal Info */}
                <InfoCard icon={<Shield size={16} />} title="Personal Details">
                    <InfoRow label="Age" value={`${profile.age} years`} />
                    <InfoRow label="Height" value={profile.height} />
                    <InfoRow label="Ethnicity" value={profile.ethnicity} />
                    <InfoRow label="Marital Status" value={profile.maritalStatus} />
                    <InfoRow label="Location" value={profile.location} />
                </InfoCard>

                {/* Education & Career */}
                <InfoCard icon={<GraduationCap size={16} />} title="Education & Career">
                    <InfoRow label="Education" value={profile.education} />
                    <InfoRow label="Profession" value={profile.profession} />
                </InfoCard>

                {/* Religious Practice */}
                <InfoCard icon={<BookOpen size={16} />} title="Religious Path">
                    <InfoRow label="Sect" value={profile.sect} />
                    <InfoRow label="Practice Level" value={profile.practiceLevel} />
                    {!isMale && <InfoRow label="Hijab" value={profile.hijab || 'Yes'} />}
                </InfoCard>

                {/* Family */}
                <InfoCard icon={<Users size={16} />} title="Family">
                    <p className={styles.descText}>{profile.family}</p>
                </InfoCard>

                {/* Hobbies */}
                <InfoCard icon={<Heart size={16} />} title="Hobbies & Interests">
                    <p className={styles.descText}>{profile.hobbies}</p>
                </InfoCard>

                {/* Preferences */}
                <InfoCard icon={<Star size={16} />} title="Looking For">
                    <InfoRow label="Gender" value={profile.preferences.lookingFor} />
                    <InfoRow label="Age Range" value={profile.preferences.age} />
                    <InfoRow label="Height" value={profile.preferences.height} />
                    <InfoRow label="Religiosity" value={profile.preferences.religiosity} />
                </InfoCard>

                {/* Contact / Wali */}
                <InfoCard icon={<MessageCircle size={16} />} title={isMale ? "Contact Details" : "Wali / Guardian"}>
                    {profile.guardianContact ? (
                        <div className={styles.contactBox}>
                            <div className={styles.contactRow}>
                                <span className={styles.contactLabel}>Name</span>
                                <span className={styles.contactValue}>{profile.guardianContact.name}</span>
                            </div>
                            <div className={styles.contactRow}>
                                <span className={styles.contactLabel}>WhatsApp</span>
                                <span className={styles.contactValue}>{profile.guardianContact.whatsapp}</span>
                            </div>
                        </div>
                    ) : (
                        <p className={styles.descText}>Contact details visible after mutual match.</p>
                    )}
                </InfoCard>

                {/* AI Match Insight */}
                <div className={styles.aiInsightCard}>
                    <div className={styles.aiInsightHeader}>
                        <span className={styles.aiLabel}>✦ AI MATCH INSIGHT</span>
                        <span className={styles.aiScore}>{profile.matchInsight.score}%</span>
                    </div>
                    <p className={styles.aiKeywords}>Key compatibility markers: <strong>{profile.matchInsight.keywords}</strong></p>
                </div>

            </div>

            <div className={styles.footer}>
                {isFromMatches ? (
                    <>
                        <Button onClick={() => router.push(`/messages?chatId=${profile.id}`)} className={styles.requestBtn}>
                            <MessageCircle size={18} style={{ marginRight: '6px' }} /> Chat
                        </Button>
                        <Button onClick={() => router.push(`/progress/${profile.id}`)} className={styles.secondaryBtn}>
                            🗓️ Journey
                        </Button>
                    </>
                ) : (
                    <Button onClick={() => setIsRequestModalOpen(true)} className={styles.requestBtn}>
                        <Camera size={18} style={{ marginRight: '6px' }} /> Request Picture
                    </Button>
                )}
            </div>

            <PhotoRequestModal
                isOpen={isRequestModalOpen}
                onClose={() => setIsRequestModalOpen(false)}
                candidateName={profile.name}
            />
        </div>
    );
}
