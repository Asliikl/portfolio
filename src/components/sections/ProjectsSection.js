import React from 'react';
import { Reveal } from '../ui/Reveal';

const projects = [
  {
    title: 'Dijital dönüşüm',
    desc: 'Kurumsal süreçlerin dijitalleştirilmesi; entegrasyonlar, otomasyon ve raporlama panelleri ile operasyonel verimlilik.',
    img: 'project-2.png',
  },
  {
    title: 'Etkinlik platformu',
    desc: 'Node.js + Express ile CMS, kayıt ve başvuru modülleri; Python ile yardımcı servis ve otomasyon.',
    img: 'project-1.jpg',
  },
  {
    title: 'Dijital yayın & e-ticaret',
    desc: 'Laravel, React, Vue ve Nuxt ile mikroservis mimarili platform.',
    img: 'project-2.png',
  },
  {
    title: 'Kurumsal web',
    desc: 'React / Vue ile frontend; backend ve içerik yönetimi.',
    img: 'project-3.jpg',
  },
  {
    title: 'Görsel stok paneli',
    desc: 'PHP tabanlı çoklu görsel ve video yükleme; Python ile işleme ve otomasyon betikleri.',
    img: 'project-4.png',
  },
];

const ProjectsSection = () => {
  const base = process.env.PUBLIC_URL || '';

  return (
    <section id="projects" className="section section--projects">
      <div className="section__container">
        <Reveal>
          <header className="section__head">
            <p className="section__eyebrow">Projeler</p>
            <h2 className="section__title">Öne çıkan çalışmalar</h2>
          </header>
        </Reveal>

        <div className="project-grid">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 70} className="project-card-wrap">
              <article className="project-card">
                <div className="project-card__media">
                  <img
                    src={`${base}/assets/images/${p.img}`}
                    alt={p.title}
                    loading="lazy"
                  />
                </div>
                <div className="project-card__body">
                  <h3 className="project-card__title">{p.title}</h3>
                  <p className="project-card__desc">{p.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
