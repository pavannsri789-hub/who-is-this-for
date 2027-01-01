/* On-site 8-theme switcher allowlist & palette-matched SVG artwork */
const UI_THEMES = new Set(["velvet", "polaroid", "cinema", "cosmos", "rainpaper", "sakura", "mixtape", "vogue"]);
const UI_THEME_STORAGE_KEY = "staircase_ui_theme_v1";
const UI_THEME_LABELS = {
  velvet: "Velvet",
  polaroid: "Polaroid",
  cinema: "Cinema",
  cosmos: "Cosmic",
  rainpaper: "Rainy",
  sakura: "Sakura",
  mixtape: "Mixtape",
  vogue: "Editorial"
};

function readInitialUiTheme() {
  try {
    const saved = window.localStorage.getItem(UI_THEME_STORAGE_KEY);
    if (saved && UI_THEMES.has(saved)) return saved;
  } catch {
    // ignore storage restrictions
  }
  return "cinema";
}

let currentUiTheme = readInitialUiTheme();

const THEME_CARD_PALETTES = {
  cinema: {
    female: [
      ["First Glance", "#1A0307", "#431020", "#8D3B52", "✨"],
      ["Golden Hour", "#18080F", "#3B1325", "#995367", "🌅"],
      ["Late Talks", "#120912", "#2D1226", "#763D5B", "🌙"],
      ["Little Laughs", "#1A070D", "#4A1628", "#A86274", "🌸"],
      ["Coffee Vibes", "#160A0D", "#3F1B22", "#9A7463", "☕"],
      ["Quiet Magic", "#110B14", "#2B1830", "#7D5B76", "💫"],
      ["One Song", "#19060D", "#49142B", "#B36F84", "🎵"],
      ["Every Step", "#12050A", "#3D1123", "#E7B6C0", "💌"]
    ],
    male: [
      ["First Vibe", "#080B12", "#14223B", "#476B94", "✨"],
      ["Late Drives", "#080D16", "#162640", "#557C9E", "🌃"],
      ["Midnight Chats", "#090E18", "#182947", "#6B8EB8", "🌙"],
      ["Your Smile", "#0A101B", "#1A2E47", "#5A8BA6", "⚡"],
      ["Coffee Run", "#0B0E14", "#1B2536", "#8F7444", "☕"],
      ["Calm Energy", "#090C14", "#152138", "#6C8DB0", "💫"],
      ["One Track", "#080C15", "#172742", "#7EA3C9", "🎧"],
      ["Every Step", "#080B12", "#14243D", "#A7C7E7", "💙"]
    ]
  },
  velvet: {
    female: [
      ["First Glance", "#1A0307", "#3A0D18", "#741C2E", "✨"],
      ["Golden Hour", "#21060C", "#4B1320", "#8E2236", "🌅"],
      ["Late Talks", "#180408", "#350E1B", "#622234", "🌙"],
      ["Little Laughs", "#260911", "#5E1828", "#9D3145", "🌸"],
      ["Coffee Vibes", "#1E080C", "#4A1C22", "#7E483E", "☕"],
      ["Quiet Magic", "#1B0409", "#3E111E", "#753143", "💫"],
      ["One Song", "#23070E", "#571627", "#8B293D", "🎵"],
      ["Every Step", "#1A0307", "#440F1C", "#8E2236", "💌"]
    ],
    male: [
      ["First Vibe", "#101521", "#1B2336", "#314161", "✨"],
      ["Late Drives", "#0d1320", "#1A253A", "#374969", "🌃"],
      ["Midnight Chats", "#101521", "#1D2840", "#3B4F73", "🌙"],
      ["Your Smile", "#131926", "#223047", "#475975", "⚡"],
      ["Coffee Run", "#101521", "#232A3B", "#524943", "☕"],
      ["Calm Energy", "#141b2c", "#1E2940", "#3F4F6B", "💫"],
      ["One Track", "#0d1320", "#1C273D", "#394B6A", "🎧"],
      ["Every Step", "#101521", "#1B2336", "#4B5D7A", "💌"]
    ]
  },
  polaroid: {
    female: [
      ["First Glance", "#6E433B", "#B26455", "#D9A18A", "✨"],
      ["Golden Hour", "#7A4C38", "#C87D5E", "#E6BF96", "🌅"],
      ["Late Talks", "#495246", "#74806A", "#AEB69F", "🌙"],
      ["Little Laughs", "#7D4442", "#C06B63", "#E6B2A6", "🌸"],
      ["Coffee Vibes", "#4A362D", "#825F4E", "#C49E86", "☕"],
      ["Quiet Magic", "#51564E", "#8B927D", "#C8C6B5", "💫"],
      ["One Song", "#633F40", "#A6605B", "#D9A094", "🎵"],
      ["Every Step", "#59332E", "#B55D4F", "#DE9582", "💌"]
    ],
    male: [
      ["First Vibe", "#1C242E", "#3B5368", "#6E8CA3", "✨"],
      ["Late Drives", "#1A1E24", "#364556", "#8A6D3B", "🌃"],
      ["Midnight Chats", "#151B22", "#2C4256", "#5E7F99", "🌙"],
      ["Your Smile", "#2B241A", "#7A5B2A", "#D99B38", "⚡"],
      ["Coffee Run", "#241E19", "#5C4731", "#B58545", "☕"],
      ["Calm Energy", "#1E252B", "#42596B", "#7B98AE", "💫"],
      ["One Track", "#23201E", "#5A4A36", "#C8913D", "🎧"],
      ["Every Step", "#181C20", "#344A5E", "#D99B38", "💙"]
    ]
  },
  cosmos: {
    female: [
      ["First Star", "#050716", "#1D1742", "#6E3A64", "✨"],
      ["Moonrise", "#07091C", "#241B4C", "#8F5A78", "🌙"],
      ["Orbit Talk", "#06081A", "#19214A", "#684B8C", "🪐"],
      ["Warm Glow", "#0B0820", "#301D4E", "#B6738A", "🌸"],
      ["Midnight Brew", "#08071B", "#261E44", "#9E7E6C", "☕"],
      ["Constellation", "#050819", "#1B2350", "#7D68A8", "💫"],
      ["Starlight Mix", "#09071E", "#2C1A4D", "#C88CA0", "🎵"],
      ["Every Orbit", "#050716", "#23194B", "#E8B8A6", "💌"]
    ],
    male: [
      ["First Signal", "#050816", "#112242", "#2E5E8A", "✨"],
      ["Night Orbit", "#040814", "#0E2448", "#35729E", "🌃"],
      ["Deep Space", "#050918", "#13294E", "#4884B0", "🌙"],
      ["Comet Flash", "#060C1C", "#16345C", "#54A4BF", "⚡"],
      ["Late Coffee", "#060A18", "#182D4C", "#58829E", "☕"],
      ["Quiet Gravity", "#050917", "#14274A", "#4A7FA8", "💫"],
      ["Synth Track", "#040816", "#122C52", "#4BA4C8", "🎧"],
      ["Every Light", "#050816", "#112242", "#7CE0F4", "💙"]
    ]
  },
  rainpaper: {
    female: [
      ["First Note", "#4B3F54", "#7C6480", "#C5A1B0", "✨"],
      ["Wet Sunset", "#564352", "#8E687B", "#D2AEAC", "🌧️"],
      ["Window Talks", "#413E52", "#6A6382", "#B5A6C2", "🌙"],
      ["Soft Laugh", "#5C4552", "#9A6D80", "#DCB3BC", "🌸"],
      ["Chai & Rain", "#4D4043", "#7E6468", "#C4A39B", "☕"],
      ["Paper Magic", "#464255", "#726B8A", "#B8B0C8", "💫"],
      ["Rainy Song", "#574154", "#8B627D", "#CFA6BA", "🎵"],
      ["Every Page", "#493B50", "#7A5B7A", "#D4AAB8", "💌"]
    ],
    male: [
      ["First Sketch", "#1C242E", "#34465A", "#68829C", "✨"],
      ["Rainy Street", "#1A212B", "#314254", "#5F7890", "🌧️"],
      ["Ink & Cloud", "#19202A", "#2D3F54", "#66809A", "🌙"],
      ["Warm Spark", "#202630", "#3D4E60", "#8298AC", "⚡"],
      ["Black Coffee", "#1D222A", "#36404D", "#6F7F8E", "☕"],
      ["Calm Storm", "#1B232D", "#33475C", "#6E8AA4", "💫"],
      ["Tape & Rain", "#1A222C", "#304459", "#64829E", "🎧"],
      ["Every Line", "#1D232B", "#384B5F", "#7C93AA", "💙"]
    ]
  },
  sakura: {
    female: [
      ["First Petal", "#8A4F62", "#C9859A", "#F2C6D2", "🌸"],
      ["Sunlit Walk", "#995E64", "#D6949B", "#F5D2CC", "🌅"],
      ["Afternoon Chat", "#7D526A", "#BA86A0", "#E8C5D4", "🌷"],
      ["Bright Smile", "#9B5668", "#DC94A6", "#F7CFD8", "✨"],
      ["Café Window", "#855A56", "#C2928B", "#EBD0C6", "☕"],
      ["Spring Breeze", "#7C5E6C", "#B893A2", "#E6D2DC", "💫"],
      ["Sweet Track", "#96546A", "#D18BA0", "#F3CBD6", "🎵"],
      ["Every Bloom", "#8E4E64", "#CE849B", "#F5CCD8", "💌"]
    ],
    male: [
      ["Morning Mist", "#3E5864", "#6D8E96", "#A4C2C4", "✨"],
      ["Clear Sky", "#3B566A", "#688EA2", "#9FC4D2", "🌤️"],
      ["Quiet Walk", "#425954", "#6F8E84", "#A4BEB2", "🍃"],
      ["Easy Smile", "#3D5B66", "#6B929B", "#A2C6C6", "⚡"],
      ["Matcha Café", "#465850", "#768F80", "#AEC4B2", "🍵"],
      ["Calm Day", "#3E5766", "#6C8EA0", "#A0C2CE", "💫"],
      ["Airy Track", "#3B5868", "#6990A2", "#A2C4D4", "🎧"],
      ["Every Morning", "#405A62", "#709296", "#A8C6C2", "💙"]
    ]
  },
  mixtape: {
    female: [
      ["Track 01", "#220A2A", "#8A2852", "#F07D60", "📼"],
      ["Neon Dusk", "#280C32", "#94325B", "#F59A62", "🌅"],
      ["Side A Talk", "#1E0C2E", "#6F285E", "#E66D8A", "🌙"],
      ["Hit Replay", "#2D0E30", "#A23354", "#F58B70", "✨"],
      ["Diner Coffee", "#241026", "#7E364D", "#E29568", "☕"],
      ["Lo-Fi Glow", "#1A0B2A", "#642C66", "#D97AA2", "💫"],
      ["Chorus Drop", "#2A0A28", "#982658", "#F47B6A", "🎵"],
      ["Hidden Track", "#220A26", "#882552", "#FF9A6C", "💌"]
    ],
    male: [
      ["Track 01", "#08141E", "#124256", "#32B8C8", "📼"],
      ["Night Tape", "#091622", "#154A60", "#38C2CC", "🌃"],
      ["Side A Drive", "#0A1520", "#163F5A", "#46A8CE", "🌙"],
      ["LED Spark", "#0A1922", "#195264", "#E6A844", "⚡"],
      ["Late Diner", "#0A161F", "#1B4454", "#B89048", "☕"],
      ["Synth Haze", "#081420", "#143D58", "#3CAEC8", "💫"],
      ["Bassline", "#091722", "#164E64", "#3AD0D8", "🎧"],
      ["Bonus Track", "#08141E", "#124558", "#50D6DC", "💙"]
    ]
  },
  vogue: {
    female: [
      ["Issue 01", "#1B1917", "#3A3229", "#B69352", "✦"],
      ["Noir & Gold", "#161412", "#332B22", "#C5A25D", "🌅"],
      ["After Hours", "#1D1B1A", "#3B3530", "#B09668", "🌙"],
      ["Radiance", "#1C1814", "#403224", "#C9A660", "✨"],
      ["Espresso", "#1A1613", "#382D24", "#A88856", "☕"],
      ["Atelier", "#181615", "#36312C", "#BE9E62", "💫"],
      ["Prelude", "#1A1714", "#3D3124", "#C4A05B", "🎵"],
      ["Finale", "#141210", "#312920", "#C5A25D", "💌"]
    ],
    male: [
      ["Issue 01", "#0C0C0E", "#222120", "#A89878", "✦"],
      ["Monochrome", "#0E0E10", "#262523", "#B8A682", "🌃"],
      ["Midnight", "#0A0A0D", "#202024", "#9E9074", "🌙"],
      ["Contrast", "#0F0F11", "#2A2825", "#C4B28C", "⚡"],
      ["Espresso", "#0D0C0B", "#25221E", "#A6936E", "☕"],
      ["Minimal", "#0C0C0E", "#242321", "#B5A37E", "💫"],
      ["Nocturne", "#0B0B0E", "#212126", "#AC9B78", "🎧"],
      ["Finale", "#0E0E0F", "#282624", "#C4B08A", "💙"]
    ]
  }
};

/* Default romantic placeholder artwork generated as crisp SVG data URIs
   so the site works 100% offline with zero broken images. */
function makeArtCard(num, title, c1, c2, c3, emoji, theme = currentUiTheme) {
  if (theme === "velvet") {
    const isMaleCard = c1 === "#101521" || c1 === "#131926" || c1 === "#0d1320" || c1 === "#141b2c";
    const foil = isMaleCard ? "#C9A46B" : "#D8B78E";
    const foilSoft = isMaleCard ? "rgba(201,164,107,0.48)" : "rgba(216,183,142,0.5)";
    const ink = isMaleCard ? "#E6E9EF" : "#F3E7DC";
    if (theme === "cosmos") {
    const isMaleCard = c1 === "#050816" || c1 === "#040814" || c1 === "#050918" || c1 === "#060C1C" || c1 === "#060A18" || c1 === "#050917" || c1 === "#040816";
    const star = isMaleCard ? "#7CE0F4" : "#F2D28B";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="56%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
        <radialGradient id="r${num}" cx="52%" cy="34%" r="55%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.28)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <circle cx="310" cy="260" r="240" fill="url(#r${num})"/>
      <polyline points="86,188 188,128 302,162 426,104 514,196" fill="none" stroke="${star}" stroke-width="1.2" opacity="0.45"/>
      <circle cx="86" cy="188" r="3.5" fill="${star}"/><circle cx="188" cy="128" r="2.8" fill="#FFFFFF"/>
      <circle cx="302" cy="162" r="4" fill="${star}"/><circle cx="426" cy="104" r="3" fill="#FFFFFF"/>
      <circle cx="514" cy="196" r="3.5" fill="${star}"/><circle cx="120" cy="610" r="2.5" fill="#FFFFFF" opacity="0.6"/>
      <circle cx="470" cy="625" r="3" fill="${star}" opacity="0.7"/>
      <text x="300" y="346" font-size="122" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="494" font-family="Georgia, serif" font-style="italic" font-size="40" fill="#F8F6FF" text-anchor="middle">${title}</text>
      <text x="300" y="544" font-family="monospace" font-size="15" letter-spacing="4" fill="${star}" text-anchor="middle">0${num} · RA ${10 + num}H</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  if (theme === "rainpaper") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="56%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <rect x="26" y="26" width="548" height="708" fill="none" stroke="rgba(255,252,248,0.34)" stroke-width="1.4"/>
      <g stroke="rgba(255,255,255,0.2)" stroke-width="1.2">
        <line x1="110" y1="40" x2="80" y2="160"/><line x1="260" y1="70" x2="230" y2="210"/>
        <line x1="440" y1="30" x2="410" y2="170"/><line x1="530" y1="220" x2="500" y2="350"/>
        <line x1="90" y1="430" x2="60" y2="570"/><line x1="490" y1="480" x2="460" y2="620"/>
      </g>
      <text x="300" y="340" font-size="120" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="492" font-family="Georgia, serif" font-style="italic" font-size="40" fill="rgba(255,252,250,0.96)" text-anchor="middle">${title}</text>
      <text x="300" y="542" font-family="monospace" font-size="15" letter-spacing="4" fill="rgba(255,248,246,0.78)" text-anchor="middle">PAGE 0${num} · RAIN NOTE</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  if (theme === "sakura") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="56%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <circle cx="300" cy="310" r="190" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.38)" stroke-width="1.2"/>
      <ellipse cx="140" cy="150" rx="14" ry="8" transform="rotate(-30 140 150)" fill="rgba(255,255,255,0.48)"/>
      <ellipse cx="470" cy="190" rx="12" ry="7" transform="rotate(24 470 190)" fill="rgba(255,255,255,0.42)"/>
      <ellipse cx="445" cy="585" rx="13" ry="7" transform="rotate(-22 445 585)" fill="rgba(255,255,255,0.38)"/>
      <text x="300" y="328" font-size="122" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="492" font-family="Georgia, serif" font-style="italic" font-size="40" fill="#FFFFFF" text-anchor="middle">${title}</text>
      <text x="300" y="542" font-family="sans-serif" font-size="15" letter-spacing="5" fill="rgba(255,255,255,0.88)" text-anchor="middle">SPRING · 0${num}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  if (theme === "mixtape") {
    const isMaleCard = c1.startsWith("#0");
    const led = isMaleCard ? "#E6A844" : "#FFB47A";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="56%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <rect x="34" y="34" width="532" height="692" rx="14" fill="none" stroke="${led}" stroke-width="2" opacity="0.58"/>
      <line x1="34" y1="98" x2="566" y2="98" stroke="${led}" stroke-width="1.5" opacity="0.48"/>
      <text x="64" y="75" font-family="monospace" font-size="18" font-weight="700" letter-spacing="3" fill="${led}">SIDE A · T0${num}</text>
      <circle cx="516" cy="68" r="7" fill="${led}"/>
      <text x="300" y="346" font-size="124" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="498" font-family="monospace" font-weight="700" font-size="34" fill="#FFF8F0" text-anchor="middle">${title.toUpperCase()}</text>
      <text x="300" y="546" font-family="monospace" font-size="16" letter-spacing="4" fill="${led}" text-anchor="middle">90 MIN · STEREO</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  if (theme === "vogue") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="68%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <rect x="28" y="28" width="544" height="704" fill="none" stroke="rgba(232,227,217,0.45)" stroke-width="1"/>
      <text x="58" y="138" font-family="Georgia, serif" font-size="112" fill="rgba(232,227,217,0.22)">0${num}</text>
      <text x="300" y="352" font-size="112" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <line x1="160" y1="454" x2="440" y2="454" stroke="rgba(232,227,217,0.6)" stroke-width="1"/>
      <text x="300" y="512" font-family="Georgia, serif" font-style="italic" font-size="42" fill="#FAF8F4" text-anchor="middle">${title}</text>
      <text x="300" y="562" font-family="sans-serif" font-size="14" letter-spacing="6" fill="rgba(232,227,217,0.8)" text-anchor="middle">PLATE 0${num} · EDITION</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="54%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
        <radialGradient id="r${num}" cx="50%" cy="38%" r="58%">
          <stop offset="0%" stop-color="rgba(243,231,220,0.22)"/>
          <stop offset="100%" stop-color="rgba(243,231,220,0)"/>
        </radialGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <circle cx="300" cy="300" r="260" fill="url(#r${num})"/>
      <rect x="28" y="28" width="544" height="704" fill="none" stroke="${foilSoft}" stroke-width="1.5"/>
      <rect x="38" y="38" width="524" height="684" fill="none" stroke="${foilSoft}" stroke-width="0.7" opacity="0.55"/>
      <polygon points="300,66 308,76 300,86 292,76" fill="${foil}" opacity="0.8"/>
      <polygon points="300,674 308,684 300,694 292,684" fill="${foil}" opacity="0.8"/>
      <line x1="90" y1="76" x2="270" y2="76" stroke="${foilSoft}" stroke-width="1"/>
      <line x1="330" y1="76" x2="510" y2="76" stroke="${foilSoft}" stroke-width="1"/>
      <circle cx="132" cy="180" r="2.6" fill="${foil}" opacity="0.55"/>
      <circle cx="468" cy="210" r="2.2" fill="${foil}" opacity="0.45"/>
      <circle cx="430" cy="595" r="3" fill="${foil}" opacity="0.35"/>
      <text x="300" y="330" font-size="118" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="488" font-family="Georgia, serif" font-style="italic" font-size="42" fill="${ink}" text-anchor="middle">${title}</text>
      <line x1="210" y1="518" x2="390" y2="518" stroke="${foilSoft}" stroke-width="1"/>
      <text x="300" y="556" font-family="sans-serif" font-size="15" letter-spacing="5" fill="${foil}" text-anchor="middle">NO. 0${num} • ADD PHOTO</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  if (theme === "polaroid") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="680" viewBox="0 0 600 680">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="56%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
        <radialGradient id="r${num}" cx="48%" cy="34%" r="58%">
          <stop offset="0%" stop-color="rgba(255,244,228,0.34)"/>
          <stop offset="100%" stop-color="rgba(255,244,228,0)"/>
        </radialGradient>
      </defs>
      <rect width="600" height="680" fill="url(#g${num})"/>
      <circle cx="290" cy="270" r="230" fill="url(#r${num})"/>
      <rect x="26" y="26" width="548" height="628" fill="none" stroke="rgba(255,250,240,0.24)" stroke-width="1.5" stroke-dasharray="10 8"/>
      <circle cx="96" cy="128" r="3" fill="rgba(255,248,236,0.58)"/>
      <circle cx="500" cy="170" r="2.5" fill="rgba(255,248,236,0.48)"/>
      <circle cx="458" cy="542" r="4" fill="rgba(255,248,236,0.34)"/>
      <text x="300" y="302" font-size="128" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="452" font-family="Georgia, serif" font-style="italic" font-size="40" fill="rgba(255,250,244,0.95)" text-anchor="middle">${title}</text>
      <text x="300" y="502" font-family="monospace" font-size="17" letter-spacing="4" fill="rgba(255,244,228,0.82)" text-anchor="middle">FRAME 0${num} · 35MM</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  if (theme === "cosmos") {
    const isMaleCard = c1 === "#050816" || c1 === "#040814" || c1 === "#050918" || c1 === "#060C1C" || c1 === "#060A18" || c1 === "#050917" || c1 === "#040816";
    const star = isMaleCard ? "#7CE0F4" : "#F2D28B";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="56%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
        <radialGradient id="r${num}" cx="52%" cy="34%" r="55%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.28)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <circle cx="310" cy="260" r="240" fill="url(#r${num})"/>
      <polyline points="86,188 188,128 302,162 426,104 514,196" fill="none" stroke="${star}" stroke-width="1.2" opacity="0.45"/>
      <circle cx="86" cy="188" r="3.5" fill="${star}"/><circle cx="188" cy="128" r="2.8" fill="#FFFFFF"/>
      <circle cx="302" cy="162" r="4" fill="${star}"/><circle cx="426" cy="104" r="3" fill="#FFFFFF"/>
      <circle cx="514" cy="196" r="3.5" fill="${star}"/><circle cx="120" cy="610" r="2.5" fill="#FFFFFF" opacity="0.6"/>
      <circle cx="470" cy="625" r="3" fill="${star}" opacity="0.7"/>
      <text x="300" y="346" font-size="122" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="494" font-family="Georgia, serif" font-style="italic" font-size="40" fill="#F8F6FF" text-anchor="middle">${title}</text>
      <text x="300" y="544" font-family="monospace" font-size="15" letter-spacing="4" fill="${star}" text-anchor="middle">0${num} · RA ${10 + num}H</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  if (theme === "rainpaper") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="56%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <rect x="26" y="26" width="548" height="708" fill="none" stroke="rgba(255,252,248,0.34)" stroke-width="1.4"/>
      <g stroke="rgba(255,255,255,0.2)" stroke-width="1.2">
        <line x1="110" y1="40" x2="80" y2="160"/><line x1="260" y1="70" x2="230" y2="210"/>
        <line x1="440" y1="30" x2="410" y2="170"/><line x1="530" y1="220" x2="500" y2="350"/>
        <line x1="90" y1="430" x2="60" y2="570"/><line x1="490" y1="480" x2="460" y2="620"/>
      </g>
      <text x="300" y="340" font-size="120" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="492" font-family="Georgia, serif" font-style="italic" font-size="40" fill="rgba(255,252,250,0.96)" text-anchor="middle">${title}</text>
      <text x="300" y="542" font-family="monospace" font-size="15" letter-spacing="4" fill="rgba(255,248,246,0.78)" text-anchor="middle">PAGE 0${num} · RAIN NOTE</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  if (theme === "sakura") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="56%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <circle cx="300" cy="310" r="190" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.38)" stroke-width="1.2"/>
      <ellipse cx="140" cy="150" rx="14" ry="8" transform="rotate(-30 140 150)" fill="rgba(255,255,255,0.48)"/>
      <ellipse cx="470" cy="190" rx="12" ry="7" transform="rotate(24 470 190)" fill="rgba(255,255,255,0.42)"/>
      <ellipse cx="445" cy="585" rx="13" ry="7" transform="rotate(-22 445 585)" fill="rgba(255,255,255,0.38)"/>
      <text x="300" y="328" font-size="122" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="492" font-family="Georgia, serif" font-style="italic" font-size="40" fill="#FFFFFF" text-anchor="middle">${title}</text>
      <text x="300" y="542" font-family="sans-serif" font-size="15" letter-spacing="5" fill="rgba(255,255,255,0.88)" text-anchor="middle">SPRING · 0${num}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  if (theme === "mixtape") {
    const isMaleCard = c1.startsWith("#0");
    const led = isMaleCard ? "#E6A844" : "#FFB47A";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="56%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <rect x="34" y="34" width="532" height="692" rx="14" fill="none" stroke="${led}" stroke-width="2" opacity="0.58"/>
      <line x1="34" y1="98" x2="566" y2="98" stroke="${led}" stroke-width="1.5" opacity="0.48"/>
      <text x="64" y="75" font-family="monospace" font-size="18" font-weight="700" letter-spacing="3" fill="${led}">SIDE A · T0${num}</text>
      <circle cx="516" cy="68" r="7" fill="${led}"/>
      <text x="300" y="346" font-size="124" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="300" y="498" font-family="monospace" font-weight="700" font-size="34" fill="#FFF8F0" text-anchor="middle">${title.toUpperCase()}</text>
      <text x="300" y="546" font-family="monospace" font-size="16" letter-spacing="4" fill="${led}" text-anchor="middle">90 MIN · STEREO</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  if (theme === "vogue") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
      <defs>
        <linearGradient id="g${num}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="68%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c3}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="760" fill="url(#g${num})"/>
      <rect x="28" y="28" width="544" height="704" fill="none" stroke="rgba(232,227,217,0.45)" stroke-width="1"/>
      <text x="58" y="138" font-family="Georgia, serif" font-size="112" fill="rgba(232,227,217,0.22)">0${num}</text>
      <text x="300" y="352" font-size="112" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <line x1="160" y1="454" x2="440" y2="454" stroke="rgba(232,227,217,0.6)" stroke-width="1"/>
      <text x="300" y="512" font-family="Georgia, serif" font-style="italic" font-size="42" fill="#FAF8F4" text-anchor="middle">${title}</text>
      <text x="300" y="562" font-family="sans-serif" font-size="14" letter-spacing="6" fill="rgba(232,227,217,0.8)" text-anchor="middle">PLATE 0${num} · EDITION</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760">
    <defs>
      <linearGradient id="g${num}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="52%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="${c3}"/>
      </linearGradient>
      <radialGradient id="r${num}" cx="50%" cy="38%" r="55%">
        <stop offset="0%" stop-color="rgba(255,255,255,0.42)"/>
        <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
      </radialGradient>
    </defs>
    <rect width="600" height="760" fill="url(#g${num})"/>
    <circle cx="300" cy="290" r="240" fill="url(#r${num})"/>
    <circle cx="110" cy="140" r="4" fill="rgba(255,255,255,0.75)"/>
    <circle cx="490" cy="190" r="3" fill="rgba(255,255,255,0.65)"/>
    <circle cx="440" cy="570" r="5" fill="rgba(255,255,255,0.4)"/>
    <circle cx="150" cy="600" r="3.5" fill="rgba(255,255,255,0.5)"/>
    <text x="300" y="340" font-size="136" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
    <text x="300" y="495" font-family="Georgia, serif" font-style="italic" font-size="38" fill="rgba(255,250,252,0.92)" text-anchor="middle">${title}</text>
    <text x="300" y="545" font-family="sans-serif" font-size="16" letter-spacing="5" fill="rgba(255,240,245,0.7)" text-anchor="middle">STEP 0${num} • ADD PHOTO</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getThemeCardSrcs(theme, gender) {
  const safeTheme = UI_THEMES.has(theme) ? theme : "cinema";
  const safeGender = gender === "male" ? "male" : "female";
  return THEME_CARD_PALETTES[safeTheme][safeGender].map((spec, idx) =>
    makeArtCard(idx + 1, spec[0], spec[1], spec[2], spec[3], spec[4], safeTheme)
  );
}

// Multilingual Non-Repetitive Quote Engine (shuffled pools + no-repeat history)
const QUOTE_POOLS = {
  english: {
    subtitle: {
      crush: "A quiet little universe built around the way you make me smile.",
      deep: "Every step here holds a piece of how deeply you matter to me.",
      shy: "Things I never found the courage to say out loud—until now.",
      flirty: "Fair warning: scrolling down might make you blush a little.",
      miss: "For every moment I wished you were right beside me."
    },
    finaleTitle: {
      crush: "I really like you, {name}.",
      deep: "I'm falling for you, {name}.",
      shy: "It's always been you, {name}.",
      flirty: "So… coffee with me, {name}?",
      miss: "Wish you were here, {name}."
    },
    finaleMsg: {
      crush: "You turned normal days into my favorite stories. {feeling} Would you go out for coffee with me sometime?",
      deep: "Nothing feels as warm or real as being near you. {feeling} Thank you for being my favorite part of life.",
      shy: "I kept rewriting this a hundred times because you deserve the sweetest words. {feeling} Just wanted you to know.",
      flirty: "I built a whole 3D staircase just to get your attention—pretty smooth, right? {feeling} Your move now.",
      miss: "Distance only makes me notice how much space you take up in my mind. {feeling} Can't wait to see you soon."
    },
    yesResponse: "Best moment ever! Text me when you're free ✨",
    lines: {
      crush: [
        "The first time you smiled, the whole room went soft.",
        "I catch myself grinning whenever your name lights up my screen.",
        "Somehow every sunset reminds me of your warmth.",
        "Five minutes talking to you always turns into hours.",
        "Your laugh is honestly my favorite sound in the world.",
        "You have this effortless magic you don't even realize.",
        "Half my playlist quietly reminds me of you now.",
        "I keep noticing the little things you do—and loving all of them.",
        "One glance from you could fix an entire rough week.",
        "I never believed in instant chemistry until you.",
        "You feel like a song I never want to hit skip on.",
        "Even the ordinary days look cinematic around you.",
        "Still haven't figured out how someone can be this effortlessly cute.",
        "Every step up here is just an excuse to think about you."
      ],
      deep: [
        "You feel like home in a world that rushes too fast.",
        "With you, silence feels just as comfortable as laughter.",
        "Loving the way you see the world makes me fall harder.",
        "You're the calm after every loud, exhausting day.",
        "Every memory with you becomes one I want to replay forever.",
        "You make me want to be the gentlest version of myself.",
        "No matter where the day goes, my thoughts drift back to you.",
        "Some people enter your life and suddenly colors look brighter.",
        "I don't need perfect moments—just real ones with you.",
        "If hearts had bookmarks, every favorite page would be you.",
        "Thank you for existing so kindly in my chaos.",
        "You are proof that the best things arrive unexpectedly.",
        "My favorite future is literally any one that has you in it.",
        "Every heartbeat whispers your name a little softer than before."
      ],
      shy: [
        "I probably look away too fast—only because I'm afraid you'll notice.",
        "I practiced saying hi to you ten times in my head.",
        "Every time you come closer, I forget what I was saying.",
        "I keep all our little conversations saved in my memory.",
        "Maybe this staircase says what my nervous voice couldn't.",
        "I notice you even in the most crowded rooms.",
        "Sometimes I type a message, smile, and delete it twice.",
        "Being shy around you is basically my full-time hobby now.",
        "You have no idea how often you cross my mind quietly.",
        "I never meant to catch feelings this softly—yet here I am.",
        "Just seeing you from afar still makes my whole day lighter.",
        "If courage had a face, it would be me finally sending you this.",
        "My heart keeps dropping hints my mouth refuses to say.",
        "I hope reading this makes you smile the way you make me smile."
      ],
      flirty: [
        "Are you Wi-Fi? Because I'm definitely feeling a strong connection.",
        "Not fair looking that good without a warning label.",
        "I'm not a photographer, yet I can totally picture us together.",
        "If being adorable were a crime, you'd be serving life.",
        "Honestly, you owe me coffee for living rent-free in my mind.",
        "Plot twist: I didn't make this because I was bored.",
        "You're my favorite distraction—and I'm not even sorry.",
        "Tell me your free evening so I can plan our best date.",
        "Pretty sure my screen blushes whenever you text first.",
        "Is it getting warmer in here, or did you just scroll past?",
        "Saving the best table in town just for you and me.",
        "Warning: hanging out with me causes excessive smiling.",
        "You stole my attention—might as well steal my heart too.",
        "Okay, admit it—you're smiling right now, aren't you?"
      ],
      miss: [
        "I still replay our last conversation like my favorite movie.",
        "Wish I could fast-forward straight to seeing you again.",
        "Every good moment feels half-finished without telling you.",
        "Late nights feel a little too quiet without your texts.",
        "Even miles away, you're still the closest thing to my heart.",
        "Counting days feels slower whenever I'm missing you.",
        "I saw something funny today and reached for my phone—for you.",
        "The sky looks softer tonight; wish you were watching it with me.",
        "Missing you is weirdly warm—it just proves how real this is.",
        "I keep saving stories just to hear your laugh next time.",
        "Some songs hit twice as hard when you're not around.",
        "Just one hug from you would reset my whole week.",
        "If thoughts could teleport, I'd be sitting right next to you.",
        "Until we meet again, keep smiling for me."
      ]
    }
  },
  hinglish: {
    subtitle: {
      crush: "Ek chhoti si duniya jo bas tumhari muskaan ke liye banayi hai.",
      deep: "Har ek kadam me woh pyaar hai jo lafzon me nahi aata.",
      shy: "Woh baatein jo samne bolne me sharam aati thi—aaj likh di.",
      flirty: "Warning: neeche scroll karne se halka blush aa sakta hai.",
      miss: "Har us pal ke liye jab tumhari kami sabse zyada mehsoos hui."
    },
    finaleTitle: {
      crush: "Mujhe tum pasand ho, {name}.",
      deep: "Dil aa gaya hai tumpe, {name}.",
      shy: "Bas tum hi ho, {name}.",
      flirty: "Toh… coffee date pakki, {name}?",
      miss: "Bahut yaad aati ho, {name}."
    },
    finaleMsg: {
      crush: "Tumhare hone se aam din bhi khaas ban jaate hain. {feeling} Ek coffee saath chaloge?",
      deep: "Tumhare paas jo sukoon milta hai, woh kahin aur nahi. {feeling} Hamesha mere saath aise hi rehna.",
      shy: "Yeh message das baar likh ke mitaya hai kyunki tum best deserve karte ho. {feeling} Bas batana tha.",
      flirty: "Itna bada 3D staircase banaya hai sirf tumhe impress karne ke liye—ab toh haan banta hai na? {feeling}",
      miss: "Doori ne aur samjha diya ki tum mere liye kitne zaroori ho. {feeling} Jaldi milte hain na."
    },
    yesResponse: "Sabse best moment! Free hote hi text karna ✨",
    lines: {
      crush: [
        "Pehli baar jab tum muskuraaye, poori duniya tham si gayi thi.",
        "Tumhara naam screen pe aate hi chehre pe apne aap smile aa jaati hai.",
        "Shaam ki dhoop bhi ab tumhari tarah soft lagne lagi hai.",
        "Tumse paanch minute ki baat kab ghanton me badal jaati hai, pata hi nahi chalta.",
        "Tumhari hasi sach me meri favorite sound ban chuki hai.",
        "Bina koshish kiye itna magic kaise kar lete ho?",
        "Meri aadhi playlist ab chupchaap tumhari yaad dilati hai.",
        "Chhoti-chhoti baatein notice karna ab meri aadat ban gayi hai.",
        "Tumhari ek nazar poore haftey ki thakaan mita sakti hai.",
        "Aaj tak sirf suna tha connection ke baare me—tumse milke samjha.",
        "Tum us gaane jaise ho jise main kabhi skip nahi karna chahta.",
        "Aam din bhi tumhare aate hi filmy lagne lagte hain.",
        "Sach kahu? Itna cute hona illegal hona chahiye.",
        "Is staircase ka har kadam bas tumhare liye ek chhota sa ishara hai."
      ],
      deep: [
        "Is bhaagti duniya me tum ek pyaare se ghar jaise lagte ho.",
        "Tumhare saath khamoshi bhi baaton jitni hi haseen lagti hai.",
        "Jis pyaar se tum sabko dekhte ho, usi pe dil har baar haarta hai.",
        "Mere sabse mushkil din ka sabse shaant hissa tum ho.",
        "Tumhare saath har yaad ko baar-baar jeene ka mann karta hai.",
        "Tumhari wajah se mujhe apna best version banne ka mann karta hai.",
        "Din kahin bhi guzre, khayal aakhir me tumpe hi aake rukta hai.",
        "Kuch log zindagi me aate hi sab rang gehre kar dete hain.",
        "Mujhe perfect pal nahi chahiye—bas tumhare saath asli pal.",
        "Agar dil me bookmark hota, toh har favorite page tum hote.",
        "Shukriya meri duniya ko itna pyaara banane ke liye.",
        "Tum us khubsurat ittefaq jaise ho jiski dua maine maangi thi.",
        "Har kal me bas tumhara saath dikhta hai.",
        "Har dhadkan dheere se ab bas tumhara hi naam leti hai."
      ],
      shy: [
        "Nazrein jaldi hata leta hoon—kahin tumhe pata na chal jaaye.",
        "Tumhe 'hi' bolne se pehle man me das baar practice karta hoon.",
        "Tum paas aate hi main bhool jaata hoon ki kya bolne wala tha.",
        "Humari chhoti-chhoti baatein maine dil me save karke rakhi hain.",
        "Shayad yeh page woh keh de jo meri hichkichahat nahi keh paayi.",
        "Bheed me bhi meri nazar sabse pehle tumhe hi dhoondhti hai.",
        "Kabhi message type karta hoon, muskuraata hoon, aur delete kar deta hoon.",
        "Tumhare samne nervous hona ab mera full-time kaam ban gaya hai.",
        "Tumhe andaza bhi nahi din me kitni baar chupke se yaad aate ho.",
        "Socha nahi tha itni khamoshi se dil lag jaayega.",
        "Bas door se dekh lene se bhi din halka ho jaata hai.",
        "Yeh link bhejne me maine apni poori himmat laga di hai.",
        "Dil baar-baar ishara karta hai, par zubaan chup reh jaati hai.",
        "Ummeed hai yeh padhkar tum bhi utna hi muskuraao jitna main."
      ],
      flirty: [
        "Kya tum Wi-Fi ho? Kyunki dil seedha connect ho gaya hai.",
        "Bina warning label ke itna achha dikhna galat baat hai.",
        "Photographer nahi hoon, par humari vibe saath me perfect dikh rahi hai.",
        "Mere dimaag me rent-free rehne ka coffee bil toh banta hai.",
        "Sach batao—yeh dekh kar thodi si smile aayi na?",
        "Plot twist: maine yeh bore hoke nahi banaya hai.",
        "Tum mere sabse favorite distraction ho.",
        "Apna free evening bata do, baaki sab mujhpe chhod do.",
        "Screen bhi blush kar deti hai jab tum pehle text karte ho.",
        "Aaj mausam garam hai ya bas tumhari entry hui hai?",
        "Shehar ki sabse achhi café table reserve karne ka soch raha hoon.",
        "Mere saath ghoomoge toh zyada hasne ki aadat pad jaayegi.",
        "Dhyan toh chura hi liya hai, ab dil bhi le jaao.",
        "Chalo maano, aisa surprise kisi ne pehle nahi diya hoga!"
      ],
      miss: [
        "Humari aakhiri baat abhi bhi favorite movie ki tarah repeat hoti hai.",
        "Kaash time ko fast-forward karke seedha tumse mil sakoon.",
        "Koi bhi achha pal adhoora lagta hai jab tak tumhe na bataoon.",
        "Raatein bina tumhare text ke bahut shaant lagti hain.",
        "Door hoke bhi tum dil ke sabse kareeb ho.",
        "Tumhe miss karte waqt har ghanta do guna lamba lagta hai.",
        "Aaj kuch funny dekha aur haath seedha tumhare chat pe gaya.",
        "Aasmaan aaj bahut pyaara hai—kaash saath dekh paate.",
        "Tumhari yaad aana bhi achha lagta hai, ehsaas asli lagta hai.",
        "Agli baar milne ke liye hazaar baatein jama karke rakhi hain.",
        "Kuch gaane tumhari kami aur gehri kar dete hain.",
        "Bas ek mulaqat poore haftey ka mood theek kar degi.",
        "Agar khayal teleport ho paate, toh abhi tumhare paas hota.",
        "Jab tak milte nahi, mere liye aise hi muskuraate rehna."
      ]
    }
  },
  hindi: {
    subtitle: {
      crush: "तुम्हारी एक मुस्कान के नाम ये छोटी सी दुनिया।",
      deep: "हर सीढ़ी पर वो एहसास है जो शब्दों से ज़्यादा गहरा है।",
      shy: "वो बातें जो सामने कह न सका, आज यहाँ लिख दी हैं।",
      flirty: "थोड़ा संभल कर स्क्रॉल करना, मुस्कान आ सकती है।",
      miss: "हर उस पल के लिए जब तुम्हारी बहुत याद आई।"
    },
    finaleTitle: {
      crush: "मुझे तुम बहुत पसंद हो, {name}।",
      deep: "दिल बस तुम पर आ गया है, {name}।",
      shy: "हमेशा तुम ही थे, {name}।",
      flirty: "तो… एक कॉफ़ी साथ चलोगी, {name}?",
      miss: "बहुत याद आ रही है, {name}।"
    },
    finaleMsg: {
      crush: "तुम्हारे आने से आम दिन भी खास हो गए हैं। {feeling} क्या कभी कॉफ़ी पर चलें?",
      deep: "तुम्हारे पास जो सुकून है, वो कहीं और नहीं मिलता। {feeling} बस यूँ ही साथ रहना।",
      shy: "यह संदेश कई बार लिखकर मिटाया है क्योंकि तुम सबसे ख़ास हो। {feeling} बस कहना था।",
      flirty: "पूरा 3D स्टेयरकेस तुम्हारे लिए बनाया है—अब तो हाँ बनती है ना? {feeling}",
      miss: "दूरी ने और अहसास दिला दिया कि तुम कितने ख़ास हो। {feeling} जल्दी मिलते हैं।"
    },
    yesResponse: "सबसे खूबसूरत पल! फ़्री होते ही बताना ✨",
    lines: {
      crush: [
        "तुम्हारी पहली मुस्कान पर जैसे पूरा वक़्त ठहर गया था।",
        "तुम्हारा नाम देखते ही चेहरे पर अपने आप खुशी आ जाती है।",
        "हर ढलती शाम अब तुम्हारी तरह प्यारी लगती है।",
        "तुमसे पाँच मिनट की बात कब घंटों में बदल जाती है, पता नहीं चलता।",
        "तुम्हारी हँसी मेरी सबसे पसंदीदा आवाज़ बन गई है।",
        "बिना कोशिश किए इतनी जादुई कैसे लग लेती हो?",
        "मेरी प्लेलिस्ट के आधे गाने अब तुम्हारी याद दिलाते हैं।",
        "तुम्हारी छोटी-छोटी बातें अब मुझे बहुत पसंद आने लगी हैं।",
        "तुम्हारी एक झलक पूरे हफ़्ते की थकान दूर कर देती है।",
        "तुम उस गीत की तरह हो जिसे कभी बंद करने का मन नहीं करता।",
        "साधारण दिन भी तुम्हारे साथ फ़िल्मी लगने लगते हैं।",
        "दिल आजकल हर बहाने से बस तुम्हें ही सोचता है।"
      ],
      deep: [
        "इस तेज़ दुनिया में तुम एक प्यारे से घर जैसे लगते हो।",
        "तुम्हारे साथ ख़ामोशी भी उतनी ही सुकून देती है।",
        "तुम्हारी सादगी पर दिल हर बार नया होकर हार जाता है।",
        "थके हुए दिन का सबसे शांत और खूबसूरत हिस्सा तुम हो।",
        "तुम्हारे साथ हर लम्हा दोबारा जीने का मन करता है।",
        "तुम्हें देखकर हमेशा बेहतर इंसान बनने की प्रेरणा मिलती है।",
        "कुछ लोग ज़िंदगी में आकर हर रंग और गहरा कर देते हैं।",
        "मुझे परफेक्ट पल नहीं चाहिए—बस तुम्हारे साथ सच्चे पल।",
        "दिल के हर पन्ने पर बस तुम्हारा नाम लिखा है।",
        "हर धड़कन अब धीरे से सिर्फ़ तुम्हारा नाम लेती है।"
      ],
      shy: [
        "नज़रें जल्दी चुरा लेता हूँ—कहीं तुम्हें पता न चल जाए।",
        "तुमसे 'हैलो' कहने से पहले मन में दस बार सोचता हूँ।",
        "तुम पास आती हो तो मैं कहना क्या था, भूल जाता हूँ।",
        "हमारी छोटी-छोटी बातें मैंने यादों में सहेज रखी हैं।",
        "शायद ये पन्ना वो कह दे जो मेरी झिझक नहीं कह सकी।",
        "भीड़ में भी आँखें सबसे पहले तुम्हें ही ढूँढती हैं।",
        "तुम्हें अंदाज़ा नहीं दिन में कितनी बार चुपके से याद आते हो।",
        "बस दूर से देख लेने से भी दिन हल्का हो जाता है।",
        "ये लिंक भेजने में मैंने अपनी पूरी हिम्मत जुटाई है।",
        "उम्मीद है इसे पढ़कर तुम्हारे चेहरे पर प्यारी सी मुस्कान आए।"
      ],
      flirty: [
        "बिना चेतावनी के इतना अच्छा दिखना थोड़ा ग़लत है।",
        "मेरे दिमाग़ में रहने का एक कॉफ़ी बिल तो बनता है।",
        "सच बताना—इसे देखकर हल्की सी मुस्कान आई ना?",
        "तुम मेरा सबसे प्यारा डिस्ट्रैक्शन बन चुके हो।",
        "अपना फ़्री टाइम बता दो, बाकी प्लान मुझ पर छोड़ दो।",
        "ध्यान तो चुरा ही लिया, अब दिल भी ले जाओ।",
        "ऐसा सरप्राइज़ पहले कभी किसी ने दिया है?",
        "शहर की सबसे अच्छी कॉफ़ी तुम्हारे नाम रिज़र्व है।"
      ],
      miss: [
        "हमारी आख़िरी बातचीत आज भी बार-बार याद आती है।",
        "काश वक़्त आगे बढ़ाकर सीधे तुमसे मिल पाता।",
        "अच्छा पल अधूरा लगता है जब तक तुम्हें न बताऊँ।",
        "रातें तुम्हारे मैसेज के बिना थोड़ी शांत लगती हैं।",
        "दूर रहकर भी तुम दिल के सबसे करीब हो।",
        "अगली मुलाक़ात के लिए बहुत सी बातें जमा कर रखी हैं।",
        "आज आसमान बहुत सुंदर था—काश साथ देखते।",
        "जब तक मिलते नहीं, मेरे लिए ऐसे ही मुस्कुराते रहना।"
      ]
    }
  },
  tenglish: {
    subtitle: {
      crush: "Nee chirunavvu kosam kattina oka chinna andamaina prapancham.",
      deep: "Maatallo cheppaleni naa premaku prathi mettu oka gurthu.",
      shy: "Nee mundhu cheppadaaniki dhairyam leni maatalu ikkada raashaanu.",
      flirty: "Jaagrattaga scroll cheyi—chinna navvu raavochu!",
      miss: "Neevu gurthochina prathi kshanaaniki ee chinna kaanuka."
    },
    finaleTitle: {
      crush: "Nuvvante naaku chaala ishtam, {name}.",
      deep: "Naa manasu neeke ankitham, {name}.",
      shy: "Eppatiki nuvve, {name}.",
      flirty: "Mari… naatho coffee ki vasthava, {name}?",
      miss: "Ninnu chaala miss avuthunnaanu, {name}."
    },
    finaleMsg: {
      crush: "Nuvvu unnapati nundi saadhaarana rojulu kooda prathyekanga maaraayi. {feeling} Okasari coffee ki veldaama?",
      deep: "Nee daggara dorike prashaanthatha ekkadaa dorakadhu. {feeling} Eppatiki ilaage naa pakkana undu.",
      shy: "Ee message enno saarlu raasi maarchaanu—endukante nuvvu naaku antha prathyekam. {feeling}",
      flirty: "Nee kosame 3D staircase cheshaanu—ippudaina okay antaava? {feeling}",
      miss: "Dooram perigekoddi nuvvu naakentha mukhyamo marinthaa arthamavuthondhi. {feeling} Thwaralo kaluddaam."
    },
    yesResponse: "Best moment! Free ainappudu message cheyi ✨",
    lines: {
      crush: [
        "Modhatisaari nuvvu navvinappudu naa prapanchame aagipoyinatlu anipinchindhi.",
        "Screen meeda nee peru kanipisthe chaalu, naaku theliyakundane navvosthundhi.",
        "Prathi saayanthram neelaage vechaga, andamga anipisthundhi.",
        "Neetho aidhu nimishaalu maatlaadithe gantalu ela gadichipothaayo theleedhu.",
        "Nee navvu nijamga naa favourite sound ayipoyindhi.",
        "Naa playlist lo sagam paatalu ippudu ninne gurthu chesthaayi.",
        "Nee chinna chinna alavaatlanni naaku chaala nachuthunnaayi.",
        "Nee oka choopu naa alasatananthaa maayam chesthundhi.",
        "Eppudu choodani oka chinna magic nee daggara undhi.",
        "Roju roju nee meeda naa ishtam inkonchem peruguthundhi.",
        "Prathi mettu nee gurinchi aalochinchadaanike oka chinna saaku.",
        "Saadhaarana rojulu kooda neetho unte cinema laaga anipisthaayi."
      ],
      deep: [
        "Ee busy prapancham lo nuvvu naaku oka andamaina intilaantivi.",
        "Neetho unnappudu mounam kooda chaala andamga untundhi.",
        "Nuvvu choope manchithaname nannu prathisaari aakattukuntundhi.",
        "Naa prathi manchi aalochana nee daggare modhalavuthundhi.",
        "Neetho gadipina prathi kshanam malli malli jeevinchaalanipisthundhi.",
        "Naa bhavishyathu lo prathi page lo nee peru undaalani korukuntunna.",
        "Nuvvu naa jeevitham loki vachaake rangulanni marinthaa andamga maaraayi.",
        "Thanks naa rojulanu intha andamga maarchinandhuku.",
        "Manasulo bookmark unte, prathi favourite page nuvve.",
        "Nuvvu naaku dorkadam nijamga oka andamaina adrushtam."
      ],
      shy: [
        "Neeku thelusthundhemo ani kallu pakkaku thippukuntaanu.",
        "Neeku 'hi' cheppe mundhu manasulo padhisaarlu practice chestha.",
        "Nuvvu daggariki vasthe nenem cheppaalo marchipotha.",
        "Ee page naa siggu valla cheppaleni maatalanu chepthundhemo.",
        "Entha pedda gumpulo aina naa kallu ninne vethukuthaayi.",
        "Rojulo enno saarlu nee gurinchi nishabdanga aalochisthaanu.",
        "Neeku ee link pampadaaniki naa poorthi dhairyam vaadaanu.",
        "Idhi chadivi nuvvu chinnaga navvithe naaku adhe chaalu.",
        "Message type chesi, navvi, rendu saarlu delete chesi pampaanu.",
        "Nee pakkana nervous avvadam ippudu naa routine ayipoyindhi."
      ],
      flirty: [
        "Intha andamga kanipinchadaaniki chinna warning ivvaali kadha!",
        "Naa manasulo free ga untunnandhuku oka coffee baaki unnaav.",
        "Nijam cheppu—ippudu navvuthunnaav kadha?",
        "Nuvvu naa favourite distraction ayipoyaav.",
        "Nee free time cheppu, manchi date plan chestha.",
        "Manasu dhochesukunnaav—ippudu ee staircase kooda neeke.",
        "Ilaanti surprise eppudaina vachindhaa?",
        "Mana iddariki best coffee table ready!",
        "Nuvvu first text chesthe naa phone screen kooda blush avuthundhi.",
        "Plot twist: bore kotti kaadhu, nee kosame cheshaanu!"
      ],
      miss: [
        "Mana chivari sambhaashana naaku malli malli gurthosthoone untundhi.",
        "Kaalam mundhukelli ventane ninnu kalavaalanipisthondhi.",
        "Edhaina manchi jarigithe mundhu neeke cheppaalanipisthundhi.",
        "Nee message lekunda raathrulu konchem nishabdanga untaayi.",
        "Dooramga unnaa naa gundeku nuvve daggaraga unnaav.",
        "Tharvaatha kalisinappudu cheppadaaniki enno kathalu daachaanu.",
        "Eeroju aakaasham chaala andamga undhi—nuvvu unte baagundedhi.",
        "Malli kalisedhaaka naa kosam ilaage navvuthu undu.",
        "Ninnu miss avvadam kooda oka rakamaina sweet feeling.",
        "Oka chinna hug tho naa week motham reset avuthundhi."
      ]
    }
  },
  telugu: {
    subtitle: {
      crush: "నీ చిరునవ్వు కోసం కట్టిన ఒక చిన్న అందమైన ప్రపంచం.",
      deep: "మాటల్లో చెప్పలేని నా ప్రేమకు ప్రతి మెట్టు ఒక గుర్తు.",
      shy: "నీ ముందు చెప్పడానికి ధైర్యం లేని మాటలు ఇక్కడ రాశాను.",
      flirty: "జాగ్రత్తగా స్క్రోల్ చేయి—చిన్న నవ్వు రావచ్చు!",
      miss: "నీవు గుర్తొచ్చిన ప్రతి క్షణానికి ఈ చిన్న కానుక."
    },
    finaleTitle: {
      crush: "నువ్వంటే నాకు చాలా ఇష్టం, {name}.",
      deep: "నా మనసు నీకే అంకితం, {name}.",
      shy: "ఎప్పటికీ నువ్వే, {name}.",
      flirty: "మరి… నాతో కాఫీకి వస్తావా, {name}?",
      miss: "నిన్ను చాలా మిస్ అవుతున్నాను, {name}."
    },
    finaleMsg: {
      crush: "నువ్వు ఉన్నప్పటి నుండి సాధారణ రోజులు కూడా ప్రత్యేకంగా మారాయి. {feeling} ఒకసారి కాఫీకి వెళ్దామా?",
      deep: "నీ దగ్గర దొరికే ప్రశాంతత ఎక్కడా దొరకదు. {feeling} ఎప్పటికీ ఇలాగే నా పక్కన ఉండు.",
      shy: "ఈ మెసేజ్ ఎన్నోసార్లు రాసి మార్చాను—ఎందుకంటే నువ్వు నాకు అంత ప్రత్యేకం. {feeling}",
      flirty: "నీ కోసమే 3D స్టేర్‌కేస్ చేశాను—ఇప్పుడైనా ఓకే అంటావా? {feeling}",
      miss: "దూరం పెరిగేకొద్దీ నువ్వు నాకెంత ముఖ్యమో మరింత అర్థమవుతోంది. {feeling} త్వరలో కలుద్దాం."
    },
    yesResponse: "బెస్ట్ మూమెంట్! ఫ్రీ అయినప్పుడు మెసేజ్ చేయి ✨",
    lines: {
      crush: [
        "మొదటిసారి నువ్వు నవ్వినప్పుడు నా ప్రపంచమే ఆగిపోయినట్లు అనిపించింది.",
        "స్క్రీన్ మీద నీ పేరు కనిపిస్తే చాలు, నాకు తెలియకుండానే నవ్వొస్తుంది.",
        "ప్రతి సాయంత్రం నీలాగే వెచ్చగా, అందంగా అనిపిస్తుంది.",
        "నీతో ఐదు నిమిషాలు మాట్లాడితే గంటలెలా గడిచిపోతాయో తెలీదు.",
        "నీ నవ్వు నిజంగా నా ఫేవరెట్ సౌండ్ అయిపోయింది.",
        "నా ప్లేలిస్ట్‌లో సగం పాటలు ఇప్పుడూ నిన్నే గుర్తుచేస్తాయి.",
        "నీ చిన్న చిన్న అలవాట్లన్నీ నాకు చాలా నచ్చుతున్నాయి.",
        "నీ ఒక చూపు నా అలసటనంతా మాయం చేస్తుంది."
      ],
      deep: [
        "ఈ బిజీ ప్రపంచంలో నువ్వు నాకు ఒక అందమైన ఇంటిలాంటివి.",
        "నీతో ఉన్నప్పుడు మౌనం కూడా చాలా అందంగా ఉంటుంది.",
        "నువ్వు చూపే మంచితనమే నన్ను ప్రతిసారీ ఆకట్టుకుంటుంది.",
        "నా ప్రతి మంచి ఆలోచన నీ దగ్గరే మొదలవుతుంది.",
        "నీతో గడిపిన ప్రతి క్షణం మళ్ళీ మళ్ళీ జీవించాలనిపిస్తుంది.",
        "నా భవిష్యత్తులో ప్రతి పేజీలో నీ పేరు ఉండాలని కోరుకుంటున్నా.",
        "నువ్వు నా జీవితంలోకి వచ్చాకే రంగులన్నీ మరింత అందంగా మారాయి.",
        "థాంక్స్ నా రోజులను ఇంత అందంగా మార్చినందుకు."
      ],
      shy: [
        "నీకు తెలుస్తుందేమో అని కళ్ళు పక్కకు తిప్పుకుంటాను.",
        "నీకు 'హాయ్' చెప్పే ముందు మనసులో పదిసార్లు ప్రాక్టీస్ చేస్తా.",
        "నువ్వు దగ్గరికి వస్తే నేనేం చెప్పాలో మర్చిపోతా.",
        "ఈ పేజీ నా సిగ్గు వల్ల చెప్పలేని మాటలను చెప్తుందేమో.",
        "ఎంత పెద్ద గుంపులోనైనా నా కళ్ళు నిన్నే వెతుకుతాయి.",
        "రోజులో ఎన్నోసార్లు నీ గురించి నిశ్శబ్దంగా ఆలోచిస్తాను.",
        "నీకు ఈ లింక్ పంపడానికి నా పూర్తి ధైర్యం వాడాను.",
        "ఇది చదివి నువ్వు చిన్నగా నవ్వితే నాకు అదే చాలు."
      ],
      flirty: [
        "ఇంత అందంగా కనిపించడానికి చిన్న వార్నింగ్ ఇవ్వాలి కదా!",
        "నా మనసులో ఉచితంగా ఉంటున్నందుకు ఒక కాఫీ బాకీ ఉన్నావ్.",
        "నిజం చెప్పు—ఇప్పుడు నవ్వుతున్నావ్ కదా?",
        "నువ్వు నా ఫేవరెట్ డిస్ట్రాక్షన్ అయిపోయావ్.",
        "నీ ఫ్రీ టైం చెప్పు, మంచి డేట్ ప్లాన్ చేస్తా.",
        "మనసు దోచేసుకున్నావ్—ఇప్పుడు ఈ స్టేర్‌కేస్ కూడా నీకే.",
        "ఇలాంటి సర్‌ప్రైజ్ ఎప్పుడైనా వచ్చిందా?",
        "మన ఇద్దరికీ బెస్ట్ కాఫీ టేబుల్ రెడీ!"
      ],
      miss: [
        "మన చివరి సంభాషణ నాకు మళ్ళీ మళ్ళీ గుర్తొస్తూనే ఉంటుంది.",
        "కాలం ముందుకెళ్ళి వెంటనే నిన్ను కలవాలనిపిస్తోంది.",
        "ఏదైనా మంచి జరిగితే ముందు నీకే చెప్పాలనిపిస్తుంది.",
        "నీ మెసేజ్ లేకుండా రాత్రులు కొంచెం నిశ్శబ్దంగా ఉంటాయి.",
        "దూరంగా ఉన్నా నా గుండెకు నువ్వే దగ్గరగా ఉన్నావ్.",
        "తర్వాత కలిసినప్పుడు చెప్పడానికి ఎన్నో కథలు దాచాను.",
        "ఈరోజు ఆకాశం చాలా అందంగా ఉంది—నువ్వు ఉంటే బాగుండేది.",
        "మళ్ళీ కలిసేదాకా నా కోసం ఇలాగే నవ్వుతూ ఉండు."
      ]
    }
  },
  tamil: {
    subtitle: {
      crush: "உன் சிரிப்புக்காக உருவாக்கிய ஒரு சின்ன அழகான உலகம்.",
      deep: "வார்த்தைகளில் சொல்ல முடியாத என் அன்பின் ஒவ்வொரு படியும்.",
      shy: "நேரில் சொல்லத் தயங்கிய விஷயங்களை இங்கே எழுதியிருக்கிறேன்.",
      flirty: "கவனமா ஸ்க்ரோல் பண்ணு—சின்ன வெட்கம் வரலாம்!",
      miss: "உன் நினைவு வந்த ஒவ்வொரு நொடிக்கும் இந்த சிறிய பரிசு."
    },
    finaleTitle: {
      crush: "எனக்கு உன்னை ரொம்ப பிடிக்கும், {name}.",
      deep: "என் மனசு முழுசா உன்னோடதான், {name}.",
      shy: "எப்போதுமே நீதான், {name}.",
      flirty: "அப்போ… ஒரு காபி போகலாமா, {name}?",
      miss: "உன்னை ரொம்ப மிஸ் பண்றேன், {name}."
    },
    finaleMsg: {
      crush: "நீ வந்ததுல இருந்து சாதாரண நாட்களும் அழகாகிடுச்சு. {feeling} ஒருநாள் காபிக்கு போகலாமா?",
      deep: "உன் பக்கத்தில் இருக்கும் அமைதி வேற எங்கேயும் கிடைக்காது. {feeling} எப்பவும் இப்படியே இரு.",
      shy: "இந்த மெசேஜை பலமுறை எழுதி அழிச்சிருக்கேன்—நீ அவ்வளவு ஸ்பெஷல். {feeling}",
      flirty: "உனக்காகவே 3D ஸ்டேர்கேஸ் பண்ணிருக்கேன்—இப்போவாச்சும் ஓகே சொல்லுவியா? {feeling}",
      miss: "தூரம் தான் நீ எனக்கு எவ்வளவு முக்கியம்ன்னு புரிய வச்சது. {feeling} சீக்கிரம் சந்திப்போம்."
    },
    yesResponse: "சூப்பர் மொமென்ட்! ஃப்ரீயா இருக்கும்போது மெசேஜ் பண்ணு ✨",
    lines: {
      crush: [
        "முதல் முறை நீ சிரிச்சப்போ, என் உலகமே கொஞ்சம் நின்னு போச்சு.",
        "ஸ்க்ரீன்ல உன் பேர் வந்தாலே, என் முகத்துல தானா சிரிப்பு வந்துடும்.",
        "உன்னோட அஞ்சு நிமிஷம் பேசினாலும் மணி நேரமே போயிடும்.",
        "உன் சிரிப்புதான் இப்போ என் ஃபேவரைட் சவுண்ட்.",
        "என் பிளேலிஸ்ட்ல பாதி பாட்டு உன்னைதான் நினைவுபடுத்துது.",
        "உன் சின்ன சின்ன பழக்கங்கள் எல்லாமே எனக்கு ரொம்ப பிடிக்குது.",
        "உன் ஒரு பார்வை என் எல்லா சோர்வையும் போக்கிடும்.",
        "சாதாரண நாட்களும் உன்னோட இருக்கும்போது சினிமா மாதிரி இருக்கு."
      ],
      deep: [
        "இந்த வேகமான உலகத்துல நீ ஒரு அழகான வீடு மாதிரி.",
        "உன் கூட இருக்கும்போது மௌனமும் ரொம்ப அழகா இருக்கும்.",
        "உன் நல்ல மனசுதான் என்னை மறுபடியும் மறுபடியும் ஈர்க்குது.",
        "என் ஒவ்வொரு நாளும் உன் நினைவோடதான் முடியுது.",
        "உன்னோட பழைய நினைவுகளை மறுபடியும் வாழணும்னு தோணுது.",
        "என் எதிர்காலப் பக்கங்கள்ல நீ இருக்கணும்னு ஆசைப்படுறேன்.",
        "என் வாழ்க்கையில நீ வந்ததுக்கு அப்புறம் எல்லாம் பிரகாசமா இருக்கு.",
        "இந்த அழகான தருணங்களுக்கு ரொம்ப நன்றி."
      ],
      shy: [
        "உனக்குத் தெரிஞ்சுடுமோன்னு சீக்கிரம் பார்வையைத் திருப்பிக்குவேன்.",
        "உன்கிட்ட 'ஹாய்' சொல்றதுக்கு முன்னாடி பத்து முறை யோசிப்பேன்.",
        "நீ பக்கத்துல வந்தா என்ன சொல்லணும்னு மறந்துடுவேன்.",
        "என் தயக்கத்தால சொல்ல முடியாததை இந்த பேஜ் சொல்லும்.",
        "கூட்டத்துலயும் என் கண்ணு முதல்ல உன்னைதான் தேடும்.",
        "ஒரு நாள்ல எத்தனை முறை உன்னை நினைக்கிறேன்னு எனக்கே தெரியாது.",
        "இந்த லிங்கை அனுப்ப என் முழு தைரியத்தையும் எடுத்தேன்.",
        "இதைப் படிச்சிட்டு நீ சிரிச்சா அதுவே எனக்குப் போதும்."
      ],
      flirty: [
        "வார்னிங் இல்லாம இவ்வளவு அழகா இருக்கறது தப்புதான்!",
        "என் மனசுல ஃப்ரீயா இருக்கறதுக்கு ஒரு காபி பாக்கி இருக்கு.",
        "உண்மையைச் சொல்லு—இப்போ நீ சிரிக்கிற தானே?",
        "நீ என் ஃபேவரைட் டிஸ்ட்ராக்ஷன் ஆயிட்ட.",
        "உன் ஃப்ரீ டைம் சொல்லு, சூப்பர் டேட் பிளான் பண்றேன்.",
        "கவனத்தைக் கொள்ளையடிச்சிட்ட—இப்போ மனசையும் எடுத்துக்கோ.",
        "இப்படி ஒரு சர்ப்ரைஸ் இதுக்கு முன்னாடி வந்திருக்கா?",
        "நமக்காக பெஸ்ட் காபி டேபிள் காத்துக்கிட்டு இருக்கு."
      ],
      miss: [
        "நம்ம கடைசியா பேசினது இன்னும் திரும்பத் திரும்ப நினைவுக்கு வருது.",
        "நேரத்தை முன்னாடி தள்ளி உடனே உன்னைப் பார்க்கணும்னு இருக்கு.",
        "எந்த நல்ல விஷயம் நடந்தாலும் முதல்ல உன்கிட்டதான் சொல்லணும்.",
        "உன் மெசேஜ் இல்லாம இரவுகள் ரொம்ப அமைதியா இருக்கு.",
        "தூரமா இருந்தாலும் என் இதயத்துக்கு நீதான் ரொம்பப் பக்கம்.",
        "அடுத்த முறை பார்க்கும்போது சொல்ல நிறைய விஷயங்கள் வச்சிருக்கேன்.",
        "இன்னைக்கு வானம் ரொம்ப அழகா இருந்துச்சு—நீ இருந்தா நல்லா இருக்கும்.",
        "மறுபடியும் பார்க்கிற வரை எனக்காக இப்படியே சிரிச்சிட்டிரு."
      ]
    }
  }
};

// Track previously used quotes so Regenerate never repeats back-to-back sets
const usedQuoteHistory = new Map();

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getUniqueQuotes(lang, mood, count) {
  const poolObj = QUOTE_POOLS[lang] || QUOTE_POOLS.english;
  const fullPool = poolObj.lines[mood] || poolObj.lines.crush;
  const key = `${lang}:${mood}`;
  const prevUsed = usedQuoteHistory.get(key) || new Set();

  let fresh = shuffleArray(fullPool.filter(q => !prevUsed.has(q)));
  if (fresh.length < count) {
    // Refill from remaining shuffled lines once pool exhausted, still avoiding duplicates in this set
    const remainder = shuffleArray(fullPool.filter(q => !fresh.includes(q)));
    fresh = [...fresh, ...remainder];
    prevUsed.clear();
  }

  const picked = fresh.slice(0, count);
  picked.forEach(q => prevUsed.add(q));
  usedQuoteHistory.set(key, prevUsed);
  return picked;
}

function applyGeneratedQuotes({ lang, mood, name, feelingText }) {
  const poolObj = QUOTE_POOLS[lang] || QUOTE_POOLS.english;
  const safeName = (name || PRESETS[currentGender].defaultName).trim();
  const safeFeeling = feelingText ? `("${feelingText.trim()}")` : "";

  const quotes = getUniqueQuotes(lang, mood, stepsData.length);
  stepsData = stepsData.map((step, i) => ({
    ...step,
    caption: quotes[i % quotes.length]
  }));

  const subtitle = (poolObj.subtitle[mood] || poolObj.subtitle.crush);
  const fTitle = (poolObj.finaleTitle[mood] || poolObj.finaleTitle.crush).replace("{name}", safeName);
  const fMsg = (poolObj.finaleMsg[mood] || poolObj.finaleMsg.crush)
    .replace("{feeling}", safeFeeling)
    .replace(/\s{2,}/g, " ")
    .trim();

  inputName.value = safeName;
  inputSubtitle.value = subtitle;
  inputFinaleTitle.value = fTitle;
  inputFinaleMsg.value = fMsg;

  headerTitle.textContent = safeName;
  crushNameHeading.textContent = safeName;
  heroSubtitle.textContent = subtitle;
  finaleTitle.textContent = fTitle;
  finaleMessage.textContent = fMsg;

  buildStaircase();
}

const PRESETS = {
  female: {
    label: "For Her",
    defaultName: "Ananya",
    subtitle: "Every little moment with you feels like climbing a dream.",
    finaleTitle: "I really like you.",
    finaleMessage: "You make ordinary days feel warm and unforgettable. I built this tiny staircase just so you'd know how special you are to me. Would you go out for coffee with me sometime?",
    yesResponse: "Best moment ever! Text me when you're free ✨",
    steps: [
      { src: makeArtCard(1, "First Glance", "#2c1028", "#6f254f", "#c95b7a", "✨"), caption: "The first time you smiled, everything around me went quiet." },
      { src: makeArtCard(2, "Golden Hour", "#2a142d", "#5b2a66", "#d97ca3", "🌅"), caption: "Somehow every sunset reminds me of how warm you feel." },
      { src: makeArtCard(3, "Late Talks", "#161936", "#3b2c68", "#a8648f", "🌙"), caption: "Five minutes talking to you always turns into hours." },
      { src: makeArtCard(4, "Little Laughs", "#2c1620", "#82314b", "#f08c9d", "🌸"), caption: "Your laugh is honestly my favorite sound in the world." },
      { src: makeArtCard(5, "Coffee Vibes", "#22141b", "#64343f", "#cf8873", "☕"), caption: "I keep saving the best cafés in town just to go with you." },
      { src: makeArtCard(6, "Quiet Magic", "#141d30", "#2f3d69", "#8c72a6", "💫"), caption: "Even ordinary days feel cinematic when you're around." },
      { src: makeArtCard(7, "One Song", "#251126", "#742857", "#e07094", "🎵"), caption: "Half my playlist quietly reminds me of you now." },
      { src: makeArtCard(8, "Every Step", "#1f0f24", "#5d2248", "#ff7a9c", "💌"), caption: "Every step up this staircase leads to just one thing..." }
    ]
  },
  male: {
    label: "For Him",
    defaultName: "Arjun",
    subtitle: "Somehow you turned ordinary days into my favorite memories.",
    finaleTitle: "I'm glad it's you.",
    finaleMessage: "Talking to you is effortlessly the best part of my day. I built this tiny staircase just to tell you how much I adore your vibe. Coffee together sometime?",
    yesResponse: "Made my whole day! Let's plan it soon ✨",
    steps: [
      { src: makeArtCard(1, "First Vibe", "#0a1628", "#17325c", "#4f86c6", "✨"), caption: "The moment we started talking, it just felt easy." },
      { src: makeArtCard(2, "Late Drives", "#0d1a2e", "#1d3b66", "#5e98b8", "🌃"), caption: "City lights and good music always make me think of you." },
      { src: makeArtCard(3, "Midnight Chats", "#101830", "#23366d", "#6ea8ff", "🌙"), caption: "Somehow every late-night chat with you flies by." },
      { src: makeArtCard(4, "Your Smile", "#0e2233", "#1e4b6b", "#64c4c1", "⚡"), caption: "That effortless smile of yours fixes my worst days." },
      { src: makeArtCard(5, "Coffee Run", "#0b1929", "#1d3954", "#6fa2bd", "☕"), caption: "Still looking forward to that coffee date we keep joking about." },
      { src: makeArtCard(6, "Calm Energy", "#0d1626", "#233457", "#84a5d8", "💫"), caption: "Being around you feels calm, real, and genuinely happy." },
      { src: makeArtCard(7, "One Track", "#0b1e30", "#1c4066", "#5ea4e6", "🎧"), caption: "Every good song on my playlist reminds me of you now." },
      { src: makeArtCard(8, "Every Step", "#091526", "#183359", "#7aa8ff", "💙"), caption: "Every step up this staircase leads to just one thing..." }
    ]
  }
};

let currentGender = "female";
let DEFAULT_STEPS = PRESETS.female.steps;
let stepsData = DEFAULT_STEPS.map(s => ({ ...s }));
let hasCustomPhotos = false;
let activeIndex = 0;
let currentProgress = 0;
let targetProgress = 0;
let autoTour = false;
let autoTourRaf = null;

// DOM refs
const staircaseEl = document.getElementById("staircase");
const heroOverlay = document.getElementById("heroOverlay");
const captionHud = document.getElementById("captionHud");
const stepBadge = document.getElementById("stepBadge");
const stepCaption = document.getElementById("stepCaption");
const finaleCard = document.getElementById("finaleCard");
const progressFill = document.getElementById("progressFill");
const progressDots = document.getElementById("progressDots");
const headerTitle = document.getElementById("headerTitle");
const crushNameHeading = document.getElementById("crushNameHeading");
const heroSubtitle = document.getElementById("heroSubtitle");
const finaleTitle = document.getElementById("finaleTitle");
const finaleMessage = document.getElementById("finaleMessage");
const yesResponse = document.getElementById("yesResponse");

// Build 3D Staircase DOM safely (no innerHTML interpolation of user content)
let stepEls = [];
function isSafeImageSrc(src) {
  if (typeof src !== "string") return false;
  if (
    src.startsWith("data:image/png;base64,") ||
    src.startsWith("data:image/jpeg;base64,") ||
    src.startsWith("data:image/webp;base64,") ||
    src.startsWith("data:image/gif;base64,") ||
    src.startsWith("data:image/svg+xml;charset=UTF-8,")
  ) return true;
  const cfg = window.SUPABASE_CONFIG;
  if (cfg && cfg.url && src.startsWith(`${cfg.url}/storage/v1/object/sign/${cfg.bucket}/`)) {
    return true;
  }
  return false;
}

function buildStaircase() {
  staircaseEl.textContent = "";
  progressDots.textContent = "";
  stepEls = [];

  stepsData.forEach((item, i) => {
    const step = document.createElement("div");
    step.className = "stair-step";

    const card = document.createElement("div");
    card.className = "stair-card";

    const tape = document.createElement("div");
    tape.className = `polaroid-tape ${i % 2 === 0 ? "tape-left" : "tape-right"}`;
    tape.setAttribute("aria-hidden", "true");
    card.appendChild(tape);

    const imgWrap = document.createElement("div");
    imgWrap.className = "card-image-wrap";

    const img = document.createElement("img");
    img.src = isSafeImageSrc(item.src) ? item.src : DEFAULT_STEPS[i % DEFAULT_STEPS.length].src;
    img.alt = `Memory ${i + 1}`;
    img.loading = "lazy";
    img.decoding = "async";

    const badge = document.createElement("span");
    badge.className = "card-step-num";
    badge.textContent = String(i + 1).padStart(2, "0");

    imgWrap.appendChild(img);
    imgWrap.appendChild(badge);

    const meta = document.createElement("div");
    meta.className = "card-meta";
    const cap = document.createElement("p");
    cap.textContent = String(item.caption || "").slice(0, 180);
    const frameStamp = document.createElement("span");
    frameStamp.className = "card-frame-stamp";
    frameStamp.setAttribute("aria-hidden", "true");
    frameStamp.textContent = `FRM ${String(i + 1).padStart(2, "0")} · 35MM`;
    meta.appendChild(cap);
    meta.appendChild(frameStamp);

    const ledge = document.createElement("div");
    ledge.className = "step-ledge";

    card.appendChild(imgWrap);
    card.appendChild(meta);
    step.appendChild(card);
    step.appendChild(ledge);

    step.addEventListener("click", () => {
      openLightbox(img.src, cap.textContent);
    });

    staircaseEl.appendChild(step);
    stepEls.push(step);

    // Progress dot
    const dot = document.createElement("button");
    dot.className = "progress-dot";
    dot.type = "button";
    dot.title = `Step ${i + 1}`;
    dot.setAttribute("aria-label", `Jump to step ${i + 1}`);
    dot.addEventListener("click", () => scrollToStep(i));
    progressDots.appendChild(dot);
  });

  // Update scroll height so each step feels unhurried
  const spacer = document.getElementById("scrollSpacer");
  spacer.style.height = `${Math.max(550, (stepsData.length + 2.2) * 85)}vh`;

  updateScrollBounds();
  renderCaptionEditors();
  updateScene();
}

let cachedMaxScroll = 1;
function updateScrollBounds() {
  cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
}

function getScrollProgress() {
  return Math.min(1, Math.max(0, window.scrollY / cachedMaxScroll));
}

function scrollToStep(idx) {
  const total = stepsData.length;
  // Step positions occupy progress [0.12 .. 0.84]
  const p = 0.12 + (idx / Math.max(1, total - 1)) * 0.72;
  window.scrollTo({ top: p * cachedMaxScroll, behavior: "smooth" });
}

// Helical 3D Round Staircase Math (non-overlapping chord geometry + depth sorting)
function updateScene() {
  const isMobile = window.innerWidth < 640;
  // Wide chord spacing guarantees adjacent cards never slice or overlap
  const radius = isMobile ? 255 : 375;
  const anglePerStep = isMobile ? 62 : 56; // degrees around the spiral axis
  const verticalStep = isMobile ? 195 : 215; // vertical climb per step
  const total = stepsData.length;

  // Map scroll progress 0..1 to continuous step camera coordinate
  const climbSpan = Math.max(1, total - 1);
  const cameraStep = ((currentProgress - 0.10) / 0.74) * climbSpan;

  // Smooth continuous camera distance (no abrupt jump at 0.08)
  const leadT = Math.min(1, Math.max(0, currentProgress / 0.10));
  const sceneZ = isMobile
    ? (-340 + leadT * 60)
    : (-270 + leadT * 90);
  const cameraAngle = -cameraStep * anglePerStep;
  const cameraY = cameraStep * verticalStep;

  staircaseEl.style.transform = `translate3d(0px, ${cameraY.toFixed(1)}px, ${sceneZ.toFixed(1)}px) rotateY(${cameraAngle.toFixed(2)}deg)`;

  // Place each step along the helix & sort strictly by z-depth relative to camera
  let closestIdx = 0;
  let minDiff = Infinity;

  stepEls.forEach((el, i) => {
    const theta = i * anglePerStep;
    const y = -i * verticalStep;
    const relRad = ((theta + cameraAngle) * Math.PI) / 180;
    const depth = Math.cos(relRad); // +1 front, -1 back

    el.style.transform = `rotateY(${theta}deg) translateZ(${radius}px) translateY(${y}px)`;

    const diff = Math.abs(i - cameraStep);
    if (diff < minDiff) {
      minDiff = diff;
      closestIdx = i;
    }

    // Strict back-to-front z-index prevents cards cutting over the active card
    el.style.zIndex = String(Math.round((depth + 1) * 50) + (diff < 0.55 ? 40 : 0));

    let opacity;
    if (currentProgress > 0.89) {
      opacity = Math.max(0, 0.5 - (currentProgress - 0.89) * 5.5);
    } else if (diff > 2.2 || depth < -0.15) {
      opacity = 0;
    } else {
      opacity = Math.max(0, Math.min(1, (1 - diff * 0.34) * (0.45 + 0.65 * Math.max(0, depth))));
    }

    el.style.opacity = opacity.toFixed(3);
    el.style.visibility = opacity < 0.03 ? "hidden" : "visible";
    el.style.pointerEvents = opacity < 0.25 ? "none" : "auto";
    el.style.filter = "none";
    el.classList.toggle("is-active", diff < 0.52 && currentProgress >= 0.08 && currentProgress <= 0.88);
  });

  // Hero fade out as user begins climbing
  const heroAlpha = Math.max(0, 1 - currentProgress / 0.10);
  heroOverlay.style.opacity = heroAlpha.toFixed(3);
  heroOverlay.style.transform = `translate3d(0, ${(-currentProgress * 150).toFixed(1)}px, 0) scale(${(1 - currentProgress * 0.18).toFixed(3)})`;
  heroOverlay.style.visibility = heroAlpha <= 0.01 ? "hidden" : "visible";

  // Active caption HUD
  const showHud = currentProgress >= 0.10 && currentProgress <= 0.86;
  captionHud.classList.toggle("visible", showHud);
  if (closestIdx !== activeIndex || showHud) {
    activeIndex = closestIdx;
    stepBadge.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    stepCaption.textContent = stepsData[activeIndex]?.caption || "";
  }

  // Finale reveal at top of staircase
  const showFinale = currentProgress >= 0.89;
  finaleCard.classList.toggle("visible", showFinale);

  // Progress rail
  progressFill.style.height = `${(currentProgress * 100).toFixed(1)}%`;
  const dots = progressDots.querySelectorAll(".progress-dot");
  dots.forEach((d, idx) => {
    d.classList.toggle("active", idx === activeIndex && showHud);
  });
}

// Smooth animation loop (lerp — faster snap on touch devices)
function animate() {
  targetProgress = getScrollProgress();
  const delta = targetProgress - currentProgress;
  if (Math.abs(delta) > 0.0004) {
    currentProgress += delta * 0.16;
    updateScene();
  }
  requestAnimationFrame(animate);
}
window.addEventListener("resize", () => {
  updateScrollBounds();
  updateScene();
});

// Auto-tour climb
const autoTourBtn = document.getElementById("autoTourBtn");
autoTourBtn.addEventListener("click", () => {
  autoTour = !autoTour;
  autoTourBtn.classList.toggle("active", autoTour);
  if (autoTour) {
    if (getScrollProgress() > 0.94) window.scrollTo({ top: 0 });
    stepAutoTour();
  } else if (autoTourRaf) {
    cancelAnimationFrame(autoTourRaf);
  }
});

function stepAutoTour() {
  if (!autoTour) return;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  if (window.scrollY >= maxScroll - 2) {
    autoTour = false;
    autoTourBtn.classList.remove("active");
    return;
  }
  window.scrollBy(0, Math.max(2.6, maxScroll * 0.0014));
  autoTourRaf = requestAnimationFrame(stepAutoTour);
}

// Stop auto-tour on manual wheel/touch
window.addEventListener("wheel", () => {
  if (autoTour) {
    autoTour = false;
    autoTourBtn.classList.remove("active");
  }
}, { passive: true });

// Finale actions & Confetti
document.getElementById("replayBtn").addEventListener("click", () => {
  yesResponse.textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const recipientNoteInput = document.getElementById("recipientNoteInput");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
let activeSharedSlug = "";

async function sendRecipientReply(decision) {
  const isYes = decision === "yes";
  const lang = (welcomeLangSelect && welcomeLangSelect.value) || "english";
  const defaultYes = (QUOTE_POOLS[lang] && QUOTE_POOLS[lang].yesResponse) || PRESETS[currentGender].yesResponse;
  const customNote = recipientNoteInput ? stripControlChars(recipientNoteInput.value, 160) : "";

  if (isYes) {
    yesResponse.textContent = defaultYes;
    launchConfetti();
  } else {
    yesResponse.textContent = "Thanks for being honest! Your reply is noted.";
  }

  if (activeSharedSlug && window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) {
    const replyPayload = isYes
      ? (customNote ? `Yes! "${customNote}"` : "Yes, let's go! ✨")
      : (customNote ? `No / Maybe later — "${customNote}"` : "No / Maybe later");
    try {
      const res = await fetch(`${window.SUPABASE_CONFIG.url}/functions/v1/share-reply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: window.SUPABASE_CONFIG.publishableKey
        },
        body: JSON.stringify({ slug: activeSharedSlug, replyText: replyPayload })
      });
      if (res.ok) {
        yesResponse.textContent = isYes
          ? `${defaultYes} (Sent to them ♥)`
          : "Thanks for replying — your response was sent to them.";
        if (recipientNoteInput) recipientNoteInput.disabled = true;
        if (yesBtn) yesBtn.disabled = true;
        if (noBtn) noBtn.disabled = true;
      }
    } catch {
      // keep smooth UX even offline
    }
  }
}

if (yesBtn) yesBtn.addEventListener("click", () => sendRecipientReply("yes"));
if (noBtn) noBtn.addEventListener("click", () => sendRecipientReply("no"));

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxCaption.textContent = caption;
  lightbox.classList.add("open");
}
document.getElementById("lightboxClose").addEventListener("click", () => lightbox.classList.remove("open"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.remove("open");
});

// Customizer Drawer
const drawer = document.getElementById("drawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const inputName = document.getElementById("inputName");
const inputSubtitle = document.getElementById("inputSubtitle");
const inputFinaleTitle = document.getElementById("inputFinaleTitle");
const inputFinaleMsg = document.getElementById("inputFinaleMsg");
const captionEditorList = document.getElementById("captionEditorList");

function setDrawer(open) {
  drawer.classList.toggle("open", open);
  drawerBackdrop.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
}
document.getElementById("toggleCustomize").addEventListener("click", () => setDrawer(true));
document.getElementById("closeDrawer").addEventListener("click", () => setDrawer(false));
drawerBackdrop.addEventListener("click", () => setDrawer(false));

function renderCaptionEditors() {
  captionEditorList.textContent = "";
  stepsData.forEach((item, i) => {
    const inp = document.createElement("input");
    inp.type = "text";
    inp.value = item.caption;
    inp.maxLength = 180;
    inp.placeholder = `Step ${i + 1} caption`;
    inp.dataset.idx = String(i);
    captionEditorList.appendChild(inp);
  });
}

const ALLOWED_UPLOAD_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif"
]);
const MAX_UPLOAD_FILES = 10;
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB per photo (matches Supabase bucket & server)

const uploadConsentCheckbox = document.getElementById("uploadConsentCheckbox");
const photoUploadInput = document.getElementById("photoUpload");
const uploadZoneLabel = document.getElementById("uploadZoneLabel");
const uploadStatusHint = document.getElementById("uploadStatusHint");

if (uploadConsentCheckbox && photoUploadInput && uploadZoneLabel) {
  uploadConsentCheckbox.addEventListener("change", () => {
    const consented = uploadConsentCheckbox.checked;
    photoUploadInput.disabled = !consented;
    uploadZoneLabel.classList.toggle("is-disabled", !consented);
    uploadZoneLabel.setAttribute("aria-disabled", String(!consented));
    if (uploadStatusHint) {
      uploadStatusHint.classList.remove("status-ok", "status-warn");
      uploadStatusHint.textContent = consented
        ? "✓ Consent confirmed. You can upload up to 10 JPG, PNG, WebP, or GIF photos (max 5 MB each)."
        : "Check the consent box above to unlock photo upload (JPG, PNG, WebP, GIF • max 5 MB each).";
    }
  });
}

photoUploadInput.addEventListener("change", (e) => {
  if (!uploadConsentCheckbox || !uploadConsentCheckbox.checked) {
    e.target.value = "";
    return;
  }

  const rawFiles = Array.from(e.target.files || []);
  const safeFiles = rawFiles
    .filter(f => ALLOWED_UPLOAD_TYPES.has(f.type) && f.size > 0 && f.size <= MAX_FILE_BYTES)
    .slice(0, MAX_UPLOAD_FILES);
  const blockedCount = rawFiles.length - safeFiles.length;

  if (!safeFiles.length) {
    e.target.value = "";
    if (uploadStatusHint) {
      uploadStatusHint.classList.remove("status-ok");
      uploadStatusHint.classList.add("status-warn");
      uploadStatusHint.textContent = "⚠ No valid photos found. Only JPG, PNG, WebP, or GIF (≤ 5 MB) are allowed.";
    }
    return;
  }

  const readers = safeFiles.map(file => new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  }));

  Promise.all(readers).then(results => {
    const valid = results.filter(src => src && isSafeImageSrc(src));
    if (!valid.length) return;
    hasCustomPhotos = true;
    const lang = (welcomeLangSelect && welcomeLangSelect.value) || "english";
    const mood = (welcomeMoodSelect && welcomeMoodSelect.value) || "crush";
    const quotes = getUniqueQuotes(lang, mood, valid.length);
    const prevSteps = stepsData;
    stepsData = valid.map((src, i) => ({
      src,
      caption: (prevSteps[i] && prevSteps[i].caption) ? prevSteps[i].caption : quotes[i % quotes.length]
    }));
    buildStaircase();

    if (uploadStatusHint) {
      uploadStatusHint.classList.toggle("status-ok", blockedCount === 0);
      uploadStatusHint.classList.toggle("status-warn", blockedCount > 0);
      uploadStatusHint.textContent = blockedCount > 0
        ? `✓ ${valid.length} photo(s) verified & added • ${blockedCount} unsupported/oversized (>5 MB) file(s) blocked.`
        : `✓ ${valid.length}/${valid.length} photo(s) verified & ready — click 'Save & Preview' to submit.`;
    }
  });
});

function isSafeRasterDataUrl(src) {
  return typeof src === "string" && (
    src.startsWith("data:image/png;base64,") ||
    src.startsWith("data:image/jpeg;base64,") ||
    src.startsWith("data:image/webp;base64,") ||
    src.startsWith("data:image/gif;base64,")
  );
}

const SUBMIT_COOLDOWN_MS = 30_000;
const SUBMIT_LAST_KEY = "staircase_last_submit_ts";

function stripControlChars(str, maxLen = 200) {
  return String(str || "")
    .replace(/[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, "")
    .trim()
    .slice(0, maxLen);
}

function hasValidRasterMagicBytes(bytes) {
  if (!bytes || bytes.length < 12) return false;
  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return true;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
    bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a
  ) return true;
  // GIF87a / GIF89a
  if (
    bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38 &&
    (bytes[4] === 0x37 || bytes[4] === 0x39) && bytes[5] === 0x61
  ) return true;
  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
    bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
  ) return true;
  return false;
}

function dataUrlToBlob(dataUrl) {
  const [header, b64] = dataUrl.split(";base64,");
  const mime = header.replace("data:", "");
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  if (!hasValidRasterMagicBytes(bytes)) return null;
  const ext = mime === "image/jpeg" ? "jpg" : mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "gif";
  return { blob: new Blob([bytes], { type: mime }), mime, ext };
}

let latestShareSlug = "";
let latestReceiptToken = "";
let latestShareSig = "";

function generateRandomToken(len = 12) {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  const arr = new Uint8Array(len);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  let out = "";
  for (let i = 0; i < arr.length; i++) out += alphabet[arr[i] % alphabet.length];
  return out;
}

const RESERVED_SLUGS = new Set([
  "admin", "index", "api", "assets", "static", "public",
  "login", "signin", "signup", "auth", "share", "privacy",
  "terms", "robots", "sitemap", "favicon", "health", "status", "og-card"
]);

function slugifyCrushName(rawName) {
  let clean = stripControlChars(rawName || "", 40)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24)
    .replace(/-+$/g, "");
  if (!clean || clean.length < 2) {
    return `love-${generateRandomToken(6)}`;
  }
  if (RESERVED_SLUGS.has(clean)) {
    return `${clean}-1`;
  }
  return clean;
}

function generateShareSlug(rawName) {
  return slugifyCrushName(rawName);
}

function generateReceiptToken() {
  return generateRandomToken(24);
}

const MAX_VOICE_BYTES = 3 * 1024 * 1024; // 3 MB
const MAX_VOICE_SECONDS = 45;
const VOICE_BUCKET = "consented-voice-notes";
const voiceRecordBtn = document.getElementById("voiceRecordBtn");
const voiceClearBtn = document.getElementById("voiceClearBtn");
const voiceTimerEl = document.getElementById("voiceTimer");
const voicePreviewAudio = document.getElementById("voicePreviewAudio");
const voiceStatusHint = document.getElementById("voiceStatusHint");
const finaleVoiceWrap = document.getElementById("finaleVoiceWrap");
const finaleVoiceAudio = document.getElementById("finaleVoiceAudio");

let mediaRecorder = null;
let micStream = null;
let voiceChunks = [];
let pendingVoiceBlob = null;
let pendingVoiceMime = "";
let pendingVoiceExt = "webm";
let voicePreviewUrl = "";
let voiceRecInterval = null;
let voiceRecStart = 0;

function formatVoiceTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function setVoiceStatus(msg, kind = "") {
  if (!voiceStatusHint) return;
  voiceStatusHint.classList.remove("status-ok", "status-warn");
  if (kind === "ok") voiceStatusHint.classList.add("status-ok");
  if (kind === "warn") voiceStatusHint.classList.add("status-warn");
  voiceStatusHint.textContent = msg;
}

function applyFinaleVoicePreview(url) {
  if (!finaleVoiceWrap || !finaleVoiceAudio) return;
  if (url) {
    finaleVoiceAudio.src = url;
    finaleVoiceWrap.hidden = false;
  } else {
    finaleVoiceAudio.pause();
    finaleVoiceAudio.removeAttribute("src");
    finaleVoiceAudio.load();
    finaleVoiceWrap.hidden = true;
  }
}

function clearRecordedVoice() {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    try { mediaRecorder.stop(); } catch {}
  }
  pendingVoiceBlob = null;
  pendingVoiceMime = "";
  voiceChunks = [];
  if (voicePreviewUrl) {
    URL.revokeObjectURL(voicePreviewUrl);
    voicePreviewUrl = "";
  }
  if (voicePreviewAudio) {
    voicePreviewAudio.pause();
    voicePreviewAudio.removeAttribute("src");
    voicePreviewAudio.hidden = true;
  }
  if (!activeSharedSlug) applyFinaleVoicePreview("");
  if (voiceClearBtn) voiceClearBtn.hidden = true;
  if (voiceTimerEl) voiceTimerEl.textContent = `0:00 / 0:${MAX_VOICE_SECONDS}`;
  setVoiceStatus("Record in your own voice (max 45s, 3 MB). Tick the consent box above to save it in your shared link.");
}

function stopVoiceRecording() {
  if (voiceRecInterval) {
    clearInterval(voiceRecInterval);
    voiceRecInterval = null;
  }
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    try { mediaRecorder.stop(); } catch {}
  }
  if (micStream) {
    micStream.getTracks().forEach(t => t.stop());
    micStream = null;
  }
  if (voiceRecordBtn) {
    voiceRecordBtn.classList.remove("is-recording");
    voiceRecordBtn.textContent = pendingVoiceBlob ? "🎙 Re-record" : "🎙 Record Voice";
  }
}

function pickSupportedAudioMime() {
  if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
  const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"];
  return candidates.find(t => MediaRecorder.isTypeSupported(t)) || "";
}

if (voiceRecordBtn) {
  voiceRecordBtn.addEventListener("click", async () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      stopVoiceRecording();
      return;
    }
    if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      setVoiceStatus("Voice recording needs HTTPS (or localhost) and a modern browser with microphone support.", "warn");
      return;
    }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setVoiceStatus("Microphone permission denied — allow mic access in your browser bar and try again.", "warn");
      return;
    }
    const chosenMime = pickSupportedAudioMime();
    try {
      mediaRecorder = chosenMime
        ? new MediaRecorder(micStream, { mimeType: chosenMime, audioBitsPerSecond: 64000 })
        : new MediaRecorder(micStream);
    } catch {
      micStream.getTracks().forEach(t => t.stop());
      micStream = null;
      setVoiceStatus("Could not start recorder on this browser.", "warn");
      return;
    }
    voiceChunks = [];
    mediaRecorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) voiceChunks.push(ev.data);
    };
    mediaRecorder.onstop = () => {
      const rawType = (mediaRecorder && mediaRecorder.mimeType) || chosenMime || "audio/webm";
      const baseMime = rawType.split(";")[0].trim().toLowerCase() || "audio/webm";
      const blob = new Blob(voiceChunks, { type: baseMime });
      if (blob.size < 300) {
        setVoiceStatus("Recording too short — tap Record Voice and speak for a second or more.", "warn");
        return;
      }
      if (blob.size > MAX_VOICE_BYTES) {
        setVoiceStatus("Recording exceeded 3 MB — please record a shorter note (under 45s).", "warn");
        return;
      }
      pendingVoiceBlob = blob;
      pendingVoiceMime = baseMime;
      pendingVoiceExt = baseMime.includes("mp4") ? "m4a" : baseMime.includes("ogg") ? "ogg" : baseMime.includes("mpeg") ? "mp3" : "webm";
      if (voicePreviewUrl) URL.revokeObjectURL(voicePreviewUrl);
      voicePreviewUrl = URL.createObjectURL(blob);
      if (voicePreviewAudio) {
        voicePreviewAudio.src = voicePreviewUrl;
        voicePreviewAudio.hidden = false;
      }
      applyFinaleVoicePreview(voicePreviewUrl);
      if (voiceClearBtn) voiceClearBtn.hidden = false;
      if (voiceRecordBtn) {
        voiceRecordBtn.classList.remove("is-recording");
        voiceRecordBtn.textContent = "🎙 Re-record";
      }
      const durSec = Math.min(MAX_VOICE_SECONDS, (Date.now() - voiceRecStart) / 1000);
      if (voiceTimerEl) voiceTimerEl.textContent = `${formatVoiceTime(durSec)} / 0:${MAX_VOICE_SECONDS}`;
      setVoiceStatus("✓ Voice note ready! Tick Consent above and Save/Share to include it in your link.", "ok");
    };
    voiceRecStart = Date.now();
    mediaRecorder.start(250);
    voiceRecordBtn.classList.add("is-recording");
    voiceRecordBtn.textContent = "⏹ Stop";
    setVoiceStatus("Recording... tap Stop when done (auto-stops at 45s).");
    if (voiceTimerEl) voiceTimerEl.textContent = `0:00 / 0:${MAX_VOICE_SECONDS}`;
    voiceRecInterval = setInterval(() => {
      const elapsed = (Date.now() - voiceRecStart) / 1000;
      if (voiceTimerEl) voiceTimerEl.textContent = `${formatVoiceTime(elapsed)} / 0:${MAX_VOICE_SECONDS}`;
      if (elapsed >= MAX_VOICE_SECONDS) stopVoiceRecording();
    }, 250);
  });
}

if (voiceClearBtn) {
  voiceClearBtn.addEventListener("click", clearRecordedVoice);
}

if (finaleVoiceAudio) {
  finaleVoiceAudio.addEventListener("play", () => {
    const bgAudio = document.querySelector("#musicFrameWrap audio");
    if (bgAudio && !bgAudio.paused) bgAudio.pause();
  });
}

function getCurrentShareSignature() {
  const song = (inputSongUrl && inputSongUrl.value) || (welcomeSongInput && welcomeSongInput.value) || "";
  return JSON.stringify([
    inputName.value || crushNameHeading.textContent,
    currentGender,
    currentUiTheme,
    heroSubtitle.textContent,
    finaleTitle.textContent,
    finaleMessage.textContent,
    stepsData.map(s => [s.caption, (s.src || "").slice(0, 64)]),
    song,
    pendingVoiceBlob ? pendingVoiceBlob.size : 0
  ]);
}

async function submitToSupabase({ name, gender, language, mood, feelingText, finaleTitle, finaleMessage, captions, photos, songUrl }) {
  const cfg = window.SUPABASE_CONFIG;
  if (!cfg || !cfg.url || !cfg.publishableKey) return null;

  const bearerToken = getSbUserToken() || cfg.publishableKey;
  const headers = {
    apikey: cfg.publishableKey,
    Authorization: `Bearer ${bearerToken}`
  };

  const photoPaths = [];
  let rejectedCount = 0;
  for (let i = 0; i < photos.length; i++) {
    const parsed = dataUrlToBlob(photos[i]);
    if (!parsed) {
      rejectedCount++;
      continue;
    }
    const { blob, mime, ext } = parsed;
    const rand = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const path = `${rand}.${ext}`;
    const upRes = await fetch(`${cfg.url}/storage/v1/object/${cfg.bucket}/${path}`, {
      method: "POST",
      headers: { ...headers, "Content-Type": mime },
      body: blob
    });
    if (upRes.ok) photoPaths.push(path);
    else rejectedCount++;
  }

  let voiceNotePath = null;
  if (pendingVoiceBlob && pendingVoiceBlob.size > 0 && pendingVoiceBlob.size <= MAX_VOICE_BYTES) {
    const vRand = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const vPath = `${vRand}.${pendingVoiceExt || "webm"}`;
    const vRes = await fetch(`${cfg.url}/storage/v1/object/${VOICE_BUCKET}/${vPath}`, {
      method: "POST",
      headers: { ...headers, "Content-Type": pendingVoiceMime || "audio/webm" },
      body: pendingVoiceBlob
    });
    if (vRes.ok) voiceNotePath = vPath;
    else setVoiceStatus("⚠ Voice note upload failed (link saved without audio).", "warn");
  }

  const baseSlug = generateShareSlug(name);
  const slugCandidates = [
    baseSlug,
    `${baseSlug}-2`,
    `${baseSlug}-3`,
    `${baseSlug}-4`,
    `${baseSlug}-${generateRandomToken(3)}`,
    `${baseSlug}-${generateRandomToken(5)}`
  ];
  const receiptToken = generateReceiptToken();
  const baseRow = {
    name: stripControlChars(name || "Anonymous", 40) || "Anonymous",
    gender: gender === "male" ? "male" : "female",
    language: stripControlChars(language || "english", 20),
    mood: stripControlChars(mood || "crush", 20),
    feeling_text: stripControlChars(feelingText, 160),
    finale_title: stripControlChars(finaleTitle, 80),
    finale_message: stripControlChars(finaleMessage, 500),
    captions: Array.isArray(captions) ? captions.slice(0, 12).map(c => stripControlChars(c, 180)) : [],
    photo_paths: photoPaths,
    user_identifier: (typeof currentAuthUser !== "undefined" && currentAuthUser && currentAuthUser.identifier)
      ? stripControlChars(currentAuthUser.identifier, 120)
      : null,
    consent_given: true,
    verified_status: "verified",
    sender_receipt_token: receiptToken,
    song_url: stripControlChars(songUrl || "", 240) || null,
    ui_theme: currentUiTheme,
    voice_note_path: voiceNotePath
  };

  let shareSlug = baseSlug;
  let inserted = false;
  let lastErrMsg = "Could not save submission";
  for (const candidate of slugCandidates) {
    const res = await fetch(`${cfg.url}/rest/v1/submissions`, {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ ...baseRow, share_slug: candidate })
    });
    if (res.ok) {
      shareSlug = candidate;
      inserted = true;
      break;
    }
    let errMsg = `HTTP ${res.status}`;
    let errCode = "";
    try {
      const errJson = await res.json();
      errCode = String(errJson.code || "");
      errMsg = errJson.message || errJson.error_description || errJson.error || errMsg;
    } catch {
      // keep HTTP status
    }
    lastErrMsg = errMsg;
    const isSlugCollision = res.status === 409 || errCode === "23505" || /share_slug/i.test(errMsg);
    if (!isSlugCollision) {
      throw new Error(errMsg);
    }
  }
  if (!inserted) {
    throw new Error(lastErrMsg);
  }
  latestShareSlug = shareSlug;
  latestReceiptToken = receiptToken;
  latestShareSig = getCurrentShareSignature();
  attachShareMetaToLatestHistory(shareSlug, receiptToken);
  return { verifiedPhotos: photoPaths.length, rejectedPhotos: rejectedCount, verifiedStatus: "verified", shareSlug, receiptToken };
}

async function submitToBackend({ name, gender, language, mood, feelingText, finaleTitle, finaleMessage, captions, songUrl }) {
  if (!uploadConsentCheckbox || !uploadConsentCheckbox.checked) return null;

  const photos = hasCustomPhotos
    ? stepsData.map(s => s.src).filter(isSafeRasterDataUrl).slice(0, 10)
    : [];

  // Enforce 30s anti-spam cooldown only if no new photos were attached since last submit
  try {
    const lastTs = Number(window.sessionStorage.getItem(SUBMIT_LAST_KEY) || "0");
    const elapsed = Date.now() - lastTs;
    if (lastTs && elapsed < SUBMIT_COOLDOWN_MS && photos.length === 0 && !pendingVoiceBlob) {
      const waitSec = Math.ceil((SUBMIT_COOLDOWN_MS - elapsed) / 1000);
      if (uploadStatusHint) {
        uploadStatusHint.classList.remove("status-ok");
        uploadStatusHint.classList.add("status-warn");
        uploadStatusHint.textContent = `⏳ Please wait ${waitSec}s before submitting again.`;
      }
      return null;
    }
  } catch {
    // ignore sessionStorage restrictions
  }

  if (uploadStatusHint) {
    uploadStatusHint.classList.remove("status-ok", "status-warn");
    uploadStatusHint.textContent = "Submitting & auto-verifying...";
  }

  // Prefer hosted Supabase Cloud when configured
  if (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url && window.SUPABASE_CONFIG.publishableKey) {
    try {
      const data = await submitToSupabase({ name, gender, language, mood, feelingText, finaleTitle, finaleMessage, captions, photos, songUrl });
      try { window.sessionStorage.setItem(SUBMIT_LAST_KEY, String(Date.now())); } catch {}
      if (data && uploadStatusHint) {
        uploadStatusHint.classList.toggle("status-ok", data.rejectedPhotos === 0);
        uploadStatusHint.classList.toggle("status-warn", data.rejectedPhotos > 0);
        uploadStatusHint.textContent = data.rejectedPhotos > 0
          ? `✓ Saved to Supabase & verified (${data.verifiedPhotos} photos, ${data.rejectedPhotos} blocked) — Share Link ready`
          : `✓ Saved to Supabase & verified (${data.verifiedPhotos} photos) — Share Link ready`;
      }
      return data;
    } catch (err) {
      if (uploadStatusHint) {
        uploadStatusHint.classList.remove("status-ok");
        uploadStatusHint.classList.add("status-warn");
        uploadStatusHint.textContent = `⚠ Could not save to Supabase: ${err && err.message ? err.message : "Network error"}`;
      }
      return null;
    }
  }

  try {
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        consent: true,
        name,
        gender,
        language,
        mood,
        feelingText,
        finaleTitle,
        finaleMessage,
        captions,
        photos,
        ui_theme: currentUiTheme
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (uploadStatusHint) {
        uploadStatusHint.classList.remove("status-ok");
        uploadStatusHint.classList.add("status-warn");
        uploadStatusHint.textContent = `⚠ Server rejected submission: ${data.error || `HTTP ${res.status}`}`;
      }
      return null;
    }

    try { window.sessionStorage.setItem(SUBMIT_LAST_KEY, String(Date.now())); } catch {}
    const verifiedCount = Number(data.verifiedPhotos ?? photos.length);
    const rejectedCount = Number(data.rejectedPhotos ?? 0);
    const statusLabel = data.verifiedStatus === "verified" ? "auto-verified" : (data.verifiedStatus || "saved");
    if (uploadStatusHint) {
      uploadStatusHint.classList.toggle("status-ok", data.verifiedStatus === "verified");
      uploadStatusHint.classList.toggle("status-warn", data.verifiedStatus !== "verified" || rejectedCount > 0);
      uploadStatusHint.textContent = rejectedCount > 0
        ? `✓ Submitted & ${statusLabel} (${verifiedCount} photos, ${rejectedCount} blocked) — visible to admin`
        : `✓ Submitted & ${statusLabel} (${verifiedCount} photos) — visible to admin`;
    }
    return data;
  } catch {
    if (uploadStatusHint) {
      uploadStatusHint.classList.remove("status-ok");
      uploadStatusHint.classList.add("status-warn");
      uploadStatusHint.textContent = "⚠ Backend unreachable — saved locally only (server submission skipped).";
    }
    return null;
  }
}

document.getElementById("applyCustomBtn").addEventListener("click", () => {
  const name = inputName.value.trim() || "You";
  headerTitle.textContent = name;
  crushNameHeading.textContent = name;
  heroSubtitle.textContent = inputSubtitle.value.trim() || "Every moment with you is a favorite.";
  finaleTitle.textContent = inputFinaleTitle.value.trim() || "I really like you.";
  finaleMessage.textContent = inputFinaleMsg.value.trim();

  const inputs = captionEditorList.querySelectorAll("input");
  inputs.forEach(inp => {
    const idx = Number(inp.dataset.idx);
    if (stepsData[idx]) stepsData[idx].caption = inp.value;
  });

  buildStaircase();
  const lang = (welcomeLangSelect && welcomeLangSelect.value) || "english";
  const mood = (welcomeMoodSelect && welcomeMoodSelect.value) || "crush";
  const feelingText = (welcomeFeelingInput && welcomeFeelingInput.value) || "";
  const songUrlVal = inputSongUrl ? inputSongUrl.value.trim() : "";
  if (welcomeSongInput) welcomeSongInput.value = songUrlVal;
  applySongEmbed(songUrlVal);
  const captions = stepsData.map(s => s.caption);
  saveHistoryEntry({
    gender: currentGender,
    uiTheme: currentUiTheme,
    name,
    lang,
    mood,
    feelingText,
    subtitle: heroSubtitle.textContent,
    finaleTitle: finaleTitle.textContent,
    finaleMessage: finaleMessage.textContent,
    captions,
    songUrl: songUrlVal
  });
  submitToBackend({
    name,
    gender: currentGender,
    language: lang,
    mood,
    feelingText,
    finaleTitle: finaleTitle.textContent,
    finaleMessage: finaleMessage.textContent,
    captions,
    songUrl: songUrlVal
  });
  setDrawer(false);
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  hasCustomPhotos = false;
  clearRecordedVoice();
  if (photoUploadInput) photoUploadInput.value = "";
  if (uploadStatusHint && uploadConsentCheckbox) {
    uploadStatusHint.classList.remove("status-ok", "status-warn");
    uploadStatusHint.textContent = uploadConsentCheckbox.checked
      ? "✓ Consent confirmed. You can upload up to 10 JPG, PNG, WebP, or GIF photos (max 5 MB each)."
      : "Check the consent box above to unlock photo upload (JPG, PNG, WebP, GIF • max 5 MB each).";
  }
  applyGenderTheme(currentGender, true);
  yesResponse.textContent = "";
});

// Welcome Entry Page Logic
const welcomeScreen = document.getElementById("welcomeScreen");
const welcomeNameInput = document.getElementById("welcomeNameInput");
const genderOptions = document.querySelectorAll(".gender-option");
const genderBadgeLabel = document.getElementById("genderBadgeLabel");

const uiThemePickButtons = document.querySelectorAll("[data-ui-theme-pick]");
const waxSealBtn = document.getElementById("waxSealBtn");
const waxSealHint = document.getElementById("waxSealHint");
const enterBtnText = document.getElementById("enterBtnText");
const welcomeCardEl = document.querySelector(".welcome-card");

function setUiTheme(theme, persist = true) {
  const nextTheme = UI_THEMES.has(theme) ? theme : "cinema";
  currentUiTheme = nextTheme;
  document.body.dataset.uiTheme = nextTheme;

  if (persist) {
    try {
      window.localStorage.setItem(UI_THEME_STORAGE_KEY, nextTheme);
    } catch {
      // ignore storage quota/privacy restrictions
    }
  }

  uiThemePickButtons.forEach(btn => {
    const isMatch = btn.dataset.uiThemePick === nextTheme;
    btn.classList.toggle("active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });

  ["female", "male"].forEach(g => {
    const cardSrcs = getThemeCardSrcs(nextTheme, g);
    PRESETS[g].steps = PRESETS[g].steps.map((step, i) => ({
      ...step,
      src: cardSrcs[i % cardSrcs.length]
    }));
  });
  DEFAULT_STEPS = PRESETS[currentGender].steps;

  // Rebuild default SVG art cards cleanly ONLY when user/shared custom photos are absent
  const allSvgArt = stepsData.every(s => typeof s.src === "string" && s.src.startsWith("data:image/svg+xml"));
  if (!hasCustomPhotos && allSvgArt) {
    stepsData = stepsData.map((step, i) => ({
      ...step,
      src: DEFAULT_STEPS[i % DEFAULT_STEPS.length].src
    }));
  }

  if (stepEls.length > 0) {
    buildStaircase();
  }
}

uiThemePickButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    setUiTheme(btn.dataset.uiThemePick, true);
  });
});

if (waxSealBtn) {
  waxSealBtn.addEventListener("click", () => {
    const isCracked = waxSealBtn.classList.toggle("is-cracked");
    waxSealBtn.setAttribute("aria-pressed", String(isCracked));
    if (welcomeCardEl) welcomeCardEl.classList.toggle("is-unsealed", isCracked);
    if (waxSealHint) {
      waxSealHint.textContent = isCracked
        ? "Seal broken · Your letter is ready"
        : "Sealed by hand · Tap seal to break";
    }
    if (enterBtnText) {
      enterBtnText.textContent = isCracked
        ? "Unseal & Enter →"
        : "Generate Quotes & Enter →";
    }
  });
}

function applyGenderTheme(gender, resetNameAndSteps = false) {
  currentGender = gender === "male" ? "male" : "female";
  const preset = PRESETS[currentGender];
  DEFAULT_STEPS = preset.steps;

  document.body.classList.toggle("theme-male", currentGender === "male");
  genderBadgeLabel.textContent = preset.label;

  genderOptions.forEach(btn => {
    const isMatch = btn.dataset.gender === currentGender;
    btn.classList.toggle("active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });

  if (resetNameAndSteps) {
    welcomeNameInput.value = "";
    inputName.value = "";
    inputSubtitle.value = preset.subtitle;
    inputFinaleTitle.value = preset.finaleTitle;
    inputFinaleMsg.value = preset.finaleMessage;
    headerTitle.textContent = "Who Is This For";
    crushNameHeading.textContent = "You";
    heroSubtitle.textContent = preset.subtitle;
    finaleTitle.textContent = preset.finaleTitle;
    finaleMessage.textContent = preset.finaleMessage;
    if (!hasCustomPhotos) {
      stepsData = preset.steps.map(s => ({ ...s }));
    }
    buildStaircase();
  }
}

genderOptions.forEach(btn => {
  btn.addEventListener("click", () => {
    const nextGender = btn.dataset.gender;
    const prevDefault = PRESETS[currentGender].defaultName;
    const userTypedCustom = welcomeNameInput.value.trim() && welcomeNameInput.value.trim() !== prevDefault;
    applyGenderTheme(nextGender, !userTypedCustom);
    if (userTypedCustom) {
      const p = PRESETS[currentGender];
      inputSubtitle.value = p.subtitle;
      inputFinaleTitle.value = p.finaleTitle;
      inputFinaleMsg.value = p.finaleMessage;
      heroSubtitle.textContent = p.subtitle;
      finaleTitle.textContent = p.finaleTitle;
      finaleMessage.textContent = p.finaleMessage;
      if (!hasCustomPhotos) {
        stepsData = p.steps.map(s => ({ ...s }));
        buildStaircase();
      }
    }
  });
});

const welcomeLangSelect = document.getElementById("welcomeLangSelect");
const welcomeMoodSelect = document.getElementById("welcomeMoodSelect");
const welcomeFeelingInput = document.getElementById("welcomeFeelingInput");
const welcomeSongInput = document.getElementById("welcomeSongInput");
const inputSongUrl = document.getElementById("inputSongUrl");
const regenQuotesBtn = document.getElementById("regenQuotesBtn");

document.getElementById("enterStaircaseBtn").addEventListener("click", () => {
  const chosenName = welcomeNameInput.value.trim() || PRESETS[currentGender].defaultName;
  const lang = welcomeLangSelect.value || "english";
  const mood = welcomeMoodSelect.value || "crush";
  const feelingText = welcomeFeelingInput.value || "";
  const songUrlVal = welcomeSongInput ? welcomeSongInput.value.trim() : "";
  if (inputSongUrl) inputSongUrl.value = songUrlVal;
  applySongEmbed(songUrlVal);

  applyGeneratedQuotes({ lang, mood, name: chosenName, feelingText });
  const generatedCaptions = stepsData.map(s => s.caption);
  saveHistoryEntry({
    gender: currentGender,
    uiTheme: currentUiTheme,
    name: chosenName,
    lang,
    mood,
    feelingText,
    subtitle: heroSubtitle.textContent,
    finaleTitle: finaleTitle.textContent,
    finaleMessage: finaleMessage.textContent,
    captions: generatedCaptions,
    songUrl: songUrlVal
  });
  submitToBackend({
    name: chosenName,
    gender: currentGender,
    language: lang,
    mood,
    feelingText,
    finaleTitle: finaleTitle.textContent,
    finaleMessage: finaleMessage.textContent,
    captions: generatedCaptions,
    songUrl: songUrlVal
  });
  yesResponse.textContent = "";
  welcomeScreen.classList.add("hidden");
  document.body.classList.remove("welcome-locked");
  window.scrollTo({ top: 0 });
});

if (regenQuotesBtn) {
  regenQuotesBtn.addEventListener("click", () => {
    const chosenName = inputName.value.trim() || PRESETS[currentGender].defaultName;
    const lang = welcomeLangSelect.value || "english";
    const mood = welcomeMoodSelect.value || "crush";
    const feelingText = welcomeFeelingInput.value || "";
    applyGeneratedQuotes({ lang, mood, name: chosenName, feelingText });
  });
}

document.getElementById("backToWelcomeBtn").addEventListener("click", () => {
  autoTour = false;
  autoTourBtn.classList.remove("active");
  welcomeNameInput.value = inputName.value.trim() || PRESETS[currentGender].defaultName;
  welcomeScreen.classList.remove("hidden");
  document.body.classList.add("welcome-locked");
});

// Lock body scroll initially while welcome page is open
document.body.classList.add("welcome-locked");
setUiTheme(currentUiTheme, false);
applyGenderTheme("female", true);

// ============================================================
// User History Persistence (safe localStorage, max 20 entries)
// ============================================================
const HISTORY_STORAGE_KEY = "staircase_history_v1";
const MAX_HISTORY_ITEMS = 20;

const historyDrawer = document.getElementById("historyDrawer");
const historyListEl = document.getElementById("historyList");
const historyBtn = document.getElementById("historyBtn");
const closeHistoryDrawerBtn = document.getElementById("closeHistoryDrawer");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const welcomeHistoryBtn = document.getElementById("welcomeHistoryBtn");
const welcomeHistoryCount = document.getElementById("welcomeHistoryCount");

function loadHistory() {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeHistory(items) {
  try {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items.slice(0, MAX_HISTORY_ITEMS)));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function saveHistoryEntry(entry) {
  const safeEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: Date.now(),
    gender: entry.gender === "male" ? "male" : "female",
    uiTheme: UI_THEMES.has(entry.uiTheme) ? entry.uiTheme : currentUiTheme,
    name: String(entry.name || "You").slice(0, 32),
    lang: String(entry.lang || "english").slice(0, 16),
    mood: String(entry.mood || "crush").slice(0, 16),
    feelingText: String(entry.feelingText || "").slice(0, 120),
    subtitle: String(entry.subtitle || "").slice(0, 140),
    finaleTitle: String(entry.finaleTitle || "").slice(0, 80),
    finaleMessage: String(entry.finaleMessage || "").slice(0, 500),
    captions: Array.isArray(entry.captions) ? entry.captions.slice(0, 20).map(c => String(c || "").slice(0, 180)) : [],
    songUrl: String(entry.songUrl || "").slice(0, 240),
    shareSlug: String(entry.shareSlug || "").slice(0, 32),
    receiptToken: String(entry.receiptToken || "").slice(0, 64)
  };

  const items = loadHistory();
  items.unshift(safeEntry);
  writeHistory(items);
  updateWelcomeHistoryBadge();
}

function formatHistoryTime(ts) {
  try {
    return new Date(ts).toLocaleString([], {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return "";
  }
}

function attachShareMetaToLatestHistory(slug, receipt) {
  const items = loadHistory();
  if (!items.length) return;
  items[0].shareSlug = slug;
  items[0].receiptToken = receipt;
  writeHistory(items);
}

async function fetchReplyStatus(slug, receipt) {
  const cfg = window.SUPABASE_CONFIG;
  if (!cfg || !cfg.url || !slug || !receipt) return null;
  try {
    const res = await fetch(
      `${cfg.url}/functions/v1/share-reply?slug=${encodeURIComponent(slug)}&receipt=${encodeURIComponent(receipt)}`,
      { headers: { apikey: cfg.publishableKey } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function updateWelcomeHistoryBadge() {
  const count = loadHistory().length;
  if (welcomeHistoryCount) welcomeHistoryCount.textContent = String(count);
  if (welcomeHistoryBtn) welcomeHistoryBtn.hidden = count === 0;
}

function setHistoryDrawer(open) {
  if (open) {
    setDrawer(false);
    renderHistoryList();
  }
  historyDrawer.classList.toggle("open", open);
  drawerBackdrop.classList.toggle("open", open || drawer.classList.contains("open"));
  historyDrawer.setAttribute("aria-hidden", String(!open));
}

function restoreHistoryEntry(entry) {
  if (entry.uiTheme && UI_THEMES.has(entry.uiTheme)) {
    setUiTheme(entry.uiTheme, true);
  }
  applyGenderTheme(entry.gender, false);
  if (welcomeLangSelect && QUOTE_POOLS[entry.lang]) welcomeLangSelect.value = entry.lang;
  if (welcomeMoodSelect) welcomeMoodSelect.value = entry.mood;
  if (welcomeFeelingInput) welcomeFeelingInput.value = entry.feelingText || "";

  inputName.value = entry.name;
  welcomeNameInput.value = entry.name;
  inputSubtitle.value = entry.subtitle;
  inputFinaleTitle.value = entry.finaleTitle;
  inputFinaleMsg.value = entry.finaleMessage;

  headerTitle.textContent = entry.name;
  crushNameHeading.textContent = entry.name;
  heroSubtitle.textContent = entry.subtitle;
  finaleTitle.textContent = entry.finaleTitle;
  finaleMessage.textContent = entry.finaleMessage;

  if (Array.isArray(entry.captions) && entry.captions.length) {
    const baseSteps = PRESETS[entry.gender].steps;
    stepsData = entry.captions.map((cap, i) => ({
      src: (hasCustomPhotos && stepsData[i] ? stepsData[i].src : baseSteps[i % baseSteps.length].src),
      caption: cap
    }));
  }

  buildStaircase();
  latestShareSlug = entry.shareSlug || "";
  latestReceiptToken = entry.receiptToken || "";
  latestShareSig = latestShareSlug ? getCurrentShareSignature() : "";
  if (entry.songUrl) {
    if (inputSongUrl) inputSongUrl.value = entry.songUrl;
    if (welcomeSongInput) welcomeSongInput.value = entry.songUrl;
    applySongEmbed(entry.songUrl);
  }
  setHistoryDrawer(false);
  welcomeScreen.classList.add("hidden");
  document.body.classList.remove("welcome-locked");
  yesResponse.textContent = "";
  window.scrollTo({ top: 0 });
}

function renderHistoryList() {
  historyListEl.textContent = "";
  const items = loadHistory();

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "history-empty";
    empty.textContent = "No saved creations yet. Pick a vibe and click 'Generate Quotes & Enter' to save your first staircase!";
    historyListEl.appendChild(empty);
    return;
  }

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "history-item";

    const top = document.createElement("div");
    top.className = "history-item-top";
    const nameEl = document.createElement("span");
    nameEl.className = "history-item-name";
    nameEl.textContent = item.name;
    const timeEl = document.createElement("span");
    timeEl.className = "history-item-time";
    timeEl.textContent = formatHistoryTime(item.createdAt);
    top.appendChild(nameEl);
    top.appendChild(timeEl);

    const badges = document.createElement("div");
    badges.className = "history-badges";
    const badgeTexts = [item.gender === "male" ? "For Him" : "For Her", item.lang, item.mood];
    if (item.uiTheme && UI_THEME_LABELS[item.uiTheme]) badgeTexts.push(UI_THEME_LABELS[item.uiTheme]);
    badgeTexts.forEach(txt => {
      const b = document.createElement("span");
      b.className = "history-badge";
      b.textContent = txt;
      badges.appendChild(b);
    });

    const preview = document.createElement("p");
    preview.className = "history-preview";
    preview.textContent = item.captions[0] || item.finaleTitle || item.subtitle;

    const actions = document.createElement("div");
    actions.className = "history-actions";

    const loadBtn = document.createElement("button");
    loadBtn.className = "history-load-btn";
    loadBtn.type = "button";
    loadBtn.textContent = "Load Staircase";
    loadBtn.addEventListener("click", () => restoreHistoryEntry(item));

    const delBtn = document.createElement("button");
    delBtn.className = "history-del-btn";
    delBtn.type = "button";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      const remaining = loadHistory().filter(h => h.id !== item.id);
      writeHistory(remaining);
      updateWelcomeHistoryBadge();
      renderHistoryList();
    });

    actions.appendChild(loadBtn);
    if (item.shareSlug && item.receiptToken) {
      const checkBtn = document.createElement("button");
      checkBtn.className = "history-del-btn";
      checkBtn.type = "button";
      checkBtn.textContent = "💌 Reply?";
      checkBtn.addEventListener("click", async () => {
        checkBtn.textContent = "Checking...";
        const data = await fetchReplyStatus(item.shareSlug, item.receiptToken);
        const existingPill = card.querySelector(".history-reply-pill");
        if (existingPill) existingPill.remove();
        const pill = document.createElement("div");
        pill.className = "history-reply-pill";
        if (data && data.replied) {
          const isYesReply = /^yes\b/i.test(String(data.recipientReply || "").trim());
          const when = data.repliedAt ? ` • ${formatHistoryTime(new Date(data.repliedAt).getTime())}` : "";
          pill.classList.toggle("is-no", !isYesReply);
          pill.textContent = `${isYesReply ? "♥" : "•"} ${data.recipientReply}${when}`;
          checkBtn.textContent = isYesReply ? "♥ Yes!" : "Replied";
        } else {
          pill.textContent = "Waiting for their response... ⏳";
          checkBtn.textContent = "💌 Reply?";
        }
        card.insertBefore(pill, actions);
      });
      actions.appendChild(checkBtn);
    }
    actions.appendChild(delBtn);

    card.appendChild(top);
    card.appendChild(badges);
    card.appendChild(preview);
    card.appendChild(actions);
    historyListEl.appendChild(card);
  });
}

if (historyBtn) historyBtn.addEventListener("click", () => setHistoryDrawer(true));
if (welcomeHistoryBtn) welcomeHistoryBtn.addEventListener("click", () => setHistoryDrawer(true));
if (closeHistoryDrawerBtn) closeHistoryDrawerBtn.addEventListener("click", () => setHistoryDrawer(false));
if (clearHistoryBtn) {
  clearHistoryBtn.addEventListener("click", () => {
    writeHistory([]);
    updateWelcomeHistoryBadge();
    renderHistoryList();
  });
}
drawerBackdrop.addEventListener("click", () => setHistoryDrawer(false));

updateWelcomeHistoryBadge();

// Subtle Stardust Canvas
const bgCanvas = document.getElementById("bgCanvas");
const bgCtx = bgCanvas.getContext("2d");
let stars = [];

function resizeBg() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  stars = Array.from({ length: 75 }, () => ({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    r: Math.random() * 1.6 + 0.4,
    speed: Math.random() * 0.25 + 0.08,
    alpha: Math.random() * 0.55 + 0.2
  }));
}
function drawStars() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  stars.forEach(s => {
    s.y -= s.speed;
    if (s.y < -4) {
      s.y = bgCanvas.height + 4;
      s.x = Math.random() * bgCanvas.width;
    }
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    if (currentUiTheme === "velvet") {
      bgCtx.fillStyle = currentGender === "male"
        ? `rgba(227, 198, 147, ${s.alpha * 0.72})`
        : `rgba(238, 217, 188, ${s.alpha * 0.72})`;
    } else if (currentUiTheme === "polaroid") {
      bgCtx.fillStyle = currentGender === "male"
        ? `rgba(232, 185, 106, ${s.alpha * 0.5})`
        : `rgba(200, 109, 94, ${s.alpha * 0.34})`;
    } else if (currentUiTheme === "cosmos") {
      bgCtx.fillStyle = currentGender === "male"
        ? `rgba(124, 224, 244, ${s.alpha * 0.92})`
        : `rgba(242, 210, 139, ${s.alpha * 0.92})`;
    } else if (currentUiTheme === "rainpaper") {
      bgCtx.fillStyle = currentGender === "male"
        ? `rgba(148, 178, 206, ${s.alpha * 0.55})`
        : `rgba(138, 109, 132, ${s.alpha * 0.32})`;
    } else if (currentUiTheme === "sakura") {
      bgCtx.fillStyle = currentGender === "male"
        ? `rgba(98, 140, 148, ${s.alpha * 0.28})`
        : `rgba(214, 128, 152, ${s.alpha * 0.32})`;
    } else if (currentUiTheme === "mixtape") {
      bgCtx.fillStyle = currentGender === "male"
        ? `rgba(56, 204, 216, ${s.alpha * 0.78})`
        : `rgba(245, 142, 106, ${s.alpha * 0.78})`;
    } else if (currentUiTheme === "vogue") {
      bgCtx.fillStyle = currentGender === "male"
        ? `rgba(232, 227, 217, ${s.alpha * 0.45})`
        : `rgba(197, 162, 93, ${s.alpha * 0.35})`;
    } else {
      bgCtx.fillStyle = currentGender === "male"
        ? `rgba(205, 224, 245, ${s.alpha})`
        : `rgba(239, 221, 225, ${s.alpha})`;
    }
    bgCtx.fill();
  });
  requestAnimationFrame(drawStars);
}
window.addEventListener("resize", resizeBg);
resizeBg();
drawStars();

// Confetti burst
const confettiCanvas = document.getElementById("confettiCanvas");
const cCtx = confettiCanvas.getContext("2d");
let confetti = [];

function launchConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  const confettiPalettes = {
    cinema: {
      female: ["#E7B6C0", "#F3D7DD", "#DFC1A7", "#FFFFFF", "#B86E84"],
      male: ["#A7C7E7", "#CEE2F6", "#D9A441", "#FFFFFF", "#5E8BB8"]
    },
    velvet: {
      female: ["#D8B78E", "#EED9BC", "#B5354C", "#F3E7DC", "#8E2236"],
      male: ["#C9A46B", "#E3C693", "#3F5782", "#E6E9EF", "#6B82A8"]
    },
    polaroid: {
      female: ["#C86D5E", "#8B927D", "#D9A18A", "#EFE8DE", "#B85B4C"],
      male: ["#D99B38", "#6E8CA3", "#E8B96A", "#EFECE6", "#4B667A"]
    },
    cosmos: {
      female: ["#F2D28B", "#E8B8A6", "#B688D6", "#FFFFFF", "#7A5EC2"],
      male: ["#7CE0F4", "#C8D8F0", "#4A9AE2", "#FFFFFF", "#7FE8D8"]
    },
    rainpaper: {
      female: ["#C9A7B2", "#8A6D84", "#EFE6EC", "#B48FA0", "#6B566E"],
      male: ["#7C93AA", "#B8C7D6", "#546B82", "#E6ECF2", "#8FA9C2"]
    },
    sakura: {
      female: ["#F2B8C8", "#D97F98", "#FFE6EC", "#B8607A", "#FFFFFF"],
      male: ["#9AC2CA", "#6F9296", "#D9ECEE", "#4A6E74", "#B8D2C4"]
    },
    mixtape: {
      female: ["#F07D60", "#F7B267", "#E64F82", "#FFF0DC", "#A64CA6"],
      male: ["#38CCD8", "#E6A844", "#2292A4", "#E8FCFF", "#6BE6EC"]
    },
    vogue: {
      female: ["#C5A25D", "#141414", "#DFC58A", "#FAF8F4", "#8A6F3B"],
      male: ["#E8E3D9", "#C5A25D", "#78736A", "#FFFFFF", "#9E8B64"]
    }
  };
  const colors = (confettiPalettes[currentUiTheme] || confettiPalettes.cinema)[currentGender];
  confetti = Array.from({ length: 120 }, () => ({
    x: confettiCanvas.width * 0.5,
    y: confettiCanvas.height * 0.55,
    vx: (Math.random() - 0.5) * 16,
    vy: (Math.random() - 1.1) * 15,
    size: Math.random() * 7 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 12,
    alpha: 1
  }));
  requestAnimationFrame(drawConfetti);
}

function drawConfetti() {
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  let alive = false;
  confetti.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.34;
    p.rot += p.vrot;
    p.alpha -= 0.008;
    if (p.alpha > 0) {
      alive = true;
      cCtx.save();
      cCtx.translate(p.x, p.y);
      cCtx.rotate((p.rot * Math.PI) / 180);
      cCtx.globalAlpha = Math.max(0, p.alpha);
      cCtx.fillStyle = p.color;
      cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      cCtx.restore();
    }
  });
  if (alive) requestAnimationFrame(drawConfetti);
}

// Init
buildStaircase();
animate();

// ============================================================
// User Account Auth (Email / Phone + Password via /api/auth/*)
// ============================================================
const authBtn = document.getElementById("authBtn");
const authBtnLabel = document.getElementById("authBtnLabel");
const authModal = document.getElementById("authModal");
const closeAuthModalBtn = document.getElementById("closeAuthModal");
const authModalTitle = document.getElementById("authModalTitle");
const authFormView = document.getElementById("authFormView");
const authAccountView = document.getElementById("authAccountView");
const authTabLogin = document.getElementById("authTabLogin");
const authTabRegister = document.getElementById("authTabRegister");
const authForm = document.getElementById("authForm");
const authDisplayNameField = document.getElementById("authDisplayNameField");
const authDisplayName = document.getElementById("authDisplayName");
const authIdentifier = document.getElementById("authIdentifier");
const authPassword = document.getElementById("authPassword");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const authStatusMsg = document.getElementById("authStatusMsg");
const authAccountAvatar = document.getElementById("authAccountAvatar");
const authAccountName = document.getElementById("authAccountName");
const authAccountIdentifier = document.getElementById("authAccountIdentifier");
const authAccountStatusMsg = document.getElementById("authAccountStatusMsg");
const authLogoutBtn = document.getElementById("authLogoutBtn");

let authMode = "login";
let currentAuthUser = null;

function setAuthStatus(el, msg, kind = "") {
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle("is-error", kind === "error");
  el.classList.toggle("is-ok", kind === "ok");
}

function setAuthMode(mode) {
  authMode = mode === "register" ? "register" : "login";
  const isReg = authMode === "register";
  if (authTabLogin) {
    authTabLogin.classList.toggle("active", !isReg);
    authTabLogin.setAttribute("aria-selected", String(!isReg));
  }
  if (authTabRegister) {
    authTabRegister.classList.toggle("active", isReg);
    authTabRegister.setAttribute("aria-selected", String(isReg));
  }
  if (authDisplayNameField) authDisplayNameField.hidden = !isReg;
  if (authModalTitle) authModalTitle.textContent = isReg ? "Create Account" : "Sign In";
  if (authSubmitBtn) authSubmitBtn.textContent = isReg ? "Create Account" : "Sign In";
  if (authPassword) authPassword.autocomplete = isReg ? "new-password" : "current-password";
  setAuthStatus(authStatusMsg, "");
}

function updateAuthUI() {
  if (currentAuthUser) {
    const label = (currentAuthUser.displayName || currentAuthUser.identifier || "Account").trim();
    const shortLabel = label.length > 16 ? `${label.slice(0, 15)}…` : label;
    if (authBtnLabel) authBtnLabel.textContent = shortLabel;
    if (authBtn) {
      authBtn.classList.add("active");
      authBtn.setAttribute("aria-label", `Signed in as ${currentAuthUser.identifier || label}. Click to manage account.`);
    }
    if (authModalTitle) authModalTitle.textContent = "Your Account";
    if (authFormView) authFormView.hidden = true;
    if (authAccountView) authAccountView.hidden = false;
    if (authAccountAvatar) authAccountAvatar.textContent = label.charAt(0).toUpperCase() || "U";
    if (authAccountName) authAccountName.textContent = currentAuthUser.displayName || "User";
    if (authAccountIdentifier) authAccountIdentifier.textContent = currentAuthUser.identifier || "";
    setAuthStatus(authAccountStatusMsg, "");
  } else {
    if (authBtnLabel) authBtnLabel.textContent = "Sign In";
    if (authBtn) {
      authBtn.classList.remove("active");
      authBtn.setAttribute("aria-label", "Account sign in");
    }
    if (authFormView) authFormView.hidden = false;
    if (authAccountView) authAccountView.hidden = true;
    setAuthMode(authMode);
  }
}

function setAuthModalOpen(open) {
  if (!authModal) return;
  if (open) {
    updateAuthUI();
    setAuthStatus(authStatusMsg, "");
    setAuthStatus(authAccountStatusMsg, "");
  }
  authModal.classList.toggle("open", open);
  authModal.setAttribute("aria-hidden", String(!open));
  if (open && !currentAuthUser && authIdentifier) {
    window.setTimeout(() => authIdentifier.focus(), 60);
  }
}

const SB_USER_TOKEN_KEY = "sb_user_access_token";

function getSbUserToken() {
  try {
    return window.sessionStorage.getItem(SB_USER_TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

function setSbUserToken(token) {
  try {
    if (token) window.sessionStorage.setItem(SB_USER_TOKEN_KEY, token);
    else window.sessionStorage.removeItem(SB_USER_TOKEN_KEY);
  } catch {
    // ignore
  }
}

async function fetchAuthMe() {
  const cfg = window.SUPABASE_CONFIG;
  if (cfg && cfg.url && cfg.publishableKey) {
    const token = getSbUserToken();
    if (!token) {
      currentAuthUser = null;
      updateAuthUI();
      return;
    }
    try {
      const res = await fetch(`${cfg.url}/auth/v1/user`, {
        headers: { apikey: cfg.publishableKey, Authorization: `Bearer ${token}` }
      });
      if (!res.ok) {
        setSbUserToken("");
        currentAuthUser = null;
        updateAuthUI();
        return;
      }
      const user = await res.json();
      currentAuthUser = {
        id: user.id,
        identifier: user.email || user.phone || "User",
        displayName: (user.user_metadata && user.user_metadata.display_name) || (user.email ? user.email.split("@")[0] : "User")
      };
      updateAuthUI();
      return;
    } catch {
      return;
    }
  }

  try {
    const res = await fetch("/api/auth/me", { credentials: "same-origin" });
    if (!res.ok) return;
    const data = await res.json().catch(() => ({}));
    currentAuthUser = data && data.authenticated && data.user ? data.user : null;
    updateAuthUI();
  } catch {
    // Backend unavailable — leave button as Sign In
  }
}

if (authBtn) authBtn.addEventListener("click", () => setAuthModalOpen(true));
if (closeAuthModalBtn) closeAuthModalBtn.addEventListener("click", () => setAuthModalOpen(false));
if (authModal) {
  authModal.addEventListener("click", (e) => {
    if (e.target === authModal) setAuthModalOpen(false);
  });
}
if (authTabLogin) authTabLogin.addEventListener("click", () => setAuthMode("login"));
if (authTabRegister) authTabRegister.addEventListener("click", () => setAuthMode("register"));

if (authForm) {
  authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const identifier = stripControlChars(authIdentifier && authIdentifier.value, 120);
    const password = (authPassword && authPassword.value) || "";
    const displayName = stripControlChars(authDisplayName && authDisplayName.value, 40);

    if (!identifier) {
      setAuthStatus(authStatusMsg, "Please enter your email or phone number.", "error");
      return;
    }
    if (password.length < 6) {
      setAuthStatus(authStatusMsg, "Password must be at least 6 characters.", "error");
      return;
    }

    if (authSubmitBtn) authSubmitBtn.disabled = true;
    setAuthStatus(authStatusMsg, authMode === "register" ? "Creating account..." : "Signing in...");

    const cfg = window.SUPABASE_CONFIG;
    if (cfg && cfg.url && cfg.publishableKey) {
      try {
        const isEmail = identifier.includes("@");
        if (!isEmail) {
          setAuthStatus(authStatusMsg, "Please enter a valid email address for live cloud login.", "error");
          return;
        }
        const url = authMode === "register"
          ? `${cfg.url}/auth/v1/signup`
          : `${cfg.url}/auth/v1/token?grant_type=password`;
        const body = authMode === "register"
          ? { email: identifier, password, data: { display_name: displayName || identifier.split("@")[0] } }
          : { email: identifier, password };

        const res = await fetch(url, {
          method: "POST",
          headers: { apikey: cfg.publishableKey, "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setAuthStatus(authStatusMsg, data.error_description || data.msg || data.error || `Failed (HTTP ${res.status})`, "error");
          return;
        }
        if (authMode === "register" && !data.access_token) {
          setAuthStatus(authStatusMsg, "Account created! Please check your email to confirm, then sign in.", "ok");
          return;
        }
        setSbUserToken(data.access_token || "");
        const u = data.user || {};
        currentAuthUser = {
          id: u.id,
          identifier: u.email || identifier,
          displayName: (u.user_metadata && u.user_metadata.display_name) || displayName || identifier.split("@")[0]
        };
        if (authPassword) authPassword.value = "";
        updateAuthUI();
        setAuthStatus(authAccountStatusMsg, authMode === "register" ? "Account created & signed in." : "Signed in successfully.", "ok");
        window.setTimeout(() => setAuthModalOpen(false), 650);
        return;
      } catch {
        setAuthStatus(authStatusMsg, "Could not reach Supabase Auth. Please try again.", "error");
        return;
      } finally {
        if (authSubmitBtn) authSubmitBtn.disabled = false;
      }
    }

    const endpoint = authMode === "register" ? "/api/auth/register" : "/api/auth/login";
    const payload = authMode === "register"
      ? { identifier, password, displayName }
      : { identifier, password };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthStatus(authStatusMsg, data.error || `Request failed (HTTP ${res.status}).`, "error");
        return;
      }

      currentAuthUser = data.user || { identifier, displayName };
      if (authPassword) authPassword.value = "";
      updateAuthUI();
      setAuthStatus(authAccountStatusMsg, authMode === "register" ? "Account created & signed in." : "Signed in successfully.", "ok");
      window.setTimeout(() => setAuthModalOpen(false), 650);
    } catch {
      setAuthStatus(authStatusMsg, "Server unreachable. Please try again when the backend is running.", "error");
    } finally {
      if (authSubmitBtn) authSubmitBtn.disabled = false;
    }
  });
}

if (authLogoutBtn) {
  authLogoutBtn.addEventListener("click", async () => {
    authLogoutBtn.disabled = true;
    setAuthStatus(authAccountStatusMsg, "Signing out...");
    const cfg = window.SUPABASE_CONFIG;
    if (cfg && cfg.url && cfg.publishableKey) {
      const token = getSbUserToken();
      if (token) {
        fetch(`${cfg.url}/auth/v1/logout`, {
          method: "POST",
          headers: { apikey: cfg.publishableKey, Authorization: `Bearer ${token}` }
        }).catch(() => {});
      }
      setSbUserToken("");
      currentAuthUser = null;
      if (authIdentifier) authIdentifier.value = "";
      if (authPassword) authPassword.value = "";
      if (authDisplayName) authDisplayName.value = "";
      setAuthMode("login");
      updateAuthUI();
      setAuthStatus(authStatusMsg, "You have been signed out.", "ok");
      authLogoutBtn.disabled = false;
      return;
    }

    try {
      const res = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin"
      });
      if (!res.ok) {
        setAuthStatus(authAccountStatusMsg, "Could not sign out. Please try again.", "error");
        return;
      }
      currentAuthUser = null;
      if (authIdentifier) authIdentifier.value = "";
      if (authPassword) authPassword.value = "";
      if (authDisplayName) authDisplayName.value = "";
      setAuthMode("login");
      updateAuthUI();
      setAuthStatus(authStatusMsg, "You have been signed out.", "ok");
    } catch {
      setAuthStatus(authAccountStatusMsg, "Server unreachable while signing out.", "error");
    } finally {
      authLogoutBtn.disabled = false;
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && authModal && authModal.classList.contains("open")) {
    setAuthModalOpen(false);
  }
});

fetchAuthMe();

// ============================================================
// Shareable Custom Link (#for=base64url) & How-to-Share Modal
// ============================================================
const shareBtn = document.getElementById("shareBtn");
const shareModal = document.getElementById("shareModal");
const closeShareModalBtn = document.getElementById("closeShareModal");
const shareUrlInput = document.getElementById("shareUrlInput");
const copyShareBtn = document.getElementById("copyShareBtn");
const shareStatusMsg = document.getElementById("shareStatusMsg");
const whatsappShareBtn = document.getElementById("whatsappShareBtn");
const shareConsentWrap = document.getElementById("shareConsentWrap");
const shareConsentCheckbox = document.getElementById("shareConsentCheckbox");
const ogPreviewToggle = document.getElementById("ogPreviewToggle");
const downloadStoryPosterBtn = document.getElementById("downloadStoryPosterBtn");
const shareReplyBox = document.getElementById("shareReplyBox");
const shareReplyText = document.getElementById("shareReplyText");
const checkReplyBtn = document.getElementById("checkReplyBtn");
const enableAlertsBtn = document.getElementById("enableAlertsBtn");
const liveReplyToast = document.getElementById("liveReplyToast");
const liveReplyToastText = document.getElementById("liveReplyToastText");
const closeLiveToastBtn = document.getElementById("closeLiveToastBtn");

const NOTIFIED_REPLIES_KEY = "staircase_notified_replies_v1";

function loadNotifiedReplies() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(NOTIFIED_REPLIES_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveNotifiedReplies(map) {
  try {
    window.localStorage.setItem(NOTIFIED_REPLIES_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

function playNotificationChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.38);
    });
  } catch {
    // ignore autoplay restriction
  }
}

function showLiveReplyToast(message, isYes) {
  if (!liveReplyToast || !liveReplyToastText) return;
  liveReplyToast.classList.toggle("is-no", !isYes);
  liveReplyToastText.textContent = message;
  liveReplyToast.hidden = false;
  playNotificationChime();
  if (isYes) launchConfetti();

  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification("Who Is This For", { body: message });
    } catch {
      // ignore on restricted mobile webviews
    }
  }
}

if (closeLiveToastBtn && liveReplyToast) {
  closeLiveToastBtn.addEventListener("click", () => {
    liveReplyToast.hidden = true;
  });
}

function syncAlertsBtnLabel() {
  if (!enableAlertsBtn) return;
  if (!("Notification" in window)) {
    enableAlertsBtn.hidden = true;
    return;
  }
  enableAlertsBtn.textContent = Notification.permission === "granted"
    ? "🔔 Alerts On"
    : (Notification.permission === "denied" ? "🔕 Blocked" : "🔔 Alerts");
}

if (enableAlertsBtn) {
  syncAlertsBtnLabel();
  enableAlertsBtn.addEventListener("click", async () => {
    if (!("Notification" in window)) return;
    try {
      await Notification.requestPermission();
    } catch {
      // ignore
    }
    syncAlertsBtnLabel();
  });
}

async function pollPendingReplies() {
  if (activeSharedSlug) return; // recipient mode, not sender
  const targets = [];
  if (latestShareSlug && latestReceiptToken) {
    targets.push({ slug: latestShareSlug, receipt: latestReceiptToken, name: inputName.value.trim() || "Your crush" });
  }
  loadHistory().forEach(item => {
    if (item.shareSlug && item.receiptToken && !targets.some(t => t.slug === item.shareSlug)) {
      targets.push({ slug: item.shareSlug, receipt: item.receiptToken, name: item.name || "Your crush" });
    }
  });
  if (!targets.length) return;

  const notified = loadNotifiedReplies();
  for (const t of targets.slice(0, 5)) {
    const data = await fetchReplyStatus(t.slug, t.receipt);
    if (data && data.replied) {
      const marker = `${data.recipientReply}|${data.repliedAt || ""}`;
      if (notified[t.slug] !== marker) {
        notified[t.slug] = marker;
        saveNotifiedReplies(notified);
        const isYes = /^yes\b/i.test(String(data.recipientReply || "").trim());
        const msg = `${isYes ? "♥" : "💌"} ${data.name || t.name} replied: ${data.recipientReply}`;
        showLiveReplyToast(msg, isYes);
        if (shareModal && shareModal.classList.contains("open") && t.slug === latestShareSlug) {
          refreshShareReplyBox();
        }
      }
    }
  }
}

window.setInterval(pollPendingReplies, 15000);
window.setTimeout(pollPendingReplies, 3500);

async function refreshShareReplyBox() {
  if (!shareReplyBox || !shareReplyText) return;
  if (!latestShareSlug || !latestReceiptToken) {
    shareReplyBox.hidden = false;
    shareReplyText.classList.remove("is-yes", "is-no");
    shareReplyText.textContent = "Enable consent in Customize before sharing to track their Yes / No response right here.";
    if (checkReplyBtn) checkReplyBtn.hidden = true;
    return;
  }
  if (checkReplyBtn) checkReplyBtn.hidden = false;
  shareReplyBox.hidden = false;
  shareReplyText.classList.remove("is-yes", "is-no");
  shareReplyText.textContent = "Checking for their response...";
  const data = await fetchReplyStatus(latestShareSlug, latestReceiptToken);
  if (data && data.replied) {
    const isYesReply = /^yes\b/i.test(String(data.recipientReply || "").trim());
    const when = data.repliedAt ? ` (${new Date(data.repliedAt).toLocaleString()})` : "";
    shareReplyText.classList.add(isYesReply ? "is-yes" : "is-no");
    shareReplyText.textContent = `${isYesReply ? "♥" : "•"} They responded: ${data.recipientReply}${when}`;
  } else {
    shareReplyText.textContent = "Waiting for their response... ⏳ (When they click Yes or No, it alerts you here!)";
  }
}

if (checkReplyBtn) {
  checkReplyBtn.addEventListener("click", refreshShareReplyBox);
}

function encodeSharePayload(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeSharePayload(hashVal) {
  try {
    const b64 = hashVal.replace(/-/g, "+").replace(/_/g, "/");
    const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function buildShareUrl() {
  if (latestShareSlug && latestShareSig === getCurrentShareSignature()) {
    return `${window.location.origin}/${encodeURIComponent(latestShareSlug)}`;
  }
  const base = `${window.location.origin}/`;
  const activeName = inputName.value.trim() || welcomeNameInput.value.trim() || crushNameHeading.textContent || "You";
  const payload = {
    n: stripControlChars(activeName, 32),
    g: currentGender === "male" ? "male" : "female",
    t: currentUiTheme,
    l: (welcomeLangSelect && welcomeLangSelect.value) || "english",
    s: stripControlChars(heroSubtitle.textContent, 140),
    ft: stripControlChars(finaleTitle.textContent, 80),
    fm: stripControlChars(finaleMessage.textContent, 500),
    c: stepsData.slice(0, 10).map(st => stripControlChars(st.caption, 180)),
    mu: stripControlChars((inputSongUrl && inputSongUrl.value) || (welcomeSongInput && welcomeSongInput.value) || "", 240)
  };
  return `${base}#for=${encodeSharePayload(payload)}`;
}

function updateShareTargets() {
  const url = buildShareUrl();
  if (shareUrlInput) shareUrlInput.value = url;
  const usePreviewTeaser = !ogPreviewToggle || ogPreviewToggle.checked;
  if (whatsappShareBtn) {
    const crush = stripControlChars(inputName.value || crushNameHeading.textContent || "", 32);
    const text = usePreviewTeaser
      ? (crush && crush !== "You"
          ? `Created something special for your special (${crush}) ✨ Open this: ${url}`
          : `Created something special for your special ✨ Open this: ${url}`)
      : url;
    whatsappShareBtn.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  }
}

function syncShareConsentUi() {
  const consented = Boolean(uploadConsentCheckbox && uploadConsentCheckbox.checked);
  if (shareConsentCheckbox) shareConsentCheckbox.checked = consented;
  if (shareConsentWrap) shareConsentWrap.hidden = consented;
}

async function ensureCloudShareLink() {
  const sig = getCurrentShareSignature();
  const cfg = window.SUPABASE_CONFIG;
  syncShareConsentUi();
  if (cfg && cfg.url && uploadConsentCheckbox && uploadConsentCheckbox.checked && latestShareSig !== sig) {
    const previewSlug = slugifyCrushName(inputName.value.trim() || welcomeNameInput.value.trim() || crushNameHeading.textContent || "");
    setAuthStatus(shareStatusMsg, `Creating short link /${previewSlug}...`, "");
    const activeName = inputName.value.trim() || welcomeNameInput.value.trim() || crushNameHeading.textContent || "You";
    const songUrlVal = (inputSongUrl && inputSongUrl.value.trim()) || (welcomeSongInput && welcomeSongInput.value.trim()) || "";
    const res = await submitToBackend({
      name: activeName,
      gender: currentGender,
      language: (welcomeLangSelect && welcomeLangSelect.value) || "english",
      mood: (welcomeMoodSelect && welcomeMoodSelect.value) || "crush",
      feelingText: (welcomeFeelingInput && welcomeFeelingInput.value) || "",
      finaleTitle: finaleTitle.textContent,
      finaleMessage: finaleMessage.textContent,
      captions: stepsData.map(s => s.caption),
      songUrl: songUrlVal
    });
    updateShareTargets();
    if (res && res.shareSlug) {
      setAuthStatus(shareStatusMsg, `✓ Short link ready: /${res.shareSlug} (${res.verifiedPhotos || 0} photos included)`, "ok");
      refreshShareReplyBox();
    } else {
      const hintErr = uploadStatusHint && uploadStatusHint.textContent ? uploadStatusHint.textContent : "Could not create short link yet.";
      setAuthStatus(shareStatusMsg, hintErr, "error");
      refreshShareReplyBox();
    }
  } else if (!uploadConsentCheckbox || !uploadConsentCheckbox.checked) {
    setAuthStatus(shareStatusMsg, "Tick the box above to shorten this into a clean /name link.", "");
    refreshShareReplyBox();
  } else if (latestShareSlug && latestShareSig === sig) {
    setAuthStatus(shareStatusMsg, `✓ Short link ready: /${latestShareSlug}`, "ok");
    refreshShareReplyBox();
  } else {
    setAuthStatus(shareStatusMsg, "");
    refreshShareReplyBox();
  }
}

async function openShareModal() {
  if (!shareModal) return;
  updateShareTargets();
  shareModal.classList.add("open");
  shareModal.setAttribute("aria-hidden", "false");
  await ensureCloudShareLink();
}

if (shareConsentCheckbox && uploadConsentCheckbox) {
  shareConsentCheckbox.addEventListener("change", () => {
    uploadConsentCheckbox.checked = shareConsentCheckbox.checked;
    uploadConsentCheckbox.dispatchEvent(new Event("change"));
    if (shareConsentCheckbox.checked && shareModal && shareModal.classList.contains("open")) {
      ensureCloudShareLink();
    }
  });
}

if (ogPreviewToggle) {
  ogPreviewToggle.addEventListener("change", updateShareTargets);
}

function generateStoryPosterPng() {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isMale = currentGender === "male";
  const POSTER_THEMES = {
    cinema: {
      female: { bg: ["#0C090E", "#2B0A16", "#040306"], g1: "rgba(146,26,58,0.42)", g2: "rgba(94,34,86,0.32)", accent: "#E7B6C0", soft: "#F7DFE4", ink: "#F7F3EE", muted: "rgba(247,243,238,0.72)", card: "rgba(43,10,22,0.9)", cardInk: "#F7DFE4", spine: "rgba(231,182,192,0.48)", r: 24, light: false },
      male: { bg: ["#080B12", "#121E34", "#040306"], g1: "rgba(167,199,231,0.28)", g2: "rgba(217,164,65,0.2)", accent: "#A7C7E7", soft: "#DCEBFB", ink: "#F7F3EE", muted: "rgba(247,243,238,0.72)", card: "rgba(18,28,46,0.9)", cardInk: "#DCEBFB", spine: "rgba(167,199,231,0.48)", r: 24, light: false }
    },
    velvet: {
      female: { bg: ["#120205", "#2B0A13", "#1A0307"], g1: "rgba(142,34,54,0.44)", g2: "rgba(216,183,142,0.24)", accent: "#D8B78E", soft: "#EED9BC", ink: "#F7F3EE", muted: "rgba(243,231,220,0.74)", card: "#F3E7DC", cardInk: "#2C1018", spine: "rgba(216,183,142,0.5)", r: 8, light: false },
      male: { bg: ["#0A0E17", "#1B2336", "#101521"], g1: "rgba(54,78,122,0.42)", g2: "rgba(201,164,107,0.24)", accent: "#C9A46B", soft: "#E3C693", ink: "#F7F3EE", muted: "rgba(230,233,239,0.74)", card: "#E6E9EF", cardInk: "#141B2D", spine: "rgba(201,164,107,0.5)", r: 8, light: false }
    },
    polaroid: {
      female: { bg: ["#EFE8DE", "#F6F1EA", "#EFE8DE"], g1: "rgba(200,109,94,0.2)", g2: "rgba(139,146,125,0.2)", accent: "#B85B4C", soft: "#9E4A3D", ink: "#231F1D", muted: "rgba(35,31,29,0.68)", card: "#FFFDFA", cardInk: "#231F1D", spine: "rgba(200,109,94,0.45)", r: 4, light: true, tilt: true },
      male: { bg: ["#15171A", "#202328", "#17191C"], g1: "rgba(217,155,56,0.22)", g2: "rgba(110,140,163,0.22)", accent: "#D99B38", soft: "#E8B96A", ink: "#EFECE6", muted: "rgba(239,236,230,0.72)", card: "#EFECE6", cardInk: "#1F1D1A", spine: "rgba(217,155,56,0.45)", r: 4, light: false, tilt: true }
    },
    cosmos: {
      female: { bg: ["#050716", "#1D1742", "#070518"], g1: "rgba(182,136,214,0.34)", g2: "rgba(242,210,139,0.22)", accent: "#F2D28B", soft: "#E8B8A6", ink: "#F8F6FF", muted: "rgba(248,246,255,0.74)", card: "rgba(24,20,58,0.92)", cardInk: "#F2D28B", spine: "rgba(242,210,139,0.5)", r: 20, light: false },
      male: { bg: ["#050816", "#112242", "#040712"], g1: "rgba(124,224,244,0.28)", g2: "rgba(74,154,226,0.26)", accent: "#7CE0F4", soft: "#C8D8F0", ink: "#F4F9FF", muted: "rgba(224,238,255,0.74)", card: "rgba(14,28,56,0.92)", cardInk: "#7CE0F4", spine: "rgba(124,224,244,0.5)", r: 20, light: false }
    },
    rainpaper: {
      female: { bg: ["#EAE4EC", "#F2EFE9", "#E8E1E8"], g1: "rgba(138,109,132,0.18)", g2: "rgba(201,167,178,0.22)", accent: "#7B5B78", soft: "#684C66", ink: "#2B222D", muted: "rgba(43,34,45,0.68)", card: "#FFFDFB", cardInk: "#2B222D", spine: "rgba(123,91,120,0.45)", r: 6, light: true },
      male: { bg: ["#161C24", "#1D232B", "#141A22"], g1: "rgba(124,147,170,0.22)", g2: "rgba(90,118,144,0.18)", accent: "#9EB4C8", soft: "#C8D8E6", ink: "#EEF3F8", muted: "rgba(218,228,238,0.72)", card: "rgba(38,48,60,0.92)", cardInk: "#DCE6F0", spine: "rgba(158,180,200,0.45)", r: 6, light: false }
    },
    sakura: {
      female: { bg: ["#FFF1F5", "#FFF6F8", "#FFEBF0"], g1: "rgba(214,128,152,0.22)", g2: "rgba(242,198,210,0.28)", accent: "#A8526B", soft: "#8E435A", ink: "#3A2229", muted: "rgba(58,34,41,0.68)", card: "#FFFFFF", cardInk: "#3A2229", spine: "rgba(168,82,107,0.42)", r: 16, light: true },
      male: { bg: ["#EAF2F4", "#F1F6F8", "#E6F0EE"], g1: "rgba(111,146,150,0.2)", g2: "rgba(168,198,194,0.24)", accent: "#42636B", soft: "#35535A", ink: "#1E2D32", muted: "rgba(30,45,50,0.68)", card: "#FFFFFF", cardInk: "#1E2D32", spine: "rgba(66,99,107,0.42)", r: 16, light: true }
    },
    mixtape: {
      female: { bg: ["#160B1E", "#2C1036", "#14091B"], g1: "rgba(240,125,96,0.34)", g2: "rgba(230,79,130,0.28)", accent: "#F07D60", soft: "#FFD1A8", ink: "#FFF4EB", muted: "rgba(255,232,216,0.74)", card: "rgba(44,18,52,0.92)", cardInk: "#FFD1A8", spine: "rgba(240,125,96,0.55)", r: 10, light: false },
      male: { bg: ["#0A141D", "#122B3B", "#071018"], g1: "rgba(56,204,216,0.3)", g2: "rgba(230,168,68,0.22)", accent: "#38CCD8", soft: "#E6A844", ink: "#EEFCFF", muted: "rgba(218,242,248,0.74)", card: "rgba(16,38,54,0.92)", cardInk: "#38CCD8", spine: "rgba(56,204,216,0.55)", r: 10, light: false }
    },
    vogue: {
      female: { bg: ["#FAF8F4", "#F4F0E8", "#FAF8F4"], g1: "rgba(197,162,93,0.16)", g2: "rgba(20,20,20,0.06)", accent: "#A3803C", soft: "#141414", ink: "#141414", muted: "rgba(20,20,20,0.68)", card: "#FFFFFF", cardInk: "#141414", spine: "rgba(163,128,60,0.5)", r: 0, light: true },
      male: { bg: ["#0E0E0F", "#1A1918", "#0A0A0B"], g1: "rgba(197,162,93,0.16)", g2: "rgba(232,227,217,0.1)", accent: "#C5A25D", soft: "#E8E3D9", ink: "#FAF8F4", muted: "rgba(232,227,217,0.72)", card: "#1A1918", cardInk: "#E8E3D9", spine: "rgba(197,162,93,0.5)", r: 0, light: false }
    }
  };
  const pt = (POSTER_THEMES[currentUiTheme] || POSTER_THEMES.cinema)[isMale ? "male" : "female"];
  const isLightPoster = pt.light;

  // Background gradient matched to active UI theme
  const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
  bg.addColorStop(0, pt.bg[0]);
  bg.addColorStop(0.5, pt.bg[1]);
  bg.addColorStop(1, pt.bg[2]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1920);

  // Soft ambient glows
  const g1 = ctx.createRadialGradient(260, 420, 20, 260, 420, 520);
  g1.addColorStop(0, pt.g1);
  g1.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, 1080, 1920);

  const g2 = ctx.createRadialGradient(820, 1380, 20, 820, 1380, 540);
  g2.addColorStop(0, pt.g2);
  g2.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, 1080, 1920);

  const accentHex = pt.accent;
  const softHex = pt.soft;
  const primaryInk = pt.ink;
  const mutedInk = pt.muted;

  // Subtle stars / paper flecks
  for (let i = 0; i < 85; i++) {
    const sx = ((i * 197) % 1020) + 30;
    const sy = ((i * 389) % 1840) + 40;
    const sr = (i % 3) * 0.9 + 1.1;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.globalAlpha = isLightPoster ? (0.1 + (i % 4) * 0.04) : (0.18 + (i % 5) * 0.08);
    ctx.fillStyle = isLightPoster ? accentHex : "#F7F3EE";
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Central helical spine & 5 stylised 3D step cards
  ctx.strokeStyle = pt.spine;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(540, 480);
  ctx.lineTo(540, 1390);
  ctx.stroke();

  for (let s = 0; s < 5; s++) {
    const angle = (s - 2) * 0.56;
    const cx = 540 + Math.sin(angle) * 245;
    const cy = 930 - (s - 2) * 145;
    const scale = 0.78 + Math.cos(angle) * 0.22;
    const cw = 260 * scale;
    const ch = 330 * scale;

    ctx.save();
    ctx.translate(cx, cy);
    if (pt.tilt) ctx.rotate((s % 2 === 0 ? -1 : 1) * 0.05);
    ctx.fillStyle = pt.card;
    ctx.strokeStyle = s === 2 ? accentHex : (isLightPoster ? "rgba(35,31,29,0.22)" : "rgba(255,255,255,0.24)");
    ctx.lineWidth = s === 2 ? 3.5 : 2;
    ctx.beginPath();
    ctx.roundRect(-cw / 2, -ch / 2, cw, ch, pt.r);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = pt.cardInk;
    ctx.font = "600 22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`0${s + 1}`, 0, -ch / 2 + 44);
    ctx.font = "52px sans-serif";
    ctx.fillText(["✨", "🌙", "💌", "🌸", "♥"][s], 0, 16);
    ctx.restore();
  }

  // Top & Bottom Typography
  ctx.textAlign = "center";
  ctx.fillStyle = softHex;
  ctx.font = "600 26px sans-serif";
  ctx.fillText("WHO IS THIS FOR?", 540, 210);

  ctx.fillStyle = primaryInk;
  ctx.font = "italic 76px Georgia, serif";
  ctx.fillText("Created something special", 540, 305);
  ctx.fillStyle = accentHex;
  ctx.fillText("for your special ✨", 540, 392);

  // Link Sticker Guide Box
  ctx.fillStyle = isLightPoster ? "rgba(35, 31, 29, 0.06)" : "rgba(255, 255, 255, 0.08)";
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(140, 1500, 800, 150, pt.r);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = primaryInk;
  ctx.font = "700 32px sans-serif";
  ctx.fillText("🔗 TAP LINK STICKER TO MAKE YOURS", 540, 1564);
  ctx.fillStyle = softHex;
  ctx.font = "500 28px sans-serif";
  ctx.fillText("whoisthisfor.vercel.app", 540, 1616);

  ctx.fillStyle = mutedInk;
  ctx.font = "italic 28px Georgia, serif";
  ctx.fillText("Created by Pavan", 540, 1805);

  const link = document.createElement("a");
  link.download = "whoisthisfor-story.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

if (downloadStoryPosterBtn) {
  downloadStoryPosterBtn.addEventListener("click", () => {
    generateStoryPosterPng();
    setAuthStatus(shareStatusMsg, "✓ 9:16 Story poster downloaded! Upload to Instagram Story & add Link Sticker.", "ok");
  });
}

function closeShareModal() {
  if (!shareModal) return;
  shareModal.classList.remove("open");
  shareModal.setAttribute("aria-hidden", "true");
}

if (shareBtn) shareBtn.addEventListener("click", openShareModal);
if (closeShareModalBtn) closeShareModalBtn.addEventListener("click", closeShareModal);
if (shareModal) {
  shareModal.addEventListener("click", (e) => {
    if (e.target === shareModal) closeShareModal();
  });
}
if (copyShareBtn) {
  copyShareBtn.addEventListener("click", async () => {
    const url = (shareUrlInput && shareUrlInput.value) || buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setAuthStatus(shareStatusMsg, "✓ Personal link copied! Paste it in WhatsApp or Instagram DM.", "ok");
    } catch {
      if (shareUrlInput) {
        shareUrlInput.select();
        document.execCommand("copy");
        setAuthStatus(shareStatusMsg, "✓ Link selected & copied!", "ok");
      }
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && shareModal && shareModal.classList.contains("open")) {
    closeShareModal();
  }
});

function applySharedPayload(data, slug = "") {
  if (!data) return;
  activeSharedSlug = slug || "";
  if (recipientNoteInput) {
    recipientNoteInput.hidden = !activeSharedSlug;
    recipientNoteInput.disabled = false;
    recipientNoteInput.value = "";
  }
  if (noBtn) {
    noBtn.hidden = !activeSharedSlug;
    noBtn.disabled = false;
  }
  if (yesBtn) {
    yesBtn.disabled = false;
  }
  const gender = data.gender === "male" || data.g === "male" ? "male" : "female";
  const rawTheme = data.uiTheme || data.t || data.ui_theme;
  if (rawTheme && UI_THEMES.has(rawTheme)) {
    setUiTheme(rawTheme, false);
  }
  applyGenderTheme(gender, false);

  const safeName = stripControlChars(data.name || data.n || "You", 32) || "You";
  const safeSub = stripControlChars(data.s || PRESETS[gender].subtitle, 140);
  const safeFt = stripControlChars(data.finaleTitle || data.ft || PRESETS[gender].finaleTitle, 80);
  const safeFm = stripControlChars(data.finaleMessage || data.fm || PRESETS[gender].finaleMessage, 500);
  const rawLang = data.language || data.l;
  const safeLang = (rawLang && QUOTE_POOLS[rawLang]) ? rawLang : "english";

  if (welcomeLangSelect) welcomeLangSelect.value = safeLang;
  inputName.value = safeName;
  welcomeNameInput.value = safeName;
  inputSubtitle.value = safeSub;
  inputFinaleTitle.value = safeFt;
  inputFinaleMsg.value = safeFm;

  headerTitle.textContent = safeName;
  crushNameHeading.textContent = safeName;
  heroSubtitle.textContent = safeSub;
  finaleTitle.textContent = safeFt;
  finaleMessage.textContent = safeFm;

  const caps = Array.isArray(data.captions) ? data.captions : (Array.isArray(data.c) ? data.c : []);
  const photoUrls = Array.isArray(data.photoUrls) ? data.photoUrls.filter(isSafeImageSrc) : [];
  hasCustomPhotos = photoUrls.length > 0;
  const baseSteps = PRESETS[gender].steps;
  const count = Math.max(photoUrls.length, caps.length);
  if (count > 0) {
    stepsData = Array.from({ length: Math.min(10, count) }, (_, i) => ({
      src: photoUrls[i] || baseSteps[i % baseSteps.length].src,
      caption: stripControlChars(caps[i] || baseSteps[i % baseSteps.length].caption, 180)
    }));
  }

  buildStaircase();
  const sharedSong = stripControlChars(data.songUrl || data.mu || "", 240);
  if (sharedSong) {
    if (inputSongUrl) inputSongUrl.value = sharedSong;
    if (welcomeSongInput) welcomeSongInput.value = sharedSong;
    applySongEmbed(sharedSong);
  }
  const sharedVoice = typeof data.voiceNoteUrl === "string" && /^https:\/\/vwizynlvwyfcpaejdmgl\.supabase\.co\//.test(data.voiceNoteUrl)
    ? data.voiceNoteUrl
    : "";
  applyFinaleVoicePreview(sharedVoice);
  welcomeScreen.classList.add("hidden");
  document.body.classList.remove("welcome-locked");
  yesResponse.textContent = "";
  window.scrollTo({ top: 0 });
}

// Auto-load shared link (/<name-slug>, ?for=<slug>, OR #for=<base64url>)
async function loadFromShareHash() {
  const params = new URLSearchParams(window.location.search || "");
  let slug = (params.get("for") || "").trim();
  if (!slug) {
    try {
      const rawPath = decodeURIComponent((window.location.pathname || "").replace(/^\/+|\/+$/g, ""));
      if (rawPath && !rawPath.includes("/") && !rawPath.includes(".") && !RESERVED_SLUGS.has(rawPath.toLowerCase())) {
        slug = rawPath;
      }
    } catch {
      slug = "";
    }
  }
  if (/^[a-zA-Z0-9][a-zA-Z0-9_-]{1,31}$/.test(slug)) {
    const cfg = window.SUPABASE_CONFIG;
    if (cfg && cfg.url && cfg.publishableKey) {
      try {
        const res = await fetch(`${cfg.url}/functions/v1/share-view?slug=${encodeURIComponent(slug)}`, {
          headers: { apikey: cfg.publishableKey }
        });
        if (res.ok) {
          const data = await res.json();
          applySharedPayload(data, slug);
          return;
        }
      } catch {
        // fallback to hash if provided
      }
    }
  }

  const hash = window.location.hash || "";
  if (!hash.startsWith("#for=")) return;
  const data = decodeSharePayload(hash.slice(5));
  applySharedPayload(data);
}

window.addEventListener("hashchange", loadFromShareHash);

// ============================================================
// Spotify / YouTube Background Song Embed (Strict ID validation)
// ============================================================
const musicDock = document.getElementById("musicDock");
const musicDockLabel = document.getElementById("musicDockLabel");
const musicDockOpenLink = document.getElementById("musicDockOpenLink");
const musicDockToggle = document.getElementById("musicDockToggle");
const musicFrameWrap = document.getElementById("musicFrameWrap");
const songFileInput = document.getElementById("songFileInput");
const songFileHint = document.getElementById("songFileHint");
const welcomeSongFileInput = document.getElementById("welcomeSongFileInput");
const welcomeSongFileHint = document.getElementById("welcomeSongFileHint");

const ALLOWED_AUDIO_TYPES = new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/mp4",
  "audio/x-m4a",
  "audio/wav",
  "audio/x-wav",
  "audio/ogg",
  "audio/webm"
]);
const MAX_AUDIO_BYTES = 25 * 1024 * 1024;
let localAudioObjectUrl = null;

function revokeLocalAudioUrl() {
  if (localAudioObjectUrl) {
    URL.revokeObjectURL(localAudioObjectUrl);
    localAudioObjectUrl = null;
  }
}

function setSongFileHints(msg) {
  if (songFileHint) songFileHint.textContent = msg;
  if (welcomeSongFileHint) welcomeSongFileHint.textContent = msg;
}

function parseSongEmbed(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:") return null;
  const host = parsed.hostname.toLowerCase();

  // Spotify: track, album, playlist, or episode (including /intl-xx/ or /embed/ links)
  if (host === "open.spotify.com") {
    const m = parsed.pathname.match(/\/(track|album|playlist|episode)\/([a-zA-Z0-9]{10,32})/);
    if (m) {
      const kind = m[1];
      const id = m[2];
      return {
        provider: "Spotify",
        src: `https://open.spotify.com/embed/${kind}/${id}?utm_source=generator&theme=0`,
        originalUrl: `https://open.spotify.com/${kind}/${id}`,
        height: 152
      };
    }
  }

  // YouTube: youtube.com/watch?v=<id>, youtu.be/<id>, youtube.com/shorts/<id>, youtube.com/live/<id>, music.youtube.com
  const originParam = encodeURIComponent(window.location.origin);
  if (host === "youtu.be") {
    const id = parsed.pathname.replace(/^\/+/, "").split("/")[0];
    if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        provider: "YouTube",
        src: `https://www.youtube.com/embed/${id}?rel=0&playsinline=1&origin=${originParam}`,
        originalUrl: `https://www.youtube.com/watch?v=${id}`,
        height: 152
      };
    }
  }
  if (
    host === "www.youtube.com" ||
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "music.youtube.com"
  ) {
    let id = parsed.searchParams.get("v") || "";
    if (!id) {
      const sm = parsed.pathname.match(/\/(?:shorts|embed|live)\/([a-zA-Z0-9_-]{6,20})/);
      if (sm) id = sm[1];
    }
    if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
      return {
        provider: "YouTube",
        src: `https://www.youtube.com/embed/${id}?rel=0&playsinline=1&origin=${originParam}`,
        originalUrl: `https://www.youtube.com/watch?v=${id}`,
        height: 152
      };
    }
  }
  return null;
}

function applyLocalAudioFile(file) {
  if (!musicDock || !musicFrameWrap || !file) return;
  const hasAllowedType = ALLOWED_AUDIO_TYPES.has(file.type) || /\.(mp3|m4a|wav|ogg|webm)$/i.test(file.name || "");
  if (!hasAllowedType || file.size <= 0 || file.size > MAX_AUDIO_BYTES) {
    setSongFileHints("Only MP3, M4A, WAV, OGG, or WebM (≤ 25 MB)");
    return;
  }

  revokeLocalAudioUrl();
  localAudioObjectUrl = URL.createObjectURL(file);
  musicFrameWrap.textContent = "";

  const audio = document.createElement("audio");
  audio.src = localAudioObjectUrl;
  audio.controls = true;
  audio.loop = true;
  audio.preload = "metadata";
  musicFrameWrap.appendChild(audio);

  const safeName = String(file.name || "Local audio").slice(0, 26);
  if (musicDockLabel) musicDockLabel.textContent = `🎵 ${safeName}`;
  if (musicDockOpenLink) {
    musicDockOpenLink.hidden = true;
    musicDockOpenLink.removeAttribute("href");
  }
  musicDock.classList.remove("is-collapsed");
  if (musicDockToggle) musicDockToggle.textContent = "Hide";
  musicDock.hidden = false;
  setSongFileHints(`Loaded: ${safeName}`);
}

function handleSongFileChange(e) {
  const file = e.target && e.target.files ? e.target.files[0] : null;
  if (file) applyLocalAudioFile(file);
}

if (songFileInput) songFileInput.addEventListener("change", handleSongFileChange);
if (welcomeSongFileInput) welcomeSongFileInput.addEventListener("change", handleSongFileChange);

function applySongEmbed(rawUrl) {
  if (!musicDock || !musicFrameWrap) return;
  const info = parseSongEmbed(rawUrl);
  if (!info) {
    // Keep local audio playing if the user picked an MP3/audio file and left URL blank
    if (localAudioObjectUrl && !String(rawUrl || "").trim()) return;
    revokeLocalAudioUrl();
    musicFrameWrap.textContent = "";
    if (musicDockOpenLink) {
      musicDockOpenLink.hidden = true;
      musicDockOpenLink.removeAttribute("href");
    }
    musicDock.hidden = true;
    return;
  }
  revokeLocalAudioUrl();
  musicFrameWrap.textContent = "";
  const iframe = document.createElement("iframe");
  iframe.src = info.src;
  iframe.height = String(info.height);
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  iframe.allowFullscreen = true;
  iframe.loading = "lazy";
  iframe.title = `${info.provider} soundtrack player`;
  musicFrameWrap.appendChild(iframe);
  if (musicDockLabel) musicDockLabel.textContent = `🎵 ${info.provider} Track`;
  if (musicDockOpenLink && info.originalUrl) {
    musicDockOpenLink.href = info.originalUrl;
    musicDockOpenLink.hidden = false;
  }
  musicDock.classList.remove("is-collapsed");
  if (musicDockToggle) musicDockToggle.textContent = "Hide";
  musicDock.hidden = false;
}

if (musicDockToggle && musicDock) {
  musicDockToggle.addEventListener("click", () => {
    const collapsed = musicDock.classList.toggle("is-collapsed");
    musicDockToggle.textContent = collapsed ? "Show" : "Hide";
  });
}

loadFromShareHash();
