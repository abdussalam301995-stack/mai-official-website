import { useEffect, useRef, useState } from 'react';
import { copy, languages } from './site-copy.js';

const app = 'https://t.me/mai_miningv1_bot';
const contract = 'EQD84IHkHMtMJiSmPdLV5RSAoyQfpZpEdCgBTeBr_4t3oATU';
const explorer = 'https://tonviewer.com/' + contract;
const news = 'https://t.me/MAI_News_Official';
const logo = '/mai-ecosystem-logo.webp';

function savedLanguage() {
  try {
    const code = localStorage.getItem('mai-language');
    return Object.hasOwn(copy, code) ? code : 'en';
  } catch {
    return 'en';
  }
}

function External({ href, children, className = 'text-link' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">
    {children} <span aria-hidden="true">↗</span>
  </a>;
}

export default function App() {
  const [language, setLanguage] = useState(savedLanguage);
  const [copyStatus, setCopyStatus] = useState('');
  const address = useRef(null);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language === 'mm' ? 'my' : language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('mai-language', language); } catch { /* Language still switches. */ }
  }, [language]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(contract);
      setCopyStatus('copied');
    } catch {
      const selection = window.getSelection();
      if (selection && address.current) {
        const range = document.createRange();
        range.selectNodeContents(address.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setCopyStatus('manual');
    }
  }

  return (
    <>
      <a href="#home" className="skip-link">{t.skip}</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#home" aria-label="MAI Ecosystem">
            <img src={logo} alt="" width="38" height="38" />
            <span>MAI <small>ECOSYSTEM</small></span>
          </a>
          <nav aria-label={t.navigation}>
            <a href="#mining">{t.mining}</a>
            <a href="#tokenomics">{t.token}</a>
            <a href="#community">{t.community}</a>
          </nav>
          <label className="locale">
            <span className="sr-only">{t.language}</span>
            <select value={language} onChange={event => setLanguage(event.target.value)}>
              {languages.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
            </select>
          </label>
        </div>
      </header>

      <main id="home" className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow"><span />{t.network}</p>
            <h1 id="hero-title" lang="en" dir="ltr">MINE. GROW.<br /><em>EVOLVE.</em></h1>
            <p className="hero-summary">{t.intro}</p>
            <div className="hero-actions">
              <External href={app} className="button button-gold">{t.open}</External>
              <a href="#tokenomics" className="button button-outline">{t.contract}</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-outer" />
            <div className="orbit orbit-inner" />
            <div className="orbit-marker" />
            <img src={logo} alt="" width="224" height="224" fetchPriority="high" />
          </div>
        </section>

        <section id="mining" className="feature-section" aria-labelledby="mining-title">
          <div id="about" className="section-heading">
            <h2 id="mining-title">{t.explore}</h2>
            <p>{t.exploreNote}</p>
          </div>
          <div className="feature-grid">
            {t.features.map(([symbol, title, body], index) => (
              <article className="feature" key={symbol} data-tone={index}>
                <span className="feature-icon" aria-hidden="true">{symbol}</span>
                <h3>{title}</h3><p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="tokenomics" className="token-panel" aria-labelledby="token-title">
          <div className="token-intro">
            <span className="network-tag">TON MAINNET</span>
            <h2 id="token-title">{t.tokenTitle}</h2>
            <p>{t.tokenNote}</p>
          </div>
          <div className="contract-box">
            <span className="contract-label" id="contract-address-label">{t.contract}</span>
            <code dir="ltr" ref={address} aria-labelledby="contract-address-label">{contract}</code>
            <div className="contract-actions">
              <button type="button" className="button button-dark" onClick={copyAddress}>{t.copy}</button>
              <External href={explorer}>{t.explorer}</External>
            </div>
            <p className="copy-status" role="status">
              {copyStatus === 'copied' ? t.copied : copyStatus === 'manual' ? t.manual : ''}
            </p>
          </div>
        </section>

        <section id="community" className="community" aria-labelledby="community-title">
          <div><h2 id="community-title">{t.communityTitle}</h2><p>{t.communityNote}</p></div>
          <External href={news} className="button button-outline">{t.news}</External>
        </section>
      </main>

      <footer className="shell site-footer">
        <a className="brand" href="#home"><img src={logo} alt="" width="32" height="32" /><span>MAI <small>ECOSYSTEM</small></span></a>
        <p>{t.footer}</p>
      </footer>
    </>
  );
}
