import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROGRAM_CARDS } from '../data/schoolData';

function TiltProgramCard({ card, onSelectProgram }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <article
      className="program-card program-card-3d"
      style={{
        background: card.gradient,
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
          tilt.rx || tilt.ry ? '-6px' : '0px'
        })`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="program-card-header">
        {card.availability && (
          <span className="program-spots-badge">{card.availability}</span>
        )}
        <h3>{card.title}</h3>
        <span>{card.subtitle}</span>
      </div>

      <div className="program-card-image-wrap">
        <img
          src={card.image}
          alt={card.title}
          loading="lazy"
          decoding="async"
        />
      </div>

      <p className="program-card-desc">{card.description}</p>

      <button
        type="button"
        className="btn-program-more"
        onClick={() => onSelectProgram(card)}
      >
        <span>Learn More</span>
        <ArrowRight size={15} />
      </button>
    </article>
  );
}

export default function ProgramCards({ onSelectProgram }) {
  return (
    <section className="programs-section" id="programs">
      <div className="container">
        <div className="programs-grid">
          {PROGRAM_CARDS.map((card) => (
            <TiltProgramCard
              key={card.id}
              card={card}
              onSelectProgram={onSelectProgram}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
