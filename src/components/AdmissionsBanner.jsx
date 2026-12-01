import React from 'react';
import { Phone, FileDown } from 'lucide-react';
import { PaperPlaneDoodle } from './Doodles';

export default function AdmissionsBanner({ onOpenContact, onOpenBrochure }) {
  return (
    <section className="admissions-section">
      <div className="container">
        <div className="admissions-banner">
          <div className="admissions-left">
            <PaperPlaneDoodle className="admissions-plane" />
            <div className="admissions-copy">
              <h2>Give your child the best start in life.</h2>
              <p>
                Admissions open for{' '}
                <span className="admissions-year">2026-2027</span>
              </p>
            </div>
          </div>

          <div className="admissions-actions">
            <button
              type="button"
              className="btn-brochure"
              onClick={onOpenBrochure}
            >
              <FileDown size={16} />
              <span>Parent Brochure</span>
            </button>
            <button
              type="button"
              className="btn-contact-banner"
              onClick={onOpenContact}
            >
              <span>Contact Us Today!</span>
              <Phone size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
