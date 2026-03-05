"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/Button';
import { ChevronRight, Wand2 } from 'lucide-react';
import styles from './page.module.css';
import Image from 'next/image';

export default function SearchCriteriaPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        notes: '',
        ageMin: '18',
        ageMax: '40',
        height: 'Any',
        maritalStatus: 'Single',
        sect: 'Just Muslim',
        practiceLevel: 'Any',
        education: 'Any',
        ethnicity: 'Any',
        profession: 'Any'
    });

    const handleSearch = () => {
        const params = new URLSearchParams();
        if (formData.ageMin) params.set('ageMin', formData.ageMin);
        if (formData.ageMax) params.set('ageMax', formData.ageMax);
        if (formData.height !== 'Any') params.set('height', formData.height);
        if (formData.maritalStatus !== 'Any') params.set('maritalStatus', formData.maritalStatus);
        if (formData.sect !== 'Any') params.set('sect', formData.sect);
        if (formData.practiceLevel !== 'Any') params.set('practiceLevel', formData.practiceLevel);
        if (formData.education !== 'Any') params.set('education', formData.education);
        if (formData.ethnicity !== 'Any') params.set('ethnicity', formData.ethnicity);
        if (formData.profession !== 'Any') params.set('profession', formData.profession);

        router.push(`/dashboard?${params.toString()}`);
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.logo}>
                    <Image src="/theme-logo.png" alt="Nikkah Connect" width={60} height={60} style={{ width: 'auto', height: '60px' }} />
                </div>
                <div className={styles.brandName}>NikahConnect</div>
            </header>

            <h1 className={styles.pageTitle}>Search Criteria</h1>

            <div className={styles.formContainer}>
                <div className={styles.label} style={{ color: '#0369A1', marginBottom: '8px', fontWeight: '600' }}>Search assistant</div>
                <div className={styles.fieldBoxFull} style={{ alignItems: 'flex-start', minHeight: '120px', marginBottom: '1.5rem', background: '#F0F9FF', borderColor: '#BAE6FD', position: 'relative' }}>
                    <div className={styles.fieldContent} style={{ width: '100%' }}>
                        <textarea
                            className={styles.notesArea}
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            placeholder="Our search assistant will help you find your perfect match based on your description."
                            rows={3}
                            style={{ background: 'transparent', paddingRight: '40px' }}
                        />
                        <button
                            className={styles.magicWandBtn}
                            onClick={() => {/* AI Enhancement Logic */ }}
                            title="Enhance with AI"
                        >
                            <Wand2 size={20} />
                        </button>
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.fieldBox}>
                        <div className={styles.label}>Min Age</div>
                        <select
                            className={styles.selectInput}
                            value={formData.ageMin}
                            onChange={(e) => setFormData({ ...formData, ageMin: e.target.value })}
                        >
                            {[...Array(51)].map((_, i) => (
                                <option key={i + 18} value={i + 18}>{i + 18}</option>
                            ))}
                        </select>
                        <div className={styles.value}>{formData.ageMin}</div>
                    </div>
                    <div className={styles.fieldBox}>
                        <div className={styles.label}>Max Age</div>
                        <select
                            className={styles.selectInput}
                            value={formData.ageMax}
                            onChange={(e) => setFormData({ ...formData, ageMax: e.target.value })}
                        >
                            {[...Array(51)].map((_, i) => (
                                <option key={i + 18} value={i + 18}>{i + 18}</option>
                            ))}
                        </select>
                        <div className={styles.value}>{formData.ageMax}</div>
                    </div>
                </div>

                <div className={styles.fieldBoxFull}>
                    <div className={styles.fieldContent}>
                        <div className={styles.label}>Profession</div>
                        <select
                            className={styles.selectInput}
                            value={formData.profession}
                            onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                        >
                            <option value="Any">Any</option>
                            <option value="Imam">Imam</option>
                            <option value="Doctor">Doctor</option>
                            <option value="Engineer">Engineer</option>
                            <option value="Teacher">Teacher</option>
                            <option value="Accountant">Accountant</option>
                            <option value="Lawyer">Lawyer</option>
                            <option value="Software Developer">Software Developer</option>
                            <option value="Nurse">Nurse</option>
                            <option value="Pharmacist">Pharmacist</option>
                            <option value="Business Owner">Business Owner</option>
                            <option value="Student">Student</option>
                            <option value="Other">Other</option>
                        </select>
                        <div className={styles.value}>{formData.profession}</div>
                    </div>
                    <ChevronRight size={20} className={styles.chevron} />
                </div>

                <div className={styles.fieldBoxFull}>
                    <div className={styles.fieldContent}>
                        <div className={styles.label}>Height</div>
                        <select
                            className={styles.selectInput}
                            value={formData.height}
                            onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                        >
                            <option value="Any">Any</option>
                            <option value="5'0&quot;">5'0&quot;</option>
                            <option value="5'2&quot;">5'2&quot;</option>
                            <option value="5'4&quot;">5'4&quot;</option>
                            <option value="5'6&quot;">5'6&quot;</option>
                            <option value="5'8&quot;">5'8&quot;</option>
                            <option value="5'10&quot;">5'10&quot;</option>
                            <option value="6'0&quot;">6'0&quot;</option>
                            <option value="6'2&quot;">6'2&quot;</option>
                        </select>
                        <div className={styles.value}>{formData.height}</div>
                    </div>
                    <ChevronRight size={20} className={styles.chevron} />
                </div>

                <div className={styles.fieldBoxFull}>
                    <div className={styles.fieldContent}>
                        <div className={styles.label}>Marital Status</div>
                        <select
                            className={styles.selectInput}
                            value={formData.maritalStatus}
                            onChange={(e) => setFormData({ ...formData, maritalStatus: e.target.value })}
                        >
                            <option value="Any">Any</option>
                            <option value="Single">Single</option>
                            <option value="Divorced">Divorced</option>
                            <option value="Widowed">Widowed</option>
                        </select>
                        <div className={styles.value}>{formData.maritalStatus}</div>
                    </div>
                    <ChevronRight size={20} className={styles.chevron} />
                </div>

                <div className={styles.fieldBoxFull}>
                    <div className={styles.fieldContent}>
                        <div className={styles.label}>Islam</div>
                        <select
                            className={styles.selectInput}
                            value={formData.sect}
                            onChange={(e) => setFormData({ ...formData, sect: e.target.value })}
                        >
                            <option value="Any">Any</option>
                            <option value="Just Muslim">Just Muslim</option>
                            <option value="Sunni">Sunni</option>
                            <option value="Shia">Shia</option>
                            <option value="Prefer Not To Say">Prefer Not To Say</option>
                        </select>
                        <div className={styles.value}>{formData.sect}</div>
                    </div>
                    <ChevronRight size={20} className={styles.chevron} />
                </div>

                <div className={styles.fieldBoxFull}>
                    <div className={styles.fieldContent}>
                        <div className={styles.label}>Religious Practice</div>
                        <select
                            className={styles.selectInput}
                            value={formData.practiceLevel}
                            onChange={(e) => setFormData({ ...formData, practiceLevel: e.target.value })}
                        >
                            <option value="Any">Any</option>
                            <option value="very_practicing">Very Practicing</option>
                            <option value="practicing">Practicing</option>
                            <option value="moderately">Moderately Practicing</option>
                        </select>
                        <div className={styles.value}>{formData.practiceLevel.replace('_', ' ')}</div>
                    </div>
                    <ChevronRight size={20} className={styles.chevron} />
                </div>

                <div className={styles.row}>
                    <div className={styles.fieldBox}>
                        <div className={styles.label}>Education</div>
                        <select
                            className={styles.selectInput}
                            value={formData.education}
                            onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                        >
                            <option value="Any">Any</option>
                            <option value="High School / GED">High School / GED</option>
                            <option value="Associate Degree">Associate Degree</option>
                            <option value="Bachelors">Bachelor's Degree</option>
                            <option value="Masters">Master's Degree</option>
                            <option value="Doctorate">Doctorate (PhD, MD, JD)</option>
                            <option value="Trade School">Trade/Vocational School</option>
                        </select>
                        <div className={styles.value}>{formData.education}</div>
                    </div>
                    <div className={styles.fieldBoxFullRow}>
                        <div className={styles.fieldBoxInner}>
                            <div className={styles.label}>Ethnicity</div>
                            <select
                                className={styles.selectInput}
                                value={formData.ethnicity}
                                onChange={(e) => setFormData({ ...formData, ethnicity: e.target.value })}
                            >
                                <option value="Any">Any</option>
                                <option value="Arab">Arab</option>
                                <option value="South Asian">South Asian</option>
                                <option value="Caucasian">Caucasian</option>
                                <option value="Black">Black</option>
                                <option value="Hispanic">Hispanic</option>
                                <option value="Mixed">Mixed</option>
                            </select>
                            <div className={styles.value}>{formData.ethnicity}</div>
                        </div>
                        <ChevronRight size={20} className={styles.chevron} />
                    </div>
                </div>
            </div>

            <div className={styles.footer}>
                <Button onClick={handleSearch} className={styles.searchBtn}>
                    <Wand2 size={20} style={{ marginRight: '8px' }} />
                    Search
                </Button>
            </div>
        </div>
    );
}
