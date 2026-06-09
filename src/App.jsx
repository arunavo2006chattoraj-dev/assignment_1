import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './App.css';

// Import assets
import avatar1 from './assets/avatar_1.png';
import avatar2 from './assets/avatar_2.png';
import avatar3 from './assets/avatar_3.png';
import avatar4 from './assets/avatar_4.png';
import avatar5 from './assets/avatar_5.png';
import teamMeeting from './assets/team_meeting.png';
import officeCollaboration from './assets/office_collaboration.png';
import avatarSunglasses from './assets/avatar_sunglasses.png';
import avatarGlasses from './assets/avatar_glasses.png';
import avatarRedShirt from './assets/avatar_red_shirt.png';
import avatarApron from './assets/avatar_apron.png';

const AVATAR_DATA = [
  { id: 1, img: avatar1, size: '105px', x: '5%', y: '100px', anim: 'anim-float-slow', name: 'Liam O\'Connor', role: 'Lead Strategist' },
  { id: 2, img: avatar2, size: '85px', x: '18%', y: '10px', anim: 'anim-float-medium', name: 'Marcus Vance', role: 'UI Designer' },
  { id: 3, img: avatar3, size: '115px', x: '31%', y: '60px', anim: 'anim-float-fast', name: 'David Kojo', role: 'Researcher' },
  { id: 4, img: avatar4, size: '95px', x: '45%', y: '120px', anim: 'anim-float-slow', name: 'Ethan Hunt', role: 'Copywriter' },
  { id: 5, img: avatar5, size: '100px', x: '58%', y: '20px', anim: 'anim-float-medium', name: 'Sophia Chen', role: 'Product Manager' },
  { id: 6, img: avatar1, size: '80px', x: '70%', y: '70px', anim: 'anim-float-fast', name: 'Aaron Paul', role: 'Brand Designer' },
  { id: 7, img: avatar2, size: '105px', x: '82%', y: '0px', anim: 'anim-float-slow', name: 'Tyler Durden', role: 'Art Director' },
  { id: 8, img: avatar3, size: '90px', x: '93%', y: '90px', anim: 'anim-float-medium', name: 'Zack Morris', role: 'Motion Designer' },
];

const FAQ_DATA = [
  {
    question: "What services does Elementum offer?",
    answer: "We offer brand design, digital strategy, user experience research, copywriting, systems architecture, and brand activation. Our goal is to challenge the status quo and help progressive brands grow."
  },
  {
    question: "How does the team approach collaboration?",
    answer: "We act as an extension of your team. Through co-creative workshops, open Slack channels, and iterative feedback loops, we build solutions alongside you rather than in isolation."
  },
  {
    question: "What is the typical timeline for a project?",
    answer: "A standard engagement ranges between 4 to 8 weeks depending on scope and complexity. We define clear milestones at launch so everyone is aligned on delivery expectations."
  },
  {
    question: "How can I get in touch with the team?",
    answer: "You can email us directly at info@elementum.com or call our office at (123) 456789000. We generally respond to inquiries within 24 hours."
  }
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');
  const [activeFaq, setActiveFaq] = useState(null);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <div className="app-container">
      {/* 1. Header & Navigation */}
      <header className="site-header">
        <div className="header-inner">
          <a href="#" className="logo" aria-label="Elementum logo">
            Elementum
          </a>

          <nav className="desktop-nav" aria-label="Main Navigation">
            {['Home', 'Services', 'Contact', 'FAQs'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`nav-link ${activeNav === item ? 'active' : ''}`}
                onClick={() => setActiveNav(item)}
              >
                {item}
              </a>
            ))}
          </nav>

          <button
            className="menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav" aria-label="Mobile Navigation">
          {['Home', 'Services', 'Contact', 'FAQs'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`mobile-nav-link ${activeNav === item ? 'active' : ''}`}
              onClick={() => {
                setActiveNav(item);
                setMobileMenuOpen(false);
              }}
            >
              {item}
            </a>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main className="main-content">
        {/* 2. Hero Section */}
        <section id="home" className="hero-section">
          {/* Abstract background vector lines */}
          <div className="background-waves" aria-hidden="true">
            <svg viewBox="0 0 100 800" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M-50 100 C 50 150, -20 250, 20 350 C 60 450, -40 550, -50 650" stroke="#ff5e62" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </div>

          <div className="purple-semicircle" aria-hidden="true"></div>

          <div className="hero-content">
            <div className="hero-headline-container anim-fade-in-up">
              <h1 className="hero-headline">
                The <span className="underline-text yellow-underline">thinkers</span> and <br />
                doers <span className="highlight-pill pink-pill">are changing</span> <br />
                the <span className="highlight-pill mint-pill">Status Quo</span> with
              </h1>
            </div>

            {/* Description Paragraph Container */}
            <div className="hero-description-container anim-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="description-box">
                <p>
                  We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
                </p>
              </div>
            </div>

            {/* Organic Floating Avatar Layout */}
            <div className="avatars-container anim-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="avatars-inner-wave">
                {AVATAR_DATA.map((avatar) => (
                  <div
                    key={avatar.id}
                    className={`avatar-wrapper ${avatar.anim}`}
                    style={{
                      width: avatar.size,
                      height: avatar.size,
                      left: avatar.x,
                      top: avatar.y,
                    }}
                  >
                    <div className="avatar-circle">
                      <img src={avatar.img} alt={`${avatar.name} - ${avatar.role}`} />
                      <div className="avatar-tooltip">
                        <span className="tooltip-name">{avatar.name}</span>
                        <span className="tooltip-role">{avatar.role}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stacked Showcase Boxes in Purple Frames */}
        <div className="showcase-framed-group">
          
          {/* Top Framed Box: Tomorrow Section */}
          <div className="purple-frame-box tomorrow-framed-box">
            {/* Glow background behind text */}
            <div className="glow-bg-pink" aria-hidden="true"></div>
            
            <div className="showcase-grid">
              <div className="showcase-text-col">
                <h2 className="showcase-title">
                  <span className="underline-text yellow-underline">Tomorrow</span> should <br />
                  be better than <span className="highlight-pill mint-pill">today</span>
                </h2>
                
                <p className="showcase-description">
                  We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
                </p>

                <a href="#progress" className="read-more-link" aria-label="Read more about our approach">
                  <span>Read more</span>
                  <span className="arrow-line"></span>
                </a>
              </div>

              <div className="showcase-image-col">
                <div className="image-layers-wrapper">
                  {/* Back layers */}
                  <div className="tilted-red-card" aria-hidden="true"></div>
                  <div className="red-circle-outline" aria-hidden="true"></div>
                  
                  {/* Image circle */}
                  <div className="meeting-image-circle">
                    <img src={teamMeeting} alt="Elementum team meeting and collaboration" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Framed Box: Progress Section */}
          <div className="purple-frame-box progress-framed-box">
            {/* Background decorative wave SVG */}
            <div className="progress-bg-wave" aria-hidden="true">
              <svg viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,160 C320,300 640,100 960,220 C1120,280 1280,200 1440,160" stroke="#ff5e62" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" opacity="0.6" />
              </svg>
            </div>

            <div className="progress-grid">
              {/* Left Column: Collaboration Image framed by coral triangles */}
              <div className="progress-image-col">
                <div className="collaboration-frame">
                  <div className="coral-triangle triangle-top-left" aria-hidden="true"></div>
                  <div className="coral-triangle triangle-bottom-right" aria-hidden="true"></div>
                  <div className="collaboration-image-circle">
                    <img src={officeCollaboration} alt="Elementum team collaborating in office" />
                  </div>
                </div>
              </div>

              {/* Right Column: Title and Description */}
              <div className="progress-text-col">
                <h2 className="progress-title">
                  <span className="highlight-pill mint-pill">See</span> how we can <br />
                  help you <span className="underline-text yellow-underline">progress</span>
                </h2>

                <div className="progress-description-container">
                  <p className="progress-description">
                    We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design, digital, systems and social research.
                  </p>
                </div>

                <a href="#home" className="read-more-link" aria-label="Read more about how we help progress">
                  <span>Read more</span>
                  <span className="arrow-line"></span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* New Section 3: Offers with row highlights */}
        <section id="services" className="offers-section">
          <div className="offers-container">
            <div className="offers-header">
              <h2 className="offers-title">
                What do we offer{' '}
                <span className="badge-overlay-container">
                  <span className="badge-circle black-badge-overlay badge-js">J$</span>
                  <span className="badge-circle black-badge-overlay badge-fx">FX</span>
                </span>{' '}
                you!
              </h2>
            </div>

            <div className="services-list">
              {/* Row 1 with highlights */}
              <div className="service-row">
                <div className="service-meta-col">
                  <span className="meta-border-box">Office of multiple <br /> interest content</span>
                </div>
                <div className="service-title-col">
                  <span className="title-border-box">
                    <h3>Colaborative & partnership</h3>
                  </span>
                </div>
                <div className="service-arrow-col">
                  <span className="service-arrow">→</span>
                </div>
              </div>

              {/* Row 2 */}
              <div className="service-row">
                <div className="service-meta-col">
                  <span>The hanger US Air force <br /> digital experimental</span>
                </div>
                <div className="service-title-col">
                  <h3>We talk about our weight</h3>
                </div>
                <div className="service-arrow-col">
                  <span className="service-arrow">→</span>
                </div>
              </div>

              {/* Row 3 */}
              <div className="service-row">
                <div className="service-meta-col">
                  <span>Delta faucet content, <br /> social, digital</span>
                </div>
                <div className="service-title-col">
                  <h3>
                    Piloting digital{' '}
                    <span className="sticker-text-wrapper">
                      confidence
                      <span className="sticker-badge">
                        <span className="sticker-stripe"></span>
                        CONFIDENCE
                      </span>
                    </span>
                  </h3>
                </div>
                <div className="service-arrow-col">
                  <span className="service-arrow">→</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* New Section 4: Testimonials */}
        <section id="testimonials" className="testimonials-section">
          <div className="testimonials-container">
            <div className="testimonials-header">
              <h2 className="testimonials-title">
                <span className="highlight-pill mint-pill">What</span> our customer <br />
                says <span className="underline-text yellow-underline">About Us</span>
              </h2>
            </div>

            <div className="testimonials-layout">
              {/* Central Testimonial Card */}
              <div className="testimonial-card">
                <span className="quote-icon quote-start">“</span>
                <p className="testimonial-text">
                  Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.
                </p>
                <div className="quote-end-row">
                  <span className="quote-icon quote-end">”</span>
                  <div className="orange-device-badge">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="device-svg">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                      <line x1="12" y1="18" x2="12.01" y2="18" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Floating Customer Avatars (8 in total) */}
              <div className="floating-avatars-container">
                {/* Left side avatars */}
                <div className="floating-avatar fa-left-1" title="Customer 1">
                  <img src={avatar1} alt="Customer portrait 1" />
                </div>
                <div className="floating-avatar fa-left-2" title="Customer 2">
                  <img src={avatar2} alt="Customer portrait 2" />
                </div>
                <div className="floating-avatar fa-left-3" title="Customer 3">
                  <img src={avatarGlasses} alt="Customer portrait 3" />
                </div>
                <div className="floating-avatar fa-left-4" title="Customer 4">
                  <img src={avatar3} alt="Customer portrait 4" />
                </div>

                {/* Right side avatars */}
                <div className="floating-avatar fa-right-1" title="Customer 5">
                  <img src={avatar4} alt="Customer portrait 5" />
                </div>
                <div className="floating-avatar fa-right-2" title="Customer 6">
                  <img src={avatarApron} alt="Customer portrait 6" />
                </div>
                <div className="floating-avatar fa-right-3" title="Customer 7">
                  <img src={avatar5} alt="Customer portrait 7" />
                </div>
                <div className="floating-avatar fa-right-4" title="Customer 8">
                  <img src={avatarRedShirt} alt="Customer portrait 8" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section id="faqs" className="faqs-section">
          <div className="faqs-container">
            <div className="faqs-header">
              <h2 className="faqs-title">
                Frequently <br />
                Asked <span className="underline-text yellow-underline">Questions</span>
              </h2>
            </div>

            <div className="faqs-list">
              {FAQ_DATA.map((faq, index) => (
                <div 
                  key={index} 
                  className={`faq-item ${activeFaq === index ? 'open' : ''}`}
                >
                  <button 
                    className="faq-question-btn" 
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    aria-expanded={activeFaq === index}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span>{faq.question}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="faq-chevron">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </button>
                  
                  <div 
                    id={`faq-answer-${index}`}
                    className="faq-answer-wrapper"
                    style={{
                      maxHeight: activeFaq === index ? '200px' : '0px'
                    }}
                  >
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Redesigned Footer Section */}
      <footer id="contact" className="site-footer">
        {/* Newsletter Box */}
        <div className="newsletter-box">
          {/* Top Wavy Arrow Square Graphic */}
          <div className="newsletter-graphic" aria-hidden="true">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="newsletter-svg">
              {/* Blue Outline Square */}
              <rect x="30" y="30" width="40" height="40" stroke="#5a7b8f" strokeWidth="2.5" />
              {/* Red Wavy Arrows */}
              <path d="M50,15 Q35,15 30,30 Q28,38 34,48" stroke="#ff5e62" strokeWidth="2" strokeLinecap="round" />
              <path d="M50,15 Q65,15 70,30 Q72,38 66,48" stroke="#ff5e62" strokeWidth="2" strokeLinecap="round" />
              {/* Arrowheads */}
              <path d="M30,44 L34,48 L38,44" stroke="#ff5e62" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M62,44 L66,48 L70,44" stroke="#ff5e62" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <h2 className="newsletter-title">Subscribe to our newsletter</h2>
          <p className="newsletter-subtitle">To make your stay special and even more memorable</p>
          
          <button className="subscribe-btn">Subscribe Now</button>

          {/* Purple Semicircle Accent */}
          <div className="purple-semicircle-accent" aria-hidden="true"></div>
        </div>

        {/* Separator line */}
        <hr className="footer-separator" />

        {/* Footer Links & Info Grid */}
        <div className="footer-links-grid">
          {/* Col 1: Company */}
          <div className="footer-col">
            <h3>Company</h3>
            <ul className="footer-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#home">Studio</a></li>
              <li><a href="#offers">Service</a></li>
              <li><a href="#home">Blog</a></li>
            </ul>
          </div>

          {/* Col 2: Terms & Policies */}
          <div className="footer-col">
            <h3>Terms & Policies</h3>
            <ul className="footer-list">
              <li><a href="#home">Privacy Policy</a></li>
              <li><a href="#home">Terms & Conditions</a></li>
              <li><a href="#home">Explore</a></li>
              <li><a href="#home">Accessibility</a></li>
            </ul>
          </div>

          {/* Col 3: Follow Us */}
          <div className="footer-col">
            <h3>Follow Us</h3>
            <ul className="footer-list">
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://youtube.com" target="_blank" rel="noopener noreferrer">Youtube</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            </ul>
          </div>

          {/* Col 4: Terms & Policies (Contact Details) */}
          <div className="footer-col contact-col">
            <h3>Terms & Policies</h3>
            <p className="contact-address">1498w Fluton ste, STE 2D Chicgo, IL 63867.</p>
            <p className="contact-phone">(123) 456789000</p>
            <p className="contact-email"><a href="mailto:info@elementum.com">info@elementum.com</a></p>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="footer-copyright">
          <p>&copy;2023 Elementum. All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
