import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PillarsStrip from './components/PillarsStrip';
import FeatureShowcase from './components/FeatureShowcase';
import SecurityBenchmark3D from './components/SecurityBenchmark3D';
import DashboardPreview from './components/DashboardPreview';
import ToolkitSection from './components/ToolkitSection';
import HowItWorks from './components/HowItWorks';
import SecurityTrust from './components/SecurityTrust';
import DiscordFeedbackUi from './components/DiscordFeedbackUi';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';

export default function App() {
    return (
        <div className="min-h-screen bg-[#050508] text-[#E5E7EB]">
            <Navbar />
            <main>
                <Hero />
                <PillarsStrip />
                <FeatureShowcase />
                <SecurityBenchmark3D />
                <DashboardPreview />
                <ToolkitSection />
                <HowItWorks />
                <SecurityTrust />
                <DiscordFeedbackUi />
                <FinalCta />
            </main>
            <Footer />
        </div>
    );
}