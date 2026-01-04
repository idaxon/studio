import '../styles/globals.scss';

export const metadata = {
    title: 'Yashvi Mishra Design Studio | Textile Design Studio India | Surface Design & Licensing',
    description: 'Surface design & textile art studio specializing in hand-painted motifs. Production-ready designs for fashion brands, textile manufacturers, and lifestyle labels. Licensing, custom development, and private-label collaborations.',
    keywords: [
        'textile design studio India',
        'surface design for textiles',
        'printed scarf design studio',
        'textile print licensing',
        'fashion surface design studio',
        'custom textile artwork',
        'hand-painted textile design',
        'production-ready prints',
        'textile licensing India',
        'surface pattern design'
    ],
    openGraph: {
        title: 'Yashvi Mishra Design Studio | Surface Design & Textile Art',
        description: 'Hand-painted surface design studio. Original prints, seamless repeats, and production-ready designs for the global textile industry.',
        type: 'website',
        locale: 'en_US',
    },
    other: {
        'industry': 'Textile, Fashion, Lifestyle',
        'services': 'Licensing, Custom Development, Private-Label'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}
