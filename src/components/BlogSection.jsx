import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/schoolData';

export default function BlogSection({ onSelectPost }) {
  return (
    <section className="blog-section" id="blog">
      <div className="container">
        <div className="section-center-header">
          <span className="section-eyebrow">Parenting &amp; Early Learning</span>
          <h2>SunSprout Parenting Blog</h2>
          <p>
            Practical guides on preschool readiness, child nutrition, and
            play-based learning.
          </p>
          <span className="blog-swipe-hint">Swipe to explore guides →</span>
        </div>

        <div className="blog-grid">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="blog-image-wrap">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                />
                <span className="blog-category-badge">{post.category}</span>
              </div>

              <div className="blog-card-body">
                <div className="blog-meta">
                  <span>{post.date}</span>
                  <span className="blog-read-time">
                    <Clock size={13} /> {post.readTime}
                  </span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <button
                  type="button"
                  className="btn-blog-read"
                  onClick={() => onSelectPost(post)}
                >
                  <span>Read Article</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

