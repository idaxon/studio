'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { mockInstagramImages } from '@/lib/mock-data';
import styles from './InstagramGrid.module.scss';

export default function InstagramGrid() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className={styles.label}>Follow the Journey</span>
                    <h2 className={styles.title}>@yashvimishrastudio</h2>
                </motion.div>

                <div className={styles.grid}>
                    {mockInstagramImages.map((image, index) => (
                        <motion.div
                            key={image.id}
                            className={styles.item}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true, margin: '-30px' }}
                            transition={{ duration: 0.4, delay: index * 0.08 }}
                        >
                            <Link
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.link}
                            >
                                <Image
                                    src={image.url}
                                    alt={image.altText}
                                    fill
                                    className={styles.image}
                                    sizes="(max-width: 768px) 50vw, 16.666vw"
                                />
                                <div className={styles.overlay}></div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
