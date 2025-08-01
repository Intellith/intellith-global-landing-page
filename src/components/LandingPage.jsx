import React from 'react';
import Navbar from "./Navbar";
import About from "./About";
import "./LandingPage.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Testimonials from "./Testimonials";
import Services from "./Services";
import Contact from "./Contact";
import Footer from "./Footer";
import { Element } from 'react-scroll';

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <Element name="home">
        <div className="hero-section text-center">
          <h1 className="display-4 fw-bold">Welcome to Intellith Global</h1>
          <p className="lead">
            Career-boosting resumes, smart LinkedIn help, job search support & tech teaching — all in one place.
          </p>
          <a href="#contact" className="btn btn-glow btn-lg mt-3">Get Started</a>
        </div>
      </Element>

      <Element name="about">
        <div className="section section-purple">
    <About />
  </div>
  </Element>

      <Element name="services">
        <div className="section section-teal">
    <Services />
  </div>
      </Element>


      <Element name="testimonials">
        <div className="section section-indigo">
    <Testimonials />
  </div>
        </Element>

      <Element name="contact">
         <div className="section section-dark">
    <Contact />
  </div>
        </Element>
      <Footer />
    </>
  );
};

export default LandingPage;
