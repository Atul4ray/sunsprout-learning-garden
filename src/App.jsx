import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProgramCards from './components/ProgramCards';
import AdmissionsBanner from './components/AdmissionsBanner';
import WelcomeAndNews from './components/WelcomeAndNews';
import CurriculumAndTeachers from './components/CurriculumAndTeachers';
import DailyScheduleAndFees from './components/DailyScheduleAndFees';
import SafetyMenuAndCalendar from './components/SafetyMenuAndCalendar';
import CapturedMoments from './components/CapturedMoments';
import BlogSection from './components/BlogSection';
import BlogPage from './components/BlogPage';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import Footer from './components/Footer';
import MobileTabBar from './components/MobileTabBar';
import { BLOG_POSTS } from './data/schoolData';
import {
  EnrollModal,
  ContactModal,
  ProgramModal,
  NewsModal,
  GalleryModal,
  BrochureModal,
} from './components/Modals';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showEnroll, setShowEnroll] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showBrochure, setShowBrochure] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [selectedNews, setSelectedNews] = useState(null);
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(() => {
    const match = window.location.pathname.match(/^\/blog\/(.+)$/);
    return match ? BLOG_POSTS.find((p) => p.id === match[1]) || null : null;
  });

  useEffect(() => {
    const onPopState = () => {
      const match = window.location.pathname.match(/^\/blog\/(.+)$/);
      setSelectedBlog(
        match ? BLOG_POSTS.find((p) => p.id === match[1]) || null : null
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openBlogPage = (post) => {
    setSelectedBlog(post);
    setActiveTab('blog');
    window.history.pushState(null, '', `/blog/${post.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeBlogPage = (tabId = 'home', sectionId = 'top') => {
    setSelectedBlog(null);
    setActiveTab(tabId);
    window.history.pushState(null, '', '/');
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  };

  const handleSelectTab = (tabId, sectionId = 'top') => {
    if (selectedBlog) {
      closeBlogPage(tabId, sectionId);
    } else {
      setActiveTab(tabId);
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenEnroll={() => setShowEnroll(true)}
      />

      {selectedBlog ? (
        <BlogPage
          post={selectedBlog}
          onSelectPost={openBlogPage}
          onBackHome={() => closeBlogPage('home')}
          onBookTour={() => setShowContact(true)}
        />
      ) : (
        <main>
          <HeroSection onOpenEnroll={() => setShowEnroll(true)} />
          <ProgramCards onSelectProgram={setSelectedProgram} />
          <AdmissionsBanner
            onOpenContact={() => setShowContact(true)}
            onOpenBrochure={() => setShowBrochure(true)}
          />
          <WelcomeAndNews
            onSelectNews={setSelectedNews}
            onOpenAbout={() =>
              document
                .getElementById('curriculum')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          />
          <CurriculumAndTeachers />
          <DailyScheduleAndFees onBookTour={() => setShowContact(true)} />
          <SafetyMenuAndCalendar onOpenContact={() => setShowContact(true)} />
          <CapturedMoments onSelectImage={setSelectedGallery} />
          <BlogSection onSelectPost={openBlogPage} />
          <TestimonialsAndFaq />
        </main>
      )}

      <Footer onOpenContact={() => setShowContact(true)} />
      <MobileTabBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenContact={() => setShowContact(true)}
      />

      {showEnroll && <EnrollModal onClose={() => setShowEnroll(false)} />}
      {showContact && <ContactModal onClose={() => setShowContact(false)} />}
      {showBrochure && (
        <BrochureModal
          onClose={() => setShowBrochure(false)}
          onEnroll={() => setShowEnroll(true)}
        />
      )}
      {selectedProgram && (
        <ProgramModal
          program={selectedProgram}
          onClose={() => setSelectedProgram(null)}
          onEnroll={() => setShowEnroll(true)}
        />
      )}
      {selectedNews && (
        <NewsModal news={selectedNews} onClose={() => setSelectedNews(null)} />
      )}
      {selectedGallery && (
        <GalleryModal
          item={selectedGallery}
          onClose={() => setSelectedGallery(null)}
        />
      )}
    </div>
  );
}

