import JSZip from 'jszip';
import { ZaviSite, ZaviSection, ZaviPage } from './zaviTypes';

function generateCSS(site: ZaviSite): string {
  const { colors, fonts } = site.theme;
  return `
@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(fonts.heading)}:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600;1,700&family=${encodeURIComponent(fonts.body)}:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; background: ${colors.background}; color: ${colors.text}; }
body { font-family: '${fonts.body}', sans-serif; background: ${colors.background}; -webkit-font-smoothing: antialiased; overflow-x: hidden; }

.nav { position: fixed; top: 0; width: 100%; z-index: 100; transition: background 0.3s; padding: 20px 32px; }
.nav.scrolled { background: rgba(245,240,230,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(28,26,22,0.10); }
.nav-inner { max-width: 1280px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; }
.nav-logo { font-family: '${fonts.body}', sans-serif; font-weight: 600; font-size: 13px; letter-spacing: 0.15em; color: ${colors.text}; text-decoration: none; }
.nav-links { display: flex; gap: 32px; list-style: none; }
.nav-links a { font-size: 13px; color: ${colors.textMuted}; text-decoration: none; transition: color 0.2s; }
.nav-links a:hover { color: ${colors.text}; }
.nav-cta { background: ${colors.accent}; color: white; border-radius: 999px; padding: 8px 20px; font-size: 13px; font-weight: 500; text-decoration: none; }

.hero { min-height: 100vh; padding: 128px 32px 80px; max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: 55% 45%; gap: 40px; align-items: start; }
.hero-stats { display: flex; gap: 48px; margin-bottom: 40px; }
.hero-stat-value { font-family: '${fonts.heading}', serif; font-weight: 700; font-size: 4rem; color: ${colors.text}; line-height: 1; }
.hero-stat-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.2em; color: ${colors.textMuted}; margin-top: 4px; }
.hero-heading { font-family: '${fonts.heading}', serif; font-weight: 700; font-size: clamp(3.5rem, 8vw, 7.5rem); color: ${colors.text}; line-height: 0.92; letter-spacing: -0.02em; }
.hero-heading-italic { font-family: '${fonts.heading}', serif; font-weight: 300; font-style: italic; font-size: clamp(3.5rem, 8vw, 7.5rem); color: ${colors.accent}; line-height: 0.92; letter-spacing: -0.02em; }
.hero-tags { font-size: 12px; color: ${colors.textMuted}; margin-top: 32px; }
.hero-desc { font-size: 14px; font-weight: 300; color: ${colors.textMuted}; max-width: 384px; margin-top: 16px; line-height: 1.6; }
.hero-image-wrap { position: relative; display: flex; justify-content: flex-end; }
.hero-image-circle { width: 320px; height: 320px; border-radius: 50%; border: 2px solid rgba(28,26,22,0.15); background: rgba(28,26,22,0.04); display: flex; align-items: center; justify-content: center; overflow: hidden; }
.hero-image-circle img { width: 100%; height: 100%; object-fit: cover; }
.hero-image-placeholder { font-family: '${fonts.heading}', serif; font-style: italic; color: ${colors.textMuted}; }

.ticker-strip { background: ${colors.dark}; overflow: hidden; padding: 16px 0; }
.ticker-track { display: flex; width: max-content; animation: ticker 32s linear infinite; }
.ticker-track:hover { animation-play-state: paused; }
.ticker-item { font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(245,240,230,0.70); white-space: nowrap; padding: 0 24px; }
.ticker-sep { color: ${colors.accent}; padding: 0 8px; }

section.light { background: ${colors.background}; }
section.dark { background: ${colors.dark}; }
.section-inner { max-width: 1280px; margin: 0 auto; padding: 112px 32px; }
.section-label { display: flex; align-items: center; gap: 12px; margin-bottom: 40px; }
.section-label-num { font-family: monospace; font-size: 12px; color: ${colors.accent}; }
.section-label-text { font-size: 12px; text-transform: uppercase; letter-spacing: 0.25em; color: ${colors.textMuted}; }
.section-label-line { flex: 1; height: 1px; background: rgba(28,26,22,0.10); }
.section-heading { font-family: '${fonts.heading}', serif; font-weight: 600; font-size: clamp(2.5rem,5vw,4rem); color: ${colors.text}; }
.section-heading-dark { color: #f5f0e6; }

.about-grid { display: grid; grid-template-columns: 45% 55%; gap: 64px; margin-top: 48px; }
.about-image { aspect-ratio: 1; max-width: 320px; border-radius: 2px; border: 1px solid rgba(28,26,22,0.10); overflow: hidden; background: rgba(28,26,22,0.04); display: flex; align-items: center; justify-content: center; }
.about-image img { width: 100%; height: 100%; object-fit: cover; }
.about-quote { border-left: 2px solid ${colors.accent}; padding-left: 20px; margin-top: 32px; }
.about-quote p { font-family: '${fonts.heading}', serif; font-style: italic; font-size: 18px; color: rgba(28,26,22,0.80); line-height: 1.7; }
.timeline-item { padding-bottom: 32px; margin-bottom: 32px; border-bottom: 1px solid rgba(28,26,22,0.06); }
.timeline-item:last-child { border-bottom: none; }
.timeline-period { font-family: monospace; font-size: 12px; color: ${colors.accent}; letter-spacing: 0.1em; }
.timeline-role { font-weight: 600; font-size: 15px; color: ${colors.text}; margin-top: 4px; }
.timeline-company { font-size: 14px; color: rgba(184,147,90,0.80); }
.timeline-desc { font-size: 14px; color: ${colors.textMuted}; line-height: 1.6; margin-top: 6px; }
.timeline-highlight { font-size: 12px; color: rgba(140,128,112,0.70); margin-top: 4px; }

.expertise-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; margin-top: 48px; }
.expertise-card { padding: 8px 0 24px; transition: background 0.2s; border-radius: 2px; }
.expertise-card:hover { background: rgba(28,26,22,0.04); padding: 8px 16px 24px; }
.expertise-num { font-family: '${fonts.heading}', serif; font-weight: 700; font-size: 5rem; line-height: 1; color: rgba(28,26,22,0.07); }
.expertise-title { font-weight: 600; font-size: 14px; color: ${colors.text}; margin-top: -16px; }
.expertise-desc { font-size: 14px; font-weight: 300; color: ${colors.textMuted}; line-height: 1.6; margin-top: 8px; }

.work-featured { background: ${colors.dark}; border-radius: 2px; padding: 40px; margin-bottom: 32px; }
.work-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.work-tag { font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(184,147,90,0.70); background: rgba(255,255,255,0.05); padding: 4px 12px; border-radius: 999px; }
.work-title-dark { font-family: '${fonts.heading}', serif; font-weight: 700; font-size: 1.75rem; color: #f5f0e6; margin-top: 16px; }
.work-subtitle-dark { font-size: 14px; color: rgba(245,240,230,0.60); margin-top: 8px; max-width: 560px; }
.work-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
.work-card { border: 1px solid rgba(28,26,22,0.10); border-radius: 2px; padding: 28px; background: rgba(28,26,22,0.04); transition: background 0.2s; }
.work-card:hover { background: rgba(28,26,22,0.06); }
.work-card-title { font-family: '${fonts.heading}', serif; font-weight: 600; font-size: 1.25rem; color: ${colors.text}; margin-top: 12px; }
.work-card-desc { font-size: 14px; color: ${colors.textMuted}; margin-top: 8px; line-height: 1.5; }
.work-card-period { font-family: monospace; font-size: 12px; color: ${colors.accent}; }

.partners-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; margin-top: 48px; }
.partners-group-heading { font-size: 11px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: ${colors.textMuted}; margin-bottom: 24px; }
.partner-row { display: flex; justify-content: space-between; align-items: center; padding: 16px 0; border-bottom: 1px solid rgba(28,26,22,0.06); transition: background 0.2s; }
.partner-row:hover { background: rgba(28,26,22,0.04); padding-left: 8px; padding-right: 8px; }
.partner-name { font-weight: 500; color: ${colors.text}; }
.partner-arrow { color: ${colors.textMuted}; transition: color 0.2s; }
.partner-row:hover .partner-arrow { color: ${colors.accent}; }

.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
.contact-quote { font-family: '${fonts.heading}', serif; font-style: italic; font-weight: 300; font-size: clamp(1.4rem,3vw,2.2rem); color: rgba(245,240,230,0.80); line-height: 1.5; max-width: 480px; }
.contact-details { display: flex; flex-direction: column; gap: 16px; }
.contact-link { color: #f5f0e6; text-decoration: none; font-size: 15px; display: flex; align-items: center; gap: 8px; transition: color 0.2s; }
.contact-link:hover { color: ${colors.accent}; }
.contact-location { color: rgba(245,240,230,0.70); font-size: 14px; }
.contact-avail { display: flex; align-items: center; gap: 8px; color: #f5f0e6; font-size: 14px; }
.contact-dot { width: 8px; height: 8px; border-radius: 50%; background: #4ade80; animation: pulse-dot 2s ease-in-out infinite; }
.contact-focus { color: ${colors.accent}; font-size: 13px; letter-spacing: 0.05em; }

.footer-bar { background: ${colors.dark}; border-top: 1px solid rgba(255,255,255,0.05); padding: 32px; }
.footer-inner { max-width: 1280px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; }
.footer-copy { font-size: 12px; color: rgba(245,240,230,0.30); }
.footer-tagline { font-size: 12px; color: rgba(245,240,230,0.30); }

@keyframes ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
@keyframes pulse-dot { 0%,100% { opacity:1; } 50% { opacity:0.4; } }

@media (max-width: 768px) {
  .hero { grid-template-columns: 1fr; padding-top: 100px; }
  .about-grid, .contact-grid, .partners-grid { grid-template-columns: 1fr; }
  .expertise-grid, .work-grid { grid-template-columns: 1fr; }
  .hero-image-wrap { justify-content: center; }
}
`.trim();
}

function generateSectionHTML(section: ZaviSection, pageData: { theme: ZaviSite['theme'] }): string {
  const { theme } = pageData;
  switch (section.type) {
    case 'ticker': {
      const itemsEl = section.elements.find(e => e.type === 'list-item');
      const items = itemsEl ? String(itemsEl.content.items || '').split(',') : [];
      const doubled = [...items, ...items];
      const tickerHTML = doubled.map(i =>
        `<span class="ticker-item">${i.trim()}<span class="ticker-sep">✦</span></span>`
      ).join('');
      return `<div class="ticker-strip"><div class="ticker-track">${tickerHTML}</div></div>`;
    }
    case 'contact': {
      const quoteEl = section.elements.find(e => e.id === 'el_con_quote');
      const emailEl = section.elements.find(e => e.id === 'el_con_email');
      const phoneEl = section.elements.find(e => e.id === 'el_con_phone');
      const locEl = section.elements.find(e => e.id === 'el_con_location');
      const availEl = section.elements.find(e => e.id === 'el_con_avail');
      const tagsEl = section.elements.find(e => e.id === 'el_con_tags');
      return `<section id="contact" class="dark">
  <div class="section-inner">
    <div class="contact-grid">
      <div><p class="contact-quote">${quoteEl ? quoteEl.content.text : ''}</p></div>
      <div class="contact-details">
        ${emailEl ? `<a class="contact-link" href="${emailEl.content.href || '#'}">${emailEl.content.text} ↗</a>` : ''}
        ${phoneEl ? `<a class="contact-link" href="${phoneEl.content.href || '#'}">${phoneEl.content.text} ↗</a>` : ''}
        ${locEl ? `<p class="contact-location">${locEl.content.text}</p>` : ''}
        ${availEl ? `<div class="contact-avail"><span class="contact-dot"></span>${availEl.content.text}</div>` : ''}
        ${tagsEl ? `<p class="contact-focus">${tagsEl.content.text}</p>` : ''}
      </div>
    </div>
  </div>
</section>`;
    }
    default:
      return `<section class="light"><div class="section-inner"><p>${section.label}</p></div></section>`;
  }
}

export async function exportSiteToZip(site: ZaviSite): Promise<Buffer> {
  const zip = new JSZip();
  const css = generateCSS(site);
  zip.file('styles.css', css);

  const scriptJS = `
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    });
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});
`.trim();
  zip.file('scripts.js', scriptJS);

  for (const page of site.pages) {
    const sectionsHTML = page.sections
      .filter(s => s.visible)
      .map(s => generateSectionHTML(s, { theme: site.theme }))
      .join('\n');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${page.seoTitle || site.name}</title>
  <meta name="description" content="${page.seoDescription || ''}">
  ${page.ogImage ? `<meta property="og:image" content="${page.ogImage}">` : ''}
  <link rel="stylesheet" href="styles.css">
</head>
<body>
${sectionsHTML}
<script src="scripts.js"></script>
</body>
</html>`;

    const fileName = page.slug === '/' ? 'index.html' : `${page.slug.replace(/^\//, '')}/index.html`;
    zip.file(fileName, html);
  }

  const buffer = await zip.generateAsync({ type: 'nodebuffer' });
  return buffer;
}
