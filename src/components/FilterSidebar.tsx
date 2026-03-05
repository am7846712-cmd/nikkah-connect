"use client";

import { useState } from 'react';
import styles from './FilterSidebar.module.css';
import Button from '@/components/ui/Button';
import Slider from '@/components/ui/Slider';
import { X } from 'lucide-react';

interface FilterSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onApply: (filters: any) => void;
}

export default function FilterSidebar({ isOpen, onClose, onApply }: FilterSidebarProps) {
    const [ageRange, setAgeRange] = useState(25);
    const [location, setLocation] = useState('');
    const [sect, setSect] = useState('');

    const handleApply = () => {
        onApply({ ageMax: ageRange, location, sect });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <>
            <div className={styles.overlay} onClick={onClose} />
            <div className={styles.sidebar}>
                <div className={styles.header}>
                    <h3>Filters</h3>
                    <button onClick={onClose} className={styles.closeBtn}><X size={24} /></button>
                </div>

                <div className={styles.content}>
                    <div className={styles.section}>
                        <Slider
                            label="Maximum Age"
                            min={18}
                            max={60}
                            value={ageRange}
                            onChange={setAgeRange}
                        />
                    </div>

                    <div className={styles.section}>
                        <label className={styles.label}>Location</label>
                        <select
                            className={styles.select}
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        >
                            <option value="">Anywhere</option>
                            <option value="UK">United Kingdom</option>
                            <option value="USA">USA</option>
                            <option value="Canada">Canada</option>
                        </select>
                    </div>

                    <div className={styles.section}>
                        <label className={styles.label}>Sect / Madhab</label>
                        <select
                            className={styles.select}
                            value={sect}
                            onChange={(e) => setSect(e.target.value)}
                        >
                            <option value="">All</option>
                            <option value="Sunni">Sunni</option>
                            <option value="Shia">Shia</option>
                        </select>
                    </div>
                </div>

                <div className={styles.footer}>
                    <Button variant="outline" onClick={() => { setAgeRange(25); setLocation(''); setSect(''); }}>Reset</Button>
                    <Button onClick={handleApply}>Show Results</Button>
                </div>
            </div>
        </>
    );
}
