import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Clock,
  Calendar,
  User,
  ArrowRight,
  Share2,
  Check,
  Sparkles,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/schoolData';

export default function BlogPage({
  post,
  onSelectPost,
  onBackHome,
  onBookTour,
}) {
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentIndex = BLOG_POSTS.findIndex((item) => item.id === post.id);
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost =
    currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null;

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post.id]);

  const handleCopyLink = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="blog-page-main">
      <div
        className="blog-progress-bar"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <div className="container">
        <div className="blog-page-topbar">
          <div className="blog-topbar-left">
            <button
              type="button"
              className="btn-back-home"
              onClick={onBackHome}
            >
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </button>
            <span className="blog-breadcrumb">
              SunSprout Blog / {post.category}
            </span>
          </div>

          <button
            type="button"
            className="btn-share-article"
            onClick={handleCopyLink}
          >
            {copied ? <Check size={15} /> : <Share2 size={15} />}
            <span>{copied ? 'Link Copied!' : 'Share Article'}</span>
          </button>
        </div>

        <div className="blog-editorial-grid">
          {/* Left: Clean Editorial Article */}
          <article className="blog-article-full">
            <header className="blog-article-header">
              <span className="blog-article-category">{post.category}</span>
              <h1>{post.title}</h1>
              <div className="blog-article-meta">
                <span>
                  <User size={15} /> SunSprout Educators
                </span>
                <span>
                  <Calendar size={15} /> {post.date}
                </span>
                <span>
                  <Clock size={15} /> {post.readTime}
                </span>
              </div>
            </header>

            <div className="blog-article-hero-img">
              <img src={post.image} alt={post.title} />
            </div>

            <div className="blog-article-body">
              <p className="blog-article-lead">{post.excerpt}</p>

              {post.keyTakeaways && (
                <div className="blog-takeaways-box">
                  <h3>
                    <Sparkles size={16} color="#7c3aed" /> Key Takeaways
                  </h3>
                  <ul>
                    {post.keyTakeaways.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              {post.sections
                ? post.sections.map((sec) => (
                    <section key={sec.heading} className="blog-sub-section">
                      <h2>{sec.heading}</h2>
                      <p>{sec.body}</p>
                    </section>
                  ))
                : post.content.map((para) => <p key={para}>{para}</p>)}
            </div>

            <div className="blog-prev-next">
              {prevPost ? (
                <button
                  type="button"
                  className="btn-prev-next"
                  onClick={() => onSelectPost(prevPost)}
                >
                  <ArrowLeft size={15} />
                  <span>Previous: {prevPost.category}</span>
                </button>
              ) : (
                <span />
              )}
              {nextPost && (
                <button
                  type="button"
                  className="btn-prev-next"
                  onClick={() => onSelectPost(nextPost)}
                >
                  <span>Next: {nextPost.category}</span>
                  <ArrowRight size={15} />
                </button>
              )}
            </div>
          </article>

          {/* Right: Sticky Reader Sidebar */}
          <aside className="blog-sidebar" aria-label="Blog navigation and tour">
            <div className="blog-sidebar-card">
              <h3>More Parenting Guides</h3>
              <div className="blog-sidebar-list">
                {BLOG_POSTS.map((item) => {
                  const isCurrent = item.id === post.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`blog-sidebar-item ${
                        isCurrent ? 'is-current' : ''
                      }`}
                      onClick={() => onSelectPost(item)}
                    >
                      <img src={item.image} alt={item.title} />
                      <div>
                        <small>{item.category}</small>
                        <strong>{item.title}</strong>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="blog-sidebar-cta">
              <h3>Visit SunSprout in Person</h3>
              <p>
                Tour our classrooms, nut-free kitchen, and sunny garden with
                our lead educators.
              </p>
              <button
                type="button"
                className="btn-hero-cta blog-cta-btn"
                onClick={onBookTour}
              >
                <span>Book a Campus Tour</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
