import { useEffect, useRef, useState } from 'react';
import { copy, languages } from './site-copy.js';
import { details } from './sections.js';
import { journey } from './journey.js';

const app = 'https://t.me/mai_miningv1_bot';
const contract = 'EQD84IHkHMtMJiSmPdLV5RSAoyQfpZpEdCgBTeBr_4t3oATU';
const explorer = 'https://tonviewer.com/' + contract;
const market = 'https://app.ston.fi/swap?ft=TON&tt=' + encodeURIComponent(contract);
const channels = [
  { id: 'telegram', href: 'https://t.me/MAI_News_Official' },
  { id: 'youtube', href: 'https://www.youtube.com/@MAINetwork-offical' },
  { id: 'x', href: 'https://x.com/MAINetwork' },
];
const officialSite = 'mai-official-website.vercel.app';
const whitepaper = '/MAI_Network_Official_Whitepaper_English.pdf';
const logo = '/mai-ecosystem-logo.webp';
const shares = [70, 10, 10, 10];
const phaseIcons = ['telegram', 'mining', 'shield', 'layers', 'team'];
const themeLabels = {
  en: { light: 'Light mode', dark: 'Dark mode' },
  mm: { light: 'အလင်းရောင်ပုံစံ', dark: 'အမှောင်ပုံစံ' },
  ar: { light: 'الوضع الفاتح', dark: 'الوضع الداكن' },
  ru: { light: 'Светлая тема', dark: 'Тёмная тема' },
};
const paths = {
  sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2m-7 1a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  moon:'M20.8 15.1A9 9 0 0 1 8.9 3.2a9 9 0 1 0 11.9 11.9z',
  arrow:'M7 17 17 7M7 7h10v10',
  telegram:'m3 11 18-7-4 16-5-5-4 3 1-5 8-6-10 5z',
  wallet:'M3 7h17v13H3zM3 7l14-3v3m3 5h-6v4h6m-4-2h1',
  shield:'M12 3 4 6v5c0 5 3 8 8 10 5-2 8-5 8-10V6zM8 12l3 3 5-6',
  layers:'m12 4 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5',
  mining:'M4 20 16 8m-5-5c5-1 10 3 10 8l-3-2-3-2-4-4z',
  check:'M5 12l4 4L19 6',
  team:'M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-6 7v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-13a3 3 0 0 1 0 6m1 1a4 4 0 0 1 4 4v2',
  copy:'M8 8h12v12H8zM5 16H4V4h12v1',
  paper:'M5 3h9l5 5v13H5zM14 3v6h5m-11 4h8m-8 4h8',
  swap:'M4 8h16m-4-4 4 4-4 4m4 4H4m4-4-4 4 4 4',
};

function Icon({ name }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function ChannelIcon({ id }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    {id === 'telegram' && <path d="M21.8 4.3 18.5 20c-.25 1.1-.9 1.4-1.8.9l-5.1-3.8-2.5 2.4c-.27.27-.5.5-1 .5l.37-5.24 9.54-8.62c.42-.37-.09-.58-.65-.22L5.57 13.36.49 11.77c-1.1-.34-1.12-1.1.23-1.63L20.6 2.49c.92-.33 1.72.22 1.2 1.81Z" transform="translate(1 0) scale(.96)" />}
    {id === 'youtube' && <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a30 30 0 0 0 0 10 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a30 30 0 0 0 0-10ZM10 15.7V8.3l6.4 3.7L10 15.7Z" />}
    {id === 'x' && <path d="M17.5 2.5h3.2l-7 8L22 21.5h-6.5l-5.05-6.6-5.78 6.6H1.45l7.5-8.58L1.3 2.5h6.66l4.57 6.04L17.5 2.5Zm-1.14 17.1h1.78L6.99 4.32H5.08L16.36 19.6Z" />}
  </svg>;
}

function ContractAddress({ t, compact = false }) {
  const [copyStatus, setCopyStatus] = useState('');
  const address = useRef(null);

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

  const label = compact ? 'home-contract-label' : 'contract-address-label';
  return (
    <div className={compact ? 'contract-readout home-contract' : 'contract-readout'}>
      {compact ? <p className="home-contract-label" id={label}>{t.contract} <span>TON MAINNET</span></p> : <h3 id={label}>{t.contract}</h3>}
      <code dir="ltr" ref={address} aria-labelledby={label}>{contract}</code>
      <div className="contract-actions">
        <button type="button" className="button button-outline" onClick={copyAddress}><Icon name="copy" />{t.copy}</button>
        {!compact && <External href={explorer}>{t.explorer}</External>}
      </div>
      <p className="copy-status" role="status">{copyStatus === 'copied' ? t.copied : copyStatus === 'manual' ? t.manual : ''}</p>
    </div>
  );
}

function savedLanguage() {
  try {
    const code = localStorage.getItem('mai-language');
    return Object.hasOwn(copy, code) ? code : 'en';
  } catch {
    return 'en';
  }
}

function External({ href, children, className = 'text-link', icon = 'arrow' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">
    {children} <Icon name={icon} />
  </a>;
}

function SectionHeading({ id, title, description }) {
  return <div className="section-heading">
    <h2 id={id}>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function Cards({ items, steps = false }) {
  return <div className={steps ? 'card-grid steps' : 'card-grid'}>
    {items.map(([symbol, title, body], index) => (
      <article className="feature" key={symbol} data-tone={index}>
        <div className="card-top">
          <span className="feature-icon"><Icon name={symbol} /></span>
          {steps && <span className="step-number">{String(index + 1).padStart(2, '0')}</span>}
        </div>
        <h3>{title}</h3><p>{body}</p>
      </article>
    ))}
  </div>;
}

export default function App() {
  const [language, setLanguage] = useState(savedLanguage);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const [manualTheme, setManualTheme] = useState(false);
  const header = useRef(null);
  const t = copy[language], d = details[language], j = journey[language];
  const nav = [['home',d.home],['about',d.about],['mining',d.miningNav],['tokenomics','Tokenomics'],['roadmap',d.road],['whitepaper',d.paper]];

  useEffect(() => {
    document.documentElement.lang = language === 'mm' ? 'my' : language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('mai-language', language); } catch { /* Language still switches. */ }
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#080e1b' : '#eef3fa';
  }, [theme]);

  useEffect(() => {
    let saved;
    try { saved = localStorage.getItem('mai-website-theme'); } catch { /* Still follow the system. */ }
    if (manualTheme || saved === 'light' || saved === 'dark') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = () => setTheme(media.matches ? 'dark' : 'light');
    followSystem();
    media.addEventListener('change', followSystem);
    return () => media.removeEventListener('change', followSystem);
  }, [manualTheme]);

  useEffect(() => {
    if (!header.current || typeof ResizeObserver !== 'function') return;
    const update = () => {
      if (header.current) document.documentElement.style.setProperty('--header-offset', `${Math.ceil(header.current.getBoundingClientRect().height) + 14}px`);
    };
    const observer = new ResizeObserver(update);
    update();
    observer.observe(header.current);
    return () => observer.disconnect();
  }, []);

  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  function toggleTheme() {
    setManualTheme(true);
    setTheme(nextTheme);
    try { localStorage.setItem('mai-website-theme', nextTheme); } catch { /* Selection still works. */ }
  }

  return (
    <>
      <a href="#home" className="skip-link">{t.skip}</a>
      <header className="site-header" ref={header}>
        <div className="shell header-inner">
          <a className="brand" href="#home" aria-label="MAI Ecosystem">
            <img src={logo} alt="" width="40" height="40" />
            <span>MAI <small>ECOSYSTEM</small></span>
          </a>
          <nav aria-label={t.navigation}>
            {nav.map(([id,label]) => <a key={id} href={'#'+id}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={themeLabels[language][nextTheme]} title={themeLabels[language][nextTheme]}>
              <Icon name={nextTheme === 'light' ? 'sun' : 'moon'} />
            </button>
            <label className="locale">
              <span className="sr-only">{t.language}</span>
              <select value={language} onChange={event => setLanguage(event.target.value)}>
                {languages.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
              </select>
            </label>
            <a href="#buy" className="button button-nav">{d.buy}</a>
          </div>
        </div>
      </header>

      <main id="home" className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow"><span />{t.network}</p>
            <h1 id="hero-title" lang="en" dir="ltr">MINE. GROW.<br /><em>EVOLVE.</em></h1>
            <p className="hero-summary">{j.pitch}</p>
            <div className="hero-actions">
              <External href={app} className="button button-gold">{t.open}</External>
              <a href="#buy" className="button button-outline"><Icon name="swap" />{d.buy}</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-outer" /><div className="orbit orbit-inner" /><div className="orbit-trace" />
            <div className="orbit-marker" />
            <img src={logo} alt="" width="224" height="224" fetchPriority="high" />
          </div>
          <ContractAddress t={t} compact />
          <div className="hero-meta"><span><Icon name="telegram" />{d.platform}</span><span><Icon name="shield" />{d.chain}</span></div>
        </section>

        <section id="about" className="page-section" aria-labelledby="about-title">
          <SectionHeading id="about-title" title={d.aboutTitle} description={d.aboutBody} />
          <Cards items={d.pillars} />
          <aside className="story-note"><span className="feature-icon"><Icon name="layers" /></span><div><h3>{j.whyTitle}</h3><p>{j.why}</p></div></aside>
        </section>

        <section id="mining" className="page-section" aria-labelledby="mining-title">
          <SectionHeading id="mining-title" title={d.miningTitle} description={d.miningBody} />
          <Cards items={d.steps} steps />
          <p className="mining-note">{j.miningNote}</p>
          <div className="section-actions"><External href={app} className="button button-gold">{t.open}</External></div>
          <h3 className="subheading">{d.moreTitle}</h3>
          <Cards items={d.more} />
        </section>

        <section id="tokenomics" className="page-section" aria-labelledby="token-title">
          <SectionHeading id="token-title" title={d.tokenTitle} description={d.tokenBody} />
          <div className="token-grid">
            <div className="allocation-panel">
              <h3>{d.allocation}</h3>
              <p className="supply-note"><strong dir="ltr">10,000,000,000 MAI</strong> <span>{d.planned}</span></p>
              <div className="allocation-bar" aria-hidden="true">{shares.map((share,index)=><span key={index} style={{ flexGrow:share }} />)}</div>
              <ul>{d.allocations.map((label,index)=><li key={label}><span className={'allocation-dot allocation-'+index}/><span>{label}</span><strong dir="ltr">{shares[index]}% <small>· {shares[index]/10}B MAI</small></strong></li>)}</ul>
              <a className="text-link" href="#whitepaper">{d.paperSource}</a>
            </div>
            <div className="contract-box" id="buy">
              <span className="network-tag">TON MAINNET</span>
              <ContractAddress t={t} />
              <div className="buy-area">
                <External href={market} className="button button-gold">{d.buy} · STON.fi</External>
                <p>{d.marketNote}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="roadmap" className="page-section roadmap-section" aria-labelledby="roadmap-title">
          <SectionHeading id="roadmap-title" title={d.roadTitle} description={j.roadmapLead} />
          <ol className="roadmap journey">
            {j.milestone.map(([benefit, body, topics], index) => (
              <li key={phaseIcons[index]} data-phase={index}>
                <div className="phase-rail">
                  <span className="phase-icon"><Icon name={phaseIcons[index]} /></span>
                </div>
                <article className="phase-card">
                  <div className="phase-head">
                    <span className="phase-number">{String(index + 1).padStart(2, '0')} <span>{d.phases[index][0]}</span></span>
                    <span className="phase-status"><span aria-hidden="true" />{j.status[index]}</span>
                  </div>
                  <h3>{benefit}</h3>
                  <p>{body}</p>
                  <ul className="phase-topics">{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section id="whitepaper" className="resource-panel" aria-labelledby="paper-title">
          <span className="resource-icon"><Icon name="paper" /></span>
          <div><span className="network-tag">{d.paperEdition}</span><h2 id="paper-title">{d.paperTitle}</h2><p>{d.paperBody}</p></div>
          <External href={whitepaper} className="button button-outline">{d.paperRead}</External>
        </section>

        <section id="faq" className="page-section faq" aria-labelledby="faq-title">
          <SectionHeading id="faq-title" title={j.faqTitle} />
          <div className="faq-list">
            {j.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </section>

        <section className="start-panel" aria-labelledby="start-title">
          <div><h2 id="start-title">{j.startTitle}</h2><p>{j.startBody}</p></div>
          <External href={app} className="button button-gold">{t.open}</External>
        </section>

        <section id="community" className="community-panel" aria-labelledby="community-title">
          <SectionHeading id="community-title" title={t.channelsTitle} description={t.channelsNote} />
          <ul className="channels">
            {channels.map(({ id, href }) => (
              <li key={id}>
                <a className="channel-link" data-channel={id} href={href} target="_blank" rel="noopener noreferrer">
                  <span className="channel-icon"><ChannelIcon id={id} /></span>
                  <span>{t.channelLabels[id]}</span>
                  <Icon name="arrow" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <aside className="official-notice" aria-labelledby="official-notice-title">
          <span className="official-notice-icon"><Icon name="shield" /></span>
          <div>
            <h2 id="official-notice-title">{t.officialTitle}</h2>
            <p>{t.officialBefore} <strong dir="ltr">{officialSite}</strong> {t.officialAfter}</p>
            <p>{t.officialUpdates}</p>
          </div>
        </aside>
      </main>

      <footer className="shell site-footer">
        <a className="brand" href="#home"><img src={logo} alt="" width="32" height="32" /><span>MAI <small>ECOSYSTEM</small></span></a>
        <p>{t.footer}</p>
      </footer>
    </>
  );
}
