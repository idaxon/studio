'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './Hero.module.scss';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.imageWrapper}>
                <Image
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop"
                    alt="Hand-painted textile artistry"
                    fill
                    priority
                    className={styles.image}
                    sizes="100vw"
                />
                <div className={styles.overlay}></div>
            </div>

            <motion.div
                className={styles.content}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            >
                <svg
                    className={styles.script}
                    viewBox="0 0 500 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <text
                        x="50%"
                        y="50%"
                        dominantBaseline="middle"
                        textAnchor="middle"
                        className={styles.scriptText}
                    >
                        the beauty of imperfection
                    </text>
                </svg>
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
