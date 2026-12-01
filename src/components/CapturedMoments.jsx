import React from 'react';
import { GALLERY_MOMENTS } from '../data/schoolData';
import { ButterflyDoodle } from './Doodles';

export default function CapturedMoments({ onSelectImage }) {
  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <div className="gallery-card">
          <ButterflyDoodle className="gallery-butterfly-left" color="#EC4899" />
          <ButterflyDoodle className="gallery-butterfly-right" color="#38BDF8" />

          <h2 className="gallery-title">
            <span className="heart-dot">♥</span> Captured Moments{' '}
            <span className="heart-dot">♥</span>
          </h2>

          <div className="gallery-strip">
            {GALLERY_MOMENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="gallery-thumb-btn"
                onClick={() => onSelectImage(item)}
                aria-label={`View ${item.caption}`}
              >
                <img
                  src={item.image}
                  alt={item.caption}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

