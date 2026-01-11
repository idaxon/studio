'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './Hero.module.scss';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.imageWrapper}>
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className={styles.video}
                >
                    <source src="/videos/homepage.mp4" type="video/mp4" />
                </video>
                <div className={styles.overlay}></div>
            </div>

            <motion.div
                className={styles.content}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            >
                <h1 className={styles.title}>
                    the beauty of imperfection
                </h1>
            </motion.div>

            <motion.div
                className={styles.scrollIndicator}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ duration: 1, delay: 1.5 }}
            >
                <span className={styles.scrollText}>Scroll</span>
                <div className={styles.scrollLine}></div>
            </motion.div>
        </section>
    );
}
