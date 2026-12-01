import React from 'react';
import { BookOpen, FlaskConical, Heart, Sprout, Award } from 'lucide-react';
import { CURRICULUM_PILLARS, TEACHERS } from '../data/schoolData';

const PILLAR_ICONS = {
  BookOpen,
  FlaskConical,
  Heart,
  Sprout,
};

export default function CurriculumAndTeachers() {
  return (
    <section className="curriculum-teachers-section" id="curriculum">
      <div className="container">
        {/* Balanced Learning Curriculum Pillars */}
        <div className="curriculum-block">
          <div className="section-center-header">
            <span className="section-eyebrow">SunSprout Balanced Learning</span>
            <h2>Our 4 Learning Pillars</h2>
            <p>
              Every day blends joyful play with purposeful early-childhood
              milestones.
            </p>
          </div>

          <div className="pillars-grid">
            {CURRICULUM_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <article key={pillar.id} className="pillar-card">
                  <span
                    className="pillar-icon-wrap"
                    style={{ backgroundColor: pillar.bg, color: pillar.color }}
                  >
                    {Icon && <Icon size={22} />}
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Meet Our Teachers */}
        <div className="teachers-block" id="teachers">
          <div className="section-center-header">
            <span className="section-eyebrow">Caring Educators</span>
            <h2>Meet Our Teachers</h2>
          </div>

          <div className="teachers-grid">
            {TEACHERS.map((teacher) => (
              <article key={teacher.id} className="teacher-card">
                <div
                  className="teacher-avatar"
                  style={{ backgroundColor: teacher.color }}
                  aria-hidden="true"
                >
                  {teacher.initials}
                </div>
                <h3>{teacher.name}</h3>
                <p className="teacher-role">{teacher.role}</p>
                <p className="teacher-exp">{teacher.experience}</p>
                <span className="teacher-cert-badge">
                  <Award size={13} />
                  {teacher.badge}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

