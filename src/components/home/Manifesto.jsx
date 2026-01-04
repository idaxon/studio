'use client';

import { motion } from 'framer-motion';
import { studioContent } from '@/lib/mock-data';
import styles from './Manifesto.module.scss';

export default function Manifesto() {
    const { manifesto, industryStatement } = studioContent;

    return (
        <section className={styles.manifesto}>
            <div className={styles.container}>
                {/* Label */}
                <motion.span
                    className={styles.label}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    {manifesto.title}
                </motion.span>

                {/* Quote */}
                <motion.blockquote
                    className={styles.quote}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {manifesto.quote}
                </motion.blockquote>

                {/* Divider */}
                <motion.div
                    className={styles.divider}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                />

                {/* Body Text */}
                <motion.div
                    className={styles.body}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    {manifesto.body.split('\n\n').map((paragraph, index) => (
                        <p key={index}>
                            {index === 0 ? (
                                <>
                                    At <em>Yashvi Design Studio</em>, {paragraph.replace('At Yashvi Design Studio, ', '')}
                                </>
                            ) : (
                                paragraph
                            )}
                        </p>
                    ))}
                </motion.div>

                {/* Signature */}
                <motion.p
                    className={styles.signature}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                >
                    — Yashvi
                </motion.p>

                {/* Industry Statement */}
                <motion.div
                    className={styles.industryBlock}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    <h3 className={styles.industryTitle}>{industryStatement.title}</h3>
                    <p className={styles.industryBody}>{industryStatement.body}</p>

                    <ul className={styles.servicesList}>
                        {industryStatement.services.map((service, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                            >
                                {service}
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
}
