import React from "react";

const Contact = () => (
  <section id="get-started" className="py-5 text-center">
    <div className="container">
      <h2>Ready to get started?</h2>
      <p>Join hundreds leveling up their careers with Intellith Global.</p>
      <a href="#contact" className="btn btn-primary btn-lg mt-2 mb-4 ">
        Contact Us Now
      </a>

      <div className="mt-4">
        <p>
          <a
            href="mailto:intellith.global@gmail.com"
            className="btn btn-dark btn-lg mx-2 mb-3 btn-glow"
          >
            📧 intellith.global@gmail.com
          </a>
        </p>

        <p>
          <a
            href="https://instagram.com/intellith_global?igsh=MTJsZzh1ejAybzB4dQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark btn-lg mx-2 btn-glow"
          >
            📸 @intellith_global
          </a>
        </p>
      </div>
    </div>
  </section>
);

export default Contact;
