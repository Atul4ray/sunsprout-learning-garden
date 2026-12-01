import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Star, ChevronDown, ChevronUp } from 'lucide-react';
import { TESTIMONIALS, PARENT_FAQS } from '../data/schoolData';

export default function TestimonialsAndFaq() {
  const [openFaq, setOpenFaq] = useState(0);
  const scrollRef = useRef(null);
  const [scrollState, setScrollState] = useState({
    hasOverflow: false,
    canScrollUp: false,
    canScrollDown: false,
  });

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const hasOverflow = el.scrollHeight > el.clientHeight + 2;
    setScrollState({
      hasOverflow,
      canScrollUp: el.scrollTop > 4,
      canScrollDown: el.scrollTop + el.clientHeight < el.scrollHeight - 4,
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByAmount = (delta) => {
    scrollRef.current?.scrollBy({ top: delta, behavior: 'smooth' });
  };

  return (
    <section className="trust-section" id="faq">
      <div className="container">
        <div className="trust-grid">
          {/* Left: Parent Testimonials */}
          <div className="testimonials-col">
            <div className="testimonials-header-row">
              <h2 className="trust-heading">Loved by Local Parents</h2>
              {scrollState.hasOverflow && (
                <div className="scroll-controls" aria-label="Scroll reviews">
                  <button
                    type="button"
                    className="scroll-arrow-btn"
                    onClick={() => scrollByAmount(-160)}
                    disabled={!scrollState.canScrollUp}
                    aria-label="Scroll reviews up"
                  >
                    <ChevronUp size={16} />
                  </button>
                  <button
                    type="button"
                    className="scroll-arrow-btn"
                    onClick={() => scrollByAmount(160)}
                    disabled={!scrollState.canScrollDown}
                    aria-label="Scroll reviews down"
                  >
                    <ChevronDown size={16} />
                  </button>
                </div>
              )}
            </div>

            <div className="testimonials-scroll-wrap">
              <div
                ref={scrollRef}
                onScroll={updateScrollState}
                className="testimonials-list testimonials-scroll"
                tabIndex={0}
                aria-label="Scrollable parent testimonials"
              >
                {TESTIMONIALS.map((t) => (
                  <article key={t.id} className="testimonial-card">
                    <div className="testimonial-stars" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="#facc15" color="#facc15" />
                      ))}
                    </div>
                    <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                    <div className="testimonial-author">
                      <strong>{t.parent}</strong>
                      <span>{t.program}</span>
                    </div>
                  </article>
                ))}
              </div>
              {scrollState.canScrollDown && (
                <div className="testimonials-fade-bottom" aria-hidden="true" />
              )}
            </div>
          </div>

          {/* Right: Parent FAQs */}
          <div className="faq-col">
            <h2 className="trust-heading">Parent Questions &amp; Safety</h2>
            <div className="faq-list">
              {PARENT_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-question"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={18} className="faq-chevron" />
                    </button>
                    {isOpen && <p className="faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

