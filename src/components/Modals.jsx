import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export function ModalShell({ title, onClose, children }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <div className="modal-header">
          <h3>{title}</h3>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function EnrollModal({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    parentName: '',
    childName: '',
    program: 'Play School (Ages 2-3)',
    phone: '',
    email: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ModalShell title="Enroll at SunSprout" onClose={onClose}>
      {submitted ? (
        <div className="modal-success">
          <CheckCircle2 size={44} color="#22c55e" />
          <h4>Application Received!</h4>
          <p>
            Thank you, <strong>{form.parentName}</strong>! Our admissions team
            will reach out within 24 hours regarding{' '}
            <strong>{form.childName}</strong>.
          </p>
          <button type="button" className="btn-modal-primary" onClick={onClose}>
            Done
          </button>
        </div>
      ) : (
        <form className="modal-form" onSubmit={handleSubmit}>
          <label>
            Parent / Guardian Name
            <input
              type="text"
              required
              placeholder="e.g., Sarah Johnson"
              value={form.parentName}
              onChange={(e) => setForm({ ...form, parentName: e.target.value })}
            />
          </label>
          <label>
            Child&apos;s Name
            <input
              type="text"
              required
              placeholder="e.g., Leo Johnson"
              value={form.childName}
              onChange={(e) => setForm({ ...form, childName: e.target.value })}
            />
          </label>
          <label>
            Program
            <select
              value={form.program}
              onChange={(e) => setForm({ ...form, program: e.target.value })}
            >
              <option>Play School (Ages 2-3)</option>
              <option>Pre-K Program (Ages 3-5)</option>
              <option>Early Scholars (Ages 5+)</option>
            </select>
          </label>
          <div className="modal-form-row">
            <label>
              Phone
              <input
                type="tel"
                required
                placeholder="1 800 555 0199"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                required
                placeholder="parent@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
          </div>
          <button type="submit" className="btn-modal-primary">
            Submit Enrollment Inquiry
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function ContactModal({ onClose }) {
  const [sent, setSent] = useState(false);
  const [tourMode, setTourMode] = useState('In-Person Campus Visit');
  const [tourDate, setTourDate] = useState('');
  const [tourSlot, setTourSlot] = useState('9:30 AM (Morning Circle)');

  return (
    <ModalShell title="Contact & Campus Tour" onClose={onClose}>
      {sent ? (
        <div className="modal-success">
          <CheckCircle2 size={44} color="#22c55e" />
          <h4>Request Received!</h4>
          <p>
            {tourDate
              ? `Your ${tourMode} for ${tourDate} at ${tourSlot} is confirmed! `
              : ''}
            We&apos;ll get back to you shortly, or call us at 1 800 123 4567.
          </p>
          <button type="button" className="btn-modal-primary" onClick={onClose}>
            Close
          </button>
        </div>
      ) : (
        <form
          className="modal-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label>
            Tour Format
            <select
              value={tourMode}
              onChange={(e) => setTourMode(e.target.value)}
            >
              <option>In-Person Campus Visit</option>
              <option>Live Virtual Video Tour (Zoom)</option>
            </select>
          </label>
          <label>
            Your Name
            <input type="text" required placeholder="Your full name" />
          </label>
          <label>
            Email Address
            <input type="email" required placeholder="you@example.com" />
          </label>
          <div className="modal-form-row">
            <label>
              Tour Date (Optional)
              <input
                type="date"
                value={tourDate}
                onChange={(e) => setTourDate(e.target.value)}
              />
            </label>
            <label>
              Tour Time Slot
              <select
                value={tourSlot}
                onChange={(e) => setTourSlot(e.target.value)}
              >
                <option>9:30 AM (Morning Circle)</option>
                <option>11:00 AM (Garden &amp; Arts)</option>
                <option>3:30 PM (After-School Tour)</option>
              </select>
            </label>
          </div>
          <label>
            Message
            <textarea
              rows={3}
              required
              placeholder="Ask about campus tours, timings, or admissions..."
            />
          </label>
          <button type="submit" className="btn-modal-primary">
            Send &amp; Request Tour
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function BrochureModal({ onClose, onEnroll }) {
  return (
    <ModalShell title="2026–2027 Parent Handbook & Brochure" onClose={onClose}>
      <p className="modal-detail-desc">
        Everything families need to know about SunSprout Learning Garden:
      </p>
      <ul className="modal-highlights">
        <li>Programs: Play School (2–3), Pre-K (3–5), Early Scholars (5+)</li>
        <li>Hours: 7:30 AM – 6:00 PM (Half, Full &amp; Extended Care)</li>
        <li>100% Nut-Free Kitchen &amp; Keypad-Secured Campus</li>
        <li>Sibling Discount: 10% off second child&apos;s monthly tuition</li>
      </ul>
      <button
        type="button"
        className="btn-modal-primary"
        onClick={() => {
          onClose();
          onEnroll();
        }}
      >
        Start 2026–2027 Enrollment
      </button>
    </ModalShell>
  );
}

export function ProgramModal({ program, onClose, onEnroll }) {
  return (
    <ModalShell title={`${program.title} — ${program.subtitle}`} onClose={onClose}>
      <img src={program.image} alt={program.title} className="modal-detail-img" />
      <p className="modal-detail-desc">{program.description}</p>
      <ul className="modal-highlights">
        {program.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <button
        type="button"
        className="btn-modal-primary"
        onClick={() => {
          onClose();
          onEnroll();
        }}
      >
        Enroll in {program.title}
      </button>
    </ModalShell>
  );
}

export function NewsModal({ news, onClose }) {
  return (
    <ModalShell title={news.title} onClose={onClose}>
      <span className="news-date">{news.date}</span>
      <img src={news.image} alt={news.title} className="modal-detail-img" />
      <p className="modal-detail-desc">{news.fullContent}</p>
      <button type="button" className="btn-modal-primary" onClick={onClose}>
        Close
      </button>
    </ModalShell>
  );
}

export function GalleryModal({ item, onClose }) {
  return (
    <ModalShell title={item.caption} onClose={onClose}>
      <img src={item.image} alt={item.caption} className="modal-lightbox-img" />
    </ModalShell>
  );
}

export function BlogModal({ post, onClose, onBookTour }) {
  return (
    <ModalShell title={post.title} onClose={onClose}>
      <div className="blog-modal-meta">
        <span>{post.category}</span> • <span>{post.date}</span> •{' '}
        <span>{post.readTime}</span>
      </div>
      <img src={post.image} alt={post.title} className="modal-detail-img" />
      {post.content.map((para) => (
        <p key={para} className="modal-detail-desc">
          {para}
        </p>
      ))}
      <button
        type="button"
        className="btn-modal-primary"
        onClick={() => {
          onClose();
          onBookTour();
        }}
      >
        Book a Campus Tour
      </button>
    </ModalShell>
  );
}

