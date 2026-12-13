/* =========================================================================
   3. INLINE SVG ICONS & PLACEHOLDER ILLUSTRATIONS (ZERO EXTERNAL IMAGES)
   ========================================================================= */
const ICONS = {
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>`,
  services: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>`,
  projects: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 15v-3"/><path d="M12 15V9"/><path d="M17 15v-5"/></svg>`,
  about: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  emergency: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  report: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`,
  clearance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 4v5c0 5-3.5 8.5-7 9-3.5-.5-7-4-7-9V7l7-4z"/></svg>`,
  chevron: `<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  search: `<svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  pin: `<svg class="map-pin-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  up: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>`,
  download: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  share: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  printer: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  seal: `<svg viewBox="0 0 100 100" aria-label="Barangay Poblacion Seal"><circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#fcd116" stroke-width="4"/><circle cx="50" cy="50" r="39" fill="#0038a8" stroke="#ffffff" stroke-width="1.5"/><path d="M50 16 L80 50 L50 84 L20 50 Z" fill="#ce1126" opacity="0.22"/><circle cx="50" cy="46" r="14" fill="#fcd116"/><path d="M30 68 Q50 56 70 68" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/><text x="50" y="50" text-anchor="middle" fill="#00287a" font-size="11" font-weight="800" font-family="sans-serif">BP</text><text x="50" y="83" text-anchor="middle" fill="#ffffff" font-size="7.5" font-weight="700" font-family="sans-serif">POBLACION</text></svg>`,
  avatar: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="23" r="11" fill="#0038a8" opacity="0.75"/><path d="M14 54c1.5-10 9-16 18-16s16.5 6 18 16" fill="#0038a8" opacity="0.65"/></svg>`
};

/* =========================================================================
   3B. SELF-CONTAINED ISO/IEC 18004 QR CODE GENERATOR (ZERO EXTERNAL API)
   Byte Mode · Error Correction Level M · Versions 1–14 (up to 458 UTF-8 bytes)
   ========================================================================= */
const QR_GEN = (function () {
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGalois() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const res = new Uint8Array(ecCount);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ res[0];
      for (let j = 0; j < ecCount - 1; j++) {
        res[j] = res[j + 1] ^ gfMul(gen[j + 1], factor);
      }
      res[ecCount - 1] = gfMul(gen[ecCount], factor);
    }
    return res;
  }

  /* ISO/IEC 18004 Level M RS block specs for versions 1..14: [ecPerBlock, [[count, dataCw], ...]] */
  const VER_M = [
    null,
    [10, [[1, 16]]],
    [16, [[1, 28]]],
    [26, [[1, 44]]],
    [18, [[2, 32]]],
    [24, [[2, 43]]],
    [16, [[4, 27]]],
    [18, [[4, 31]]],
    [22, [[2, 38], [2, 39]]],
    [22, [[3, 36], [2, 37]]],
    [26, [[4, 43], [1, 44]]],
    [30, [[1, 50], [4, 51]]],
    [22, [[6, 36], [2, 37]]],
    [22, [[8, 37], [1, 38]]],
    [24, [[4, 40], [5, 41]]]
  ];

  const ALIGN_CENTERS = [
    [],
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66]
  ];

  function toUtf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return Array.from(new TextEncoder().encode(str));
    }
    const enc = unescape(encodeURIComponent(str));
    const out = [];
    for (let i = 0; i < enc.length; i++) out.push(enc.charCodeAt(i));
    return out;
  }

  function computeFormatBits(mask) {
    /* Level M = 00 */
    const data = (0 << 3) | mask;
    let rem = data << 10;
    for (let i = 14; i >= 10; i--) {
      if (rem & (1 << i)) rem ^= 0x537 << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function computeVersionBits(ver) {
    let rem = ver << 12;
    for (let i = 17; i >= 12; i--) {
      if (rem & (1 << i)) rem ^= 0x1f25 << (i - 12);
    }
    return (ver << 12) | rem;
  }

  function encodeMatrix(text) {
    const bytes = toUtf8Bytes(String(text || ""));
    let ver = 0;
    let totalDataCw = 0;
    for (let v = 1; v < VER_M.length; v++) {
      const groups = VER_M[v][1];
      const capCw = groups.reduce((acc, g) => acc + g[0] * g[1], 0);
      const headerBits = v < 10 ? 12 : 20;
      if (bytes.length * 8 + headerBits <= capCw * 8) {
        ver = v;
        totalDataCw = capCw;
        break;
      }
    }
    if (!ver) {
      /* Trim extremely long URLs gracefully to fit version 14 */
      return encodeMatrix(String(text).slice(0, 440));
    }

    const bits = [];
    function pushBits(val, len) {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    }
    /* Byte mode indicator 0100 */
    pushBits(0b0100, 4);
    pushBits(bytes.length, ver < 10 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    const maxBits = totalDataCw * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCw = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataCw.push(b);
    }
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (dataCw.length < totalDataCw) {
      dataCw.push(padBytes[padIdx % 2]);
      padIdx++;
    }

    /* Split into RS blocks & interleave */
    const ecPerBlock = VER_M[ver][0];
    const groups = VER_M[ver][1];
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let g = 0; g < groups.length; g++) {
      const count = groups[g][0];
      const cwLen = groups[g][1];
      for (let b = 0; b < count; b++) {
        const slice = dataCw.slice(offset, offset + cwLen);
        offset += cwLen;
        dataBlocks.push(slice);
        ecBlocks.push(rsComputeRemainder(slice, ecPerBlock));
      }
    }

    const finalCw = [];
    const maxBlockLen = Math.max.apply(null, dataBlocks.map((b) => b.length));
    for (let i = 0; i < maxBlockLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) finalCw.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        finalCw.push(ecBlocks[b][i]);
      }
    }

    const size = ver * 4 + 17;
    const base = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    function setFunc(r, c, dark) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      base[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    }

    function drawFinder(r0, c0) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inOuter && (onBorder || inCenter));
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    /* Timing patterns */
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    /* Alignment patterns */
    const centers = ALIGN_CENTERS[ver];
    for (let i = 0; i < centers.length; i++) {
      for (let j = 0; j < centers.length; j++) {
        const cr = centers[i];
        const cc = centers[j];
        if (isFunc[cr][cc]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(cr + dr, cc + dc, dist !== 1);
          }
        }
      }
    }

    /* Reserve format info areas & dark module */
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        setFunc(8, i, false);
        setFunc(i, 8, false);
      }
    }
    for (let i = size - 8; i < size; i++) {
      setFunc(8, i, false);
      setFunc(i, 8, false);
    }
    setFunc(size - 8, 8, true);

    /* Version info for version >= 7 */
    if (ver >= 7) {
      const vBits = computeVersionBits(ver);
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >> i) & 1;
        const a = Math.floor(i / 3);
        const b = size - 11 + (i % 3);
        setFunc(a, b, bit === 1);
        setFunc(b, a, bit === 1);
      }
    }

    /* Place data bits in upward/downward zigzag columns */
    let bitIdx = 0;
    const totalBits = finalCw.length * 8;
    let up = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const row = up ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!isFunc[row][c]) {
            let dark = 0;
            if (bitIdx < totalBits) {
              dark = (finalCw[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
            }
            base[row][c] = dark;
            bitIdx++;
          }
        }
      }
      up = !up;
    }

    function maskCond(mask, r, c) {
      switch (mask) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
        case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      }
    }

    function applyFormat(mat, mask) {
      const fmt = computeFormatBits(mask);
      const getBit = (idx) => (fmt >> idx) & 1;
      for (let i = 0; i <= 5; i++) mat[8][i] = getBit(14 - i);
      mat[8][7] = getBit(8);
      mat[8][8] = getBit(7);
      mat[7][8] = getBit(6);
      for (let i = 0; i <= 5; i++) mat[5 - i][8] = getBit(5 - i);
      for (let i = 0; i <= 6; i++) mat[size - 1 - i][8] = getBit(14 - i);
      for (let i = 0; i <= 7; i++) mat[8][size - 8 + i] = getBit(7 - i);
      mat[size - 8][8] = 1;
    }

    function penaltyScore(mat) {
      let score = 0;
      let darkCount = 0;
      for (let r = 0; r < size; r++) {
        let runLen = 1;
        for (let c = 0; c < size; c++) {
          darkCount += mat[r][c];
          if (c > 0) {
            if (mat[r][c] === mat[r][c - 1]) {
              runLen++;
              if (runLen === 5) score += 3;
              else if (runLen > 5) score += 1;
            } else {
              runLen = 1;
            }
          }
        }
      }
      for (let c = 0; c < size; c++) {
        let runLen = 1;
        for (let r = 1; r < size; r++) {
          if (mat[r][c] === mat[r - 1][c]) {
            runLen++;
            if (runLen === 5) score += 3;
            else if (runLen > 5) score += 1;
          } else {
            runLen = 1;
          }
        }
      }
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v = mat[r][c];
          if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) {
            score += 3;
          }
        }
      }
      const pct = (darkCount * 100) / (size * size);
      score += Math.floor(Math.abs(pct - 50) / 5) * 10;
      return score;
    }

    let bestMat = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const mat = Array.from({ length: size }, (_, r) => {
        const row = new Uint8Array(size);
        for (let c = 0; c < size; c++) {
          row[c] = isFunc[r][c] ? base[r][c] : (base[r][c] ^ (maskCond(m, r, c) ? 1 : 0));
        }
        return row;
      });
      applyFormat(mat, m);
      const sc = penaltyScore(mat);
      if (sc < bestScore) {
        bestScore = sc;
        bestMat = mat;
      }
    }
    return bestMat;
  }

  function toSvg(text, label) {
    const mat = encodeMatrix(text);
    const size = mat.length;
    const quiet = 4;
    const full = size + quiet * 2;
    let pathD = "";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (mat[r][c]) {
          pathD += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" width="100%" height="100%" shape-rendering="crispEdges" role="img" aria-label="${escapeHtml(label || "QR Code")}"><rect width="${full}" height="${full}" fill="#ffffff"/><path d="${pathD}" fill="#0f172a"/></svg>`;
  }

  return { encodeMatrix, toSvg };
})();

function projectIllustration(type) {
  if (type === "daycare") {
    return `<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" fill="#eff6ff"/><rect y="140" width="320" height="40" fill="#cbd5e1"/><polygon points="56,88 160,34 264,88" fill="#0038a8"/><rect x="74" y="88" width="172" height="58" fill="#ffffff" stroke="#0038a8" stroke-width="3"/><rect x="142" y="108" width="36" height="38" rx="3" fill="#f59e0b"/><rect x="92" y="104" width="32" height="24" rx="2" fill="#bfdbfe"/><rect x="196" y="104" width="32" height="24" rx="2" fill="#bfdbfe"/><circle cx="272" cy="36" r="14" fill="#fcd116"/></svg>`;
  }
  if (type === "road") {
    return `<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" fill="#f1f5f9"/><rect y="95" width="320" height="85" fill="#e2e8f0"/><polygon points="115,95 205,95 275,180 45,180" fill="#334155"/><line x1="160" y1="102" x2="160" y2="174" stroke="#fcd116" stroke-width="4" stroke-dasharray="12 10"/><rect x="34" y="54" width="60" height="42" rx="4" fill="#94a3b8"/><rect x="224" y="48" width="66" height="48" rx="4" fill="#64748b"/></svg>`;
  }
  if (type === "drainage") {
    return `<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" fill="#eff6ff"/><rect y="110" width="320" height="70" fill="#94a3b8"/><rect x="36" y="124" width="248" height="34" rx="4" fill="#1e293b"/><path d="M52 142 Q80 132 108 142 T164 142 T220 142 T268 142" fill="none" stroke="#60a5fa" stroke-width="4" stroke-linecap="round"/><rect x="86" y="56" width="148" height="54" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><line x1="108" y1="74" x2="212" y2="74" stroke="#0038a8" stroke-width="4"/><line x1="108" y1="90" x2="180" y2="90" stroke="#cbd5e1" stroke-width="4"/></svg>`;
  }
  return `<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" fill="#0f172a"/><rect y="138" width="320" height="42" fill="#1e293b"/><rect x="96" y="48" width="6" height="92" fill="#94a3b8"/><path d="M99 48 L124 40" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/><circle cx="126" cy="43" r="8" fill="#fcd116"/><polygon points="126,51 96,138 156,138" fill="#fcd116" opacity="0.18"/><rect x="214" y="48" width="6" height="92" fill="#94a3b8"/><path d="M217 48 L242 40" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/><circle cx="244" cy="43" r="8" fill="#fcd116"/><polygon points="244,51 214,138 274,138" fill="#fcd116" opacity="0.18"/></svg>`;
}

/* =========================================================================
   4. APPLICATION STATE & HASH ROUTING
   ========================================================================= */
const VALID_VIEWS = ["home", "serbisyo", "proyekto", "tungkol", "emergency", "report"];
const FONT_SIZES = ["normal", "large", "xlarge"];

const storedLang = loadStored("brgy_poblacion_lang", "fil");
const storedFont = loadStored("brgy_poblacion_font", "normal");

const state = {
  lang: (storedLang === "fil" || storedLang === "en") ? storedLang : "fil",
  fontSize: FONT_SIZES.includes(storedFont) ? storedFont : "normal",
  activeView: "home",
  subSection: "",
  serviceQuery: "",
  siteSearchOpen: false,
  siteSearchQuery: "",
  projectFilter: "all",
  bfdpFilter: "all",
  ordinanceQuery: "",
  garbageQuery: "",
  safetyTab: "typhoon",
  qrTargetHash: "#home",
  mobileMenuOpen: false,
  reportTab: "submit",
  reportSubmitting: false,
  reportSubmitted: null,
  reportPhotoDataUrl: "",
  reportPhotoName: "",
  ticketQuery: "",
  ticketResult: null,
  ticketNotFound: false,
  ticketSearching: false,
  dataStatus: "offline",
  liveTabs: {},
  isInitialLoading: false,
  hasCachedData: false,
  isOnline: typeof navigator !== "undefined" ? navigator.onLine !== false : true,
  deferredInstallPrompt: null,
  isStandalone: typeof window !== "undefined" && (
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    window.navigator.standalone === true
  ),
  isIOS: typeof navigator !== "undefined" && /iphone|ipad|ipod/i.test(navigator.userAgent || "")
};

const LOCAL_TICKETS_KEY = "brgy_poblacion_local_tickets_v1";

function loadLocalTickets() {
  try {
    const raw = localStorage.getItem(LOCAL_TICKETS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function saveLocalTicket(ticket) {
  try {
    const existing = loadLocalTickets().filter((x) => x && x.refId !== ticket.refId);
    existing.unshift(ticket);
    localStorage.setItem(LOCAL_TICKETS_KEY, JSON.stringify(existing.slice(0, 15)));
  } catch (e) {
    /* Ignore storage errors */
  }
}

function formatClock12(hour24, minute) {
  const h = Number(hour24) || 0;
  const m = String(Number(minute) || 0).padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

function getManilaNow() {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      weekday: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(now);
    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    const dayNames = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const hour = Number(map.hour) % 24;
    const minute = Number(map.minute) || 0;
    const isoDate = `${map.year}-${map.month}-${map.day}`;
    return { dayOfWeek: dayNames[map.weekday] ?? now.getDay(), hour, minute, isoDate };
  } catch (e) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    return { dayOfWeek: now.getDay(), hour: now.getHours(), minute: now.getMinutes(), isoDate: `${yyyy}-${mm}-${dd}` };
  }
}

function getHallLiveStatus() {
  const sched = BARANGAY_CONFIG.hallSchedule || { openDays: [1, 2, 3, 4, 5], openHour: 8, openMinute: 0, closeHour: 17, closeMinute: 0, holidayDates: [] };
  const openDays = Array.isArray(sched.openDays) && sched.openDays.length ? sched.openDays : [1, 2, 3, 4, 5];
  const holidays = Array.isArray(sched.holidayDates) ? sched.holidayDates : [];
  const ph = getManilaNow();
  const nowMins = ph.hour * 60 + ph.minute;
  const openMins = (Number(sched.openHour) || 8) * 60 + (Number(sched.openMinute) || 0);
  const closeMins = (Number(sched.closeHour) || 17) * 60 + (Number(sched.closeMinute) || 0);
  const openStr = formatClock12(sched.openHour ?? 8, sched.openMinute ?? 0);
  const closeStr = formatClock12(sched.closeHour ?? 17, sched.closeMinute ?? 0);

  const isHoliday = holidays.includes(ph.isoDate);
  const isOpenDay = openDays.includes(ph.dayOfWeek);

  if (!isHoliday && isOpenDay && nowMins >= openMins && nowMins < closeMins) {
    return { isOpen: true, text: t("hallOpenNow")(closeStr) };
  }

  if (isHoliday) {
    return { isOpen: false, text: t("hallClosedNow")(t("hallHolidayClosed")) };
  }

  if (isOpenDay && nowMins < openMins) {
    return { isOpen: false, text: t("hallClosedNow")(t("hallReopensToday")(openStr)) };
  }

  const dayLabelsFil = ["Linggo", "Lunes", "Martes", "Miyerkules", "Huwebes", "Biyernes", "Sabado"];
  const dayLabelsEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const labels = state.lang === "fil" ? dayLabelsFil : dayLabelsEn;
  let nextDayIdx = (ph.dayOfWeek + 1) % 7;
  for (let i = 1; i <= 7; i++) {
    const candidate = (ph.dayOfWeek + i) % 7;
    if (openDays.includes(candidate)) {
      nextDayIdx = candidate;
      break;
    }
  }
  return { isOpen: false, text: t("hallClosedNow")(t("hallReopensNext")(labels[nextDayIdx], openStr)) };
}

function renderHallStatusBadge(onLight) {
  const st = getHallLiveStatus();
  const cls = `hall-status-pill ${st.isOpen ? "is-open" : "is-closed"}${onLight ? " on-light" : ""}`;
  return `<div class="${cls}" role="status"><span class="status-dot" aria-hidden="true"></span><span>${escapeHtml(st.text)}</span></div>`;
}

function isTabLive(tabName) {
  return Boolean(state.liveTabs && state.liveTabs[tabName]);
}

function renderFallbackBadge(tabName, itemIsLive) {
  if (itemIsLive || isTabLive(tabName)) return "";
  return `<span class="sample-label">${t("sampleBadge")}</span>`;
}

function externalLinkAttrs(url) {
  return /^https?:\/\//i.test(String(url || "").trim())
    ? ' target="_blank" rel="noopener noreferrer"'
    : "";
}

function renderSealMarkup() {
  const url = String(BARANGAY_CONFIG.sealUrl || "").trim();
  if (url) {
    return `<img src="${escapeHtml(url)}" alt="${escapeHtml(BARANGAY_CONFIG.barangayName)} Seal" class="seal-img" referrerpolicy="no-referrer" data-fallback-img="true" /><span style="display:none;width:100%;height:100%;align-items:center;justify-content:center;">${ICONS.seal}</span>`;
  }
  return ICONS.seal;
}

/* Compact pure-JS SHA-256 for verifying authorized poster emails without storing plaintext emails in HTML */
function sha256Hex(str) {
  const bytes = new TextEncoder().encode(String(str || ""));
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const bitLen = bytes.length * 8;
  const paddedLen = (((bytes.length + 9 + 63) >> 6) << 6);
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);
  const W = new Uint32Array(64);
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));
  for (let off = 0; off < paddedLen; off += 64) {
    for (let i = 0; i < 16; i++) W[i] = view.getUint32(off + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(7, W[i - 15]) ^ rotr(18, W[i - 15]) ^ (W[i - 15] >>> 3);
      const s1 = rotr(17, W[i - 2]) ^ rotr(19, W[i - 2]) ^ (W[i - 2] >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return H.map((x) => x.toString(16).padStart(8, "0")).join("");
}

function loadStored(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val || fallback;
  } catch (e) {
    return fallback;
  }
}

function saveStored(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch (e) {
    /* Ignore storage errors in private browsing */
  }
}

function t(key) {
  return UI_TEXT[state.lang][key];
}

function bi(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[state.lang] || obj.fil || obj.en || "";
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isPlaceholderHotline(val) {
  const s = String(val || "").trim();
  if (!s) return true;
  if (/xxxx/i.test(s)) return true;
  const digits = s.replace(/\D/g, "");
  if (!digits) return true;
  if (/^0+$/.test(digits)) return true;
  if (/(?:^|\D)000-?000\d$/.test(s) || /000000\d$/.test(digits)) return true;
  return false;
}

function getHallHotlineInfo() {
  const hall = BARANGAY_CONFIG.hall || {};
  const rawDisplay = String(hall.hotlineDisplay || "").trim();
  const rawTel = String(hall.hotlineTel || "").trim() || safeTel(rawDisplay);
  if (!isPlaceholderHotline(rawDisplay) && !isPlaceholderHotline(rawTel)) {
    return {
      hasRealHotline: true,
      display: rawDisplay || rawTel,
      tel: rawTel,
      buttonLabel: `${rawDisplay || rawTel} — ${BARANGAY_CONFIG.barangayName} Hall`
    };
  }
  return {
    hasRealHotline: false,
    display: `${t("callBarangayHallFallback")} (911)`,
    tel: "911",
    buttonLabel: `${t("callBarangayHallFallback")} — 911`
  };
}

function resizeImageFileToDataUrl(file, maxDim, quality) {
  const limit = maxDim || 1280;
  const q = typeof quality === "number" ? quality : 0.7;
  return new Promise((resolve, reject) => {
    const objectUrl = (typeof URL !== "undefined" && URL.createObjectURL) ? URL.createObjectURL(file) : "";
    const loadImg = (src, shouldRevoke) => {
      const img = new Image();
      img.onload = () => {
        try {
          const origW = img.naturalWidth || img.width || 1;
          const origH = img.naturalHeight || img.height || 1;
          const scale = Math.min(1, limit / Math.max(origW, origH));
          const targetW = Math.max(1, Math.round(origW * scale));
          const targetH = Math.max(1, Math.round(origH * scale));
          const canvas = document.createElement("canvas");
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Canvas unavailable");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, targetW, targetH);
          ctx.drawImage(img, 0, 0, targetW, targetH);
          const dataUrl = canvas.toDataURL("image/jpeg", q);
          if (shouldRevoke) URL.revokeObjectURL(src);
          resolve({ dataUrl, width: targetW, height: targetH });
        } catch (err) {
          if (shouldRevoke) URL.revokeObjectURL(src);
          reject(err);
        }
      };
      img.onerror = () => {
        if (shouldRevoke) URL.revokeObjectURL(src);
        reject(new Error("Image decode failed"));
      };
      img.src = src;
    };

    if (objectUrl) {
      loadImg(objectUrl, true);
    } else {
      const reader = new FileReader();
      reader.onload = () => loadImg(String(reader.result || ""), false);
      reader.onerror = () => reject(new Error("File read failed"));
      reader.readAsDataURL(file);
    }
  });
}

function announcementSlug(rawId) {
  const clean = String(rawId || "item").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
  return `announcement-${clean || "item"}`;
}

function parseHash() {
  const raw = (window.location.hash || "#home").replace(/^#/, "").trim().toLowerCase();
  if (!raw) return { view: "home", sub: "" };
  if (raw.startsWith("announcement-")) {
    return { view: "home", sub: raw };
  }
  const parts = raw.split("/");
  const candidate = parts[0];
  const sub = parts[1] || "";
  if (VALID_VIEWS.includes(candidate)) {
    return { view: candidate, sub };
  }
  /* Support friendly aliases */
  if (candidate === "services") return { view: "serbisyo", sub };
  if (candidate === "projects") return { view: "proyekto", sub };
  if (candidate === "about") return { view: "tungkol", sub };
  return { view: "home", sub: "" };
}

function navigateTo(hash, skipScroll) {
  const target = hash.startsWith("#") ? hash : `#${hash}`;
  state.mobileMenuOpen = false;
  closeAllDropdowns();
  if (window.location.hash === target) {
    applyRouteFromHash(skipScroll);
  } else {
    window.location.hash = target;
  }
}

function applyRouteFromHash(skipScroll) {
  const { view, sub } = parseHash();
  state.activeView = view;
  state.subSection = sub;
  state.mobileMenuOpen = false;
  if (view === "serbisyo" && sub && sub !== "charter" && sub !== "facilities" && sub !== "programs" && sub !== "downloads") {
    state.serviceQuery = "";
  }
  renderAll();
  if (!skipScroll || (sub && sub.startsWith("announcement-"))) {
    handlePostRenderScroll(view, sub);
  }
}

function handlePostRenderScroll(view, sub) {
  if (sub) {
    const el = document.getElementById(sub) || document.getElementById(`sub-${sub}`);
    if (el) {
      const isCardTarget = sub.startsWith("announcement-") || (view === "serbisyo" && !["charter", "facilities", "programs", "downloads"].includes(sub));
      el.scrollIntoView({ behavior: "smooth", block: isCardTarget ? "center" : "start" });
      if (isCardTarget) {
        el.classList.add("is-highlighted");
        setTimeout(() => el.classList.remove("is-highlighted"), 2600);
      }
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function applyFontSize() {
  if (!FONT_SIZES.includes(state.fontSize)) state.fontSize = "normal";
  document.documentElement.setAttribute("data-font-size", state.fontSize);
  saveStored("brgy_poblacion_font", state.fontSize);
}

function stepFontSize(delta, focusBtnId) {
  const idx = FONT_SIZES.indexOf(state.fontSize);
  const nextIdx = Math.max(0, Math.min(FONT_SIZES.length - 1, idx + delta));
  if (nextIdx !== idx) {
    state.fontSize = FONT_SIZES[nextIdx];
    applyFontSize();
    renderHeader();
    const btn = focusBtnId && document.getElementById(focusBtnId);
    if (btn && !btn.disabled) {
      btn.focus();
    } else {
      const alt = document.getElementById(delta > 0 ? "btn-font-dec" : "btn-font-inc");
      if (alt) alt.focus();
    }
  }
}

function toggleLanguage(restoreFocus) {
  state.lang = state.lang === "fil" ? "en" : "fil";
  saveStored("brgy_poblacion_lang", state.lang);
  document.documentElement.lang = state.lang === "fil" ? "tl" : "en";
  renderAll();
  if (restoreFocus) {
    const langBtn = document.getElementById("btn-lang-toggle");
    if (langBtn) langBtn.focus();
  }
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("is-open");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-open"), 2400);
}

function closeAllDropdowns() {
  document.querySelectorAll(".nav-item.is-open").forEach((n) => {
    n.classList.remove("is-open");
    const trig = n.querySelector(".nav-trigger[aria-expanded]");
    if (trig) trig.setAttribute("aria-expanded", "false");
  });
}

/* =========================================================================
   5. CHROME RENDERERS (PILOT BANNER, OFFLINE NOTICE, HEADER, DRAWER, FOOTER)
   ========================================================================= */
function renderOfflineBanner() {
  const el = document.getElementById("offline-banner");
  if (!el) return;
  const isDisconnected = !state.isOnline;
  el.hidden = !isDisconnected;
  if (!isDisconnected) {
    el.innerHTML = "";
    return;
  }
  el.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="1" y1="1" x2="23" y2="23"/>
      <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/>
      <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/>
      <path d="M10.71 5.05A16 16 0 0 1 22.58 9"/>
      <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/>
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
      <line x1="12" y1="20" x2="12.01" y2="20"/>
    </svg>
    <span>${t("offlineBannerMsg")}</span>
  `;
}

function renderPilotBanner() {
  const skip = document.getElementById("skip-link");
  if (skip) skip.textContent = t("skipToMain");
  renderOfflineBanner();
  const bannerEl = document.getElementById("pilot-banner");
  if (!bannerEl) return;
  const customText = bi(BARANGAY_CONFIG.officialBanner);
  bannerEl.classList.toggle("is-alert", Boolean(customText && BARANGAY_CONFIG.officialBannerAlert));
  let noteHtml = "";
  if (!state.isOnline || state.dataStatus === "offline") {
    const label = state.hasCachedData ? t("cachedOfflineNote") : t("offlineNote");
    noteHtml = ` <span aria-hidden="true">&middot;</span> <span style="font-weight:600;">${label}</span>`;
  } else if (state.dataStatus === "partial") {
    noteHtml = ` <span aria-hidden="true">&middot;</span> <span style="font-weight:600;">${t("partialOfflineNote")}</span>`;
  }
  const mainBannerHtml = customText ? escapeHtml(customText) : t("pilotBanner");
  bannerEl.innerHTML = mainBannerHtml + noteHtml;
}

function renderEmergencyAlertBar() {
  const bar = document.getElementById("emergency-alert-bar");
  if (!bar) return;
  const alert = BARANGAY_CONFIG.emergencyAlert || {};
  const level = String(alert.level || "normal").trim().toLowerCase().replace(/[\s-]+/g, "_");
  const titleText = bi(alert.title);
  const msgText = bi(alert.message);
  const isActive = level && level !== "normal" && level !== "none" && level !== "off" && (titleText || msgText);
  bar.hidden = !isActive;
  bar.classList.remove("is-advisory", "is-severe");
  if (!isActive) {
    bar.innerHTML = "";
    return;
  }
  const isAdvisory = level === "advisory" || level === "flood_watch";
  const isSevere = level === "signal_2" || level === "signal_3" || level === "evacuation";
  if (isAdvisory) bar.classList.add("is-advisory");
  if (isSevere) bar.classList.add("is-severe");
  const levelMap = t("alertLevels") || {};
  const levelBadge = levelMap[level] || levelMap.advisory || level.toUpperCase();
  bar.innerHTML = `
    <div class="container emergency-alert-inner">
      <div style="min-width:0;flex:1;">
        <span class="emergency-alert-badge">${escapeHtml(levelBadge)}</span>
        ${titleText ? `<strong>${escapeHtml(titleText)}</strong>` : ""}
        ${msgText ? ` <span>${escapeHtml(msgText)}</span>` : ""}
        ${(alert.source || alert.updated) ? `
          <div style="font-size:0.78rem;opacity:0.9;margin-top:2px;">
            ${alert.source ? `${t("alertSourceLabel")} ${escapeHtml(alert.source)}` : ""}
            ${alert.source && alert.updated ? " &middot; " : ""}
            ${alert.updated ? escapeHtml(alert.updated) : ""}
          </div>
        ` : ""}
      </div>
      <a href="#emergency" class="btn btn-outline btn-alert-cta" style="min-height:36px;padding:6px 12px;font-size:0.82rem;white-space:nowrap;">
        ${ICONS.emergency}<span>${t("alertCtaBtn")}</span>
      </a>
    </div>
  `;
}

function renderHeader() {
  const sizeIdx = FONT_SIZES.indexOf(state.fontSize);
  const v = state.activeView;
  const header = document.getElementById("site-header");
  const showCharter = isOptionalTabEnabled("Charter");
  const showTransparency = isOptionalTabEnabled("Transparency");
  const showOrdinances = isOptionalTabEnabled("Ordinances");
  const showGarbage = isOptionalTabEnabled("GarbageSchedule");
  const showPuroks = isOptionalTabEnabled("Puroks");
  const showEvac = isOptionalTabEnabled("Evacuation");
  const hasProjectSubmenu = showTransparency || showOrdinances;

  header.innerHTML = `
    <div class="container header-inner">
      <a href="#home" class="brand-link" aria-label="${escapeHtml(BARANGAY_CONFIG.barangayName)}">
        <span class="brand-seal-sm">${renderSealMarkup()}</span>
        <span class="brand-title">${escapeHtml(BARANGAY_CONFIG.barangayName)}</span>
      </a>

      <nav class="desktop-nav" aria-label="Main navigation">
        <div class="nav-item">
          <a href="#home" class="nav-trigger ${v === "home" ? "is-active" : ""}" ${v === "home" ? 'aria-current="page"' : ""}>
            ${t("navHome")}
          </a>
        </div>

        <div class="nav-item" data-dropdown>
          <a href="#serbisyo" class="nav-trigger ${v === "serbisyo" ? "is-active" : ""}" aria-haspopup="true" aria-expanded="false" ${v === "serbisyo" ? 'aria-current="page"' : ""}>
            ${t("navServices")} ${ICONS.chevron}
          </a>
          <div class="dropdown-menu" role="menu">
            <a href="#serbisyo" class="dropdown-link" role="menuitem">${t("ddServicesReqs")}</a>
            ${showCharter ? `<a href="#serbisyo/charter" class="dropdown-link" role="menuitem">${t("ddCharter")}</a>` : ""}
            <a href="#serbisyo/facilities" class="dropdown-link" role="menuitem">${t("ddFacilities")}</a>
            <a href="#serbisyo/programs" class="dropdown-link" role="menuitem">${t("ddPrograms")}</a>
            <a href="#serbisyo/downloads" class="dropdown-link" role="menuitem">${t("ddDownloads")}</a>
          </div>
        </div>

        ${hasProjectSubmenu ? `
        <div class="nav-item" data-dropdown>
          <a href="#proyekto" class="nav-trigger ${v === "proyekto" ? "is-active" : ""}" aria-haspopup="true" aria-expanded="false" ${v === "proyekto" ? 'aria-current="page"' : ""}>
            ${t("navProjects")} ${ICONS.chevron}
          </a>
          <div class="dropdown-menu" role="menu">
            <a href="#proyekto" class="dropdown-link" role="menuitem">${t("ddProjects")}</a>
            ${showTransparency ? `<a href="#proyekto/transparency" class="dropdown-link" role="menuitem">${t("ddTransparency")}</a>` : ""}
            ${showOrdinances ? `<a href="#proyekto/ordinances" class="dropdown-link" role="menuitem">${t("ddOrdinances")}</a>` : ""}
          </div>
        </div>
        ` : `
        <div class="nav-item">
          <a href="#proyekto" class="nav-trigger ${v === "proyekto" ? "is-active" : ""}" ${v === "proyekto" ? 'aria-current="page"' : ""}>
            ${t("navProjects")}
          </a>
        </div>
        `}

        <div class="nav-item" data-dropdown>
          <a href="#tungkol" class="nav-trigger ${v === "tungkol" ? "is-active" : ""}" aria-haspopup="true" aria-expanded="false" ${v === "tungkol" ? 'aria-current="page"' : ""}>
            ${t("navAbout")} ${ICONS.chevron}
          </a>
          <div class="dropdown-menu" role="menu">
            <a href="#tungkol" class="dropdown-link" role="menuitem">${t("ddOfficials")}</a>
            <a href="#tungkol/profile" class="dropdown-link" role="menuitem">${t("ddProfile")}</a>
            ${showGarbage ? `<a href="#tungkol/garbage" class="dropdown-link" role="menuitem">${t("ddGarbage")}</a>` : ""}
            ${showPuroks ? `<a href="#tungkol/puroks" class="dropdown-link" role="menuitem">${t("ddPuroks")}</a>` : ""}
            <a href="#tungkol/lupon" class="dropdown-link" role="menuitem">${t("ddLupon")}</a>
            <a href="#tungkol/contact" class="dropdown-link" role="menuitem">${t("ddContact")}</a>
          </div>
        </div>

        <div class="nav-item nav-item-emergency" data-dropdown>
          <a href="#emergency" class="nav-trigger is-emergency ${v === "emergency" ? "is-active" : ""}" aria-haspopup="true" aria-expanded="false" ${v === "emergency" ? 'aria-current="page"' : ""}>
            ${t("navEmergency")} ${ICONS.chevron}
          </a>
          <div class="dropdown-menu" role="menu">
            <a href="#emergency" class="dropdown-link" role="menuitem">${t("ddHotlines")}</a>
            <a href="#emergency/guides" class="dropdown-link" role="menuitem">${t("ddGuides")}</a>
            ${showEvac ? `<a href="#emergency/evacuation" class="dropdown-link" role="menuitem">${t("ddEvac")}</a>` : ""}
          </div>
        </div>
      </nav>

      <div class="header-utilities">
        <button type="button" class="header-search-btn" id="btn-site-search" aria-label="${t("siteSearchAria")}" title="${t("siteSearchAria")}" aria-expanded="${state.siteSearchOpen}" aria-controls="site-search-panel">
          ${ICONS.search}<span class="header-search-label">${t("siteSearchBtn")}</span>
        </button>
        <div class="text-size-group" role="group" aria-label="Text size">
          <button type="button" class="size-btn" id="btn-font-dec" aria-label="${t("textSmaller")}" title="${t("textSmaller")}" ${sizeIdx === 0 ? "disabled" : ""}>A&minus;</button>
          <button type="button" class="size-btn" id="btn-font-inc" aria-label="${t("textLarger")}" title="${t("textLarger")}" ${sizeIdx === FONT_SIZES.length - 1 ? "disabled" : ""}>A+</button>
        </div>
        <button type="button" class="lang-toggle" id="btn-lang-toggle" aria-label="${t("langSwitchAria")}" title="${t("langSwitchAria")}">
          ${t("langSwitchLabel")}
        </button>
        <button type="button" class="hamburger-btn" id="btn-mobile-menu" aria-label="${t("menuAria")}" title="${t("menuAria")}" aria-expanded="${state.mobileMenuOpen}" aria-controls="mobile-drawer">
          ${state.mobileMenuOpen ? ICONS.close : ICONS.menu}
        </button>
      </div>
    </div>
  `;

  header.querySelectorAll("[data-fallback-img]").forEach((img) => {
    img.addEventListener("error", () => {
      img.style.display = "none";
      const fallback = img.nextElementSibling;
      if (fallback) fallback.style.display = "flex";
    });
  });

  document.getElementById("btn-site-search").addEventListener("click", () => {
    state.siteSearchOpen = !state.siteSearchOpen;
    if (state.siteSearchOpen) state.mobileMenuOpen = false;
    renderHeader();
    renderMobileDrawer();
    renderSiteSearchPanel(true);
    if (!state.siteSearchOpen) {
      const btn = document.getElementById("btn-site-search");
      if (btn) btn.focus();
    }
  });
  document.getElementById("btn-font-dec").addEventListener("click", () => stepFontSize(-1, "btn-font-dec"));
  document.getElementById("btn-font-inc").addEventListener("click", () => stepFontSize(1, "btn-font-inc"));
  document.getElementById("btn-lang-toggle").addEventListener("click", () => toggleLanguage(true));
  document.getElementById("btn-mobile-menu").addEventListener("click", () => {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    if (state.mobileMenuOpen) state.siteSearchOpen = false;
    renderHeader();
    renderMobileDrawer();
    renderSiteSearchPanel(false);
    const menuBtn = document.getElementById("btn-mobile-menu");
    if (menuBtn) menuBtn.focus();
  });

  /* Keyboard & pointer support for desktop dropdowns (ArrowDown/ArrowUp/Escape) */
  header.querySelectorAll("[data-dropdown]").forEach((item) => {
    const trigger = item.querySelector(".nav-trigger");
    const links = Array.from(item.querySelectorAll(".dropdown-link"));
    if (trigger) {
      trigger.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" && links.length) {
          e.preventDefault();
          closeAllDropdowns();
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
          links[0].focus();
        }
      });
    }
    links.forEach((link, idx) => {
      link.addEventListener("click", () => closeAllDropdowns());
      link.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          links[(idx + 1) % links.length].focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (idx === 0 && trigger) {
            closeAllDropdowns();
            trigger.focus();
          } else {
            links[(idx - 1 + links.length) % links.length].focus();
          }
        } else if (e.key === "Escape" && trigger) {
          e.preventDefault();
          closeAllDropdowns();
          trigger.focus();
        }
      });
    });
  });
}

function runSiteSearch(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  const results = [];

  BARANGAY_CONFIG.services.forEach((s) => {
    const hay = [
      s.title.fil, s.title.en, s.summary.fil, s.summary.en, s.keywords,
      ...(s.requirements.fil || []), ...(s.requirements.en || []),
      s.fee.fil, s.fee.en, s.whereToGo.fil, s.whereToGo.en
    ].join(" ").toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: t("typeService"),
        title: bi(s.title),
        snippet: bi(s.summary),
        href: `#serbisyo/${s.id}`
      });
    }
  });

  BARANGAY_CONFIG.announcements.forEach((a) => {
    const hay = [
      a.title.fil, a.title.en, a.summary.fil, a.summary.en,
      a.category && a.category.fil, a.category && a.category.en,
      a.date && a.date.fil, a.date && a.date.en
    ].join(" ").toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: t("typeAnnouncement"),
        title: bi(a.title),
        snippet: bi(a.summary),
        href: `#${announcementSlug(a.id)}`
      });
    }
  });

  getUpcomingEvents().forEach((ev) => {
    const hay = [
      ev.title && ev.title.fil, ev.title && ev.title.en,
      ev.location && ev.location.fil, ev.location && ev.location.en,
      ev.details && ev.details.fil, ev.details && ev.details.en,
      ev.date, ev.time
    ].join(" ").toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: t("typeEvent"),
        title: bi(ev.title),
        snippet: `${ev.date || ""}${ev.time ? " · " + ev.time : ""}${bi(ev.location) ? " · " + bi(ev.location) : ""}`,
        href: "#home/events"
      });
    }
  });

  BARANGAY_CONFIG.projects.forEach((proj) => {
    const hay = [
      proj.name && proj.name.fil, proj.name && proj.name.en,
      proj.description && proj.description.fil, proj.description && proj.description.en,
      proj.status
    ].join(" ").toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: t("typeProject"),
        title: bi(proj.name),
        snippet: `${proj.progress}% · ${bi(proj.description)}`,
        href: "#proyekto"
      });
    }
  });

  if (isOptionalTabEnabled("Transparency")) {
    (BARANGAY_CONFIG.transparency || []).forEach((doc) => {
      const hay = [
        doc.type && doc.type.fil, doc.type && doc.type.en,
        doc.title && doc.title.fil, doc.title && doc.title.en,
        doc.period && doc.period.fil, doc.period && doc.period.en,
        doc.summary && doc.summary.fil, doc.summary && doc.summary.en,
        doc.amount
      ].join(" ").toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: t("typeTransparency"),
          title: bi(doc.title),
          snippet: `${bi(doc.type)} · ${bi(doc.period)}${doc.amount ? " · " + doc.amount : ""}`,
          href: "#proyekto/transparency"
        });
      }
    });
  }

  BARANGAY_CONFIG.facilities.forEach((fac) => {
    const hay = [
      fac.name.fil, fac.name.en, fac.address.fil, fac.address.en,
      fac.notes.fil, fac.notes.en, fac.hours.fil, fac.hours.en
    ].join(" ").toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: t("typeFacility"),
        title: bi(fac.name),
        snippet: `${bi(fac.address)} · ${bi(fac.hours)}`,
        href: "#serbisyo/facilities"
      });
    }
  });

  BARANGAY_CONFIG.programs.forEach((prog) => {
    const hay = [
      prog.title.fil, prog.title.en, prog.offers.fil, prog.offers.en,
      prog.approach.fil, prog.approach.en
    ].join(" ").toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: t("typeProgram"),
        title: bi(prog.title),
        snippet: bi(prog.offers),
        href: "#serbisyo/programs"
      });
    }
  });

  (BARANGAY_CONFIG.downloads || []).forEach((dl) => {
    const hay = [
      dl.title && dl.title.fil, dl.title && dl.title.en,
      dl.description && dl.description.fil, dl.description && dl.description.en
    ].join(" ").toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: t("typeDownload"),
        title: bi(dl.title),
        snippet: bi(dl.description),
        href: "#serbisyo/downloads"
      });
    }
  });

  (BARANGAY_CONFIG.officials || []).forEach((off) => {
    const hay = [
      off.name,
      off.position && off.position.fil, off.position && off.position.en,
      off.committee && off.committee.fil, off.committee && off.committee.en,
      off.location && off.location.fil, off.location && off.location.en
    ].join(" ").toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: t("typeOfficial"),
        title: off.name,
        snippet: `${bi(off.position)} · ${bi(off.committee)}`,
        href: "#tungkol"
      });
    }
  });

  (BARANGAY_CONFIG.hotlines || []).forEach((hl) => {
    const hay = [
      hl.name && hl.name.fil, hl.name && hl.name.en,
      hl.desc && hl.desc.fil, hl.desc && hl.desc.en,
      hl.display
    ].join(" ").toLowerCase();
    if (hay.includes(q)) {
      results.push({
        type: t("typeHotline"),
        title: `${bi(hl.name)} (${hl.display})`,
        snippet: bi(hl.desc),
        href: "#emergency"
      });
    }
  });

  if (isOptionalTabEnabled("Evacuation")) {
    (BARANGAY_CONFIG.evacuationCenters || []).forEach((ev) => {
      const hay = [
        ev.name && ev.name.fil, ev.name && ev.name.en,
        ev.address && ev.address.fil, ev.address && ev.address.en,
        ev.notes && ev.notes.fil, ev.notes && ev.notes.en
      ].join(" ").toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: t("typeEvacuation"),
          title: bi(ev.name),
          snippet: `${bi(ev.address)} · ${bi(ev.capacity)}`,
          href: "#emergency/evacuation"
        });
      }
    });
  }

  if (isOptionalTabEnabled("Ordinances")) {
    (BARANGAY_CONFIG.ordinances || []).forEach((ord) => {
      const hay = [
        ord.code, ord.year, ord.topic,
        ord.title && ord.title.fil, ord.title && ord.title.en,
        ord.summary && ord.summary.fil, ord.summary && ord.summary.en,
        ord.penalty && ord.penalty.fil, ord.penalty && ord.penalty.en
      ].join(" ").toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: t("typeOrdinance"),
          title: `${ord.code ? ord.code + " · " : ""}${bi(ord.title)}`,
          snippet: bi(ord.summary),
          href: "#proyekto/ordinances"
        });
      }
    });
  }

  if (isOptionalTabEnabled("GarbageSchedule")) {
    (BARANGAY_CONFIG.garbageSchedule || []).forEach((g) => {
      const hay = [
        g.purok, g.time,
        g.bioDays && g.bioDays.fil, g.bioDays && g.bioDays.en,
        g.nonBioDays && g.nonBioDays.fil, g.nonBioDays && g.nonBioDays.en,
        g.recyclableDays && g.recyclableDays.fil, g.recyclableDays && g.recyclableDays.en,
        "basura garbage waste collection sweeping"
      ].join(" ").toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: t("typeGarbage"),
          title: g.purok,
          snippet: `${t("wasteBioLabel")}: ${bi(g.bioDays)} · ${g.time || ""}`,
          href: "#tungkol/garbage"
        });
      }
    });
  }

  if (isOptionalTabEnabled("Puroks")) {
    (BARANGAY_CONFIG.puroks || []).forEach((prk) => {
      const hay = [
        prk.name, prk.leader,
        prk.coverage && prk.coverage.fil, prk.coverage && prk.coverage.en,
        prk.desk && prk.desk.fil, prk.desk && prk.desk.en
      ].join(" ").toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: t("typePurok"),
          title: prk.name,
          snippet: `${bi(prk.coverage)} · ${prk.leader}`,
          href: "#tungkol/puroks"
        });
      }
    });
  }

  return results;
}

function renderSiteSearchPanel(shouldFocus) {
  const panel = document.getElementById("site-search-panel");
  if (!panel) return;
  panel.classList.toggle("is-open", state.siteSearchOpen);
  if (!state.siteSearchOpen) {
    panel.innerHTML = "";
    return;
  }

  const q = state.siteSearchQuery;
  const matches = runSiteSearch(q);

  panel.innerHTML = `
    <div class="container">
      <div class="site-search-bar-row">
        <div class="search-box">
          ${ICONS.search}
          <label for="site-search-input" class="sr-only">${t("siteSearchAria")}</label>
          <input
            type="search"
            id="site-search-input"
            class="search-input"
            placeholder="${escapeHtml(t("siteSearchPlaceholder"))}"
            value="${escapeHtml(q)}"
            autocomplete="off"
          />
          ${q ? `<button type="button" class="search-clear" id="btn-site-search-clear">${t("searchClear")}</button>` : ""}
        </div>
        <button type="button" class="btn btn-outline" id="btn-site-search-close" style="min-height:44px;padding:8px 14px;">${t("closeLabel")}</button>
      </div>
      <div id="site-search-results">
        ${renderSiteSearchResultsMarkup(q, matches)}
      </div>
    </div>
  `;

  const input = document.getElementById("site-search-input");
  const resultsBox = document.getElementById("site-search-results");

  function bindResultLinks() {
    if (!resultsBox) return;
    resultsBox.querySelectorAll(".search-result-item").forEach((item) => {
      item.addEventListener("click", () => {
        state.siteSearchOpen = false;
        renderHeader();
        renderSiteSearchPanel(false);
      });
    });
  }

  if (input) {
    if (shouldFocus) {
      input.focus();
      try { input.setSelectionRange(input.value.length, input.value.length); } catch (e) {}
    }
    input.addEventListener("input", (e) => {
      state.siteSearchQuery = e.target.value;
      const nextMatches = runSiteSearch(state.siteSearchQuery);
      if (resultsBox) {
        resultsBox.innerHTML = renderSiteSearchResultsMarkup(state.siteSearchQuery, nextMatches);
        bindResultLinks();
      }
      const clearWrap = panel.querySelector(".search-box");
      let clearBtn = document.getElementById("btn-site-search-clear");
      if (state.siteSearchQuery && !clearBtn && clearWrap) {
        clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "search-clear";
        clearBtn.id = "btn-site-search-clear";
        clearBtn.textContent = t("searchClear");
        clearBtn.addEventListener("click", () => {
          state.siteSearchQuery = "";
          renderSiteSearchPanel(true);
        });
        clearWrap.appendChild(clearBtn);
      } else if (!state.siteSearchQuery && clearBtn) {
        clearBtn.remove();
      }
    });
  }

  const clearBtn = document.getElementById("btn-site-search-clear");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.siteSearchQuery = "";
      renderSiteSearchPanel(true);
    });
  }

  const closeBtn = document.getElementById("btn-site-search-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      state.siteSearchOpen = false;
      renderHeader();
      renderSiteSearchPanel(false);
    });
  }

  bindResultLinks();
}

function renderSiteSearchResultsMarkup(q, matches) {
  if (!String(q || "").trim()) {
    return `<p class="search-results-meta">${t("siteSearchPrompt")}</p>`;
  }
  if (matches.length === 0) {
    return `<p class="search-results-meta">${t("siteSearchEmpty")}</p>`;
  }
  return `
    <p class="search-results-meta tabular-nums">${t("siteSearchCount")(matches.length)}</p>
    <div class="search-results-list">
      ${matches.map((item) => `
        <a href="${escapeHtml(item.href)}" class="search-result-item">
          <div class="search-result-top">
            <span class="search-result-title">${escapeHtml(item.title)}</span>
            <span class="search-result-type">${escapeHtml(item.type)}</span>
          </div>
          <span class="search-result-snippet">${escapeHtml(item.snippet)}</span>
        </a>
      `).join("")}
    </div>
  `;
}

function renderMobileDrawer() {
  const drawer = document.getElementById("mobile-drawer");
  const showCharter = isOptionalTabEnabled("Charter");
  const showTransparency = isOptionalTabEnabled("Transparency");
  const showOrdinances = isOptionalTabEnabled("Ordinances");
  const showGarbage = isOptionalTabEnabled("GarbageSchedule");
  const showPuroks = isOptionalTabEnabled("Puroks");
  const showEvac = isOptionalTabEnabled("Evacuation");
  drawer.classList.toggle("is-open", state.mobileMenuOpen);
  drawer.innerHTML = `
    <div class="drawer-grid">
      <div class="drawer-group-label">${t("navServices")}</div>
      <a href="#serbisyo" class="drawer-link">${t("ddServicesReqs")}</a>
      ${showCharter ? `<a href="#serbisyo/charter" class="drawer-link">${t("ddCharter")}</a>` : ""}
      <a href="#serbisyo/facilities" class="drawer-link">${t("ddFacilities")}</a>
      <a href="#serbisyo/programs" class="drawer-link">${t("ddPrograms")}</a>
      <a href="#serbisyo/downloads" class="drawer-link">${t("ddDownloads")}</a>

      <div class="drawer-group-label">${t("navProjects")}</div>
      <a href="#proyekto" class="drawer-link">${t("ddProjects")}</a>
      ${showTransparency ? `<a href="#proyekto/transparency" class="drawer-link">${t("ddTransparency")}</a>` : ""}
      ${showOrdinances ? `<a href="#proyekto/ordinances" class="drawer-link">${t("ddOrdinances")}</a>` : ""}

      <div class="drawer-group-label">${t("navAbout")}</div>
      <a href="#tungkol" class="drawer-link">${t("ddOfficials")}</a>
      <a href="#tungkol/profile" class="drawer-link">${t("ddProfile")}</a>
      ${showGarbage ? `<a href="#tungkol/garbage" class="drawer-link">${t("ddGarbage")}</a>` : ""}
      ${showPuroks ? `<a href="#tungkol/puroks" class="drawer-link">${t("ddPuroks")}</a>` : ""}
      <a href="#tungkol/lupon" class="drawer-link">${t("ddLupon")}</a>
      <a href="#tungkol/contact" class="drawer-link">${t("ddContact")}</a>
      <a href="#report" class="drawer-link">${t("ddReport")}</a>

      <div class="drawer-group-label">${t("navEmergency")}</div>
      <a href="#emergency" class="drawer-link is-red">${t("ddHotlines")}</a>
      <a href="#emergency/guides" class="drawer-link is-red">${t("ddGuides")}</a>
      ${showEvac ? `<a href="#emergency/evacuation" class="drawer-link is-red">${t("ddEvac")}</a>` : ""}
    </div>
  `;
}

function renderBottomNav() {
  const v = state.activeView;
  document.getElementById("mobile-bottom-nav").innerHTML = `
    <a href="#home" class="bottom-tab ${v === "home" ? "is-active" : ""}" ${v === "home" ? 'aria-current="page"' : ""}>
      ${ICONS.home}
      <span class="bottom-tab-label">${t("navHome")}</span>
    </a>
    <a href="#serbisyo" class="bottom-tab ${v === "serbisyo" ? "is-active" : ""}" ${v === "serbisyo" ? 'aria-current="page"' : ""}>
      ${ICONS.services}
      <span class="bottom-tab-label">${t("navServices")}</span>
    </a>
    <a href="#proyekto" class="bottom-tab ${v === "proyekto" ? "is-active" : ""}" ${v === "proyekto" ? 'aria-current="page"' : ""}>
      ${ICONS.projects}
      <span class="bottom-tab-label">${t("navProjects")}</span>
    </a>
    <a href="#tungkol" class="bottom-tab ${v === "tungkol" ? "is-active" : ""}" ${v === "tungkol" ? 'aria-current="page"' : ""}>
      ${ICONS.about}
      <span class="bottom-tab-label">${t("navAboutShort")}</span>
    </a>
    <a href="#emergency" class="bottom-tab is-emergency ${v === "emergency" ? "is-active" : ""}" ${v === "emergency" ? 'aria-current="page"' : ""}>
      ${ICONS.emergency}
      <span class="bottom-tab-label">${t("navEmergency")}</span>
    </a>
  `;
}

function renderDesktopFloatingCall() {
  const btn = document.getElementById("desktop-floating-call");
  btn.innerHTML = `${ICONS.emergency}<span>${t("floatingEmergency")}</span>`;
}

function renderFooter() {
  const hall = BARANGAY_CONFIG.hall;
  const hallHl = getHallHotlineInfo();
  const hallEmail = String(hall.email || "").trim();
  const currentYear = new Date().getFullYear();
  document.getElementById("site-footer").innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <h2 class="footer-title">${t("footerAboutTitle")}</h2>
          <p class="footer-text">${escapeHtml(bi(hall.address))}</p>
          <p class="footer-text">${t("heroHoursLabel")} ${escapeHtml(bi(hall.officeHours))}</p>
          <div class="action-row-wrap" style="margin-top:12px;">
            <a href="#report" class="btn btn-primary">${ICONS.report}<span>${t("reportCtaBtn")}</span></a>
            ${renderInstallButton("btn-outline")}
          </div>
        </div>

        <div>
          <h2 class="footer-title">${t("footerLinksTitle")}</h2>
          <p class="footer-text"><a href="#home" class="footer-link">${t("navHome")}</a></p>
          <p class="footer-text"><a href="#serbisyo" class="footer-link">${t("navServices")}</a></p>
          <p class="footer-text"><a href="#proyekto" class="footer-link">${t("navProjects")}</a></p>
          ${isOptionalTabEnabled("Ordinances") ? `<p class="footer-text"><a href="#proyekto/ordinances" class="footer-link">${t("ddOrdinances")}</a></p>` : ""}
          ${isOptionalTabEnabled("GarbageSchedule") ? `<p class="footer-text"><a href="#tungkol/garbage" class="footer-link">${t("ddGarbage")}</a></p>` : ""}
          <p class="footer-text"><a href="#emergency" class="footer-link">${t("navEmergency")}</a></p>
        </div>

        <div>
          <h2 class="footer-title">${t("footerContactTitle")}</h2>
          <p class="footer-text tabular-nums">${t("hotlineLabel")} <a href="tel:${escapeHtml(hallHl.tel)}" class="footer-link">${escapeHtml(hallHl.display)}</a></p>
          ${hallEmail ? `<p class="footer-text">${t("emailLabel")} <a href="mailto:${escapeHtml(hallEmail)}" class="footer-link">${escapeHtml(hallEmail)}</a></p>` : ""}
          <p class="footer-text">${t("fbLabel")} <a href="${escapeHtml(hall.facebookUrl)}"${externalLinkAttrs(hall.facebookUrl)} class="footer-link" id="footer-fb-link">${escapeHtml(hall.facebookName)}</a></p>
          <p class="footer-text" style="margin-top:10px;"><button type="button" class="link-btn" id="btn-footer-privacy">${t("privacyLinkLabel")}</button></p>
        </div>
      </div>

      <div class="footer-pilot-note" role="note">
        ${t("footerPilotDisclaimer")}
      </div>

      <div class="footer-bottom">
        <span>&copy; ${currentYear} ${escapeHtml(BARANGAY_CONFIG.barangayName)}, ${escapeHtml(BARANGAY_CONFIG.cityProvince)}</span>
        ${bi(BARANGAY_CONFIG.lastUpdated) ? `<span class="tabular-nums">${t("footerLastUpdated")} ${escapeHtml(bi(BARANGAY_CONFIG.lastUpdated))}</span>` : ""}
      </div>
    </div>
  `;

  const footerInstallBtn = document.querySelector("#site-footer [data-install-app]");
  if (footerInstallBtn) {
    footerInstallBtn.addEventListener("click", triggerInstallApp);
  }

  const privacyBtn = document.getElementById("btn-footer-privacy");
  if (privacyBtn) {
    privacyBtn.addEventListener("click", openPrivacyModal);
  }

  const fbLink = document.getElementById("footer-fb-link");
  if (fbLink && hall.facebookUrl === "#facebook-placeholder") {
    fbLink.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(state.lang === "fil"
        ? "Ilagay ang opisyal na Facebook URL sa Settings tab ng Google Sheet."
        : "Add the official Facebook URL in the Settings tab of your Google Sheet.");
    });
  }
}

function canShowInstallUi() {
  return !state.isStandalone && (Boolean(state.deferredInstallPrompt) || state.isIOS);
}

function renderInstallButton(extraClass) {
  if (!canShowInstallUi()) return "";
  const cls = extraClass || "btn-outline";
  return `<button type="button" class="btn ${cls}" data-install-app>${ICONS.download}<span>${t("installAppBtn")}</span></button>`;
}

function renderSkeletonCards(count, gridClass) {
  const items = [];
  for (let i = 0; i < count; i++) {
    items.push(`
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-line is-meta"></div>
        <div class="skeleton-line is-title"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line is-short"></div>
      </div>
    `);
  }
  return `<div class="${gridClass || "grid-2"}" aria-busy="true" aria-label="Loading">${items.join("")}</div>`;
}

function renderUrgentSkeleton() {
  return `
    <div class="skeleton-urgent" aria-busy="true" aria-label="Loading">
      <div class="skeleton-line is-meta" style="width:28%;"></div>
      <div class="skeleton-line is-title" style="width:65%;"></div>
      <div class="skeleton-line is-short" style="width:82%;"></div>
    </div>
  `;
}

function renderMapPlaceholder(embedUrl, labelText, directionsUrl) {
  const safeEmbed = safeUrl(embedUrl, "");
  const safeDir = safeUrl(directionsUrl, "");
  const dirBtnHtml = safeDir
    ? `<div class="map-actions"><a href="${escapeHtml(safeDir)}"${externalLinkAttrs(safeDir)} class="btn btn-outline" style="width:100%;">${ICONS.pin}<span>${t("openInMapsBtn")}</span></a></div>`
    : "";
  if (safeEmbed && safeEmbed !== "#") {
    return `<div class="map-box"><iframe src="${escapeHtml(safeEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="${escapeHtml(labelText)}"></iframe></div>${dirBtnHtml}`;
  }
  return `
    <div class="map-box">
      <div class="map-placeholder-inner">
        ${ICONS.pin}
        <strong style="font-size:0.86rem;color:var(--text-primary);">${escapeHtml(labelText)}</strong>
        <span style="font-size:0.78rem;color:var(--text-muted);max-width:42ch;">${safeDir ? t("mapPlaceholderHint") : t("mapComingSoonHint")}</span>
      </div>
    </div>
    ${dirBtnHtml}
  `;
}

function renderPageHelpers() {
  return `
    <div class="page-helpers">
      <a href="#home" class="btn btn-outline">${ICONS.home}<span>${t("backToHome")}</span></a>
      <button type="button" class="btn btn-outline" data-back-to-top>${ICONS.up}<span>${t("backToTop")}</span></button>
    </div>
  `;
}

/* =========================================================================
   6. VIEW RENDERERS (HOME, SERBISYO, PROYEKTO, TUNGKOL, EMERGENCY, REPORT)
   ========================================================================= */
function renderHomeView() {
  const hall = BARANGAY_CONFIG.hall;
  const liveAnnouncements = (BARANGAY_CONFIG.announcements || []).filter((a) => a && a.isLive);
  const newestUrgent = liveAnnouncements.find((a) => a.urgent) || liveAnnouncements[0] || null;
  const isFil = state.lang === "fil";

  /* Merged 2x3 Quick-Tap Tiles (Swapping one tile for Barangay Clearance, zero duplicates) */
  const tiles = [
    {
      href: "#emergency",
      emergency: true,
      icon: ICONS.emergency,
      primary: isFil ? "Emergency Hotlines" : "Emergency Hotlines",
      secondary: isFil ? "Tumawag sa 911 at Barangay (1-Tap)" : "Call 911 & Barangay Desk (1-Tap)"
    },
    {
      href: "#serbisyo/clearance",
      emergency: false,
      icon: ICONS.clearance,
      primary: isFil ? "Kumuha ng Barangay Clearance" : "Get a Barangay Clearance",
      secondary: isFil ? "Get a Barangay Clearance" : "Kumuha ng Barangay Clearance"
    },
    {
      href: "#serbisyo",
      emergency: false,
      icon: ICONS.services,
      primary: isFil ? "Mga Serbisyo at Pasilidad" : "Services & Facilities",
      secondary: isFil ? "Residency, Indigency, Health, Daycare" : "Residency, Indigency, Health, Daycare"
    },
    {
      href: "#report",
      emergency: false,
      icon: ICONS.report,
      primary: isFil ? "Mag-report ng Problema" : "Report a Concern",
      secondary: isFil ? "Mag-report o Subaybayan ang Ticket" : "Submit Report or Track a Ticket"
    },
    {
      href: "#proyekto",
      emergency: false,
      icon: ICONS.projects,
      primary: (isOptionalTabEnabled("Transparency") || isOptionalTabEnabled("Ordinances"))
        ? (isFil ? "Mga Proyekto, BFDP at Ordinansa" : "Projects, BFDP & Ordinances")
        : (isFil ? "Mga Proyekto ng Barangay" : "Barangay Projects"),
      secondary: (isOptionalTabEnabled("Transparency") || isOptionalTabEnabled("Ordinances"))
        ? (isFil ? "Transparency, Budget at Ordinansa" : "Transparency, Budget & Ordinances")
        : (isFil ? "Kasalukuyan at Natapos na Proyekto" : "Ongoing & Completed Projects")
    },
    {
      href: isOptionalTabEnabled("GarbageSchedule") ? "#tungkol/garbage" : "#tungkol",
      emergency: false,
      icon: ICONS.about,
      primary: isOptionalTabEnabled("GarbageSchedule")
        ? (isFil ? "Basura, Purok at mga Opisyal" : "Garbage Schedule, Puroks & Officials")
        : (isFil ? "Mga Opisyal at Impormasyon" : "Officials & Barangay Info"),
      secondary: isOptionalTabEnabled("GarbageSchedule")
        ? (isFil ? "Iskedyul ng Basura, Lupon at Hall Info" : "Collection Schedule, Lupon & Hall Info")
        : (isFil ? "Sanggunian, Lupon at Barangay Hall" : "Council, Lupon & Barangay Hall")
    }
  ];

  const shareUrl = `${window.location.href.split("#")[0]}${state.qrTargetHash}`;

  return `
    <div class="container view-section">
      <!-- Hero Welcome -->
      <section class="hero-card" aria-label="Welcome">
        <div class="hero-stripe" aria-hidden="true"></div>
        <div class="hero-layout">
          <div class="hero-seal">${renderSealMarkup()}</div>
          <div>
            ${renderHallStatusBadge(false)}
            <p class="hero-eyebrow">${t("heroEyebrow")}</p>
            <h1 class="hero-title">${escapeHtml(BARANGAY_CONFIG.barangayName)}, ${escapeHtml(BARANGAY_CONFIG.cityProvince)}</h1>
            <p class="hero-welcome">${t("heroWelcome")}</p>
            <div class="hero-meta-strip">
              <span><strong>${t("heroHoursLabel")}</strong> ${escapeHtml(bi(hall.officeHours))}</span>
              <span><strong>${t("heroAddrLabel")}</strong> ${escapeHtml(bi(hall.address))}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Newest Urgent Announcement Spotlight (Right Below Hero) -->
      ${state.isInitialLoading ? renderUrgentSkeleton() : (newestUrgent ? `
        <section class="urgent-spotlight" aria-label="Urgent Announcement">
          <div>
            <div class="urgent-header-row">
              <span class="urgent-tag">${t("urgentTag")}</span>
              <span class="meta-line tabular-nums" style="color:#991b1b;">
                <span>${escapeHtml(bi(newestUrgent.date))}</span>
                ${bi(newestUrgent.category) ? `<span aria-hidden="true">&middot;</span><span>${escapeHtml(bi(newestUrgent.category))}</span>` : ""}
                ${(newestUrgent.isLive || isTabLive("Announcements")) ? "" : `<span aria-hidden="true">&middot;</span><span>${t("sampleBadge")}</span>`}
              </span>
            </div>
            <h2 class="urgent-title">${escapeHtml(bi(newestUrgent.title))}</h2>
            <p class="urgent-body announcement-text">${escapeHtml(bi(newestUrgent.summary))}</p>
          </div>
          <div class="urgent-actions">
            <button type="button" class="btn-share-sm" data-share-announcement="${escapeHtml(newestUrgent.id)}">
              ${ICONS.share}<span>${t("shareAnnBtn")}</span>
            </button>
            <a href="#home/announcements" class="urgent-link" id="btn-jump-announcements">${t("urgentViewAll")}</a>
          </div>
        </section>
      ` : "")}

      <!-- Merged 2x3 Quick-Tap Tiles Grid -->
      <section class="section-block" aria-labelledby="home-quick-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="home-quick-heading">${t("quickSectionTitle")}</h2>
            <p class="section-sub">${t("quickSectionSub")}</p>
          </div>
        </div>
        <div class="quick-tiles-grid">
          ${tiles.map((tile) => `
            <a href="${tile.href}" class="quick-tile ${tile.emergency ? "is-emergency" : ""}">
              <span class="quick-tile-icon">${tile.icon}</span>
              <div>
                <span class="quick-tile-primary">${escapeHtml(tile.primary)}</span>
                <span class="quick-tile-secondary">${escapeHtml(tile.secondary)}</span>
              </div>
            </a>
          `).join("")}
        </div>
      </section>

      <!-- Latest Announcements -->
      <section class="section-block" id="sub-announcements" aria-labelledby="home-ann-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="home-ann-heading">${t("announcementsTitle")}</h2>
            <p class="section-sub">${t("announcementsSub")}</p>
          </div>
        </div>
        ${state.isInitialLoading ? renderSkeletonCards(4, "grid-2") : (BARANGAY_CONFIG.announcements.length === 0 ? `
        <div class="card"><p class="card-text" style="margin:0;">${t("announcementsEmpty")}</p></div>
        ` : `
        <div class="grid-2">
          ${BARANGAY_CONFIG.announcements.map((a) => `
            <article class="card" id="${escapeHtml(announcementSlug(a.id))}">
              ${a.photoUrl ? `
                <div class="announcement-media">
                  <img
                    src="${escapeHtml(a.photoUrl)}"
                    alt="${escapeHtml(bi(a.title))}"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    class="announcement-photo"
                  />
                  <div class="media-placeholder announcement-photo-fallback" style="display:none;margin-bottom:0;">
                    ${projectIllustration("daycare")}
                    <span class="media-caption">${t("photoPlaceholderTag")}</span>
                  </div>
                </div>
              ` : ""}
              <div class="meta-line tabular-nums">
                ${a.urgent ? `<span class="urgent-tag">${t("urgentTag")}</span>` : ""}
                <span>${escapeHtml(bi(a.date))}</span>
                ${bi(a.category) ? `<span aria-hidden="true">&middot;</span><span>${escapeHtml(bi(a.category))}</span>` : ""}
                ${(a.isLive || isTabLive("Announcements")) ? "" : `<span aria-hidden="true">&middot;</span><span class="sample-label">${t("sampleBadge")}</span>`}
              </div>
              <h3 class="card-title">${escapeHtml(bi(a.title))}</h3>
              <p class="card-text announcement-text">${escapeHtml(bi(a.summary))}</p>
              <div class="card-share-footer">
                <a href="#${escapeHtml(announcementSlug(a.id))}" class="field-hint tabular-nums" style="text-decoration:none;color:var(--text-muted);">#${escapeHtml(announcementSlug(a.id))}</a>
                <button type="button" class="btn-share-sm" data-share-announcement="${escapeHtml(a.id)}">
                  ${ICONS.share}<span>${t("shareAnnBtn")}</span>
                </button>
              </div>
            </article>
          `).join("")}
        </div>
        `)}
      </section>

      <!-- Upcoming Events (Auto-Hides Past Events) -->
      <section class="section-block" id="sub-events" aria-labelledby="home-events-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="home-events-heading">${t("eventsTitle")}</h2>
            <p class="section-sub">${t("eventsSub")}</p>
          </div>
        </div>
        ${state.isInitialLoading ? renderSkeletonCards(3, "grid-2") : renderUpcomingEventsMarkup()}
      </section>

      <!-- Official Facebook Page & Share QR Code -->
      <section class="section-block">
        <div class="grid-2">
          <div class="card">
            <div class="meta-line">
              <span class="official-label">${t("officialBadge")}</span>
              <span aria-hidden="true">&middot;</span>
              <span>Facebook</span>
            </div>
            <h2 class="card-title" style="font-size:1.15rem;">${t("fbTitle")}</h2>
            <p class="card-text">${t("fbSub")}</p>
            <div class="fb-official-box">
              <strong style="color:var(--text-primary);font-size:0.95rem;">${escapeHtml(hall.facebookName)}</strong>
              <ul class="fb-official-list">
                ${(t("fbBullets") || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
              </ul>
            </div>
            <div style="margin-top:14px;">
              <a href="${escapeHtml(hall.facebookUrl)}"${externalLinkAttrs(hall.facebookUrl)} class="btn btn-primary" id="home-fb-btn">${t("fbFollowBtn")}</a>
            </div>
          </div>

          <div class="card">
            <div class="meta-line">
              <span>Barangay Hall Poster</span>
              <span aria-hidden="true">&middot;</span>
              <span>Live QR Code</span>
            </div>
            <h2 class="card-title" style="font-size:1.15rem;">${t("shareTitle")}</h2>
            <p class="card-text">${t("shareSub")}</p>
            <div class="qr-layout" style="margin-top:14px;">
              <div class="qr-frame" id="qr-code-container">${QR_GEN.toSvg(shareUrl, `QR Code for ${shareUrl}`)}</div>
              <div style="flex:1;min-width:0;width:100%;">
                <label for="qr-section-select" class="field-label" style="font-size:0.82rem;">Target Section (Hash Link)</label>
                <select id="qr-section-select" class="field-select" style="margin-bottom:10px;">
                  <option value="#home" ${state.qrTargetHash === "#home" ? "selected" : ""}>#home — ${t("navHome")}</option>
                  <option value="#serbisyo" ${state.qrTargetHash === "#serbisyo" ? "selected" : ""}>#serbisyo — ${t("navServices")}</option>
                  <option value="#serbisyo/clearance" ${state.qrTargetHash === "#serbisyo/clearance" ? "selected" : ""}>#serbisyo/clearance — Barangay Clearance</option>
                  <option value="#proyekto" ${state.qrTargetHash === "#proyekto" ? "selected" : ""}>#proyekto — ${t("navProjects")}</option>
                  <option value="#emergency" ${state.qrTargetHash === "#emergency" ? "selected" : ""}>#emergency — ${t("navEmergency")}</option>
                  <option value="#report" ${state.qrTargetHash === "#report" ? "selected" : ""}>#report — ${t("ddReport")}</option>
                </select>
                <p class="field-hint tabular-nums" style="word-break:break-all;margin-bottom:10px;" id="qr-url-preview">${escapeHtml(shareUrl)}</p>
                <div class="action-row-wrap">
                  <button type="button" class="btn btn-primary" id="btn-print-qr-poster">${ICONS.printer}<span>${t("printQrPosterBtn")}</span></button>
                  <button type="button" class="btn btn-outline" id="btn-copy-qr-link">${t("shareCopyBtn")}</button>
                  ${renderInstallButton("btn-outline")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function getFilteredServices() {
  const q = state.serviceQuery.trim().toLowerCase();
  return BARANGAY_CONFIG.services.filter((s) => {
    if (!q) return true;
    const haystack = [
      s.title.fil, s.title.en, s.summary.fil, s.summary.en,
      s.keywords, s.fee.fil, s.fee.en, s.whereToGo.fil, s.whereToGo.en
    ].join(" ").toLowerCase();
    return haystack.includes(q);
  });
}

function renderServicesListMarkup(filteredServices) {
  if (state.isInitialLoading) {
    return renderSkeletonCards(4, "grid-2");
  }
  if (filteredServices.length === 0) {
    return `
      <div class="card" style="text-align:center;padding:32px 20px;">
        <h3 class="card-title">${t("searchEmptyTitle")}</h3>
        <p class="card-text" style="margin-bottom:14px;">${t("searchEmptyDesc")}</p>
        <button type="button" class="btn btn-outline" id="btn-reset-search">${t("searchClear")}</button>
      </div>
    `;
  }
  const srvFallback = renderFallbackBadge("Services");
  return `
    <div class="grid-2">
      ${filteredServices.map((s) => `
        <article class="card" id="sub-${escapeHtml(s.id)}">
          <div class="meta-line">
            ${srvFallback ? `${srvFallback}<span aria-hidden="true">&middot;</span>` : ""}
            <span>${t("ddServicesReqs")}</span>
          </div>
          <h3 class="card-title">${escapeHtml(bi(s.title))}</h3>
          <p class="card-text">${escapeHtml(bi(s.summary))}</p>

          <div style="margin-top:12px;">
            <strong style="font-size:0.86rem;color:var(--text-primary);">${t("reqHeading")}</strong>
            <ul class="req-list">
              ${bi(s.requirements).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
            </ul>
          </div>

          <div class="detail-list tabular-nums">
            <div class="detail-row">
              <span class="detail-label">${t("feeLabel")}</span>
              <span class="detail-value">${escapeHtml(bi(s.fee))}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">${t("timeLabel")}</span>
              <span class="detail-value">${escapeHtml(bi(s.processingTime))}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">${t("whereLabel")}</span>
              <span class="detail-value">${escapeHtml(bi(s.whereToGo))}</span>
            </div>
          </div>

          <div class="card-share-footer" style="justify-content:flex-end;">
            <button type="button" class="btn-share-sm" data-print-service="${escapeHtml(s.id)}">
              ${ICONS.printer}<span>${t("printChecklistBtn")}</span>
            </button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderServicesView() {
  const filteredServices = getFilteredServices();
  const facFallback = renderFallbackBadge("Facilities");
  const progFallback = renderFallbackBadge("Programs");

  return `
    <div class="container view-section">
      <div class="page-header">
        <div class="page-kicker">${t("servicesKicker")}</div>
        <h1 class="page-title">${t("servicesPageTitle")}</h1>
        <p class="page-desc">${t("servicesPageDesc")}</p>
      </div>

      <!-- Services Search & Document Cards -->
      <section class="section-block" aria-labelledby="srv-list-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="srv-list-heading">${t("ddServicesReqs")}</h2>
          </div>
          <span class="meta-line tabular-nums" id="services-count-label">${t("searchCount")(filteredServices.length)}</span>
        </div>

        <div class="search-box" id="service-search-box">
          ${ICONS.search}
          <label for="service-search-input" class="sr-only">${t("searchPlaceholder")}</label>
          <input
            type="search"
            id="service-search-input"
            class="search-input"
            placeholder="${escapeHtml(t("searchPlaceholder"))}"
            value="${escapeHtml(state.serviceQuery)}"
          />
          ${state.serviceQuery ? `<button type="button" class="search-clear" id="btn-clear-search">${t("searchClear")}</button>` : ""}
        </div>

        <div id="services-list-region">
          ${renderServicesListMarkup(filteredServices)}
        </div>

        <div class="info-notice">
          <strong style="display:block;font-size:0.95rem;color:var(--brand-blue);margin-bottom:4px;">${t("officeHoursHeading")}</strong>
          <p class="card-text" style="margin-bottom:4px;"><strong>${t("heroHoursLabel")}</strong> ${escapeHtml(bi(BARANGAY_CONFIG.hall.officeHours))}</p>
          <p class="card-text">${escapeHtml(bi(BARANGAY_CONFIG.hall.holidayNote))}</p>
        </div>
      </section>

      <!-- Citizen's Charter (shown when Charter Sheet tab is configured) -->
      ${isOptionalTabEnabled("Charter") ? `
      <section class="section-block" id="sub-charter" aria-labelledby="charter-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="charter-heading">${t("charterTitle")}</h2>
            <p class="section-sub">${t("charterSub")}</p>
          </div>
          ${renderFallbackBadge("Charter")}
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${t("colStep")}</th>
                <th>${t("colClient")}</th>
                <th>${t("colAgency")}</th>
                <th>${t("colTime")}</th>
                <th>${t("colDesk")}</th>
              </tr>
            </thead>
            <tbody class="tabular-nums">
              ${BARANGAY_CONFIG.citizensCharter.map((row) => `
                <tr>
                  <td><strong>${escapeHtml(row.step)}</strong></td>
                  <td>${escapeHtml(bi(row.clientAction))}</td>
                  <td>${escapeHtml(bi(row.agencyAction))}</td>
                  <td style="white-space:nowrap;">${escapeHtml(bi(row.time))}</td>
                  <td>${escapeHtml(bi(row.desk))}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
      ` : ""}

      <!-- Community Facilities -->
      <section class="section-block" id="sub-facilities" aria-labelledby="facilities-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="facilities-heading">${t("facilitiesTitle")}</h2>
            <p class="section-sub">${t("facilitiesSub")}</p>
          </div>
        </div>
        ${state.isInitialLoading ? renderSkeletonCards(2, "grid-2") : `
        <div class="grid-2">
          ${BARANGAY_CONFIG.facilities.map((fac) => `
            <article class="card">
              ${fac.photoUrl ? `
                <div class="facility-media">
                  <img
                    src="${escapeHtml(fac.photoUrl)}"
                    alt="${escapeHtml(bi(fac.name))}"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    class="facility-photo"
                    data-fallback-img="true"
                  />
                  <div class="media-placeholder" style="display:none;margin-bottom:0;">
                    ${projectIllustration("daycare")}
                    <span class="media-caption">${t("photoPlaceholderTag")}</span>
                  </div>
                </div>
              ` : ""}
              ${facFallback ? `<div class="meta-line">${facFallback}</div>` : ""}
              <h3 class="card-title">${escapeHtml(bi(fac.name))}</h3>
              <p class="card-text">${escapeHtml(bi(fac.notes))}</p>
              <div class="detail-list tabular-nums">
                <div class="detail-row">
                  <span class="detail-label">${t("addressLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(fac.address))}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">${t("hoursLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(fac.hours))}</span>
                </div>
                ${fac.hotlineDisplay ? `
                <div class="detail-row">
                  <span class="detail-label">${t("hotlineLabel")}</span>
                  <span class="detail-value">
                    <a href="tel:${escapeHtml(fac.hotlineTel)}" style="font-weight:700;">${escapeHtml(fac.hotlineDisplay)}</a>
                  </span>
                </div>
                ` : ""}
              </div>
              ${renderMapPlaceholder(fac.mapEmbedUrl, bi(fac.name), fac.mapDirectionsUrl)}
            </article>
          `).join("")}
        </div>
        `}
      </section>

      <!-- Programs for Residents -->
      <section class="section-block" id="sub-programs" aria-labelledby="programs-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="programs-heading">${t("programsTitle")}</h2>
            <p class="section-sub">${t("programsSub")}</p>
          </div>
        </div>
        <div class="grid-2">
          ${BARANGAY_CONFIG.programs.map((prog) => `
            <article class="card">
              ${progFallback ? `<div class="meta-line">${progFallback}</div>` : ""}
              <h3 class="card-title">${escapeHtml(bi(prog.title))}</h3>
              <div class="detail-list" style="margin-top:8px;">
                <div class="detail-row">
                  <span class="detail-label">${t("offersLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(prog.offers))}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">${t("approachLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(prog.approach))}</span>
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      </section>

      <!-- Printable Forms / Downloads (Google Drive Links via Downloads Tab) -->
      <section class="section-block" id="sub-downloads" aria-labelledby="downloads-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="downloads-heading">${t("downloadsTitle")}</h2>
            <p class="section-sub">${t("downloadsSub")}</p>
          </div>
        </div>
        ${state.isInitialLoading ? renderSkeletonCards(2, "grid-2") : `
        <div class="grid-2">
          ${(BARANGAY_CONFIG.downloads || []).map((dl) => {
            const isPlaceholder = !dl.fileUrl || dl.fileUrl === "#download-placeholder";
            const dlFallback = renderFallbackBadge("Downloads", dl.isLive);
            return `
              <article class="card download-card">
                <div>
                  <div class="meta-line">
                    ${dlFallback ? `${dlFallback}<span aria-hidden="true">&middot;</span>` : ""}
                    <span>Google Drive / PDF</span>
                  </div>
                  <div class="download-head" style="margin-top:6px;">
                    <div class="download-icon-box" aria-hidden="true">${ICONS.services}</div>
                    <div style="min-width:0;">
                      <h3 class="card-title" style="margin-top:0;">${escapeHtml(bi(dl.title))}</h3>
                      <p class="card-text">${escapeHtml(bi(dl.description))}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <a
                    href="${escapeHtml(isPlaceholder ? "#download-placeholder" : dl.fileUrl)}"
                    ${isPlaceholder ? 'data-download-placeholder="true"' : 'target="_blank" rel="noopener noreferrer"'}
                    class="btn btn-outline"
                    style="width:100%;"
                  >
                    ${ICONS.download}<span>${t("downloadOpenBtn")}</span>
                  </a>
                </div>
              </article>
            `;
          }).join("")}
        </div>
        `}
      </section>

      ${renderPageHelpers()}
    </div>
  `;
}

function getUpcomingEvents() {
  const now = Date.now();
  const list = Array.isArray(BARANGAY_CONFIG.events) ? BARANGAY_CONFIG.events : [];
  const parsed = [];
  list.forEach((ev) => {
    if (!ev) return;
    const endDt = ev.eventEndMs
      ? new Date(ev.eventEndMs)
      : parseSheetDate(ev.date, true);
    if (!endDt) return;
    if (endDt.getTime() < now) return;
    const displayDt = parseSheetDate(ev.date, false) || endDt;
    parsed.push({
      ...ev,
      _sortMs: displayDt.getTime(),
      _displayDt: displayDt
    });
  });
  parsed.sort((a, b) => a._sortMs - b._sortMs);
  return parsed;
}

function renderUpcomingEventsMarkup() {
  const upcoming = getUpcomingEvents();
  if (upcoming.length === 0) {
    return `<div class="card"><p class="card-text" style="margin:0;">${t("eventsEmpty")}</p></div>`;
  }
  const monthsFil = ["Ene", "Peb", "Mar", "Abr", "May", "Hun", "Hul", "Ago", "Set", "Okt", "Nob", "Dis"];
  const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const months = state.lang === "fil" ? monthsFil : monthsEn;

  return `
    <div class="grid-2">
      ${upcoming.map((ev) => {
        const mLabel = months[ev._displayDt.getMonth()];
        const dLabel = String(ev._displayDt.getDate()).padStart(2, "0");
        const fullDate = formatBilingualDate(ev._displayDt);
        return `
          <article class="card event-card">
            <div class="event-date-box tabular-nums" aria-label="${escapeHtml(bi(fullDate))}">
              <div class="event-month">${escapeHtml(mLabel)}</div>
              <div class="event-day">${escapeHtml(dLabel)}</div>
            </div>
            <div class="event-body">
              <div class="meta-line tabular-nums">
                <span>${escapeHtml(bi(fullDate))}</span>
                ${ev.isLive ? "" : `<span aria-hidden="true">&middot;</span><span class="sample-label">${t("sampleBadge")}</span>`}
              </div>
              <h3 class="card-title" style="margin-top:2px;">${escapeHtml(bi(ev.title))}</h3>
              <div class="event-meta tabular-nums">
                ${ev.time ? `<span><strong>${t("eventTimeLabel")}</strong> ${escapeHtml(ev.time)}</span>` : ""}
                ${bi(ev.location) ? `<span><strong>${t("eventLocLabel")}</strong> ${escapeHtml(bi(ev.location))}</span>` : ""}
              </div>
              ${bi(ev.details) ? `<p class="card-text">${escapeHtml(bi(ev.details))}</p>` : ""}
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderProjectMedia(proj) {
  const photos = Array.isArray(proj.photoUrls)
    ? proj.photoUrls.filter(Boolean).slice(0, 3)
    : (proj.photoUrl ? [proj.photoUrl] : []);
  const titleText = bi(proj.name);

  if (photos.length === 0) {
    return `
      <div class="media-placeholder">
        ${projectIllustration(proj.svgType)}
        <span class="media-caption">${t("photoPlaceholderTag")}</span>
      </div>
    `;
  }

  if (photos.length === 1) {
    return `
      <div class="project-media">
        <img
          src="${escapeHtml(photos[0])}"
          alt="${escapeHtml(titleText)}"
          loading="lazy"
          referrerpolicy="no-referrer"
          class="project-photo"
          data-fallback-img="true"
        />
        <div class="media-placeholder" style="display:none;margin-bottom:0;">
          ${projectIllustration(proj.svgType)}
          <span class="media-caption">${t("photoPlaceholderTag")}</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="project-gallery" data-project-gallery="${escapeHtml(proj.id)}">
      <div class="gallery-viewport">
        <div class="gallery-track" role="region" tabindex="0" aria-label="${escapeHtml(titleText)}">
          ${photos.map((url, idx) => `
            <div class="gallery-slide">
              <img
                src="${escapeHtml(url)}"
                alt="${escapeHtml(t("galleryPhotoAlt")(titleText, idx + 1, photos.length))}"
                loading="lazy"
                referrerpolicy="no-referrer"
                class="gallery-photo"
                data-fallback-img="true"
              />
              <div class="media-placeholder gallery-slide-fallback" style="display:none;">
                ${projectIllustration(proj.svgType)}
                <span class="media-caption">${t("photoPlaceholderTag")}</span>
              </div>
            </div>
          `).join("")}
        </div>
        <span class="gallery-counter tabular-nums" data-gallery-counter>1 / ${photos.length}</span>
        <button type="button" class="gallery-nav-btn is-prev" data-gallery-prev aria-label="${escapeHtml(t("galleryPrevAria"))}">&#8249;</button>
        <button type="button" class="gallery-nav-btn is-next" data-gallery-next aria-label="${escapeHtml(t("galleryNextAria"))}">&#8250;</button>
      </div>
      <div class="gallery-footer">
        <div class="gallery-dots" role="tablist" aria-label="${escapeHtml(titleText)}">
          ${photos.map((_, idx) => `
            <button
              type="button"
              class="gallery-dot ${idx === 0 ? "is-active" : ""}"
              data-gallery-dot="${idx}"
              aria-label="${escapeHtml(t("galleryPhotoAlt")(titleText, idx + 1, photos.length))}"
              aria-selected="${idx === 0 ? "true" : "false"}"
            ></button>
          `).join("")}
        </div>
        <span class="gallery-hint">${t("gallerySwipeHint")}</span>
      </div>
    </div>
  `;
}

function inferBfdpCategory(doc) {
  if (doc && doc.category) return String(doc.category).trim().toLowerCase();
  const hay = [doc && doc.type && doc.type.fil, doc && doc.type && doc.type.en, doc && doc.title && doc.title.fil, doc && doc.title && doc.title.en].join(" ").toLowerCase();
  if (hay.includes("sk ") || hay.includes("abyip") || hay.includes("kabataan")) return "sk";
  if (hay.includes("procurement") || hay.includes("bid") || hay.includes("quotation") || hay.includes("award")) return "procurement";
  if (hay.includes("20%") || hay.includes("bdrrmf") || hay.includes("dev fund") || hay.includes("development fund")) return "funds";
  if (hay.includes("utilization") || hay.includes("income") || hay.includes("expenditure") || hay.includes("paggastos")) return "utilization";
  return "budget";
}

function getFilteredOrdinances() {
  const q = state.ordinanceQuery.trim().toLowerCase();
  return (BARANGAY_CONFIG.ordinances || []).filter((ord) => {
    if (!q) return true;
    const hay = [
      ord.code, ord.year, ord.topic,
      ord.title && ord.title.fil, ord.title && ord.title.en,
      ord.summary && ord.summary.fil, ord.summary && ord.summary.en,
      ord.penalty && ord.penalty.fil, ord.penalty && ord.penalty.en
    ].join(" ").toLowerCase();
    return hay.includes(q);
  });
}

function renderOrdinancesListMarkup(list) {
  if (list.length === 0) {
    return `<div class="card"><p class="card-text" style="margin:0;">${t("ordinanceEmpty")}</p></div>`;
  }
  return `
    <div class="grid-2">
      ${list.map((ord) => {
        const pdfUrl = safeUrl(ord.fileUrl, "");
        return `
          <article class="card">
            <div class="meta-line" style="justify-content:space-between;">
              <span class="ordinance-code tabular-nums">${escapeHtml(ord.code || "")}</span>
              ${ord.year ? `<span class="tabular-nums">${escapeHtml(ord.year)}</span>` : ""}
            </div>
            <h3 class="card-title">${escapeHtml(bi(ord.title))}</h3>
            <p class="card-text">${escapeHtml(bi(ord.summary))}</p>
            ${bi(ord.penalty) ? `
              <div class="detail-list" style="margin-top:10px;">
                <div class="detail-row">
                  <span class="detail-label">${t("ordinancePenaltyLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(ord.penalty))}</span>
                </div>
              </div>
            ` : ""}
            ${pdfUrl && pdfUrl !== "#" ? `
              <div class="card-share-footer" style="justify-content:flex-end;">
                <a href="${escapeHtml(pdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn-share-sm">
                  ${ICONS.download}<span>${t("openDocumentBtn")}</span>
                </a>
              </div>
            ` : ""}
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderProjectsView() {
  const allProjects = BARANGAY_CONFIG.projects;
  const counts = {
    all: allProjects.length,
    planned: allProjects.filter((p) => p.status === "planned").length,
    ongoing: allProjects.filter((p) => p.status === "ongoing").length,
    completed: allProjects.filter((p) => p.status === "completed").length
  };
  const filtered = state.projectFilter === "all"
    ? allProjects
    : allProjects.filter((p) => p.status === state.projectFilter);

  const statusLabel = (st) => {
    if (st === "planned") return t("filterPlanned");
    if (st === "ongoing") return t("filterOngoing");
    return t("filterCompleted");
  };

  const allDocs = BARANGAY_CONFIG.transparency || [];
  const bfdpTabs = [
    { key: "all", label: t("bfdpFilterAll") },
    { key: "budget", label: t("bfdpFilterBudget") },
    { key: "utilization", label: t("bfdpFilterUtilization") },
    { key: "funds", label: t("bfdpFilterFunds") },
    { key: "procurement", label: t("bfdpFilterProcurement") },
    { key: "sk", label: t("bfdpFilterSk") }
  ];
  const filteredDocs = state.bfdpFilter === "all"
    ? allDocs
    : allDocs.filter((d) => inferBfdpCategory(d) === state.bfdpFilter);

  const filteredOrdinances = getFilteredOrdinances();

  return `
    <div class="container view-section">
      <div class="page-header">
        <div class="page-kicker">${t("projectsKicker")}</div>
        <h1 class="page-title">${t("projectsPageTitle")}</h1>
        <p class="page-desc">${t("projectsPageDesc")}</p>
      </div>

      <section class="section-block" aria-labelledby="proj-list-heading">
        <div class="section-head">
          <h2 class="section-title" id="proj-list-heading">${t("ddProjects")}</h2>
        </div>

        <div class="filter-bar" role="group" aria-label="Filter projects by status">
          ${["all", "planned", "ongoing", "completed"].map((key) => `
            <button type="button" class="filter-btn tabular-nums ${state.projectFilter === key ? "is-active" : ""}" data-project-filter="${key}">
              ${t("filter" + key.charAt(0).toUpperCase() + key.slice(1))} (${counts[key]})
            </button>
          `).join("")}
        </div>

        ${state.isInitialLoading ? renderSkeletonCards(2, "grid-2") : `
        <div class="grid-2">
          ${filtered.map((proj) => {
            const projFallback = renderFallbackBadge("Projects", proj.isLive);
            return `
            <article class="card">
              ${renderProjectMedia(proj)}
              <div class="meta-line" style="justify-content:space-between;">
                <span class="status-text status-${escapeHtml(proj.status)}">${statusLabel(proj.status)}</span>
                ${projFallback}
              </div>
              <h3 class="card-title">${escapeHtml(bi(proj.name))}</h3>
              <p class="card-text">${escapeHtml(bi(proj.description))}</p>

              <div class="progress-wrap tabular-nums">
                <div class="progress-head">
                  <span>${t("progressLabel")}</span>
                  <span>${proj.progress}%</span>
                </div>
                <div class="progress-track" role="progressbar" aria-valuenow="${proj.progress}" aria-valuemin="0" aria-valuemax="100">
                  <div class="progress-fill is-${escapeHtml(proj.status)}" style="width:${proj.progress}%;"></div>
                </div>
              </div>

              <div class="detail-list tabular-nums">
                <div class="detail-row">
                  <span class="detail-label">${t("startLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(proj.startDate))}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">${t("targetLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(proj.targetDate))}</span>
                </div>
              </div>
            </article>
          `;
          }).join("")}
        </div>
        `}
      </section>

      <!-- Transparency / DILG Barangay Full Disclosure Policy (BFDP) -->
      ${isOptionalTabEnabled("Transparency") ? `
      <section class="section-block" id="sub-transparency" aria-labelledby="transparency-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="transparency-heading">${t("transparencyTitle")}</h2>
            <p class="section-sub">${t("transparencySub")}</p>
          </div>
          ${renderFallbackBadge("Transparency")}
        </div>

        ${allDocs.length === 0 ? `
          <div class="card"><p class="card-text" style="margin:0;">${t("transparencyNoData")}</p></div>
        ` : `
        <div class="filter-bar" role="group" aria-label="Filter BFDP documents">
          ${bfdpTabs.map((tab) => {
            const cnt = tab.key === "all"
              ? allDocs.length
              : allDocs.filter((d) => inferBfdpCategory(d) === tab.key).length;
            return `
              <button type="button" class="filter-btn tabular-nums ${state.bfdpFilter === tab.key ? "is-active" : ""}" data-bfdp-filter="${tab.key}">
                ${escapeHtml(tab.label)} (${cnt})
              </button>
            `;
          }).join("")}
        </div>

        ${filteredDocs.length === 0 ? `
          <div class="card"><p class="card-text" style="margin:0;">${t("bfdpEmpty")}</p></div>
        ` : `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${t("colDocType")}</th>
                <th>${t("colDocTitle")}</th>
                <th>${t("colPeriod")}</th>
                <th class="text-right">${t("colAmount")}</th>
                <th class="text-right">${t("colAction")}</th>
              </tr>
            </thead>
            <tbody class="tabular-nums">
              ${filteredDocs.map((doc) => {
                const docUrl = safeUrl(doc.fileUrl, "");
                return `
                <tr>
                  <td>${escapeHtml(bi(doc.type))}</td>
                  <td><strong>${escapeHtml(bi(doc.title))}</strong></td>
                  <td style="white-space:nowrap;">${escapeHtml(bi(doc.period))}</td>
                  <td class="text-right" style="white-space:nowrap;">${escapeHtml(doc.amount)}</td>
                  <td class="text-right" style="white-space:nowrap;">
                    <div style="display:inline-flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
                      <button type="button" class="btn btn-outline" style="min-height:36px;padding:6px 12px;font-size:0.82rem;" data-doc-id="${escapeHtml(doc.id)}">
                        ${t("viewSummaryBtn")}
                      </button>
                      ${docUrl && docUrl !== "#" ? `
                        <a href="${escapeHtml(docUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="min-height:36px;padding:6px 12px;font-size:0.82rem;">
                          ${ICONS.download}<span>PDF</span>
                        </a>
                      ` : ""}
                    </div>
                  </td>
                </tr>
              `;
              }).join("")}
            </tbody>
          </table>
        </div>
        `}
        `}
      </section>
      ` : ""}

      <!-- Barangay Ordinances & Resolutions Archive -->
      ${isOptionalTabEnabled("Ordinances") ? `
      <section class="section-block" id="sub-ordinances" aria-labelledby="ordinances-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="ordinances-heading">${t("ordinancesTitle")}</h2>
            <p class="section-sub">${t("ordinancesSub")}</p>
          </div>
          ${renderFallbackBadge("Ordinances")}
        </div>

        ${(BARANGAY_CONFIG.ordinances || []).length === 0 ? `
          <div class="card"><p class="card-text" style="margin:0;">${t("ordinancesNoData")}</p></div>
        ` : `
        <div class="search-box">
          ${ICONS.search}
          <label for="ordinance-search-input" class="sr-only">${t("ordinanceSearchPh")}</label>
          <input
            type="search"
            id="ordinance-search-input"
            class="search-input"
            placeholder="${escapeHtml(t("ordinanceSearchPh"))}"
            value="${escapeHtml(state.ordinanceQuery)}"
          />
        </div>

        <div id="ordinances-list-region">
          ${renderOrdinancesListMarkup(filteredOrdinances)}
        </div>
        `}
      </section>
      ` : ""}

      ${renderPageHelpers()}
    </div>
  `;
}

function getFilteredGarbageSchedule() {
  const q = state.garbageQuery.trim().toLowerCase();
  return (BARANGAY_CONFIG.garbageSchedule || []).filter((item) => {
    if (!q) return true;
    const hay = [
      item.purok, item.time,
      item.bioDays && item.bioDays.fil, item.bioDays && item.bioDays.en,
      item.nonBioDays && item.nonBioDays.fil, item.nonBioDays && item.nonBioDays.en,
      item.recyclableDays && item.recyclableDays.fil, item.recyclableDays && item.recyclableDays.en,
      item.sweeping && item.sweeping.fil, item.sweeping && item.sweeping.en
    ].join(" ").toLowerCase();
    return hay.includes(q);
  });
}

function renderGarbageListMarkup(list) {
  if (list.length === 0) {
    return `<div class="card"><p class="card-text" style="margin:0;">${t("siteSearchEmpty")}</p></div>`;
  }
  return `
    <div class="grid-2">
      ${list.map((g) => `
        <article class="card">
          <h3 class="card-title" style="margin-top:0;">${escapeHtml(g.purok)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 10px;">
            ${bi(g.bioDays) ? `<span class="waste-chip is-bio">${t("wasteBioLabel")}: ${escapeHtml(bi(g.bioDays))}</span>` : ""}
            ${bi(g.nonBioDays) ? `<span class="waste-chip is-nonbio">${t("wasteNonBioLabel")}: ${escapeHtml(bi(g.nonBioDays))}</span>` : ""}
            ${bi(g.recyclableDays) ? `<span class="waste-chip is-recyclable">${t("wasteRecyclableLabel")}: ${escapeHtml(bi(g.recyclableDays))}</span>` : ""}
          </div>
          <div class="detail-list tabular-nums">
            ${g.time ? `
              <div class="detail-row">
                <span class="detail-label">${t("garbageTimeLabel")}</span>
                <span class="detail-value">${escapeHtml(g.time)}</span>
              </div>
            ` : ""}
            ${bi(g.sweeping) ? `
              <div class="detail-row">
                <span class="detail-label">${t("garbageSweepLabel")}</span>
                <span class="detail-value">${escapeHtml(bi(g.sweeping))}</span>
              </div>
            ` : ""}
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderAboutView() {
  const hall = BARANGAY_CONFIG.hall;
  const prof = BARANGAY_CONFIG.profile || {};
  const facts = prof.facts || {};
  const lupon = BARANGAY_CONFIG.luponGuide || {};
  const settingsFallback = renderFallbackBadge("Settings");
  const filteredGarbage = getFilteredGarbageSchedule();

  return `
    <div class="container view-section">
      <div class="page-header">
        <div class="page-kicker">${t("aboutKicker")}</div>
        <h1 class="page-title">${t("aboutPageTitle")}</h1>
        <p class="page-desc">${t("aboutPageDesc")}</p>
      </div>

      <!-- Barangay Officials Grid -->
      <section class="section-block" aria-labelledby="officials-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="officials-heading">${t("officialsTitle")}</h2>
            <p class="section-sub">${t("officialsSub")}</p>
          </div>
          ${renderFallbackBadge("Officials")}
        </div>

        ${state.isInitialLoading ? renderSkeletonCards(6, "grid-3") : (() => {
          const allOffs = BARANGAY_CONFIG.officials || [];
          const getInitials = (rawName) => {
            const cleaned = String(rawName || "").replace(/\b(Hon|Kgd|Kagawad|Kap|Sec|Treas|Sk|Mr|Ms|Mrs|Dr|Engr|Atty)\.?\b/gi, "").trim();
            const parts = cleaned.split(/\s+/).filter((p) => p.length > 1 || /^[A-Z]$/i.test(p));
            if (parts.length === 0) return "BP";
            if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
            return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
          };
          const isCaptain = (off) => /punong barangay|captain/i.test(`${bi(off.position)} ${off.position && off.position.en || ""} ${off.position && off.position.fil || ""}`);
          const leadOff = allOffs.find(isCaptain) || null;
          const councilOffs = leadOff ? allOffs.filter((o) => o !== leadOff) : allOffs;
          const renderOfficialCard = (off, featured) => {
            const initials = getInitials(off.name);
            return `
            <article class="card official-card ${featured ? "is-captain" : ""}">
              <div class="official-avatar" aria-label="${escapeHtml(off.name)}">
                ${off.photoUrl ? `
                  <img
                    src="${escapeHtml(off.photoUrl)}"
                    alt="${escapeHtml(off.name)}"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    class="official-photo-img"
                    data-fallback-img="true"
                  />
                  <span class="official-avatar-fallback" style="display:none;" aria-hidden="true">${escapeHtml(initials)}</span>
                ` : `<span aria-hidden="true">${escapeHtml(initials)}</span>`}
              </div>
              <div style="min-width:0;flex:1;">
                <div class="official-role">${escapeHtml(bi(off.position))}</div>
                <h3 class="official-name">${escapeHtml(off.name)}</h3>
                ${bi(off.committee) ? `<p class="official-committee">${escapeHtml(bi(off.committee))}</p>` : ""}
                <div class="official-meta tabular-nums">
                  ${bi(off.location) ? `<div><strong>${t("officeLocLabel")}</strong> ${escapeHtml(bi(off.location))}</div>` : ""}
                  ${off.officePhone ? `<div><strong>${t("officePhoneLabel")}</strong> ${escapeHtml(off.officePhone)}</div>` : ""}
                </div>
              </div>
            </article>
            `;
          };
          return `
            ${leadOff ? `<div class="official-lead-wrap">${renderOfficialCard(leadOff, true)}</div>` : ""}
            ${councilOffs.length > 0 ? `<div class="grid-3">${councilOffs.map((off) => renderOfficialCard(off, false)).join("")}</div>` : ""}
          `;
        })()}
      </section>

      <!-- Barangay Profile, History, Vision & Mission -->
      <section class="section-block" id="sub-profile" aria-labelledby="profile-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="profile-heading">${t("profileTitle")}</h2>
            <p class="section-sub">${t("profileSub")}</p>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:14px;">
          <article class="card">
            <h3 class="card-title" style="margin-top:0;color:var(--brand-blue);">${t("visionHeading")}</h3>
            <p class="card-text">${escapeHtml(bi(prof.vision))}</p>
          </article>
          <article class="card">
            <h3 class="card-title" style="margin-top:0;color:var(--brand-blue);">${t("missionHeading")}</h3>
            <p class="card-text">${escapeHtml(bi(prof.mission))}</p>
          </article>
        </div>

        <article class="card">
          <h3 class="card-title" style="margin-top:0;">${t("historyHeading")}</h3>
          <p class="card-text">${escapeHtml(bi(prof.history))}</p>
          ${(() => {
            const factItems = [
              { label: t("factDistrictLabel"), value: bi(facts.cityDistrict) },
              { label: t("factZipLabel"), value: String(facts.zipCode || "").trim() },
              { label: t("factPuroksLabel"), value: bi(facts.purokCount) },
              { label: t("factFiestaLabel"), value: bi(facts.fiesta) }
            ].filter((f) => String(f.value || "").trim() !== "");
            if (!factItems.length) return "";
            return `
              <div class="facts-grid tabular-nums">
                ${factItems.map((f) => `
                  <div class="fact-tile">
                    <span class="fact-label">${f.label}</span>
                    <span class="fact-value">${escapeHtml(f.value)}</span>
                  </div>
                `).join("")}
              </div>
            `;
          })()}
        </article>
      </section>

      <!-- Garbage Collection & Street Sweeping Schedule -->
      ${isOptionalTabEnabled("GarbageSchedule") ? `
      <section class="section-block" id="sub-garbage" aria-labelledby="garbage-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="garbage-heading">${t("garbageTitle")}</h2>
            <p class="section-sub">${t("garbageSub")}</p>
          </div>
          ${renderFallbackBadge("GarbageSchedule")}
        </div>

        ${(BARANGAY_CONFIG.garbageSchedule || []).length === 0 ? `
          <div class="card"><p class="card-text" style="margin:0;">${t("garbageNoData")}</p></div>
        ` : `
        <div class="search-box">
          ${ICONS.search}
          <label for="garbage-search-input" class="sr-only">${t("garbageSearchPh")}</label>
          <input
            type="search"
            id="garbage-search-input"
            class="search-input"
            placeholder="${escapeHtml(t("garbageSearchPh"))}"
            value="${escapeHtml(state.garbageQuery)}"
          />
        </div>

        <div id="garbage-list-region">
          ${renderGarbageListMarkup(filteredGarbage)}
        </div>
        `}
      </section>
      ` : ""}

      <!-- Purok / Sitio Directory -->
      ${isOptionalTabEnabled("Puroks") ? `
      <section class="section-block" id="sub-puroks" aria-labelledby="puroks-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="puroks-heading">${t("puroksTitle")}</h2>
            <p class="section-sub">${t("puroksSub")}</p>
          </div>
          ${renderFallbackBadge("Puroks")}
        </div>

        ${(BARANGAY_CONFIG.puroks || []).length === 0 ? `
          <div class="card"><p class="card-text" style="margin:0;">${t("puroksNoData")}</p></div>
        ` : `
        <div class="grid-2">
          ${(BARANGAY_CONFIG.puroks || []).map((prk) => `
            <article class="card">
              <h3 class="card-title" style="margin-top:0;color:var(--brand-blue);">${escapeHtml(prk.name)}</h3>
              <div class="detail-list">
                <div class="detail-row">
                  <span class="detail-label">${t("purokCoverageLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(prk.coverage))}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">${t("purokLeaderLabel")}</span>
                  <span class="detail-value">${escapeHtml(prk.leader)}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">${t("purokDeskLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(prk.desk))}</span>
                </div>
              </div>
            </article>
          `).join("")}
        </div>
        `}
      </section>
      ` : ""}

      <!-- Katarungang Pambarangay (Lupong Tagapamayapa) Guide -->
      <section class="section-block" id="sub-lupon" aria-labelledby="lupon-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="lupon-heading">${t("luponTitle")}</h2>
            <p class="section-sub">${t("luponSub")}</p>
          </div>
        </div>

        <div class="lupon-steps">
          ${(lupon.steps || []).map((st) => `
            <article class="card lupon-step-card">
              <span class="lupon-step-num tabular-nums">${escapeHtml(st.step)}</span>
              <div>
                <h3 class="card-title" style="margin-top:0;">${escapeHtml(bi(st.title))}</h3>
                <p class="card-text">${escapeHtml(bi(st.desc))}</p>
              </div>
            </article>
          `).join("")}
        </div>

        ${(bi(lupon.hours) || bi(lupon.feeNote)) ? `
        <div class="info-notice" style="margin-top:14px;">
          ${bi(lupon.hours) ? `<p class="card-text" style="margin-bottom:${bi(lupon.feeNote) ? "4px" : "0"};"><strong>${t("luponHoursLabel")}</strong> ${escapeHtml(bi(lupon.hours))}</p>` : ""}
          ${bi(lupon.feeNote) ? `<p class="card-text"><strong>${t("luponFeeLabel")}</strong> ${escapeHtml(bi(lupon.feeNote))}</p>` : ""}
        </div>
        ` : ""}
      </section>

      <!-- Contact Us Section -->
      <section class="section-block" id="sub-contact" aria-labelledby="contact-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="contact-heading">${t("contactTitle")}</h2>
            <p class="section-sub">${t("contactSub")}</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            ${renderHallStatusBadge(true)}
            ${settingsFallback ? `<div class="meta-line">${settingsFallback}</div>` : ""}
            <h3 class="card-title">${escapeHtml(BARANGAY_CONFIG.barangayName)} Hall</h3>
            <div class="detail-list tabular-nums">
              <div class="detail-row">
                <span class="detail-label">${t("addressLabel")}</span>
                <span class="detail-value">${escapeHtml(bi(hall.address))}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">${t("hoursLabel")}</span>
                <span class="detail-value">${escapeHtml(bi(hall.officeHours))}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">${t("hotlineLabel")}</span>
                <span class="detail-value"><a href="tel:${escapeHtml(getHallHotlineInfo().tel)}" style="font-weight:700;">${escapeHtml(getHallHotlineInfo().display)}</a></span>
              </div>
              ${String(hall.email || "").trim() ? `
              <div class="detail-row">
                <span class="detail-label">${t("emailLabel")}</span>
                <span class="detail-value"><a href="mailto:${escapeHtml(String(hall.email).trim())}">${escapeHtml(String(hall.email).trim())}</a></span>
              </div>
              ` : ""}
              <div class="detail-row">
                <span class="detail-label">${t("fbLabel")}</span>
                <span class="detail-value"><a href="${escapeHtml(hall.facebookUrl)}"${externalLinkAttrs(hall.facebookUrl)} id="contact-fb-link">${escapeHtml(hall.facebookName)}</a></span>
              </div>
            </div>

            <div class="info-notice" style="margin-top:16px;">
              <strong style="display:block;font-size:0.92rem;color:var(--brand-blue);">${t("reportCtaTitle")}</strong>
              <p class="card-text" style="margin:4px 0 12px;">${t("reportCtaDesc")}</p>
              <a href="#report" class="btn btn-primary">${ICONS.report}<span>${t("reportCtaBtn")}</span></a>
            </div>
          </div>

          <div class="card">
            <h3 class="card-title" style="margin-top:0;">${t("mapPlaceholderLabel")}</h3>
            <p class="card-text">${escapeHtml(bi(hall.address))}</p>
            ${renderMapPlaceholder(hall.mapEmbedUrl, BARANGAY_CONFIG.barangayName + " Hall", hall.mapDirectionsUrl)}
          </div>
        </div>
      </section>

      ${renderPageHelpers()}
    </div>
  `;
}

function renderEvacStatusBadge(rawStatus) {
  const s = String(rawStatus || "").trim().toLowerCase().replace(/[\s_-]+/g, "_");
  if (!s) return "";
  if (s === "open" || s === "active") {
    return `<span class="evac-status is-open">${t("evacStatusOpen")}</span>`;
  }
  if (s === "near_full" || s === "near_capacity") {
    return `<span class="evac-status is-near-full">${t("evacStatusNearFull")}</span>`;
  }
  if (s === "full") {
    return `<span class="evac-status is-full">${t("evacStatusFull")}</span>`;
  }
  return `<span class="evac-status is-standby">${t("evacStatusStandby")}</span>`;
}

function renderEmergencyView() {
  const guide = BARANGAY_CONFIG.safetyGuides[state.safetyTab];
  const hall = BARANGAY_CONFIG.hall;
  const hotlinesLive = isTabLive("Hotlines");
  const evList = BARANGAY_CONFIG.evacuationCenters || [];
  const evacCounts = { open: 0, standby: 0, full: 0 };
  evList.forEach((ev) => {
    const s = String(ev.status || "standby").trim().toLowerCase().replace(/[\s_-]+/g, "_");
    if (s === "open" || s === "active" || s === "near_full" || s === "near_capacity") evacCounts.open++;
    else if (s === "full") evacCounts.full++;
    else evacCounts.standby++;
  });

  return `
    <div class="container view-section">
      <div class="page-header is-emergency">
        <div class="page-kicker">${t("emergencyKicker")}</div>
        <h1 class="page-title">${t("emergencyPageTitle")}</h1>
        <p class="page-desc">${t("emergencyPageDesc")}</p>
      </div>

      <!-- Tap-to-Call Hotlines -->
      <section class="section-block" aria-labelledby="hotlines-heading">
        <div class="section-head">
          <h2 class="section-title" id="hotlines-heading">${t("hotlinesTitle")}</h2>
        </div>

        ${state.isInitialLoading ? renderSkeletonCards(6, "grid-3") : `
        <div class="grid-3">
          ${BARANGAY_CONFIG.hotlines.map((hl) => `
            <article class="card hotline-card ${hl.isRealNational ? "is-national" : ""}">
              <div>
                <div class="meta-line">
                  ${hl.isRealNational
                    ? `<span class="real-label">${t("realBadge")}</span>`
                    : (hotlinesLive || hl.isLive
                        ? `<span class="official-label">${t("officialBadge")}</span>`
                        : `<span class="sample-label">${t("sampleBadge")}</span>`)}
                </div>
                <h3 class="card-title">${escapeHtml(bi(hl.name))}</h3>
                <p class="card-text">${escapeHtml(bi(hl.desc))}</p>
                <p class="hotline-number tabular-nums">${escapeHtml(hl.display)}</p>
              </div>
              <a href="tel:${escapeHtml(hl.tel)}" class="btn ${hl.isRealNational ? "btn-danger" : "btn-primary"}" style="width:100%;">
                ${ICONS.emergency}
                <span>${t("callNow")} ${escapeHtml(hl.display)}</span>
              </a>
            </article>
          `).join("")}
        </div>
        `}
      </section>

      <!-- Disaster Safety Guides (Typhoons, Floods, Earthquakes) -->
      <section class="section-block" id="sub-guides" aria-labelledby="guides-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="guides-heading">${t("guidesTitle")}</h2>
            <p class="section-sub">${t("guidesSub")}</p>
          </div>
        </div>

        <div class="filter-bar" role="tablist" aria-label="Disaster safety guides">
          ${["typhoon", "flood", "earthquake"].map((k) => `
            <button
              type="button"
              role="tab"
              aria-selected="${state.safetyTab === k}"
              class="filter-btn ${state.safetyTab === k ? "is-active" : ""}"
              data-safety-tab="${k}"
            >
              ${escapeHtml(bi(BARANGAY_CONFIG.safetyGuides[k].label))}
            </button>
          `).join("")}
        </div>

        <div class="safety-grid">
          <div class="card">
            <h3 class="safety-phase-title">${t("phaseBefore")}</h3>
            <ul class="req-list">
              ${bi(guide.before).map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
            </ul>
          </div>
          <div class="card">
            <h3 class="safety-phase-title" style="color:var(--civic-red);">${t("phaseDuring")}</h3>
            <ul class="req-list">
              ${bi(guide.during).map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
            </ul>
          </div>
          <div class="card">
            <h3 class="safety-phase-title" style="color:var(--status-green);">${t("phaseAfter")}</h3>
            <ul class="req-list">
              ${bi(guide.after).map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>

      <!-- Evacuation Centers (shown when Evacuation Sheet tab is configured) -->
      ${isOptionalTabEnabled("Evacuation") ? `
      <section class="section-block" id="sub-evacuation" aria-labelledby="evac-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="evac-heading">${t("evacTitle")}</h2>
            <p class="section-sub">${t("evacSub")}</p>
          </div>
          ${renderFallbackBadge("Evacuation")}
        </div>

        ${evList.length === 0 ? `
          <div class="card"><p class="card-text" style="margin:0;">${t("evacNoData")}</p></div>
        ` : `
        <div class="evac-summary-strip tabular-nums">
          <span class="evac-summary-chip">${t("evacSummaryTotal")} <strong>${evList.length}</strong></span>
          <span class="evac-summary-chip" style="color:var(--status-green);">${t("evacSummaryOpen")} <strong>${evacCounts.open}</strong></span>
          <span class="evac-summary-chip">${t("evacSummaryStandby")} <strong>${evacCounts.standby}</strong></span>
          ${evacCounts.full > 0 ? `<span class="evac-summary-chip" style="color:var(--civic-red-dark);">${t("evacSummaryFull")} <strong>${evacCounts.full}</strong></span>` : ""}
        </div>

        <div class="grid-3" style="margin-bottom:16px;">
          ${evList.map((ev) => {
            const statusBadge = renderEvacStatusBadge(ev.status || "standby");
            const evDir = safeUrl(ev.mapDirectionsUrl, "");
            return `
            <article class="card">
              ${statusBadge ? `<div class="meta-line">${statusBadge}</div>` : ""}
              <h3 class="card-title">${escapeHtml(bi(ev.name))}</h3>
              <p class="card-text">${escapeHtml(bi(ev.notes))}</p>
              <div class="detail-list tabular-nums">
                <div class="detail-row">
                  <span class="detail-label">${t("addressLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(ev.address))}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">${t("capacityLabel")}</span>
                  <span class="detail-value">${escapeHtml(bi(ev.capacity))}</span>
                </div>
              </div>
              ${evDir && evDir !== "#" ? `
                <div class="map-actions">
                  <a href="${escapeHtml(evDir)}"${externalLinkAttrs(evDir)} class="btn btn-outline" style="width:100%;min-height:38px;font-size:0.84rem;">
                    ${ICONS.pin}<span>${t("openInMapsBtn")}</span>
                  </a>
                </div>
              ` : ""}
            </article>
          `;
          }).join("")}
        </div>

        <div class="card">
          ${renderMapPlaceholder(hall.evacuationMapEmbedUrl || hall.mapEmbedUrl, t("evacTitle"), hall.evacuationMapDirectionsUrl || hall.mapDirectionsUrl)}
        </div>
        `}
      </section>
      ` : ""}

      ${renderPageHelpers()}
    </div>
  `;
}

function normalizeTicketStage(rawStatus) {
  const s = String(rawStatus || "received").trim().toLowerCase();
  if (s.includes("resolv") || s.includes("done") || s.includes("closed") || s.includes("naayos") || s.includes("tapos")) {
    return "resolved";
  }
  if (s.includes("progress") || s.includes("assign") || s.includes("inspect") || s.includes("aksyon") || s.includes("sinusuri")) {
    return "in_progress";
  }
  return "received";
}

function renderTicketResultCard(tk) {
  const stage = normalizeTicketStage(tk.status);
  const step1Cls = stage === "received" ? "is-current" : "is-done";
  const step2Cls = stage === "in_progress" ? "is-current" : (stage === "resolved" ? "is-done" : "");
  const step3Cls = stage === "resolved" ? "is-done" : "";
  const categoryText = tk.category || tk.categoryLabel || "";

  return `
    <div class="card" style="margin-top:14px;">
      <div class="meta-line" style="justify-content:space-between;">
        <strong class="tabular-nums" style="color:var(--brand-blue);font-size:0.98rem;">${escapeHtml(tk.refId)}</strong>
        ${categoryText ? `<span>${escapeHtml(categoryText)}</span>` : ""}
      </div>
      <div class="ticket-steps" aria-label="Ticket progress">
        <div class="ticket-step ${step1Cls}">1. ${t("trackStepReceived")}</div>
        <div class="ticket-step ${step2Cls}">2. ${t("trackStepProgress")}</div>
        <div class="ticket-step ${step3Cls}">3. ${t("trackStepResolved")}</div>
      </div>
      <div class="detail-list tabular-nums">
        ${categoryText ? `
          <div class="detail-row">
            <span class="detail-label">${t("trackCategoryLabel")}</span>
            <span class="detail-value">${escapeHtml(categoryText)}</span>
          </div>
        ` : ""}
        ${tk.notes ? `
          <div class="detail-row">
            <span class="detail-label">${t("trackNotesLabel")}</span>
            <span class="detail-value">${escapeHtml(tk.notes)}</span>
          </div>
        ` : ""}
        ${tk.updatedAt ? `
          <div class="detail-row">
            <span class="detail-label">${t("trackUpdatedLabel")}</span>
            <span class="detail-value">${escapeHtml(tk.updatedAt)}</span>
          </div>
        ` : ""}
      </div>
    </div>
  `;
}

function renderReportView() {
  const hasLiveApi = Boolean(safeUrl(BARANGAY_CONFIG.reportApiUrl, ""));
  const hasTicketSheet = Boolean(normalizeSheetUrl(SHEET_URLS.TicketStatus));
  const canTrack = hasLiveApi || hasTicketSheet;
  const hall = BARANGAY_CONFIG.hall;
  const hallHl = getHallHotlineInfo();
  const fbUrl = safeUrl(hall.facebookUrl, "");
  const localTickets = loadLocalTickets();

  /* When REPORT_API_URL is empty, replace the form with a clear notice + hotline & Facebook link */
  if (!hasLiveApi && (!canTrack || state.reportTab !== "track")) {
    return `
      <div class="container view-section">
        <div class="page-header">
          <div class="page-kicker">${t("reportKicker")}</div>
          <h1 class="page-title">${t("reportPageTitle")}</h1>
          <p class="page-desc">${t("reportPreviewNote")}</p>
        </div>

        ${canTrack ? `
          <div class="filter-bar" role="tablist" aria-label="Concern Desk">
            <button type="button" role="tab" aria-selected="true" class="filter-btn is-active" data-report-tab="submit">
              ${t("reportTabSubmit")}
            </button>
            <button type="button" role="tab" aria-selected="false" class="filter-btn" data-report-tab="track">
              ${t("reportTabTrack")}
            </button>
          </div>
        ` : ""}

        <div class="card" style="max-width:760px;">
          <div class="info-notice" role="status" style="margin-bottom:16px;">
            <strong style="display:block;font-size:1rem;color:var(--brand-blue);margin-bottom:6px;">${t("reportUnavailableTitle")}</strong>
            <p class="card-text" style="margin:0;">${t("reportUnavailableBody")}</p>
          </div>

          <div class="detail-list tabular-nums">
            <div class="detail-row">
              <span class="detail-label">${t("hotlineLabel")}</span>
              <span class="detail-value">
                <a href="tel:${escapeHtml(hallHl.tel)}" style="font-weight:700;">${escapeHtml(hallHl.display)}</a>
              </span>
            </div>
            ${fbUrl && fbUrl !== "#" ? `
              <div class="detail-row">
                <span class="detail-label">${t("fbLabel")}</span>
                <span class="detail-value">
                  <a href="${escapeHtml(fbUrl)}"${externalLinkAttrs(fbUrl)}>${escapeHtml(hall.facebookName)}</a>
                </span>
              </div>
            ` : ""}
            <div class="detail-row">
              <span class="detail-label">${t("hoursLabel")}</span>
              <span class="detail-value">${escapeHtml(bi(hall.officeHours))}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">${t("addressLabel")}</span>
              <span class="detail-value">${escapeHtml(bi(hall.address))}</span>
            </div>
          </div>

          <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;">
            <a href="tel:${escapeHtml(hallHl.tel)}" class="btn ${hallHl.hasRealHotline ? "btn-primary" : "btn-danger"} tabular-nums">
              ${ICONS.emergency}<span>${escapeHtml(hallHl.buttonLabel)}</span>
            </a>
            ${fbUrl && fbUrl !== "#" ? `
              <a href="${escapeHtml(fbUrl)}"${externalLinkAttrs(fbUrl)} class="btn btn-primary">
                ${ICONS.report}<span>${t("reportMessageFbBtn")}</span>
              </a>
            ` : ""}
            <a href="#emergency" class="btn btn-outline">${t("navEmergency")}</a>
            <a href="#home" class="btn btn-outline">${t("backToHome")}</a>
          </div>
        </div>

        ${renderPageHelpers()}
      </div>
    `;
  }

  const tabsHtml = `
    <div class="filter-bar" role="tablist" aria-label="Concern Desk">
      <button type="button" role="tab" aria-selected="${state.reportTab === "submit"}" class="filter-btn ${state.reportTab === "submit" ? "is-active" : ""}" data-report-tab="submit">
        ${t("reportTabSubmit")}
      </button>
      <button type="button" role="tab" aria-selected="${state.reportTab === "track"}" class="filter-btn ${state.reportTab === "track" ? "is-active" : ""}" data-report-tab="track">
        ${t("reportTabTrack")}
      </button>
    </div>
  `;

  if (state.reportTab === "track") {
    return `
      <div class="container view-section">
        <div class="page-header">
          <div class="page-kicker">${t("reportKicker")}</div>
          <h1 class="page-title">${t("reportTabTrack")}</h1>
          <p class="page-desc">${hasLiveApi ? t("reportLiveNote") : t("reportPreviewNote")}</p>
        </div>

        ${tabsHtml}

        <div class="card" style="max-width:760px;">
          <form id="ticket-track-form" class="form-grid" novalidate>
            <div>
              <label for="track-ref-input" class="field-label">${t("trackInputLabel")}</label>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <input
                  type="text"
                  id="track-ref-input"
                  class="field-input tabular-nums"
                  style="flex:1;min-width:200px;text-transform:uppercase;"
                  placeholder="${escapeHtml(t("trackInputPh"))}"
                  value="${escapeHtml(state.ticketQuery)}"
                  required
                />
                <button type="submit" class="btn btn-primary" ${state.ticketSearching ? "disabled" : ""}>
                  ${state.ticketSearching ? t("trackSearching") : t("trackSearchBtn")}
                </button>
              </div>
            </div>
          </form>

          ${state.ticketNotFound ? `
            <div class="form-error" role="alert" style="margin-top:12px;">${t("trackNotFound")}</div>
          ` : ""}

          ${state.ticketResult ? renderTicketResultCard(state.ticketResult) : ""}

          ${localTickets.length > 0 ? `
            <div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--border-hairline);">
              <strong style="display:block;font-size:0.84rem;color:var(--text-muted);margin-bottom:8px;">${t("trackRecentTitle")}</strong>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${localTickets.slice(0, 6).map((tk) => `
                  <button type="button" class="btn btn-outline tabular-nums" style="min-height:36px;padding:6px 12px;font-size:0.82rem;" data-quick-ticket="${escapeHtml(tk.refId)}">
                    ${escapeHtml(tk.refId)}
                  </button>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>

        ${renderPageHelpers()}
      </div>
    `;
  }

  if (state.reportSubmitted) {
    const sub = state.reportSubmitted;
    return `
      <div class="container view-section">
        <div class="page-header">
          <div class="page-kicker">${t("reportKicker")}</div>
          <h1 class="page-title">${t("reportPageTitle")}</h1>
        </div>

        ${tabsHtml}

        <div class="success-panel" role="status">
          <h2 style="margin:0 0 8px;color:var(--status-green);font-size:1.3rem;">${t("reportLiveSuccessTitle")}</h2>
          <p class="card-text" style="margin-bottom:14px;">${t("reportLiveSuccessBody")}</p>
          <div class="detail-list tabular-nums" style="border-top-color:var(--status-green-border);">
            <div class="detail-row">
              <span class="detail-label">${t("fRefLabel")}</span>
              <span class="detail-value"><strong>${escapeHtml(sub.refId)}</strong></span>
            </div>
            <div class="detail-row">
              <span class="detail-label">${t("fCategory").replace(" *", "")}:</span>
              <span class="detail-value">${escapeHtml(sub.category || sub.categoryLabel)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">${t("fLocation").replace(" *", "")}:</span>
              <span class="detail-value">${escapeHtml(sub.location)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">${t("fDescription").replace(" *", "")}:</span>
              <span class="detail-value">${escapeHtml(sub.description)}</span>
            </div>
          </div>
          <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:10px;">
            <button type="button" class="btn btn-primary" id="btn-track-submitted">${t("reportTabTrack")}</button>
            <button type="button" class="btn btn-outline" id="btn-copy-report-summary">${t("copyReportSummaryBtn")}</button>
            <button type="button" class="btn btn-outline" id="btn-report-another">${t("fAnotherBtn")}</button>
            <a href="#home" class="btn btn-outline">${t("backToHome")}</a>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="container view-section">
      <div class="page-header">
        <div class="page-kicker">${t("reportKicker")}</div>
        <h1 class="page-title">${t("reportPageTitle")}</h1>
        <p class="page-desc">${t("reportLiveNote")}</p>
      </div>

      ${tabsHtml}

      <div class="card" style="max-width:760px;">
        <form id="concern-form" class="form-grid" novalidate>
          <div id="report-form-error" class="form-error" style="display:none;" role="alert"></div>

          <!-- Hidden honeypot field (anti-spam; real residents leave blank) -->
          <div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;">
            <label for="rep-website">Website</label>
            <input type="text" id="rep-website" name="website" tabindex="-1" autocomplete="off" />
          </div>

          <div class="form-row-2">
            <div>
              <label for="rep-name" class="field-label">${t("fName")}</label>
              <input type="text" id="rep-name" class="field-input" placeholder="${escapeHtml(t("fNamePh"))}" />
            </div>
            <div>
              <label for="rep-contact" class="field-label">${t("fContact")}</label>
              <input type="text" id="rep-contact" class="field-input" placeholder="${escapeHtml(t("fContactPh"))}" />
            </div>
          </div>

          <div>
            <label for="rep-category" class="field-label">${t("fCategory")}</label>
            <select id="rep-category" class="field-select" required>
              <option value="">${t("fCategoryChoose")}</option>
              ${t("reportCategories").map((c) => `<option value="${c.value}">${escapeHtml(c.label)}</option>`).join("")}
            </select>
          </div>

          <div>
            <label for="rep-location" class="field-label">${t("fLocation")}</label>
            <input type="text" id="rep-location" class="field-input" placeholder="${escapeHtml(t("fLocationPh"))}" required />
          </div>

          <div>
            <label for="rep-desc" class="field-label">${t("fDescription")}</label>
            <textarea id="rep-desc" class="field-textarea" placeholder="${escapeHtml(t("fDescriptionPh"))}" required></textarea>
          </div>

          <div>
            <label for="rep-photo" class="field-label">${t("fPhoto")}</label>
            <input type="file" id="rep-photo" accept="image/*" class="field-input" style="padding-top:8px;" />
            <p class="field-hint">${t("fPhotoHint")}</p>
            <div id="rep-photo-preview-area">
              ${state.reportPhotoDataUrl ? `
                <div class="photo-preview-wrap">
                  <img src="${state.reportPhotoDataUrl}" alt="${escapeHtml(state.reportPhotoName)}" class="photo-preview-img" />
                  <button type="button" class="btn btn-outline" id="btn-remove-photo" style="min-height:36px;padding:6px 12px;font-size:0.82rem;">${t("fRemovePhoto")}</button>
                </div>
              ` : ""}
            </div>
          </div>

          <!-- Data Privacy Act (RA 10173) Consent Checkbox -->
          <div class="consent-box">
            <input type="checkbox" id="rep-consent" required />
            <label for="rep-consent" class="consent-text">
              ${t("fConsent")}
              <button type="button" class="link-btn" id="btn-open-privacy" style="margin-left:4px;">${t("privacyReadLink")}</button>
            </label>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
            <button type="submit" class="btn btn-primary" ${state.reportSubmitting ? "disabled" : ""}>
              ${state.reportSubmitting ? t("reportSubmitting") : t("fSubmit")}
            </button>
            <a href="#home" class="btn btn-outline">${t("backToHome")}</a>
          </div>
        </form>
      </div>
    </div>
  `;
}

/* =========================================================================
   7. MODAL HANDLERS (FOCUS TRAP + FOCUS RESTORATION)
   ========================================================================= */
let lastFocusedBeforeModal = null;

function openModal(html) {
  const backdrop = document.getElementById("modal-backdrop");
  const content = document.getElementById("modal-content");
  lastFocusedBeforeModal = document.activeElement;
  content.innerHTML = html;
  backdrop.classList.add("is-open");
  content.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });
  content.querySelectorAll("[data-close-and-nav]").forEach((link) => {
    link.addEventListener("click", () => closeModal());
  });
  const focusables = content.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
  if (focusables.length) {
    focusables[0].focus();
  }
}

function closeModal() {
  const backdrop = document.getElementById("modal-backdrop");
  if (!backdrop || !backdrop.classList.contains("is-open")) return;
  backdrop.classList.remove("is-open");
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
    try { lastFocusedBeforeModal.focus(); } catch (e) {}
  }
  lastFocusedBeforeModal = null;
}

function openDesktopEmergencyModal() {
  const hallHl = getHallHotlineInfo();
  openModal(`
    <div class="modal-head">
      <div>
        <h2 id="modal-title" style="margin:0;font-size:1.2rem;color:var(--civic-red-dark);">${t("modalEmergencyTitle")}</h2>
        <p class="card-text" style="margin-top:4px;">${t("modalEmergencySub")}</p>
      </div>
      <button type="button" class="modal-close" data-close-modal aria-label="${t("closeLabel")}">&times;</button>
    </div>
    <div style="display:grid;gap:10px;margin-top:14px;">
      <a href="tel:911" class="btn btn-danger tabular-nums" style="width:100%;">
        ${ICONS.emergency}<span>911 — ${t("realBadge")}</span>
      </a>
      <a href="tel:${escapeHtml(hallHl.tel)}" class="btn btn-primary tabular-nums" style="width:100%;">
        ${ICONS.emergency}<span>${escapeHtml(hallHl.buttonLabel)}</span>
      </a>
      <a href="#emergency" class="btn btn-outline" data-close-and-nav style="width:100%;">
        ${t("modalOpenFullEmergency")}
      </a>
    </div>
  `);
}

function openTransparencyModal(docId) {
  const doc = BARANGAY_CONFIG.transparency.find((d) => String(d.id) === String(docId));
  if (!doc) return;
  const trFallback = renderFallbackBadge("Transparency", doc.isLive);
  const docUrl = safeUrl(doc.fileUrl, "");
  openModal(`
    <div class="modal-head">
      <div>
        <div class="meta-line">
          ${trFallback ? `${trFallback} &middot; ` : ""}<span>${escapeHtml(bi(doc.type))}</span>
        </div>
        <h2 id="modal-title" style="margin:4px 0 0;font-size:1.15rem;">${escapeHtml(bi(doc.title))}</h2>
      </div>
      <button type="button" class="modal-close" data-close-modal aria-label="${t("closeLabel")}">&times;</button>
    </div>
    <div class="detail-list tabular-nums" style="margin-top:8px;">
      <div class="detail-row">
        <span class="detail-label">${t("colPeriod")}:</span>
        <span class="detail-value">${escapeHtml(bi(doc.period))}</span>
      </div>
      ${doc.amount ? `
      <div class="detail-row">
        <span class="detail-label">${t("colAmount")}:</span>
        <span class="detail-value"><strong>${escapeHtml(doc.amount)}</strong></span>
      </div>
      ` : ""}
    </div>
    <p class="card-text" style="margin-top:14px;">${escapeHtml(bi(doc.summary))}</p>
    <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;">
      ${docUrl && docUrl !== "#" ? `
        <a href="${escapeHtml(docUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
          ${ICONS.download}<span>${t("openDocumentBtn")}</span>
        </a>
      ` : ""}
      <button type="button" class="btn btn-primary" data-close-modal>${t("closeLabel")}</button>
    </div>
  `);
}

function openPrivacyModal() {
  const dpo = BARANGAY_CONFIG.dpo || {};
  const hall = BARANGAY_CONFIG.hall || {};
  const hallHl = getHallHotlineInfo();
  const dpoEmail = String(dpo.email || hall.email || "").trim();
  const dpoPhone = !isPlaceholderHotline(dpo.phone) ? String(dpo.phone).trim() : (hallHl.hasRealHotline ? hallHl.display : "");
  const sections = t("privacySections") || [];
  openModal(`
    <div class="modal-head">
      <div>
        <h2 id="modal-title" style="margin:0;font-size:1.15rem;color:var(--brand-blue);">${t("privacyModalTitle")}</h2>
        <p class="card-text" style="margin-top:4px;">${t("privacyModalIntro")}</p>
      </div>
      <button type="button" class="modal-close" data-close-modal aria-label="${t("closeLabel")}">&times;</button>
    </div>
    <div style="display:grid;gap:12px;margin-top:12px;">
      ${sections.map((sec) => `
        <div>
          <strong style="display:block;font-size:0.9rem;color:var(--text-primary);margin-bottom:2px;">${escapeHtml(sec.heading)}</strong>
          <p class="card-text">${escapeHtml(sec.body)}</p>
        </div>
      `).join("")}
    </div>
    <div class="info-notice" style="margin-top:14px;">
      <strong style="display:block;font-size:0.88rem;color:var(--brand-blue);margin-bottom:4px;">${t("privacyDpoHeading")}</strong>
      <div class="card-text tabular-nums">
        <div>${escapeHtml(dpo.name || "Office of the Barangay Secretary")}</div>
        ${dpoEmail ? `<div>${t("emailLabel")} <a href="mailto:${escapeHtml(dpoEmail)}">${escapeHtml(dpoEmail)}</a></div>` : ""}
        <div>${t("hotlineLabel")} <a href="tel:${escapeHtml(dpoPhone ? safeTel(dpoPhone) : hallHl.tel)}">${escapeHtml(dpoPhone || hallHl.display)}</a></div>
      </div>
    </div>
    <div style="margin-top:18px;text-align:right;">
      <button type="button" class="btn btn-primary" data-close-modal>${t("closeLabel")}</button>
    </div>
  `);
}

function openInstallHelpModal(isIOS) {
  if (isIOS) {
    const steps = t("installIosSteps") || [];
    openModal(`
      <div class="modal-head">
        <div>
          <h2 id="modal-title" style="margin:0;font-size:1.15rem;">${t("installIosTitle")}</h2>
          <p class="card-text" style="margin-top:4px;">${t("installIosSub")}</p>
        </div>
        <button type="button" class="modal-close" data-close-modal aria-label="${t("closeLabel")}">&times;</button>
      </div>
      <ol class="install-steps-list">
        ${steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ol>
      <div style="margin-top:18px;text-align:right;">
        <button type="button" class="btn btn-primary" data-close-modal>${t("closeLabel")}</button>
      </div>
    `);
    return;
  }
  openModal(`
    <div class="modal-head">
      <div>
        <h2 id="modal-title" style="margin:0;font-size:1.15rem;">${t("installFallbackTitle")}</h2>
      </div>
      <button type="button" class="modal-close" data-close-modal aria-label="${t("closeLabel")}">&times;</button>
    </div>
    <p class="card-text" style="margin-top:8px;">${t("installFallbackBody")}</p>
    <div style="margin-top:18px;text-align:right;">
      <button type="button" class="btn btn-primary" data-close-modal>${t("closeLabel")}</button>
    </div>
  `);
}

async function triggerInstallApp() {
  if (state.deferredInstallPrompt) {
    const promptEvent = state.deferredInstallPrompt;
    state.deferredInstallPrompt = null;
    try {
      promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === "accepted") {
        state.isStandalone = true;
        showToast(t("installedToast"));
      }
    } catch (err) {
      /* Ignore prompt cancellation */
    }
    renderFooter();
    if (state.activeView === "home") renderMain();
    return;
  }
  openInstallHelpModal(state.isIOS);
}

/* =========================================================================
   8. VIEW EVENT WIRING & MAIN RENDER CYCLE
   ========================================================================= */
function bindMainEvents() {
  const main = document.getElementById("app-main");

  /* Back to Top buttons */
  main.querySelectorAll("[data-back-to-top]").forEach((btn) => {
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  });

  /* In-app PWA Install buttons */
  main.querySelectorAll("[data-install-app]").forEach((btn) => {
    btn.addEventListener("click", triggerInstallApp);
  });

  /* Graceful placeholder fallback if any Google Drive photo fails to load */
  main.querySelectorAll(".announcement-photo, [data-fallback-img]").forEach((img) => {
    img.addEventListener("error", () => {
      img.style.display = "none";
      const fallback = img.nextElementSibling;
      if (fallback) fallback.style.display = "flex";
    });
  });

  /* Swipeable Project Photo Galleries (scroll-snap sync + prev/next + dots) */
  main.querySelectorAll("[data-project-gallery]").forEach((gallery) => {
    const track = gallery.querySelector(".gallery-track");
    const dots = Array.from(gallery.querySelectorAll("[data-gallery-dot]"));
    const counter = gallery.querySelector("[data-gallery-counter]");
    const prevBtn = gallery.querySelector("[data-gallery-prev]");
    const nextBtn = gallery.querySelector("[data-gallery-next]");
    const total = dots.length;
    if (!track || total < 2) return;

    let activeIdx = 0;
    function updateIndicators(idx) {
      const clamped = Math.max(0, Math.min(total - 1, idx));
      activeIdx = clamped;
      if (counter) counter.textContent = `${clamped + 1} / ${total}`;
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === clamped);
        dot.setAttribute("aria-selected", i === clamped ? "true" : "false");
      });
    }
    function scrollToSlide(idx) {
      const target = (idx + total) % total;
      const slideWidth = track.clientWidth || 1;
      track.scrollTo({ left: target * slideWidth, behavior: "smooth" });
      updateIndicators(target);
    }

    track.addEventListener("scroll", () => {
      const slideWidth = track.clientWidth || 1;
      const idx = Math.round(track.scrollLeft / slideWidth);
      if (idx !== activeIdx) updateIndicators(idx);
    }, { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToSlide(activeIdx - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToSlide(activeIdx + 1);
      }
    });

    if (prevBtn) prevBtn.addEventListener("click", () => scrollToSlide(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => scrollToSlide(activeIdx + 1));
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => scrollToSlide(i));
    });
  });

  /* Per-announcement Share button (Native Share Sheet with Copy Link fallback) */
  main.querySelectorAll("[data-share-announcement]").forEach((btn) => {
    btn.addEventListener("click", () => {
      shareAnnouncement(btn.getAttribute("data-share-announcement"));
    });
  });

  /* Home View handlers */
  const qrSelect = document.getElementById("qr-section-select");
  if (qrSelect) {
    qrSelect.addEventListener("change", (e) => {
      state.qrTargetHash = e.target.value;
      const nextUrl = `${window.location.href.split("#")[0]}${state.qrTargetHash}`;
      const preview = document.getElementById("qr-url-preview");
      if (preview) preview.textContent = nextUrl;
      const qrBox = document.getElementById("qr-code-container");
      if (qrBox) qrBox.innerHTML = QR_GEN.toSvg(nextUrl, `QR Code for ${nextUrl}`);
    });
  }

  const printQrBtn = document.getElementById("btn-print-qr-poster");
  if (printQrBtn) {
    printQrBtn.addEventListener("click", printQrPoster);
  }

  const copyQrBtn = document.getElementById("btn-copy-qr-link");
  if (copyQrBtn) {
    copyQrBtn.addEventListener("click", () => {
      const url = `${window.location.href.split("#")[0]}${state.qrTargetHash}`;
      copyTextToClipboard(url, t("shareCopied"));
    });
  }

  const homeFbBtn = document.getElementById("home-fb-btn");
  if (homeFbBtn && BARANGAY_CONFIG.hall.facebookUrl === "#facebook-placeholder") {
    homeFbBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(state.lang === "fil"
        ? "Ilagay ang opisyal na Facebook URL sa Settings tab ng Google Sheet."
        : "Add the official Facebook URL in the Settings tab of your Google Sheet.");
    });
  }

  const contactFbLink = document.getElementById("contact-fb-link");
  if (contactFbLink && BARANGAY_CONFIG.hall.facebookUrl === "#facebook-placeholder") {
    contactFbLink.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(state.lang === "fil"
        ? "Ilagay ang opisyal na Facebook URL sa Settings tab ng Google Sheet."
        : "Add the official Facebook URL in the Settings tab of your Google Sheet.");
    });
  }

  /* Serbisyo Search Bar (updates only service list region without redrawing the whole page) */
  const searchInput = document.getElementById("service-search-input");
  const servicesRegion = document.getElementById("services-list-region");
  const servicesCount = document.getElementById("services-count-label");
  const searchBox = document.getElementById("service-search-box");

  function bindServiceListEvents() {
    if (!servicesRegion) return;
    servicesRegion.querySelectorAll("[data-print-service]").forEach((btn) => {
      btn.addEventListener("click", () => {
        printServiceChecklist(btn.getAttribute("data-print-service"));
      });
    });
    const resetBtn = servicesRegion.querySelector("#btn-reset-search");
    if (resetBtn) {
      resetBtn.addEventListener("click", clearServiceSearch);
    }
  }

  function syncClearSearchBtn() {
    if (!searchBox) return;
    let clearBtn = document.getElementById("btn-clear-search");
    if (state.serviceQuery && !clearBtn) {
      clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "search-clear";
      clearBtn.id = "btn-clear-search";
      clearBtn.textContent = t("searchClear");
      clearBtn.addEventListener("click", clearServiceSearch);
      searchBox.appendChild(clearBtn);
    } else if (!state.serviceQuery && clearBtn) {
      clearBtn.remove();
    }
  }

  function updateServiceFilterResults() {
    const filtered = getFilteredServices();
    if (servicesCount) servicesCount.textContent = t("searchCount")(filtered.length);
    if (servicesRegion) {
      servicesRegion.innerHTML = renderServicesListMarkup(filtered);
      bindServiceListEvents();
    }
    syncClearSearchBtn();
  }

  function clearServiceSearch() {
    state.serviceQuery = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    updateServiceFilterResults();
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.serviceQuery = e.target.value;
      updateServiceFilterResults();
    });
  }
  const existingClearBtn = document.getElementById("btn-clear-search");
  if (existingClearBtn) {
    existingClearBtn.addEventListener("click", clearServiceSearch);
  }
  bindServiceListEvents();

  /* Sample Download placeholder feedback */
  main.querySelectorAll("[data-download-placeholder]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(t("downloadPlaceholderToast"));
    });
  });

  /* Projects Filter Buttons */
  main.querySelectorAll("[data-project-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.projectFilter = btn.getAttribute("data-project-filter");
      renderMain();
    });
  });

  /* BFDP Transparency Filter Buttons */
  main.querySelectorAll("[data-bfdp-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bfdpFilter = btn.getAttribute("data-bfdp-filter");
      renderMain();
    });
  });

  /* Ordinances Search Input (partial update without losing focus) */
  const ordSearchInput = document.getElementById("ordinance-search-input");
  const ordRegion = document.getElementById("ordinances-list-region");
  if (ordSearchInput && ordRegion) {
    ordSearchInput.addEventListener("input", (e) => {
      state.ordinanceQuery = e.target.value;
      ordRegion.innerHTML = renderOrdinancesListMarkup(getFilteredOrdinances());
    });
  }

  /* Garbage Schedule Search Input (partial update without losing focus) */
  const garbSearchInput = document.getElementById("garbage-search-input");
  const garbRegion = document.getElementById("garbage-list-region");
  if (garbSearchInput && garbRegion) {
    garbSearchInput.addEventListener("input", (e) => {
      state.garbageQuery = e.target.value;
      garbRegion.innerHTML = renderGarbageListMarkup(getFilteredGarbageSchedule());
    });
  }

  /* Transparency View Details Buttons */
  main.querySelectorAll("[data-doc-id]").forEach((btn) => {
    btn.addEventListener("click", () => openTransparencyModal(btn.getAttribute("data-doc-id")));
  });

  /* Emergency Safety Guide Tabs */
  main.querySelectorAll("[data-safety-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.safetyTab = btn.getAttribute("data-safety-tab");
      renderMain();
    });
  });

  /* Report / Ticket Tracker Tabs */
  main.querySelectorAll("[data-report-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.reportTab = btn.getAttribute("data-report-tab");
      renderMain();
    });
  });

  const openPrivacyBtn = document.getElementById("btn-open-privacy");
  if (openPrivacyBtn) {
    openPrivacyBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openPrivacyModal();
    });
  }

  /* Ticket Status Lookup Form */
  const trackForm = document.getElementById("ticket-track-form");
  if (trackForm) {
    trackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("track-ref-input");
      const ref = String(input ? input.value : "").trim().toUpperCase();
      if (!ref) return;
      lookupTicketStatus(ref);
    });
  }
  main.querySelectorAll("[data-quick-ticket]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ref = btn.getAttribute("data-quick-ticket");
      if (ref) lookupTicketStatus(ref);
    });
  });

  /* Report a Concern Form */
  const form = document.getElementById("concern-form");
  if (form) {
    const photoInput = document.getElementById("rep-photo");
    if (photoInput) {
      photoInput.addEventListener("change", async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
          showToast(state.lang === "fil" ? "Mangyaring pumili ng larawan lamang." : "Please select an image file.");
          return;
        }
        try {
          const resized = await resizeImageFileToDataUrl(file, 1280, 0.7);
          state.reportPhotoDataUrl = resized.dataUrl;
          const baseName = String(file.name || "photo").replace(/\.[^.]+$/, "");
          state.reportPhotoName = `${baseName}.jpg`;
          const area = document.getElementById("rep-photo-preview-area");
          if (area) {
            area.innerHTML = `
              <div class="photo-preview-wrap">
                <img src="${state.reportPhotoDataUrl}" alt="${escapeHtml(state.reportPhotoName)}" class="photo-preview-img" />
                <button type="button" class="btn btn-outline" id="btn-remove-photo" style="min-height:36px;padding:6px 12px;font-size:0.82rem;">${t("fRemovePhoto")}</button>
              </div>
            `;
            document.getElementById("btn-remove-photo").addEventListener("click", clearReportPhoto);
          }
          showToast(t("fPhotoResizedToast"));
        } catch (err) {
          showToast(state.lang === "fil" ? "Hindi mabasa ang larawan. Pumili ng ibang file." : "Could not process image. Please choose another file.");
        }
      });
    }

    const removePhotoBtn = document.getElementById("btn-remove-photo");
    if (removePhotoBtn) {
      removePhotoBtn.addEventListener("click", clearReportPhoto);
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameVal = document.getElementById("rep-name").value.trim();
      const contactVal = document.getElementById("rep-contact").value.trim();
      const categorySel = document.getElementById("rep-category");
      const locationVal = document.getElementById("rep-location").value.trim();
      const descVal = document.getElementById("rep-desc").value.trim();
      const websiteEl = document.getElementById("rep-website");
      const websiteVal = websiteEl ? websiteEl.value.trim() : "";
      const consentChecked = document.getElementById("rep-consent").checked;
      const errBox = document.getElementById("report-form-error");

      if (!categorySel.value || !locationVal || !descVal || !consentChecked) {
        errBox.textContent = t("fErrRequired");
        errBox.style.display = "block";
        errBox.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const apiEndpoint = safeUrl(BARANGAY_CONFIG.reportApiUrl, "");
      if (!apiEndpoint || apiEndpoint === "#") {
        renderMain();
        return;
      }

      errBox.style.display = "none";
      const categoryLabel = categorySel.options[categorySel.selectedIndex].text;
      state.reportSubmitting = true;
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t("reportSubmitting");
      }

      let serverRefId = "";
      let serverUpdatedAt = "";
      let serverError = "";

      try {
        const payload = {
          action: "submit_concern",
          website: websiteVal,
          name: nameVal,
          contact: contactVal,
          category: categorySel.value,
          categoryLabel,
          location: locationVal,
          description: descVal,
          photoName: state.reportPhotoName || "",
          photoDataUrl: (state.reportPhotoDataUrl && state.reportPhotoDataUrl.length < 2000000) ? state.reportPhotoDataUrl : "",
          consentRa10173: true
        };
        const res = await fetch(apiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok && data.refId) {
            serverRefId = String(data.refId).trim().toUpperCase();
            serverUpdatedAt = String(data.updatedAt || "");
          } else {
            serverError = (data && data.error) ? String(data.error) : t("reportSendFailedErr");
          }
        } else {
          serverError = t("reportSendFailedErr");
        }
      } catch (netErr) {
        serverError = t("reportSendFailedErr");
      }

      state.reportSubmitting = false;

      if (!serverRefId) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = t("fSubmit");
        }
        errBox.textContent = serverError || t("reportSendFailedErr");
        errBox.style.display = "block";
        errBox.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const nowLabel = formatBilingualDateTime(new Date(), true);
      const updatedStr = serverUpdatedAt || bi(nowLabel);
      const publicTicketRecord = {
        refId: serverRefId,
        category: categoryLabel,
        status: "Received",
        notes: state.lang === "fil"
          ? "Naitala sa Barangay Action Desk at nakapila para sa inspeksyon."
          : "Logged with the Barangay Action Desk and queued for review.",
        updatedAt: updatedStr,
        sentToServer: true
      };
      saveLocalTicket(publicTicketRecord);
      state.reportSubmitted = Object.assign({}, publicTicketRecord, {
        location: locationVal,
        description: descVal
      });
      state.reportPhotoDataUrl = "";
      state.reportPhotoName = "";
      renderMain();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const copySummaryBtn = document.getElementById("btn-copy-report-summary");
  if (copySummaryBtn && state.reportSubmitted) {
    copySummaryBtn.addEventListener("click", () => {
      const s = state.reportSubmitted;
      const summary = [
        `${BARANGAY_CONFIG.barangayName} — Concern Report`,
        `Reference: ${s.refId}`,
        `Category: ${s.category || s.categoryLabel}`,
        `Location: ${s.location}`,
        `Details: ${s.description}`
      ].join("\n");
      copyTextToClipboard(summary, t("copyReportSummaryToast"));
    });
  }

  const trackSubmittedBtn = document.getElementById("btn-track-submitted");
  if (trackSubmittedBtn && state.reportSubmitted) {
    trackSubmittedBtn.addEventListener("click", () => {
      const ref = state.reportSubmitted.refId;
      state.reportTab = "track";
      lookupTicketStatus(ref);
    });
  }

  const anotherBtn = document.getElementById("btn-report-another");
  if (anotherBtn) {
    anotherBtn.addEventListener("click", () => {
      state.reportSubmitted = null;
      renderMain();
    });
  }
}

async function lookupTicketStatus(rawRef) {
  const ref = String(rawRef || "").trim().toUpperCase();
  state.ticketQuery = ref;
  state.ticketNotFound = false;
  state.ticketResult = null;
  if (!ref) {
    renderMain();
    return;
  }

  /* 1. Check live Google Apps Script Web App if configured */
  const apiEndpoint = safeUrl(BARANGAY_CONFIG.reportApiUrl, "");
  if (apiEndpoint && apiEndpoint !== "#" && state.isOnline) {
    state.ticketSearching = true;
    renderMain();
    try {
      const sep = apiEndpoint.includes("?") ? "&" : "?";
      const res = await fetch(`${apiEndpoint}${sep}action=track&ref=${encodeURIComponent(ref)}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && data.found && data.ticket) {
          state.ticketSearching = false;
          state.ticketResult = data.ticket;
          renderMain();
          return;
        }
      }
    } catch (err) {
      /* Fall through to published TicketStatus tab & local device cache */
    }
    state.ticketSearching = false;
  }

  /* 2. Check published TicketStatus Google Sheet tab */
  const sheetMatch = (BARANGAY_CONFIG.ticketStatuses || []).find(
    (tk) => String(tk.refId || "").trim().toUpperCase() === ref
  );
  if (sheetMatch) {
    state.ticketResult = sheetMatch;
    renderMain();
    return;
  }

  /* 3. Check local tickets submitted on this device */
  const localMatch = loadLocalTickets().find(
    (tk) => String(tk.refId || "").trim().toUpperCase() === ref
  );
  if (localMatch) {
    state.ticketResult = localMatch;
    renderMain();
    return;
  }

  state.ticketNotFound = true;
  renderMain();
}

function clearReportPhoto() {
  state.reportPhotoDataUrl = "";
  state.reportPhotoName = "";
  const input = document.getElementById("rep-photo");
  if (input) input.value = "";
  const area = document.getElementById("rep-photo-preview-area");
  if (area) area.innerHTML = "";
}

function renderMain() {
  const main = document.getElementById("app-main");
  switch (state.activeView) {
    case "serbisyo":
      main.innerHTML = renderServicesView();
      break;
    case "proyekto":
      main.innerHTML = renderProjectsView();
      break;
    case "tungkol":
      main.innerHTML = renderAboutView();
      break;
    case "emergency":
      main.innerHTML = renderEmergencyView();
      break;
    case "report":
      main.innerHTML = renderReportView();
      break;
    default:
      main.innerHTML = renderHomeView();
  }
  bindMainEvents();
}

function renderAll() {
  const searchWasFocused = Boolean(document.activeElement && document.activeElement.id === "site-search-input");
  renderPilotBanner();
  renderHeader();
  renderMobileDrawer();
  renderEmergencyAlertBar();
  if (state.siteSearchOpen) {
    renderSiteSearchPanel(searchWasFocused);
  }
  renderMain();
  renderFooter();
  renderBottomNav();
  renderDesktopFloatingCall();
}

/* =========================================================================
   9. INITIALIZATION & GLOBAL LISTENERS
   ========================================================================= */
document.getElementById("desktop-floating-call").addEventListener("click", openDesktopEmergencyModal);
document.getElementById("modal-backdrop").addEventListener("click", (e) => {
  if (e.target.id === "modal-backdrop") closeModal();
});
document.addEventListener("keydown", (e) => {
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalOpen = Boolean(modalBackdrop && modalBackdrop.classList.contains("is-open"));

  /* Focus trap inside open modal dialog */
  if (modalOpen && e.key === "Tab") {
    const content = document.getElementById("modal-content");
    const focusables = content
      ? Array.from(content.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      : [];
    if (focusables.length > 0) {
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    return;
  }

  if (e.key === "Escape") {
    if (modalOpen) {
      closeModal();
      return;
    }
    closeAllDropdowns();
    if (state.siteSearchOpen) {
      state.siteSearchOpen = false;
      renderHeader();
      renderSiteSearchPanel(false);
      const searchBtn = document.getElementById("btn-site-search");
      if (searchBtn) searchBtn.focus();
      return;
    }
    if (state.mobileMenuOpen) {
      state.mobileMenuOpen = false;
      renderHeader();
      renderMobileDrawer();
      const menuBtn = document.getElementById("btn-mobile-menu");
      if (menuBtn) menuBtn.focus();
    }
    return;
  }
  if ((e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) && !modalOpen && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement && document.activeElement.tagName) || "")) {
    e.preventDefault();
    state.siteSearchOpen = true;
    state.mobileMenuOpen = false;
    renderHeader();
    renderMobileDrawer();
    renderSiteSearchPanel(true);
  }
});

document.addEventListener("click", (e) => {
  const link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
  if (!link) return;
  const href = link.getAttribute("href");
  if (href === "#app-main") {
    e.preventDefault();
    const mainEl = document.getElementById("app-main");
    if (mainEl) {
      mainEl.focus();
      mainEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return;
  }
  if (!href || href === "#facebook-placeholder" || href === "#download-placeholder") return;
  if (window.location.hash === href) {
    e.preventDefault();
    state.mobileMenuOpen = false;
    closeAllDropdowns();
    renderHeader();
    renderMobileDrawer();
    const { view, sub } = parseHash();
    handlePostRenderScroll(view, sub);
  }
});

window.addEventListener("hashchange", () => applyRouteFromHash(false));

/* =========================================================================
   11. ANNOUNCEMENT SHARING, CLIPBOARD FALLBACK & A4 QR POSTER PRINTING
   ========================================================================= */
function copyTextToClipboard(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(successMsg || t("shareCopied")))
      .catch(() => fallbackCopyText(text, successMsg));
    return;
  }
  fallbackCopyText(text, successMsg);
}

function fallbackCopyText(text, successMsg) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(successMsg || t("shareCopied"));
  } catch (e) {
    showToast(text);
  }
}

async function shareAnnouncement(annId) {
  const ann = BARANGAY_CONFIG.announcements.find((item) => String(item.id) === String(annId));
  if (!ann) return;
  const slug = announcementSlug(ann.id);
  const baseUrl = window.location.href.split("#")[0];
  const directUrl = `${baseUrl}#${slug}`;
  const title = `${bi(ann.title)} — ${BARANGAY_CONFIG.barangayName}`;
  const snippet = bi(ann.summary).slice(0, 160);

  if (navigator.share) {
    try {
      await navigator.share({
        title,
        text: `${bi(ann.title)}\n${snippet}`,
        url: directUrl
      });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  copyTextToClipboard(directUrl, t("shareAnnCopied"));
}

function printQrPoster() {
  const posterEl = document.getElementById("qr-print-poster");
  if (!posterEl) return;
  const hall = BARANGAY_CONFIG.hall;
  const targetUrl = `${window.location.href.split("#")[0]}${state.qrTargetHash}`;
  posterEl.innerHTML = `
    <div class="poster-tricolor" aria-hidden="true">
      <div class="c-blue"></div>
      <div class="c-red"></div>
      <div class="c-gold"></div>
    </div>
    <div class="poster-head">
      <div class="poster-seal">${renderSealMarkup()}</div>
      <p class="poster-eyebrow">Republika ng Pilipinas &middot; Lalawigan ng Cavite</p>
      <h1 class="poster-brgy-name">${escapeHtml(BARANGAY_CONFIG.barangayName)}</h1>
      <p class="poster-city">${escapeHtml(BARANGAY_CONFIG.cityProvince)}</p>
    </div>
    <div class="poster-qr-box">
      ${QR_GEN.toSvg(targetUrl, `QR Code for ${targetUrl}`)}
    </div>
    <div>
      <p class="poster-cta">I-scan para sa mga anunsyo at serbisyo.</p>
      <p class="poster-subcta">${t("posterSubline")}</p>
      <div class="poster-url-chip">${escapeHtml(targetUrl)}</div>
    </div>
    <div class="poster-foot">
      <div><strong>${escapeHtml(BARANGAY_CONFIG.barangayName)} Hall:</strong> ${escapeHtml(bi(hall.address))}</div>
      <div>${t("heroHoursLabel")} ${escapeHtml(bi(hall.officeHours))} &middot; ${t("hotlineLabel")} ${escapeHtml(getHallHotlineInfo().display)}</div>
    </div>
  `;
  document.body.dataset.printMode = "poster";
  window.print();
}

function printServiceChecklist(serviceId) {
  const srv = BARANGAY_CONFIG.services.find((s) => String(s.id) === String(serviceId));
  const sheetEl = document.getElementById("service-print-sheet");
  if (!srv || !sheetEl) return;
  const hall = BARANGAY_CONFIG.hall;
  const reqs = bi(srv.requirements) || [];

  sheetEl.innerHTML = `
    <div class="poster-tricolor" aria-hidden="true">
      <div class="c-blue"></div>
      <div class="c-red"></div>
      <div class="c-gold"></div>
    </div>
    <div class="chk-head">
      <div class="chk-seal">${renderSealMarkup()}</div>
      <div>
        <p class="chk-kicker">${t("checklistPrintKicker")}</p>
        <p class="chk-brgy">${escapeHtml(BARANGAY_CONFIG.barangayName)}, ${escapeHtml(BARANGAY_CONFIG.cityProvince)}</p>
      </div>
    </div>
    <h1 class="chk-title">${escapeHtml(bi(srv.title))}</h1>
    <p class="chk-summary">${escapeHtml(bi(srv.summary))}</p>

    <h2 class="chk-section-label">${t("reqHeading")}</h2>
    <ul class="chk-list">
      ${reqs.map((r) => `
        <li class="chk-item">
          <span class="chk-box" aria-hidden="true"></span>
          <span>${escapeHtml(r)}</span>
        </li>
      `).join("")}
    </ul>

    <div class="chk-meta-grid tabular-nums">
      <div>
        <span class="chk-meta-k">${t("feeLabel")}</span>
        <span class="chk-meta-v">${escapeHtml(bi(srv.fee))}</span>
      </div>
      <div>
        <span class="chk-meta-k">${t("timeLabel")}</span>
        <span class="chk-meta-v">${escapeHtml(bi(srv.processingTime))}</span>
      </div>
      <div>
        <span class="chk-meta-k">${t("whereLabel")}</span>
        <span class="chk-meta-v">${escapeHtml(bi(srv.whereToGo))}</span>
      </div>
    </div>

    <div class="chk-foot">
      <div><strong>${t("heroAddrLabel")}</strong> ${escapeHtml(bi(hall.address))}</div>
      <div><strong>${t("heroHoursLabel")}</strong> ${escapeHtml(bi(hall.officeHours))} &middot; <strong>${t("hotlineLabel")}</strong> ${escapeHtml(getHallHotlineInfo().display)}</div>
      <div style="margin-top:2mm;font-size:8.5pt;">${t("footerPilotDisclaimer")}</div>
    </div>
  `;
  document.body.dataset.printMode = "checklist";
  window.print();
}

window.addEventListener("afterprint", () => {
  delete document.body.dataset.printMode;
});

/* Resolve dynamic canonical & og:url tags when hosted over HTTP/HTTPS */
(function syncCanonicalMeta() {
  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    const cleanUrl = window.location.origin + window.location.pathname;
    let canon = document.getElementById("canonical-link");
    if (!canon) {
      canon = document.createElement("link");
      canon.id = "canonical-link";
      canon.rel = "canonical";
      document.head.appendChild(canon);
    }
    canon.setAttribute("href", cleanUrl);
    const ogUrl = document.getElementById("og-url-meta");
    if (ogUrl) ogUrl.setAttribute("content", cleanUrl);
  }
})();

/* =========================================================================
   12. PWA SERVICE WORKER, INSTALL PROMPT & ONLINE/OFFLINE LISTENERS
   ========================================================================= */
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  renderFooter();
  if (state.activeView === "home") renderMain();
});

window.addEventListener("appinstalled", () => {
  state.deferredInstallPrompt = null;
  state.isStandalone = true;
  showToast(t("installedToast"));
  renderFooter();
  if (state.activeView === "home") renderMain();
});

window.addEventListener("online", () => {
  state.isOnline = true;
  renderPilotBanner();
  showToast(t("backOnlineToast"));
  loadFromGoogleSheets();
});

window.addEventListener("offline", () => {
  state.isOnline = false;
  renderPilotBanner();
});

/* Versioned Service Worker registration with automatic update on new index.html */
if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
  let swReloading = false;
  const hadController = Boolean(navigator.serviceWorker.controller);

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || swReloading) return;
    swReloading = true;
    window.location.reload();
  });

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then((reg) => {
        if (reg.waiting) {
          reg.waiting.postMessage({ type: "SKIP_WAITING" });
        }
        reg.addEventListener("updatefound", () => {
          const incoming = reg.installing;
          if (!incoming) return;
          incoming.addEventListener("statechange", () => {
            if (incoming.state === "installed" && navigator.serviceWorker.controller) {
              incoming.postMessage({ type: "SKIP_WAITING" });
            }
          });
        });
        /* Check for newly uploaded sw.js / index.html when resident returns to tab */
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible" && navigator.onLine !== false) {
            reg.update().catch(() => {});
          }
        });
      })
      .catch(() => {
        /* Ignore registration failure in restricted preview environments */
      });
  });
}

/* Boot App:
   1) Restore cached sheet data from localStorage immediately if available
   2) Otherwise show light skeleton loaders while fetching configured sheets
   3) Refresh from Google Sheets silently in the background */
applyFontSize();
document.documentElement.lang = state.lang === "fil" ? "tl" : "en";
if (!window.location.hash) {
  try {
    history.replaceState(null, "", "#home");
  } catch (e) {
    window.location.hash = "#home";
  }
}
const restoredFromCache = loadCachedSheetData();
syncLastUpdatedFromAnnouncements();
if (!restoredFromCache && hasConfiguredSheetUrls() && state.isOnline) {
  state.isInitialLoading = true;
}
applyRouteFromHash(true);
loadFromGoogleSheets();
