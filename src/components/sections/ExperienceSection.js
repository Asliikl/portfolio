import React from 'react';
import { Reveal } from '../ui/Reveal';

const experience = [
  {
    title: 'Yazılım Geliştirme Uzmanı — Big Medya & Teknoloji',
    period: 'Ağustos 2025 — Devam ediyor · İstanbul',
    items: [
      {
        label: 'UEZ',
        subtitle: 'Etkinlik ve organizasyon platformu',
        text: 'Node.js ve Express altyapısıyla geliştirilen; içerik yönetimi (CMS), başvuru ve kayıt süreçleri ile entegre ödeme sistemi sunan kapsamlı etkinlik yönetim çözümü.',
      },
      {
        label: 'BMAG',
        subtitle: 'Dijital içerik ve medya platformu',
        text: 'Laravel, React, Vue ve Nuxt ile mikroservis mimaride geliştirilen; ödeme altyapısı, dizi/medya izleme, dijital dergi okuma ve haber yönetimi özelliklerini bir araya getiren kapsamlı dijital dönüşüm platformu.',
      },
      {
        label: 'Bigmedia / Bigdigital',
        subtitle: 'Kurumsal web geliştirme',
        text: 'Markaların dijital varlığını güçlendirmek için modern, hızlı ve kullanıcı odaklı kurumsal web siteleri geliştirme çözümleri.',
      },
      {
        label: 'Görsel Stok Paneli',
        subtitle: 'Dijital varlık ve içerik yönetimi',
        text: 'PHP ile geliştirilen çoklu dosya yükleme altyapısı ve Python destekli otomasyon araçları ile görsel içeriklerin hızlı ve verimli yönetimini sağlayan sistem.',
      },
    ],
  },
  {
    title: 'Yazılım Geliştirme & Test Uzmanı — Işıktek Bilgi Teknolojileri',
    period: 'Ocak 2024 — Haziran 2025 · İstanbul',
    items: [
      {
        label: 'Nuvo CRM',
        text: 'PHP ve Laravel ile geliştirilen; müşteri, satış ve operasyon süreçlerini kapsayan, teklif ve proje yönetimi ile iş akışlarını dijitalleştiren, API ve otomasyonlarla desteklenen kapsamlı CRM sistemi.',
      },
    ],
  },
  {
    title: 'Yazılım Stajyeri — TGS (Turkish Ground Services)',
    period: 'Ağustos 2022 — Eylül 2022 · İstanbul',
    text: 'Güvenli kimlik doğrulama, input sanitization, yetkilendirme; görev, otel ve personel modüllerinde backend ve sorgu optimizasyonu.',
  },
];

const experienceLeft = [experience[0]];
const experienceRight = experience.slice(1);

const education = [
  {
    title: 'Yönetim Bilişim Sistemleri — Anadolu Üniversitesi',
    period: 'Eskişehir, Türkiye',
  },
  {
    title: 'Bilgisayar Programcılığı — Çanakkale Onsekiz Mart Üniversitesi',
    period: 'Haziran 2021 — Haziran 2023 ',
  },
];

const ExperienceSection = () => (
  <>
    <section id="experience" className="section section--experience">
      <div className="section__container">
        <Reveal>
          <header className="section__head">
            <p className="section__eyebrow">Deneyim</p>
            <h2 className="section__title">İş geçmişi</h2>
          </header>
        </Reveal>

        <div className="exp-work exp-work--split">
          <div className="exp-work__col exp-work__col--left">
            <ol className="timeline">
              {experienceLeft.map((item, i) => (
                <Reveal key={item.title} delay={i * 60}>
                  <li className="timeline__item">
                    <div className="timeline__dot" aria-hidden />
                    <div className="timeline__card">
                      <h4 className="timeline__title">{item.title}</h4>
                      <p className="timeline__period">{item.period}</p>
                      {item.items ? (
                        <div className="timeline__details timeline__details--blocks">
                          {item.items.map((block, j) =>
                            typeof block === 'string' ? (
                              <p key={j} className="timeline__text">
                                {block}
                              </p>
                            ) : (
                              <div key={j} className="timeline__block">
                                <p className="timeline__label">{block.label}</p>
                                {block.subtitle ? (
                                  <p className="timeline__subtitle">{block.subtitle}</p>
                                ) : null}
                                <p className="timeline__text">{block.text}</p>
                                {j < item.items.length - 1 ? (
                                  <hr className="timeline__sep" aria-hidden="true" />
                                ) : null}
                              </div>
                            ),
                          )}
                        </div>
                      ) : (
                        <p className="timeline__text">{item.text}</p>
                      )}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="exp-work__col exp-work__col--right">
            <ol className="timeline timeline--stacked">
              {experienceRight.map((item, i) => (
                <Reveal key={item.title} delay={i * 60}>
                  <li className="timeline__item">
                    <div className="timeline__dot" aria-hidden />
                    <div className="timeline__card">
                      <h4 className="timeline__title">{item.title}</h4>
                      <p className="timeline__period">{item.period}</p>
                      {item.items ? (
                        <div className="timeline__details timeline__details--blocks">
                          {item.items.map((block, j) =>
                            typeof block === 'string' ? (
                              <p key={j} className="timeline__text">
                                {block}
                              </p>
                            ) : (
                              <div key={j} className="timeline__block">
                                <p className="timeline__label">{block.label}</p>
                                {block.subtitle ? (
                                  <p className="timeline__subtitle">{block.subtitle}</p>
                                ) : null}
                                <p className="timeline__text">{block.text}</p>
                                {j < item.items.length - 1 ? (
                                  <hr className="timeline__sep" aria-hidden="true" />
                                ) : null}
                              </div>
                            ),
                          )}
                        </div>
                      ) : (
                        <p className="timeline__text">{item.text}</p>
                      )}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section id="education" className="section section--education">
      <div className="section__container">
        <Reveal>
          <header className="section__head">
            <p className="section__eyebrow">Eğitim</p>
            <h2 className="section__title">Akademik geçmiş</h2>
          </header>
        </Reveal>
        <div className="exp-edu">
          <div className="edu-grid">
            {education.map((item, i) => (
              <Reveal key={item.title} delay={i * 55} className="edu-grid__reveal">
                <article className="edu-card">
                  <div className="edu-card__head">
                    <span className="edu-card__icon" aria-hidden="true">
                      <ion-icon name="school-outline" />
                    </span>
                    <h3 className="edu-card__title">{item.title}</h3>
                  </div>
                  <p className="edu-card__period">{item.period}</p>
                  <p className="edu-card__body">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  </>
);

export default ExperienceSection;
