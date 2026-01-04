'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { mockProducts } from '@/lib/mock-data';
import styles from './ProductRail.module.scss';

export default function ProductRail() {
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
                    <span className={styles.label}>Design Portfolio</span>
                    <h2 className={styles.title}>Featured Artworks</h2>
                    <p className={styles.subtitle}>Production-ready surface designs for licensing</p>
                </motion.div>

                <div className={styles.rail}>
                    {mockProducts.map((product, index) => (
                        <motion.article
                            key={product.id}
                            className={styles.productCard}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Link href={`/designs/${product.handle}`} className={styles.productLink}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={product.image.url}
                                        alt={product.image.altText}
                                        fill
                                        className={styles.image}
                                        sizes="(max-width: 768px) 70vw, 25vw"
                                    />
                                </div>
                                <div className={styles.productInfo}>
                                    <span className={styles.productCategory}>{product.category}</span>
                                    <h3 className={styles.productTitle}>{product.title}</h3>
                                    <p className={styles.productDescription}>{product.description}</p>

                                    {/* Industry Specs */}
                                    <ul className={styles.specsList}>
                                        {product.specifications?.slice(0, 2).map((spec, i) => (
                                            <li key={i}>✔ {spec}</li>
                                        ))}
                                    </ul>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>

                <motion.div
                    className={styles.viewAll}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <Link href="/contact" className={styles.viewAllLink}>
                        Request Line Sheet
                    </Link>
                    <Link href="/collections" className={styles.browseLink}>
                        Browse Full Collection →
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
