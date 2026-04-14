import '@testing-library/jest-dom';

if (!customElements.get('ion-icon')) {
  class IonIconStub extends HTMLElement {}
  customElements.define('ion-icon', IonIconStub);
}

global.IntersectionObserver = class {
  constructor(cb) {
    this.cb = cb;
  }
  observe(el) {
    this.cb([{ isIntersecting: true, target: el }]);
  }
  unobserve() {}
  disconnect() {}
};
