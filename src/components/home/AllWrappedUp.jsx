'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { studioContent } from '@/lib/mock-data';
import styles from './AllWrappedUp.module.scss';

export default function AllWrappedUp() {
    const { workWithStudio } = studioContent;

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.label}>Collaboration</span>
                    <h2 className={styles.title}>{workWithStudio.title}</h2>
                    <p className={styles.subtitle}>{workWithStudio.subtitle}</p>
                </motion.div>

                <div className={styles.optionsGrid}>
                    {workWithStudio.options.map((option, index) => (
                        <motion.div
                            key={index}
                            className={styles.optionCard}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                        >
                            <span className={styles.optionNumber}>0{index + 1}</span>
                            <h3 className={styles.optionTitle}>{option.title}</h3>
                            <p className={styles.optionDescription}>{option.description}</p>
                            <Link href="/contact" className={styles.optionCta}>
                                {option.cta} →
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className={styles.contactBlock}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <p className={styles.contactText}>
                        Ready to discuss your project? We'd love to hear from you.
                    </p>
                    <Link href="/contact" className={styles.contactButton}>
                        Start a Conversation
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
