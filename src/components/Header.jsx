import React from 'react';
import {
  Phone,
  Home,
  Users,
  BookOpen,
  GraduationCap,
  Image,
  FileText,
  Mail,
} from 'lucide-react';
import { SunFlowerLogo } from './Doodles';
import { NAV_ITEMS } from '../data/schoolData';

const ICON_MAP = {
  Home,
  Users,
  BookOpen,
  GraduationCap,
  Image,
  FileText,
  Mail,
};

export default function Header({ activeTab, onSelectTab, onOpenEnroll }) {
  const handleNavClick = (item) => {
    onSelectTab(item.id, item.sectionId);
  };

  return (
    <header className="site-header" id="top">
      <div className="container">
        <div className="header-top">
          <a
            href="/"
            className="brand-link"
            aria-label="SunSprout Home"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('home', 'top');
            }}
          >
            <SunFlowerLogo size={48} />
            <div className="brand-text">
              <span className="brand-name">SunSprout</span>
              <span className="brand-tagline">Bright Minds, Bright Futures</span>
            </div>
          </a>

          <div className="header-actions">
            <a href="tel:18001234567" className="call-badge">
              <span className="call-icon-wrap">
                <Phone size={18} />
              </span>
              <span className="call-text">
                <small>Call us today</small>
                <strong>1 800 123 4567</strong>
              </span>
            </a>

            <button
              type="button"
              className="btn-enroll-top"
              onClick={onOpenEnroll}
            >
              Enroll Now
            </button>
          </div>
        </div>

        <nav className="rainbow-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const IconComponent = ICON_MAP[item.icon];
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-pill ${isActive ? 'is-active' : ''}`}
                style={{ '--pill-color': item.color }}
                onClick={() => handleNavClick(item)}
              >
                {IconComponent && <IconComponent size={16} />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

