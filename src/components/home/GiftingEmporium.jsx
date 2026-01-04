'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { productCategories, designedForAudiences } from '@/lib/mock-data';
import styles from './GiftingEmporium.module.scss';

export default function GiftingEmporium() {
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
                    <span className={styles.label}>Studio Collections</span>
                    <h2 className={styles.title}>Surface Design Portfolio</h2>
                    <p className={styles.subtitle}>
                        Production-ready designs for fashion, textile, and lifestyle industries
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {productCategories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                        >
                            <Link href={`/collections/${category.handle}`} className={styles.cardLink}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={category.image.url}
                                        alt={category.image.altText}
                                        fill
                                        className={styles.image}
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />
                                    <div className={styles.imageOverlay}></div>
                                </div>
                                <div className={styles.cardContent}>
                                    <span className={styles.cardSubtitle}>{category.subtitle}</span>
                                    <h3 className={styles.cardTitle}>{category.title}</h3>
                                    <p className={styles.cardDescription}>{category.description}</p>

                                    {/* Industry Features */}
                                    <ul className={styles.featuresList}>
                                        {category.industryFeatures.slice(0, 3).map((feature, i) => (
                                            <li key={i}>✔ {feature}</li>
                                        ))}
                                    </ul>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Designed For Section */}
                <motion.div
                    className={styles.designedFor}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <h4 className={styles.designedForTitle}>Designed For</h4>
                    <div className={styles.audienceList}>
                        {designedForAudiences.map((audience, index) => (
                            <span key={index} className={styles.audienceTag}>
                                {audience}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    className={styles.ctaSection}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <Link href="/contact" className={styles.ctaButton}>
                        Request Line Sheet
                    </Link>
                    <Link href="/licensing" className={styles.ctaLink}>
                        Explore Licensing Options →
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
