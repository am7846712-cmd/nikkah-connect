"use client";

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './PhoneInput.module.css';

interface Country {
    code: string;
    dialCode: string;
    flag: string;
    name: string;
}

const POPULAR_COUNTRIES: Country[] = [
    { code: 'US', dialCode: '+1', flag: '🇺🇸', name: 'United States' },
    { code: 'GB', dialCode: '+44', flag: '🇬🇧', name: 'United Kingdom' },
    { code: 'PK', dialCode: '+92', flag: '🇵🇰', name: 'Pakistan' },
    { code: 'CA', dialCode: '+1', flag: '🇨🇦', name: 'Canada' },
    { code: 'AE', dialCode: '+971', flag: '🇦🇪', name: 'UAE' },
];

const OTHER_COUNTRIES: Country[] = [
    { code: 'SA', dialCode: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
    { code: 'IN', dialCode: '+91', flag: '🇮🇳', name: 'India' },
    { code: 'BD', dialCode: '+880', flag: '🇧🇩', name: 'Bangladesh' },
    { code: 'AU', dialCode: '+61', flag: '🇦🇺', name: 'Australia' },
    { code: 'DE', dialCode: '+49', flag: '🇩🇪', name: 'Germany' },
    { code: 'FR', dialCode: '+33', flag: '🇫🇷', name: 'France' },
    { code: 'TR', dialCode: '+90', flag: '🇹🇷', name: 'Turkey' },
    { code: 'EG', dialCode: '+20', flag: '🇪🇬', name: 'Egypt' },
    { code: 'MY', dialCode: '+60', flag: '🇲🇾', name: 'Malaysia' },
    { code: 'SG', dialCode: '+65', flag: '🇸🇬', name: 'Singapore' },
];

const ALL_COUNTRIES = [...POPULAR_COUNTRIES, ...OTHER_COUNTRIES];

interface PhoneInputProps {
    value: string;
    onChange: (value: string) => void;
    selectedCountry?: string;
    onCountryChange?: (code: string, dialCode: string) => void;
}

export default function PhoneInput({ value, onChange, selectedCountry = 'US', onCountryChange }: PhoneInputProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);

    const currentCountry = ALL_COUNTRIES.find(c => c.code === selectedCountry) || POPULAR_COUNTRIES[0];

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsOpen(false);
                setSearch('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredCountries = search
        ? ALL_COUNTRIES.filter(c =>
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.dialCode.includes(search)
        )
        : [...POPULAR_COUNTRIES, ...OTHER_COUNTRIES];

    const handleCountrySelect = (country: Country) => {
        onCountryChange?.(country.code, country.dialCode);
        setIsOpen(false);
        setSearch('');
    };

    return (
        <div className={styles.container}>
            <label className={styles.label}>Phone Number</label>
            <div className={styles.inputWrapper}>
                <div className={styles.countrySelector} ref={dropdownRef}>
                    <button
                        type="button"
                        className={styles.countryButton}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <span className={styles.flag}>{currentCountry.flag}</span>
                        <span className={styles.dialCode}>{currentCountry.dialCode}</span>
                        <ChevronDown size={16} className={styles.chevron} />
                    </button>

                    {isOpen && (
                        <div className={styles.dropdown}>
                            <input
                                type="text"
                                placeholder="Search countries..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className={styles.searchInput}
                                autoFocus
                            />
                            <div className={styles.countryList}>
                                {!search && (
                                    <>
                                        <div className={styles.sectionLabel}>Popular</div>
                                        {POPULAR_COUNTRIES.map((country) => (
                                            <button
                                                key={country.code}
                                                type="button"
                                                className={`${styles.countryItem} ${country.code === selectedCountry ? styles.selected : ''}`}
                                                onClick={() => handleCountrySelect(country)}
                                            >
                                                <span className={styles.flag}>{country.flag}</span>
                                                <span className={styles.countryName}>{country.name}</span>
                                                <span className={styles.dialCode}>{country.dialCode}</span>
                                            </button>
                                        ))}
                                        <div className={styles.divider} />
                                        <div className={styles.sectionLabel}>Other Countries</div>
                                    </>
                                )}
                                {(search ? filteredCountries : OTHER_COUNTRIES).map((country) => (
                                    <button
                                        key={country.code}
                                        type="button"
                                        className={`${styles.countryItem} ${country.code === selectedCountry ? styles.selected : ''}`}
                                        onClick={() => handleCountrySelect(country)}
                                    >
                                        <span className={styles.flag}>{country.flag}</span>
                                        <span className={styles.countryName}>{country.name}</span>
                                        <span className={styles.dialCode}>{country.dialCode}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <input
                    type="tel"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="555 123 4567"
                    className={styles.phoneInput}
                />
            </div>
        </div>
    );
}
