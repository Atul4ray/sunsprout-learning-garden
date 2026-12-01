import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NEWS_EVENTS } from '../data/schoolData';
import { SmilingSunDoodle, FlowersDoodle } from './Doodles';

export default function WelcomeAndNews({ onSelectNews, onOpenAbout }) {
  return (
    <section className="welcome-news-section" id="welcome">
      <div className="container">
        <div className="welcome-news-grid">
          {/* Left Column: Welcome to Our Learning Garden */}
          <div className="welcome-col">
            <div className="section-title-row">
              <h2>Welcome to Our Learning Garden!</h2>
              <SmilingSunDoodle size={36} />
            </div>

            <div className="welcome-intro-row">
              <img
                src="/images/welcome-circle.jpg"
                alt="Teacher and children sitting together on a colorful mat"
                className="welcome-thumb"
                loading="lazy"
                decoding="async"
              />
              <p>
                At SunSprout, we believe every child is unique and capable of
                amazing things. Our caring teachers create a nurturing
                environment that inspires curiosity, creativity and a love for
                learning that lasts a lifetime.
              </p>
            </div>

            <p className="welcome-body-text">
              We offer a perfect blend of academics, play and values to help
              children grow into confident and responsible individuals.
            </p>

            <div className="welcome-cta-row">
              <button
                type="button"
                className="btn-welcome-about"
                onClick={onOpenAbout}
              >
                <span>Read More About Us</span>
                <ArrowRight size={16} />
              </button>
              <FlowersDoodle className="welcome-flowers" />
            </div>
          </div>

          {/* Right Column: Latest News & Events */}
          <div className="news-col" id="news">
            <h2 className="news-heading">Latest News &amp; Events</h2>

            <div className="news-list">
              {NEWS_EVENTS.map((item) => (
                <article key={item.id} className="news-card">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="news-thumb"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="news-content">
                    <span className="news-date">{item.date}</span>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <button
                      type="button"
                      className="btn-news-read"
                      onClick={() => onSelectNews(item)}
                    >
                      Read More <ArrowRight size={13} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="btn-view-all-news"
              onClick={() => onSelectNews(NEWS_EVENTS[0])}
            >
              View All News <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

