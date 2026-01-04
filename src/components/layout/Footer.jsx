'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Footer.module.scss';

const footerLinks = [
    { href: '/collections', label: 'Collections' },
    { href: '/licensing', label: 'Licensing' },
    { href: '/journal', label: 'Journal' },
    { href: '/contact', label: 'Contact' },
];

const industryServices = [
    'Surface Design Licensing',
    'Custom Development',
    'Private-Label Collaboration',
    'Production-Ready Files'
];

export default function Footer() {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            console.log('Industry newsletter signup:', email);
            setIsSubmitted(true);
            setEmail('');
            setTimeout(() => setIsSubmitted(false), 3000);
        }
    };

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Industry Contact CTA */}
                <div className={styles.industryCta}>
                    <h3 className={styles.ctaTitle}>Work With The Studio</h3>
                    <p className={styles.ctaText}>
                        Interested in licensing, custom development, or private-label collaborations?
                    </p>
                    <Link href="/contact" className={styles.ctaButton}>
                        Start a Conversation
                    </Link>
                </div>

                {/* Divider */}
                <div className={styles.divider}></div>

                {/* Newsletter Section */}
                <div className={styles.newsletter}>
                    <h4 className={styles.newsletterTitle}>Industry Updates</h4>
                    <p className={styles.newsletterText}>
                        New collections, seasonal releases, and studio announcements for textile professionals.
                    </p>
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Your business email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={styles.input}
                            required
                        />
                        <button type="submit" className={styles.submitButton}>
                            {isSubmitted ? 'Thank you' : 'Subscribe'}
                        </button>
                    </form>
                </div>

                {/* Divider */}
                <div className={styles.divider}></div>

                {/* Bottom Section */}
                <div className={styles.bottom}>
                    {/* Studio Info */}
                    <div className={styles.studioInfo}>
                        <p className={styles.studioName}>Yashvi Mishra Design Studio</p>
                        <p className={styles.tagline}>Surface Design & Textile Art</p>
                        <p className={styles.description}>
                            Born in India, crafted for global textile markets
                        </p>
                    </div>

                    {/* Services */}
                    <div className={styles.services}>
                        <h5 className={styles.servicesTitle}>Services</h5>
                        <ul className={styles.servicesList}>
                            {industryServices.map((service, index) => (
                                <li key={index}>{service}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Links */}
                    <nav className={styles.links}>
                        {footerLinks.map((link) => (
                            <Link key={link.href} href={link.href} className={styles.link}>
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Copyright */}
                <div className={styles.copyright}>
                    <p>© {new Date().getFullYear()} Yashvi Mishra Design Studio. All rights reserved.</p>
                    <p className={styles.industryNote}>
                        Textile Design Studio India • Surface Design Licensing • Fashion Print Development
                    </p>
                </div>
            </div>
        </footer>
    );
}
