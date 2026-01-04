import Navbar from '@/components/layout/Navbar';
import Marquee from '@/components/layout/Marquee';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import Manifesto from '@/components/home/Manifesto';
import GiftingEmporium from '@/components/home/GiftingEmporium';
import ProductRail from '@/components/home/ProductRail';
import Process from '@/components/home/Process';
import AllWrappedUp from '@/components/home/AllWrappedUp';
import VideoSection from '@/components/home/VideoSection';
import JournalPreview from '@/components/home/JournalPreview';
import InstagramGrid from '@/components/home/InstagramGrid';

export default function HomePage() {
    return (
        <>
            <Navbar />
            <Marquee />
            <main>
                <Hero />
                <Manifesto />
                <GiftingEmporium />
                <ProductRail />
                <Process />
                <AllWrappedUp />
                <VideoSection />
                <JournalPreview />
                <InstagramGrid />
            </main>
            <Footer />
        </>
    );
}
