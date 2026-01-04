'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { studioContent } from '@/lib/mock-data';
import styles from './Process.module.scss';

export default function Process() {
    const { process } = studioContent;
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Transform scroll progress to horizontal movement
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.666%"]);

    // Opacity transforms for each step
    const opacity1 = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
    const opacity2 = useTransform(scrollYProgress, [0.25, 0.4], [0, 1]);
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);

    // Scale transforms for each step
    const scale1 = useTransform(scrollYProgress, [0, 0.1], [0.8, 1]);
    const scale2 = useTransform(scrollYProgress, [0.25, 0.4], [0.8, 1]);
    const scale3 = useTransform(scrollYProgress, [0.55, 0.7], [0.8, 1]);

    const opacities = [opacity1, opacity2, opacity3];
    const scales = [scale1, scale2, scale3];

    return (
        <section ref={containerRef} className={styles.section}>
            <div className={styles.stickyContainer}>
                {/* Header */}
                <motion.div
                    className={styles.header}
                    style={{ opacity: opacity1 }}
                >
                    <span className={styles.label}>Our Approach</span>
                    <h2 className={styles.title}>The Studio Process</h2>
                </motion.div>

                {/* Progress indicator */}
                <div className={styles.progressBar}>
                    <motion.div
                        className={styles.progressFill}
                        style={{ scaleX: scrollYProgress }}
                    />
                </div>

                {/* Horizontal scrolling steps */}
                <div className={styles.stepsViewport}>
                    <motion.div className={styles.stepsTrack} style={{ x }}>
                        {process.map((step, index) => (
                            <motion.div
                                key={step.step}
                                className={styles.step}
                                style={{
                                    opacity: opacities[index],
                                    scale: scales[index]
                                }}
                            >
                                <div className={styles.stepInner}>
                                    <span className={styles.stepNumber}>{step.step}</span>
                                    <div className={styles.stepContent}>
                                        <h3 className={styles.stepTitle}>{step.title}</h3>
                                        <p className={styles.stepDescription}>{step.description}</p>
                                    </div>
                                </div>

                                {/* Connecting line */}
                                {index < process.length - 1 && (
                                    <motion.div
                                        className={styles.connector}
                                        style={{
                                            scaleX: opacities[index + 1],
                                            transformOrigin: 'left'
                                        }}
                                    />
                                )}
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Step indicators */}
                <div className={styles.indicators}>
                    {process.map((step, index) => (
                        <motion.div
                            key={step.step}
                            className={styles.indicator}
                            style={{
                                opacity: useTransform(
                                    scrollYProgress,
                                    [index * 0.3, index * 0.3 + 0.15],
                                    [0.3, 1]
                                )
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
