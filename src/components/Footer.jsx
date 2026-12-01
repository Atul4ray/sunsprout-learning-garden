import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { SunFlowerLogo, TeddyBearDoodle, ToyTrainDoodle } from './Doodles';

export default function Footer({ onOpenContact }) {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-hills-wrap">
        <div className="container footer-inner">
          <TeddyBearDoodle className="footer-teddy" />
          <ToyTrainDoodle className="footer-train" />

          <div className="footer-grid">
            <div className="footer-brand-col">
              <div className="footer-brand">
                <SunFlowerLogo size={42} />
                <div>
                  <h3>SunSprout</h3>
                  <p>Bright Minds, Bright Futures</p>
                </div>
              </div>

              <div className="footer-socials">
                <a href="/about" aria-label="Facebook" className="social-circle" onClick={(e) => e.preventDefault()}>
                  f
                </a>
                <a href="/about" aria-label="Instagram" className="social-circle" onClick={(e) => e.preventDefault()}>
                  ig
                </a>
                <a href="/about" aria-label="YouTube" className="social-circle" onClick={(e) => e.preventDefault()}>
                  ▶
                </a>
                <a href="/about" aria-label="LinkedIn" className="social-circle" onClick={(e) => e.preventDefault()}>
                  in
                </a>
              </div>
            </div>

            <div className="footer-links-col">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <button type="button" className="footer-link-btn" onClick={() => document.getElementById('welcome')?.scrollIntoView({ behavior: 'smooth' })}>
                    About Us
                  </button>
                </li>
                <li>
                  <button type="button" className="footer-link-btn" onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}>
                    Programs
                  </button>
                </li>
                <li>
                  <button type="button" className="footer-link-btn" onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}>
                    Classes
                  </button>
                </li>
                <li>
                  <button type="button" className="footer-link-btn" onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}>
                    Gallery
                  </button>
                </li>
                <li>
                  <button type="button" className="footer-link-btn" onClick={() => document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' })}>
                    Blog
                  </button>
                </li>
                <li>
                  <button type="button" className="footer-link-btn" onClick={onOpenContact}>
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="footer-links-col">
              <h4>Our Programs</h4>
              <ul>
                <li>
                  <button type="button" className="footer-link-btn" onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}>
                    Play School
                  </button>
                </li>
                <li>
                  <button type="button" className="footer-link-btn" onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}>
                    Pre-K Program
                  </button>
                </li>
                <li>
                  <button type="button" className="footer-link-btn" onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}>
                    Early Scholars
                  </button>
                </li>
                <li>
                  <button type="button" className="footer-link-btn" onClick={() => document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' })}>
                    After School Care
                  </button>
                </li>
                <li>
                  <button type="button" className="footer-link-btn" onClick={() => document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' })}>
                    Summer Camp
                  </button>
                </li>
              </ul>
            </div>

            <div className="footer-contact-col">
              <h4>Contact Us</h4>
              <ul>
                <li>
                  <Phone size={15} />
                  <a href="tel:18001234567">1 800 123 4567</a>
                </li>
                <li>
                  <Mail size={15} />
                  <a href="mailto:hello@sunsprout.com">hello@sunsprout.com</a>
                </li>
                <li>
                  <MapPin size={15} />
                  <span>123 Happy Street, Kidstown, CA 90210</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="container footer-bottom-inner">
          <span>© 2026 SunSprout Learning Garden. All Rights Reserved.</span>
          <span>
            Designed with <span className="heart-dot">♥</span> for children
          </span>
        </div>
      </div>
    </footer>
  );
}

