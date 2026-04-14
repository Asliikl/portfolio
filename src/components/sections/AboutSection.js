import React from 'react';
import { Reveal } from '../ui/Reveal';

const facts = [
  {
    icon: 'location-outline',
    label: 'Konum',
    value: 'İstanbul, Türkiye',
  },
  {
    icon: 'language-outline',
    label: 'Diller',
    value: 'Türkçe · English (A2–B1)',
  },
  {
    icon: 'construct-outline',
    label: 'Odak',
    value: 'Web, API, CRM, entegrasyon, ödeme',
  },
];

const AboutSection = () => {
  const base = process.env.PUBLIC_URL || '';

  return (
    <section id="about" className="section section--about" aria-labelledby="about-heading">
      <div className="about">
        <div className="section__container">
          <Reveal>
            <div className="about__top">
              <header className="about__head">
                <p className="section__eyebrow">Hakkımda</p>
                <h2 id="about-heading" className="about__title">
                  Kısa özet
                </h2>
                <p className="about__kicker">
                  Stack’e kilitlenmeden backend, entegrasyon ve arayüzde aynı çizgide ilerliyorum.
                </p>
              </header>

              <ul className="about__facts" aria-label="Özet bilgiler">
                {facts.map((item) => (
                  <li key={item.label} className="about__fact">
                    <span className="about__fact-icon" aria-hidden="true">
                      <ion-icon name={item.icon} />
                    </span>
                    <span className="about__fact-label">{item.label}</span>
                    <span className="about__fact-value">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="about__columns">
              <p>
                Full-stack geliştirici olarak <strong>PHP ve Laravel</strong> ekosisteminde backend
                tarafında çalışıyorum; <strong>Python</strong> ile script ve servis tarafında,{' '}
                <strong>JavaScript</strong>, <strong>React</strong>, <strong>Vue</strong> ve{' '}
                <strong>Node.js</strong> / <strong>Express.js</strong> ile frontend ve servis katmanlarında da
                geliştirme deneyimim var. Tek stack’e kilitlenmeden, ihtiyaca göre doğru aracı seçmeye özen
                gösteriyorum.
              </p>
              <p>
                <strong>REST API</strong> tasarımı, üçüncü parti servis ve ödeme entegrasyonları ile veri odaklı
                uygulamalar üzerinde yoğunlaştım. Gerçek projelerde hem geliştirme hem test süreçlerinde yer
                aldım; production’a yakın ortamlarda sistem kurup sürdürme deneyimi edindim.
              </p>
              <p>
                Yeni teknolojilere açık, ekip içinde net iletişime önem veren biriyim. Karmaşık işleri
                parçalara bölerek ilerlerim; süreci dokümantasyon ve düzenli teslimatlarla yönetilebilir kılırım.
                Boş zamanlarımda sektörü takip eder, öğrendiklerimi projelerime yansıtırım.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="about__bottom">
              <a
href={`${base}/aslihan-ikiel-software.pdf`}
                  download="aslihan-ikiel-software.pdf"
                className="about__cv btn btn--primary"
              >
                <span>CV indir</span>
                <ion-icon name="arrow-down-outline" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
