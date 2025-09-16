import React from 'react';
import './Hero.css';
import profile_img from '../../assets/profile_img.png';

const Hero = () => {

  // Scroll smoothly to the contact section
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="hero" className="hero">
      <img src={profile_img} alt="Joleen Vergotine" />

      <h1>
        <span>I'm Joleen Vergotine</span>
        <span className="hero-role"> Web Developer</span>
      </h1>

      <p>“I build sleek, responsive websites with clean code and creative flair — let’s bring your ideas to life.”</p>

      <div className="hero-action">
        {/* Scroll to contact section */}
        <button onClick={scrollToContact} className="hero-connect">
          Connect with me
        </button>

        {/* Resume button opens PDF in one new tab */}
        <a
          href="/resume.pdf"                   // Must be public/resume.pdf
          target="_blank"
          rel="noopener noreferrer"
          className="hero-resume"
        >
          My Resume
        </a>
      </div>
    </div>
  );
};

export default Hero;
