import React from 'react';
import { Reveal } from '../ui/Reveal';

const skillBars = [
  { name: 'PHP / Laravel', value: 90 },
  { name: 'Node.js / Express.js', value: 85 },
  { name: 'Python', value: 78 },
  { name: 'React', value: 82 },
  { name: 'Vue.js / Nuxt.js', value: 80 },
  { name: 'JavaScript', value: 85 },
  { name: 'PostgreSQL / MySQL', value: 85 },
  { name: 'REST API & entegrasyon', value: 80 },
  { name: 'AWS / Vercel / Plesk / DevOps', value: 70 },
  { name: 'Agile / Scrum / Jira / Trello', value: 75 },
];

const SkillsSection = () => (
  <section id="skills" className="section section--skills">
    <div className="section__container">
      <Reveal>
        <header className="section__head">
          <p className="section__eyebrow">Yetkinlikler</p>
          <h2 className="section__title">Teknolojiler ve güçlü yönler</h2>
          <p className="section__subtitle">
            Aşağıdaki oranlar, günlük projelerde kullanım ve hakimiyeti ifade eden öznel bir özetdir.
          </p>
        </header>
      </Reveal>

      <ul className="skills-bars">
        {skillBars.map((s, i) => (
          <Reveal key={s.name} delay={i * 40}>
            <li className="skills-bars__item">
              <div className="skills-bars__row">
                <span className="skills-bars__name">{s.name}</span>
                <span className="skills-bars__pct">{s.value}%</span>
              </div>
              <div className="skills-bars__track">
                <div
                  className="skills-bars__fill"
                  style={{ '--pct': `${s.value}%` }}
                />
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default SkillsSection;
