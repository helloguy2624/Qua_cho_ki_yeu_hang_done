/**
 * Hand-drawn style SVG illustrations for Four Box 4U.
 * Uses the pink & navy blue scrapbook palette:
 *   Warm ivory: #F6F4F0 | Soft cream: #FFFDF9 | Dusty pink: #D47495
 *   Light pink: #F7DFE8 | Deep rose: #A84668  | Navy blue:  #1E325C
 *   Soft navy:  #3D5278 | Navy tint: #E9EFF8  | Ink dark:   #1A2438
 */

window.ILLUSTRATIONS = {
  "welcome-cat": `
    <svg viewBox="0 0 180 145" class="svg-art svg-cat" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Tail -->
      <path class="cat-tail" d="M132 112 C156 108, 165 82, 150 68 C142 61, 134 70, 140 78"
        stroke="#1E325C" stroke-width="5.5" stroke-linecap="round" />
      <!-- Body -->
      <ellipse cx="90" cy="108" rx="44" ry="26" fill="#FFFDF9" stroke="#1E325C" stroke-width="3" />
      <!-- Little paws -->
      <ellipse cx="68" cy="128" rx="11" ry="7" fill="#FFFDF9" stroke="#1E325C" stroke-width="2.6" />
      <ellipse cx="112" cy="128" rx="11" ry="7" fill="#FFFDF9" stroke="#1E325C" stroke-width="2.6" />
      <!-- Ears -->
      <path d="M48 56 L42 22 L72 40 Z" fill="#FFFDF9" stroke="#1E325C" stroke-width="3" stroke-linejoin="round" />
      <path d="M52 50 L48 30 L66 41 Z" fill="#F7DFE8" />
      <path d="M132 56 L138 22 L108 40 Z" fill="#FFFDF9" stroke="#1E325C" stroke-width="3" stroke-linejoin="round" />
      <path d="M128 50 L132 30 L114 41 Z" fill="#F7DFE8" />
      <!-- Head -->
      <ellipse cx="90" cy="66" rx="44" ry="34" fill="#FFFDF9" stroke="#1E325C" stroke-width="3" />
      <!-- Eyes (blinking group) -->
      <g class="cat-eyes">
        <circle cx="72" cy="64" r="4.2" fill="#1A2438" />
        <circle cx="70.6" cy="62.5" r="1.4" fill="#FFFDF9" />
        <circle cx="108" cy="64" r="4.2" fill="#1A2438" />
        <circle cx="106.6" cy="62.5" r="1.4" fill="#FFFDF9" />
      </g>
      <!-- Rosy cheeks -->
      <ellipse cx="60" cy="73" rx="7" ry="4" fill="#F7DFE8" />
      <ellipse cx="120" cy="73" rx="7" ry="4" fill="#F7DFE8" />
      <!-- Nose & smile -->
      <path d="M87 70 L93 70 L90 74 Z" fill="#D47495" />
      <path d="M82 77 Q86 82 90 76 Q94 82 98 77" stroke="#1E325C" stroke-width="2.3" stroke-linecap="round" />
      <!-- Whiskers -->
      <path d="M42 66 L56 68 M40 74 L55 74" stroke="#1E325C" stroke-width="2" stroke-linecap="round" opacity="0.65" />
      <path d="M138 66 L124 68 M140 74 L125 74" stroke="#1E325C" stroke-width="2" stroke-linecap="round" opacity="0.65" />
      <!-- Navy collar with pink bow -->
      <path d="M63 94 Q90 103 117 94" stroke="#1E325C" stroke-width="5" stroke-linecap="round" />
      <path d="M90 99 L81 94 L83 104 Z" fill="#A84668" />
      <path d="M90 99 L99 94 L97 104 Z" fill="#A84668" />
      <circle cx="90" cy="99" r="3.2" fill="#D47495" stroke="#1E325C" stroke-width="1.4" />
      <!-- Tiny floating heart -->
      <path class="cat-heart" d="M145 34 C145 30 151 28 153 33 C155 28 161 30 161 34 C161 40 153 45 153 45 C153 45 145 40 145 34 Z" fill="#D47495" />
    </svg>
  `,

  "botanical-left": `
    <svg viewBox="0 0 160 280" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Main stem -->
      <path d="M35 270 Q58 190 46 115 Q38 68 62 28" stroke="#1E325C" stroke-width="2.6" stroke-linecap="round" />
      <path d="M48 165 Q88 140 106 105" stroke="#1E325C" stroke-width="2.2" stroke-linecap="round" />
      <!-- Leaves -->
      <path d="M46 215 Q16 196 22 174 Q46 184 46 215 Z" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
      <path d="M47 185 Q82 175 84 152 Q56 155 47 185 Z" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
      <path d="M45 120 Q18 102 24 80 Q46 92 45 120 Z" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
      <!-- Top blossom -->
      <g transform="translate(62, 32)">
        <circle cx="0" cy="-14" r="10" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="13" cy="-4" r="10" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="8" cy="11" r="10" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="-8" cy="11" r="10" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="-13" cy="-4" r="10" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="0" cy="0" r="7" fill="#1E325C" stroke="#D47495" stroke-width="1.8" />
      </g>
      <!-- Side blossom -->
      <g transform="translate(108, 102) scale(0.78)">
        <circle cx="0" cy="-12" r="9" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="11" cy="-3" r="9" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="7" cy="10" r="9" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="-7" cy="10" r="9" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="-11" cy="-3" r="9" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="0" cy="0" r="6" fill="#A84668" />
      </g>
    </svg>
  `,

  "botanical-right": `
    <svg viewBox="0 0 160 280" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Mirrored botanical feel -->
      <path d="M125 270 Q102 190 114 115 Q122 68 98 28" stroke="#1E325C" stroke-width="2.6" stroke-linecap="round" />
      <path d="M112 165 Q72 140 54 105" stroke="#1E325C" stroke-width="2.2" stroke-linecap="round" />
      <path d="M114 215 Q144 196 138 174 Q114 184 114 215 Z" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
      <path d="M113 185 Q78 175 76 152 Q104 155 113 185 Z" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
      <path d="M115 120 Q142 102 136 80 Q114 92 115 120 Z" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
      <g transform="translate(98, 32)">
        <circle cx="0" cy="-14" r="10" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="13" cy="-4" r="10" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="8" cy="11" r="10" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="-8" cy="11" r="10" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="-13" cy="-4" r="10" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="0" cy="0" r="7" fill="#1E325C" stroke="#D47495" stroke-width="1.8" />
      </g>
      <g transform="translate(52, 102) scale(0.78)">
        <circle cx="0" cy="-12" r="9" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="11" cy="-3" r="9" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="7" cy="10" r="9" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="-7" cy="10" r="9" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="-11" cy="-3" r="9" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="0" cy="0" r="6" fill="#A84668" />
      </g>
    </svg>
  `,

  "flowers": `
    <svg viewBox="0 0 120 100" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Navy wrapping cone with pink ribbon -->
      <path d="M38 56 L82 56 L66 92 L54 92 Z" fill="#DCE6F5" stroke="#1E325C" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M46 66 L74 66" stroke="#D47495" stroke-width="3.2" stroke-linecap="round" />
      <!-- Stems & leaves -->
      <path d="M45 56 Q34 38 40 24" stroke="#1E325C" stroke-width="2" stroke-linecap="round" />
      <path d="M60 56 Q60 32 60 18" stroke="#1E325C" stroke-width="2" stroke-linecap="round" />
      <path d="M75 56 Q86 38 80 24" stroke="#1E325C" stroke-width="2" stroke-linecap="round" />
      <!-- Flowers -->
      <g transform="translate(40, 26)">
        <circle cx="0" cy="-7" r="6" fill="#FFFDF9" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="7" cy="0" r="6" fill="#FFFDF9" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="0" cy="7" r="6" fill="#FFFDF9" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="-7" cy="0" r="6" fill="#FFFDF9" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="0" cy="0" r="4.5" fill="#D47495" />
      </g>
      <g transform="translate(60, 20)">
        <circle cx="0" cy="-8" r="6.5" fill="#F7DFE8" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="8" cy="0" r="6.5" fill="#F7DFE8" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="0" cy="8" r="6.5" fill="#F7DFE8" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="-8" cy="0" r="6.5" fill="#F7DFE8" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="0" cy="0" r="5" fill="#1E325C" />
      </g>
      <g transform="translate(80, 28)">
        <circle cx="0" cy="-6" r="5.5" fill="#FFFDF9" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="6" cy="0" r="5.5" fill="#FFFDF9" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="0" cy="6" r="5.5" fill="#FFFDF9" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="-6" cy="0" r="5.5" fill="#FFFDF9" stroke="#1E325C" stroke-width="1.8" />
        <circle cx="0" cy="0" r="4" fill="#A84668" />
      </g>
    </svg>
  `,

  "letters": `
    <svg viewBox="0 0 120 100" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Back letter peeking out -->
      <rect x="26" y="16" width="68" height="48" rx="4" fill="#FFFDF9" stroke="#1E325C" stroke-width="2" />
      <path d="M36 28 H76 M36 36 H66" stroke="#D47495" stroke-width="2.2" stroke-linecap="round" />
      <!-- Navy-tinted envelope -->
      <rect x="20" y="34" width="80" height="52" rx="6" fill="#DCE6F5" stroke="#1E325C" stroke-width="2.4" />
      <path d="M20 36 L60 64 L100 36" stroke="#1E325C" stroke-width="2.4" stroke-linejoin="round" fill="#F7DFE8" />
      <!-- Heart seal -->
      <path d="M54 57 C54 53 59 52 60 56 C61 52 66 53 66 57 C66 62 60 66 60 66 C60 66 54 62 54 57 Z" fill="#A84668" />
    </svg>
  `,

  "moments": `
    <svg viewBox="0 0 120 100" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Gift box -->
      <rect x="28" y="42" width="64" height="44" rx="6" fill="#FFFDF9" stroke="#1E325C" stroke-width="2.4" />
      <rect x="24" y="32" width="72" height="14" rx="4" fill="#F7DFE8" stroke="#1E325C" stroke-width="2.4" />
      <!-- Navy Ribbon -->
      <rect x="55" y="32" width="10" height="54" fill="#1E325C" stroke="#1E325C" stroke-width="1.6" />
      <!-- Navy & Pink Bow -->
      <path d="M60 32 C46 16 36 26 48 32 Z" fill="#3D5278" stroke="#1E325C" stroke-width="2" />
      <path d="M60 32 C74 16 84 26 72 32 Z" fill="#3D5278" stroke="#1E325C" stroke-width="2" />
      <!-- Sparkles -->
      <path d="M20 20 L22 26 L28 28 L22 30 L20 36 L18 30 L12 28 L18 26 Z" fill="#D47495" />
      <circle cx="96" cy="22" r="3.5" fill="#1E325C" />
    </svg>
  `,

  "memories": `
    <svg viewBox="0 0 120 100" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Back polaroid -->
      <g transform="rotate(-8 56 50)">
        <rect x="24" y="18" width="52" height="62" rx="3" fill="#FFFDF9" stroke="#1E325C" stroke-width="2.2" />
        <rect x="30" y="24" width="40" height="36" rx="2" fill="#DCE6F5" />
      </g>
      <!-- Front polaroid -->
      <g transform="rotate(6 68 54)">
        <rect x="42" y="22" width="54" height="64" rx="3" fill="#FFFDF9" stroke="#1E325C" stroke-width="2.2" />
        <rect x="48" y="28" width="42" height="36" rx="2" fill="#F7DFE8" />
        <!-- Little mountain/sun memory icon -->
        <circle cx="58" cy="39" r="5" fill="#D47495" />
        <path d="M50 62 L63 48 L74 58 L81 51 L88 62 Z" fill="#1E325C" opacity="0.72" />
        <path d="M56 75 H82" stroke="#1E325C" stroke-width="2" stroke-linecap="round" opacity="0.6" />
      </g>
    </svg>
  `,

  "bouquet": `
    <svg viewBox="0 0 200 185" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Paper wrap -->
      <path d="M54 88 L146 88 L112 168 L88 168 Z" fill="#F7DFE8" stroke="#1E325C" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M62 88 L100 112 L138 88" fill="#FFFDF9" stroke="#1E325C" stroke-width="2" stroke-linejoin="round" />
      <!-- Navy ribbon tie -->
      <path d="M78 134 Q100 142 122 134" stroke="#1E325C" stroke-width="5" stroke-linecap="round" />
      <path d="M100 138 L86 154 M100 138 L114 154" stroke="#1E325C" stroke-width="3" stroke-linecap="round" />
      <!-- Leaves -->
      <path d="M58 76 Q34 56 46 38 Q68 50 58 76 Z" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
      <path d="M142 76 Q166 56 154 38 Q132 50 142 76 Z" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
      <!-- Three main blooms -->
      <g transform="translate(72, 54)">
        <circle cx="0" cy="-12" r="10" fill="#FFFDF9" stroke="#1E325C" stroke-width="2" />
        <circle cx="11" cy="-3" r="10" fill="#FFFDF9" stroke="#1E325C" stroke-width="2" />
        <circle cx="7" cy="10" r="10" fill="#FFFDF9" stroke="#1E325C" stroke-width="2" />
        <circle cx="-7" cy="10" r="10" fill="#FFFDF9" stroke="#1E325C" stroke-width="2" />
        <circle cx="-11" cy="-3" r="10" fill="#FFFDF9" stroke="#1E325C" stroke-width="2" />
        <circle cx="0" cy="0" r="7" fill="#D47495" />
      </g>
      <g transform="translate(128, 56)">
        <circle cx="0" cy="-11" r="9.5" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="10" cy="-3" r="9.5" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="6" cy="9" r="9.5" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="-6" cy="9" r="9.5" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="-10" cy="-3" r="9.5" fill="#DCE6F5" stroke="#1E325C" stroke-width="2" />
        <circle cx="0" cy="0" r="6.5" fill="#A84668" />
      </g>
      <g transform="translate(100, 36)">
        <circle cx="0" cy="-13" r="11" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="12" cy="-4" r="11" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="8" cy="11" r="11" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="-8" cy="11" r="11" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="-12" cy="-4" r="11" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
        <circle cx="0" cy="0" r="7.5" fill="#1E325C" stroke="#D47495" stroke-width="1.8" />
      </g>
    </svg>
  `,

  "large-envelope": `
    <svg viewBox="0 0 220 145" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="22" width="192" height="108" rx="10" fill="#FFFDF9" stroke="#1E325C" stroke-width="2.6" />
      <path d="M16 26 L110 86 L204 26" fill="#DCE6F5" stroke="#1E325C" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M16 126 L82 74 M204 126 L138 74" stroke="#1E325C" stroke-width="2" stroke-linecap="round" opacity="0.55" />
      <!-- Pink wax seal with navy rim -->
      <circle cx="110" cy="84" r="16" fill="#D47495" stroke="#1E325C" stroke-width="2.2" />
      <path d="M104 82 C104 78 109 77 110 81 C111 77 116 78 116 82 C116 87 110 91 110 91 C110 91 104 87 104 82 Z" fill="#FFFDF9" />
    </svg>
  `,

  "mini-cap": `
    <svg viewBox="0 0 64 56" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 24 L32 13 L56 24 L32 35 Z" fill="#1E325C" stroke="#132140" stroke-width="2" stroke-linejoin="round" />
      <path d="M18 30 V41 Q32 48 46 41 V30" fill="#3D5278" stroke="#1E325C" stroke-width="2" />
      <path d="M52 26 V42" stroke="#D47495" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="52" cy="44" r="3" fill="#A84668" />
    </svg>
  `,

  "mini-flower": `
    <svg viewBox="0 0 64 56" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 32 V50" stroke="#1E325C" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="32" cy="16" r="7" fill="#F7DFE8" stroke="#1E325C" stroke-width="1.8" />
      <circle cx="41" cy="24" r="7" fill="#F7DFE8" stroke="#1E325C" stroke-width="1.8" />
      <circle cx="32" cy="32" r="7" fill="#F7DFE8" stroke="#1E325C" stroke-width="1.8" />
      <circle cx="23" cy="24" r="7" fill="#F7DFE8" stroke="#1E325C" stroke-width="1.8" />
      <circle cx="32" cy="24" r="5" fill="#1E325C" />
    </svg>
  `,

  "mini-camera": `
    <svg viewBox="0 0 64 56" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="18" width="40" height="28" rx="6" fill="#DCE6F5" stroke="#1E325C" stroke-width="2.2" />
      <path d="M23 18 L27 12 H37 L41 18" fill="#F7DFE8" stroke="#1E325C" stroke-width="2" />
      <circle cx="32" cy="32" r="8" fill="#FFFDF9" stroke="#1E325C" stroke-width="2" />
      <circle cx="32" cy="32" r="4" fill="#A84668" />
      <circle cx="44" cy="24" r="2.2" fill="#D47495" />
    </svg>
  `,

  "mini-cat": `
    <svg viewBox="0 0 64 56" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 25 L16 12 L28 19 Z" fill="#FFFDF9" stroke="#1E325C" stroke-width="2" />
      <path d="M46 25 L48 12 L36 19 Z" fill="#FFFDF9" stroke="#1E325C" stroke-width="2" />
      <ellipse cx="32" cy="31" rx="17" ry="14" fill="#FFFDF9" stroke="#1E325C" stroke-width="2.2" />
      <circle cx="26" cy="30" r="2" fill="#1A2438" />
      <circle cx="38" cy="30" r="2" fill="#1A2438" />
      <ellipse cx="21" cy="34" rx="3" ry="1.8" fill="#F7DFE8" />
      <ellipse cx="43" cy="34" rx="3" ry="1.8" fill="#F7DFE8" />
      <path d="M29 35 Q32 38 35 35" stroke="#1E325C" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  `,

  "mini-heart": `
    <svg viewBox="0 0 64 56" class="svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 25 C16 16 28 14 32 22 C36 14 48 16 48 25 C48 36 32 46 32 46 C32 46 16 36 16 25 Z"
        fill="#F7DFE8" stroke="#1E325C" stroke-width="2.4" stroke-linejoin="round" />
    </svg>
  `
};
