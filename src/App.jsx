import AboutSection from "./components/sections/AboutSection.jsx";
import ContactSection from "./components/sections/ContactSection.jsx";
import IntroSection from "./components/sections/IntroSection.jsx";
import EventsSection from "./components/sections/EventsSection.jsx";
import MomentsSection from "./components/sections/MomentsSection.jsx";
import CareerSection from "./components/sections/CareerSection.jsx";
import Hero from "./components/Hero.jsx";
import Loader from "./components/Loader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";

export default function App() {
    return (
        <>
            <Loader />
            <SiteHeader />
            <main id="home">
                <Hero />
                <IntroSection />
                <AboutSection />
                <MomentsSection />
                <EventsSection />
                <CareerSection />
                <ContactSection />
            </main>
            <SiteFooter />
        </>
    );
}
