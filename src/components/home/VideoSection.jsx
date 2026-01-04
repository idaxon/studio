'use client';

import { useRef, useEffect } from 'react';
import styles from './VideoSection.module.scss';

export default function VideoSection() {
    const videoRef = useRef(null);

    useEffect(() => {
        // Ensure video plays (some browsers block autoplay)
        if (videoRef.current) {
            videoRef.current.play().catch(() => {
                // Autoplay was prevented, video will remain paused
            });
        }
    }, []);

    return (
        <section className={styles.section}>
            <div className={styles.videoWrapper}>
                {/* Using a placeholder video URL - replace with actual artistic footage */}
                <video
                    ref={videoRef}
                    className={styles.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1920&h=1080&fit=crop"
                >
                    {/* In production, add actual video source */}
                    {/* <source src="/videos/studio-process.mp4" type="video/mp4" /> */}
                    {/* Fallback to poster image if no video */}
                </video>
                <div className={styles.overlay}></div>
            </div>
        </section>
    );
}
