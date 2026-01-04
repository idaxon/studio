'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { mockJournalPosts } from '@/lib/mock-data';
import styles from './JournalPreview.module.scss';

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

export default function JournalPreview() {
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
                    <span className={styles.label}>Stories from the Studio</span>
                    <h2 className={styles.title}>The Journal</h2>
                </motion.div>

                <div className={styles.posts}>
                    {mockJournalPosts.map((post, index) => (
                        <motion.article
                            key={post.id}
                            className={styles.post}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                        >
                            <Link href={`/journal/${post.slug}`} className={styles.postLink}>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={post.image.url}
                                        alt={post.image.altText}
                                        fill
                                        className={styles.image}
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                </div>
                                <div className={styles.postContent}>
                                    <time className={styles.date}>{formatDate(post.date)}</time>
                                    <h3 className={styles.postTitle}>{post.title}</h3>
                                    <p className={styles.excerpt}>{post.excerpt}</p>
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
                    <Link href="/journal" className={styles.viewAllLink}>
                        Read Journal
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
