import React, { useState } from 'react';
import { ShieldCheck, Utensils, CalendarDays, MapPin, Check } from 'lucide-react';
import {
  SAFETY_STANDARDS,
  WEEKLY_MENU,
  SCHOOL_CALENDAR,
} from '../data/schoolData';

export default function SafetyMenuAndCalendar({ onOpenContact }) {
  const days = Object.keys(WEEKLY_MENU);
  const [selectedDay, setSelectedDay] = useState('Mon');
  const menu = WEEKLY_MENU[selectedDay];

  return (
    <section className="safety-calendar-section" id="safety-menu">
      <div className="container">
        <div className="safety-calendar-grid">
          {/* Left: Safety Standards & Weekly Nut-Free Menu */}
          <div className="safety-menu-card">
            <div className="card-heading-row">
              <ShieldCheck size={22} color="#65a30d" />
              <h2>Safety &amp; Weekly Nut-Free Menu</h2>
            </div>

            <ul className="safety-badges-list">
              {SAFETY_STANDARDS.map((item) => (
                <li key={item}>
                  <Check size={15} color="#65a30d" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="menu-box">
              <div className="menu-header-row">
                <span className="menu-label">
                  <Utensils size={15} /> Sample Weekly Menu
                </span>
                <div className="menu-day-tabs" role="tablist" aria-label="Menu days">
                  {days.map((day) => (
                    <button
                      key={day}
                      type="button"
                      role="tab"
                      aria-selected={selectedDay === day}
                      className={`menu-day-tab ${
                        selectedDay === day ? 'is-active' : ''
                      }`}
                      onClick={() => setSelectedDay(day)}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="menu-meals">
                <div>
                  <small>Morning Snack</small>
                  <strong>{menu.morning}</strong>
                </div>
                <div>
                  <small>Healthy Lunch</small>
                  <strong>{menu.lunch}</strong>
                </div>
                <div>
                  <small>Afternoon Snack</small>
                  <strong>{menu.afternoon}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Upcoming School Calendar & Campus Directions */}
          <div className="calendar-directions-card">
            <div className="card-heading-row">
              <CalendarDays size={22} color="#3b82f6" />
              <h2>2026 School Calendar</h2>
            </div>

            <ul className="calendar-list">
              {SCHOOL_CALENDAR.map((ev) => (
                <li key={ev.title} className="calendar-item">
                  <span className="calendar-date">{ev.date}</span>
                  <div className="calendar-info">
                    <strong>{ev.title}</strong>
                    <span className="calendar-tag">{ev.tag}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="campus-directions-box">
              <div className="directions-text">
                <MapPin size={18} color="#f43f5e" />
                <div>
                  <strong>123 Happy Street, Kidstown, CA 90210</strong>
                  <span>Mon–Fri: 7:30 AM – 6:00 PM • Free Parent Parking</span>
                </div>
              </div>
              <button
                type="button"
                className="btn-directions-tour"
                onClick={onOpenContact}
              >
                Book In-Person / Virtual Tour
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

