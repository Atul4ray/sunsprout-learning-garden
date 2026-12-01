import React, { useState, useEffect } from 'react';
import { ArrowRight, Leaf, UserCheck, HeartHandshake } from 'lucide-react';
import { HERO_SLIDES, HERO_FEATURES } from '../data/schoolData';
import { RainbowDoodle, SmilingSunDoodle, PaperPlaneDoodle } from './Doodles';

const FEATURE_ICONS = {
  Leaf,
  UserCheck,
  HeartHandshake,
};

export default function HeroSection({ onOpenEnroll }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-card">
          <RainbowDoodle className="doodle-rainbow" />
          <SmilingSunDoodle className="doodle-hero-sun" size={42} />
          <PaperPlaneDoodle className="doodle-hero-plane" />

          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-title">
                {slide.titlePrefix}
                <br />
                <span className="hero-hearts-row">
                  <span className="heart-dot" aria-hidden="true">♥</span>{' '}
                  {slide.titleMiddle}{' '}
                  <span className="heart-dot" aria-hidden="true">♥</span>
                </span>
                <br />
                <span className="hero-highlight">{slide.titleHighlight}</span>
              </h1>

              <p className="hero-subtitle">{slide.subtitle}</p>

              <button
                type="button"
                className="btn-hero-cta"
                onClick={onOpenEnroll}
              >
                <span>Join Us Today!</span>
                <ArrowRight size={18} />
              </button>

              <div className="hero-features">
                {HERO_FEATURES.map((feat) => {
                  const Icon = FEATURE_ICONS[feat.icon];
                  return (
                    <div key={feat.id} className="hero-feature-item">
                      <span
                        className="hero-feature-icon"
                        style={{ backgroundColor: feat.bg, color: feat.color }}
                      >
                        {Icon && <Icon size={18} />}
                      </span>
                      <span className="hero-feature-label">{feat.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="hero-media">
              <div className="hero-photo-frame">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="hero-photo"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="hero-dots" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                aria-label={`Slide ${idx + 1}`}
                className={`hero-dot ${idx === activeSlide ? 'active' : ''}`}
                onClick={() => setActiveSlide(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

