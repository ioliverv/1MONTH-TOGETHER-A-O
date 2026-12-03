// ═══ MONTHLY DECORATIONS — Garden, constellation, necklace & card thread ═══
// Each decoration reveals one more element per unlocked month.

// ─── Flower palettes, indexed by month ───
const FLOWER_TYPES = [
    // 0 — cat face (month 1)
    {
        bloomSize: '38px', petalLight: '#ffffff', petalDark: '#d8d4ce', petalCount: 8, style: 'cat',
        centerLight: '#fff9b0', centerDark: '#e8c000'
    },
    // 1 — Spiderman: red/blue petals, colours applied per-petal in JS (month 2)
    {
        bloomSize: '40px', petalLight: null, petalDark: null, petalCount: 6, style: 'spiderman',
        centerLight: '#fff099', centerDark: '#ccbb00'
    },
    // 2 — ivory bloom with ice-blue accents (month 3)
    {
        bloomSize: '40px', petalLight: '#ffffff', petalDark: '#78bee7', petalCount: 6, style: 'normal',
        centerLight: '#f7fdff', centerDark: '#285775'
    },
    // 3 — Cempasúchil (Día de Muertos / Halloween)
    {
        bloomSize: '44px', petalLight: '#ffb300', petalDark: '#e65100', petalCount: 20, style: 'daisy',
        centerLight: '#ff8f00', centerDark: '#bf360c'
    },
    // 4 — black rose for the fifth month
    {
        bloomSize: '44px', petalLight: '#514054', petalDark: '#110b15', petalCount: 9, style: 'marigold',
        centerLight: '#523047', centerDark: '#170c1a'
    },
    // 5 — Christmas poinsettia / Nochebuena (month 6)
    {
        bloomSize: '44px', petalLight: '#ff4d5e', petalDark: '#940a18', petalCount: 8, style: 'poinsettia',
        centerLight: '#ffe57f', centerDark: '#d49a00'
    },
    // 6 — deep pink
    {
        bloomSize: '34px', petalLight: '#ffccdd', petalDark: '#e85080', petalCount: 6, style: 'normal',
        centerLight: '#fffbd0', centerDark: '#e8b800'
    },
    // 7 — coral
    {
        bloomSize: '38px', petalLight: '#ffd0b8', petalDark: '#f07848', petalCount: 6, style: 'normal',
        centerLight: '#fffbd0', centerDark: '#e8b800'
    },
    // 8 — purple
    {
        bloomSize: '30px', petalLight: '#f0e0f8', petalDark: '#a060c0', petalCount: 6, style: 'normal',
        centerLight: '#fffbd0', centerDark: '#e8b800'
    },
    // 9 — sunflower
    {
        bloomSize: '42px', petalLight: '#fff9c4', petalDark: '#f8cc20', petalCount: 8, style: 'daisy',
        centerLight: '#8b4a00', centerDark: '#5a2e00'
    },
    // 10 — light pink
    {
        bloomSize: '32px', petalLight: '#fce4ec', petalDark: '#ef607a', petalCount: 6, style: 'normal',
        centerLight: '#fffbd0', centerDark: '#e8b800'
    },
    // 11 — gold (anniversary)
    {
        bloomSize: '44px', petalLight: '#fff8e8', petalDark: '#c9a96e', petalCount: 6, style: 'normal',
        centerLight: '#fff8cc', centerDark: '#c9a96e'
    },
];

// ─── Stem & animation timing; x placement is derived from the index ───
const GARDEN_FLOWERS = [
    { type: 0, stemH: '28px', swayAngle: '5deg', swayDur: '3.2s', swayDelay: '0s', growDelay: '0.2s' },
    { type: 1, stemH: '40px', swayAngle: '-4deg', swayDur: '2.8s', swayDelay: '0.5s', growDelay: '0.4s' },
    { type: 2, stemH: '22px', swayAngle: '6deg', swayDur: '3.6s', swayDelay: '0.9s', growDelay: '0.6s' },
    { type: 3, stemH: '36px', swayAngle: '-3deg', swayDur: '3.0s', swayDelay: '0.2s', growDelay: '0.8s' },
    { type: 4, stemH: '30px', swayAngle: '4deg', swayDur: '2.6s', swayDelay: '0.7s', growDelay: '1.0s' },
    { type: 5, stemH: '32px', swayAngle: '-5deg', swayDur: '3.4s', swayDelay: '0.3s', growDelay: '1.2s' },
    { type: 6, stemH: '25px', swayAngle: '4deg', swayDur: '2.9s', swayDelay: '0.8s', growDelay: '1.4s' },
    { type: 7, stemH: '38px', swayAngle: '-6deg', swayDur: '3.1s', swayDelay: '0.1s', growDelay: '1.6s' },
    { type: 8, stemH: '28px', swayAngle: '5deg', swayDur: '2.7s', swayDelay: '0.6s', growDelay: '1.8s' },
    { type: 9, stemH: '20px', swayAngle: '-4deg', swayDur: '3.3s', swayDelay: '1.0s', growDelay: '2.0s' },
    { type: 10, stemH: '26px', swayAngle: '3deg', swayDur: '3.5s', swayDelay: '0.4s', growDelay: '2.2s' },
    { type: 11, stemH: '34px', swayAngle: '-5deg', swayDur: '2.8s', swayDelay: '0.2s', growDelay: '2.4s' },
];

// ─── Constellation: 12 stars with Month 6 dead-center (x = 50%) ───
const STAR_POSITIONS = [
    { x: 8,  y: 34 },  //  1 — far left, lower
    { x: 15, y: 21 },  //  2 — left, upper
    { x: 22, y: 32 },  //  3 — left, lower
    { x: 28, y: 19 },  //  4 — mid-left, upper
    { x: 34, y: 28 },  //  5 — mid-left, lower
    { x: 50, y: 17 },  //  6 — exact center keystone (Month 6!)
    { x: 66, y: 28 },  //  7 — mid-right, lower
    { x: 72, y: 19 },  //  8 — mid-right, upper
    { x: 78, y: 32 },  //  9 — right, lower
    { x: 85, y: 21 },  // 10 — right, upper
    { x: 92, y: 34 },  // 11 — far right, lower
    { x: 50, y: 9  },  // 12 — crown star (1 year)
];

const STAR_SIZES = [
    '0.9rem', '1.0rem', '0.85rem', '1.05rem',
    '0.9rem', '1.25rem', '0.9rem', '1.0rem',
    '0.88rem', '1.05rem', '0.9rem', '1.4rem',
];

// ─── Necklace charms: hand-drawn SVG for months 1-2, emoji beyond ───
const CHARM_SVG = {
    cat: `<svg class="charm-svg charm-svg--cat" viewBox="0 0 32 32">
        <path d="M6.5 10 L11 3 L12.8 11.5 Z" fill="#a08060"/>
        <path d="M25.5 10 L21 3 L19.2 11.5 Z" fill="#a08060"/>
        <ellipse cx="16" cy="18.5" rx="10.5" ry="8.8" fill="#fdf7ee"/>
        <circle cx="12" cy="17.5" r="1.5" fill="#3a2e22"/>
        <circle cx="20" cy="17.5" r="1.5" fill="#3a2e22"/>
        <path d="M16 20.2 l-1.5 1.6h3Z" fill="#f0829e"/>
        <g stroke="#a08060" stroke-width="0.7" stroke-linecap="round">
            <path d="M6 19 L0.5 18.2"/>
            <path d="M6 21 L0.5 21.6"/>
            <path d="M26 19 L31.5 18.2"/>
            <path d="M26 21 L31.5 21.6"/>
        </g>
    </svg>`,
    ring: `<svg class="charm-svg charm-svg--ring" viewBox="0 0 32 32">
        <defs>
            <linearGradient id="charmRingGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#f0dcae"/>
                <stop offset="1" stop-color="#a3803f"/>
            </linearGradient>
        </defs>
        <circle cx="16" cy="20" r="8.2" fill="none" stroke="url(#charmRingGold)" stroke-width="3.2"/>
        <path d="M16 5.5 L19.5 11.5 L16 15 L12.5 11.5 Z" fill="#f6dbe4" stroke="#c9a96e" stroke-width="0.6"/>
        <path d="M14.3 9.5 L16 6.6 L17.7 9.5" fill="none" stroke="#ffffff" stroke-width="0.6" opacity="0.8"/>
    </svg>`,
    vip: `<svg class="charm-svg charm-svg--vip" viewBox="0 0 32 32" aria-label="Cita VIP">
        <path d="M4 6 H28 V11 C25.8 11.5 25.8 15.5 28 16 V26 H4 V16 C6.2 15.5 6.2 11.5 4 11 Z" fill="#0b2438" stroke="#dff4ff" stroke-width="1.3"/>
        <path d="M8 9 H24" stroke="#66bce9" stroke-width="1" opacity="0.85"/>
        <text x="16" y="21" text-anchor="middle" fill="#ffffff" font-family="serif" font-size="8" font-weight="700">VIP</text>
    </svg>`,
    skull: `<svg class="charm-svg charm-svg--skull" viewBox="0 0 32 32" role="img" aria-label="Calavera decorada">
        <path d="M6 14 C6 7 10 4 16 4 C22 4 26 7 26 14 C26 18 24 20 22 21 L21 27 Q16 30 11 27 L10 21 C8 20 6 18 6 14 Z" fill="#fff4df" stroke="#a85544" stroke-width="1"/>
        <circle cx="11.5" cy="15" r="3.3" fill="#5b1a48" stroke="#ee9a35" stroke-width="1"/>
        <circle cx="20.5" cy="15" r="3.3" fill="#5b1a48" stroke="#ee9a35" stroke-width="1"/>
        <path d="M10 15 l1.5 1.4 L13 15 M19 15 l1.5 1.4 L22 15" fill="none" stroke="#ff8b9a" stroke-width="1"/>
        <path d="M16 17 l-1.5 2.5 h3 Z" fill="#a85544"/>
        <path d="M12 23 Q16 25 20 23 M14 23 v3 M18 23 v3" fill="none" stroke="#713352" stroke-width=".8"/>
        <circle cx="16" cy="7" r="2" fill="#f5a528"/><circle cx="12.8" cy="8" r="1.4" fill="#e75b77"/><circle cx="19.2" cy="8" r="1.4" fill="#e75b77"/>
    </svg>`,
    pumpkin: `<svg class="charm-svg charm-svg--pumpkin" viewBox="0 0 32 32" aria-label="Calabaza">
        <defs>
            <linearGradient id="pumpLobe1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#ff7b00"/>
                <stop offset="1" stop-color="#b33600"/>
            </linearGradient>
            <linearGradient id="pumpLobe2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#ff9100"/>
                <stop offset="1" stop-color="#d84315"/>
            </linearGradient>
            <linearGradient id="pumpLobe3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#ffb74d"/>
                <stop offset="1" stop-color="#e65100"/>
            </linearGradient>
            <linearGradient id="pumpGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#ffee58"/>
                <stop offset="1" stop-color="#ff9100"/>
            </linearGradient>
        </defs>

        <!-- Stem & vine -->
        <path d="M16 6.5 L15 11 L17 11 Z" fill="#2e7d32"/>
        <path d="M16 9 Q 19 6, 21 8 Q 23 10, 20 12" fill="none" stroke="#8bc34a" stroke-width="0.8" stroke-linecap="round"/>
        <!-- Leaf -->
        <path d="M15 9 C 11 7, 9 10, 12 11 C 14 11.5, 15 9, 15 9 Z" fill="#8bc34a"/>

        <!-- Pumpkin body -->
        <ellipse cx="10" cy="19.5" rx="5.5" ry="7.5" fill="url(#pumpLobe1)"/>
        <ellipse cx="22" cy="19.5" rx="5.5" ry="7.5" fill="url(#pumpLobe1)"/>
        <ellipse cx="12.5" cy="20" rx="5.2" ry="8.2" fill="url(#pumpLobe2)"/>
        <ellipse cx="19.5" cy="20" rx="5.2" ry="8.2" fill="url(#pumpLobe2)"/>
        <ellipse cx="16" cy="20.5" rx="5" ry="8.5" fill="url(#pumpLobe3)"/>
        
        <!-- Black Face -->
        <path d="M11.5 17.5 L14 19 L12 19.5 Z" fill="#111111"/>
        <path d="M20.5 17.5 L18 19 L20 19.5 Z" fill="#111111"/>
        <path d="M11 21 Q16 25.5 21 21 C19 23.5 13 23.5 11 21 Z" fill="#111111"/>
        
        <!-- Magic Sparkles -->
        <path d="M 5 13 L 5.5 14.5 L 7 15 L 5.5 15.5 L 5 17 L 4.5 15.5 L 3 15 L 4.5 14.5 Z" fill="#ffd54f"/>
        <path d="M 27 10 L 27.5 11 L 28.5 11.5 L 27.5 12 L 27 13 L 26.5 12 L 25.5 11.5 L 26.5 11 Z" fill="#ffb74d"/>
    </svg>`,
    poinsettia: `<svg class="charm-svg charm-svg--poinsettia" viewBox="0 0 32 32" role="img" aria-label="Nochebuena navideña">
        <g fill="#2e7340">
            <path d="M16 16 L8 7 L14 11 Z"/>
            <path d="M16 16 L24 7 L18 11 Z"/>
            <path d="M16 16 L8 25 L14 21 Z"/>
            <path d="M16 16 L24 25 L18 21 Z"/>
        </g>
        <g fill="#d61828" stroke="#8b0612" stroke-width="0.6" stroke-linejoin="round">
            <path d="M16 16 Q12 9 16 3 Q20 9 16 16 Z"/>
            <path d="M16 16 Q12 23 16 29 Q20 23 16 16 Z"/>
            <path d="M16 16 Q9 12 3 16 Q9 20 16 16 Z"/>
            <path d="M16 16 Q23 12 29 16 Q23 20 16 16 Z"/>
        </g>
        <g fill="#ff4757">
            <path d="M16 16 Q10 11 7 7 Q13 10 16 16 Z"/>
            <path d="M16 16 Q22 11 25 7 Q19 10 16 16 Z"/>
            <path d="M16 16 Q10 21 7 25 Q13 22 16 16 Z"/>
            <path d="M16 16 Q22 21 25 25 Q19 22 16 16 Z"/>
        </g>
        <circle cx="16" cy="14.2" r="1.4" fill="#ffe57f"/>
        <circle cx="14.4" cy="17" r="1.4" fill="#ffd54f"/>
        <circle cx="17.6" cy="17" r="1.4" fill="#ffca28"/>
    </svg>`,
    star: `<svg class="charm-svg charm-svg--star" viewBox="0 0 32 32" role="img" aria-label="Estrella celestial">
        <defs>
            <linearGradient id="charmStarGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fff8dc"/>
                <stop offset="50%" stop-color="#f2c972"/>
                <stop offset="100%" stop-color="#b87e28"/>
            </linearGradient>
            <linearGradient id="charmStarFacet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
                <stop offset="100%" stop-color="#ffd578" stop-opacity="0.15"/>
            </linearGradient>
            <radialGradient id="charmStarGem" cx="42%" cy="38%" r="60%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="45%" stop-color="#b9f0ff"/>
                <stop offset="100%" stop-color="#58b9ea"/>
            </radialGradient>
        </defs>
        <circle cx="16" cy="4.2" r="1.7" fill="none" stroke="#d8ad56" stroke-width="1.2"/>
        <path d="M16 5.4 L18.5 12.6 L26 12.6 L20 17.2 L22.2 24.6 L16 20.1 L9.8 24.6 L12 17.2 L6 12.6 L13.5 12.6 Z"
            fill="url(#charmStarGold)" stroke="#9e6a1e" stroke-width="0.7" stroke-linejoin="round"/>
        <path d="M16 6.2 L17.8 13 L16 15.8 L14.2 13 Z" fill="url(#charmStarFacet)"/>
        <path d="M16 15.8 L24.6 13 L19.4 17 Z" fill="url(#charmStarFacet)" opacity="0.75"/>
        <path d="M16 15.8 L7.4 13 L12.6 17 Z" fill="url(#charmStarFacet)" opacity="0.55"/>
        <circle cx="16" cy="15.8" r="2.4" fill="url(#charmStarGem)" stroke="#fff2c4" stroke-width="0.6"/>
        <path d="M6.2 6.8 L6.8 8.4 L8.4 9 L6.8 9.6 L6.2 11.2 L5.6 9.6 L4 9 L5.6 8.4 Z" fill="#bfefff"/>
        <path d="M26 21.5 L26.5 22.8 L27.8 23.3 L26.5 23.8 L26 25.1 L25.5 23.8 L24.2 23.3 L25.5 22.8 Z" fill="#ffe79e"/>
    </svg>`,
};

const CHARM_DATA = [
    { kind: 'cat', label: 'mes 1', threadH: '18px', swingAngle: '5deg', swingDur: '3.2s', swingDelay: '0.0s' },
    { kind: 'ring', label: 'mes 2', threadH: '24px', swingAngle: '-4deg', swingDur: '2.8s', swingDelay: '0.5s' },
    { kind: 'vip', label: 'mes 3', threadH: '16px', swingAngle: '6deg', swingDur: '3.5s', swingDelay: '0.2s' },
    { kind: 'pumpkin', label: 'mes 4', threadH: '22px', swingAngle: '-5deg', swingDur: '2.6s', swingDelay: '0.8s' },
    { kind: 'skull', label: 'mes 5', threadH: '20px', swingAngle: '4deg', swingDur: '3.0s', swingDelay: '0.3s' },
    { kind: 'star', label: 'mes 6', threadH: '26px', swingAngle: '-6deg', swingDur: '2.9s', swingDelay: '0.6s' },
    { kind: 'emoji', icon: '🌊', label: 'mes 7', threadH: '18px', swingAngle: '5deg', swingDur: '3.3s', swingDelay: '0.1s' },
    { kind: 'emoji', icon: '⭐', label: 'mes 8', threadH: '23px', swingAngle: '-4deg', swingDur: '2.7s', swingDelay: '0.7s' },
    { kind: 'emoji', icon: '🎆', label: 'mes 9', threadH: '19px', swingAngle: '6deg', swingDur: '3.1s', swingDelay: '0.4s' },
    { kind: 'emoji', icon: '🍂', label: 'mes 10', threadH: '21px', swingAngle: '-5deg', swingDur: '2.8s', swingDelay: '0.9s' },
    { kind: 'emoji', icon: '☃️', label: 'mes 11', threadH: '17px', swingAngle: '4deg', swingDur: '3.4s', swingDelay: '0.2s' },
    { kind: 'emoji', icon: '👑', label: 'mes 12', threadH: '25px', swingAngle: '-3deg', swingDur: '2.5s', swingDelay: '0.5s' },
];

// ═════════════════════════════════════════════════════════════════════
// BUILDERS
// ═════════════════════════════════════════════════════════════════════

// ─── Cat face overlay: ears, eyes, blush, nose, whiskers ───
function _addCatFace(bloom) {
    const earL = document.createElement('div');
    earL.className = 'cat-ear cat-ear-l';
    bloom.appendChild(earL);

    const earR = document.createElement('div');
    earR.className = 'cat-ear cat-ear-r';
    bloom.appendChild(earR);

    const eyeL = document.createElement('div');
    eyeL.className = 'cat-eye cat-eye-l';
    bloom.appendChild(eyeL);

    const eyeR = document.createElement('div');
    eyeR.className = 'cat-eye cat-eye-r';
    bloom.appendChild(eyeR);

    const blushL = document.createElement('div');
    blushL.className = 'cat-blush cat-blush-l';
    bloom.appendChild(blushL);

    const blushR = document.createElement('div');
    blushR.className = 'cat-blush cat-blush-r';
    bloom.appendChild(blushR);

    const nose = document.createElement('div');
    nose.className = 'cat-nose';
    bloom.appendChild(nose);

    const WHISKER_ROWS = [46, 54, 62]; // % from bloom top
    ['l', 'r'].forEach(side => {
        WHISKER_ROWS.forEach((topPct, i) => {
            const whisker = document.createElement('div');
            whisker.className = `cat-whisker cat-whisker-${side}`;
            whisker.style.top = `${topPct}%`;
            const angle = (i - 1) * 8; // fan out: -8 / 0 / +8 deg
            whisker.style.setProperty('--wk-angle', `${side === 'l' ? angle : -angle}deg`);
            bloom.appendChild(whisker);
        });
    });
}

// ─── Spiderman face overlay: web strands + eye mask ───
function _addSpiderFace(bloom) {
    const web = document.createElement('div');
    web.className = 'spider-web';
    for (let i = 0; i < 4; i++) {
        const strand = document.createElement('div');
        strand.className = 'spider-web-strand';
        strand.style.setProperty('--sw-rot', `${i * 45}deg`);
        web.appendChild(strand);
    }
    bloom.appendChild(web);

    const mask = document.createElement('div');
    mask.className = 'spider-mask';
    const eyeL = document.createElement('div');
    eyeL.className = 'spider-eye spider-eye-l';
    const eyeR = document.createElement('div');
    eyeR.className = 'spider-eye spider-eye-r';
    mask.appendChild(eyeL);
    mask.appendChild(eyeR);
    bloom.appendChild(mask);
}

// ─── Full CSS flower; index drives placement ───
function _createCSSFlower(f, index) {
    const ft = FLOWER_TYPES[f.type] || FLOWER_TYPES[2];
    const petalCount = ft.petalCount || 6;
    const style = ft.style || 'normal';
    const isDaisy = style === 'daisy';
    const isMarigold = style === 'marigold';
    const isPoinsettia = style === 'poinsettia';
    const isSpider = style === 'spiderman';
    const isCat = style === 'cat';

    // Alternating petal colours for the Spiderman bloom
    const SPIDER_COLORS = [
        { light: '#ff3030', dark: '#aa0010' },  // red
        { light: '#3060ee', dark: '#0030aa' },  // blue
    ];

    const flower = document.createElement('div');
    flower.className = 'garden-flower';
    if (f.type === 2) flower.classList.add('garden-flower--midnight');
    if (isMarigold) flower.classList.add('garden-flower--marigold');
    if (isPoinsettia) flower.classList.add('garden-flower--poinsettia');
    flower.style.setProperty('--gf-side', index % 2 === 0 ? -1 : 1);
    flower.style.setProperty('--gf-rank', Math.floor(index / 2));
    flower.style.setProperty('--gf-stem-h', f.stemH);
    flower.style.setProperty('--gf-sway-angle', f.swayAngle);
    flower.style.setProperty('--gf-sway-dur', f.swayDur);
    flower.style.setProperty('--gf-sway-delay', f.swayDelay);
    flower.style.setProperty('--gf-grow-delay', f.growDelay);
    flower.style.setProperty('--gf-bloom-size', ft.bloomSize);
    if (!isSpider) {
        flower.style.setProperty('--gf-petal-light', ft.petalLight);
        flower.style.setProperty('--gf-petal-dark', ft.petalDark);
    }

    // Petals
    const bloom = document.createElement('div');
    bloom.className = 'flower-bloom';

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        const rot = (i / petalCount) * 360;

        if (isMarigold) {
            petal.className = 'flower-petal flower-petal--marigold';
        } else if (isPoinsettia) {
            petal.className = 'flower-petal flower-petal--poinsettia';
        } else if (isDaisy || isCat) {
            petal.className = 'flower-petal flower-petal--daisy';
        } else if (isSpider) {
            petal.className = 'flower-petal flower-petal--spider';
            const c = SPIDER_COLORS[i % 2];
            petal.style.background =
                `radial-gradient(ellipse at 50% 20%, ${c.light}, ${c.dark})`;
        } else {
            petal.className = 'flower-petal';
        }

        petal.style.setProperty('--petal-rot', `${rot}deg`);
        bloom.appendChild(petal);
    }

    if (isPoinsettia) {
        const innerCount = 6;
        for (let i = 0; i < innerCount; i++) {
            const innerPetal = document.createElement('div');
            innerPetal.className = 'flower-petal flower-petal--poinsettia-inner';
            innerPetal.style.setProperty('--petal-rot', `${(i / innerCount) * 360 + 22.5}deg`);
            bloom.appendChild(innerPetal);
        }
    }

    // Centre dot, or a face for the cat / Spiderman blooms
    if (isMarigold) {
        const center = document.createElement('span');
        center.className = 'flower-skull-center';
        center.innerHTML = CHARM_SVG.skull;
        center.setAttribute('aria-hidden', 'true');
        bloom.appendChild(center);
    } else if (isPoinsettia) {
        const center = document.createElement('span');
        center.className = 'flower-poinsettia-center';
        center.setAttribute('aria-hidden', 'true');
        center.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="2.7" fill="#ffe985" stroke="#c78a00" stroke-width="0.9"/><circle cx="8.8" cy="14" r="2.7" fill="#ffe164" stroke="#c78a00" stroke-width="0.9"/><circle cx="15.2" cy="14" r="2.7" fill="#ffd84d" stroke="#c78a00" stroke-width="0.9"/><circle cx="12" cy="12" r="2.2" fill="#fff6b8"/></svg>`;
        bloom.appendChild(center);
    } else if (f.type === 2) {
        const center = document.createElement('span');
        center.className = 'flower-glasses-center';
        center.innerHTML = `<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M2 8h4m28 0h4M16 9q4-3 8 0" fill="none" stroke="#d9efff" stroke-width="2" stroke-linecap="round"/><circle cx="11" cy="11" r="6.5" fill="#101827" stroke="#a7dcf5" stroke-width="1.5"/><circle cx="29" cy="11" r="6.5" fill="#101827" stroke="#a7dcf5" stroke-width="1.5"/><path d="M8 8l3-2m15 2 3-2" stroke="#91d8f6" stroke-width="1" opacity=".8"/></svg>`;
        center.setAttribute('aria-hidden', 'true');
        bloom.appendChild(center);
    } else if (f.type === 3) {
        const center = document.createElement('span');
        center.className = 'flower-pumpkin-center';
        center.innerHTML = CHARM_SVG.pumpkin;
        center.setAttribute('aria-hidden', 'true');
        bloom.appendChild(center);
    } else if (!isCat && !isSpider) {
        const center = document.createElement('div');
        center.className = 'flower-center-dot';
        if (ft.centerLight && ft.centerDark) {
            center.style.background =
                `radial-gradient(circle at 38% 38%, ${ft.centerLight}, ${ft.centerDark})`;
            center.style.boxShadow = `0 0 6px ${ft.centerDark}cc`;
        }
        bloom.appendChild(center);
    } else if (isCat) {
        _addCatFace(bloom);
    } else if (isSpider) {
        _addSpiderFace(bloom);
    }

    // Stem + leaves
    const stem = document.createElement('div');
    stem.className = 'flower-stem';
    const leafL = document.createElement('div');
    leafL.className = 'flower-leaf-l';
    stem.appendChild(leafL);
    const leafR = document.createElement('div');
    leafR.className = 'flower-leaf-r';
    stem.appendChild(leafR);

    flower.appendChild(bloom);
    flower.appendChild(stem);
    return flower;
}

// ─── Garden ───
function buildGarden(unlocked, containerId) {
    const id = containerId || 'garden-container';
    const container = document.getElementById(id);
    if (!container) return;
    container.innerHTML = '';

    const count = Math.min(unlocked, GARDEN_FLOWERS.length);
    GARDEN_FLOWERS.slice(0, count).forEach((f, i) => {
        const flower = _createCSSFlower(f, i);
        flower.style.setProperty('--gf-position', i - (count - 1) / 2);
        container.appendChild(flower);
    });
}

// ─── Heart constellation (live-positioned so Month 6 is centered & ribbon never covers any star) ───
const _constellationRoMap = new Map();

function _computeSceneStarPositions(container, cid) {
    const cr = container.getBoundingClientRect();
    if (cr.width <= 20 || cr.height <= 20) return STAR_POSITIONS;

    const pctX = (px) => ((px - cr.left) / cr.width) * 100;
    const pctY = (py) => ((py - cr.top) / cr.height) * 100;
    const isMonthsScene = cid === 'constellation-container-months';
    const sceneEl = container.closest('.scene') || document;

    if (!isMonthsScene) {
        // Scene 1 (Entrance): 100% uniform horizontal stepX & raised symmetric zigzag arch
        // anchored on Star 6 at exact x = 50% right under the "6 MESES" circle!
        const badgeEl  = sceneEl.querySelector('.month-badge');
        const ribbonEl = sceneEl.querySelector('.necklace-cord-svg');
        const charmIcons = [...sceneEl.querySelectorAll('.necklace-charm .charm-icon')];

        if (badgeEl && ribbonEl) {
            const bRect = badgeEl.getBoundingClientRect();
            const rRect = ribbonEl.getBoundingClientRect();
            if (bRect.height > 0 && rRect.width > 0) {
                const star6Y   = pctY((bRect.bottom + rRect.top) * 0.5 - 1);
                const rBotPct  = pctY(rRect.bottom);
                const rLeftPct = pctX(rRect.left);

                // Symmetric uniform stepX across the screen (7.3% on desktop places Star 5 cleanly in the MES 1–2 gap!)
                const stepX = rLeftPct > 33 ? 7.3 : 8.4;
                const yPeak = star6Y;
                const yLow  = Math.max(star6Y + 7.5, rBotPct + 2.8);
                const yAmp  = yLow - yPeak;

                if (rLeftPct > 33) {
                    // Desktop / Laptop: Stars 1..5 raised smoothly to match Star 6's exact zigzag amplitude & spacing
                    const xAt = (idx) => 50 - (5 - idx) * stepX;
                    return [
                        { x: xAt(0), y: yLow  + 2.4 },
                        { x: xAt(1), y: yPeak + 2.8 },
                        { x: xAt(2), y: yLow  + 1.2 },
                        { x: xAt(3), y: yPeak + 1.4 },
                        { x: xAt(4), y: yLow        }, // cleanly below ribbon in the gap between MES 1 & MES 2
                        { x: 50.0,   y: yPeak       }, // Month 6 dead-center right below "6 MESES"!
                        { x: xAt(6), y: yLow        },
                        { x: xAt(7), y: yPeak + 1.4 },
                        { x: xAt(8), y: yLow  + 1.2 },
                        { x: xAt(9), y: yPeak + 2.8 },
                        { x: xAt(10), y: yLow + 2.4 },
                        { x: 50.0,   y: Math.max(4, pctY(bRect.top) - 3.5) },
                    ];
                } else {
                    // Mobile / Tablet Portrait: ribbon spans wide -> keep ALL stars cleanly ABOVE the ribbon
                    // flanking the "6 MESES" badge so zero stars or lines ever cross the ribbon or charms!
                    const xAt = (idx) => 50 - (5 - idx) * stepX;
                    const yHigh = Math.max(6, pctY(bRect.top + bRect.height * 0.26));
                    const yLow  = Math.max(yHigh + 4.5, pctY(rRect.top - 12));
                    return [
                        { x: xAt(0), y: yLow - 0.5 },
                        { x: xAt(1), y: yHigh      },
                        { x: xAt(2), y: yLow - 1.2 },
                        { x: xAt(3), y: yHigh + 1.0 },
                        { x: xAt(4), y: yLow       },
                        { x: 50.0,   y: star6Y     }, // Month 6 dead-center right below "6 MESES" & above ribbon!
                        { x: xAt(6), y: yLow       },
                        { x: xAt(7), y: yHigh + 1.0 },
                        { x: xAt(8), y: yLow - 1.2 },
                        { x: xAt(9), y: yHigh      },
                        { x: xAt(10), y: yLow - 0.5 },
                        { x: 50.0,   y: Math.max(3, pctY(bRect.top) - 3) },
                    ];
                }
            }
        }
        return STAR_POSITIONS;
    }

    // Scene 2 (Monthly Cards Gallery): 100% uniform horizontal stepX matched to the charm pitch
    // so Stars 4, 5, 6, 7, 8 fall cleanly into the charm gaps below the ribbon with zero awkward jump!
    const ribbonEl    = sceneEl.querySelector('#necklace-container .necklace-cord-svg');
    const countdownEl = sceneEl.querySelector('.months-countdown');
    const charmIcons  = [...sceneEl.querySelectorAll('#necklace-container .necklace-charm .charm-icon')];

    if (ribbonEl && countdownEl) {
        const rRect = ribbonEl.getBoundingClientRect();
        const cRect = countdownEl.getBoundingClientRect();
        if (rRect.width > 0 && cRect.height > 0) {
            const rBotPct    = pctY(rRect.bottom);
            const cTopPct    = pctY(cRect.top);
            const yCenterMid = (rBotPct + cTopPct) * 0.50;
            const rLeftPct   = pctX(rRect.left);

            // Compute exact uniform horizontal pitch from live charm centers (typically ~8.4% desktop, ~14% mobile)
            let pitchPct = 8.4;
            if (charmIcons.length >= 4) {
                const c2 = charmIcons[2].getBoundingClientRect();
                const c3 = charmIcons[3].getBoundingClientRect();
                const measured = pctX((c3.left + c3.right) * 0.5) - pctX((c2.left + c2.right) * 0.5);
                if (measured > 4) pitchPct = measured;
            }

            if (rLeftPct > 18) {
                // Desktop / Laptop: exact uniform stepX = pitchPct from Star 1 to Star 6 (50%) to Star 11
                const stepX = Math.max(7.2, Math.min(9.0, pitchPct));
                const xAt = (idx) => 50 - (5 - idx) * stepX;
                const yHi = Math.max(rBotPct + 2.2, yCenterMid - 2.6);
                const yLo = Math.min(cTopPct - 2.2, yCenterMid + 4.4);
                return [
                    { x: xAt(0),  y: yLo + 2.2 },
                    { x: xAt(1),  y: yHi + 1.4 },
                    { x: xAt(2),  y: yLo + 1.0 },
                    { x: xAt(3),  y: yHi + 0.6 },
                    { x: xAt(4),  y: yLo       },
                    { x: 50.0,    y: yHi       }, // Month 6 dead-center in open background!
                    { x: xAt(6),  y: yLo       },
                    { x: xAt(7),  y: yHi + 0.6 },
                    { x: xAt(8),  y: yLo + 1.0 },
                    { x: xAt(9),  y: yHi + 1.4 },
                    { x: xAt(10), y: yLo + 2.2 },
                    { x: 50.0,    y: Math.max(4, pctY(rRect.top) - 4) },
                ];
            } else {
                // Mobile Scene 2: exact uniform stepX = 8.5% across 7.5%..50%..92.5% below ribbon
                const stepX = 8.5;
                const xAt = (idx) => 50 - (5 - idx) * stepX;
                const yHi = rBotPct + 1.8;
                const yLo = Math.min(cTopPct - 2.2, yCenterMid + 1.8);
                return [
                    { x: xAt(0),  y: yLo + 0.8 },
                    { x: xAt(1),  y: yHi + 0.4 },
                    { x: xAt(2),  y: yLo + 0.4 },
                    { x: xAt(3),  y: yHi + 0.2 },
                    { x: xAt(4),  y: yLo       },
                    { x: 50.0,    y: yHi       }, // Month 6 dead-center in open background!
                    { x: xAt(6),  y: yLo       },
                    { x: xAt(7),  y: yHi + 0.2 },
                    { x: xAt(8),  y: yLo + 0.4 },
                    { x: xAt(9),  y: yHi + 0.4 },
                    { x: xAt(10), y: yLo + 0.8 },
                    { x: 50.0,    y: Math.max(3, pctY(rRect.top) - 3.5) },
                ];
            }
        }
    }
    return STAR_POSITIONS;
}

function buildConstellation(unlocked, containerId) {
    const cid = containerId || 'constellation-container';
    const container = document.getElementById(cid);
    if (!container) return;

    if (_constellationRoMap.has(cid)) {
        _constellationRoMap.get(cid).disconnect();
        _constellationRoMap.delete(cid);
    }

    container.innerHTML = '';
    const count = Math.min(unlocked, STAR_POSITIONS.length);
    if (count === 0) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.classList.add('constellation-svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    container.appendChild(svg);

    const lines = [];
    for (let i = 0; i < count - 1; i++) {
        const line = document.createElementNS(svgNS, 'line');
        line.classList.add('constellation-line');
        line.style.animationDelay = `${i * 0.12}s`;
        svg.appendChild(line);
        lines.push({ el: line, iA: i, iB: i + 1 });
    }
    if (count === 12) {
        const cl = document.createElementNS(svgNS, 'line');
        cl.classList.add('constellation-line');
        cl.style.animationDelay = '1.5s';
        svg.appendChild(cl);
        lines.push({ el: cl, iA: 11, iB: 0 });
    }

    const starEls = [];
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star-point';
        star.style.setProperty('--sp-size', STAR_SIZES[i]);
        star.style.setProperty('--sp-appear-delay', `${i * 0.1}s`);
        star.style.setProperty('--sp-twinkle-dur', `${2.0 + (i % 5) * 0.35}s`);
        star.style.setProperty('--sp-twinkle-delay', `${(i % 4) * 0.5}s`);
        star.textContent = '★';
        container.appendChild(star);
        starEls.push(star);
    }

    const syncPositions = () => {
        const positions = _computeSceneStarPositions(container, cid);
        for (let i = 0; i < count; i++) {
            const pos = positions[i];
            starEls[i].style.left = `${pos.x.toFixed(2)}%`;
            starEls[i].style.top  = `${pos.y.toFixed(2)}%`;
        }
        for (let k = 0; k < lines.length; k++) {
            const { el, iA, iB } = lines[k];
            el.setAttribute('x1', positions[iA].x.toFixed(2));
            el.setAttribute('y1', positions[iA].y.toFixed(2));
            el.setAttribute('x2', positions[iB].x.toFixed(2));
            el.setAttribute('y2', positions[iB].y.toFixed(2));
        }
    };

    syncPositions();
    requestAnimationFrame(syncPositions);
    setTimeout(syncPositions, 700); // re-sync after scene transition finishes

    if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => requestAnimationFrame(syncPositions));
        ro.observe(container);
        _constellationRoMap.set(cid, ro);
    }
}

// ─── Memory necklace (Month 1 Champagne-Gold Silk Ribbon + Hanging Charms) ───
const _necklaceRafMap = new Map();
const _necklaceRoMap  = new Map();
let _necklaceGradSeq  = 0;

function buildNecklace(unlocked, containerId) {
    const cid = containerId || 'necklace-container';
    const container = document.getElementById(cid);
    if (!container) return;

    if (_necklaceRafMap.has(cid)) {
        cancelAnimationFrame(_necklaceRafMap.get(cid));
        _necklaceRafMap.delete(cid);
    }
    if (_necklaceRoMap.has(cid)) {
        _necklaceRoMap.get(cid).disconnect();
        _necklaceRoMap.delete(cid);
    }

    container.innerHTML = '';
    if (unlocked === 0) return;

    const count = Math.min(unlocked, CHARM_DATA.length);

    // Month 1 Champagne-Gold Silk Ribbon SVG (replaces plain thin cord)
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.classList.add('necklace-cord-svg');
    container.appendChild(svg);

    const isCompactInit = (container.clientWidth || window.innerWidth) < 480;
    const initDrapeDip = isCompactInit ? 2.4 : 3.2;

    // Charm row anchored cleanly to the lower gold rim of the champagne silk ribbon
    const charmsRow = document.createElement('div');
    charmsRow.className = 'necklace-charms';
    CHARM_DATA.slice(0, count).forEach((charm, slot) => {
        const iconHTML = charm.kind === 'emoji' ? charm.icon : CHARM_SVG[charm.kind];
        charmsRow.appendChild(_createCharmEl(charm, iconHTML, charm.label, slot, count, initDrapeDip));
    });
    container.appendChild(charmsRow);

    let lastW = 0;
    const renderNecklaceRibbon = () => {
        const rect = svg.getBoundingClientRect();
        const vw = Math.round(rect.width);
        if (vw <= 20 || Math.abs(vw - lastW) < 2) return;
        lastW = vw;

        if (_necklaceRafMap.has(cid)) {
            cancelAnimationFrame(_necklaceRafMap.get(cid));
            _necklaceRafMap.delete(cid);
        }

        const isEntrance = container.classList.contains('necklace-container--entrance');
        const isCompact = vw < 420 || isEntrance;
        const vh = isCompact ? 30 : 36;
        const W = isCompact ? 11.8 : 15.0;
        svg.style.height = `${vh}px`;
        svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
        svg.innerHTML = '';

        const defs = document.createElementNS(svgNS, 'defs');
        svg.appendChild(defs);

        const pal1 = CARD_RIBBON_PALETTES[1]; // Month 1 Champagne-Gold style
        const gid = `nk-silk-${++_necklaceGradSeq}`;
        _createSilkPieceGradients(defs, svgNS, gid, 4, vh * 0.5, vw - 4, vh * 0.5, pal1, pal1);

        const ribbonPiece = _makeContinuousSilkPiece(svgNS, `url(#${gid}-body)`, `url(#${gid}-trim)`, W, {
            notchStart: true,
            notchEnd: true,
            isWhiteEnd: false,
            stepsPerSeg: 14,
        });
        svg.appendChild(ribbonPiece.g);

        const x0 = 3;
        const x1 = vw - 3;
        const span = x1 - x0;
        const yEnds = isCompact ? 11.5 : 14.0;
        const drapeDip = isCompact ? 2.4 : 3.2;
        const waveAmp = isCompact ? 0.85 : 1.25;

        // Lock charmsRow inline margin-top to exact pixel position of the ribbon's bottom gold border
        // so NO media query (including max-height: 500px / 200% Windows scaling) can ever detach the clasps!
        const claspHalfH = isCompact ? 4.0 : 4.5;
        const bottomRimAtEnd = yEnds + W * 0.5;
        const emptyBelowSvg = vh - bottomRimAtEnd;
        charmsRow.style.marginTop = `${-(emptyBelowSvg + claspHalfH).toFixed(2)}px`;

        // Sync every charm clasp bead along the exact catenary curve of the ribbon
        const charmEls = charmsRow.querySelectorAll('.necklace-charm');
        charmEls.forEach((chEl, idx) => {
            const u = (idx + 0.5) / count;
            const curveY = 1.2 + (drapeDip - 1.2) * Math.sin(u * Math.PI);
            chEl.style.marginTop = `${curveY.toFixed(2)}px`;
        });

        const startTs = performance.now();
        function tickNeck(nowTs) {
            if (!document.body.contains(svg)) {
                _necklaceRafMap.delete(cid);
                return;
            }
            const t = (nowTs - startTs) * 0.001;
            const flutterL = Math.sin(t * 2.0) * (isCompact ? 1.4 : 2.1);
            const flutterR = Math.sin(t * 2.0 - 2.2) * (isCompact ? 1.4 : 2.1);

            const pts = [
                { x: x0,               y: yEnds + 1.2 + flutterL },
                { x: x0 + span * 0.15, y: yEnds + drapeDip * 0.46 + Math.sin(t * 1.9 - 0.5) * waveAmp },
                { x: x0 + span * 0.36, y: yEnds + drapeDip * 0.88 + Math.sin(t * 1.9 - 1.2) * waveAmp },
                { x: x0 + span * 0.50, y: yEnds + drapeDip + Math.sin(t * 1.9 - 1.7) * (waveAmp * 0.85) },
                { x: x0 + span * 0.64, y: yEnds + drapeDip * 0.88 + Math.sin(t * 1.9 - 2.2) * waveAmp },
                { x: x0 + span * 0.85, y: yEnds + drapeDip * 0.46 + Math.sin(t * 1.9 - 2.9) * waveAmp },
                { x: x1,               y: yEnds + 1.2 + flutterR },
            ];
            ribbonPiece.update(pts);
            _necklaceRafMap.set(cid, requestAnimationFrame(tickNeck));
        }
        _necklaceRafMap.set(cid, requestAnimationFrame(tickNeck));
    };

    renderNecklaceRibbon();
    if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => requestAnimationFrame(renderNecklaceRibbon));
        ro.observe(svg);
        _necklaceRoMap.set(cid, ro);
    }
}

function _createCharmEl(charm, iconHTML, label, slot, count = 6, drapeDip = 3.2) {
    const el = document.createElement('div');
    el.className = 'necklace-charm';
    const u = (slot + 0.5) / Math.max(1, count);
    el.style.marginTop = `${(Math.sin(u * Math.PI) * drapeDip).toFixed(2)}px`;
    el.style.setProperty('--ch-thread-h', charm.threadH);
    el.style.setProperty('--ch-swing-angle', charm.swingAngle);
    el.style.setProperty('--ch-swing-dur', charm.swingDur);
    el.style.setProperty('--ch-swing-delay', charm.swingDelay);
    el.style.setProperty('--ch-appear-delay', `${slot * 0.09}s`);
    el.style.setProperty('--ch-glint-delay', `${(slot * 0.45).toFixed(2)}s`);

    el.innerHTML = `
        <div class="charm-clasp" aria-hidden="true"></div>
        <div class="charm-thread"></div>
        <div class="charm-icon">${iconHTML}</div>
        <div class="charm-label">${label}</div>
    `;
    return el;
}

// ═════════════════════════════════════════════════════════════════════
// CARD RIBBON — Continuous Unbroken Corner-Wrapping Silk Ribbon (SVG)
// Constant-width normal-extruded centripetal splines, 3D edge fold rolls,
// double champagne-gold selvedge pinstripes, swallowtail V-cut ends,
// pure snow-white & gold for Month 6, and fluid silk motion.
// ═════════════════════════════════════════════════════════════════════

const CARD_RIBBON_PALETTES = {
    1: { base: [216, 182, 118], trim: '#fff4c8', trimDark: '#b38a3c', isWhite: false }, // Month 1: Champagne Gold
    2: { base: [204, 34, 42],   trim: '#f7d574', trimDark: '#9e7822', isWhite: false }, // Month 2: Velvet Crimson
    3: { base: [42, 138, 198],  trim: '#ebf7ff', trimDark: '#7aaec9', isWhite: false }, // Month 3: Sapphire Ice
    4: { base: [226, 104, 24],  trim: '#ffe082', trimDark: '#a86c18', isWhite: false }, // Month 4: Autumn Amber
    5: { base: [224, 156, 38],  trim: '#fff0b3', trimDark: '#9c6e18', isWhite: false }, // Month 5: Marigold Gold
    6: { base: [250, 252, 255], trim: '#e2ba5a', trimDark: '#a67f28', isWhite: true  }, // Month 6: Pure Snow White + Gold
};
const DEFAULT_RIBBON_PAL = CARD_RIBBON_PALETTES[1];

let _ribbonRafId = null;

function _getRibbonPal(month) {
    return CARD_RIBBON_PALETTES[month] || DEFAULT_RIBBON_PAL;
}

function _rgbStr(rgb) {
    return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

function _shadeRgb(rgb, factor, lift = 0) {
    return [
        Math.max(0, Math.min(255, Math.round(rgb[0] * factor + lift))),
        Math.max(0, Math.min(255, Math.round(rgb[1] * factor + lift))),
        Math.max(0, Math.min(255, Math.round(rgb[2] * factor + lift))),
    ];
}

function _lerpRgb(a, b, t) {
    return [
        Math.round(a[0] + (b[0] - a[0]) * t),
        Math.round(a[1] + (b[1] - a[1]) * t),
        Math.round(a[2] + (b[2] - a[2]) * t),
    ];
}

// Evaluate centripetal Catmull-Rom spline through control points for cusp-free silk curves
function _sampleSpline(ctrlPts, stepsPerSeg = 14) {
    const n = ctrlPts.length;
    if (n < 2) return ctrlPts.slice();

    const pFirst = {
        x: ctrlPts[0].x * 2 - ctrlPts[1].x,
        y: ctrlPts[0].y * 2 - ctrlPts[1].y,
    };
    const pLast = {
        x: ctrlPts[n - 1].x * 2 - ctrlPts[n - 2].x,
        y: ctrlPts[n - 1].y * 2 - ctrlPts[n - 2].y,
    };
    const pts = [pFirst, ...ctrlPts, pLast];
    const out = [];

    const knotDist = (a, b) => {
        const d = Math.hypot(b.x - a.x, b.y - a.y);
        return Math.pow(Math.max(d, 1e-3), 0.5);
    };

    for (let i = 1; i < pts.length - 2; i++) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[i + 2];

        const t0 = 0;
        const t1 = t0 + knotDist(p0, p1);
        const t2 = t1 + knotDist(p1, p2);
        const t3 = t2 + knotDist(p2, p3);

        const segSteps = i === pts.length - 3 ? stepsPerSeg : stepsPerSeg;
        const maxS = i === pts.length - 3 ? segSteps : segSteps - 1;

        for (let s = 0; s <= maxS; s++) {
            const t = t1 + ((t2 - t1) * s) / segSteps;
            const a1x = ((t1 - t) / (t1 - t0)) * p0.x + ((t - t0) / (t1 - t0)) * p1.x;
            const a1y = ((t1 - t) / (t1 - t0)) * p0.y + ((t - t0) / (t1 - t0)) * p1.y;
            const a2x = ((t2 - t) / (t2 - t1)) * p1.x + ((t - t1) / (t2 - t1)) * p2.x;
            const a2y = ((t2 - t) / (t2 - t1)) * p1.y + ((t - t1) / (t2 - t1)) * p2.y;
            const a3x = ((t3 - t) / (t3 - t2)) * p2.x + ((t - t2) / (t3 - t2)) * p3.x;
            const a3y = ((t3 - t) / (t3 - t2)) * p2.y + ((t - t2) / (t3 - t2)) * p3.y;

            const b1x = ((t2 - t) / (t2 - t0)) * a1x + ((t - t0) / (t2 - t0)) * a2x;
            const b1y = ((t2 - t) / (t2 - t0)) * a1y + ((t - t0) / (t2 - t0)) * a2y;
            const b2x = ((t3 - t) / (t3 - t1)) * a2x + ((t - t1) / (t3 - t1)) * a3x;
            const b2y = ((t3 - t) / (t3 - t1)) * a2y + ((t - t1) / (t3 - t1)) * a3y;

            out.push({
                x: ((t2 - t) / (t2 - t1)) * b1x + ((t - t1) / (t2 - t1)) * b2x,
                y: ((t2 - t) / (t2 - t1)) * b1y + ((t - t1) / (t2 - t1)) * b2y,
            });
        }
    }
    return out;
}

// Trim ONLY the start of an upward-entering polyline (y decreasing across yLimit) flush to y = yLimit
function _trimStartAboveY(poly, yLimit) {
    const maxScan = Math.min(poly.length - 1, 28);
    for (let i = 0; i < maxScan; i++) {
        const a = poly[i];
        const b = poly[i + 1];
        if (a.y > yLimit && b.y <= yLimit) {
            const frac = (a.y - yLimit) / Math.max(1e-5, a.y - b.y);
            const cross = {
                x: a.x + (b.x - a.x) * frac,
                y: yLimit,
            };
            return [cross, ...poly.slice(i + 1)];
        }
    }
    return poly;
}

// Trim ONLY the end of an upward-exiting polyline (y decreasing across yLimit) flush to y = yLimit
function _trimEndBelowY(poly, yLimit) {
    const minIdx = Math.max(0, poly.length - 29);
    for (let i = poly.length - 2; i >= minIdx; i--) {
        const a = poly[i];
        const b = poly[i + 1];
        if (a.y >= yLimit && b.y < yLimit) {
            const frac = (a.y - yLimit) / Math.max(1e-5, a.y - b.y);
            const cross = {
                x: a.x + (b.x - a.x) * frac,
                y: yLimit,
            };
            return [...poly.slice(0, i + 1), cross];
        }
    }
    return poly;
}

function _polyPath(pts) {
    if (!pts.length) return '';
    let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
    for (let i = 1; i < pts.length; i++) {
        d += ` L ${pts[i].x.toFixed(2)} ${pts[i].y.toFixed(2)}`;
    }
    return d;
}

// Create userSpaceOnUse satin silk gradient + gold trim gradient
function _createSilkPieceGradients(defs, svgNS, idPrefix, x1, y1, x2, y2, palA, palB, whiteSplitOffset = null) {
    const grad = document.createElementNS(svgNS, 'linearGradient');
    grad.setAttribute('id', `${idPrefix}-body`);
    grad.setAttribute('gradientUnits', 'userSpaceOnUse');
    grad.setAttribute('x1', x1.toFixed(1));
    grad.setAttribute('y1', y1.toFixed(1));
    grad.setAttribute('x2', x2.toFixed(1));
    grad.setAttribute('y2', y2.toFixed(1));

    let stops;
    if (palA.isWhite && palB.isWhite) {
        stops = [
            ['0%',   '#dce5f2'],
            ['20%',  '#f7faff'],
            ['50%',  '#ffffff'],
            ['80%',  '#f7faff'],
            ['100%', '#d8e2f0'],
        ];
    } else if (!palA.isWhite && palB.isWhite && whiteSplitOffset !== null) {
        // Smooth transition from Month 5 Gold into pure Snow White before entering Month 6's corner!
        stops = [
            ['0%',   _rgbStr(_shadeRgb(palA.base, 0.80))],
            ['22%',  _rgbStr(_shadeRgb(palA.base, 1.05, 22))],
            ['38%',  _rgbStr(_shadeRgb(palA.base, 0.96, 12))],
            [`${Math.round(whiteSplitOffset * 100)}%`, '#f4f7fc'],
            ['78%',  '#ffffff'],
            ['94%',  '#f8fbff'],
            ['100%', '#dce5f2'],
        ];
    } else {
        const mid = _lerpRgb(palA.base, palB.base, 0.5);
        stops = [
            ['0%',   _rgbStr(_shadeRgb(palA.base, 0.78))],
            ['22%',  _rgbStr(_shadeRgb(palA.base, 1.04, 24))],
            ['50%',  _rgbStr(_shadeRgb(mid, 1.08, 34))],
            ['78%',  _rgbStr(_shadeRgb(palB.base, 1.04, 24))],
            ['100%', _rgbStr(_shadeRgb(palB.base, 0.78))],
        ];
    }

    stops.forEach(([off, col]) => {
        const st = document.createElementNS(svgNS, 'stop');
        st.setAttribute('offset', off);
        st.setAttribute('stop-color', col);
        grad.appendChild(st);
    });
    defs.appendChild(grad);

    const trimGrad = document.createElementNS(svgNS, 'linearGradient');
    trimGrad.setAttribute('id', `${idPrefix}-trim`);
    trimGrad.setAttribute('gradientUnits', 'userSpaceOnUse');
    trimGrad.setAttribute('x1', x1.toFixed(1));
    trimGrad.setAttribute('y1', y1.toFixed(1));
    trimGrad.setAttribute('x2', x2.toFixed(1));
    trimGrad.setAttribute('y2', y2.toFixed(1));
    [
        ['0%',   palA.trim],
        ['50%',  '#fff8d8'],
        ['100%', palB.trim],
    ].forEach(([off, col]) => {
        const st = document.createElementNS(svgNS, 'stop');
        st.setAttribute('offset', off);
        st.setAttribute('stop-color', col);
        trimGrad.appendChild(st);
    });
    defs.appendChild(trimGrad);
}

// Create a darker 3D cloth roll cap on backSvg right where the ribbon wraps behind a card's top or bottom edge
function _appendEdgeFoldRoll(backGroup, svgNS, cx, edgeY, W, pal, isTopEdge) {
    const spanHalf = W * Math.SQRT1_2 * 0.52;
    const rollH = 3.2;
    const path = document.createElementNS(svgNS, 'path');
    const fillCol = pal.isWhite ? '#b8c6db' : _rgbStr(_shadeRgb(pal.base, 0.48));
    path.setAttribute('fill', fillCol);
    path.setAttribute('stroke', pal.trimDark);
    path.setAttribute('stroke-width', '0.9');

    const xL = cx - spanHalf;
    const xR = cx + spanHalf;
    if (isTopEdge) {
        // Peeks 2.2px above card top edge, tucking behind card
        const yApex = edgeY - 2.3;
        const yIn   = edgeY + 3.5;
        path.setAttribute('d', [
            `M ${xL.toFixed(2)} ${yIn.toFixed(2)}`,
            `L ${xL.toFixed(2)} ${(edgeY - 0.5).toFixed(2)}`,
            `Q ${cx.toFixed(2)} ${yApex.toFixed(2)}, ${xR.toFixed(2)} ${(edgeY - 0.5).toFixed(2)}`,
            `L ${(xR + 2).toFixed(2)} ${yIn.toFixed(2)} Z`
        ].join(' '));
    } else {
        // Peeks 2.2px below card bottom edge, wrapping onto card front
        const yApex = edgeY + 2.3;
        const yIn   = edgeY - 3.5;
        path.setAttribute('d', [
            `M ${(xL - 2).toFixed(2)} ${yIn.toFixed(2)}`,
            `L ${xL.toFixed(2)} ${(edgeY + 0.5).toFixed(2)}`,
            `Q ${cx.toFixed(2)} ${yApex.toFixed(2)}, ${xR.toFixed(2)} ${(edgeY + 0.5).toFixed(2)}`,
            `L ${xR.toFixed(2)} ${yIn.toFixed(2)} Z`
        ].join(' '));
    }
    backGroup.appendChild(path);
}

// Create constant-width darker 3D underside S-fold ribbon connecting (xFoldL, yA) to (xFoldR, yB)
// Uses true normal extrusion so diagonal side-ear folds NEVER pinch into thin wires!
function _makeDarkSFold(defs, svgNS, idPrefix, palA, palB, W) {
    const mid = _lerpRgb(palA.base, palB.base, 0.5);
    const isWhite = palA.isWhite && palB.isWhite;

    const foldGrad = document.createElementNS(svgNS, 'linearGradient');
    foldGrad.setAttribute('id', `${idPrefix}-sfold`);
    foldGrad.setAttribute('x1', '0%');
    foldGrad.setAttribute('y1', '0%');
    foldGrad.setAttribute('x2', '100%');
    foldGrad.setAttribute('y2', '100%');
    const stops = isWhite
        ? [
            ['0%',   '#9eb0c9'],
            ['50%',  '#c2d2e8'],
            ['100%', '#98aac4'],
        ]
        : [
            ['0%',   _rgbStr(_shadeRgb(palA.base, 0.44))],
            ['50%',  _rgbStr(_shadeRgb(mid, 0.64, 8))],
            ['100%', _rgbStr(_shadeRgb(palB.base, 0.44))],
        ];
    stops.forEach(([off, col]) => {
        const st = document.createElementNS(svgNS, 'stop');
        st.setAttribute('offset', off);
        st.setAttribute('stop-color', col);
        foldGrad.appendChild(st);
    });
    defs.appendChild(foldGrad);

    const silkFold = _makeContinuousSilkPiece(svgNS, `url(#${idPrefix}-sfold)`, palA.trimDark, W - 0.5, {
        isWhiteEnd: isWhite,
        stepsPerSeg: 14,
    });

    return {
        g: silkFold.g,
        update(xFoldL, yA, xFoldR, yB, rLip) {
            const x0 = xFoldL - rLip * 0.25;
            const x1 = xFoldR + rLip * 0.25;
            const dx = x1 - x0;
            const dy = yB - yA;
            silkFold.update([
                { x: x0,             y: yA },
                { x: x0 + dx * 0.22, y: yA + dy * 0.08 },
                { x: x0 + dx * 0.50, y: yA + dy * 0.50 },
                { x: x1 - dx * 0.22, y: yB - dy * 0.08 },
                { x: x1,             y: yB },
            ]);
        }
    };
}

// Build a continuous normal-extruded silk SVG ribbon piece with double gold pinstripes, swallowtail ends, or rounded 3D fold noses
function _makeContinuousSilkPiece(svgNS, bodyUrl, trimUrl, W, opts = {}) {
    const {
        notchStart = false,
        notchEnd = false,
        roundStart = false,
        roundEnd = false,
        startFlushY = null,
        endFlushY = null,
        isWhiteEnd = false,
        stepsPerSeg = 14,
    } = opts;

    const halfW = W * 0.5;
    const oOff = W < 12 ? 1.25 : 1.55;
    const iOff = W < 12 ? 2.65 : 3.35;
    const notchDepthFactor = 1.48;
    const rLip = W * 0.25;

    const g = document.createElementNS(svgNS, 'g');

    const body = document.createElementNS(svgNS, 'path');
    body.setAttribute('fill', bodyUrl);
    g.appendChild(body);

    const centerSheen = document.createElementNS(svgNS, 'path');
    centerSheen.setAttribute('fill', 'none');
    centerSheen.setAttribute('stroke', isWhiteEnd ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0.28)');
    centerSheen.setAttribute('stroke-width', (W * 0.30).toFixed(2));
    centerSheen.setAttribute('stroke-linecap', 'butt');
    centerSheen.setAttribute('stroke-linejoin', 'round');
    g.appendChild(centerSheen);

    const edgeShade = document.createElementNS(svgNS, 'path');
    edgeShade.setAttribute('fill', 'none');
    edgeShade.setAttribute('stroke', isWhiteEnd ? 'rgba(130, 152, 184, 0.38)' : 'rgba(24, 8, 4, 0.20)');
    edgeShade.setAttribute('stroke-width', '0.9');
    edgeShade.setAttribute('stroke-linecap', 'butt');
    edgeShade.setAttribute('stroke-linejoin', 'round');
    g.appendChild(edgeShade);

    const outerTrim = document.createElementNS(svgNS, 'path');
    outerTrim.setAttribute('fill', 'none');
    outerTrim.setAttribute('stroke', trimUrl);
    outerTrim.setAttribute('stroke-width', W < 12 ? '1.15' : '1.38');
    outerTrim.setAttribute('stroke-linecap', 'round');
    outerTrim.setAttribute('stroke-linejoin', 'round');
    g.appendChild(outerTrim);

    const innerTrim = document.createElementNS(svgNS, 'path');
    innerTrim.setAttribute('fill', 'none');
    innerTrim.setAttribute('stroke', trimUrl);
    innerTrim.setAttribute('stroke-width', W < 12 ? '0.58' : '0.68');
    innerTrim.setAttribute('stroke-opacity', '0.88');
    innerTrim.setAttribute('stroke-linecap', 'round');
    innerTrim.setAttribute('stroke-linejoin', 'round');
    g.appendChild(innerTrim);

    return {
        g,
        rLip,
        update(ctrlPts) {
            const center = _sampleSpline(ctrlPts, stepsPerSeg);
            const m = center.length;
            if (m < 3) return;

            const tangents = new Array(m);
            const normals = new Array(m);

            for (let i = 0; i < m; i++) {
                const prev = center[Math.max(0, i - 1)];
                const next = center[Math.min(m - 1, i + 1)];
                let dx = next.x - prev.x;
                let dy = next.y - prev.y;
                const len = Math.hypot(dx, dy) || 1;
                dx /= len;
                dy /= len;
                tangents[i] = { x: dx, y: dy };
                normals[i] = { x: -dy, y: dx };
            }

            const buildOffsetLine = (offset) => {
                const line = new Array(m);
                for (let i = 0; i < m; i++) {
                    line[i] = {
                        x: center[i].x + normals[i].x * offset,
                        y: center[i].y + normals[i].y * offset,
                    };
                }
                return line;
            };

            let leftEdge  = buildOffsetLine(halfW);
            let rightEdge = buildOffsetLine(-halfW);
            let outL      = buildOffsetLine(halfW - oOff);
            let outR      = buildOffsetLine(-(halfW - oOff));
            let inL       = buildOffsetLine(halfW - iOff);
            let inR       = buildOffsetLine(-(halfW - iOff));
            let midLine   = center.slice();

            if (notchStart) {
                const p0 = center[0];
                const t0 = tangents[0];
                const n0 = normals[0];
                outL[0] = { x: p0.x + n0.x * (halfW - oOff) + t0.x * (oOff * notchDepthFactor), y: p0.y + n0.y * (halfW - oOff) + t0.y * (oOff * notchDepthFactor) };
                outR[0] = { x: p0.x - n0.x * (halfW - oOff) + t0.x * (oOff * notchDepthFactor), y: p0.y - n0.y * (halfW - oOff) + t0.y * (oOff * notchDepthFactor) };
                inL[0]  = { x: p0.x + n0.x * (halfW - iOff) + t0.x * (iOff * notchDepthFactor), y: p0.y + n0.y * (halfW - iOff) + t0.y * (iOff * notchDepthFactor) };
                inR[0]  = { x: p0.x - n0.x * (halfW - iOff) + t0.x * (iOff * notchDepthFactor), y: p0.y - n0.y * (halfW - iOff) + t0.y * (iOff * notchDepthFactor) };
                midLine[0] = { x: p0.x + t0.x * (halfW * notchDepthFactor + 1.5), y: p0.y + t0.y * (halfW * notchDepthFactor + 1.5) };
            }
            if (notchEnd) {
                const pn = center[m - 1];
                const tn = tangents[m - 1];
                const nn = normals[m - 1];
                outL[m - 1] = { x: pn.x + nn.x * (halfW - oOff) - tn.x * (oOff * notchDepthFactor), y: pn.y + nn.y * (halfW - oOff) - tn.y * (oOff * notchDepthFactor) };
                outR[m - 1] = { x: pn.x - nn.x * (halfW - oOff) - tn.x * (oOff * notchDepthFactor), y: pn.y - nn.y * (halfW - oOff) - tn.y * (oOff * notchDepthFactor) };
                inL[m - 1]  = { x: pn.x + nn.x * (halfW - iOff) - tn.x * (iOff * notchDepthFactor), y: pn.y + nn.y * (halfW - iOff) - tn.y * (iOff * notchDepthFactor) };
                inR[m - 1]  = { x: pn.x - nn.x * (halfW - iOff) - tn.x * (iOff * notchDepthFactor), y: pn.y - nn.y * (halfW - iOff) - tn.y * (iOff * notchDepthFactor) };
                midLine[m - 1] = { x: pn.x - tn.x * (halfW * notchDepthFactor + 1.5), y: pn.y - tn.y * (halfW * notchDepthFactor + 1.5) };
            }

            if (startFlushY !== null) {
                leftEdge  = _trimStartAboveY(leftEdge, startFlushY);
                rightEdge = _trimStartAboveY(rightEdge, startFlushY);
                outL      = _trimStartAboveY(outL, startFlushY);
                outR      = _trimStartAboveY(outR, startFlushY);
                inL       = _trimStartAboveY(inL, startFlushY);
                inR       = _trimStartAboveY(inR, startFlushY);
                midLine   = _trimStartAboveY(midLine, startFlushY);
            }
            if (endFlushY !== null) {
                leftEdge  = _trimEndBelowY(leftEdge, endFlushY);
                rightEdge = _trimEndBelowY(rightEdge, endFlushY);
                outL      = _trimEndBelowY(outL, endFlushY);
                outR      = _trimEndBelowY(outR, endFlushY);
                inL       = _trimEndBelowY(inL, endFlushY);
                inR       = _trimEndBelowY(inR, endFlushY);
                midLine   = _trimEndBelowY(midLine, endFlushY);
            }

            let dBody = '';
            let dExtraTrim = '';

            if (notchStart) {
                const p0 = center[0];
                const t0 = tangents[0];
                const nApex = {
                    x: p0.x + t0.x * (halfW * notchDepthFactor),
                    y: p0.y + t0.y * (halfW * notchDepthFactor),
                };
                const trimApex = {
                    x: p0.x + t0.x * ((halfW - oOff) * notchDepthFactor + oOff * 0.35),
                    y: p0.y + t0.y * ((halfW - oOff) * notchDepthFactor + oOff * 0.35),
                };
                dBody += `M ${nApex.x.toFixed(2)} ${nApex.y.toFixed(2)} L ${leftEdge[0].x.toFixed(2)} ${leftEdge[0].y.toFixed(2)}`;
                dExtraTrim += ` M ${outL[0].x.toFixed(2)} ${outL[0].y.toFixed(2)} L ${trimApex.x.toFixed(2)} ${trimApex.y.toFixed(2)} L ${outR[0].x.toFixed(2)} ${outR[0].y.toFixed(2)}`;
            } else {
                dBody += `M ${leftEdge[0].x.toFixed(2)} ${leftEdge[0].y.toFixed(2)}`;
            }

            for (let i = 1; i < leftEdge.length; i++) {
                dBody += ` L ${leftEdge[i].x.toFixed(2)} ${leftEdge[i].y.toFixed(2)}`;
            }

            if (notchEnd) {
                const pn = center[m - 1];
                const tn = tangents[m - 1];
                const nApex = {
                    x: pn.x - tn.x * (halfW * notchDepthFactor),
                    y: pn.y - tn.y * (halfW * notchDepthFactor),
                };
                const trimApex = {
                    x: pn.x - tn.x * ((halfW - oOff) * notchDepthFactor + oOff * 0.35),
                    y: pn.y - tn.y * ((halfW - oOff) * notchDepthFactor + oOff * 0.35),
                };
                dBody += ` L ${nApex.x.toFixed(2)} ${nApex.y.toFixed(2)} L ${rightEdge[rightEdge.length - 1].x.toFixed(2)} ${rightEdge[rightEdge.length - 1].y.toFixed(2)}`;
                dExtraTrim += ` M ${outL[outL.length - 1].x.toFixed(2)} ${outL[outL.length - 1].y.toFixed(2)} L ${trimApex.x.toFixed(2)} ${trimApex.y.toFixed(2)} L ${outR[outR.length - 1].x.toFixed(2)} ${outR[outR.length - 1].y.toFixed(2)}`;
            } else if (roundEnd) {
                // Smooth 3D cylindrical fold nose wrapping into the darker underside S-fold
                const pn = center[m - 1];
                const tn = tangents[m - 1];
                const lLast = leftEdge[leftEdge.length - 1];
                const rLast = rightEdge[rightEdge.length - 1];
                const tip  = { x: pn.x + tn.x * rLip, y: pn.y + tn.y * rLip };
                const cL   = { x: lLast.x + tn.x * rLip, y: lLast.y + tn.y * rLip };
                const cR   = { x: rLast.x + tn.x * rLip, y: rLast.y + tn.y * rLip };
                dBody += ` Q ${cL.x.toFixed(2)} ${cL.y.toFixed(2)}, ${tip.x.toFixed(2)} ${tip.y.toFixed(2)} Q ${cR.x.toFixed(2)} ${cR.y.toFixed(2)}, ${rLast.x.toFixed(2)} ${rLast.y.toFixed(2)}`;

                const olLast = outL[outL.length - 1];
                const orLast = outR[outR.length - 1];
                const oLip = Math.max(1.2, rLip - oOff * 0.6);
                const oTip = { x: pn.x + tn.x * oLip, y: pn.y + tn.y * oLip };
                const ocL  = { x: olLast.x + tn.x * oLip, y: olLast.y + tn.y * oLip };
                const ocR  = { x: orLast.x + tn.x * oLip, y: orLast.y + tn.y * oLip };
                dExtraTrim += ` M ${olLast.x.toFixed(2)} ${olLast.y.toFixed(2)} Q ${ocL.x.toFixed(2)} ${ocL.y.toFixed(2)}, ${oTip.x.toFixed(2)} ${oTip.y.toFixed(2)} Q ${ocR.x.toFixed(2)} ${ocR.y.toFixed(2)}, ${orLast.x.toFixed(2)} ${orLast.y.toFixed(2)}`;
            } else {
                dBody += ` L ${rightEdge[rightEdge.length - 1].x.toFixed(2)} ${rightEdge[rightEdge.length - 1].y.toFixed(2)}`;
            }

            for (let i = rightEdge.length - 2; i >= 0; i--) {
                dBody += ` L ${rightEdge[i].x.toFixed(2)} ${rightEdge[i].y.toFixed(2)}`;
            }

            if (roundStart) {
                // Smooth 3D cylindrical fold nose emerging from the darker underside S-fold
                const p0 = center[0];
                const t0 = tangents[0];
                const l0 = leftEdge[0];
                const r0 = rightEdge[0];
                const tip = { x: p0.x - t0.x * rLip, y: p0.y - t0.y * rLip };
                const cR  = { x: r0.x - t0.x * rLip, y: r0.y - t0.y * rLip };
                const cL  = { x: l0.x - t0.x * rLip, y: l0.y - t0.y * rLip };
                dBody += ` Q ${cR.x.toFixed(2)} ${cR.y.toFixed(2)}, ${tip.x.toFixed(2)} ${tip.y.toFixed(2)} Q ${cL.x.toFixed(2)} ${cL.y.toFixed(2)}, ${l0.x.toFixed(2)} ${l0.y.toFixed(2)} Z`;

                const ol0 = outL[0];
                const or0 = outR[0];
                const oLip = Math.max(1.2, rLip - oOff * 0.6);
                const oTip = { x: p0.x - t0.x * oLip, y: p0.y - t0.y * oLip };
                const ocR  = { x: or0.x - t0.x * oLip, y: or0.y - t0.y * oLip };
                const ocL  = { x: ol0.x - t0.x * oLip, y: ol0.y - t0.y * oLip };
                dExtraTrim += ` M ${or0.x.toFixed(2)} ${or0.y.toFixed(2)} Q ${ocR.x.toFixed(2)} ${ocR.y.toFixed(2)}, ${oTip.x.toFixed(2)} ${oTip.y.toFixed(2)} Q ${ocL.x.toFixed(2)} ${ocL.y.toFixed(2)}, ${ol0.x.toFixed(2)} ${ol0.y.toFixed(2)}`;
            } else {
                dBody += ' Z';
            }

            body.setAttribute('d', dBody);
            centerSheen.setAttribute('d', _polyPath(midLine));
            edgeShade.setAttribute('d', `${_polyPath(leftEdge)} ${_polyPath(rightEdge)}`);
            outerTrim.setAttribute('d', `${_polyPath(outL)} ${_polyPath(outR)}${dExtraTrim}`);
            innerTrim.setAttribute('d', `${_polyPath(inL)} ${_polyPath(inR)}`);
        }
    };
}

// Pure analytical Cubic-Bezier silk wave (crimp-free at ANY gap width, matching classic flowing banner waves!)
function _makeSmoothBezierSilkWave(svgNS, bodyUrl, trimUrl, H, opts = {}) {
    const { notchSide = null, isWhite = false } = opts;
    const halfH = H * 0.5;
    const oOff  = H < 12 ? 1.25 : 1.55;
    const iOff  = H < 12 ? 2.65 : 3.35;

    const g = document.createElementNS(svgNS, 'g');

    const body = document.createElementNS(svgNS, 'path');
    body.setAttribute('fill', bodyUrl);
    g.appendChild(body);

    const centerSheen = document.createElementNS(svgNS, 'path');
    centerSheen.setAttribute('fill', 'none');
    centerSheen.setAttribute('stroke', isWhite ? 'rgba(255, 255, 255, 0.78)' : 'rgba(255, 255, 255, 0.28)');
    centerSheen.setAttribute('stroke-width', (H * 0.30).toFixed(2));
    centerSheen.setAttribute('stroke-linecap', 'butt');
    g.appendChild(centerSheen);

    const edgeShade = document.createElementNS(svgNS, 'path');
    edgeShade.setAttribute('fill', 'none');
    edgeShade.setAttribute('stroke', isWhite ? 'rgba(130, 152, 184, 0.38)' : 'rgba(24, 8, 4, 0.20)');
    edgeShade.setAttribute('stroke-width', '0.9');
    g.appendChild(edgeShade);

    const outerTrim = document.createElementNS(svgNS, 'path');
    outerTrim.setAttribute('fill', 'none');
    outerTrim.setAttribute('stroke', trimUrl);
    outerTrim.setAttribute('stroke-width', H < 12 ? '1.15' : '1.38');
    outerTrim.setAttribute('stroke-linecap', 'round');
    outerTrim.setAttribute('stroke-linejoin', 'round');
    g.appendChild(outerTrim);

    const innerTrim = document.createElementNS(svgNS, 'path');
    innerTrim.setAttribute('fill', 'none');
    innerTrim.setAttribute('stroke', trimUrl);
    innerTrim.setAttribute('stroke-width', H < 12 ? '0.58' : '0.68');
    innerTrim.setAttribute('stroke-opacity', '0.88');
    innerTrim.setAttribute('stroke-linecap', 'round');
    g.appendChild(innerTrim);

    return {
        g,
        update(x0, y0, cx1, cy1, cx2, cy2, x1, y1) {
            const top0 = y0 - halfH, topC1 = cy1 - halfH, topC2 = cy2 - halfH, top1 = y1 - halfH;
            const bot0 = y0 + halfH, botC1 = cy1 + halfH, botC2 = cy2 + halfH, bot1 = y1 + halfH;
            const oH = halfH - oOff;
            const iH = halfH - iOff;

            let dBody = '';
            let dNotchTrim = '';

            if (notchSide === 'left') {
                const nX = x0 + H * 0.68;
                const nY = y0 + (cy1 - y0) * 0.16;
                const qX = x0 + H * 0.26;
                dBody = [
                    `M ${nX.toFixed(2)} ${nY.toFixed(2)}`,
                    `Q ${qX.toFixed(2)} ${(y0 - halfH * 0.58).toFixed(2)}, ${x0.toFixed(2)} ${top0.toFixed(2)}`,
                    `C ${cx1.toFixed(2)} ${topC1.toFixed(2)}, ${cx2.toFixed(2)} ${topC2.toFixed(2)}, ${x1.toFixed(2)} ${top1.toFixed(2)}`,
                    `L ${x1.toFixed(2)} ${bot1.toFixed(2)}`,
                    `C ${cx2.toFixed(2)} ${botC2.toFixed(2)}, ${cx1.toFixed(2)} ${botC1.toFixed(2)}, ${x0.toFixed(2)} ${bot0.toFixed(2)}`,
                    `Q ${qX.toFixed(2)} ${(y0 + halfH * 0.58).toFixed(2)}, ${nX.toFixed(2)} ${nY.toFixed(2)} Z`
                ].join(' ');
                const tnX = nX - oOff * 0.9;
                dNotchTrim = ` M ${(x0 + oOff * 1.1).toFixed(2)} ${(y0 - oH).toFixed(2)} Q ${(qX + oOff * 0.4).toFixed(2)} ${(y0 - oH * 0.56).toFixed(2)}, ${tnX.toFixed(2)} ${nY.toFixed(2)} Q ${(qX + oOff * 0.4).toFixed(2)} ${(y0 + oH * 0.56).toFixed(2)}, ${(x0 + oOff * 1.1).toFixed(2)} ${(y0 + oH).toFixed(2)}`;
            } else if (notchSide === 'right') {
                const nX = x1 - H * 0.68;
                const nY = y1 + (cy2 - y1) * 0.16;
                const qX = x1 - H * 0.26;
                dBody = [
                    `M ${x0.toFixed(2)} ${top0.toFixed(2)}`,
                    `C ${cx1.toFixed(2)} ${topC1.toFixed(2)}, ${cx2.toFixed(2)} ${topC2.toFixed(2)}, ${x1.toFixed(2)} ${top1.toFixed(2)}`,
                    `Q ${qX.toFixed(2)} ${(y1 - halfH * 0.58).toFixed(2)}, ${nX.toFixed(2)} ${nY.toFixed(2)}`,
                    `Q ${qX.toFixed(2)} ${(y1 + halfH * 0.58).toFixed(2)}, ${x1.toFixed(2)} ${bot1.toFixed(2)}`,
                    `C ${cx2.toFixed(2)} ${botC2.toFixed(2)}, ${cx1.toFixed(2)} ${botC1.toFixed(2)}, ${x0.toFixed(2)} ${bot0.toFixed(2)} Z`
                ].join(' ');
                const tnX = nX + oOff * 0.9;
                dNotchTrim = ` M ${(x1 - oOff * 1.1).toFixed(2)} ${(y1 - oH).toFixed(2)} Q ${(qX - oOff * 0.4).toFixed(2)} ${(y1 - oH * 0.56).toFixed(2)}, ${tnX.toFixed(2)} ${nY.toFixed(2)} Q ${(qX - oOff * 0.4).toFixed(2)} ${(y1 + oH * 0.56).toFixed(2)}, ${(x1 - oOff * 1.1).toFixed(2)} ${(y1 + oH).toFixed(2)}`;
            } else {
                dBody = [
                    `M ${x0.toFixed(2)} ${top0.toFixed(2)}`,
                    `C ${cx1.toFixed(2)} ${topC1.toFixed(2)}, ${cx2.toFixed(2)} ${topC2.toFixed(2)}, ${x1.toFixed(2)} ${top1.toFixed(2)}`,
                    `L ${x1.toFixed(2)} ${bot1.toFixed(2)}`,
                    `C ${cx2.toFixed(2)} ${botC2.toFixed(2)}, ${cx1.toFixed(2)} ${botC1.toFixed(2)}, ${x0.toFixed(2)} ${bot0.toFixed(2)} Z`
                ].join(' ');
            }

            const padL = notchSide === 'left' ? oOff * 1.1 : 0;
            const padR = notchSide === 'right' ? -oOff * 1.1 : 0;
            const padIL = notchSide === 'left' ? iOff * 1.15 : 0;
            const padIR = notchSide === 'right' ? -iOff * 1.15 : 0;
            const padSheenL = notchSide === 'left' ? H * 0.72 : 0;
            const padSheenR = notchSide === 'right' ? -H * 0.72 : 0;

            body.setAttribute('d', dBody);
            centerSheen.setAttribute('d', `M ${(x0 + padSheenL).toFixed(2)} ${y0.toFixed(2)} C ${cx1.toFixed(2)} ${cy1.toFixed(2)}, ${cx2.toFixed(2)} ${cy2.toFixed(2)}, ${(x1 + padSheenR).toFixed(2)} ${y1.toFixed(2)}`);
            edgeShade.setAttribute('d', [
                `M ${x0.toFixed(2)} ${top0.toFixed(2)} C ${cx1.toFixed(2)} ${topC1.toFixed(2)}, ${cx2.toFixed(2)} ${topC2.toFixed(2)}, ${x1.toFixed(2)} ${top1.toFixed(2)}`,
                `M ${x0.toFixed(2)} ${bot0.toFixed(2)} C ${cx1.toFixed(2)} ${botC1.toFixed(2)}, ${cx2.toFixed(2)} ${botC2.toFixed(2)}, ${x1.toFixed(2)} ${bot1.toFixed(2)}`
            ].join(' '));
            outerTrim.setAttribute('d', [
                `M ${(x0 + padL).toFixed(2)} ${(y0 - oH).toFixed(2)} C ${cx1.toFixed(2)} ${(cy1 - oH).toFixed(2)}, ${cx2.toFixed(2)} ${(cy2 - oH).toFixed(2)}, ${(x1 + padR).toFixed(2)} ${(y1 - oH).toFixed(2)}`,
                `M ${(x0 + padL).toFixed(2)} ${(y0 + oH).toFixed(2)} C ${cx1.toFixed(2)} ${(cy1 + oH).toFixed(2)}, ${cx2.toFixed(2)} ${(cy2 + oH).toFixed(2)}, ${(x1 + padR).toFixed(2)} ${(y1 + oH).toFixed(2)}${dNotchTrim}`
            ].join(' '));
            innerTrim.setAttribute('d', [
                `M ${(x0 + padIL).toFixed(2)} ${(y0 - iH).toFixed(2)} C ${cx1.toFixed(2)} ${(cy1 - iH).toFixed(2)}, ${cx2.toFixed(2)} ${(cy2 - iH).toFixed(2)}, ${(x1 + padIR).toFixed(2)} ${(y1 - iH).toFixed(2)}`,
                `M ${(x0 + padIL).toFixed(2)} ${(y0 + iH).toFixed(2)} C ${cx1.toFixed(2)} ${(cy1 + iH).toFixed(2)}, ${cx2.toFixed(2)} ${(cy2 + iH).toFixed(2)}, ${(x1 + padIR).toFixed(2)} ${(y1 + iH).toFixed(2)}`
            ].join(' '));
        }
    };
}

// Measures live card positions and builds the unbroken silk ribbon running cleanly BEHIND the cards
// with Heraldic 3D S-Folded Banner waves in the long inter-row corridors!
function buildCardThread() {
    const grid = document.getElementById('months-grid');
    if (!grid) return;

    if (_ribbonRafId) {
        cancelAnimationFrame(_ribbonRafId);
        _ribbonRafId = null;
    }
    ['card-thread-svg', 'card-ribbon-back', 'card-ribbon-front'].forEach((id) => {
        const old = document.getElementById(id);
        if (old) old.remove();
    });

    const cards = [...grid.querySelectorAll('.month-card.unlocked')];
    if (cards.length < 2) return;

    const pad = 38;
    const gridRect = grid.getBoundingClientRect();
    if (gridRect.width <= 0 || gridRect.height <= 0) return;

    const vw = gridRect.width + pad * 2;
    const vh = gridRect.height + pad * 2;
    const isCompact = gridRect.width < 500;
    const W = isCompact ? 11.0 : 14.2;

    const svgNS = 'http://www.w3.org/2000/svg';
    const backSvgEl = document.createElementNS(svgNS, 'svg');
    backSvgEl.id = 'card-ribbon-back';
    backSvgEl.classList.add('card-ribbon-svg', 'card-ribbon-svg--back');
    backSvgEl.setAttribute('viewBox', `0 0 ${vw} ${vh}`);

    const defs = document.createElementNS(svgNS, 'defs');
    backSvgEl.appendChild(defs);

    // Mask out card interiors so translucent frosted-glass Card 1 (and locked cards) stay 100% clean
    const mask = document.createElementNS(svgNS, 'mask');
    mask.setAttribute('id', 'rb-card-cutout-mask');
    mask.setAttribute('maskUnits', 'userSpaceOnUse');
    mask.setAttribute('x', '0');
    mask.setAttribute('y', '0');
    mask.setAttribute('width', String(vw));
    mask.setAttribute('height', String(vh));

    const maskBg = document.createElementNS(svgNS, 'rect');
    maskBg.setAttribute('x', '0');
    maskBg.setAttribute('y', '0');
    maskBg.setAttribute('width', String(vw));
    maskBg.setAttribute('height', String(vh));
    maskBg.setAttribute('fill', '#ffffff');
    mask.appendChild(maskBg);

    const allCards = [...grid.querySelectorAll('.month-card')];
    allCards.forEach((cardEl) => {
        const cr = cardEl.getBoundingClientRect();
        const cut = document.createElementNS(svgNS, 'rect');
        cut.setAttribute('x', (cr.left - gridRect.left + pad + 0.8).toFixed(2));
        cut.setAttribute('y', (cr.top - gridRect.top + pad + 0.8).toFixed(2));
        cut.setAttribute('width', Math.max(0, cr.width - 1.6).toFixed(2));
        cut.setAttribute('height', Math.max(0, cr.height - 1.6).toFixed(2));
        cut.setAttribute('rx', '17.2');
        cut.setAttribute('ry', '17.2');
        cut.setAttribute('fill', '#000000');
        mask.appendChild(cut);
    });
    defs.appendChild(mask);

    const group = document.createElementNS(svgNS, 'g');
    group.setAttribute('mask', 'url(#rb-card-cutout-mask)');
    backSvgEl.appendChild(group);

    // Sub-layers so 3D underside S-folds always render cleanly behind front silk waves (with contact shadow!)
    const backFoldsLayer = document.createElementNS(svgNS, 'g');
    const frontWavesLayer = document.createElementNS(svgNS, 'g');
    frontWavesLayer.style.filter = 'drop-shadow(0 2px 3px rgba(28, 12, 4, 0.24))';
    group.appendChild(backFoldsLayer);
    group.appendChild(frontWavesLayer);

    grid.insertBefore(backSvgEl, grid.firstChild);

    const rects = cards.map((c) => {
        const r = c.getBoundingClientRect();
        const month = parseInt(c.querySelector('.month-card-number').textContent, 10);
        return {
            l: r.left - gridRect.left + pad,
            r: r.right - gridRect.left + pad,
            t: r.top - gridRect.top + pad,
            b: r.bottom - gridRect.top + pad,
            w: r.width,
            h: r.height,
            cy: (r.top + r.bottom) * 0.5 - gridRect.top + pad,
            pal: _getRibbonPal(month),
        };
    });

    const updaters = [];
    let gradSeq = 0;

    // 1) Left Swallowtail Silk Wave tucking cleanly behind Card 1's left edge (zero hook, zero crimp!)
    {
        const c0 = rects[0];
        const gid = `rb-silk-${gradSeq++}`;
        const tailSpan = isCompact ? 17 : 30;
        _createSilkPieceGradients(
            defs, svgNS, gid,
            c0.l - tailSpan, c0.cy,
            c0.l + 8, c0.cy,
            c0.pal, c0.pal
        );

        const startPiece = _makeSmoothBezierSilkWave(svgNS, `url(#${gid}-body)`, `url(#${gid}-trim)`, W, {
            notchSide: 'left',
            isWhite: c0.pal.isWhite,
        });
        frontWavesLayer.appendChild(startPiece.g);

        const x0 = c0.l - tailSpan;
        const x1 = c0.l + 8;
        const span = x1 - x0;

        updaters.push((t) => {
            const flutter = Math.sin(t * 2.15) * (isCompact ? 1.8 : 2.8);
            const yTip = c0.cy - (isCompact ? 2.2 : 3.8) + flutter;
            const cy1  = c0.cy + (isCompact ? 2.2 : 3.8) + flutter * 0.45;
            const cy2  = c0.cy + (isCompact ? 0.8 : 1.5);
            startPiece.update(
                x0, yTip,
                x0 + span * 0.38, cy1,
                x0 + span * 0.72, cy2,
                x1, c0.cy
            );
        });
    }

    // 2) Unbroken Silk Connections behind the cards + Grand 3D S-Folded Corridor Banner
    for (let i = 0; i < rects.length - 1; i++) {
        const a = rects[i];
        const b = rects[i + 1];
        const sameRow = b.l > a.l && Math.abs(a.t - b.t) < a.h * 0.5;

        if (sameRow) {
            const gid = `rb-silk-${gradSeq++}`;
            _createSilkPieceGradients(
                defs, svgNS, gid,
                a.r - 6, a.cy,
                b.l + 6, b.cy,
                a.pal, b.pal,
                b.pal.isWhite ? 0.48 : null
            );

            // Crimp-free Cubic-Bezier flowing silk wave (exact style of reference banner, works at ANY gap width!)
            const bridgePiece = _makeSmoothBezierSilkWave(svgNS, `url(#${gid}-body)`, `url(#${gid}-trim)`, W, {
                notchSide: null,
                isWhite: b.pal.isWhite,
            });
            frontWavesLayer.appendChild(bridgePiece.g);

            const x0 = a.r - 8;
            const x1 = b.l + 8;
            const span = x1 - x0;
            const phase = i * 1.2;

            updaters.push((t) => {
                const wA = Math.sin(t * 2.15 - phase) * (isCompact ? 1.6 : 2.6);
                const wB = Math.cos(t * 2.15 - phase) * (isCompact ? 1.6 : 2.6);
                const y0  = a.cy - (isCompact ? 1.0 : 1.8) + wA * 0.45;
                const cy1 = a.cy - (isCompact ? 2.4 : 4.0) + wA;
                const cy2 = b.cy + (isCompact ? 2.6 : 4.4) + wB;
                const y1  = b.cy + (isCompact ? 1.0 : 1.8) + wB * 0.45;
                bridgePiece.update(
                    x0, y0,
                    x0 + span * 0.36, cy1,
                    x0 + span * 0.66, cy2,
                    x1, y1
                );
            });
        } else {
            // SHOWSTOPPER 3D S-FOLDED HERALDIC SILK BANNER IN THE LONG INTER-ROW CORRIDOR
            // All 4 turns (right ear from Card A, middle fold 1, middle fold 2, left ear into Card B)
            // are true 3D folded silk turns with rounded noses & darker underside S-ribbons (zero stiff pipes!)
            const palMid = {
                base: _lerpRgb(a.pal.base, b.pal.base, 0.5),
                trim: a.pal.trim,
                trimDark: a.pal.trimDark,
                isWhite: a.pal.isWhite && b.pal.isWhite,
            };

            const yMid = (a.b + b.t) * 0.5;
            const gapH = b.t - a.b;
            const foldDrop = Math.min(isCompact ? 16.5 : 23.5, Math.max(W * 1.35, (gapH - W) * 0.56));
            const yCrestBase  = yMid - foldDrop * 0.50;
            const yTroughBase = yMid + foldDrop * 0.50;

            const earOut  = isCompact ? 10.5 : 16.5;
            const xRightEar = a.r + earOut;
            const xLeftEar  = b.l - earOut;
            const yExitA    = a.b - (isCompact ? 15 : 20);
            const yEntryB   = b.t + (isCompact ? 15 : 20);

            const cSpan    = xRightEar - xLeftEar;
            const overlapX = isCompact ? 20 : 34;

            const xFold1L = xRightEar - cSpan * 0.32;
            const xFold1R = xFold1L + overlapX;
            const xFold2L = xLeftEar + cSpan * 0.30;
            const xFold2R = xFold2L + overlapX;

            const gidR = `rb-silk-${gradSeq++}`;
            const gidC = `rb-silk-${gradSeq++}`;
            const gidL = `rb-silk-${gradSeq++}`;
            const fidR = `rb-fold-${gradSeq++}`;
            const fid1 = `rb-fold-${gradSeq++}`;
            const fid2 = `rb-fold-${gradSeq++}`;
            const fidL = `rb-fold-${gradSeq++}`;

            _createSilkPieceGradients(defs, svgNS, gidR, xRightEar, yTroughBase, xFold1L, yCrestBase, a.pal, palMid);
            _createSilkPieceGradients(defs, svgNS, gidC, xFold1R, yTroughBase, xFold2L, yCrestBase, palMid, b.pal, b.pal.isWhite ? 0.65 : null);
            _createSilkPieceGradients(defs, svgNS, gidL, xFold2R, yTroughBase, xLeftEar, yCrestBase, b.pal, b.pal);

            const foldRightEar = _makeDarkSFold(defs, svgNS, fidR, a.pal, a.pal, W);
            const fold1        = _makeDarkSFold(defs, svgNS, fid1, palMid, palMid, W);
            const fold2        = _makeDarkSFold(defs, svgNS, fid2, b.pal, b.pal, W);
            const foldLeftEar  = _makeDarkSFold(defs, svgNS, fidL, b.pal, b.pal, W);
            backFoldsLayer.appendChild(foldRightEar.g);
            backFoldsLayer.appendChild(fold1.g);
            backFoldsLayer.appendChild(fold2.g);
            backFoldsLayer.appendChild(foldLeftEar.g);

            const segRight = _makeContinuousSilkPiece(svgNS, `url(#${gidR}-body)`, `url(#${gidR}-trim)`, W, {
                roundStart: true,
                roundEnd: true,
                isWhiteEnd: palMid.isWhite,
                stepsPerSeg: 15,
            });
            const segCenter = _makeContinuousSilkPiece(svgNS, `url(#${gidC}-body)`, `url(#${gidC}-trim)`, W, {
                roundStart: true,
                roundEnd: true,
                isWhiteEnd: b.pal.isWhite,
                stepsPerSeg: 16,
            });
            const segLeft = _makeContinuousSilkPiece(svgNS, `url(#${gidL}-body)`, `url(#${gidL}-trim)`, W, {
                roundStart: true,
                roundEnd: true,
                isWhiteEnd: b.pal.isWhite,
                stepsPerSeg: 15,
            });

            frontWavesLayer.appendChild(segRight.g);
            frontWavesLayer.appendChild(segCenter.g);
            frontWavesLayer.appendChild(segLeft.g);

            const motionAmp = isCompact ? 1.8 : 3.2;

            updaters.push((t) => {
                const s0 = Math.sin(t * 2.05 + 0.9) * motionAmp;
                const s1 = Math.sin(t * 2.05) * motionAmp;
                const s2 = Math.sin(t * 2.05 - 1.15) * motionAmp;
                const s3 = Math.sin(t * 2.05 - 2.30) * motionAmp;
                const s4 = Math.sin(t * 2.05 - 3.20) * motionAmp;

                const yRightFold = yTroughBase - (isCompact ? 3.5 : 5.5) + s0 * 0.6;
                const yCrest1    = yCrestBase + s1 * 0.75;
                const yTrough1   = yTroughBase + s1 * 0.55;
                const yCrest2    = yCrestBase + s2 * 0.75;
                const yTrough2   = yTroughBase + s3 * 0.55;
                const yLeftFold  = yCrestBase + (isCompact ? 3.5 : 5.5) + s4 * 0.6;

                // 1) Right 3D Underside Fold Ear emerging behind Card A's lower-right edge -> rolling onto Wave 1
                foldRightEar.update(a.r - (isCompact ? 14 : 20), yExitA, xRightEar, yRightFold, segRight.rLip);

                // 2) Wave 1 sweeping from right fold nose up-left to Fold 1 crest
                const rSpan = xRightEar - xFold1L;
                segRight.update([
                    { x: xRightEar,               y: yRightFold },
                    { x: xRightEar - 8,           y: yRightFold },
                    { x: xRightEar - rSpan * 0.30, y: yRightFold + (isCompact ? 1.5 : 2.8) + s1 * 0.35 },
                    { x: xRightEar - rSpan * 0.70, y: yCrest1 - (isCompact ? 1.2 : 2.2) - s1 * 0.30 },
                    { x: xFold1L + 8,             y: yCrest1 },
                    { x: xFold1L,                 y: yCrest1 },
                ]);

                // 3) Darker 3D Underside S-Fold 1
                fold1.update(xFold1L, yCrest1, xFold1R, yTrough1, segRight.rLip);

                // 4) Grand Center Hero S-Wave
                const mSpan = xFold1R - xFold2L;
                segCenter.update([
                    { x: xFold1R,                y: yTrough1 },
                    { x: xFold1R - 8,            y: yTrough1 },
                    { x: xFold1R - mSpan * 0.28, y: yTrough1 + (isCompact ? 1.6 : 3.0) + s2 * 0.45 },
                    { x: xFold1R - mSpan * 0.68, y: yCrest2 - (isCompact ? 1.4 : 2.6) - s2 * 0.35 },
                    { x: xFold2L + 8,            y: yCrest2 },
                    { x: xFold2L,                y: yCrest2 },
                ]);

                // 5) Darker 3D Underside S-Fold 2
                fold2.update(xFold2L, yCrest2, xFold2R, yTrough2, segCenter.rLip);

                // 6) Wave 3 sweeping from Fold 2 trough up-left to Left Fold Ear nose
                const lSpan = xFold2R - xLeftEar;
                segLeft.update([
                    { x: xFold2R,                y: yTrough2 },
                    { x: xFold2R - 8,            y: yTrough2 },
                    { x: xFold2R - lSpan * 0.30, y: yTrough2 + (isCompact ? 1.5 : 2.8) + s3 * 0.35 },
                    { x: xFold2R - lSpan * 0.70, y: yLeftFold - (isCompact ? 1.2 : 2.2) - s4 * 0.30 },
                    { x: xLeftEar + 8,           y: yLeftFold },
                    { x: xLeftEar,               y: yLeftFold },
                ]);

                // 7) Left 3D Underside Fold Ear rolling behind Wave 3 nose -> tucking behind Card B's upper-left edge
                foldLeftEar.update(xLeftEar, yLeftFold, b.l + (isCompact ? 14 : 20), yEntryB, segLeft.rLip);
            });
        }
    }

    // 3) Final Pure Snow-White & Champagne-Gold Swallowtail Wave emerging behind Card 6's right edge
    {
        const last = rects[rects.length - 1];
        const gid = `rb-silk-${gradSeq++}`;
        const tailSpan = isCompact ? 16 : 24;
        _createSilkPieceGradients(
            defs, svgNS, gid,
            last.r - 8, last.cy,
            last.r + tailSpan, last.cy,
            last.pal, last.pal
        );

        const endPiece = _makeSmoothBezierSilkWave(svgNS, `url(#${gid}-body)`, `url(#${gid}-trim)`, W, {
            notchSide: 'right',
            isWhite: last.pal.isWhite,
        });
        frontWavesLayer.appendChild(endPiece.g);

        const x0 = last.r - 8;
        const x1 = last.r + tailSpan;
        const span = x1 - x0;

        updaters.push((t) => {
            const flutter = Math.sin(t * 2.15 - 1.8) * (isCompact ? 1.8 : 2.8);
            const cy1  = last.cy + (isCompact ? 0.8 : 1.5);
            const cy2  = last.cy + (isCompact ? 2.2 : 3.8) + flutter * 0.45;
            const yTip = last.cy - (isCompact ? 2.2 : 3.8) + flutter;
            endPiece.update(
                x0, last.cy,
                x0 + span * 0.28, cy1,
                x0 + span * 0.62, cy2,
                x1, yTip
            );
        });
    }

    // Smooth entrance reveal
    backSvgEl.style.opacity = '0';
    backSvgEl.style.transition = 'opacity 0.7s ease';
    requestAnimationFrame(() => {
        backSvgEl.style.opacity = '1';
    });

    const startTs = performance.now();
    function tick(nowTs) {
        if (!document.body.contains(backSvgEl)) {
            _ribbonRafId = null;
            return;
        }
        const elapsed = (nowTs - startTs) * 0.001;
        for (let i = 0; i < updaters.length; i++) {
            updaters[i](elapsed);
        }
        _ribbonRafId = requestAnimationFrame(tick);
    }
    _ribbonRafId = requestAnimationFrame(tick);
}

let _cardThreadResizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(_cardThreadResizeTimer);
    _cardThreadResizeTimer = setTimeout(() => {
        if (document.querySelector('#months-grid .month-card.unlocked')) buildCardThread();
    }, 200);
});
