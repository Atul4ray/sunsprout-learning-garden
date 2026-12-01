import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../src/App';

describe('SunSprout Learning Garden Website', () => {
  it('renders header branding, phone number, and rainbow navigation', () => {
    render(<App />);
    expect(screen.getAllByText('SunSprout').length).toBeGreaterThan(0);
    expect(screen.getAllByText('1 800 123 4567').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: /Home/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: /Programs/i }).length).toBeGreaterThan(0);
  });

  it('renders hero section, 4 program cards, admissions banner, news, gallery, and footer', () => {
    render(<App />);
    expect(screen.getByText(/brighter tomorrow/i)).toBeInTheDocument();
    expect(screen.getByText('Why Choose Us')).toBeInTheDocument();
    expect(screen.getAllByText('Play School').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Pre-K Program').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Early Scholars').length).toBeGreaterThan(0);
    expect(screen.getByText(/Admissions open for/i)).toBeInTheDocument();
    expect(screen.getByText('Welcome to Our Learning Garden!')).toBeInTheDocument();
    expect(screen.getByText('Latest News & Events')).toBeInTheDocument();
    expect(screen.getByText(/Captured Moments/i)).toBeInTheDocument();
  });

  it('opens Enroll Now modal when clicking Enroll Now and closes on Escape', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Enroll Now' }));
    expect(screen.getByRole('dialog', { name: /Enroll at SunSprout/i })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: /Enroll at SunSprout/i })).not.toBeInTheDocument();
  });

  it('opens Contact & Campus Tour modal when clicking Contact Us Today!', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Contact Us Today!/i }));
    expect(screen.getByRole('dialog', { name: /Contact & Campus Tour/i })).toBeInTheDocument();
  });

  it('updates tuition estimate and toggles FAQ items', () => {
    render(<App />);
    expect(screen.getByText('$740 / mo')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Half Day/i }));
    expect(screen.getByText('$460 / mo')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Are snacks and meals nut-free\?/i }));
    expect(screen.getByText(/100% nut-free campus/i)).toBeInTheDocument();
  });

  it('renders curriculum pillars, teachers, weekly menu tabs, and calendar', () => {
    render(<App />);
    expect(screen.getByText('Our 4 Learning Pillars')).toBeInTheDocument();
    expect(screen.getByText('Meet Our Teachers')).toBeInTheDocument();
    expect(screen.getByText('2026 School Calendar')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Tue' }));
    expect(screen.getByText(/Yogurt Parfait & Blueberries/i)).toBeInTheDocument();
  });

  it('renders SEO parenting blog section and opens full blog article page', () => {
    render(<App />);
    expect(screen.getByText('SunSprout Parenting Blog')).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /Read Article/i })[0]);
    expect(window.location.pathname).toBe('/blog/choose-preschool-kidstown');
    expect(screen.getByRole('button', { name: /Back to Home/i })).toBeInTheDocument();
    expect(screen.getByText('Key Takeaways')).toBeInTheDocument();
    expect(screen.getByText('More Parenting Guides')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Back to Home/i }));
    expect(window.location.pathname).toBe('/');
    expect(screen.getByText('SunSprout Parenting Blog')).toBeInTheDocument();
  });

  it('renders mobile app bottom tab bar', () => {
    render(<App />);
    expect(
      screen.getByRole('navigation', { name: /Mobile app navigation/i })
    ).toBeInTheDocument();
  });
});

