import React from 'react';
import { Reveal } from '../ui/Reveal';

const stack = [
  'Laravel',
  'Node.js · Express',
  'Python',
  'React · Vue · Nuxt',
  'PostgreSQL',
];

const highlights = [
  {
    icon: 'layers-outline',
    title: 'Uçtan uca',
    text: 'Backend, API ve modern arayüzlerle ürün odaklı geliştirme.',
  },
  {
    icon: 'git-network-outline',
    title: 'Entegrasyon',
    text: 'CRM, ödeme sağlayıcıları, webhook ve üçüncü parti API’lerle güvenilir bağlantılar.',
  },
  {
    icon: 'rocket-outline',
    title: 'Ölçeklenebilir',
    text: 'Mikroservis ve dağıtım süreçlerinde sürdürülebilir mimari.',
  },
];

const Hero = () => {
  const base = process.env.PUBLIC_URL || '';

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="hero">
      <div className="hero__mesh" aria-hidden="true" />
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__copy">
          <Reveal>
            <div className="hero__meta">
              <span className="hero__pill">Full-stack</span>
              <span className="hero__dot" aria-hidden />
              <span className="hero__location">İstanbul, Türkiye</span>
            </div>

            <h1 className="hero__title">
              Merhaba, ben <span className="hero__name">Aslıhan</span>.
              <span className="hero__title-line"> Yazılım ürünleri tasarlıyor ve geliştiriyorum.</span>
            </h1>

            <p className="hero__lead">
              Backend’den arayüze uzanan projelerde çalışıyorum; API tasarımı, üçüncü parti entegrasyonlar,
              ödeme akışları, veri katmanı ve canlı ortamlarda sürdürülebilir, okunabilir kod üretmeye özen
              gösteriyorum.
            </p>

            <div className="hero__competency" aria-label="Yetkinlikler özeti">
              <header className="hero__competency-head">
                <p className="section__eyebrow hero__competency-eyebrow">Yetkinlikler</p>
              </header>

              <div className="hero__competency-block">
                <h3 id="hero-tech-heading" className="hero__competency-subtitle">
                  Teknolojiler
                </h3>
                <ul className="hero__stack" aria-labelledby="hero-tech-heading">
                  {stack.map((t) => (
                    <li key={t} className="hero__stack-item">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hero__competency-block">
                <h3 id="hero-strengths-heading" className="hero__competency-subtitle">
                  Güçlü yönler
                </h3>
                <ul className="hero__highlights" aria-labelledby="hero-strengths-heading">
                  {highlights.map((h, i) => (
                    <Reveal key={h.title} as="li" className="hero__highlight" delay={90 + i * 100}>
                      <span className="hero__highlight-icon" aria-hidden>
                        <ion-icon name={h.icon} />
                      </span>
                      <div>
                        <strong className="hero__highlight-title">{h.title}</strong>
                        <span className="hero__highlight-text">{h.text}</span>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>

            <div className="hero__cta-bar">
              <div className="hero__cta-row">
                <a
                  href={`${base}/aslihan-ikiel-software.pdf`}
                  download="aslihan-ikiel-software.pdf"
                  className="btn btn--primary"
                >
                  CV indir
                </a>
                <button type="button" className="btn btn--ghost" onClick={() => scrollTo('projects')}>
                  Projeler
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => scrollTo('contact')}>
                  İletişim
                </button>
              </div>
              <div className="hero__social" aria-label="Sosyal profiller">
                <a
                  href="mailto:aslihanikiel@gmail.com"
                  className="hero__social-link"
                  aria-label="E-posta"
                >
                  <ion-icon name="mail-outline" />
                </a>
                <a
                  href="https://www.linkedin.com/in/asl%C4%B1hanikiel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__social-link"
                  aria-label="LinkedIn"
                >
                  <ion-icon name="logo-linkedin" />
                </a>
                <a
                  href="https://github.com/Asliikl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__social-link"
                  aria-label="GitHub"
                >
                  <ion-icon name="logo-github" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <aside className="hero__aside" aria-label="Önizleme">
          <Reveal className="hero__aside-reveal" delay={90}>
            <figure className="hero-profile">
              <span className="hero-profile__glow" aria-hidden="true" />
              <div className="hero-profile__shell">
                <div className="hero-profile__inner">
                  <img
                    src={`${base}/profile.jpeg`}
                    alt="Aslıhan İkiel"
                    width={220}
                    height={220}
                    className="hero-profile__img"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            </figure>
          </Reveal>

          <Reveal className="hero__aside-reveal" delay={150}>
            <div className="hero__editor">
              <div className="hero__editor-bar">
                <span className="hero__editor-dots" aria-hidden="true">
                  <span className="hero__editor-dot hero__editor-dot--r" />
                  <span className="hero__editor-dot hero__editor-dot--y" />
                  <span className="hero__editor-dot hero__editor-dot--g" />
                </span>
                <span className="hero__editor-label">snippet.py</span>
              </div>
              <pre className="hero__editor-body">
                <code>{`# Odak: net ve sürdürülebilir kod
stack = {
    "backend": ["Laravel", "Node", "Express.js", "Python"],
    "frontend": ["React", "Vue", "Nuxt", "JavaScript"],
    "data": ["PostgreSQL", "MySQL", "REST"],
    "integrations": ["CRM", "payments", "webhooks"],
}

def ship():
    return build_with_confidence(stack)`}</code>
              </pre>
            </div>
          </Reveal>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
