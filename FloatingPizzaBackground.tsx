@import url("https://fonts.googleapis.com/css2?family=Rammetto+One&family=Carter+One&family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap");
@import "tailwindcss";

/* ─────────────────────────────────────────────────
   ICCO Pizza Catering – Global Design System
   Theme: White/Light matching icco.co.uk
   Brand: Red #EA1D25 · Green #248F44 · Black #0D0D0D
───────────────────────────────────────────────── */

:root {
  /* Brand Colors – matching icco.co.uk exactly */
  --pizza-red:        #EA1D25;
  --pizza-red-dark:   #B01219;
  --pizza-red-light:  #F04048;
  --pizza-green:      #248F44;
  --cheese-yellow:    #F5C518;
  --cream:            #FAFAF8;
  --cream-dark:       #F2F0EC;
  --charcoal:         #0D0D0D;
  --charcoal-mid:     #1A1A1A;
  --charcoal-light:   #3D3D3D;
  --smoke:            #5A5A5A;
  --ash:              #9A9A9A;

  /* Light Theme Tokens */
  --bg-primary:          #FFFFFF;
  --bg-secondary:        #F7F7F5;
  --bg-tertiary:         #EEEDE9;
  --text-primary:        #0D0D0D;
  --text-secondary:      #3D3D3D;
  --text-muted:          #6B6B6B;
  --border-color:        rgba(0, 0, 0, 0.08);
  --border-color-strong: rgba(0, 0, 0, 0.14);

  /* Fonts */
  --font-display: "Rammetto One", "Carter One", cursive;
  --font-accent:  "Carter One", cursive;
  --font-body:    "Montserrat", -apple-system, BlinkMacSystemFont, sans-serif;

  /* Spacing */
  --section-py:    6rem;
  --container-px:  clamp(1rem, 5vw, 5rem);

  /* Shadows */
  --shadow-glow-red:    0 0 40px rgba(234, 29, 37, 0.18);
  --shadow-card:        0 4px 24px rgba(0, 0, 0, 0.07);
  --shadow-card-hover:  0 16px 48px rgba(0, 0, 0, 0.14);

  /* Transitions */
  --transition-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --transition-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --duration-fast:     150ms;
  --duration-base:     280ms;
  --duration-slow:     550ms;

  /* Z-index */
  --z-nav: 9999;
}

/* ── Reset & Base ── */
*, *::before, *::after { box-sizing: border-box; }

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
  max-width: 100vw;
}

body {
  margin: 0;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.65;
  overflow-x: hidden;
  max-width: 100vw;
}

/* ── Cursor pointer on all interactive elements ── */
button,
a,
[role="button"],
input[type="range"],
input[type="submit"],
label[for],
select,
summary {
  cursor: pointer;
}

/* ── Custom Scrollbar ── */
::-webkit-scrollbar       { width: 5px; }
::-webkit-scrollbar-track { background: var(--bg-secondary); }
::-webkit-scrollbar-thumb { background: var(--pizza-red); border-radius: 3px; }

/* ─────────────────────────────────────────────────
   TYPOGRAPHY
───────────────────────────────────────────────── */
.font-display {
  font-family: var(--font-display);
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1.1;
}
.font-accent {
  font-family: var(--font-accent);
  font-weight: 400;
  letter-spacing: 0.01em;
}
.font-body { font-family: var(--font-body); }

.text-gradient-red {
  background: linear-gradient(135deg, var(--pizza-red-light), var(--pizza-red), var(--pizza-red-dark));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.text-gradient-gold {
  background: linear-gradient(135deg, var(--cheese-yellow), #F0A500, #D4940A);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.text-gradient-green {
  background: linear-gradient(135deg, #2DBF58, var(--pizza-green), #1A6B33);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ─────────────────────────────────────────────────
   BUTTONS
───────────────────────────────────────────────── */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 2rem;
  background: var(--pizza-red);
  color: white;
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border: 2px solid var(--pizza-red);
  border-radius: 0;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all var(--duration-base) var(--transition-smooth);
  box-shadow: 4px 4px 0 var(--pizza-red-dark);
  text-decoration: none;
}
.btn-primary::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent);
  transform: translateX(-100%);
  transition: transform 0.5s;
}
.btn-primary:hover::after { transform: translateX(100%); }
.btn-primary:hover {
  background: var(--pizza-red-dark);
  border-color: var(--pizza-red-dark);
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 var(--pizza-red-dark);
}
.btn-primary:active { transform: translate(2px, 2px); box-shadow: 2px 2px 0 var(--pizza-red-dark); }

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 2rem;
  background: transparent;
  color: var(--pizza-red);
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border: 2px solid var(--pizza-red);
  border-radius: 0;
  cursor: pointer;
  transition: all var(--duration-base) var(--transition-smooth);
  box-shadow: 4px 4px 0 rgba(234,29,37,0.2);
}
.btn-secondary:hover {
  background: var(--pizza-red);
  color: white;
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0 rgba(234,29,37,0.3);
}

/* ─────────────────────────────────────────────────
   LAYOUT
───────────────────────────────────────────────── */
.section-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--container-px);
  width: 100%;
}

@media (max-width: 640px) {
  .section-container { padding: 0 1rem; }
}

/* ─────────────────────────────────────────────────
   ICCO THEME COMPONENTS
───────────────────────────────────────────────── */

/* Badge */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.9rem;
  background: var(--pizza-red);
  color: white;
  font-family: var(--font-body);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  border-radius: 0;
}

/* Divider */
.divider {
  width: 60px;
  height: 4px;
  background: var(--pizza-red);
  border-radius: 0;
}

/* Section alternating backgrounds */
.section-white  { background: #FFFFFF; }
.section-cream  { background: var(--bg-secondary); }
.section-red    { background: var(--pizza-red); color: white; }

/* Input */
.input-premium {
  background: #FFFFFF;
  border: 2px solid rgba(0,0,0,0.15);
  border-radius: 0;
  color: var(--text-primary);
  padding: 0.85rem 1.25rem 0.85rem 2.75rem;
  font-family: var(--font-body);
  font-size: 0.95rem;
  width: 100%;
  transition: border-color var(--duration-base);
  outline: none;
}
.input-premium::placeholder { color: #A0A0A0; }
.input-premium:focus { border-color: var(--pizza-red); }

/* ─────────────────────────────────────────────────
   ICCO-STYLE CARD HOVER
───────────────────────────────────────────────── */
.card-hover {
  transition: transform var(--duration-base) var(--transition-smooth),
              box-shadow var(--duration-base) var(--transition-smooth);
}
.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
}

/* ─────────────────────────────────────────────────
   ANIMATIONS
───────────────────────────────────────────────── */
@keyframes float {
  0%,100% { transform: translateY(0px) rotate(0deg); }
  33%      { transform: translateY(-14px) rotate(2deg); }
  66%      { transform: translateY(-7px) rotate(-2deg); }
}
@keyframes float-alt {
  0%,100% { transform: translateY(0px); }
  50%     { transform: translateY(-18px) rotate(4deg); }
}
@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
@keyframes marquee {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes bounce-subtle {
  0%,100% { transform: translateY(0); }
  50%     { transform: translateY(-8px); }
}
@keyframes pulse-red {
  0%,100% { box-shadow: 0 0 0 0 rgba(234,29,37,0.4); }
  70%     { box-shadow: 0 0 0 12px rgba(234,29,37,0); }
}
@keyframes slide-down {
  from { opacity:0; transform: translateY(-10px); }
  to   { opacity:1; transform: translateY(0); }
}
@keyframes wave {
  0%,100% { transform: scaleY(1); }
  50%     { transform: scaleY(0.5); }
}

.animate-float        { animation: float 6s ease-in-out infinite; }
.animate-float-alt    { animation: float-alt 8s ease-in-out infinite; }
.animate-spin-slow    { animation: spin-slow 20s linear infinite; }
.animate-marquee      { animation: marquee 28s linear infinite; }
.animate-bounce-subtle { animation: bounce-subtle 2.5s ease-in-out infinite; }
.animate-pulse-red    { animation: pulse-red 2s infinite; }

/* Scrollbar hide */
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
.scrollbar-hide::-webkit-scrollbar { display: none; }

/* ─────────────────────────────────────────────────
   REVEAL UTILITY
───────────────────────────────────────────────── */
.reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.65s var(--transition-smooth),
              transform 0.65s var(--transition-smooth);
}
.reveal.visible { opacity: 1; transform: translateY(0); }

/* ─────────────────────────────────────────────────
   ICCO DECORATIVE ELEMENTS
───────────────────────────────────────────────── */
.icco-stripe {
  background: repeating-linear-gradient(
    -45deg,
    var(--pizza-red),
    var(--pizza-red) 4px,
    transparent 4px,
    transparent 12px
  );
}
.section-number {
  font-family: var(--font-display);
  font-size: 6rem;
  color: rgba(234,29,37,0.06);
  line-height: 1;
  position: absolute;
  top: -1rem;
  left: 0;
  pointer-events: none;
  user-select: none;
}

/* ─────────────────────────────────────────────────
   LOADER
───────────────────────────────────────────────── */
body.loader-active { overflow: hidden; }
