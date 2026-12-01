import React, { useState } from 'react';
import { Clock, CalendarCheck } from 'lucide-react';
import { DAILY_ROUTINE, TUITION_PLANS } from '../data/schoolData';

export default function DailyScheduleAndFees({ onBookTour }) {
  const [selectedProgram, setSelectedProgram] = useState('pre-k');
  const [selectedSchedule, setSelectedSchedule] = useState('full');

  const plan = TUITION_PLANS[selectedProgram];
  const monthlyFee = plan[selectedSchedule];

  return (
    <section className="routine-tuition-section" id="schedule">
      <div className="container">
        <div className="routine-tuition-grid">
          {/* Left: Daily Routine */}
          <div className="routine-card">
            <div className="card-heading-row">
              <Clock size={22} color="#7c3aed" />
              <h2>A Typical Day at SunSprout</h2>
            </div>
            <p className="card-subcopy">
              A balanced rhythm of joyful play, discovery, nutrition, and rest.
            </p>

            <ul className="routine-list">
              {DAILY_ROUTINE.map((slot) => (
                <li key={slot.time} className="routine-item">
                  <span
                    className="routine-time"
                    style={{ backgroundColor: slot.color }}
                  >
                    {slot.time}
                  </span>
                  <span className="routine-title">{slot.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Interactive Tuition & Schedule Finder */}
          <div className="tuition-card">
            <div className="card-heading-row">
              <CalendarCheck size={22} color="#f97316" />
              <h2>Program &amp; Tuition Finder</h2>
            </div>
            <p className="card-subcopy">
              Select your child&apos;s age group and preferred hours.
            </p>

            <div className="tuition-controls">
              <div className="control-group">
                <span className="control-label">Age Group</span>
                <div className="pill-toggle-row">
                  {Object.entries(TUITION_PLANS).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      className={`toggle-pill ${
                        selectedProgram === key ? 'is-selected' : ''
                      }`}
                      onClick={() => setSelectedProgram(key)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-group">
                <span className="control-label">Daily Schedule</span>
                <div className="pill-toggle-row">
                  <button
                    type="button"
                    className={`toggle-pill ${
                      selectedSchedule === 'half' ? 'is-selected' : ''
                    }`}
                    onClick={() => setSelectedSchedule('half')}
                  >
                    Half Day (8:30–12:30)
                  </button>
                  <button
                    type="button"
                    className={`toggle-pill ${
                      selectedSchedule === 'full' ? 'is-selected' : ''
                    }`}
                    onClick={() => setSelectedSchedule('full')}
                  >
                    Full Day (8:30–3:30)
                  </button>
                  <button
                    type="button"
                    className={`toggle-pill ${
                      selectedSchedule === 'extended' ? 'is-selected' : ''
                    }`}
                    onClick={() => setSelectedSchedule('extended')}
                  >
                    Extended (8:30–5:30)
                  </button>
                </div>
              </div>
            </div>

            <div className="tuition-summary-box">
              <div>
                <span className="tuition-ratio">{plan.ratio}</span>
                <div className="tuition-price">{monthlyFee}</div>
                <span className="tuition-note">Includes healthy daily snacks</span>
              </div>
              <button
                type="button"
                className="btn-book-tour"
                onClick={onBookTour}
              >
                Book a Campus Tour
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

