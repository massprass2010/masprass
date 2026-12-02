const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const themeToggle = document.getElementById("theme-toggle");
const languageToggle = document.getElementById("language-toggle");
const backToTop = document.getElementById("back-to-top");
const scrollProgress = document.getElementById("scroll-progress");
const typewriterEl = document.getElementById("typewriter-text");
const toastEl = document.getElementById("toast");

const zodiacSigns = [
  {
    id: "aries",
    name: "Aries",
    stars: [
      { x: 14, y: 64, r: 1.8 }, { x: 30, y: 52, r: 2.3 }, { x: 50, y: 40, r: 3.4, bright: true },
      { x: 72, y: 28, r: 2.0 }, { x: 88, y: 42, r: 1.7 }
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]]
  },
  {
    id: "taurus",
    name: "Taurus",
    stars: [
      { x: 14, y: 22, r: 1.1 }, { x: 19, y: 17, r: 1.0 }, { x: 24, y: 21, r: 1.2 },
      { x: 20, y: 26, r: 0.9 }, { x: 16, y: 18, r: 0.85 }, { x: 46, y: 58, r: 2.1 },
      { x: 58, y: 44, r: 2.3 }, { x: 66, y: 62, r: 3.5, bright: true }, { x: 78, y: 46, r: 2.2 },
      { x: 90, y: 24, r: 2.7 }, { x: 54, y: 76, r: 1.8 }, { x: 80, y: 72, r: 1.7 }
    ],
    lines: [[5, 6], [6, 7], [7, 8], [8, 9], [5, 10], [10, 7], [7, 11], [11, 8]]
  },
  {
    id: "gemini",
    name: "Gemini",
    stars: [
      { x: 30, y: 14, r: 3.3, bright: true }, { x: 70, y: 12, r: 3.5, bright: true }, { x: 28, y: 34, r: 2.1 },
      { x: 72, y: 32, r: 2.1 }, { x: 26, y: 54, r: 2.2 }, { x: 74, y: 52, r: 2.2 },
      { x: 16, y: 80, r: 1.8 }, { x: 36, y: 84, r: 1.7 }, { x: 64, y: 82, r: 1.7 }, { x: 84, y: 78, r: 1.8 }
    ],
    lines: [[0, 2], [2, 4], [4, 6], [4, 7], [1, 3], [3, 5], [5, 8], [5, 9], [2, 3]]
  },
  {
    id: "cancer",
    name: "Cancer",
    stars: [
      { x: 12, y: 30, r: 1.9 }, { x: 32, y: 40, r: 2.3 }, { x: 50, y: 50, r: 3.0, bright: true },
      { x: 68, y: 38, r: 2.3 }, { x: 88, y: 26, r: 1.9 }, { x: 50, y: 82, r: 2.5 }
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5]]
  },
  {
    id: "leo",
    name: "Leo",
    stars: [
      { x: 18, y: 58, r: 3.5, bright: true }, { x: 26, y: 34, r: 2.1 }, { x: 42, y: 18, r: 2.4 },
      { x: 62, y: 16, r: 2.5 }, { x: 72, y: 30, r: 2.0 }, { x: 52, y: 42, r: 2.1 },
      { x: 38, y: 52, r: 1.8 }, { x: 58, y: 60, r: 2.2 }, { x: 76, y: 66, r: 2.3 }, { x: 90, y: 78, r: 2.7 }
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [0, 7], [7, 8], [8, 9]]
  },
  {
    id: "virgo",
    name: "Virgo",
    stars: [
      { x: 28, y: 14, r: 2.1 }, { x: 44, y: 30, r: 2.3 }, { x: 20, y: 46, r: 1.9 },
      { x: 48, y: 50, r: 2.5 }, { x: 66, y: 34, r: 2.1 }, { x: 84, y: 46, r: 2.2 },
      { x: 58, y: 70, r: 2.1 }, { x: 74, y: 88, r: 3.5, bright: true }
    ],
    lines: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [3, 6], [6, 7]]
  },
  {
    id: "libra",
    name: "Libra",
    stars: [
      { x: 30, y: 24, r: 2.8 }, { x: 70, y: 18, r: 3.1, bright: true }, { x: 18, y: 58, r: 2.3 },
      { x: 58, y: 50, r: 2.1 }, { x: 82, y: 62, r: 1.9 }, { x: 46, y: 84, r: 1.7 }
    ],
    lines: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]]
  },
  {
    id: "scorpio",
    name: "Scorpio",
    stars: [
      { x: 8, y: 20, r: 2.0 }, { x: 22, y: 12, r: 2.3 }, { x: 38, y: 26, r: 2.5 },
      { x: 22, y: 38, r: 2.1 }, { x: 8, y: 48, r: 1.9 }, { x: 54, y: 38, r: 3.7, bright: true },
      { x: 66, y: 50, r: 2.3 }, { x: 76, y: 62, r: 2.1 }, { x: 84, y: 76, r: 2.1 },
      { x: 92, y: 60, r: 2.0 }, { x: 86, y: 42, r: 2.5 }
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]
  },
  {
    id: "sagittarius",
    name: "Sagitarius",
    stars: [
      { x: 40, y: 40, r: 2.2 }, { x: 60, y: 36, r: 2.5 }, { x: 74, y: 52, r: 2.3 },
      { x: 60, y: 70, r: 2.8, bright: true }, { x: 38, y: 66, r: 2.3 }, { x: 28, y: 50, r: 2.1 },
      { x: 14, y: 44, r: 1.8 }, { x: 20, y: 26, r: 1.7 }, { x: 80, y: 30, r: 2.1 }
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [5, 6], [6, 7], [1, 8], [8, 2]]
  },
  {
    id: "capricorn",
    name: "Capricorn",
    stars: [
      { x: 10, y: 36, r: 2.5 }, { x: 30, y: 30, r: 2.1 }, { x: 52, y: 26, r: 2.3 },
      { x: 74, y: 36, r: 2.8, bright: true }, { x: 90, y: 52, r: 2.3 }, { x: 72, y: 70, r: 2.1 },
      { x: 48, y: 64, r: 1.9 }, { x: 26, y: 58, r: 2.1 }
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0]]
  },
  {
    id: "aquarius",
    name: "Aquarius",
    stars: [
      { x: 40, y: 14, r: 2.2 }, { x: 58, y: 20, r: 2.4 }, { x: 50, y: 36, r: 3.0, bright: true },
      { x: 30, y: 40, r: 2.1 }, { x: 70, y: 46, r: 2.1 }, { x: 20, y: 60, r: 1.9 },
      { x: 36, y: 68, r: 1.9 }, { x: 56, y: 74, r: 1.9 }, { x: 76, y: 68, r: 1.9 }, { x: 90, y: 82, r: 1.7 }
    ],
    lines: [[0, 1], [1, 2], [2, 3], [0, 3], [2, 4], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9]]
  },
  {
    id: "pisces",
    name: "Pisces",
    stars: [
      { x: 16, y: 30, r: 1.9 }, { x: 30, y: 16, r: 2.1 }, { x: 46, y: 28, r: 1.9 },
      { x: 38, y: 44, r: 2.1 }, { x: 20, y: 44, r: 1.9 }, { x: 50, y: 56, r: 1.7 },
      { x: 62, y: 66, r: 2.6, bright: true }, { x: 74, y: 54, r: 1.7 }, { x: 82, y: 38, r: 1.9 },
      { x: 92, y: 24, r: 2.1 }, { x: 82, y: 16, r: 1.8 }
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [3, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10]]
  }
];

const zodiacVisuals = {
  aries: { symbol: "♈", silhouette: `<g class="animal-art">
    <path class="animal-line" d="M35 27C20 5 5 17 14 32c4 7 10 9 17 8M65 27C80 5 95 17 86 32c-4 7-10 9-17 8"/>
    <path class="animal-fill" d="M32 31 21 27l5 13c-5 9-7 20-3 29l10 14 17 7 17-7 10-14c4-9 2-20-3-29l5-13-11 4-10-8H42z"/>
    <path class="animal-accent" d="M34 42q6-5 11 0-5 4-11 0m21 0q6-5 11 0-5 4-11 0M42 67q8 7 16 0-8 3-16 0"/>
    <path class="animal-line" d="M29 55q-7 7-2 14m44-14q7 7 2 14M42 80v7m16-7v7"/></g>` },
  taurus: { symbol: "♉", silhouette: `<g class="animal-art">
    <path class="animal-line" d="M35 31C15 7 8 19 17 34l13 8m35-11C85 7 92 19 83 34l-13 8"/>
    <path class="animal-fill" d="M30 31q20-13 40 0l-4 12q10 9 9 22l-9 19-16 7-16-7-9-19q-1-13 9-22z"/>
    <path class="animal-accent" d="M34 47q6-5 11 0-5 4-11 0m21 0q6-5 11 0-5 4-11 0M43 67q7 5 14 0l-7 8z"/>
    <path class="animal-line" d="M27 53 18 61l11 4m44-12 9 8-11 4M40 82v6m20-6v6"/></g>` },
  gemini: { symbol: "♊", silhouette: `<g class="animal-art">
    <path class="animal-fill" d="M24 18q9-10 18 0l3 10-4 7 5 8-2 38-8 8-8-8-2-38 5-8-4-7zm34 0q9-10 18 0l3 10-4 7 5 8-2 38-8 8-8-8-2-38 5-8-4-7z"/>
    <path class="animal-line" d="M24 21 14 16m23 0 9-7m12 12-10-5m23 0 9-7M32 39q5 4 10 0m24 0q5 4 10 0M31 53h10m24 0h10M36 69h6m16 0h6"/>
    <path class="animal-accent" d="M30 31q4-3 8 0-4 3-8 0m24 0q4-3 8 0-4 3-8 0"/></g>` },
  cancer: { symbol: "♋", silhouette: `<g class="animal-art">
    <path class="animal-fill" d="M29 42q6-14 21-14t21 14l-5 10q8 7 5 17l-9 9H38l-9-9q-3-10 5-17z"/>
    <path class="animal-line" d="M33 43 22 31 13 34l2 13 12 7m40-11 11-12 9 3-2 13-12 7M40 30q-5-12-15-12m35 12q5-12 15-12M20 18l-6-5m66 5 6-5M37 53q5-4 10 0m6 0q5-4 10 0M41 70h18"/>
    <path class="animal-accent" d="M34 60q16-12 32 0v11H34z"/></g>` },
  leo: { symbol: "♌", silhouette: `<g class="animal-art">
    <path class="animal-line" d="M73 38q17-17 12-26-9 4-8 13M77 34q8 3 12-3"/>
    <path class="animal-fill" d="M27 32q-7-11 2-19l9 8q14-8 29 2l9 16-5 16 9 15-11 13-23 5-24-8-8-13 9-13z"/>
    <path class="animal-accent" d="M31 31q9-13 25-7l10 13-8 8 8 10-13 9-16-3-9-12 8-8z"/>
    <path class="animal-line" d="M34 47q5-4 10 0m8 0q5-4 10 0M43 58q7 5 14 0M31 78l-3 9m34-8 3 8m-20-5v7"/></g>` },
  virgo: { symbol: "♍", silhouette: `<g class="animal-art">
    <path class="animal-fill" d="M47 15q-13 3-14 19l-8 9 7 6-8 10 9 4-3 22q20 8 42 0l-5-24 8-10-9-8q-1-19-19-28z"/>
    <path class="animal-accent" d="M44 24q-8 11-2 23l-8 19q13 9 31 1l-8-18q7-12-1-25l-6 8z"/>
    <path class="animal-line" d="M38 39q5 3 9 0m8 0q5 3 9 0M47 50q5 4 10 0M26 34q-9 5-8 15m8-8-9-2M76 34q10 3 11 13m-9-7 9-4M43 72h17"/></g>` },
  libra: { symbol: "♎", silhouette: `<g class="animal-art">
    <path class="animal-line" d="M50 19v53M34 30h32M24 39h52M24 39 14 62h20zm52 0L66 62h20zM14 62q10 8 20 0m32 0q10 8 20 0M29 78h42M37 85h26"/>
    <path class="animal-fill" d="M47 19a3 3 0 1 1 6 0 3 3 0 0 1-6 0M45 73h10l8 5H37z"/>
    <path class="animal-accent" d="M50 25v43M20 39h60"/></g>` },
  scorpio: { symbol: "♏", silhouette: `<g class="animal-art">
    <path class="animal-fill" d="M26 42q7-10 14 0t14 0q7-10 14 0t11 0l-2 14q-7 7-15 4l-5 13-8 5-8-5-5-13q-9 3-15-4z"/>
    <path class="animal-line" d="M28 44 16 32 8 37l6 14 13 4m44-11 12-12 8 5-6 14-13 4M50 76q13 7 22-1l7-12 8-4 5 6-8 5-7 12q-12 13-29 3"/>
    <path class="animal-accent" d="M38 49v9m12-10v11m12-11v9M46 60h8"/></g>` },
  sagittarius: { symbol: "♐", silhouette: `<g class="animal-art">
    <path class="animal-fill" d="M29 48q8-10 24-8l10 8 16-1 8 8-5 7-18-1-8 14-20 2-13-9zM39 43q-8-8-5-17l8-8 15 2 7 9-5 13z"/>
    <path class="animal-line" d="M37 68 31 86m20-14 3 14m13-25 11 15M33 52l-9 12m31-34 13-14m-13 0 14 14m-14-14 2 19"/>
    <path class="animal-accent" d="M42 27q6-4 12 0-6 4-12 0m-3 26q6-4 11 0-5 4-11 0"/></g>` },
  capricorn: { symbol: "♑", silhouette: `<g class="animal-art">
    <path class="animal-line" d="M35 34Q18 9 13 25q-2 12 17 19m35-10Q83 9 88 25q2 12-17 19"/>
    <path class="animal-fill" d="M31 34q14-13 34 0l8 15-7 14-10 2-2 13q14-4 20 5-7 10-22 5l-9-10 3-16-12 1-12-12z"/>
    <path class="animal-accent" d="M40 43q5-4 10 0-5 4-10 0m15 0q5-4 10 0-5 4-10 0M37 55l12 4-8 5z"/>
    <path class="animal-line" d="M31 55 21 63l7 8m34-7 3 11m-18-1-2 12"/></g>` },
  aquarius: { symbol: "♒", silhouette: `<g class="animal-art">
    <path class="animal-fill" d="M34 22q16-14 32 0l-3 13 9 9-8 10 6 31q-20 8-42 0l7-31-8-10 10-9z"/>
    <path class="animal-accent" d="M39 24q11 8 22 0l-4 18 8 13-11 7-9-7 7-13z"/>
    <path class="animal-line" d="M31 17 24 11m42 6 8-7M40 41q5 4 10 0m5 0q5 4 10 0M43 59q7 5 14 0M22 67q10-8 20 0t20 0 18 0m-58 10q10-8 20 0t20 0 18 0"/></g>` },
  pisces: { symbol: "♓", silhouette: `<g class="animal-art">
    <path class="animal-fill" d="M25 50Q39 22 67 23q-6 13-18 27 12 13 18 27Q39 78 25 50zm50 0Q61 22 33 23q6 13 18 27-12 13-18 27 28 1 42-27z"/>
    <path class="animal-line" d="M50 25q-8 25 0 50m-6-25H29m28 0h14"/>
    <path class="animal-accent" d="M33 45q9-15 22-17-8 11-15 22m27-1q-9-15-22-17 8 11 15 22M33 55q9 15 22 17-8-11-15-22m27 1q-9 15-22 17 8-11 15-22"/></g>` }
};

const zodiacFigureLines = {
  aries: [
    [[20, 43], [15, 34], [10, 23], [14, 15], [21, 20], [25, 31], [31, 39]],
    [[40, 37], [44, 27], [52, 20], [61, 19], [67, 25], [63, 33], [56, 37]],
    [[31, 39], [40, 36], [51, 38], [62, 43], [73, 46], [82, 54], [78, 62], [67, 61], [58, 55], [47, 53], [36, 57], [28, 53], [25, 46], [31, 39]],
    [[36, 55], [34, 68], [29, 78], [34, 81]], [[48, 54], [50, 68], [47, 79], [52, 81]],
    [[68, 60], [71, 71], [68, 80], [73, 82]], [[78, 60], [82, 69], [80, 78], [85, 78]]
  ],
  taurus: [
    [[31, 39], [24, 30], [14, 23], [11, 15], [17, 13], [25, 21], [34, 32]],
    [[55, 35], [66, 29], [77, 21], [86, 17], [91, 21], [87, 29], [76, 36]],
    [[31, 39], [40, 32], [53, 31], [66, 36], [76, 43], [81, 53], [75, 62], [62, 65], [49, 61], [38, 57], [29, 51], [27, 44], [31, 39]],
    [[35, 55], [33, 70], [30, 82], [36, 84]], [[48, 61], [48, 74], [46, 83], [52, 84]],
    [[67, 63], [70, 76], [68, 84], [74, 84]], [[77, 58], [82, 69], [84, 80], [89, 81]],
    [[27, 42], [19, 46], [13, 44]], [[77, 44], [86, 40], [91, 43]]
  ],
  gemini: [
    [[29, 18], [24, 22], [25, 31], [30, 38], [28, 50], [29, 68], [24, 82], [34, 84], [40, 72], [38, 54], [41, 42], [36, 34], [37, 25], [29, 18]],
    [[30, 40], [20, 46], [14, 43]], [[30, 41], [39, 46], [45, 43]], [[29, 26], [37, 27]],
    [[67, 17], [75, 21], [76, 31], [71, 39], [74, 51], [72, 69], [78, 82], [68, 84], [61, 72], [63, 54], [59, 42], [64, 34], [61, 24], [67, 17]],
    [[72, 40], [62, 45], [55, 42]], [[72, 41], [81, 46], [87, 43]], [[64, 25], [72, 26]],
    [[38, 53], [50, 55], [62, 53]], [[39, 70], [50, 73], [62, 70]]
  ],
  cancer: [
    [[50, 40], [43, 31], [34, 27], [25, 30], [23, 38], [31, 43], [40, 42], [50, 40], [60, 42], [69, 43], [77, 38], [75, 30], [66, 27], [57, 31], [50, 40]],
    [[25, 34], [17, 25], [10, 23], [8, 17], [15, 15], [23, 21]], [[75, 34], [83, 25], [90, 23], [92, 17], [85, 15], [77, 21]],
    [[31, 43], [24, 51], [17, 59], [11, 61], [9, 67], [18, 68], [27, 61]],
    [[41, 43], [37, 54], [31, 65], [26, 72], [29, 77], [36, 74], [41, 64]],
    [[59, 43], [63, 54], [69, 65], [74, 72], [71, 77], [64, 74], [59, 64]],
    [[69, 43], [76, 51], [83, 59], [89, 61], [91, 67], [82, 68], [73, 61]],
    [[44, 41], [48, 37], [52, 41]], [[56, 41], [52, 37], [48, 41]]
  ],
  leo: [
    [[24, 42], [18, 35], [20, 26], [29, 20], [39, 22], [45, 29], [40, 38], [31, 43], [24, 42]],
    [[28, 23], [21, 17], [14, 19], [19, 27]], [[39, 23], [44, 16], [52, 14], [57, 19]],
    [[31, 43], [42, 38], [55, 36], [68, 39], [78, 47], [81, 57], [73, 63], [60, 62], [47, 58], [37, 52], [31, 43]],
    [[41, 48], [38, 65], [32, 78], [38, 81], [46, 67]], [[55, 58], [56, 72], [53, 81], [59, 83]],
    [[69, 60], [72, 73], [69, 82], [76, 82]], [[77, 58], [84, 68], [88, 76], [93, 73]],
    [[76, 45], [82, 34], [90, 31], [86, 38], [92, 39], [97, 34]]
  ],
  virgo: [
    [[48, 20], [41, 14], [34, 16], [31, 23], [37, 29], [45, 30], [51, 25], [48, 20]],
    [[45, 30], [40, 40], [42, 53], [37, 68], [32, 82], [39, 85], [47, 72], [51, 58], [58, 53], [65, 57], [68, 69], [73, 83], [81, 81]],
    [[42, 37], [34, 43], [27, 51], [31, 55], [39, 49]], [[47, 39], [55, 42], [62, 39]],
    [[41, 50], [50, 53], [57, 49]], [[52, 58], [50, 70], [55, 80]],
    [[63, 56], [72, 47], [80, 42], [84, 45], [78, 51], [70, 54]],
    [[72, 47], [77, 37], [85, 30], [89, 33], [83, 39]]
  ],
  libra: [
    [[50, 18], [50, 30], [27, 30], [73, 30]], [[27, 30], [18, 53], [36, 53], [27, 30]],
    [[73, 30], [64, 53], [82, 53], [73, 30]], [[18, 54], [27, 59], [36, 54]], [[64, 54], [73, 59], [82, 54]],
    [[50, 30], [50, 71], [39, 78], [61, 78], [50, 71]], [[36, 84], [64, 84], [61, 78]],
    [[50, 18], [46, 22], [50, 26], [54, 22], [50, 18]]
  ],
  scorpio: [
    [[18, 39], [13, 32], [15, 24], [21, 29], [25, 39], [32, 32], [39, 41], [46, 34], [53, 43], [60, 37], [67, 46], [66, 56], [58, 61], [50, 57], [43, 66], [38, 77], [30, 82], [24, 78], [31, 72], [41, 69], [50, 72], [60, 68], [69, 72], [77, 68], [84, 59], [82, 51], [76, 55]],
    [[24, 43], [15, 48], [10, 57], [17, 62], [27, 56]], [[36, 45], [32, 54], [39, 61]],
    [[49, 47], [46, 56], [53, 62]], [[63, 48], [67, 57], [62, 63]],
    [[69, 72], [78, 78], [86, 74], [89, 66], [85, 61]], [[78, 78], [84, 84], [91, 82]]
  ],
  sagittarius: [
    [[23, 69], [34, 61], [46, 59], [58, 63], [68, 72], [75, 81], [67, 84], [56, 77], [46, 73], [36, 81], [26, 79], [23, 69]],
    [[39, 63], [35, 52], [39, 42], [49, 37], [58, 42], [60, 51], [54, 59], [46, 61]],
    [[47, 39], [42, 31], [46, 25], [52, 32], [59, 26], [60, 34], [54, 40]],
    [[55, 43], [68, 31], [80, 19], [89, 12]], [[74, 25], [89, 12], [85, 29]],
    [[37, 50], [27, 43], [20, 45], [27, 51]], [[34, 66], [29, 76], [25, 82]],
    [[48, 72], [48, 84], [44, 88]], [[62, 71], [69, 84], [75, 85]]
  ],
  capricorn: [
    [[19, 43], [27, 34], [39, 30], [50, 33], [59, 41], [67, 49], [75, 48], [82, 41], [86, 33], [92, 35], [90, 44], [83, 51], [74, 54]],
    [[19, 43], [15, 34], [12, 26], [17, 22], [23, 30], [27, 34]],
    [[19, 43], [22, 54], [32, 61], [43, 60], [51, 55], [59, 57], [64, 65], [62, 73], [69, 79], [79, 79], [86, 73], [82, 67], [75, 70], [69, 65], [71, 57], [74, 54]],
    [[32, 59], [31, 72], [27, 83], [33, 85], [39, 73]], [[46, 59], [47, 72], [44, 83], [50, 85]],
    [[57, 57], [58, 67], [56, 76]], [[23, 50], [15, 56], [13, 63]]
  ],
  aquarius: [
    [[39, 17], [45, 12], [53, 14], [58, 21], [55, 29], [48, 32], [40, 29], [39, 17]],
    [[43, 31], [37, 39], [34, 51], [41, 59], [50, 55], [60, 58], [67, 50], [64, 38], [55, 31]],
    [[37, 39], [27, 34], [18, 37]], [[64, 39], [74, 32], [83, 34]],
    [[27, 34], [20, 27], [14, 29], [20, 35]], [[74, 32], [81, 24], [88, 27], [82, 34]],
    [[36, 52], [27, 63], [22, 75], [28, 79], [36, 70]], [[50, 56], [49, 70], [45, 83], [51, 85]],
    [[62, 55], [67, 69], [75, 81], [81, 78]],
    [[24, 71], [33, 76], [41, 70], [49, 76], [58, 71], [67, 76], [77, 70], [86, 74]],
    [[18, 82], [27, 87], [36, 81], [45, 87], [55, 81], [65, 86], [76, 80], [84, 84]]
  ],
  pisces: [
    [[18, 31], [24, 23], [34, 21], [43, 26], [46, 35], [41, 44], [31, 49], [22, 46], [17, 39], [18, 31]],
    [[82, 69], [76, 77], [66, 79], [57, 74], [54, 65], [59, 56], [69, 51], [78, 54], [83, 61], [82, 69]],
    [[43, 35], [50, 42], [57, 49], [59, 56]], [[41, 44], [49, 48], [54, 52]],
    [[22, 46], [15, 52], [11, 60], [17, 63], [23, 57]], [[78, 54], [85, 48], [90, 40], [84, 37], [79, 43]],
    [[30, 30], [36, 34], [30, 39]], [[70, 61], [64, 66], [70, 71]]
  ]
};

function zodiacAnimal(signId) {
  const sign = zodiacSigns.find(item => item.id === signId);
  const lines = zodiacFigureLines[signId] || [];
  const seenStars = new Set();
  let starIndex = 0;
  const lineArt = lines.map(points => {
    const coordinates = points.map(([x, y]) => `${x},${y}`).join(" ");
    const stars = points.filter(([x, y]) => {
      const key = `${x},${y}`;
      if (seenStars.has(key)) return false;
      seenStars.add(key);
      return true;
    }).map(([x, y]) => {
      const bright = starIndex++ % 5 === 0;
      return `<circle class="animal-star${bright ? " is-bright" : ""}" cx="${x}" cy="${y}" r="${bright ? 2 : 1.35}" />`;
    }).join("");
    return `<polyline class="animal-constellation-line" points="${coordinates}" />${stars}`;
  }).join("");

  return `<svg class="zodiac-animal" viewBox="0 0 100 100" role="img" aria-label="Rasi ${sign?.name || "bintang"}">${lineArt}</svg>`;
}

const zodiacGrid = document.getElementById("zodiac-grid");

function constellationLines(sign) {
  return sign.lines.map(([from, to]) => {
    const start = sign.stars[from];
    const end = sign.stars[to];
    return `<line x1="${start.x}" y1="${start.y}" x2="${end.x}" y2="${end.y}" />`;
  }).join("");
}

function constellationStars(sign, scale = 1) {
  return sign.stars.map(star => {
    const radius = Math.max(1.15, star.r * scale);
    return `<circle cx="${star.x}" cy="${star.y}" r="${radius}" class="zodiac-star${star.bright ? " is-bright" : ""}" />`;
  }).join("");
}

function constellationBursts(sign) {
  return sign.stars.filter(star => star.bright).map(star => `
    <g class="zodiac-burst">
      <line x1="${star.x - 5.5}" y1="${star.y}" x2="${star.x + 5.5}" y2="${star.y}" />
      <line x1="${star.x}" y1="${star.y - 5.5}" x2="${star.x}" y2="${star.y + 5.5}" />
    </g>
  `).join("");
}

function skyDust(seed) {
  let value = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 1);
  return Array.from({ length: 20 }, () => {
    value = (value * 16807) % 2147483647;
    const x = 8 + (value % 84);
    value = (value * 16807) % 2147483647;
    const y = 8 + (value % 84);
    value = (value * 16807) % 2147483647;
    const r = 0.35 + (value % 8) / 16;
    return `<circle class="zodiac-dust" cx="${x}" cy="${y}" r="${r}" />`;
  }).join("");
}

const zodiacDividers = Array.from({ length: 12 }, (_, index) => {
  const angle = (index * 30 - 90) * Math.PI / 180;
  const x = 50 + Math.cos(angle) * 48;
  const y = 50 + Math.sin(angle) * 48;
  return `<line x1="50" y1="50" x2="${x.toFixed(2)}" y2="${y.toFixed(2)}" />`;
}).join("");

zodiacGrid.innerHTML = `
  <div class="zodiac-wheel" aria-label="Roda 12 rasi bintang">
    <svg class="zodiac-wheel-lines" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="48" />
      <circle cx="50" cy="50" r="35" />
      <circle cx="50" cy="50" r="23" />
      ${zodiacDividers}
    </svg>
    <div class="zodiac-wheel-center" aria-hidden="true"><span>✦</span></div>
    <div class="zodiac-orbit">
      ${zodiacSigns.map((sign, index) => {
        const angle = (index * 30 - 90) * Math.PI / 180;
        const starX = (50 + Math.cos(angle) * 37).toFixed(2);
        const starY = (50 + Math.sin(angle) * 37).toFixed(2);
        const glyphX = (50 + Math.cos(angle) * 22).toFixed(2);
        const glyphY = (50 + Math.sin(angle) * 22).toFixed(2);
        const visual = zodiacVisuals[sign.id];
        return `
          <button class="zodiac-option" type="button" data-zodiac="${sign.id}" aria-label="Pilih ${sign.name}" style="left:${starX}%;top:${starY}%">
            <svg class="zodiac-thumb" viewBox="0 0 100 100" aria-hidden="true">${constellationLines(sign)}${constellationStars(sign, 0.72)}</svg>
          </button>
          <span class="zodiac-glyph" aria-hidden="true" style="left:${glyphX}%;top:${glyphY}%">${visual.symbol}</span>
        `;
      }).join("")}
    </div>
    <div class="zodiac-center-preview" hidden></div>
  </div>
  <button class="zodiac-back" type="button" hidden>← Semua rasi</button>
`;

const zodiacWheel = zodiacGrid.querySelector(".zodiac-wheel");
const zodiacCenter = zodiacGrid.querySelector(".zodiac-center-preview");
const zodiacBack = zodiacGrid.querySelector(".zodiac-back");

function openZodiac(button) {
  const sign = zodiacSigns.find(item => item.id === button.dataset.zodiac);
  if (!sign) return;
  const visual = zodiacVisuals[sign.id];

  // posisi bintang yang diklik (saat ini) relatif ke pusat roda
  const wheelRect = zodiacWheel.getBoundingClientRect();
  const btnRect = button.getBoundingClientRect();
  const size = wheelRect.width * 0.46;
  const dx = (btnRect.left + btnRect.width / 2) - (wheelRect.left + wheelRect.width / 2);
  const dy = (btnRect.top + btnRect.height / 2) - (wheelRect.top + wheelRect.height / 2);

  zodiacCenter.classList.add("show-animal");
  zodiacCenter.style.setProperty("--fx", `${(dx / size) * 100}%`);
  zodiacCenter.style.setProperty("--fy", `${(dy / size) * 100}%`);
  zodiacCenter.innerHTML = `
    ${zodiacAnimal(sign.id)}
    <span class="zodiac-center-name">${sign.name}</span>
  `;
  zodiacCenter.hidden = false;
  // ulangi animasi terbang ke tengah
  zodiacCenter.style.animation = "none";
  void zodiacCenter.offsetWidth;
  zodiacCenter.style.animation = "";

  zodiacWheel.classList.add("has-selection");
  zodiacBack.hidden = false;
  zodiacBack.focus();
}

function closeZodiac() {
  zodiacCenter.hidden = true;
  zodiacCenter.classList.remove("show-animal");
  zodiacWheel.classList.remove("has-selection");
  zodiacBack.hidden = true;
  zodiacGrid.querySelector(".zodiac-option")?.focus();
}

zodiacGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-zodiac]");
  if (button) return openZodiac(button);
  if (event.target.closest(".zodiac-back, .zodiac-center-preview")) closeZodiac();
});

const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const modalBanner = document.getElementById("modal-banner");
const modalEmoji = document.getElementById("modal-emoji");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalTags = document.getElementById("modal-tags");

const translations = {
  id: {
    metaDescription: "Portofolio Moh Eka Prastiya, siswa kelas XRPL 4 SMK Krian 1.",
    pageTitle: "Portofolio — Moh Eka Prastiya",
    navAbout: "Tentang Saya",
    navSkills: "Keahlian",
    navProjects: "Proyek",
    navAchievements: "Prestasi",
    navContact: "Kontak",
    profileAlt: "Foto profil Moh Eka Prastiya",
    schoolName: "SMK Krian 1",
    heroEyebrow: "SISWA PPLG · KELAS XRPL 4",
    heroGreeting: "Halo, saya",
    rolePrefix: "Fokus belajar:",
    heroDescription: "Selamat datang di portofolio pribadi saya. Di sini, saya berbagi sedikit tentang diri saya, hal-hal yang saya sukai, dan karya yang saya buat selama belajar.",
    viewWork: "Lihat karya saya",
    contactMe: "Hubungi saya",
    aboutEyebrow: "SEKILAS TENTANG SAYA",
    aboutTitle: "Tentang Saya",
    highlightClass: "Jurusan PPLG",
    highlightAbsen: "Nomor Absen",
    highlightHome: "Desa Becirongengor",
    highlightHobby: "Hobi Olahraga",
    aboutParagraph1: "Nama saya Moh Eka Prastiya. Saya adalah siswa SMK Krian 1 di kelas XRPL 4 dengan nomor absen 10. Saya tinggal di Desa Becirongengor, Wonoayu, dekat dengan teman sekelas saya, Irfan dan Riyan.",
    aboutParagraph2: "Saya ***** bermain voli. Sebelumnya saya bersekolah di SMPN 2 Wonoayu. Sekolah mengajarkan saya untuk mencoba hal baru, bekerja sama dengan teman, dan terus berusaha.",
    aboutParagraph3: "Saya sedang belajar pengembangan perangkat lunak dan gim. Saya ***** membuat situs web dan ingin meningkatkan kemampuan HTML, CSS, dan JavaScript. Portofolio ini menjadi tempat saya berbagi karya dan hal-hal yang saya pelajari.",
    eduNow: "Sekarang · SMK",
    eduSmkDesc: "Kompetensi Keahlian Pengembangan Perangkat Lunak dan Gim (PPLG) — Kelas XRPL 4.",
    eduPrev: "Alumni · SMP",
    eduSmpDesc: "Menyelesaikan pendidikan menengah pertama serta aktif dalam kegiatan olahraga voli dan kerja kelompok.",
    skillsEyebrow: "KEMAMPUAN BELAJAR",
    skillsTitle: "Keahlian Belajar",
    skillsIntro: "Kemampuan yang membantu saya",
    skillsSubIntro: "memahami materi dengan lebih baik.",
    projectsEyebrow: "KARYA SAYA",
    projectsTitle: "Proyek Pilihan",
    filterAll: "Semua",
    filterWeb: "Desain Web",
    projectSearchLabel: "Cari proyek",
    projectSearchPlaceholder: "Cari proyek...",
    projectNoResults: "Tidak ada proyek yang cocok.",
    viewDetails: "Lihat detail",
    achievementsEyebrow: "PRESTASI SAYA",
    achievementsTitle: "Prestasi & Sertifikat",
    achievementsIntro: "Kumpulan pencapaian",
    learningJourney: "dalam perjalanan belajar saya.",
    contactEyebrow: "PUNYA IDE?",
    contactTitle: "Mari berbincang",
    contactDescription: "Saya senang berbagi ide, belajar bersama, atau sekadar menyapa.",
    formNameLabel: "Nama Kamu",
    formNamePlaceholder: "Masukkan nama...",
    formMsgLabel: "Pesan",
    formMsgPlaceholder: "Tulis pesan atau ajakan kolaborasi...",
    sendEmail: "Kirim pesan",
    footerNote: "Terus belajar dan berkarya.",
    discussProject: "Diskusikan proyek ini",
    skillUnderstand: "Mudah Memahami Materi",
    skillUnderstandDesc: "Mampu menangkap penjelasan dan memahami inti materi dengan cukup cepat.",
    skillPractice: "Belajar dengan Praktik",
    skillPracticeDesc: "Lebih mudah memahami materi ketika langsung mencoba dan mempraktikkannya.",
    skillLogic: "Berpikir Logis",
    skillLogicDesc: "Mampu memahami hubungan antarbagian dan mencari solusi secara bertahap.",
    skillMemory: "Mengingat Materi",
    skillMemoryDesc: "Dapat mengingat materi yang sudah dipelajari terutama setelah melakukan latihan.",
    skillFocus: "Fokus Saat Belajar",
    skillFocusDesc: "Berusaha menjaga fokus agar dapat memahami materi dengan lebih maksimal.",
    skillDiscuss: "Bertanya & Berdiskusi",
    skillDiscussDesc: "Mau bertanya dan berdiskusi ketika ada materi yang belum dipahami.",
    projectCategoryGrowing: "UI/UX · APLIKASI",
    projectGrowingTitle: "Growing Space",
    projectGrowingDesc: "Aplikasi sederhana untuk membangun kebiasaan baik dan memantau kemajuan harian.",
    projectCategoryGallery: "DESAIN WEB · HALAMAN UTAMA",
    projectGalleryTitle: "Creative Gallery",
    projectGalleryDesc: "Ide halaman web untuk berbagi karya kreatif dari komunitas lokal.",
    projectCategoryReading: "WEB · RESPONSIF",
    projectReadingTitle: "Reading Break",
    projectReadingDesc: "Situs buku dengan desain sederhana yang nyaman digunakan di berbagai perangkat.",
    achievementPhoto1: "Foto prestasi 01",
    achievementCertificate: "Sertifikat kursus Introduction to HTML",
    achievementCertificateAlt: "Sertifikat kursus Introduction to HTML dari SoloLearn",
    achievementPhoto2: "Foto prestasi 02",
    achievementPhoto3: "Foto prestasi 03",
    achievementPhoto4: "Foto prestasi 04",
    achievementPlaceholder: "Slot sertifikat atau dokumentasi lomba",
    contactLocation: "Desa Becirongengor, Wonoayu, Sidoarjo",
    mascotLabel: "Ajak maskot bermain",
    mascotHint: "Klik aku! ✨",
    instagramLabel: "Buka profil Instagram @llleonardo_d_cprio",
    mascotMessages: ["Hai! Senang bertemu! ✨", "Yuk, terus berkarya! 🚀", "Kamu keren banget! ⭐", "Klik lagi, ada kejutan! 🎉"],
    mailToast: "Membuka aplikasi email..."
  },

  en: {
    metaDescription: "Moh Eka Prastiya’s portfolio, a student in XRPL 4 at SMK Krian 1.",
    pageTitle: "Portfolio — Moh Eka Prastiya",
    navAbout: "About Me",
    navSkills: "Skills",
    navProjects: "Projects",
    navAchievements: "Achievements",
    navContact: "Contact",
    profileAlt: "Moh Eka Prastiya’s profile photo",
    schoolName: "Krian 1 Vocational High School",
    heroEyebrow: "PPLG STUDENT · XRPL 4 CLASS",
    heroGreeting: "Hello, I’m",
    rolePrefix: "Learning focus:",
    heroDescription: "Welcome to my personal portfolio. Here, I share a little about myself, the things I enjoy, and the work I create while learning.",
    viewWork: "View my work",
    contactMe: "Get in touch",
    aboutEyebrow: "A LITTLE ABOUT ME",
    aboutTitle: "About Me",
    highlightClass: "Software & Game Dev",
    highlightAbsen: "Student Number",
    highlightHome: "Becirongengor Village",
    highlightHobby: "Volleyball Hobby",
    aboutParagraph1: "My name is Moh Eka Prastiya. I am a student at Krian 1 Vocational High School in class XRPL 4, with student number 10.",
    aboutParagraph2: "I enjoy playing volleyball. I previously studied at SMPN 2 Wonoayu. School has taught me to try new things, work with friends, and keep doing my best.",
    aboutParagraph3: "I am learning software and game development. I enjoy making websites and want to improve my HTML, CSS, and JavaScript skills.",
    eduNow: "Present · Vocational High",
    eduSmkDesc: "Software and Game Development Department (PPLG) — XRPL 4 Class.",
    eduPrev: "Alumni · Junior High",
    eduSmpDesc: "Completed junior high school education while actively participating in volleyball and team projects.",
    skillsEyebrow: "LEARNING ABILITIES",
    skillsTitle: "Learning Skills",
    skillsIntro: "Abilities that help me",
    skillsSubIntro: "understand lessons better.",
    projectsEyebrow: "MY WORK",
    projectsTitle: "Selected Projects",
    filterAll: "All",
    filterWeb: "Web Design",
    projectSearchLabel: "Search projects",
    projectSearchPlaceholder: "Search projects...",
    projectNoResults: "No matching projects found.",
    viewDetails: "View details",
    achievementsEyebrow: "MY ACHIEVEMENTS",
    achievementsTitle: "Achievements & Certificates",
    achievementsIntro: "A collection of milestones",
    learningJourney: "from my learning journey.",
    contactEyebrow: "HAVE AN IDEA?",
    contactTitle: "Let’s talk",
    contactDescription: "I enjoy sharing ideas, learning together, or simply saying hello.",
    formNameLabel: "Your Name",
    formNamePlaceholder: "Enter your name...",
    formMsgLabel: "Message",
    formMsgPlaceholder: "Write a message or collaboration idea...",
    sendEmail: "Send message",
    footerNote: "Keep learning and creating.",
    discussProject: "Discuss this project",
    skillUnderstand: "Understanding Lessons",
    skillUnderstandDesc: "I can follow explanations and understand the key ideas fairly quickly.",
    skillPractice: "Learning by Practicing",
    skillPracticeDesc: "I understand lessons more easily when I try them out and practice.",
    skillLogic: "Logical Thinking",
    skillLogicDesc: "I can understand how things connect and work toward solutions step by step.",
    skillMemory: "Remembering Lessons",
    skillMemoryDesc: "I can remember what I have learned, especially after practicing.",
    skillFocus: "Staying Focused",
    skillFocusDesc: "I work on staying focused so I can understand lessons more effectively.",
    skillDiscuss: "Asking & Discussing",
    skillDiscussDesc: "I am willing to ask questions and discuss topics I do not understand yet.",
    projectCategoryGrowing: "UI/UX · APPLICATION",
    projectGrowingTitle: "Growing Space",
    projectGrowingDesc: "A simple app concept for building good habits and tracking daily progress.",
    projectCategoryGallery: "WEB DESIGN · LANDING PAGE",
    projectGalleryTitle: "Creative Gallery",
    projectGalleryDesc: "A web page concept for sharing creative work from the local community.",
    projectCategoryReading: "WEB · RESPONSIVE",
    projectReadingTitle: "Reading Break",
    projectReadingDesc: "A simple book website designed to feel comfortable on different devices.",
    achievementPhoto1: "Achievement photo 01",
    achievementCertificate: "Introduction to HTML course certificate",
    achievementCertificateAlt: "SoloLearn Introduction to HTML course certificate",
    achievementPhoto2: "Achievement photo 02",
    achievementPhoto3: "Achievement photo 03",
    achievementPhoto4: "Achievement photo 04",
    achievementPlaceholder: "Certificate or competition photo slot",
    contactLocation: "Becirongengor Village, Wonoayu, Sidoarjo",
    mascotLabel: "Play with the mascot",
    mascotHint: "Tap me! ✨",
    instagramLabel: "Open Instagram profile @llleonardo_d_cprio",
    mascotMessages: ["Hi! Great to see you! ✨", "Keep creating! 🚀", "You are awesome! ⭐", "Tap again for a surprise! 🎉"],
    mailToast: "Opening your email app..."
  }
};


const roleWords = {
  id: [
    "Memahami Materi",
    "Belajar dengan Praktik",
    "Pengembangan Web",
    "Desain UI/UX"
  ],

  en: [
    "Understanding Lessons",
    "Learning by Practice",
    "Web Development",
    "UI/UX Design"
  ]
};


const projectDetails = {
  growing: {
    emoji: "🪴",
    bg: "linear-gradient(135deg, #fbe8de, #f5d8c8)",
    title: "Growing Space",
    tags: ["Figma", "UI/UX Design", "Prototyping"],
    id: {
      category: "UI/UX · APLIKASI",
      desc: "Growing Space adalah konsep aplikasi untuk membantu pelajar membangun kebiasaan baik, mengatur target, dan memantau perkembangan harian."
    },
    en: {
      category: "UI/UX · APPLICATION",
      desc: "Growing Space is an app concept designed to help students build good habits, organize goals, and track daily progress."
    }
  },

  gallery: {
    emoji: "🎨",
    bg: "linear-gradient(135deg, #eee8f8, #e0d7f2)",
    title: "Creative Gallery",
    tags: ["HTML5", "CSS", "JavaScript", "UI Design"],
    id: {
      category: "DESAIN WEB",
      desc: "Creative Gallery adalah konsep halaman web untuk menampilkan berbagai karya kreatif dengan tampilan sederhana, bersih, dan mudah digunakan."
    },
    en: {
      category: "WEB DESIGN",
      desc: "Creative Gallery is a web page concept for displaying creative works with a clean, simple, and user-friendly interface."
    }
  },

  reading: {
    emoji: "📚",
    bg: "linear-gradient(135deg, #e1f1e8, #cfe7da)",
    title: "Reading Break",
    tags: ["HTML5", "Responsive CSS", "Typography"],
    id: {
      category: "WEB · RESPONSIF",
      desc: "Reading Break adalah konsep situs buku dengan desain sederhana yang nyaman digunakan pada komputer maupun perangkat mobile."
    },
    en: {
      category: "WEB · RESPONSIVE",
      desc: "Reading Break is a simple book website concept designed to provide a comfortable experience on desktop and mobile devices."
    }
  }
};


// MENU MOBILE

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// THEME

function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  localStorage.setItem("portfolio-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀" : "☾";
}

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
  setTheme(newTheme);
});


// TYPEWRITER

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeWriter() {
  const lang = document.documentElement.lang === "en" ? "en" : "id";
  const words = roleWords[lang];
  const word = words[wordIndex % words.length];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typewriterEl.textContent = word.substring(0, charIndex);

  let delay = deleting ? 45 : 90;

  if (!deleting && charIndex === word.length) {
    delay = 1600;
    deleting = true;
  }

  if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex++;
    delay = 300;
  }

  setTimeout(typeWriter, delay);
}

typeWriter();


// LANGUAGE

function setLanguage(language) {
  const words = translations[language];

  document.documentElement.lang = language;
  localStorage.setItem("portfolio-lang", language);

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (words[key]) {
      if (element.matches('meta[name="description"]')) {
        element.content = words[key];
      } else {
        element.textContent = words[key];
      }
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach(element => {
    const key = element.dataset.i18nAria;
    if (words[key]) element.setAttribute("aria-label", words[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    const key = element.dataset.i18nAlt;
    if (words[key]) element.alt = words[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    if (words[key]) element.placeholder = words[key];
  });

  languageToggle.textContent = language === "id" ? "EN" : "ID";
}

const savedLanguage = localStorage.getItem("portfolio-lang") || "id";
setLanguage(savedLanguage);

languageToggle.addEventListener("click", () => {
  const current = document.documentElement.lang;
  setLanguage(current === "id" ? "en" : "id");
});


// MASCOT PLAY
const mascot = document.getElementById("mascot");
const mascotBubble = document.getElementById("mascot-bubble");
const mascotLevel = document.getElementById("mascot-level");
const mascotBondFill = document.getElementById("mascot-bond-fill");
let mascotMessageIndex = -1;
let mascotResetTimer;
let mascotHoldTimer;
let longPressTriggered = false;
let lastMascotTap = 0;
let mascotXp = Number(localStorage.getItem("portfolio-mascot-xp")) || 0;
let mascotEvolutionLevel = 0;

function evolveMascot(level, animate = false) {
  const hue = (level * 137.508) % 360;
  const shape = (level * 7) % 6;
  const cornerSets = [
    "42% 46% 45% 40%",
    "50% 38% 48% 42%",
    "38% 50% 40% 48%",
    "46% 42% 52% 38%",
    "40% 48% 42% 50%",
    "52% 40% 38% 46%"
  ];
  const crowns = ["✦", "♛", "✧", "♔", "★", "❋", "✺", "♕"];
  const orbitSymbols = ["✦", "✧", "♥", "★", "❋", "♡", "✺", "✷"];
  const previousLevel = mascotEvolutionLevel;
  const forms = ["sprout", "comet", "crystal", "guardian", "dream", "star"];
  const form = forms[level % forms.length];

  mascotEvolutionLevel = level;
  mascot.dataset.evolution = String(level);
  mascot.dataset.form = form;
  mascot.style.setProperty("--evo-hue", `${hue.toFixed(2)}deg`);
  mascot.style.setProperty("--evo-shape", cornerSets[shape]);
  mascot.style.setProperty("--evo-orbit-speed", `${Math.max(3, 12 - (level % 10) * 0.8)}s`);
  mascot.style.setProperty("--evo-glow", `hsl(${hue.toFixed(2)} 100% 68%)`);

  const crown = mascot.querySelector(".mascot-crown");
  if (crown) crown.textContent = crowns[(level - 1) % crowns.length];

  mascot.querySelectorAll(".mascot-orbit span").forEach((symbol, index) => {
    symbol.textContent = orbitSymbols[(level + index * 3) % orbitSymbols.length];
  });

  if (animate && previousLevel && level !== previousLevel) {
    mascot.classList.remove("is-evolving");
    void mascot.offsetWidth;
    mascot.classList.add("is-evolving");
    window.setTimeout(() => mascot.classList.remove("is-evolving"), 1100);
  }
}

function updateMascotBond(points = 0) {
  const previousLevel = Math.floor(mascotXp / 40) + 1;
  mascotXp += points;
  localStorage.setItem("portfolio-mascot-xp", String(mascotXp));

  const level = Math.floor(mascotXp / 40) + 1;
  const progress = (mascotXp % 40) / 40 * 100;
  const lang = document.documentElement.lang === "en" ? "en" : "id";
  mascotLevel.textContent = `Lv. ${level}`;
  mascotBondFill.style.width = `${progress}%`;
  evolveMascot(level, points > 0);

  if (points > 0 && level > previousLevel) {
    mascot.classList.add("is-level-up", "is-super-happy");
    makeMascotSparkles(true);
    mascotBubble.textContent = lang === "en"
      ? `New form unlocked: ${mascot.dataset.form}! Level ${level}! ✨`
      : `Wujud baru terbuka: ${mascot.dataset.form}! Level ${level}! ✨`;
    window.setTimeout(() => mascot.classList.remove("is-level-up", "is-super-happy"), 1400);
  }
}

updateMascotBond();

// The mascot follows the pointer with its eyes, then looks forward when you leave.
mascot.addEventListener("pointermove", event => {
  if (event.pointerType === "touch") return;

  const bounds = mascot.getBoundingClientRect();
  const lookX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 7;
  const lookY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 6;
  mascot.style.setProperty("--look-x", `${lookX.toFixed(1)}px`);
  mascot.style.setProperty("--look-y", `${lookY.toFixed(1)}px`);
});

mascot.addEventListener("pointerleave", () => {
  mascot.style.setProperty("--look-x", "0px");
  mascot.style.setProperty("--look-y", "0px");
  mascot.classList.remove("is-pressed");
  window.clearTimeout(mascotHoldTimer);
});

mascot.addEventListener("pointerdown", () => {
  mascot.classList.add("is-pressed");
  longPressTriggered = false;
  window.clearTimeout(mascotHoldTimer);
  mascotHoldTimer = window.setTimeout(() => {
    longPressTriggered = true;
    updateMascotBond(12);
    mascot.classList.add("is-super-happy");
    makeMascotSparkles(true);
    mascotBubble.textContent = document.documentElement.lang === "en"
      ? "A super hug! Thanks! 💛"
      : "Pelukan super! Makasih! 💛";
    window.setTimeout(() => mascot.classList.remove("is-super-happy"), 1200);
  }, 650);
});

window.addEventListener("pointerup", () => {
  mascot.classList.remove("is-pressed");
  window.clearTimeout(mascotHoldTimer);
});

function makeMascotSparkles(extra = false) {
  const symbols = extra
    ? ["✦", "♥", "✧", "★", "✨", "♡", "✺", "💛", "✦", "⭐", "♥", "✧"]
    : ["✦", "♥", "✧", "•", "★", "✨", "♡", "✺"];

  symbols.forEach((symbol, index) => {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * index) / symbols.length - Math.PI / 2;
    const distance = 48 + Math.random() * 40;

    particle.className = "mascot-particle";
    particle.textContent = symbol;
    particle.setAttribute("aria-hidden", "true");
    particle.style.setProperty("--particle-x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--particle-y", `${Math.sin(angle) * distance}px`);
    mascot.appendChild(particle);
    window.setTimeout(() => particle.remove(), 850);
  });
}

mascot.addEventListener("click", () => {
  const lang = document.documentElement.lang === "en" ? "en" : "id";
  const messages = translations[lang].mascotMessages;
  mascotMessageIndex = (mascotMessageIndex + 1) % messages.length;
  mascotBubble.textContent = messages[mascotMessageIndex];
  mascot.dataset.mood = String(mascotMessageIndex % 4);

  const now = Date.now();
  const rapidTap = now - lastMascotTap < 1200;
  lastMascotTap = now;
  updateMascotBond(rapidTap ? 12 : 6);
  mascot.classList.toggle("is-combo", rapidTap);
  mascot.classList.remove("is-excited");
  void mascot.offsetWidth;
  mascot.classList.add("is-excited");
  makeMascotSparkles(rapidTap || longPressTriggered);

  if (rapidTap) {
    mascotBubble.textContent = lang === "en" ? "Combo! You’re so quick! ⚡" : "Combo! Cepat banget! ⚡";
  }

  longPressTriggered = false;
  window.clearTimeout(mascotResetTimer);
  mascotResetTimer = window.setTimeout(() => {
    mascot.classList.remove("is-excited", "is-combo");
    mascot.removeAttribute("data-mood");
    mascotBubble.textContent = translations[document.documentElement.lang === "en" ? "en" : "id"].mascotHint;
  }, 2400);
});

// PROJECT FILTER AND SEARCH

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectSearch = document.getElementById("project-search");
const projectEmpty = document.getElementById("project-empty");
let activeProjectFilter = "all";

function updateProjects() {
  const query = projectSearch.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  projectCards.forEach(card => {
    const matchesCategory = activeProjectFilter === "all" ||
      card.dataset.category === activeProjectFilter;
    const matchesSearch = card.textContent.toLocaleLowerCase().includes(query);
    const show = matchesCategory && matchesSearch;

    card.hidden = !show;
    if (show) visibleCount++;
  });

  projectEmpty.hidden = visibleCount > 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeProjectFilter = button.dataset.filter;
    filterButtons.forEach(btn => btn.classList.toggle("is-active", btn === button));
    updateProjects();
  });
});

projectSearch.addEventListener("input", updateProjects);


// PROJECT MODAL

document.querySelectorAll(".project-link").forEach(button => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];
    if (!project) return;

    const lang = document.documentElement.lang === "en" ? "en" : "id";

    modalEmoji.textContent = project.emoji;
    modalBanner.style.background = project.bg;
    modalTitle.textContent = project.title;
    modalCategory.textContent = project[lang].category;
    modalDesc.textContent = project[lang].desc;

    modalTags.innerHTML = "";

    project.tags.forEach(tag => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);

projectModal.addEventListener("click", event => {
  if (event.target === projectModal) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});


// CONTACT FORM

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("sender-name").value.trim();
  const message = document.getElementById("sender-message").value.trim();

  if (!name || !message) {
    return;
  }

  const subject = encodeURIComponent(`Pesan dari ${name}`);
  const body = encodeURIComponent(message);

  window.location.href = `mailto:ekaprastya2021@gmail.com?subject=${subject}&body=${body}`;

  const lang = document.documentElement.lang === "en" ? "en" : "id";
  showToast(translations[lang].mailToast);
});


// TOAST

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");

  setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 3000);
}


// SCROLL

function updateScroll() {
  const scrollTop = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

  scrollProgress.style.width = `${progress}%`;
  backToTop.classList.toggle("show", scrollTop > 500);
}

window.addEventListener("scroll", updateScroll, { passive: true });

updateScroll();


// BACK TO TOP

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(element => {
  revealObserver.observe(element);
});


// ACTIVE NAV

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-item");

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(item => {
          item.classList.remove("active");

          if (item.getAttribute("href") === `#${entry.target.id}`) {
            item.classList.add("active");
          }
        });
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach(section => {
  sectionObserver.observe(section);
});


// YEAR

document.getElementById("current-year").textContent = new Date().getFullYear();