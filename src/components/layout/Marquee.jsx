'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Marquee.module.scss';

const marqueeItems = [
    'Surface Design Studio',
    '✦',
    'Hand-Painted Textiles',
    '✦',
    'Born in India',
    '✦',
    'Crafted for the World',
    '✦',
    'Licensing Available',
    '✦',
];

export default function Marquee() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const allItems = [...marqueeItems, ...marqueeItems, ...marqueeItems];

    return (
        <div className={`${styles.banner} ${isScrolled ? styles.visible : ''}`}>
            <motion.div
                className={styles.track}
                animate={{ x: isScrolled ? [0, -1500] : 0 }}
                transition={{ x: { repeat: Infinity, duration: 25, ease: "linear" } }}
            >
                {allItems.map((item, i) => (
                    <span key={i} className={item === '✦' ? styles.dot : styles.text}>
                        {item}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
