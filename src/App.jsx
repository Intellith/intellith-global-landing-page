import React from "react";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import About from "./components/About";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import CTASection from "./components/CTASection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import './index.css';

function App() {
  return (
    <>
      <Navbar />
      <LandingPage />
      <About />
      <Services />
      <Testimonials />
      <CTASection />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
