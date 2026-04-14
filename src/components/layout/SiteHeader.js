import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const nav = [
  { id: 'hero', label: 'Ana' },
  { id: 'about', label: 'Hakkımda' },
  { id: 'skills', label: 'Yetenekler' },
  { id: 'projects', label: 'Projeler' },
  { id: 'experience', label: 'Deneyim' },
  { id: 'education', label: 'Eğitim' },
  { id: 'contact', label: 'İletişim' },
];

const SECTION_IDS = nav.map((item) => item.id);

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function readActivationLinePx() {
  const root = document.documentElement;
  const pad = Number.parseFloat(getComputedStyle(root).scrollPaddingTop);
  const headerVar = Number.parseFloat(getComputedStyle(root).getPropertyValue('--header-h'));
  const headerEl = document.querySelector('.site-header');
  const measured = headerEl?.getBoundingClientRect().height ?? 0;
  const fromPad = Number.isFinite(pad) ? pad : 0;
  const fromVar = Number.isFinite(headerVar) ? headerVar + 12 : 0;
  const fromMeasure = measured > 0 ? measured + 12 : 0;
  return Math.max(fromPad, fromVar, fromMeasure, 56);
}

function rectContainsY(rect, y) {
  return rect.top <= y && rect.bottom >= y;
}

function pickActiveSectionId() {
  const line = readActivationLinePx();
  const vh = window.innerHeight;
  const mid = vh * 0.34;
  const doc = document.documentElement;
  const atDocumentBottom = window.scrollY + vh >= doc.scrollHeight - 48;

  if (atDocumentBottom) {
    for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
      const id = SECTION_IDS[i];
      if (document.getElementById(id)) return id;
    }
  }

  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (rectContainsY(r, line)) return id;
  }

  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (rectContainsY(r, mid)) return id;
  }

  let active = SECTION_IDS[0];
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= line + 0.75) {
      active = id;
    }
  }
  return active;
}

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const scrollTick = useRef(false);

  const syncActive = useCallback(() => {
    const active = pickActiveSectionId();
    setActiveId((prev) => (prev === active ? prev : active));
  }, []);

  const scheduleSync = useCallback(() => {
    if (scrollTick.current) return;
    scrollTick.current = true;
    requestAnimationFrame(() => {
      scrollTick.current = false;
      syncActive();
    });
  }, [syncActive]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      scheduleSync();
    };
    const onResize = () => scheduleSync();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    if ('onscrollend' in window) {
      window.addEventListener('scrollend', syncActive, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if ('onscrollend' in window) {
        window.removeEventListener('scrollend', syncActive);
      }
    };
  }, [scheduleSync, syncActive]);

  useLayoutEffect(() => {
    syncActive();
    const id = requestAnimationFrame(syncActive);
    return () => cancelAnimationFrame(id);
  }, [syncActive]);

  const go = (id) => {
    setActiveId(id);
    scrollToId(id);
    setOpen(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(syncActive);
    });
  };

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="site-header__inner">
        <button type="button" className="site-header__brand" onClick={() => go('hero')}>
          Aslıhan İkiel
        </button>

        <button
          type="button"
          className={`site-header__toggle ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-label="Menü"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-header__nav ${open ? 'is-open' : ''}`} aria-label="Ana navigasyon">
          <ul className="site-header__list">
            {nav.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`site-header__link ${activeId === item.id ? 'is-active' : ''}`}
                  aria-current={activeId === item.id ? 'location' : undefined}
                  onClick={() => go(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;
