import React from 'react';
import { Reveal } from '../ui/Reveal';

const links = [
  {
    title: 'E-posta',
    value: 'aslihanikiel@gmail.com',
    href: 'mailto:aslihanikiel@gmail.com',
    icon: 'mail-outline',
  },
  {
    title: 'LinkedIn',
    value: 'aslıhanikiel',
    href: 'https://www.linkedin.com/in/asl%C4%B1hanikiel/',
    icon: 'logo-linkedin',
    external: true,
  },
  {
    title: 'GitHub',
    value: 'Asliikl',
    href: 'https://github.com/Asliikl',
    icon: 'logo-github',
    external: true,
  },
  {
    title: 'Konum',
    value: 'İstanbul, Türkiye',
    href: null,
    icon: 'location-outline',
  },
];

const ContactSection = () => (
  <section id="contact" className="section section--contact">
    <div className="section__container">
      <Reveal>
        <header className="section__head">
          <p className="section__eyebrow">İletişim</p>
          <h2 className="section__title">Birlikte çalışmak isterseniz</h2>
          <p className="section__subtitle">
            Projeler, iş birlikleri veya sorular için aşağıdaki kanallardan ulaşabilirsiniz.
          </p>
        </header>
      </Reveal>

      <div className="contact-grid">
        {links.map((item, i) => (
          <Reveal key={item.title} delay={i * 55}>
            {item.href ? (
              <a
                href={item.href}
                className="contact-card"
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="contact-card__icon" aria-hidden>
                  <ion-icon name={item.icon} />
                </span>
                <span className="contact-card__title">{item.title}</span>
                <span className="contact-card__value">{item.value}</span>
              </a>
            ) : (
              <div className="contact-card contact-card--static">
                <span className="contact-card__icon" aria-hidden>
                  <ion-icon name={item.icon} />
                </span>
                <span className="contact-card__title">{item.title}</span>
                <span className="contact-card__value">{item.value}</span>
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ContactSection;
