
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import CoursesSection from "@/components/sections/CoursesSection";
import InstructorsSection from "@/components/sections/InstructorsSection";
import ContactSection from "@/components/sections/ContactSection";

const Index = () => {
  // Handle direct links with hash
  useEffect(() => {
    // Check if there's a hash in the URL
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        // Wait a bit for the page to fully load before scrolling
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <CoursesSection />
        <InstructorsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
