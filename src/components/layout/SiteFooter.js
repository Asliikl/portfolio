import React from 'react';

const SiteFooter = () => (
  <footer className="site-footer">
    <div className="site-footer__inner">
      <p className="site-footer__copy">© {new Date().getFullYear()} Aslıhan İkiel</p>
      <p className="site-footer__note">Yazılım geliştirme · İstanbul</p>
    </div>
  </footer>
);

export default SiteFooter;
