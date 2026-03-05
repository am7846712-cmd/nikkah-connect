"use client";

import styles from './Slider.module.css';

interface SliderProps {
    label: string;
    min: number;
    max: number;
    value: number;
    onChange: (val: number) => void;
}

export default function Slider({ label, min, max, value, onChange }: SliderProps) {
    return (
        <div className={styles.container}>
            <div className={styles.labelRow}>
                <span className={styles.label}>{label}</span>
                <span className={styles.value}>{value}</span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className={styles.range}
            />
        </div>
    );
}
