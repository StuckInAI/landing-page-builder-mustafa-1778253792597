import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Features from '@/components/Features';
import ChatDemo from '@/components/ChatDemo';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import SocialProof from '@/components/SocialProof';
import Footer from '@/components/Footer';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <ChatDemo />
        <Testimonials />
        <Pricing />
        <SocialProof />
      </main>
      <Footer />
    </div>
  );
}
