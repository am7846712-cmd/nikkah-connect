"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import styles from './page.module.css';
import { ChevronLeft, Camera, User, Globe, Heart, Shield, Sparkles, BookOpen, Users, Wand2, CheckCircle } from 'lucide-react';

const US_STATES = [
    "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
    "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
    "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY", "DC"
];

const PERSONALITY_TAGS = [
    "Practicing", "Family-oriented", "Introvert", "Extrovert",
    "Traditional", "Modern", "Ambitious", "Traveler",
];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function EditWardProfilePage() {
    const router = useRouter();
    const params = useParams();
    const wardId = params.wardId as string;
    const [isLoading, setIsLoading] = useState(false);
    const [customTag, setCustomTag] = useState('');

    const [formData, setFormData] = useState({
        name: 'Ahmed Mustafa',
        email: 'ahmed.m@example.com',
        phone: '+44 7700 900000',
        contactMethod: 'email',
        birthMonth: 'January',
        birthYear: '1995',
        gender: 'male',
        country: 'United Kingdom',
        state: 'London',
        city: 'London',
        height: '180',
        maritalStatus: 'Single',
        childrenCount: 'None',
        sect: 'Sunni',
        education: 'Masters in Computer Science',
        profession: 'Software Engineer',
        ethnicity: 'Arab',
        practiceLevel: 'moderate',
        hijab: 'N/A',
        guardianName: 'Omar Mustafa',
        guardianRelationship: 'Father',
        guardianContactMethod: 'whatsapp',
        guardianEmail: 'omar.m@example.com',
        guardianWhatsapp: '+44 7700 900111',
        delegateToGuardian: false,
        bio: 'Seeker of knowledge and a companion for life. I value deen, character, and continuous growth. Love traveling and tech.',
        tags: ['Practicing', 'Family-oriented', 'Traveler'] as string[],
    });

    useEffect(() => {
        if (wardId === '1') {
            setFormData({
                name: 'Sara Khan',
                email: 'sara@example.com',
                phone: '+44 7700 900555',
                contactMethod: 'email',
                birthMonth: 'March',
                birthYear: '1999',
                gender: 'female',
                country: 'United Kingdom',
                state: 'London',
                city: 'London',
                height: '165',
                maritalStatus: 'Single',
                childrenCount: 'None',
                sect: 'Sunni',
                education: 'Bachelors in Design',
                profession: 'Graphic Designer',
                ethnicity: 'South Asian',
                practiceLevel: 'moderate',
                hijab: 'Yes',
                guardianName: 'Ahmed Khan',
                guardianRelationship: 'Father',
                guardianContactMethod: 'whatsapp',
                guardianEmail: 'ahmed.k@example.com',
                guardianWhatsapp: '+44 7700 900222',
                delegateToGuardian: true,
                bio: 'Passionate about art and deen. Looking for a respectful and caring partner.',
                tags: ['Practicing', 'Creative', 'Family-oriented', 'Hijabi'],
            });
        } else if (wardId === '2') {
            setFormData({
                name: 'Zainab Khan',
                email: 'zainab@example.com',
                phone: '+44 7700 900666',
                contactMethod: 'email',
                birthMonth: 'April',
                birthYear: '2001',
                gender: 'female',
                country: 'United Kingdom',
                state: 'London',
                city: 'London',
                height: '160',
                maritalStatus: 'Single',
                childrenCount: 'None',
                sect: 'Sunni',
                education: 'Bachelors in Architecture',
                profession: 'Architect',
                ethnicity: 'South Asian',
                practiceLevel: 'moderate',
                hijab: 'Yes',
                guardianName: 'Ahmed Khan',
                guardianRelationship: 'Father',
                guardianContactMethod: 'whatsapp',
                guardianEmail: 'ahmed.k@example.com',
                guardianWhatsapp: '+44 7700 900222',
                delegateToGuardian: true,
                bio: 'I love designing and travelling. Prioritizing my family and deen above everything.',
                tags: ['Family-oriented', 'Traveler', 'Ambitious', 'Hijabi'],
            });
        }
    }, [wardId]);

    const updateForm = (key: string, value: any) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const toggleTag = (tag: string) => {
        setFormData(prev => {
            const tags = prev.tags.includes(tag)
                ? prev.tags.filter(t => t !== tag)
                : [...prev.tags, tag];
            return { ...prev, tags };
        });
    };

    const addCustomTag = () => {
        if (customTag.trim() && !formData.tags.includes(customTag.trim())) {
            toggleTag(customTag.trim());
            setCustomTag('');
        }
    };

    const handleSave = async () => {
        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsLoading(false);
        router.push('/guardian/wards');
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <button className={styles.backBtn} onClick={() => router.back()}>
                    <ChevronLeft size={24} />
                </button>
                <h1>Edit Profile</h1>
                <div style={{ width: 40 }} />
            </header>

            <div className={styles.photoSection}>
                <div className={styles.avatar}>
                    <User size={48} color="#94A3B8" />
                    <button className={styles.cameraBtn}><Camera size={20} /></button>
                </div>
                <p>Change Profile Photo</p>
            </div>

            <div className={styles.form}>
                {/* Account Settings */}
                <div className={styles.glassCard} style={{ animationDelay: '0.1s' }}>
                    <div className={styles.cardHeader}>
                        <Shield size={20} />
                        <h3>Account Settings</h3>
                    </div>
                    <div className={styles.fieldGroup}>
                        <div className={styles.disabledField}>
                            <Input
                                label="Email Address"
                                value={formData.email}
                                disabled
                                onChange={() => { }}
                            />
                        </div>
                        <div className={styles.disabledField}>
                            <Input
                                label="Phone Number"
                                value={formData.phone}
                                disabled
                                onChange={() => { }}
                            />
                        </div>
                    </div>
                </div>

                {/* Personal Information */}
                <div className={styles.glassCard} style={{ animationDelay: '0.2s' }}>
                    <div className={styles.cardHeader}>
                        <User size={20} />
                        <h3>Personal Information</h3>
                    </div>
                    <div className={styles.fieldGroup}>
                        <div className={styles.disabledField}>
                            <Input
                                label="Full Name"
                                value={formData.name}
                                disabled
                                onChange={() => { }}
                            />
                        </div>
                        <div className={styles.row}>
                            <div className={`${styles.textAreaWrapper} ${styles.disabledField}`}>
                                <label className={styles.label}>Birth Month</label>
                                <select
                                    className={styles.textarea}
                                    value={formData.birthMonth}
                                    disabled
                                    onChange={() => { }}
                                >
                                    {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>
                            <div className={`${styles.textAreaWrapper} ${styles.disabledField}`}>
                                <label className={styles.label}>Birth Year</label>
                                <select
                                    className={styles.textarea}
                                    value={formData.birthYear}
                                    disabled
                                    onChange={() => { }}
                                >
                                    {Array.from({ length: 60 }, (_, i) => (new Date().getFullYear() - 18 - i).toString()).map(y => (
                                        <option key={y} value={y}>{y}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className={styles.row}>
                            <div className={styles.disabledField}>
                                <Input
                                    label="Height (cm)"
                                    type="number"
                                    value={formData.height}
                                    disabled
                                    onChange={() => { }}
                                />
                            </div>
                            <div className={`${styles.textAreaWrapper} ${styles.disabledField}`}>
                                <label className={styles.label}>Marital Status</label>
                                <select
                                    className={styles.textarea}
                                    value={formData.maritalStatus}
                                    disabled
                                    onChange={() => { }}
                                >
                                    <option value="Single">Single</option>
                                    <option value="Divorced">Divorced</option>
                                    <option value="Widowed">Widowed</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Lifestyle & Education */}
                <div className={styles.glassCard} style={{ animationDelay: '0.3s' }}>
                    <div className={styles.cardHeader}>
                        <Globe size={20} />
                        <h3>Lifestyle & Education</h3>
                    </div>
                    <div className={styles.fieldGroup}>
                        <Input
                            label="Education"
                            value={formData.education}
                            onChange={(e) => updateForm('education', e.target.value)}
                        />
                        <Input
                            label="Profession"
                            value={formData.profession}
                            onChange={(e) => updateForm('profession', e.target.value)}
                        />
                        <div className={styles.row}>
                            <Input
                                label="Ethnicity"
                                value={formData.ethnicity}
                                onChange={(e) => updateForm('ethnicity', e.target.value)}
                            />
                            <Input
                                label="Children"
                                value={formData.childrenCount}
                                onChange={(e) => updateForm('childrenCount', e.target.value)}
                            />
                        </div>
                        <div className={styles.row}>
                            <Input
                                label="City"
                                value={formData.city}
                                onChange={(e) => updateForm('city', e.target.value)}
                            />
                            <Input
                                label="Country"
                                value={formData.country}
                                onChange={(e) => updateForm('country', e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Religious Path */}
                <div className={styles.glassCard} style={{ animationDelay: '0.4s' }}>
                    <div className={styles.cardHeader}>
                        <BookOpen size={20} />
                        <h3>Religious Path</h3>
                    </div>
                    <div className={styles.fieldGroup}>
                        <div className={styles.row}>
                            <div className={styles.textAreaWrapper}>
                                <label className={styles.label}>Sect</label>
                                <select
                                    className={styles.textarea}
                                    value={formData.sect}
                                    onChange={(e) => updateForm('sect', e.target.value)}
                                >
                                    <option value="Sunni">Sunni</option>
                                    <option value="Shia">Shia</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className={styles.textAreaWrapper}>
                                <label className={styles.label}>Practice Level</label>
                                <select
                                    className={styles.textarea}
                                    value={formData.practiceLevel}
                                    onChange={(e) => updateForm('practiceLevel', e.target.value)}
                                >
                                    <option value="very_practicing">Very Practicing</option>
                                    <option value="moderate">Moderate</option>
                                    <option value="liberal">Liberal</option>
                                </select>
                            </div>
                        </div>
                        {formData.gender === 'female' && (
                            <div className={styles.textAreaWrapper}>
                                <label className={styles.label}>Hijab</label>
                                <select
                                    className={styles.textarea}
                                    value={formData.hijab}
                                    onChange={(e) => updateForm('hijab', e.target.value)}
                                >
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </select>
                            </div>
                        )}
                    </div>
                </div>

                {/* About Me */}
                <div className={styles.glassCard} style={{ animationDelay: '0.5s' }}>
                    <div className={styles.cardHeader}>
                        <Heart size={20} />
                        <h3>About Me</h3>
                    </div>
                    <div className={styles.fieldGroup}>
                        <div className={styles.textAreaWrapper}>
                            <label className={styles.label}>Bio</label>
                            <textarea
                                className={styles.textarea}
                                value={formData.bio}
                                onChange={(e) => updateForm('bio', e.target.value)}
                                rows={4}
                                placeholder="Tell us about yourself..."
                            />
                        </div>
                        <div>
                            <label className={styles.label}>Personality Tags</label>
                            <div className={styles.tagsContainer}>
                                {PERSONALITY_TAGS.map(tag => (
                                    <div
                                        key={tag}
                                        className={`${styles.tag} ${formData.tags.includes(tag) ? styles.activeTag : ''}`}
                                        onClick={() => toggleTag(tag)}
                                    >
                                        {tag}
                                    </div>
                                ))}
                            </div>
                            <div className={styles.customTagInput}>
                                <Input
                                    placeholder="Add custom tag..."
                                    value={customTag}
                                    onChange={(e) => setCustomTag(e.target.value)}
                                />
                                <Button variant="outline" onClick={addCustomTag} style={{ whiteSpace: 'nowrap' }}>
                                    Add
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Guardian & Safety */}
                <div className={styles.glassCard} style={{ animationDelay: '0.6s' }}>
                    <div className={styles.cardHeader}>
                        <Users size={20} />
                        <h3>Guardian & Safety</h3>
                    </div>
                    <div className={styles.fieldGroup}>
                        <div className={styles.disabledField}>
                            <Input
                                label="Guardian Name"
                                value={formData.guardianName}
                                disabled
                                onChange={() => { }}
                            />
                        </div>
                        <div className={styles.disabledField}>
                            <Input
                                label="Relationship"
                                value={formData.guardianRelationship}
                                disabled
                                onChange={() => { }}
                            />
                        </div>
                        <div className={styles.row}>
                            <div className={`${styles.textAreaWrapper} ${styles.disabledField}`}>
                                <label className={styles.label}>Contact Method</label>
                                <select
                                    className={styles.textarea}
                                    value={formData.guardianContactMethod}
                                    disabled
                                    onChange={() => { }}
                                >
                                    <option value="email">Email</option>
                                    <option value="whatsapp">WhatsApp</option>
                                </select>
                            </div>
                            <div className={styles.disabledField}>
                                <Input
                                    label={formData.guardianContactMethod === 'email' ? 'Guardian Email' : 'Guardian WhatsApp'}
                                    value={formData.guardianContactMethod === 'email' ? formData.guardianEmail : formData.guardianWhatsapp}
                                    disabled
                                    onChange={() => { }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.footer}>
                <Button
                    className={styles.saveBtn}
                    onClick={handleSave}
                    isLoading={isLoading}
                >
                    Save Profile Changes
                </Button>
            </div>
        </div>
    );
}
