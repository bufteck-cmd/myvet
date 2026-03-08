@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Nunito+Sans:ital,wght@0,300;0,400;0,600;1,400&display=swap');

/* ══════════════════════════════════════════
   MYVET.UZ — Design System v2
   Brand: #14266e navy | Playful & Safe
   Mobile-first
══════════════════════════════════════════ */

:root {
  --brand:         #14266e;
  --brand-mid:     #1c35a0;
  --brand-light:   #2e52cc;
  --brand-pale:    #eef1fb;
  --brand-pale2:   #dde3f8;

  --accent:        #f6a623;
  --accent-light:  #ffd375;
  --accent-coral:  #ff7b6b;
  --accent-mint:   #4ecdc4;

  --white:         #ffffff;
  --surface:       #f7f9ff;
  --border:        #e0e6f7;
  --text:          #1a1f36;
  --muted:         #6b7696;

  --grad-brand:    linear-gradient(135deg, #14266e 0%, #1c35a0 55%, #2e52cc 100%);
  --grad-warm:     linear-gradient(135deg, #f6a623 0%, #ff7b6b 100%);
  --grad-card:     linear-gradient(160deg, #ffffff 0%, #f0f4ff 100%);
  --grad-soft:     linear-gradient(135deg, #eef1fb 0%, #dde3f8 100%);

  --shadow-xs:     0 1px 4px rgba(20,38,110,.08);
  --shadow-sm:     0 2px 12px rgba(20,38,110,.10);
  --shadow-md:     0 6px 24px rgba(20,38,110,.14);
  --shadow-lg:     0 16px 48px rgba(20,38,110,.18);

  --r-sm:  8px;
  --r-md:  16px;
  --r-lg:  24px;
  --r-xl:  36px;
  --r-pill:100px;

  --transition: .22s cubic-bezier(.4,0,.2,1);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: 'Nunito', 'Nunito Sans', system-ui, sans-serif;
  background: var(--surface);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
}
img { max-width: 100%; display: block; }
a { color: var(--brand-light); text-decoration: none; transition: color var(--transition); }
a:hover { color: var(--brand); }

/* ═══ NAVBAR ═══════════════════════════════════ */
.navbar {
  background: var(--brand) !important;
  padding: .75rem 0;
  box-shadow: 0 2px 20px rgba(20,38,110,.25);
}
.navbar-brand {
  font-size: 1.55rem !important;
  font-weight: 900 !important;
  color: #fff !important;
  display: flex;
  align-items: center;
  gap: .4rem;
  letter-spacing: -.01em;
  font-family: 'Nunito', sans-serif !important;
}
.navbar-brand .paw-icon {
  font-size: 1.2rem;
  animation: wobble 3s ease-in-out infinite;
}
@keyframes wobble {
  0%,100% { transform: rotate(0deg); }
  25%      { transform: rotate(-10deg); }
  75%      { transform: rotate(10deg); }
}
.nav-link {
  font-weight: 700 !important;
  font-size: .93rem !important;
  color: rgba(255,255,255,.82) !important;
  padding: .45rem 1rem !important;
  border-radius: var(--r-pill);
  transition: background var(--transition), color var(--transition);
}
.nav-link:hover, .nav-link.active {
  color: #fff !important;
  background: rgba(255,255,255,.15);
}
.navbar-toggler {
  border: 1.5px solid rgba(255,255,255,.4) !important;
  border-radius: var(--r-sm) !important;
}
.navbar-toggler:focus { box-shadow: none !important; }

/* ═══ HERO ═══════════════════════════════════ */
.mv-hero {
  background: var(--grad-brand);
  padding: 3rem 0 0;
  position: relative;
  overflow: hidden;
}
.mv-hero::before {
  content: '🐾';
  position: absolute;
  font-size: 14rem;
  opacity: .04;
  top: -2rem; right: -1rem;
  pointer-events: none;
  transform: rotate(20deg);
}
.mv-hero::after {
  content: '🐾';
  position: absolute;
  font-size: 7rem;
  opacity: .04;
  bottom: 3rem; left: 1rem;
  pointer-events: none;
  transform: rotate(-15deg);
}
.mv-hero__inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: end;
  position: relative; z-index: 1;
}
@media (min-width: 768px) {
  .mv-hero__inner { grid-template-columns: 1fr 1fr; }
}
.mv-hero__badge {
  display: inline-flex;
  align-items: center;
  gap: .5rem;
  background: rgba(255,255,255,.14);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.22);
  color: #fff;
  font-size: .78rem;
  font-weight: 800;
  letter-spacing: .1em;
  text-transform: uppercase;
  padding: .35rem 1rem;
  border-radius: var(--r-pill);
  margin-bottom: 1rem;
}
.mv-hero__dot {
  width: 8px; height: 8px;
  background: var(--accent);
  border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse {
  0%,100% { transform:scale(1); opacity:1; }
  50%      { transform:scale(1.5); opacity:.7; }
}
.mv-hero__title {
  font-size: clamp(2.1rem, 5vw, 3.2rem);
  font-weight: 900;
  color: #fff;
  line-height: 1.15;
  margin-bottom: .85rem;
  letter-spacing: -.02em;
}
.mv-hero__title span { color: var(--accent-light); }
.mv-hero__sub {
  font-size: 1.05rem;
  color: rgba(255,255,255,.78);
  line-height: 1.7;
  margin-bottom: 2rem;
  max-width: 440px;
}
.mv-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: .75rem;
  margin-bottom: 2.5rem;
}
.btn-hero-primary {
  display: inline-flex; align-items: center; gap: .5rem;
  background: var(--accent);
  color: var(--brand) !important;
  font-weight: 800; font-size: 1rem;
  padding: .8rem 1.8rem; border-radius: var(--r-pill);
  box-shadow: 0 4px 20px rgba(246,166,35,.4);
  transition: transform var(--transition), box-shadow var(--transition), background var(--transition);
}
.btn-hero-primary:hover {
  background: var(--accent-light); color: var(--brand) !important;
  transform: translateY(-2px); box-shadow: 0 8px 30px rgba(246,166,35,.55);
}
.btn-hero-ghost {
  display: inline-flex; align-items: center; gap: .5rem;
  background: rgba(255,255,255,.12);
  color: #fff !important; font-weight: 700; font-size: 1rem;
  padding: .8rem 1.8rem; border-radius: var(--r-pill);
  border: 1.5px solid rgba(255,255,255,.3);
  transition: background var(--transition), transform var(--transition);
}
.btn-hero-ghost:hover {
  background: rgba(255,255,255,.22); color: #fff !important;
  transform: translateY(-2px);
}

/* hero image stack */
.mv-hero__imgs {
  display: flex; gap: .75rem; align-items: flex-end;
}
.mv-hero__img-main {
  flex: 2;
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}
.mv-hero__img-main img { width: 100%; height: 300px; object-fit: cover; }
.mv-hero__img-side {
  flex: 1;
  display: flex; flex-direction: column; gap: .75rem;
}
.mv-hero__img-side > div {
  border-radius: var(--r-md) var(--r-md) 0 0;
  overflow: hidden;
  box-shadow: var(--shadow-md);
}
.mv-hero__img-side img { width: 100%; height: 118px; object-fit: cover; }

@media (max-width: 767px) {
  .mv-hero__imgs { display: none; }
}

/* wave */
.mv-hero__wave { display: block; width: 100%; margin-bottom: -2px; }

/* ═══ STATS BAR ═══════════════════════════════════ */
.mv-stats {
  background: var(--white);
  border-bottom: 1px solid var(--border);
  padding: 1.25rem 0;
}
.mv-stats__inner {
  display: flex; flex-wrap: wrap;
  justify-content: space-around; gap: 1.25rem;
}
.mv-stat { display: flex; align-items: center; gap: .65rem; }
.mv-stat__icon { font-size: 1.6rem; }
.mv-stat__num { font-size: 1.35rem; font-weight: 900; color: var(--brand); line-height: 1; }
.mv-stat__label { font-size: .75rem; color: var(--muted); font-weight: 700; text-transform: uppercase; letter-spacing: .05em; }

/* ═══ SECTIONS ═══════════════════════════════════ */
.mv-section { padding: 3.5rem 0; }
.mv-section--alt { background: var(--white); }

.mv-section__tag {
  display: inline-block;
  background: var(--brand-pale);
  color: var(--brand);
  font-size: .72rem; font-weight: 800;
  letter-spacing: .12em; text-transform: uppercase;
  padding: .3rem .9rem; border-radius: var(--r-pill);
  margin-bottom: .75rem;
}
.mv-section__title {
  font-size: clamp(1.6rem, 3vw, 2.3rem);
  font-weight: 900; color: var(--brand);
  line-height: 1.2; margin-bottom: .5rem;
  letter-spacing: -.02em;
}
.mv-section__lead {
  font-size: 1rem; color: var(--muted);
  max-width: 560px; margin-bottom: 2.25rem;
  line-height: 1.7;
}

/* ═══ FEATURE CARDS ═══════════════════════════════════ */
.mv-cards-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}
@media (min-width: 576px) { .mv-cards-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 992px) { .mv-cards-grid { grid-template-columns: repeat(3, 1fr); } }

.mv-card {
  background: var(--grad-card);
  border: 1.5px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.75rem;
  box-shadow: var(--shadow-xs);
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
  position: relative; overflow: hidden;
}
.mv-card::before {
  content: '';
  position: absolute; top: 0; left: 0;
  width: 100%; height: 4px;
  background: var(--grad-brand);
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  opacity: 0;
  transition: opacity var(--transition);
}
.mv-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); border-color: var(--brand-pale2); }
.mv-card:hover::before { opacity: 1; }
.mv-card__emoji { font-size: 2.4rem; margin-bottom: 1rem; display: block; }
.mv-card__title { font-size: 1.02rem; font-weight: 800; color: var(--brand); margin-bottom: .45rem; }
.mv-card__text { font-size: .88rem; color: var(--muted); line-height: 1.65; }

/* ═══ QUOTE CARD ═══════════════════════════════════ */
.mv-quote-card {
  background: var(--grad-brand);
  border-radius: var(--r-xl);
  padding: 2.5rem;
  position: relative; overflow: hidden;
  color: #fff;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}
@media (min-width: 768px) {
  .mv-quote-card { grid-template-columns: 1fr 1fr; align-items: center; }
}
.mv-quote-card::before {
  content: '"';
  position: absolute; top: -2rem; left: 1rem;
  font-size: 14rem; color: rgba(255,255,255,.05);
  line-height: 1; pointer-events: none;
  font-family: Georgia, serif;
}
.mv-quote__paw { font-size: 2.2rem; display: block; margin-bottom: .85rem; }
.mv-quote__text {
  font-size: 1.05rem; line-height: 1.8;
  font-style: italic; color: rgba(255,255,255,.9);
  margin-bottom: 1rem; position: relative;
}
.mv-quote__author { font-weight: 800; color: var(--accent-light); font-size: .9rem; }
.mv-quote__cta {
  display: inline-flex; align-items: center; gap: .5rem;
  background: var(--accent); color: var(--brand) !important;
  font-weight: 800; font-size: 1rem;
  padding: .85rem 2rem; border-radius: var(--r-pill);
  box-shadow: 0 4px 20px rgba(246,166,35,.4);
  transition: transform var(--transition), box-shadow var(--transition);
  align-self: start;
}
.mv-quote__cta:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(246,166,35,.55); }

/* ═══ CAROUSEL ═══════════════════════════════════ */
.mv-carousel-wrap { border-radius: var(--r-xl); overflow: hidden; box-shadow: var(--shadow-lg); }
.mv-carousel-wrap .carousel-item img { height: 360px; object-fit: cover; width: 100%; }
@media (max-width: 576px) { .mv-carousel-wrap .carousel-item img { height: 220px; } }

/* ═══ CONTACT CARDS ═══════════════════════════════════ */
.mv-contact-grid {
  display: grid; grid-template-columns: 1fr; gap: 1.25rem;
}
@media (min-width: 640px)  { .mv-contact-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .mv-contact-grid { grid-template-columns: repeat(4, 1fr); } }

.mv-contact-card {
  background: var(--white); border: 1.5px solid var(--border);
  border-radius: var(--r-lg); padding: 1.5rem;
  box-shadow: var(--shadow-xs);
  transition: box-shadow var(--transition), transform var(--transition);
}
.mv-contact-card:hover { box-shadow: var(--shadow-md); transform: translateY(-3px); }
.mv-contact-card__header { display: flex; align-items: center; gap: .65rem; margin-bottom: 1rem; }
.mv-contact-card__icon {
  width: 42px; height: 42px;
  background: var(--grad-brand);
  border-radius: var(--r-sm);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.2rem; flex-shrink: 0;
}
.mv-contact-card__title { font-weight: 800; font-size: .95rem; color: var(--brand); }
.mv-contact-card__body { font-size: .88rem; color: var(--muted); line-height: 1.7; }

/* chips */
.mv-chip {
  display: inline-flex; align-items: center; gap: .35rem;
  background: var(--brand-pale); color: var(--brand) !important;
  font-weight: 700; font-size: .82rem;
  padding: .35rem .9rem; border-radius: var(--r-pill);
  transition: background var(--transition), color var(--transition); margin: .2rem;
}
.mv-chip:hover { background: var(--brand); color: #fff !important; }

/* phone button */
.mv-phone-btn {
  display: flex; align-items: center; justify-content: center; gap: .5rem;
  background: var(--grad-brand); color: #fff !important;
  font-weight: 800; font-size: .93rem;
  padding: .7rem 1.25rem; border-radius: var(--r-pill);
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition), box-shadow var(--transition);
  margin-top: .85rem; width: 100%;
}
.mv-phone-btn:hover { color: #fff !important; transform: translateY(-2px); box-shadow: var(--shadow-md); }

/* license */
.mv-license-img {
  border-radius: var(--r-md); border: 2px solid var(--border);
  transition: transform var(--transition); width: 100%;
}
.mv-license-img:hover { transform: scale(1.02); }

/* ═══ PRICE TABLE ═══════════════════════════════════ */
.mv-price-sticky {
  position: sticky; top: 56px; z-index: 100;
  background: var(--white); padding: .75rem 0;
  border-bottom: 1px solid var(--border);
  margin-bottom: 1.5rem;
}
.mv-price-notice {
  background: linear-gradient(135deg, #c0392b, #e74c3c);
  color: #fff; border-radius: var(--r-md);
  padding: .75rem 1.25rem;
  font-weight: 700; font-size: .9rem;
  margin-bottom: 1rem;
  display: flex; align-items: center; gap: .5rem;
}
.mv-price-header-row th {
  background: var(--grad-brand) !important;
  color: #fff !important; font-weight: 800;
  font-size: .9rem; letter-spacing: .03em;
  padding: .85rem 1rem !important; border: none !important;
}
.mv-price-group td {
  background: var(--brand-pale) !important;
  color: var(--brand) !important; font-weight: 700;
  font-size: .87rem; padding: .55rem 1rem !important;
}
.mv-price-subrow td {
  font-size: .85rem; color: var(--muted);
  padding-left: 2.5rem !important;
  border-top: 1px dashed var(--border) !important;
}
tbody tr:hover td { background: var(--brand-pale) !important; transition: background .15s; }

/* ═══ LOGIN ═══════════════════════════════════ */
.mv-login-wrap {
  min-height: 65vh; display: flex;
  align-items: center; justify-content: center;
  padding: 3rem 1rem;
}
.mv-login-card {
  background: var(--white); border: 1.5px solid var(--border);
  border-radius: var(--r-xl); padding: 2.5rem;
  box-shadow: var(--shadow-md); width: 100%; max-width: 420px;
}
.mv-login-card__top { text-align: center; margin-bottom: 2rem; }
.mv-login-card__paw { font-size: 3rem; display: block; margin-bottom: .5rem; }
.mv-login-card__title { font-size: 1.6rem; font-weight: 900; color: var(--brand); }
.mv-login-card__sub { font-size: .88rem; color: var(--muted); margin-top: .35rem; }
.mv-form-group { margin-bottom: 1.25rem; }
.mv-form-label { font-weight: 700; font-size: .87rem; color: var(--brand); margin-bottom: .4rem; display: block; }
.mv-form-input {
  width: 100%; border: 1.5px solid var(--border);
  border-radius: var(--r-md); padding: .7rem 1rem;
  font-family: 'Nunito', sans-serif; font-size: .95rem;
  color: var(--text); background: var(--surface);
  transition: border-color var(--transition), box-shadow var(--transition);
  outline: none;
}
.mv-form-input:focus { border-color: var(--brand-light); box-shadow: 0 0 0 3px rgba(46,82,204,.15); }
.mv-btn-submit {
  width: 100%; background: var(--grad-brand);
  color: #fff; border: none; border-radius: var(--r-pill);
  padding: .85rem 1.5rem;
  font-family: 'Nunito', sans-serif; font-size: 1rem; font-weight: 800;
  cursor: pointer; transition: transform var(--transition), box-shadow var(--transition);
  box-shadow: var(--shadow-sm); margin-top: .5rem;
}
.mv-btn-submit:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }

/* ═══ FOOTER ═══════════════════════════════════ */
.mv-footer {
  background: var(--brand); padding: 2rem 0 1.5rem;
  border-top: 3px solid var(--accent);
}
.mv-footer__inner {
  display: flex; flex-wrap: wrap;
  align-items: center; justify-content: space-between; gap: 1rem;
}
.mv-footer__brand { font-size: 1.3rem; font-weight: 900; color: #fff; display: flex; align-items: center; gap: .4rem; }
.mv-footer__copy { font-size: .82rem; color: rgba(255,255,255,.5); }
.mv-footer__link { color: rgba(255,255,255,.7) !important; font-weight: 600; font-size: .88rem; transition: color var(--transition); }
.mv-footer__link:hover { color: var(--accent-light) !important; }
