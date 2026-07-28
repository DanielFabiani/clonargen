const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const logoPath = path.join(__dirname, '../public/logo/clg-logo-completo.png');
const logoBase64 = fs.readFileSync(logoPath).toString('base64');
const logoDataUri = `data:image/png;base64,${logoBase64}`;

const svgContent = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradient -->
    <radialGradient id="bgGrad" cx="50%" cy="40%" r="75%" fx="50%" fy="30%">
      <stop offset="0%" stop-color="#0b1021" />
      <stop offset="60%" stop-color="#030712" />
      <stop offset="100%" stop-color="#010308" />
    </radialGradient>

    <!-- Glow Filters -->
    <filter id="glowPink" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="10" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    
    <filter id="glowBlue" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="12" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="15" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <!-- Text Gradient -->
    <linearGradient id="textGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#cbd5e1" />
    </linearGradient>

    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFB7C5" />
      <stop offset="35%" stop-color="#B1C5FF" />
      <stop offset="70%" stop-color="#4FABFF" />
      <stop offset="100%" stop-color="#076EFF" />
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bgGrad)" />

  <!-- Ambient background glow circles -->
  <circle cx="200" cy="150" r="300" fill="#076EFF" opacity="0.08" filter="url(#glowCyan)" />
  <circle cx="1000" cy="480" r="350" fill="#38bdf8" opacity="0.07" filter="url(#glowBlue)" />
  <circle cx="600" cy="300" r="250" fill="#FFB7C5" opacity="0.04" filter="url(#glowPink)" />

  <!-- Grid overlay lines -->
  <g opacity="0.04" stroke="#ffffff" stroke-width="1">
    <line x1="0" y1="100" x2="1200" y2="100" />
    <line x1="0" y1="200" x2="1200" y2="200" />
    <line x1="0" y1="300" x2="1200" y2="300" />
    <line x1="0" y1="400" x2="1200" y2="400" />
    <line x1="0" y1="500" x2="1200" y2="500" />
    <line x1="200" y1="0" x2="200" y2="630" />
    <line x1="400" y1="0" x2="400" y2="630" />
    <line x1="600" y1="0" x2="600" y2="630" />
    <line x1="800" y1="0" x2="800" y2="630" />
    <line x1="1000" y1="0" x2="1000" y2="630" />
  </g>

  <!-- Hero Waves / Curves matching GoogleGeminiEffect -->
  <g opacity="0.85">
    <path d="M-100 480 C 200 320, 450 560, 750 340 C 950 200, 1100 420, 1300 310"
      stroke="#FFB7C5" stroke-width="2.5" fill="none" filter="url(#glowPink)" />

    <path d="M-100 410 C 220 520, 480 290, 780 440 C 980 520, 1150 260, 1300 400"
      stroke="#FFDDB7" stroke-width="2.5" fill="none" />

    <path d="M-100 350 C 180 220, 520 500, 820 290 C 1020 160, 1120 370, 1300 240"
      stroke="#B1C5FF" stroke-width="3" fill="none" filter="url(#glowBlue)" />

    <path d="M-100 290 C 320 440, 580 190, 880 400 C 1080 500, 1180 220, 1300 300"
      stroke="#4FABFF" stroke-width="3.5" fill="none" filter="url(#glowCyan)" />

    <path d="M-100 220 C 220 120, 620 420, 920 230 C 1120 110, 1220 320, 1300 200"
      stroke="#076EFF" stroke-width="4" fill="none" filter="url(#glowBlue)" />
  </g>

  <!-- Central Card Overlay with Glassmorphism shadow -->
  <rect x="150" y="80" width="900" height="470" rx="24" fill="#090d1f" fill-opacity="0.65" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.5" />

  <!-- Logo Image -->
  <image href="${logoDataUri}" x="340" y="130" width="520" height="110" preserveAspectRatio="xMidYMid meet" />

  <!-- Main Hero Headline -->
  <text x="600" y="320" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="52" fill="url(#textGrad)" letter-spacing="-0.5">
    Líderes en clonación equina
  </text>

  <!-- Subtitle Tagline -->
  <text x="600" y="380" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="500" font-size="22" fill="#94a3b8" letter-spacing="0.2">
    Biotecnología reproductiva de precisión &amp; Banco genético
  </text>

  <!-- Pill Badge: Website domain -->
  <g transform="translate(480, 435)">
    <rect width="240" height="42" rx="21" fill="#076EFF" fill-opacity="0.2" stroke="#4FABFF" stroke-opacity="0.5" stroke-width="1.5" />
    <text x="120" y="26" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="18" fill="#38bdf8" letter-spacing="1">
      clonargen.com
    </text>
  </g>

  <!-- Bottom Accent Line -->
  <rect x="150" y="547" width="900" height="3" rx="1.5" fill="url(#lineGrad)" />
</svg>
`;

const svgPath = path.join(__dirname, 'og.svg');
const outPngPath = path.join(__dirname, '../src/app/opengraph-image.png');
const publicPngPath = path.join(__dirname, '../public/opengraph-image.png');

fs.writeFileSync(svgPath, svgContent);
console.log('SVG generated. Converting to PNG via resvg-js...');

execSync(`npx -y @resvg/resvg-js-cli --fit-width 1200 "${svgPath}" "${outPngPath}"`, { stdio: 'inherit' });
fs.copyFileSync(outPngPath, publicPngPath);
console.log('OpenGraph PNG created successfully at:', outPngPath);
