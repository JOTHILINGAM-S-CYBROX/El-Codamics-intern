import { Box } from "@mui/material";
import Navbar from "../components/Navbar/Navbar";
import AboutSection from "../components/About/AboutSection";
import HeroImage from "../components/About/HeroImage"; 
import FloatingStatsCard from "../components/FloatingStats/FloatingStatsCard";
import LogosSection from "../components/About/LogosSection";
import TestimonialsSection from "../components/About/Testimonials";
import HowItWorksSection from "../components/About/HowItWorks";
import FAQSection from "../components/FAQ/FAQSection";
import FooterSection from "../components/Footer/Footer";

export default function AboutMe() {
  return (
    <Box 
      sx={{ 
        width: "100%",           // Fill the screen width
        maxWidth: "1440px",      // Don't grow larger than the design
        minHeight: "4440px", 
        mx: "auto", 
        position: "relative",
        backgroundColor: "#FFFFFF",
        overflowX: "clip",       // Better than 'hidden' for preventing scrollbars
        display: "block"         // Ensures it behaves as a container
      }}
    >
      {/* 1. NAVBAR */}
      <Navbar />

      {/* 2. ABOUT SECTION */}
      <AboutSection />
      
      {/* 3. HERO IMAGE */}
      <HeroImage />

      {/* 4. FLOATING STATS CARD */}
      <FloatingStatsCard />

      {/* 5. LOGOS SECTION */}
      <LogosSection />

      {/* 6. REMAINING SECTIONS */}
      <TestimonialsSection />
      <HowItWorksSection />
      <FAQSection />
      <FooterSection />
    </Box>
  );
}