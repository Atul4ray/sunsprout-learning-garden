import React from 'react';
import { Home, BookOpen, Calendar, FileText, Phone } from 'lucide-react';

const MOBILE_TABS = [
  { id: 'home', label: 'Home', icon: Home, sectionId: 'top' },
  { id: 'programs', label: 'Programs', icon: BookOpen, sectionId: 'programs' },
  { id: 'schedule', label: 'Tuition', icon: Calendar, sectionId: 'schedule' },
  { id: 'blog', label: 'Blog', icon: FileText, sectionId: 'blog' },
];

export default function MobileTabBar({ activeTab, onSelectTab, onOpenContact }) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile app navigation">
      {MOBILE_TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            className={`mobile-tab-btn ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelectTab(tab.id, tab.sectionId)}
          >
            <Icon size={19} />
            <span>{tab.label}</span>
          </button>
        );
      })}
      <button
        type="button"
        className="mobile-tab-btn mobile-tab-cta"
        onClick={onOpenContact}
      >
        <Phone size={19} />
        <span>Tour</span>
      </button>
    </nav>
  );
}

