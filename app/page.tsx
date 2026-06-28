// index.tsx
import StaggeredMenu from "@/components/ui/StaggeredMenu";
import Hero from "@/components/Hero";
// COMBINED/CLEANED IMPORTS: 
import Slider from "@/components/slider"; // SocialProof component
import Statement from "@/components/Statement";

import Wider from "@/components/wider"; // Assuming this is another slider/marquee
import Pricing from "@/components/Pricing";
import InfiniteMovingCardsDemo from "@/components/InfiniteMovingCardsDemo";

import FinalCTA from "@/components/FinalCTA";
import Contact from "@/components/Contact";
import ChatBot from "@/components/ChatBot";
import Footer from "@/components/Footer";
import { socialProofWords } from "@/lib/info";

const Index = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const menuItems = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
    { label: 'Services', ariaLabel: 'View our services', link: '/services' },
    { label: 'Pricing', ariaLabel: 'View pricing plans', link: '#pricing' },
    { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' }
  ];

  const socialItems = [
    { label: 'Instagram', link: 'https://www.instagram.com/_.ishoot._?igsh=YjIyYXQ1N2g0ZG56' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <StaggeredMenu
        position="right"
        items={menuItems}
        socialItems={socialItems}
        displaySocials={true}
        displayItemNumbering={true}
        menuButtonColor="#FFFFFF"
        openMenuButtonColor="#000000"
        changeMenuColorOnOpen={true}
        colors={['#FF0000', '#CC0000']}
        accentColor="#FF0000"
      />
      <Hero />
    
      {/* Slider (Social Proof Marquee) */}
      <Slider info={socialProofWords} /> 
      
      {/* NEW: Inserted Parallax Gallery to showcase work after the first marquee */}
     
      <Statement />

      
      {/* Wider (Second Marquee) - Stays after Featured */}
      <Wider />
      
      <Pricing />
      
      <section id="testimonials">
        <InfiniteMovingCardsDemo />
      </section>
     
      <FinalCTA />
      <section id="contact">
        <Contact />
      </section>
      <ChatBot />
      <Footer />
    </div>
  );
};

export default Index;
