import { useState, useEffect, useRef, useCallback } from "react";

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ivory: #FAF7F2;
    --ivory-dark: #F0EBE1;
    --charcoal: #1A1714;
    --charcoal-mid: #3D3830;
    --gold: #B8924A;
    --gold-light: #D4AF72;
    --gold-pale: #F0E4CC;
    --white: #FFFFFF;
    --serif: 'Cormorant Garamond', Georgia, serif;
    --sans: 'Jost', sans-serif;
    --transition: all 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }

  html { scroll-behavior: smooth; font-size: 16px; }
  body { background: var(--ivory); color: var(--charcoal); font-family: var(--sans); overflow-x: hidden; }

  .reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .reveal-left { opacity: 0; transform: translateX(-32px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal-left.visible { opacity: 1; transform: translateX(0); }
  .reveal-right { opacity: 0; transform: translateX(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal-right.visible { opacity: 1; transform: translateX(0); }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 5vw; height: 80px;
    transition: var(--transition);
  }
  .nav.scrolled {
    background: rgba(250, 247, 242, 0.97);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(184,146,74,0.15);
    height: 68px;
    box-shadow: 0 4px 32px rgba(26,23,20,0.06);
  }
  .nav-logo { cursor: pointer; display: flex; flex-direction: column; gap: 1px; }
  .nav-logo-main { font-family: var(--serif); font-size: 1.5rem; font-weight: 600; color: var(--charcoal); letter-spacing: 0.04em; line-height: 1; }
  .nav-logo-sub { font-family: var(--sans); font-size: 0.6rem; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gold); }
  .nav-links { display: flex; gap: 2.5rem; align-items: center; }
  .nav-link { font-family: var(--sans); font-size: 0.78rem; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--charcoal-mid); cursor: pointer; text-decoration: none; transition: color 0.3s; position: relative; }
  .nav-link::after { content: ''; position: absolute; bottom: -3px; left: 0; width: 0; height: 1px; background: var(--gold); transition: width 0.3s; }
  .nav-link:hover { color: var(--gold); }
  .nav-link:hover::after { width: 100%; }
  .nav-cta { background: var(--charcoal); color: var(--gold-light); padding: 0.6rem 1.5rem; font-family: var(--sans); font-size: 0.72rem; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; cursor: pointer; border: 1px solid var(--charcoal); transition: var(--transition); }
  .nav-cta:hover { background: transparent; color: var(--charcoal); }
  .nav-mobile-btn { display: none; cursor: pointer; flex-direction: column; gap: 5px; padding: 4px; }
  .nav-mobile-btn span { display: block; width: 24px; height: 1.5px; background: var(--charcoal); transition: var(--transition); }

  /* HERO */
  .hero {
    height: 100vh; min-height: 640px; position: relative; overflow: hidden;
    display: flex; align-items: center; justify-content: center;
    background: linear-gradient(135deg, #1A1714 0%, #2C2519 40%, #1A1714 100%);
  }
  .hero-bg-pattern {
    position: absolute; inset: 0; opacity: 0.04;
    background-image: repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(184,146,74,1) 60px, rgba(184,146,74,1) 61px),
                      repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(184,146,74,1) 60px, rgba(184,146,74,1) 61px);
  }
  .hero-overlay { position: absolute; inset: 0; background: radial-gradient(ellipse at 30% 50%, rgba(184,146,74,0.08) 0%, transparent 60%); }
  .hero-video-placeholder {
    position: absolute; inset: 0;
    background: linear-gradient(160deg, #211d18 0%, #2e2720 35%, #1a1714 70%, #0e0c0a 100%);
  }
  .hero-content { position: relative; z-index: 2; text-align: center; padding: 0 5vw; max-width: 900px; }
  .hero-eyebrow { font-family: var(--sans); font-size: 0.7rem; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); margin-bottom: 1.5rem; opacity: 0; animation: fadeUp 1s 0.3s forwards; }
  .hero-title { font-family: var(--serif); font-size: clamp(2.8rem, 6vw, 5.5rem); font-weight: 300; color: var(--white); line-height: 1.1; letter-spacing: -0.01em; margin-bottom: 1.5rem; opacity: 0; animation: fadeUp 1s 0.5s forwards; }
  .hero-title em { font-style: italic; color: var(--gold-light); }
  .hero-sub { font-family: var(--sans); font-size: clamp(0.88rem, 1.8vw, 1.05rem); font-weight: 300; color: rgba(255,255,255,0.65); line-height: 1.8; max-width: 580px; margin: 0 auto 2.8rem; letter-spacing: 0.04em; opacity: 0; animation: fadeUp 1s 0.7s forwards; }
  .hero-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; opacity: 0; animation: fadeUp 1s 0.9s forwards; }
  .btn-primary { background: var(--gold); color: var(--charcoal); padding: 0.9rem 2.2rem; font-family: var(--sans); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; border: none; transition: var(--transition); }
  .btn-primary:hover { background: var(--gold-light); transform: translateY(-2px); box-shadow: 0 12px 40px rgba(184,146,74,0.3); }
  .btn-outline { background: transparent; color: rgba(255,255,255,0.85); padding: 0.9rem 2.2rem; font-family: var(--sans); font-size: 0.75rem; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; border: 1px solid rgba(255,255,255,0.3); transition: var(--transition); }
  .btn-outline:hover { border-color: var(--gold); color: var(--gold-light); transform: translateY(-2px); }
  .hero-scroll { position: absolute; bottom: 2.5rem; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 0.5rem; opacity: 0; animation: fadeUp 1s 1.1s forwards; cursor: pointer; }
  .hero-scroll span { font-family: var(--sans); font-size: 0.62rem; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(255,255,255,0.4); }
  .scroll-line { width: 1px; height: 48px; background: linear-gradient(to bottom, rgba(255,255,255,0.4), transparent); animation: scrollPulse 2s infinite; }

  /* STATS BAR */
  .stats-bar { background: var(--charcoal); padding: 3rem 5vw; }
  .stats-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
  .stat-item { text-align: center; padding: 1.5rem 1rem; border-right: 1px solid rgba(184,146,74,0.15); }
  .stat-item:last-child { border-right: none; }
  .stat-number { font-family: var(--serif); font-size: clamp(2rem, 3.5vw, 2.8rem); font-weight: 300; color: var(--gold-light); line-height: 1; margin-bottom: 0.4rem; }
  .stat-label { font-family: var(--sans); font-size: 0.68rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(255,255,255,0.45); }

  /* SECTIONS */
  .section { padding: 7rem 5vw; }
  .section-inner { max-width: 1200px; margin: 0 auto; }
  .section-eyebrow { font-family: var(--sans); font-size: 0.65rem; font-weight: 600; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.8rem; }
  .section-eyebrow::before { content: ''; display: block; width: 28px; height: 1px; background: var(--gold); }
  .section-title { font-family: var(--serif); font-size: clamp(2rem, 4vw, 3.4rem); font-weight: 300; color: var(--charcoal); line-height: 1.15; letter-spacing: -0.01em; margin-bottom: 1.2rem; }
  .section-title em { font-style: italic; color: var(--gold); }
  .section-body { font-family: var(--sans); font-size: 0.95rem; font-weight: 300; color: var(--charcoal-mid); line-height: 1.9; max-width: 540px; }

  /* LEGACY TIMELINE */
  .timeline { margin-top: 4rem; position: relative; }
  .timeline::before { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 1px; background: linear-gradient(to bottom, var(--gold-pale), var(--gold), var(--gold-pale)); transform: translateX(-50%); }
  .timeline-item { display: grid; grid-template-columns: 1fr auto 1fr; gap: 2rem; align-items: center; margin-bottom: 3rem; }
  .timeline-content { padding: 2rem; background: var(--white); border: 1px solid var(--gold-pale); position: relative; }
  .timeline-content::before { content: ''; position: absolute; top: 50%; width: 2rem; height: 1px; background: var(--gold-pale); }
  .timeline-left .timeline-content { text-align: right; }
  .timeline-left .timeline-content::before { right: -2rem; }
  .timeline-right .timeline-content { text-align: left; }
  .timeline-right .timeline-content::before { left: -2rem; }
  .timeline-year { font-family: var(--serif); font-size: 2.2rem; font-weight: 300; color: var(--gold); }
  .timeline-event { font-family: var(--sans); font-size: 0.82rem; font-weight: 500; letter-spacing: 0.08em; color: var(--charcoal); margin-top: 0.3rem; }
  .timeline-desc { font-family: var(--sans); font-size: 0.78rem; color: var(--charcoal-mid); margin-top: 0.4rem; line-height: 1.6; }
  .timeline-dot { width: 14px; height: 14px; border-radius: 50%; background: var(--gold); border: 3px solid var(--ivory); box-shadow: 0 0 0 2px var(--gold); flex-shrink: 0; }
  .timeline-spacer { }

  /* DIVISIONS */
  .divisions-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; margin-top: 4rem; }
  .division-card { position: relative; overflow: hidden; cursor: pointer; min-height: 480px; display: flex; flex-direction: column; justify-content: flex-end; }
  .division-bg { position: absolute; inset: 0; transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .division-card:hover .division-bg { transform: scale(1.05); }
  .division-bg-dev { background: linear-gradient(160deg, #2C2519 0%, #1A1714 100%); }
  .division-bg-hotel { background: linear-gradient(160deg, #1A2019 0%, #0e1a0e 100%); }
  .division-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%); }
  .division-img-placeholder { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
  .division-img-icon { font-size: 5rem; opacity: 0.07; }
  .division-content { position: relative; z-index: 2; padding: 3rem; }
  .division-tag { font-family: var(--sans); font-size: 0.62rem; font-weight: 600; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.8rem; }
  .division-name { font-family: var(--serif); font-size: 2.4rem; font-weight: 300; color: var(--white); margin-bottom: 1rem; line-height: 1.1; }
  .division-desc { font-family: var(--sans); font-size: 0.8rem; font-weight: 300; color: rgba(255,255,255,0.65); line-height: 1.8; max-width: 320px; margin-bottom: 1.5rem; }
  .division-link { font-family: var(--sans); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); display: flex; align-items: center; gap: 0.6rem; cursor: pointer; }
  .division-link::after { content: '→'; transition: transform 0.3s; }
  .division-card:hover .division-link::after { transform: translateX(6px); }

  /* PROJECTS */
  .projects-section { background: var(--ivory-dark); }
  .projects-filter { display: flex; gap: 0.5rem; margin-bottom: 3rem; flex-wrap: wrap; }
  .filter-btn { font-family: var(--sans); font-size: 0.7rem; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; padding: 0.6rem 1.4rem; cursor: pointer; border: 1px solid rgba(26,23,20,0.15); background: transparent; color: var(--charcoal-mid); transition: var(--transition); }
  .filter-btn.active { background: var(--charcoal); color: var(--gold-light); border-color: var(--charcoal); }
  .filter-btn:hover:not(.active) { border-color: var(--gold); color: var(--gold); }
  .projects-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5px; }
  .project-card { position: relative; overflow: hidden; cursor: pointer; aspect-ratio: 3/4; background: var(--charcoal); }
  .project-card:nth-child(1) { grid-row: span 2; aspect-ratio: auto; min-height: 500px; }
  .project-card-bg { position: absolute; inset: 0; transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
  .project-card:hover .project-card-bg { transform: scale(1.08); }
  .project-card-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 50%, transparent 100%); transition: opacity 0.5s; }
  .project-card:hover .project-card-overlay { opacity: 0.95; }
  .project-placeholder { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 4rem; opacity: 0.05; }
  .project-content { position: absolute; bottom: 0; left: 0; right: 0; padding: 1.8rem; z-index: 2; transform: translateY(8px); transition: transform 0.5s; }
  .project-card:hover .project-content { transform: translateY(0); }
  .project-status { font-family: var(--sans); font-size: 0.58rem; font-weight: 600; letter-spacing: 0.24em; text-transform: uppercase; padding: 0.25rem 0.6rem; border: 1px solid var(--gold); color: var(--gold); display: inline-block; margin-bottom: 0.6rem; }
  .project-status.ongoing { border-color: #7CB98A; color: #7CB98A; }
  .project-status.upcoming { border-color: #A0B4D4; color: #A0B4D4; }
  .project-name { font-family: var(--serif); font-size: 1.5rem; font-weight: 400; color: var(--white); margin-bottom: 0.3rem; }
  .project-type { font-family: var(--sans); font-size: 0.7rem; color: rgba(255,255,255,0.5); letter-spacing: 0.08em; }
  .project-arrow { position: absolute; top: 1.5rem; right: 1.5rem; width: 38px; height: 38px; border: 1px solid rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.5); font-size: 0.9rem; transition: var(--transition); opacity: 0; }
  .project-card:hover .project-arrow { opacity: 1; border-color: var(--gold); color: var(--gold); transform: rotate(-45deg); }

  /* HOTEL */
  .hotel-section { background: var(--charcoal); }
  .hotel-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; }
  .hotel-content { }
  .hotel-eyebrow { font-family: var(--sans); font-size: 0.65rem; font-weight: 600; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.8rem; }
  .hotel-eyebrow::before { content: ''; display: block; width: 28px; height: 1px; background: var(--gold); }
  .hotel-title { font-family: var(--serif); font-size: clamp(2rem, 3.5vw, 3rem); font-weight: 300; color: var(--white); line-height: 1.15; margin-bottom: 1.2rem; }
  .hotel-body { font-family: var(--sans); font-size: 0.88rem; font-weight: 300; color: rgba(255,255,255,0.55); line-height: 1.9; margin-bottom: 2rem; }
  .hotel-features { display: grid; grid-template-columns: 1fr 1fr; gap: 1.2rem; margin-bottom: 2.5rem; }
  .hotel-feature { display: flex; align-items: flex-start; gap: 0.8rem; }
  .hotel-feature-icon { width: 36px; height: 36px; border: 1px solid rgba(184,146,74,0.3); display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; }
  .hotel-feature-name { font-family: var(--sans); font-size: 0.8rem; font-weight: 500; color: rgba(255,255,255,0.8); margin-bottom: 0.2rem; }
  .hotel-feature-desc { font-family: var(--sans); font-size: 0.72rem; color: rgba(255,255,255,0.4); }
  .hotel-visual { position: relative; }
  .hotel-img-main { width: 100%; aspect-ratio: 4/5; background: linear-gradient(135deg, #1a2a1a, #0e1a0e); position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; }
  .hotel-img-main::after { content: '🏨'; font-size: 6rem; opacity: 0.07; }
  .hotel-img-accent { position: absolute; bottom: -2rem; left: -2rem; width: 55%; aspect-ratio: 4/3; background: linear-gradient(135deg, #2a2010, #1a1510); border: 3px solid var(--charcoal); display: flex; align-items: center; justify-content: center; }
  .hotel-img-accent::after { content: '🍽️'; font-size: 3rem; opacity: 0.1; }
  .hotel-capacity { position: absolute; top: 2rem; right: -2rem; background: var(--gold); padding: 1.2rem; text-align: center; }
  .hotel-capacity-num { font-family: var(--serif); font-size: 2rem; font-weight: 300; color: var(--charcoal); }
  .hotel-capacity-label { font-family: var(--sans); font-size: 0.6rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--charcoal); }
  .btn-gold { background: var(--gold); color: var(--charcoal); padding: 0.9rem 2.2rem; font-family: var(--sans); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; border: none; transition: var(--transition); display: inline-flex; align-items: center; gap: 0.5rem; }
  .btn-gold:hover { background: var(--gold-light); transform: translateY(-2px); box-shadow: 0 12px 40px rgba(184,146,74,0.25); }
  .btn-gold-outline { background: transparent; color: var(--gold); padding: 0.9rem 2.2rem; font-family: var(--sans); font-size: 0.75rem; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase; cursor: pointer; border: 1px solid var(--gold); transition: var(--transition); display: inline-flex; align-items: center; gap: 0.5rem; }
  .btn-gold-outline:hover { background: var(--gold); color: var(--charcoal); }

  /* TRUST */
  .trust-section { background: var(--ivory); }
  .trust-quote { font-family: var(--serif); font-size: clamp(1.4rem, 3vw, 2.2rem); font-weight: 300; font-style: italic; color: var(--charcoal); line-height: 1.5; text-align: center; max-width: 700px; margin: 0 auto 4rem; position: relative; }
  .trust-quote::before { content: '"'; font-size: 8rem; color: var(--gold-pale); position: absolute; top: -2rem; left: -1rem; line-height: 1; font-family: var(--serif); }
  .trust-pillars { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; }
  .trust-pillar { background: var(--white); padding: 2.5rem 2rem; text-align: center; border-bottom: 3px solid transparent; transition: var(--transition); }
  .trust-pillar:hover { border-bottom-color: var(--gold); }
  .trust-pillar-icon { font-size: 1.8rem; margin-bottom: 1rem; }
  .trust-pillar-title { font-family: var(--serif); font-size: 1.2rem; font-weight: 400; color: var(--charcoal); margin-bottom: 0.6rem; }
  .trust-pillar-desc { font-family: var(--sans); font-size: 0.78rem; font-weight: 300; color: var(--charcoal-mid); line-height: 1.7; }

  /* CONTACT */
  .contact-section { background: var(--charcoal); }
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; }
  .contact-info {}
  .contact-title { font-family: var(--serif); font-size: clamp(1.8rem, 3vw, 2.6rem); font-weight: 300; color: var(--white); margin-bottom: 1.5rem; line-height: 1.2; }
  .contact-body { font-family: var(--sans); font-size: 0.85rem; font-weight: 300; color: rgba(255,255,255,0.5); line-height: 1.9; margin-bottom: 2.5rem; }
  .contact-detail { display: flex; align-items: flex-start; gap: 1rem; margin-bottom: 1.2rem; }
  .contact-detail-icon { width: 40px; height: 40px; border: 1px solid rgba(184,146,74,0.3); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 1rem; }
  .contact-detail-label { font-family: var(--sans); font-size: 0.62rem; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.2rem; }
  .contact-detail-value { font-family: var(--sans); font-size: 0.82rem; color: rgba(255,255,255,0.65); }
  .form-field { margin-bottom: 1rem; }
  .form-label { font-family: var(--sans); font-size: 0.65rem; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.4); display: block; margin-bottom: 0.5rem; }
  .form-input { width: 100%; padding: 0.85rem 1rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--white); font-family: var(--sans); font-size: 0.85rem; outline: none; transition: border-color 0.3s; }
  .form-input:focus { border-color: var(--gold); }
  .form-input::placeholder { color: rgba(255,255,255,0.25); }
  .form-select { width: 100%; padding: 0.85rem 1rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.6); font-family: var(--sans); font-size: 0.85rem; outline: none; transition: border-color 0.3s; appearance: none; cursor: pointer; }
  .form-select:focus { border-color: var(--gold); }
  .form-textarea { width: 100%; padding: 0.85rem 1rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: var(--white); font-family: var(--sans); font-size: 0.85rem; outline: none; transition: border-color 0.3s; resize: none; }
  .form-textarea:focus { border-color: var(--gold); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

  /* FOOTER */
  .footer { background: #0E0C0A; padding: 5rem 5vw 2rem; }
  .footer-inner { max-width: 1200px; margin: 0 auto; }
  .footer-top { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; padding-bottom: 3rem; border-bottom: 1px solid rgba(255,255,255,0.07); }
  .footer-brand-name { font-family: var(--serif); font-size: 1.6rem; font-weight: 400; color: var(--white); margin-bottom: 0.3rem; }
  .footer-brand-sub { font-family: var(--sans); font-size: 0.6rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--gold); margin-bottom: 1.2rem; }
  .footer-brand-desc { font-family: var(--sans); font-size: 0.78rem; font-weight: 300; color: rgba(255,255,255,0.35); line-height: 1.8; max-width: 260px; }
  .footer-col-title { font-family: var(--sans); font-size: 0.65rem; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: var(--gold); margin-bottom: 1.5rem; }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 0.6rem; }
  .footer-links a { font-family: var(--sans); font-size: 0.78rem; font-weight: 300; color: rgba(255,255,255,0.4); text-decoration: none; cursor: pointer; transition: color 0.3s; }
  .footer-links a:hover { color: var(--gold); }
  .footer-bottom { padding-top: 2rem; display: flex; align-items: center; justify-content: space-between; }
  .footer-copy { font-family: var(--sans); font-size: 0.7rem; color: rgba(255,255,255,0.2); }
  .footer-rera { font-family: var(--sans); font-size: 0.68rem; color: rgba(255,255,255,0.2); }
  .footer-divider { display: block; width: 40px; height: 1px; background: var(--gold); margin: 1.5rem 0; opacity: 0.5; }

  /* FLOATING */
  .floating-ctas { position: fixed; bottom: 2rem; right: 1.5rem; z-index: 999; display: flex; flex-direction: column; gap: 0.7rem; }
  .float-btn { width: 52px; height: 52px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 6px 24px rgba(0,0,0,0.25); transition: transform 0.3s, box-shadow 0.3s; font-size: 1.3rem; border: none; }
  .float-btn:hover { transform: translateY(-3px) scale(1.08); box-shadow: 0 10px 32px rgba(0,0,0,0.35); }
  .float-wa { background: #25D366; }
  .float-call { background: var(--gold); }

  /* PROJECT DETAIL PAGE */
  .project-detail { min-height: 100vh; background: var(--ivory); }
  .project-detail-hero { height: 65vh; min-height: 500px; background: var(--charcoal); position: relative; display: flex; align-items: flex-end; overflow: hidden; }
  .project-detail-hero-bg { position: absolute; inset: 0; background: linear-gradient(160deg, #2C2519, #1A1714); display: flex; align-items: center; justify-content: center; font-size: 12rem; opacity: 0.04; }
  .project-detail-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%); }
  .project-detail-hero-content { position: relative; z-index: 2; padding: 3rem 5vw; max-width: 1200px; width: 100%; margin: 0 auto; }
  .project-detail-status { font-family: var(--sans); font-size: 0.62rem; font-weight: 600; letter-spacing: 0.28em; text-transform: uppercase; color: var(--gold); border: 1px solid var(--gold); padding: 0.3rem 0.7rem; display: inline-block; margin-bottom: 1rem; }
  .project-detail-name { font-family: var(--serif); font-size: clamp(2.5rem, 6vw, 4.5rem); font-weight: 300; color: var(--white); margin-bottom: 0.5rem; }
  .project-detail-location { font-family: var(--sans); font-size: 0.82rem; color: rgba(255,255,255,0.55); letter-spacing: 0.08em; }
  .project-detail-body { max-width: 1200px; margin: 0 auto; padding: 4rem 5vw; }
  .project-detail-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 4rem; }
  .project-highlights { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; margin: 3rem 0; }
  .highlight-item { background: var(--white); padding: 1.8rem; text-align: center; }
  .highlight-val { font-family: var(--serif); font-size: 1.8rem; font-weight: 300; color: var(--gold); margin-bottom: 0.3rem; }
  .highlight-label { font-family: var(--sans); font-size: 0.65rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--charcoal-mid); }
  .amenities-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-top: 1.5rem; }
  .amenity-item { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1.2rem 0.5rem; background: var(--white); text-align: center; }
  .amenity-icon { font-size: 1.5rem; }
  .amenity-name { font-family: var(--sans); font-size: 0.65rem; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--charcoal-mid); }
  .inquiry-card { background: var(--charcoal); padding: 2.5rem; position: sticky; top: 100px; }
  .inquiry-card-title { font-family: var(--serif); font-size: 1.6rem; font-weight: 300; color: var(--white); margin-bottom: 0.5rem; }
  .inquiry-card-sub { font-family: var(--sans); font-size: 0.72rem; color: rgba(255,255,255,0.4); margin-bottom: 2rem; }
  .accordion-item { border-bottom: 1px solid var(--gold-pale); }
  .accordion-header { display: flex; justify-content: space-between; align-items: center; padding: 1.2rem 0; cursor: pointer; }
  .accordion-title { font-family: var(--sans); font-size: 0.82rem; font-weight: 500; color: var(--charcoal); }
  .accordion-body { font-family: var(--sans); font-size: 0.78rem; color: var(--charcoal-mid); line-height: 1.8; padding-bottom: 1.2rem; }
  .back-btn { display: inline-flex; align-items: center; gap: 0.5rem; font-family: var(--sans); font-size: 0.72rem; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--charcoal-mid); cursor: pointer; margin-bottom: 2rem; transition: color 0.3s; }
  .back-btn:hover { color: var(--gold); }

  /* HOTEL PAGE */
  .hotel-page {}
  .hotel-page-hero { height: 70vh; background: linear-gradient(160deg, #1a2a1a, #0d1a0d); display: flex; align-items: flex-end; position: relative; overflow: hidden; }
  .hotel-page-hero-bg { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 15rem; opacity: 0.04; }
  .hotel-page-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%); }
  .hotel-services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-top: 3rem; }
  .hotel-service-card { background: var(--white); padding: 2.5rem; border-bottom: 3px solid transparent; transition: var(--transition); }
  .hotel-service-card:hover { border-bottom-color: var(--gold); }
  .hotel-service-icon { font-size: 2.2rem; margin-bottom: 1.2rem; }
  .hotel-service-name { font-family: var(--serif); font-size: 1.4rem; font-weight: 400; color: var(--charcoal); margin-bottom: 0.6rem; }
  .hotel-service-desc { font-family: var(--sans); font-size: 0.78rem; color: var(--charcoal-mid); line-height: 1.8; }

  /* MOBILE NAV */
  .mobile-nav { display: none; position: fixed; inset: 0; background: var(--charcoal); z-index: 2000; flex-direction: column; align-items: center; justify-content: center; gap: 2rem; }
  .mobile-nav.open { display: flex; }
  .mobile-nav-link { font-family: var(--serif); font-size: 2rem; font-weight: 300; color: rgba(255,255,255,0.8); cursor: pointer; transition: color 0.3s; }
  .mobile-nav-link:hover { color: var(--gold); }
  .mobile-close { position: absolute; top: 2rem; right: 2rem; font-size: 1.5rem; color: rgba(255,255,255,0.5); cursor: pointer; background: none; border: none; }

  /* GOLD DIVIDER */
  .gold-rule { width: 48px; height: 1px; background: var(--gold); margin: 1.5rem 0; }
  .gold-rule.center { margin: 1.5rem auto; }

  /* ANIMATIONS */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes scrollPulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
  @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .projects-grid { grid-template-columns: repeat(2, 1fr); }
    .project-card:nth-child(1) { grid-row: span 1; min-height: auto; aspect-ratio: 3/4; }
    .footer-top { grid-template-columns: 1fr 1fr; gap: 2rem; }
    .hotel-grid { gap: 3rem; }
    .trust-pillars { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 768px) {
    .nav-links { display: none; }
    .nav-mobile-btn { display: flex; }
    .stats-inner { grid-template-columns: repeat(2, 1fr); }
    .stat-item { border-right: none; border-bottom: 1px solid rgba(184,146,74,0.15); }
    .stat-item:nth-child(3), .stat-item:nth-child(4) { border-bottom: none; }
    .stat-item:nth-child(odd) { border-right: 1px solid rgba(184,146,74,0.15); }
    .divisions-grid { grid-template-columns: 1fr; }
    .division-card { min-height: 380px; }
    .projects-grid { grid-template-columns: 1fr 1fr; gap: 1px; }
    .hotel-grid { grid-template-columns: 1fr; }
    .hotel-visual { display: none; }
    .hotel-features { grid-template-columns: 1fr; }
    .contact-grid { grid-template-columns: 1fr; }
    .footer-top { grid-template-columns: 1fr; gap: 2.5rem; }
    .footer-bottom { flex-direction: column; gap: 1rem; text-align: center; }
    .timeline::before { left: 1.5rem; }
    .timeline-item { grid-template-columns: auto 1fr; }
    .timeline-left { }
    .timeline-left .timeline-content, .timeline-right .timeline-content { text-align: left; }
    .timeline-left .timeline-content::before { right: auto; left: -2rem; }
    .timeline-spacer { display: none; }
    .project-detail-grid { grid-template-columns: 1fr; }
    .inquiry-card { position: static; }
    .form-row { grid-template-columns: 1fr; }
    .amenities-grid { grid-template-columns: repeat(3, 1fr); }
    .project-highlights { grid-template-columns: repeat(2, 1fr); }
    .hotel-services-grid { grid-template-columns: 1fr 1fr; }
    .trust-pillars { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 480px) {
    .projects-grid { grid-template-columns: 1fr; }
    .project-card:nth-child(1) { aspect-ratio: 3/4; }
    .hero-btns { flex-direction: column; align-items: center; }
    .hotel-services-grid { grid-template-columns: 1fr; }
    .amenities-grid { grid-template-columns: repeat(2, 1fr); }
    .trust-pillars { grid-template-columns: 1fr; }
  }
`;

// ─── DATA ───────────────────────────────────────────────────────────────────

const PROJECTS = [
  { id: "life-ville", name: "Life Ville", type: "Residential", status: "Completed", location: "PCMC, Pune", icon: "🏙️", highlights: ["2BHK & 3BHK", "Club House", "Premium Finishes"], desc: "An elegant residential community offering thoughtfully designed homes with world-class amenities in the heart of PCMC.", amenities: ["🏊 Pool", "🏋️ Gym", "🌿 Garden", "🔒 Security", "🚗 Parking", "🎮 Clubhouse", "🏃 Jogging Track", "👶 Kids Zone"] },
  { id: "presidential-tower", name: "Presidential Tower", type: "Residential • Luxury", status: "Completed", location: "PCMC, Pune", icon: "🏛️", highlights: ["3BHK & 4BHK", "Concierge Service", "Sky Lounge"], desc: "Pune's most prestigious address — Presidential Tower redefines luxury living with expansive residences and bespoke services.", amenities: ["🏊 Infinity Pool", "🏋️ Gym", "🌿 Terrace Garden", "🔒 24/7 Security", "🚗 Valet", "🎮 Clubhouse", "🍽️ Café", "🧖 Spa"] },
  { id: "the-nook", name: "The Nook", type: "Residential", status: "Completed", location: "PCMC, Pune", icon: "🏡", highlights: ["1BHK & 2BHK", "Boutique Society", "Smart Homes"], desc: "Intimate living at its finest — The Nook offers cosy, smartly-designed homes for modern urban families.", amenities: ["🌿 Garden", "🔒 Security", "🚗 Parking", "🎮 Play Area", "🏃 Jogging Track", "👶 Kids Zone", "📦 Storage", "🌞 Solar"] },
  { id: "triose", name: "Triose", type: "Residential", status: "Completed", location: "PCMC, Pune", icon: "🔺", highlights: ["2BHK & 3BHK", "Three Towers", "Central Amenity Deck"], desc: "Three iconic towers forming a unified living experience — Triose combines architectural distinction with everyday comfort.", amenities: ["🏊 Pool", "🏋️ Gym", "🌿 Garden", "🔒 Security", "🚗 Parking", "🎮 Clubhouse", "🏃 Track", "👶 Kids Zone"] },
  { id: "sterling-blooms", name: "Sterling Blooms", type: "Residential", status: "Completed", location: "PCMC, Pune", icon: "🌸", highlights: ["2BHK & 3BHK", "Lush Landscaping", "Premium Club"], desc: "Where nature meets luxury — Sterling Blooms surrounds residents with curated green spaces and premium lifestyle amenities.", amenities: ["🏊 Pool", "🏋️ Gym", "🌿 Botanical Garden", "🔒 Security", "🚗 Parking", "🎮 Clubhouse", "🏃 Track", "🌺 Landscape"] },
  { id: "the-westford", name: "The Westford", type: "Residential", status: "Completed", location: "PCMC, Pune", icon: "🏰", highlights: ["3BHK Premium", "British-Inspired Design", "Grand Entrance"], desc: "Classic European architecture meets Pune's vibrant energy at The Westford — a landmark address for the discerning homebuyer.", amenities: ["🏊 Pool", "🏋️ Gym", "🌿 Garden", "🔒 Security", "🚗 Parking", "🎮 Clubhouse", "📚 Library", "🍽️ Café"] },
  { id: "govind-riverine", name: "Govind Riverine", type: "Residential • Premium", status: "Completed", location: "PCMC, Pune", icon: "🌊", highlights: ["River View Residences", "3BHK & 4BHK", "Waterfront Promenade"], desc: "A rare luxury — residences with serene river views, designed for those who seek tranquility alongside premium living.", amenities: ["🌊 River View", "🏊 Pool", "🏋️ Gym", "🌿 Promenade", "🔒 Security", "🚗 Parking", "🎮 Clubhouse", "🌅 Sunset Deck"] },
  { id: "vision-9", name: "Vision 9", type: "Commercial", status: "Completed", location: "PCMC, Pune", icon: "🏢", highlights: ["Grade A Offices", "Retail Ground Floor", "IT Park Ready"], desc: "Vision 9 delivers the future of work — premium commercial spaces designed for ambitious enterprises and growing teams.", amenities: ["🏢 Office Floors", "🛍️ Retail", "🚗 Multi-Level Parking", "☕ Café", "🔒 24/7 Security", "⚡ Power Backup", "🌐 High-Speed Internet", "♿ Accessible"] },
  { id: "brand-square", name: "Brand Square", type: "Commercial • Retail", status: "Completed", location: "PCMC, Pune", icon: "🏪", highlights: ["Retail & Commercial", "High Street Format", "Premium Tenants"], desc: "PCMC's premier retail destination — Brand Square brings together the region's finest brands under one premium roof.", amenities: ["🛍️ Retail", "🍽️ Food Court", "🚗 Parking", "🎪 Events Space", "📺 LED Facade", "🔒 Security", "⚡ Power Backup", "♿ Accessible"] },
  { id: "govind-asterra", name: "Govind Asterra", type: "Commercial", status: "Completed", location: "PCMC, Pune", icon: "⭐", highlights: ["IT / ITES Offices", "Modern Corporate Campus", "Green Building"], desc: "A landmark commercial development — Govind Asterra is engineered for forward-thinking businesses seeking a premium Pune address.", amenities: ["🏢 Corporate Offices", "🌿 Green Campus", "🚗 Parking", "☕ Café", "🔒 Security", "⚡ Power Backup", "🌐 Internet", "🏃 Recreation"] },
  { id: "olympus-park", name: "Olympus Park", type: "Residential • Mixed Use", status: "Ongoing", location: "Tathawade, Pune", icon: "🏔️", highlights: ["2BHK, 3BHK & 4BHK", "12 Acres Township", "Olympic Amenities"], desc: "Govind Developers' flagship ongoing project — Olympus Park is set to redefine large-scale community living in Tathawade.", amenities: ["🏊 Olympic Pool", "🏋️ Gym", "🎾 Tennis", "⚽ Sports Ground", "🔒 Security", "🚗 Parking", "🎮 Clubhouse", "🛒 Mart"] },
  { id: "hinjewadi-wakad", name: "Premium Project", type: "Residential • Upcoming", status: "Upcoming", location: "Hinjewadi-Wakad Highway, Pune", icon: "✨", highlights: ["Premium Residences", "IT Hub Location", "World-Class Design"], desc: "Govind Developers' most ambitious upcoming project — strategically located on the Hinjewadi-Wakad Highway for unmatched connectivity.", amenities: ["🏊 Pool", "🏋️ Gym", "🌿 Garden", "🔒 Security", "🚗 Parking", "🎮 Clubhouse", "🏃 Track", "🌟 Premium Finishes"] },
];

const HOTEL_FEATURES = [
  { icon: "🍽️", name: "Fine Dining Restaurant", desc: "Curated cuisine in an exquisite setting" },
  { icon: "🎊", name: "Grand Banquet Hall", desc: "800+ guests, 2-acre venue" },
  { icon: "🥂", name: "Premium Bar", desc: "Curated cocktails & premium spirits" },
  { icon: "💍", name: "Weddings & Events", desc: "Bespoke celebrations, flawlessly executed" },
  { icon: "🤝", name: "Corporate Events", desc: "Conferences, seminars & product launches" },
  { icon: "🌿", name: "Lush Venue Space", desc: "2 acres of manicured event grounds" },
];

const TRUST_PILLARS = [
  { icon: "🏛️", title: "Legacy Since 1998", desc: "Over two decades of trusted hospitality and real estate excellence in Pune." },
  { icon: "🤝", title: "Honest Dealing", desc: "Transparent transactions, clear commitments, and relationships built to last." },
  { icon: "👨‍👩‍👧", title: "Family Values", desc: "A family-owned business that treats every customer as their own." },
  { icon: "⭐", title: "Quality First", desc: "Uncompromising standards in construction, design, and service delivery." },
];

// ─── HOOKS ──────────────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add("visible"); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function useCounter(target, duration = 2000, suffix = "") {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) { setStarted(true); observer.disconnect(); }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);
  useEffect(() => {
    if (!started) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);
  return { ref, display: count };
}

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

function StatCounter({ value, label, suffix = "+", prefix = "" }) {
  const { ref, display } = useCounter(value);
  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-number">{prefix}{display.toLocaleString("en-IN")}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function Nav({ page, setPage, mobileOpen, setMobileOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = (p) => { setPage(p); setMobileOpen(false); window.scrollTo({ top: 0 }); };
  return (
    <>
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-logo" onClick={() => go("home")}>
          <span className="nav-logo-main">Govind Group</span>
          <span className="nav-logo-sub">LLP · Est. 1998</span>
        </div>
        <div className="nav-links">
          <span className="nav-link" onClick={() => go("home")}>Home</span>
          <span className="nav-link" onClick={() => go("developers")}>Developers</span>
          <span className="nav-link" onClick={() => go("hotel")}>Hotel & Events</span>
          <span className="nav-link" onClick={() => go("projects")}>Projects</span>
          <span className="nav-link" onClick={() => go("contact")}>Contact</span>
          <button className="nav-cta" onClick={() => go("contact")}>Enquire Now</button>
        </div>
        <button className="nav-mobile-btn" onClick={() => setMobileOpen(true)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>
      {mobileOpen && (
        <div className="mobile-nav open">
          <button className="mobile-close" onClick={() => setMobileOpen(false)}>✕</button>
          {["home","developers","hotel","projects","contact"].map(p => (
            <span key={p} className="mobile-nav-link" onClick={() => go(p)}>
              {p === "hotel" ? "Hotel & Events" : p.charAt(0).toUpperCase() + p.slice(1)}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

function FloatingCTAs({ setPage }) {
  return (
    <div className="floating-ctas">
      <button className="float-btn float-wa" title="WhatsApp" onClick={() => window.open("https://wa.me/91XXXXXXXXXX", "_blank")}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.989.574 3.842 1.563 5.407L2 22l4.752-1.523A9.957 9.957 0 0011.999 22C17.522 22 22 17.523 22 12S17.522 2 11.999 2zm0 18.188a8.164 8.164 0 01-4.17-1.144l-.3-.179-3.1.993.948-3.025-.195-.31A8.14 8.14 0 013.812 12c0-4.517 3.672-8.188 8.188-8.188S20.188 7.483 20.188 12 16.516 20.188 11.999 20.188z"/></svg>
      </button>
      <button className="float-btn float-call" title="Call Us" onClick={() => window.open("tel:+91XXXXXXXXXX")}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#1A1714"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
      </button>
    </div>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────

function HomePage({ setPage, setSelectedProject }) {
  const legacyRef = useReveal();
  const divRef = useReveal();
  const trustRef = useReveal();

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-video-placeholder" />
        <div className="hero-bg-pattern" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">Govind Group LLP · PCMC, Pune</p>
          <h1 className="hero-title">Where <em>Legacy</em><br />Meets Luxury</h1>
          <p className="hero-sub">Govind Group LLP brings together premium real estate development and hospitality excellence in Pune & PCMC — trusted by over 1500 families since 1998.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => { setPage("projects"); window.scrollTo({top:0}); }}>Explore Projects</button>
            <button className="btn-outline" onClick={() => { setPage("hotel"); window.scrollTo({top:0}); }}>Book Banquet Inquiry</button>
            <button className="btn-outline" onClick={() => { setPage("contact"); window.scrollTo({top:0}); }}>Download Brochure</button>
          </div>
        </div>
        <div className="hero-scroll"><span>Discover</span><div className="scroll-line" /></div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        <div className="stats-inner">
          <StatCounter value={26} label="Years of Legacy" prefix="Since " suffix="" />
          <StatCounter value={5000000} label="Sq Ft Delivered" suffix="+" />
          <StatCounter value={1500} label="Happy Families" suffix="+" />
          <StatCounter value={10} label="Prime Locations" suffix="+" />
        </div>
      </div>

      {/* LEGACY */}
      <section className="section">
        <div className="section-inner">
          <div className="reveal" ref={legacyRef}>
            <div className="section-eyebrow">Our Legacy</div>
            <h2 className="section-title">A Journey of <em>Trust</em><br />& Excellence</h2>
            <p className="section-body">From a single hospitality venture to a multi-business group shaping PCMC's skyline — Govind Group's story is one of vision, integrity, and relentless quality.</p>
          </div>
          <div className="timeline">
            <TimelineItem year="1998" event="Govind Garden Hotel Founded" desc="Established one of PCMC's first premium hospitality destinations — a fine dining restaurant and event venue that set the standard for celebrations in Pune." side="left" delay={0} />
            <TimelineItem year="2012" event="Govind Developers Established" desc="Expanding the legacy into luxury real estate, Govind Developers was founded with a mission to deliver premium, quality-first spaces across PCMC." side="right" delay={150} />
            <TimelineItem year="2018" event="50 Lakh Sq Ft Delivered" desc="A landmark milestone — Govind Developers crossed 50 Lakh square feet of delivered space, serving over a thousand families across premium projects." side="left" delay={300} />
            <TimelineItem year="Today" event="Building Pune's Premium Future" desc="With Olympus Park at Tathawade and a flagship project on Hinjewadi-Wakad Highway, the group continues its commitment to luxury living." side="right" delay={450} />
          </div>
        </div>
      </section>

      {/* DIVISIONS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-inner">
          <div className="reveal" ref={divRef}>
            <div className="section-eyebrow">Our Businesses</div>
            <h2 className="section-title">Two Pillars of<br /><em>Govind Group</em></h2>
          </div>
          <div className="divisions-grid" style={{ marginTop: "2.5rem" }}>
            <DivisionCard
              tag="Real Estate"
              name="Govind Developers"
              desc="Premium residential and commercial developments across PCMC and Pune — building spaces that families and businesses call home."
              bgClass="division-bg-dev"
              icon="🏙️"
              linkText="View Projects"
              onClick={() => { setPage("developers"); window.scrollTo({top:0}); }}
            />
            <DivisionCard
              tag="Hospitality • Est. 1998"
              name="Govind Garden Hotel"
              desc="A landmark venue for fine dining, luxury events, weddings, and corporate celebrations — with 800-guest capacity and 2 acres of venue space."
              bgClass="division-bg-hotel"
              icon="🏨"
              linkText="Explore Hotel"
              onClick={() => { setPage("hotel"); window.scrollTo({top:0}); }}
            />
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="section projects-section">
        <div className="section-inner">
          <div className="section-eyebrow">Featured Work</div>
          <h2 className="section-title">Spaces That <em>Inspire</em></h2>
          <div className="projects-grid" style={{ marginTop: "2.5rem" }}>
            {PROJECTS.slice(0, 6).map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onClick={() => { setSelectedProject(p); setPage("project-detail"); window.scrollTo({top:0}); }} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <button className="btn-primary" style={{ background: "var(--charcoal)", color: "var(--gold-light)" }} onClick={() => { setPage("projects"); window.scrollTo({top:0}); }}>
              View All Projects
            </button>
          </div>
        </div>
      </section>

      {/* HOTEL PREVIEW */}
      <section className="section hotel-section">
        <div className="section-inner">
          <div className="hotel-grid">
            <div className="hotel-content">
              <div className="hotel-eyebrow">Hospitality Since 1998</div>
              <h2 className="hotel-title">Govind Garden Hotel —<br />Where Every <em style={{fontStyle:"italic",color:"var(--gold-light)"}}>Celebration</em> Shines</h2>
              <p className="hotel-body">For over two decades, Govind Garden Hotel has been PCMC's most sought-after venue for weddings, corporate events, fine dining, and landmark celebrations. With an 800-guest capacity and 2 acres of curated venue space, no occasion is too grand.</p>
              <div className="hotel-features">
                {HOTEL_FEATURES.map(f => (
                  <div className="hotel-feature" key={f.name}>
                    <div className="hotel-feature-icon">{f.icon}</div>
                    <div>
                      <div className="hotel-feature-name">{f.name}</div>
                      <div className="hotel-feature-desc">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <button className="btn-gold" onClick={() => { setPage("hotel"); window.scrollTo({top:0}); }}>Explore Hotel →</button>
                <button className="btn-gold-outline" onClick={() => { setPage("contact"); window.scrollTo({top:0}); }}>Book Event Now</button>
              </div>
            </div>
            <div className="hotel-visual">
              <div className="hotel-img-main" />
              <div className="hotel-img-accent" />
              <div className="hotel-capacity">
                <div className="hotel-capacity-num">800+</div>
                <div className="hotel-capacity-label">Guest Capacity</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="section trust-section">
        <div className="section-inner">
          <div className="reveal" ref={trustRef}>
            <div className="trust-quote">Building not just spaces, but legacies — one family at a time.</div>
            <div className="trust-pillars">
              {TRUST_PILLARS.map(t => (
                <div className="trust-pillar" key={t.title}>
                  <div className="trust-pillar-icon">{t.icon}</div>
                  <div className="trust-pillar-title">{t.title}</div>
                  <div className="trust-pillar-desc">{t.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function TimelineItem({ year, event, desc, side, delay }) {
  const ref = useReveal();
  return (
    <div className={`timeline-item timeline-${side}`} ref={ref} style={{ transitionDelay: `${delay}ms` }}>
      {side === "left" ? (
        <>
          <div className="timeline-content">
            <div className="timeline-year">{year}</div>
            <div className="timeline-event">{event}</div>
            <div className="timeline-desc">{desc}</div>
          </div>
          <div className="timeline-dot" />
          <div className="timeline-spacer" />
        </>
      ) : (
        <>
          <div className="timeline-spacer" />
          <div className="timeline-dot" />
          <div className="timeline-content">
            <div className="timeline-year">{year}</div>
            <div className="timeline-event">{event}</div>
            <div className="timeline-desc">{desc}</div>
          </div>
        </>
      )}
    </div>
  );
}

function DivisionCard({ tag, name, desc, bgClass, icon, linkText, onClick }) {
  return (
    <div className="division-card" onClick={onClick}>
      <div className={`division-bg ${bgClass}`} />
      <div className="division-img-placeholder"><span className="division-img-icon">{icon}</span></div>
      <div className="division-overlay" />
      <div className="division-content">
        <div className="division-tag">{tag}</div>
        <div className="division-name">{name}</div>
        <div className="division-desc">{desc}</div>
        <div className="division-link">{linkText}</div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index, onClick }) {
  const colors = ["#1A1714","#2C1A10","#0e1a10","#1A1724","#1a1014","#101a1a"];
  return (
    <div className="project-card" onClick={onClick} style={{ background: colors[index % colors.length] }}>
      <div className="project-card-bg" style={{ background: `linear-gradient(135deg, ${colors[index % colors.length]}, ${colors[(index+2) % colors.length]})` }} />
      <div className="project-placeholder">{project.icon}</div>
      <div className="project-card-overlay" />
      <div className="project-arrow">↗</div>
      <div className="project-content">
        <div className={`project-status${project.status === "Ongoing" ? " ongoing" : project.status === "Upcoming" ? " upcoming" : ""}`}>{project.status}</div>
        <div className="project-name">{project.name}</div>
        <div className="project-type">{project.type} · {project.location}</div>
      </div>
    </div>
  );
}

// ─── PROJECTS PAGE ──────────────────────────────────────────────────────────

function ProjectsPage({ setPage, setSelectedProject }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Residential", "Commercial", "Ongoing", "Upcoming"];
  const filtered = filter === "All" ? PROJECTS :
    filter === "Ongoing" ? PROJECTS.filter(p => p.status === "Ongoing") :
    filter === "Upcoming" ? PROJECTS.filter(p => p.status === "Upcoming") :
    PROJECTS.filter(p => p.type.includes(filter));

  return (
    <div style={{ paddingTop: "80px" }}>
      <section className="section" style={{ paddingBottom: "2rem" }}>
        <div className="section-inner">
          <div className="section-eyebrow">Portfolio</div>
          <h1 className="section-title">Our <em>Projects</em></h1>
          <p className="section-body">From intimate residential communities to landmark commercial developments — each Govind Developers project is a testament to quality and vision.</p>
          <div className="projects-filter" style={{ marginTop: "2.5rem" }}>
            {filters.map(f => <button key={f} className={`filter-btn${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
        </div>
      </section>
      <section className="section projects-section" style={{ paddingTop: "0" }}>
        <div className="section-inner">
          <div className="projects-grid">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onClick={() => { setSelectedProject(p); setPage("project-detail"); window.scrollTo({top:0}); }} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── PROJECT DETAIL ──────────────────────────────────────────────────────────

function ProjectDetailPage({ project, setPage }) {
  const [openSpec, setOpenSpec] = useState(null);
  const specs = [
    { title: "Configuration", body: project.highlights.join(" · ") },
    { title: "Location & Connectivity", body: `Strategically located at ${project.location}, with excellent connectivity to major highways, IT hubs, schools, and hospitals.` },
    { title: "Construction Quality", body: "RCC framed structure, anti-skid ceramic flooring, premium branded fittings, POP finish walls, and modular kitchen provision." },
    { title: "Legal & RERA", body: "RERA registered project. All approvals in place. Clear title. Home loans available from leading banks including SBI, HDFC, ICICI." },
  ];
  return (
    <div className="project-detail" style={{ paddingTop: "80px" }}>
      <div className="project-detail-hero">
        <div className="project-detail-hero-bg">{project.icon}</div>
        <div className="project-detail-hero-overlay" />
        <div className="project-detail-hero-content">
          <div className={`project-detail-status${project.status==="Ongoing"?" ongoing":project.status==="Upcoming"?" upcoming":""}`}>{project.status}</div>
          <h1 className="project-detail-name">{project.name}</h1>
          <p className="project-detail-location">📍 {project.location}</p>
        </div>
      </div>
      <div className="project-detail-body">
        <span className="back-btn" onClick={() => { setPage("projects"); window.scrollTo({top:0}); }}>← Back to Projects</span>
        <div className="project-detail-grid">
          <div>
            <div className="section-eyebrow">About the Project</div>
            <h2 className="section-title" style={{ fontSize: "2rem" }}>{project.name}</h2>
            <p style={{ fontFamily: "var(--sans)", fontSize: "0.9rem", color: "var(--charcoal-mid)", lineHeight: "1.9", marginBottom: "2rem" }}>{project.desc}</p>
            <div className="project-highlights">
              {project.highlights.map(h => (
                <div className="highlight-item" key={h}><div className="highlight-val">✓</div><div className="highlight-label">{h}</div></div>
              ))}
            </div>
            <div className="section-eyebrow" style={{ marginTop: "2.5rem" }}>Amenities</div>
            <div className="amenities-grid">
              {project.amenities.map(a => {
                const [ic, ...rest] = a.split(" ");
                return <div className="amenity-item" key={a}><span className="amenity-icon">{ic}</span><span className="amenity-name">{rest.join(" ")}</span></div>;
              })}
            </div>
            <div className="section-eyebrow" style={{ marginTop: "2.5rem" }}>Specifications</div>
            <div style={{ marginTop: "1rem" }}>
              {specs.map((s, i) => (
                <div className="accordion-item" key={s.title}>
                  <div className="accordion-header" onClick={() => setOpenSpec(openSpec === i ? null : i)}>
                    <span className="accordion-title">{s.title}</span>
                    <span style={{ color: "var(--gold)", fontFamily: "var(--sans)", fontSize: "1.2rem" }}>{openSpec === i ? "−" : "+"}</span>
                  </div>
                  {openSpec === i && <div className="accordion-body">{s.body}</div>}
                </div>
              ))}
            </div>
            <div style={{ marginTop: "2.5rem", padding: "2rem", background: "var(--ivory-dark)", borderLeft: "3px solid var(--gold)" }}>
              <div className="section-eyebrow">Location</div>
              <div style={{ height: "240px", background: "var(--white)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--charcoal-mid)", fontFamily: "var(--sans)", fontSize: "0.8rem", border: "1px solid var(--gold-pale)" }}>
                📍 Google Maps embed — {project.location}
              </div>
            </div>
          </div>
          <div>
            <div className="inquiry-card">
              <div className="inquiry-card-title">Enquire About<br />{project.name}</div>
              <div className="inquiry-card-sub">Our team will reach out within 2 hours</div>
              <InquiryForm dark projectName={project.name} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HOTEL PAGE ──────────────────────────────────────────────────────────────

function HotelPage({ setPage }) {
  const SERVICES = [
    { icon: "🍽️", name: "Fine Dining Restaurant", desc: "An exquisite culinary journey — Indian, Continental, and signature specialties crafted by seasoned chefs in an elegant setting." },
    { icon: "🎊", name: "Grand Banquet Hall", desc: "Our ballroom accommodates 800+ guests with state-of-the-art AV, premium décor packages, and dedicated event management." },
    { icon: "💍", name: "Dream Weddings", desc: "From intimate gatherings to grand celebrations — our 2-acre venue and experienced team transform your vision into perfection." },
    { icon: "🤝", name: "Corporate Events", desc: "Professional conference setups, product launches, team dinners, and award ceremonies with full event management support." },
    { icon: "🥂", name: "Premium Bar", desc: "An extensive selection of international spirits, cocktails, and wines — the perfect setting for pre-event celebrations." },
    { icon: "🌿", name: "Outdoor Venue", desc: "2 acres of beautifully landscaped outdoor space for open-air events, garden parties, and sunset ceremonies." },
  ];
  return (
    <div className="hotel-page" style={{ paddingTop: "80px" }}>
      <div className="hotel-page-hero">
        <div className="hotel-page-hero-bg">🏨</div>
        <div className="hotel-page-hero-overlay" />
        <div style={{ position: "relative", zIndex: 2, padding: "3rem 5vw", maxWidth: "1200px", width: "100%", margin: "0 auto" }}>
          <div className="section-eyebrow" style={{ color: "var(--gold)" }}>Established 1998</div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2.4rem,6vw,4.5rem)", fontWeight: 300, color: "#fff", lineHeight: 1.1, marginBottom: "1rem" }}>Govind Garden Hotel</h1>
          <p style={{ fontFamily: "var(--sans)", fontSize: "0.95rem", color: "rgba(255,255,255,0.6)", maxWidth: "520px", lineHeight: 1.8 }}>PCMC's premier destination for fine dining, grand celebrations, and corporate events since 1998.</p>
        </div>
      </div>
      <section className="section">
        <div className="section-inner">
          <div className="section-eyebrow">Venue Highlights</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "2rem", margin: "2rem 0 3rem" }}>
            {[["800+","Guest Capacity"],["2 Acres","Venue Space"],["25+","Years of Excellence"]].map(([v,l]) => (
              <div key={l} style={{ textAlign: "center", padding: "2rem", background: "var(--white)", borderBottom: "3px solid var(--gold)" }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", fontWeight: 300, color: "var(--gold)" }}>{v}</div>
                <div style={{ fontFamily: "var(--sans)", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--charcoal-mid)", marginTop: "0.4rem" }}>{l}</div>
              </div>
            ))}
          </div>
          <div className="section-eyebrow" style={{ marginBottom: "1rem" }}>Our Services</div>
          <div className="hotel-services-grid">
            {SERVICES.map(s => (
              <div className="hotel-service-card" key={s.name}>
                <div className="hotel-service-icon">{s.icon}</div>
                <div className="hotel-service-name">{s.name}</div>
                <div className="hotel-service-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section contact-section" style={{ paddingTop: "5rem" }}>
        <div className="section-inner">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem" }}>
            <div>
              <div className="hotel-eyebrow">Book Your Event</div>
              <h2 className="hotel-title" style={{ color: "var(--white)" }}>Let's Create<br />Something <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Extraordinary</em></h2>
              <p className="hotel-body">Whether it's an intimate family celebration or a 800-guest gala — our dedicated events team is here to bring your vision to life. Get in touch and we'll be with you in 2 hours.</p>
              <div className="contact-detail"><div className="contact-detail-icon">📞</div><div><div className="contact-detail-label">Call Us</div><div className="contact-detail-value">+91 XX XXXX XXXX</div></div></div>
              <div className="contact-detail"><div className="contact-detail-icon">📍</div><div><div className="contact-detail-label">Location</div><div className="contact-detail-value">Govind Garden Hotel, PCMC, Pune</div></div></div>
              <div className="contact-detail"><div className="contact-detail-icon">⏰</div><div><div className="contact-detail-label">Venue Hours</div><div className="contact-detail-value">Open Daily · 11 AM – 11 PM</div></div></div>
            </div>
            <div>
              <InquiryForm dark subject="Hotel & Banquet Inquiry" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── DEVELOPERS PAGE ─────────────────────────────────────────────────────────

function DevelopersPage({ setPage, setSelectedProject }) {
  return (
    <div style={{ paddingTop: "80px" }}>
      <section className="section" style={{ background: "var(--charcoal)", paddingBottom: "5rem" }}>
        <div className="section-inner">
          <div className="hotel-eyebrow">Real Estate · Since 2012</div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2.2rem,5vw,4rem)", fontWeight: 300, color: "#fff", lineHeight: 1.15, marginBottom: "1.5rem" }}>Govind <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Developers</em></h1>
          <p style={{ fontFamily: "var(--sans)", fontSize: "0.9rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.9, maxWidth: "580px", marginBottom: "3rem" }}>Premium residential and commercial developments across PCMC and Pune — built on a foundation of honesty, quality, and long-term relationships.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "2px" }}>
            {[["14+","Years Experience"],["50L+ Sq Ft","Delivered"],["1500+","Families Served"],["10+","Locations"]].map(([v,l]) => (
              <div key={l} style={{ padding: "2rem", borderTop: "2px solid rgba(184,146,74,0.3)" }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: "2.2rem", fontWeight: 300, color: "var(--gold-light)", marginBottom: "0.4rem" }}>{v}</div>
                <div style={{ fontFamily: "var(--sans)", fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section projects-section">
        <div className="section-inner">
          <div className="section-eyebrow">Complete Portfolio</div>
          <h2 className="section-title">All <em>Projects</em></h2>
          <div className="projects-grid" style={{ marginTop: "2.5rem" }}>
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onClick={() => { setSelectedProject(p); setPage("project-detail"); window.scrollTo({top:0}); }} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── CONTACT PAGE ────────────────────────────────────────────────────────────

function ContactPage() {
  return (
    <div style={{ paddingTop: "80px" }}>
      <section className="section contact-section">
        <div className="section-inner">
          <div className="contact-grid">
            <div className="contact-info">
              <div className="hotel-eyebrow">Get In Touch</div>
              <h1 className="contact-title">Let's Start a<br /><em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Conversation</em></h1>
              <p className="contact-body">Whether you're looking for your dream home, a commercial investment, or planning your next grand event — the Govind Group team is ready to assist you.</p>
              {[["📍","Our Address","Govind Group LLP, PCMC, Pune, Maharashtra – 411018"],["📞","Phone","+91 XX XXXX XXXX"],["✉️","Email","info@govindgroup.in"],["⏰","Office Hours","Monday – Saturday · 10 AM – 7 PM"]].map(([i,l,v]) => (
                <div className="contact-detail" key={l}>
                  <div className="contact-detail-icon">{i}</div>
                  <div><div className="contact-detail-label">{l}</div><div className="contact-detail-value">{v}</div></div>
                </div>
              ))}
              <div style={{ marginTop: "2.5rem", padding: "2rem", background: "rgba(184,146,74,0.08)", borderLeft: "2px solid var(--gold)" }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontStyle: "italic", color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>"We believe in long-term relationships, not just transactions. Every customer is family."</div>
                <div style={{ fontFamily: "var(--sans)", fontSize: "0.7rem", color: "var(--gold)", marginTop: "0.8rem", letterSpacing: "0.12em" }}>— Govind Group LLP</div>
              </div>
            </div>
            <div>
              <InquiryForm dark subject="General Inquiry" />
            </div>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "4rem", paddingBottom: "4rem" }}>
        <div className="section-inner">
          <div style={{ height: "300px", background: "var(--white)", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--gold-pale)", color: "var(--charcoal-mid)", fontFamily: "var(--sans)", fontSize: "0.82rem" }}>
            📍 Google Maps — Govind Group LLP, PCMC, Pune
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── INQUIRY FORM ────────────────────────────────────────────────────────────

function InquiryForm({ dark, projectName, subject }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", interest: "", message: "" });
  const h = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  if (submitted) return (
    <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
      <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✓</div>
      <div style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", color: dark ? "#fff" : "var(--charcoal)", marginBottom: "0.5rem" }}>Thank You</div>
      <div style={{ fontFamily: "var(--sans)", fontSize: "0.78rem", color: dark ? "rgba(255,255,255,0.45)" : "var(--charcoal-mid)" }}>Our team will contact you within 2 hours.</div>
    </div>
  );
  return (
    <div>
      <div className="form-row">
        <div className="form-field"><label className="form-label">Full Name</label><input className="form-input" placeholder="Your Name" value={form.name} onChange={h("name")} /></div>
        <div className="form-field"><label className="form-label">Phone</label><input className="form-input" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={h("phone")} /></div>
      </div>
      <div className="form-field"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={h("email")} /></div>
      <div className="form-field">
        <label className="form-label">Interested In</label>
        <select className="form-select" value={form.interest} onChange={h("interest")}>
          <option value="">Select...</option>
          {projectName ? <option value={projectName}>{projectName}</option> : null}
          <option value="residential">Residential Project</option>
          <option value="commercial">Commercial Space</option>
          <option value="banquet">Banquet / Event Booking</option>
          <option value="hotel">Fine Dining / Hotel</option>
          <option value="brochure">Download Brochure</option>
          <option value="other">General Inquiry</option>
        </select>
      </div>
      <div className="form-field"><label className="form-label">Message (Optional)</label><textarea className="form-textarea" rows={3} placeholder="Tell us more..." value={form.message} onChange={h("message")} /></div>
      <button className="btn-gold" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }} onClick={() => { if (form.name && form.phone) setSubmitted(true); }}>
        Submit Enquiry →
      </button>
      <div style={{ fontFamily: "var(--sans)", fontSize: "0.62rem", color: dark ? "rgba(255,255,255,0.2)" : "var(--charcoal-mid)", marginTop: "0.8rem", textAlign: "center" }}>🔒 Your details are safe with us. No spam ever.</div>
    </div>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer({ setPage }) {
  const go = p => { setPage(p); window.scrollTo({ top: 0 }); };
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand-name">Govind Group LLP</div>
            <div className="footer-brand-sub">Est. 1998 · PCMC, Pune</div>
            <div className="footer-brand-desc">A family-owned premium business group — trusted by over 1500 families across Pune and PCMC for real estate and hospitality excellence.</div>
            <span className="footer-divider" />
            <div style={{ fontFamily: "var(--sans)", fontSize: "0.7rem", color: "rgba(255,255,255,0.2)", lineHeight: 1.6 }}>RERA Registered · MahaRERA No. P52100XXXXX</div>
          </div>
          <div>
            <div className="footer-col-title">Govind Developers</div>
            <ul className="footer-links">
              {PROJECTS.slice(0,5).map(p => <li key={p.id}><a onClick={() => go("developers")}>{p.name}</a></li>)}
              <li><a onClick={() => go("projects")}>View All Projects</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Govind Garden Hotel</div>
            <ul className="footer-links">
              {["Fine Dining","Banquet Hall","Weddings","Corporate Events","Bar & Lounge","Book Event"].map(l => <li key={l}><a onClick={() => go("hotel")}>{l}</a></li>)}
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
              {[["Our Legacy","home"],["Projects","projects"],["Hotel & Events","hotel"],["Contact Us","contact"]].map(([l,p]) => <li key={l}><a onClick={() => go(p)}>{l}</a></li>)}
            </ul>
            <div style={{ marginTop: "2rem" }}>
              <div className="footer-col-title">Connect</div>
              <div style={{ display: "flex", gap: "0.6rem", marginTop: "0.5rem" }}>
                {["📘","📸","▶️","💼"].map((ic,i) => (
                  <div key={i} style={{ width: 32, height: 32, border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "0.9rem", transition: "border-color 0.3s" }}>{ic}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© 2024 Govind Group LLP. All rights reserved. PCMC, Pune, Maharashtra.</div>
          <div className="footer-rera">All images are for representational purposes. T&C Apply.</div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage setPage={setPage} setSelectedProject={setSelectedProject} />;
      case "developers": return <DevelopersPage setPage={setPage} setSelectedProject={setSelectedProject} />;
      case "hotel": return <HotelPage setPage={setPage} />;
      case "projects": return <ProjectsPage setPage={setPage} setSelectedProject={setSelectedProject} />;
      case "project-detail": return selectedProject ? <ProjectDetailPage project={selectedProject} setPage={setPage} /> : null;
      case "contact": return <ContactPage />;
      default: return <HomePage setPage={setPage} setSelectedProject={setSelectedProject} />;
    }
  };

  return (
    <>
      <style>{STYLE}</style>
      <Nav page={page} setPage={setPage} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <main>{renderPage()}</main>
      <Footer setPage={setPage} />
      <FloatingCTAs setPage={setPage} />
    </>
  );
}
