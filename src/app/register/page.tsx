"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import PhoneInput from '@/components/PhoneInput';
import OTPModal from '@/components/OTPModal';
import { ChevronRight, ChevronLeft, Check, User, Users, Shield, CheckCircle, Circle, Upload, Wand2, Camera, ScanFace, IdCard, Sparkles, Sun, Monitor, Image as ImageIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [showOTP, setShowOTP] = useState(false);
    const [showGuardianSuccess, setShowGuardianSuccess] = useState(false);
    const [isVerified, setIsVerified] = useState(false);
    const [contactType, setContactType] = useState<'email' | 'phone'>('email');
    const [livelinessVerified, setLivelinessVerified] = useState(false);
    const [isLivelinessRunning, setIsLivelinessRunning] = useState(false);
    const [livelinessStep, setLivelinessStep] = useState(0);
    const [showVerifyingModal, setShowVerifyingModal] = useState(false);
    const [verificationStatus, setVerificationStatus] = useState<'verifying' | 'complete'>('verifying');
    const [verificationSubStep, setVerificationSubStep] = useState<'intro' | 'liveliness' | 'document' | 'matching' | 'success'>('intro');
    const [livelinessCaptured, setLivelinessCaptured] = useState(false);
    const [matchScore, setMatchScore] = useState(0);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        contactMethod: 'email', // 'email' or 'phone'
        email: '',
        phone: '',
        phoneCode: '+1',
        password: '',
        confirmPassword: '',
        role: 'seeker',
        birthMonth: '',
        birthYear: '',
        gender: '',
        location: '', // Composite
        country: 'US',
        state: '',
        city: '',
        height: '',
        maritalStatus: '',
        childrenCount: '',
        sect: '',
        education: '',
        ethnicity: '',
        practiceLevel: '',
        hijab: '',
        guardianName: '',
        guardianRelationship: '',
        guardianOtherRelationship: '',
        guardianContactMethod: 'whatsapp', // 'email' or 'whatsapp'
        guardianEmail: '',
        guardianWhatsapp: '',
        mahramContact: '', // Optional for male seekers
        delegateToGuardian: false,
        addGuardianInfo: true, // Toggle for optional guardian info
        idUploaded: false,
        idFileName: '',
        imamEndorsement: '', // Optional
        imamName: '',
        imamEmail: '',
        profession: '',
        bio: '',
        tags: [] as string[],
    });

    const PERSONALITY_TAGS = [
        "Practicing", "Family-oriented", "Introvert", "Extrovert",
        "Traditional", "Modern", "Ambitious", "Traveler",
    ];

    const toggleTag = (tag: string) => {
        setFormData(prev => {
            const tags = prev.tags.includes(tag)
                ? prev.tags.filter(t => t !== tag)
                : [...prev.tags, tag];
            return { ...prev, tags };
        });
    };

    const [customTag, setCustomTag] = useState('');

    const addCustomTag = () => {
        if (customTag.trim() && !formData.tags.includes(customTag.trim())) {
            toggleTag(customTag.trim());
            setCustomTag('');
        }
    };

    const calculateAge = () => {
        if (!formData.birthMonth || !formData.birthYear) return '';
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const today = new Date();
        const birthDate = new Date(parseInt(formData.birthYear), months.indexOf(formData.birthMonth));
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age.toString();
    };

    const US_STATES = [
        "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
        "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
        "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY", "DC"
    ];

    const YEARS = Array.from({ length: 63 }, (_, i) => (new Date().getFullYear() - 18 - i).toString());
    const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const updateForm = (key: string, value: string | boolean) => {
        setFormData(prev => ({ ...prev, [key]: value }));

        // Logic: if gender changed to female and role was seeker, reset role
        if (key === 'gender' && value === 'female' && formData.role === 'seeker' && formData.maritalStatus === 'Single') {
            setFormData(prev => ({ ...prev, gender: value as string, role: '' }));
        }
        // Logic: if marital status changed to Single and female and seeker, reset role
        if (key === 'maritalStatus' && value === 'Single' && formData.gender === 'female' && formData.role === 'seeker') {
            setFormData(prev => ({ ...prev, maritalStatus: value as string, role: '' }));
        }
    };

    const handleStep1Submit = () => {
        // Show OTP modal
        setContactType(formData.contactMethod as 'email' | 'phone');
        setShowOTP(true);
    };

    const handleOTPVerify = (code: string) => {
        // Mock verification success
        setIsVerified(true);
        setShowOTP(false);
        nextStep(); // Move to step 2
    };

    const [isIdVerifying, setIsIdVerifying] = useState(false);

    const checkFinalVerification = (isIdDone: boolean, isLivelinessDone: boolean) => {
        if (isIdDone && isLivelinessDone) {
            setShowVerifyingModal(true);
            setVerificationStatus('verifying');
            setTimeout(() => {
                setVerificationStatus('complete');
            }, 3000);
        }
    };

    const handleIdUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setIsIdVerifying(true);
            setTimeout(() => {
                setFormData(prev => ({ ...prev, idUploaded: true, idFileName: file.name }));
                setIsIdVerifying(false);
                checkFinalVerification(true, livelinessVerified);
            }, 1500); // Simulate upload time
        }
    };

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                streamRef.current = stream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
        }
    };

    const stopCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
    };

    const startLivelinessCheck = async () => {
        setVerificationSubStep('liveliness');
        await startCamera();
        setIsLivelinessRunning(true);
        setLivelinessStep(1); // Blink

        setTimeout(() => setLivelinessStep(2), 2000); // Turn head
        setTimeout(() => setLivelinessStep(3), 4000); // Smile
        setTimeout(() => {
            setIsLivelinessRunning(false);
            setLivelinessStep(0);
            setLivelinessCaptured(true);
            stopCamera();
        }, 6000);
    };

    const handleImamInvite = () => {
        // Mock invite logic
        alert(`Invitation sent to ${formData.imamEmail}`);
        updateForm('imamEndorsement', 'Pending');
    };

    const handleSubmit = async () => {
        console.log("Registering:", formData);
        router.push('/dashboard?welcome=true');
    };

    const totalSteps = 7;
    const contactValue = formData.contactMethod === 'email' ? formData.email : `${formData.phoneCode} ${formData.phone}`;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${(step / totalSteps) * 100}%` }} />
                </div>
                <h1 className={styles.title}>
                    {step === 1 && "Create Account"}
                    {step === 2 && "Profile Information"}
                    {step === 3 && "Add a Guardian"}
                    {step === 4 && "Lifestyle & Background"}
                    {step === 5 && "Religious Details"}
                    {step === 6 && "Verification"}
                    {step === 7 && "Review Profile"}
                </h1>
                <p className={styles.subtitle}>Step {step} of {totalSteps}</p>
            </div>

            <div className={styles.content}>
                {/* Step 1: Auth + OTP */}
                {step === 1 && (
                    <div className={styles.step}>
                        <Input
                            label="Full Name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={(e) => updateForm('name', e.target.value)}
                        />

                        <div className={styles.contactTypeSelector}>
                            <label className={styles.label}>Contact Method</label>
                            <div className={styles.contactOptions}>
                                <button
                                    type="button"
                                    className={`${styles.contactOption} ${formData.contactMethod === 'email' ? styles.activeContact : ''}`}
                                    onClick={() => updateForm('contactMethod', 'email')}
                                >
                                    Email
                                </button>
                                <button
                                    type="button"
                                    className={`${styles.contactOption} ${formData.contactMethod === 'phone' ? styles.activeContact : ''}`}
                                    onClick={() => updateForm('contactMethod', 'phone')}
                                >
                                    Phone
                                </button>
                            </div>
                        </div>

                        {formData.contactMethod === 'email' ? (
                            <Input
                                label="Email Address"
                                type="email"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={(e) => updateForm('email', e.target.value)}
                            />
                        ) : (
                            <PhoneInput
                                value={formData.phone}
                                onChange={(val) => updateForm('phone', val)}
                                selectedCountry={formData.phoneCode === '+1' ? 'US' : formData.phoneCode === '+44' ? 'GB' : formData.phoneCode === '+92' ? 'PK' : 'US'}
                                onCountryChange={(code, dialCode) => updateForm('phoneCode', dialCode)}
                            />
                        )}

                        <Input
                            label="Password"
                            type="password"
                            placeholder="Minimum 8 characters"
                            value={formData.password}
                            onChange={(e) => updateForm('password', e.target.value)}
                        />

                        <Input
                            label="Confirm Password"
                            type="password"
                            placeholder="Re-enter password"
                            value={formData.confirmPassword}
                            onChange={(e) => updateForm('confirmPassword', e.target.value)}
                        />

                        <Button
                            onClick={handleStep1Submit}
                            style={{ marginTop: '1rem' }}
                            disabled={!formData.name || !contactValue || !formData.password || !formData.confirmPassword || formData.password !== formData.confirmPassword}
                        >
                            Continue <ChevronRight size={20} />
                        </Button>
                    </div>
                )}

                {/* Step 2: Profile Info */}
                {step === 2 && (
                    <div className={styles.step}>
                        <div className={styles.row}>
                            <div className={styles.selectWrapper}>
                                <label className={styles.label}>Birth Month</label>
                                <select className={styles.select} value={formData.birthMonth} onChange={(e) => updateForm('birthMonth', e.target.value)}>
                                    <option value="">Month</option>
                                    {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>
                            <div className={styles.selectWrapper}>
                                <label className={styles.label}>Birth Year</label>
                                <select className={styles.select} value={formData.birthYear} onChange={(e) => updateForm('birthYear', e.target.value)}>
                                    <option value="">Year</option>
                                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className={styles.selectWrapper}>
                            <label className={styles.label}>Location</label>
                            <div style={{ display: 'grid', gridTemplateColumns: formData.country === 'US' ? '1fr 1fr' : '1fr', gap: '1rem', marginBottom: '0.5rem' }}>
                                <select
                                    className={styles.select}
                                    value={formData.country}
                                    onChange={(e) => {
                                        updateForm('country', e.target.value);
                                        updateForm('state', ''); // Reset state
                                    }}
                                >
                                    <option value="US">United States</option>
                                    <option value="UK">United Kingdom</option>
                                    <option value="CA">Canada</option>
                                    <option value="PK">Pakistan</option>
                                    <option value="Other">Other</option>
                                </select>

                                {formData.country === 'US' && (
                                    <select
                                        className={styles.select}
                                        value={formData.state}
                                        onChange={(e) => {
                                            updateForm('state', e.target.value);
                                            updateForm('location', `${formData.city}, ${e.target.value}, US`);
                                        }}
                                    >
                                        <option value="">State</option>
                                        {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                )}
                            </div>
                            <Input
                                placeholder="City"
                                value={formData.city}
                                onChange={(e) => {
                                    updateForm('city', e.target.value);
                                    updateForm('location', formData.country === 'US' ? `${e.target.value}, ${formData.state}, US` : `${e.target.value}, ${formData.country}`);
                                }}
                            />
                        </div>

                        <Input label={`Height (e.g. 5'6")`} value={formData.height} onChange={(e) => updateForm('height', e.target.value)} />

                        <div className={styles.sectionLabel}>I am a</div>
                        <div className={styles.genderGrid}>
                            <button
                                className={`${styles.genderCard} ${formData.gender === 'male' ? styles.activeGender : ''}`}
                                onClick={() => updateForm('gender', 'male')}
                            >
                                <User size={32} />
                                <span>Male</span>
                            </button>
                            <button
                                className={`${styles.genderCard} ${formData.gender === 'female' ? styles.activeGender : ''}`}
                                onClick={() => updateForm('gender', 'female')}
                            >
                                <User size={32} />
                                <span>Female</span>
                            </button>
                        </div>

                        <div className={styles.selectWrapper}>
                            <label className={styles.label}>Marital Status</label>
                            <select className={styles.select} value={formData.maritalStatus} onChange={(e) => updateForm('maritalStatus', e.target.value)}>
                                <option value="">Select</option>
                                <option value="Single">Single</option>
                                <option value="Divorced">Divorced</option>
                                <option value="Widowed">Widowed</option>
                            </select>
                        </div>

                        {(formData.maritalStatus === 'Divorced' || formData.maritalStatus === 'Widowed') && (
                            <div className={styles.selectWrapper}>
                                <label className={styles.label}>Number of Children</label>
                                <select className={styles.select} value={formData.childrenCount} onChange={(e) => updateForm('childrenCount', e.target.value)}>
                                    <option value="">Select</option>
                                    <option value="None">None</option>
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                    <option value="4">4</option>
                                    <option value="5+">5+</option>
                                </select>
                            </div>
                        )}

                        <div className={styles.actions}>
                            <Button variant="ghost" onClick={prevStep}>Back</Button>
                            <Button onClick={nextStep} disabled={!formData.gender || !formData.birthMonth || !formData.birthYear || !formData.location || !formData.height}>Continue</Button>
                        </div>
                    </div>
                )}

                {/* Step 3: Guardian Info */}
                {step === 3 && (() => {
                    const isOptional = formData.gender === 'male' || (formData.gender === 'female' && (formData.maritalStatus === 'Divorced' || formData.maritalStatus === 'Widowed'));

                    return (
                        <div className={styles.step}>
                            {isOptional && (
                                <div className={styles.toggleRow}>
                                    <span>Add Guardian Info</span>
                                    <label className={styles.switch}>
                                        <input
                                            type="checkbox"
                                            checked={formData.addGuardianInfo}
                                            onChange={(e) => updateForm('addGuardianInfo', e.target.checked)}
                                        />
                                        <span className={styles.slider}></span>
                                    </label>
                                </div>
                            )}

                            {(formData.addGuardianInfo || !isOptional) && (
                                <div className={styles.guardianFields}>
                                    <Input
                                        label="Guardian Full Name"
                                        placeholder="Enter their full name"
                                        value={formData.guardianName}
                                        onChange={(e) => updateForm('guardianName', e.target.value)}
                                    />

                                    <div className={styles.selectWrapper}>
                                        <label className={styles.label}>Relationship to You</label>
                                        <div className={styles.relationshipGrid}>
                                            {['Parents', 'Siblings', 'Imam', 'Other'].map((rel) => (
                                                <button
                                                    key={rel}
                                                    type="button"
                                                    className={`${styles.relButton} ${formData.guardianRelationship === rel ? styles.activeRel : ''}`}
                                                    onClick={() => updateForm('guardianRelationship', rel)}
                                                >
                                                    {rel}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {formData.guardianRelationship === 'Other' && (
                                        <Input
                                            placeholder="Specify relationship"
                                            value={formData.guardianOtherRelationship}
                                            onChange={(e) => updateForm('guardianOtherRelationship', e.target.value)}
                                        />
                                    )}

                                    <div className={styles.selectWrapper}>
                                        <label className={styles.label}>Guardian Contact Method</label>
                                        <div className={styles.contactToggleGrid}>
                                            <button
                                                type="button"
                                                className={`${styles.contactToggleButton} ${formData.guardianContactMethod === 'email' ? styles.activeContactToggle : ''}`}
                                                onClick={() => updateForm('guardianContactMethod', 'email')}
                                            >
                                                <ChevronRight size={18} style={{ opacity: 0 }} /> {/* Spacer */}
                                                Email
                                            </button>
                                            <button
                                                type="button"
                                                className={`${styles.contactToggleButton} ${formData.guardianContactMethod === 'whatsapp' ? styles.activeContactToggle : ''}`}
                                                onClick={() => updateForm('guardianContactMethod', 'whatsapp')}
                                            >
                                                WhatsApp
                                            </button>
                                        </div>
                                    </div>

                                    {formData.guardianContactMethod === 'email' ? (
                                        <Input
                                            label="Guardian Email"
                                            type="email"
                                            placeholder="Email Address"
                                            value={formData.guardianEmail}
                                            onChange={(e) => updateForm('guardianEmail', e.target.value)}
                                        />
                                    ) : (
                                        <Input
                                            label="WhatsApp Detail"
                                            placeholder="+1 234 567 890"
                                            value={formData.guardianWhatsapp}
                                            onChange={(e) => updateForm('guardianWhatsapp', e.target.value)}
                                        />
                                    )}
                                </div>
                            )}

                            <div className={styles.actions}>
                                <Button variant="ghost" onClick={prevStep}>Back</Button>
                                <Button
                                    onClick={() => {
                                        if (formData.addGuardianInfo || !isOptional) {
                                            setShowGuardianSuccess(true);
                                        } else {
                                            nextStep();
                                        }
                                    }}
                                    disabled={
                                        (!isOptional || formData.addGuardianInfo) && (
                                            !formData.guardianName ||
                                            !formData.guardianRelationship ||
                                            (formData.guardianRelationship === 'Other' && !formData.guardianOtherRelationship) ||
                                            (formData.guardianContactMethod === 'email' ? !formData.guardianEmail : !formData.guardianWhatsapp)
                                        )
                                    }
                                >
                                    {formData.addGuardianInfo || !isOptional ? 'Add Guardian' : 'Continue'} <ChevronRight size={20} />
                                </Button>
                            </div>

                            {showGuardianSuccess && (
                                <div className={styles.modalOverlay}>
                                    <div className={styles.successPopup}>
                                        <div className={styles.successIcon}>
                                            <Check size={40} color="white" />
                                        </div>
                                        <h2>Guardian Added!</h2>
                                        <p>A notification has been sent to your guardian via {formData.guardianContactMethod === 'email' ? 'Email' : 'WhatsApp'}.</p>
                                        <Button onClick={() => {
                                            setShowGuardianSuccess(false);
                                            nextStep();
                                        }}>Continue</Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })()}

                {/* Step 4: Lifestyle */}
                {step === 4 && (
                    <div className={styles.step}>
                        <div className={styles.sectionLabel}>Lifestyle &amp; Background</div>

                        {/* Education Level */}
                        <div className={styles.selectWrapper}>
                            <label className={styles.label}>Education Level</label>
                            <select className={styles.select} value={formData.education} onChange={(e) => updateForm('education', e.target.value)}>
                                <option value="">Select</option>
                                <option value="High School / GED">High School / GED</option>
                                <option value="Associate Degree">Associate Degree</option>
                                <option value="Bachelors">Bachelor's Degree</option>
                                <option value="Masters">Master's Degree</option>
                                <option value="Doctorate">Doctorate (PhD, MD, JD)</option>
                                <option value="Trade School">Trade/Vocational School</option>
                                <option value="Prefer Not To Say">Prefer Not To Say</option>
                            </select>
                        </div>

                        {/* Profession */}
                        <div className={styles.selectWrapper}>
                            <label className={styles.label}>Profession</label>
                            <select className={styles.select} value={formData.profession} onChange={(e) => updateForm('profession', e.target.value)}>
                                <option value="">Select</option>
                                <optgroup label="Healthcare">
                                    <option value="Doctor">Doctor</option>
                                    <option value="Nurse">Nurse</option>
                                    <option value="Pharmacist">Pharmacist</option>
                                    <option value="Dentist">Dentist</option>
                                    <option value="Allied Health">Allied Health</option>
                                </optgroup>
                                <optgroup label="Technology">
                                    <option value="Software Engineer">Software Engineer</option>
                                    <option value="Data Scientist">Data Scientist</option>
                                    <option value="IT Professional">IT Professional</option>
                                    <option value="Cybersecurity">Cybersecurity</option>
                                </optgroup>
                                <optgroup label="Finance & Business">
                                    <option value="Accountant">Accountant</option>
                                    <option value="Banker">Banker</option>
                                    <option value="Entrepreneur">Entrepreneur</option>
                                    <option value="Manager">Manager</option>
                                </optgroup>
                                <optgroup label="Legal & Education">
                                    <option value="Lawyer">Lawyer</option>
                                    <option value="Teacher">Teacher</option>
                                    <option value="Professor">Professor</option>
                                    <option value="School Counselor">School Counselor</option>
                                </optgroup>
                                <optgroup label="Religious">
                                    <option value="Imam">Imam</option>
                                    <option value="Islamic Scholar">Islamic Scholar</option>
                                </optgroup>
                                <optgroup label="Trades & Arts">
                                    <option value="Engineer">Engineer</option>
                                    <option value="Architect">Architect</option>
                                    <option value="Artist / Designer">Artist / Designer</option>
                                    <option value="Skilled Trade">Skilled Trade</option>
                                </optgroup>
                                <option value="Student">Student</option>
                                <option value="Homemaker">Homemaker</option>
                                <option value="Other">Other</option>
                                <option value="Prefer Not To Say">Prefer Not To Say</option>
                            </select>
                        </div>

                        {/* Ethnicity */}
                        <div className={styles.selectWrapper}>
                            <label className={styles.label}>Ethnicity</label>
                            <select className={styles.select} value={formData.ethnicity} onChange={(e) => updateForm('ethnicity', e.target.value)}>
                                <option value="">Select</option>
                                <option value="Arab">Arab</option>
                                <option value="South Asian">South Asian</option>
                                <option value="Caucasian">Caucasian</option>
                                <option value="Black / African">Black / African</option>
                                <option value="Hispanic / Latino">Hispanic / Latino</option>
                                <option value="East Asian">East Asian</option>
                                <option value="Southeast Asian">Southeast Asian</option>
                                <option value="Mixed">Mixed</option>
                                <option value="Other">Other</option>
                                <option value="Prefer Not To Say">Prefer Not To Say</option>
                            </select>
                        </div>

                        {/* Tell us about yourself */}
                        <div className={styles.sectionLabel} style={{ marginTop: '1rem' }}>Tell us about yourself</div>

                        {/* Describe Yourself bio textarea with AI Wand */}
                        <div style={{ position: 'relative', marginBottom: '1rem' }}>
                            <textarea
                                className={styles.notesArea}
                                value={formData.bio}
                                onChange={(e) => updateForm('bio', e.target.value)}
                                placeholder="Describe yourself..."
                                rows={4}
                                style={{ width: '100%', resize: 'vertical', paddingRight: '48px', paddingBottom: '48px' }}
                            />
                            <button
                                type="button"
                                onClick={() => {/* AI Enhancement Logic */ }}
                                title="Enhance with AI"
                                style={{
                                    position: 'absolute',
                                    bottom: '12px',
                                    right: '12px',
                                    background: '#0369A1',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '36px',
                                    height: '36px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                                }}
                            >
                                <Wand2 size={18} />
                            </button>
                        </div>

                        {/* Custom Tag input with AI Wand */}
                        <div className={styles.customTagInputWrapper} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <input
                                type="text"
                                placeholder="Add a custom tag..."
                                className={styles.customTagInput}
                                value={customTag}
                                onChange={(e) => setCustomTag(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        addCustomTag();
                                    }
                                }}
                                style={{ flex: 1 }}
                            />
                            <button
                                type="button"
                                onClick={() => {/* AI Tag Suggestion Logic */ }}
                                title="Suggest tags with AI"
                                style={{
                                    background: '#0369A1',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '36px',
                                    height: '36px',
                                    flexShrink: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                                }}
                            >
                                <Wand2 size={18} />
                            </button>
                            <button
                                type="button"
                                className={styles.addTagButton}
                                onClick={addCustomTag}
                                disabled={!customTag.trim()}
                            >
                                Add
                            </button>
                        </div>

                        <div className={styles.tagsGrid}>
                            {[...PERSONALITY_TAGS, ...formData.tags.filter(t => !PERSONALITY_TAGS.includes(t))].map(tag => (
                                <button
                                    key={tag}
                                    className={`${styles.tag} ${formData.tags.includes(tag) ? styles.activeTag : ''}`}
                                    onClick={() => toggleTag(tag)}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>

                        <div className={styles.actions}>
                            <Button variant="ghost" onClick={prevStep}>Back</Button>
                            <Button onClick={nextStep} disabled={!formData.education || !formData.ethnicity}>Continue</Button>
                        </div>
                    </div>
                )}

                {/* Step 5: Religious */}
                {step === 5 && (
                    <div className={styles.step}>
                        <div className={styles.sectionLabel}>Religious Details</div>
                        <div className={styles.selectWrapper}>
                            <label className={styles.label}>Islam / Sect</label>
                            <select className={styles.select} value={formData.sect} onChange={(e) => updateForm('sect', e.target.value)}>
                                <option value="">Select</option>
                                <option value="Just Muslim">Just Muslim</option>
                                <option value="Sunni">Sunni</option>
                                <option value="Shia">Shia</option>
                                <option value="Prefer Not To Say">Prefer Not To Say</option>
                            </select>
                        </div>
                        {formData.gender === 'female' && (
                            <div className={styles.selectWrapper}>
                                <label className={styles.label}>Do you wear Hijab?</label>
                                <select className={styles.select} value={formData.hijab} onChange={(e) => updateForm('hijab', e.target.value)}>
                                    <option value="">Select</option>
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                    <option value="Sometimes">Sometimes</option>
                                </select>
                            </div>
                        )}
                        <div className={styles.sectionLabel}>Religious Practice</div>
                        <div className={styles.roleGrid}>
                            {[
                                { id: 'very_practicing', label: 'Very Practicing', desc: 'Strict adherence to all pillars', icon: Shield },
                                { id: 'practicing', label: 'Practicing', desc: 'Observes mandatory prayers', icon: User },
                                { id: 'moderately', label: 'Moderately Practicing', desc: 'Striving to improve', icon: Users },
                            ].map((level) => (
                                <button
                                    key={level.id}
                                    className={`${styles.roleCard} ${formData.practiceLevel === level.id ? styles.activeRole : ''}`}
                                    onClick={() => updateForm('practiceLevel', level.id)}
                                >
                                    <div className={styles.roleIcon}><level.icon size={24} /></div>
                                    <div className={styles.roleInfo}>
                                        <h3>{level.label}</h3>
                                        <p>{level.desc}</p>
                                    </div>
                                    {formData.practiceLevel === level.id && <div className={styles.roleCheck}><Check size={16} /></div>}
                                </button>
                            ))}
                        </div>
                        <div className={styles.actions}>
                            <Button variant="ghost" onClick={prevStep}>Back</Button>
                            <Button onClick={nextStep} disabled={!formData.sect || !formData.practiceLevel || (formData.gender === 'female' && !formData.hijab)}>Continue</Button>
                        </div>
                    </div>
                )}

                {/* Step 6: Verification Overhaul */}
                {step === 6 && (
                    <div className={styles.v3Step}>
                        {/* Sub-step 1: Intro */}
                        {verificationSubStep === 'intro' && (
                            <div className={styles.v3Intro}>
                                <div className={styles.v3Header}>
                                    <div className={styles.v3TitleIcon}>
                                        <Shield size={32} />
                                    </div>
                                    <h2>Identity Verification</h2>
                                    <p>To ensure the safety of our community, we use AI to verify that you are the person on your ID.</p>
                                </div>

                                <div className={styles.v3StepList}>
                                    <div className={styles.v3StepItem}>
                                        <div className={styles.v3StepIcon}><Camera size={20} /></div>
                                        <span>Liveliness Check (Face Scan)</span>
                                    </div>
                                    <div className={styles.v3StepItem}>
                                        <div className={styles.v3StepIcon}><IdCard size={20} /></div>
                                        <span>Government ID Upload</span>
                                    </div>
                                    <div className={styles.v3StepItem}>
                                        <div className={styles.v3StepIcon}><ScanFace size={20} /></div>
                                        <span>Facial Geometry Matching</span>
                                    </div>
                                </div>

                                <Button
                                    className={styles.v3PrimaryBtn}
                                    onClick={() => setVerificationSubStep('liveliness')}
                                >
                                    Start Verification <ChevronRight size={20} />
                                </Button>
                            </div>
                        )}

                        {/* Sub-step 2: Liveliness Check */}
                        {verificationSubStep === 'liveliness' && (
                            <div className={styles.v3Liveliness}>
                                <div className={styles.v3SubHeader}>
                                    <button onClick={() => setVerificationSubStep('intro')} className={styles.v3BackBtn}>
                                        <ChevronLeft size={24} />
                                    </button>
                                    <span>FACE SCAN (1/3)</span>
                                </div>

                                <div className={styles.v3CameraContainer}>
                                    <div className={styles.v3VideoWrapper}>
                                        <video ref={videoRef} autoPlay playsInline muted className={styles.v3Video} />
                                        <div className={styles.v3FaceGuide}></div>
                                        {livelinessCaptured && (
                                            <div className={styles.v3CapturedOverlay}>
                                                <div className={styles.v3CapturedDot}></div>
                                                <span>CAPTURED</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className={styles.v3ScanningInfo}>
                                    <h3>{livelinessCaptured ? 'Scan Complete' : 'Position your face'}</h3>
                                    <div className={styles.v3Cues}>
                                        <div className={styles.v3Cue}>
                                            <Sun size={18} />
                                            <span>Good Light</span>
                                        </div>
                                        <div className={styles.v3Cue}>
                                            <Monitor size={18} />
                                            <span>Eye Level</span>
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.v3ProgressBarBox}>
                                    <div className={styles.v3BarOuter}>
                                        <div className={styles.v3BarInner} style={{ width: livelinessCaptured ? '100%' : '50%' }}></div>
                                    </div>
                                    <div className={styles.v3BarLabel}>
                                        <span>COMPLETE</span>
                                        <span>{livelinessCaptured ? '100' : '0'}%</span>
                                    </div>
                                </div>

                                {!isLivelinessRunning && !livelinessCaptured && (
                                    <Button className={styles.v3ActionBtn} onClick={startLivelinessCheck}>
                                        Start Scan
                                    </Button>
                                )}
                                {livelinessCaptured && (
                                    <Button className={styles.v3ActionBtn} onClick={() => setVerificationSubStep('document')}>
                                        Continue to ID Upload
                                    </Button>
                                )}
                            </div>
                        )}

                        {/* Sub-step 3: Document Upload */}
                        {verificationSubStep === 'document' && (
                            <div className={styles.v3Document}>
                                <div className={styles.v3SubHeader}>
                                    <button onClick={() => setVerificationSubStep('liveliness')} className={styles.v3BackBtn}>
                                        <ChevronLeft size={24} />
                                    </button>
                                    <span>ID UPLOAD (2/3)</span>
                                </div>

                                <div className={styles.v3DocContent}>
                                    <h2>Official Document</h2>
                                    <p>Upload a clear photo of your National ID, Passport or License.</p>

                                    <label className={styles.v3UploadBox}>
                                        <div className={styles.v3UploadInner}>
                                            <div className={styles.v3DocIcon}>
                                                <IdCard size={32} />
                                            </div>
                                            <span>{formData.idUploaded ? formData.idFileName : 'Front of Document'}</span>
                                        </div>
                                        <input type="file" className={styles.hiddenInput} onChange={handleIdUpload} accept="image/*,.pdf" />
                                    </label>

                                    <div className={styles.v3SecurityNote}>
                                        <Shield size={18} />
                                        <p>Your data is encrypted and used only for verification. We never share your government documents with other users or 3rd parties.</p>
                                    </div>

                                    <Button
                                        className={styles.v3PrimaryBtn}
                                        disabled={!formData.idUploaded || isIdVerifying}
                                        onClick={() => {
                                            setVerificationSubStep('matching');
                                            setTimeout(() => {
                                                setVerificationSubStep('success');
                                                setMatchScore(98.7);
                                            }, 4000);
                                        }}
                                    >
                                        Submit for AI Matching
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Sub-step 4: Matching */}
                        {verificationSubStep === 'matching' && (
                            <div className={styles.v3Matching}>
                                <div className={styles.v3MatchingCircle}>
                                    <div className={styles.v3MatchingPulse}></div>
                                    <ScanFace size={60} />
                                </div>
                                <h2>AI Matching...</h2>
                                <p>We are comparing your biometric signature with your document photo.</p>
                                <div className={styles.v3MatchProgress}>
                                    <div className={styles.v3MatchProgressBar}></div>
                                </div>
                            </div>
                        )}

                        {/* Sub-step 5: Success */}
                        {verificationSubStep === 'success' && (
                            <div className={styles.v3Success}>
                                <div className={styles.v3SuccessHeader}>
                                    <div className={styles.v3SuccessIcon}>
                                        <Check size={40} />
                                    </div>
                                    <div className={styles.v3FloatingDots}>
                                        <div className={styles.v3Dot1}></div>
                                        <div className={styles.v3Dot2}></div>
                                        <div className={styles.v3Dot3}></div>
                                    </div>
                                </div>

                                <h2>Identity Verified!</h2>
                                <p>Congratulations! You have been successfully verified with a <span className={styles.v3Highlight}>{matchScore}% match score</span>.</p>

                                <div className={styles.v3ProfilePreview}>
                                    <div className={styles.v3UserImg}>
                                        <User size={40} />
                                    </div>
                                    <div className={styles.v3UserInfo}>
                                        <h3>{formData.name || 'Your Name'}</h3>
                                        <div className={styles.v3VerifiedBadge}>
                                            <Shield size={12} />
                                            <span>VERIFIED MEMBER</span>
                                        </div>
                                    </div>
                                    <div className={styles.v3UserMeta}>
                                        <div className={styles.v3MetaItem}>
                                            <span className={styles.v3MetaLabel}>STATUS</span>
                                            <span className={styles.v3MetaValue} style={{ color: '#10B981' }}>Active</span>
                                        </div>
                                        <div className={styles.v3MetaItem}>
                                            <span className={styles.v3MetaLabel}>TRUST SCORE</span>
                                            <span className={styles.v3MetaValue}>Excellent</span>
                                        </div>
                                    </div>
                                </div>

                                <p className={styles.v3Footnote}>Your badge will now appear on your profile, increasing trust with potential matches.</p>

                                <Button className={styles.v3PrimaryBtn} onClick={() => { setStep(7); window.scrollTo(0, 0); }}>
                                    Continue to Profile Review
                                </Button>
                            </div>
                        )}
                    </div>
                )}

                {/* Step 7: Review Overhaul (v4 Glassmorphism) */}
                {step === 7 && (
                    <div className={styles.v4Review}>
                        <div className={styles.v4MainHeader}>
                            <h2>Review Profile</h2>
                            <p>One final look before you join the community.</p>
                        </div>

                        <div className={styles.v4GlassProgress}>
                            <div className={styles.v4ProgressCircle}>
                                <svg className={styles.v4ProgressBar}>
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="45"
                                        fill="none"
                                        stroke="#E2E8F0"
                                        strokeWidth="8"
                                    />
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="45"
                                        fill="none"
                                        stroke="#10B981"
                                        strokeWidth="8"
                                        strokeDasharray="283"
                                        strokeDashoffset={283 - (283 * 100) / 100}
                                        strokeLinecap="round"
                                        style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                                    />
                                </svg>
                                <div className={styles.v4ProgressValue}>100%</div>
                            </div>
                            <div className={styles.v4ProgressInfo}>
                                <h3>Almost there!</h3>
                                <p>Review your details and complete registration.</p>
                            </div>
                        </div>

                        <div className={styles.v4ReviewGrid}>
                            {/* Card 1: Personal Information */}
                            <div className={styles.v4GlassCard}>
                                <div className={styles.v4CardHeader}>
                                    <User size={24} />
                                    <h3>Personal Information</h3>
                                </div>
                                <div className={styles.v4DataList}>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Full Name</span> <span className={styles.v4Value}>{formData.name}</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Gender</span> <span className={styles.v4Value} style={{ textTransform: 'capitalize' }}>{formData.gender}</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Age</span> <span className={styles.v4Value}>{calculateAge()} years</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Marital Status</span> <span className={styles.v4Value}>{formData.maritalStatus}</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Height</span> <span className={styles.v4Value}>{formData.height} cm</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Location</span> <span className={styles.v4Value}>{formData.city}, {formData.state}, {formData.country}</span></div>
                                </div>
                            </div>

                            {/* Card 2: Lifestyle & Background */}
                            <div className={styles.v4GlassCard}>
                                <div className={styles.v4CardHeader}>
                                    <Wand2 size={24} />
                                    <h3>Lifestyle & Education</h3>
                                </div>
                                <div className={styles.v4DataList}>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Education</span> <span className={styles.v4Value}>{formData.education}</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Profession</span> <span className={styles.v4Value}>{formData.profession}</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Ethnicity</span> <span className={styles.v4Value}>{formData.ethnicity}</span></div>
                                    {formData.childrenCount && <div className={styles.v4DataItem}><span className={styles.v4Label}>Children</span> <span className={styles.v4Value}>{formData.childrenCount}</span></div>}
                                </div>
                                <div className={styles.v4Tags}>
                                    {formData.tags.map(tag => (
                                        <span key={tag} className={styles.v4Tag}>{tag}</span>
                                    ))}
                                </div>
                                {formData.bio && <div className={styles.v4BioBox}>"{formData.bio}"</div>}
                            </div>

                            {/* Card 3: Religious Details */}
                            <div className={styles.v4GlassCard}>
                                <div className={styles.v4CardHeader}>
                                    <Sparkles size={24} />
                                    <h3>Religious Path</h3>
                                </div>
                                <div className={styles.v4DataList}>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Sect</span> <span className={styles.v4Value}>{formData.sect}</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Practice Level</span> <span className={styles.v4Value} style={{ textTransform: 'capitalize' }}>{formData.practiceLevel.replace('_', ' ')}</span></div>
                                    {formData.gender === 'female' && (
                                        <div className={styles.v4DataItem}><span className={styles.v4Label}>Hijab</span> <span className={styles.v4Value}>{formData.hijab}</span></div>
                                    )}
                                </div>
                            </div>

                            {/* Card 4: Safety & Guardian */}
                            <div className={styles.v4GlassCard}>
                                <div className={styles.v4CardHeader}>
                                    <Shield size={24} />
                                    <h3>Guardian & Safety</h3>
                                </div>
                                <div className={styles.v4DataList}>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Guardian Name</span> <span className={styles.v4Value}>{formData.guardianName || 'N/A'}</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Relationship</span> <span className={styles.v4Value}>{formData.guardianRelationship === 'Other' ? formData.guardianOtherRelationship : formData.guardianRelationship}</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Contact Method</span> <span className={styles.v4Value} style={{ textTransform: 'capitalize' }}>{formData.guardianContactMethod}</span></div>
                                    <div className={styles.v4DataItem}><span className={styles.v4Label}>Request Handling</span> <span className={styles.v4Value}>{formData.delegateToGuardian ? 'Guardian Mediated' : 'Direct (Guardian Informed)'}</span></div>
                                </div>
                                <div className={styles.v4BadgeContainer} style={{ marginTop: '1.5rem' }}>
                                    <div className={styles.v4VerificationBadge}><CheckCircle size={16} /> Contact Verified</div>
                                    <div className={styles.v4VerificationBadge}><CheckCircle size={16} /> ID Verified</div>
                                </div>
                            </div>
                        </div>

                        <div className={styles.v4Actions}>
                            <Button variant="ghost" onClick={prevStep} className={styles.v4BackBtn}>
                                <ChevronLeft size={20} /> Back to Edit
                            </Button>
                            <Button
                                onClick={handleSubmit}
                                className={styles.v4SubmitBtn}
                            >
                                Complete My Profile
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            <OTPModal
                isOpen={showOTP}
                onClose={() => setShowOTP(false)}
                onVerify={handleOTPVerify}
                contactType={contactType}
                contactValue={contactValue}
            />
        </div>
    );
}
