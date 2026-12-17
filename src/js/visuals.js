// 數學互動圖件高清 SVG 渲染引擎（支援全學期 7 大單元所有數學插圖）
(function() {
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // 1. 算柱 (Unit 1)
  function renderAbacus(rods) {
    const labels = ["萬位", "千位", "百位", "十位", "個位"];
    const beadColors = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6"];
    const width = 340, height = 205, baseY = 156;
    let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="五位數算柱">`;
    svg += `<rect x="20" y="${baseY}" width="300" height="40" rx="8" fill="#fef3c7" stroke="#92400e" stroke-width="2.5"/>`;
    for (let i = 0; i < 5; i++) {
      const cx = 50 + i * 60;
      if (i > 0) svg += `<line x1="${cx - 30}" y1="${baseY}" x2="${cx - 30}" y2="${baseY + 40}" stroke="#92400e" stroke-width="1.5"/>`;
      svg += `<line x1="${cx}" y1="20" x2="${cx}" y2="${baseY}" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>`;
      svg += `<text x="${cx}" y="${baseY + 26}" text-anchor="middle" font-size="15" font-weight="900" fill="#451a03">${labels[i]}</text>`;
      const count = rods[i] || 0;
      for (let b = 0; b < count; b++) {
        const cy = baseY - 11 - b * 18;
        svg += `<ellipse cx="${cx}" cy="${cy}" rx="17" ry="8.5" fill="${beadColors[i]}" stroke="#1e293b" stroke-width="1.8"/>`;
        svg += `<ellipse cx="${cx - 5}" cy="${cy - 2.5}" rx="5" ry="2" fill="rgba(255,255,255,0.45)"/>`;
      }
    }
    svg += `</svg>`;
    return `<div class="math-stage">${svg}</div>`;
  }

  // 2. 毫米直尺量度圖 (Unit 3 Q15, Q16, Q17)
  function renderRulerMeasure(v) {
    // 1 mm = 5.2 px
    const pxPerMm = 5.2;
    const maxCm = v.maxCm || 7;
    const leftPad = 24;
    const rulerW = maxCm * 10 * pxPerMm;
    const svgW = Math.round(leftPad * 2 + rulerW);
    const svgH = 152;
    const rulerY = 88;
    const objMm = v.lengthMm || 51;
    const objW = objMm * pxPerMm;

    let svg = `<svg viewBox="0 0 ${svgW} ${svgH}" style="width:min(100%, 460px);max-height:175px;" role="img" aria-label="直尺量度圖">`;
    // 待量度物件
    if (v.itemType === "eraser") {
      svg += `<rect x="${leftPad}" y="22" width="${objW}" height="46" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>`;
      svg += `<rect x="${leftPad + objW * 0.78}" y="22" width="${objW * 0.22}" height="46" rx="6" fill="#fda4af" stroke="#334155" stroke-width="2.5"/>`;
      svg += `<text x="${leftPad + objW * 0.39}" y="51" text-anchor="middle" font-size="14" font-weight="900" fill="#334155">膠擦</text>`;
    } else {
      svg += `<rect x="${leftPad}" y="22" width="${objW}" height="46" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>`;
      svg += `<text x="${leftPad + objW / 2}" y="51" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">${esc(v.label || "長方形邊長")}</text>`;
    }
    // 虛線對齊輔助線
    svg += `<line x1="${leftPad}" y1="68" x2="${leftPad}" y2="${rulerY}" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3"/>`;
    svg += `<line x1="${leftPad + objW}" y1="68" x2="${leftPad + objW}" y2="${rulerY}" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3"/>`;
    // 直尺本體
    svg += `<rect x="${leftPad - 12}" y="${rulerY}" width="${rulerW + 24}" height="48" rx="6" fill="#fef3c7" stroke="#92400e" stroke-width="2.5"/>`;
    for (let mm = 0; mm <= maxCm * 10; mm++) {
      const x = leftPad + mm * pxPerMm;
      const isCm = mm % 10 === 0;
      const isHalf = mm % 5 === 0 && !isCm;
      const tickH = isCm ? 20 : (isHalf ? 14 : 9);
      svg += `<line x1="${x}" y1="${rulerY}" x2="${x}" y2="${rulerY + tickH}" stroke="#451a03" stroke-width="${isCm ? 2 : 1.1}"/>`;
      if (isCm) {
        svg += `<text x="${x}" y="${rulerY + 37}" text-anchor="middle" font-size="13" font-weight="900" fill="#451a03">${mm / 10}${mm === 0 ? " cm" : ""}</text>`;
      }
    }
    svg += `</svg>`;
    return `<div class="math-stage">${svg}</div>`;
  }

  // 3. 文具 A 與 文具 B 15cm 直尺圖 (Unit 3 Q18-19)
  function renderStationeryRuler() {
    const pxPerMm = 3.1;
    const leftPad = 36;
    const rulerW = 150 * pxPerMm;
    const svgW = Math.round(leftPad + rulerW + 24);
    const svgH = 185;
    const rY = 122;
    let svg = `<svg viewBox="0 0 ${svgW} ${svgH}" style="width:min(100%, 560px);max-height:195px;" role="img" aria-label="文具直尺比較圖">`;
    // 文具 B (8.0 cm 到 11.5 cm)
    const bx1 = leftPad + 80 * pxPerMm, bx2 = leftPad + 115 * pxPerMm;
    svg += `<text x="${bx1 - 46}" y="36" font-size="13" font-weight="900" fill="#1e293b">文具 B</text>`;
    svg += `<rect x="${bx1}" y="18" width="${bx2 - bx1}" height="24" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>`;
    svg += `<rect x="${bx1 + 12}" y="24" width="${bx2 - bx1 - 24}" height="12" rx="6" fill="none" stroke="#0369a1" stroke-width="2"/>`;
    // 文具 A (0 cm 到 9.2 cm)
    const ax1 = leftPad, ax2 = leftPad + 92 * pxPerMm;
    svg += `<text x="4" y="84" font-size="12" font-weight="900" fill="#1e293b">文具 A</text>`;
    svg += `<polygon points="${ax1},62 ${ax1 + 225},62 ${ax1 + 255},72 ${ax2},72 ${ax2},88 ${ax1 + 255},88 ${ax1 + 225},98 ${ax1},98" fill="#fef08a" stroke="#854d0e" stroke-width="2.5"/>`;
    // 虛線對齊
    svg += `<line x1="${ax1}" y1="98" x2="${ax1}" y2="${rY}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    svg += `<line x1="${ax2}" y1="88" x2="${ax2}" y2="${rY}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    svg += `<line x1="${bx1}" y1="42" x2="${bx1}" y2="${rY}" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3"/>`;
    svg += `<line x1="${bx2}" y1="42" x2="${bx2}" y2="${rY}" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4 3"/>`;
    // 15cm 直尺
    svg += `<rect x="${leftPad - 10}" y="${rY}" width="${rulerW + 20}" height="46" rx="5" fill="#f1f5f9" stroke="#334155" stroke-width="2.2"/>`;
    for (let mm = 0; mm <= 150; mm++) {
      const x = leftPad + mm * pxPerMm;
      const isCm = mm % 10 === 0;
      const isHalf = mm % 5 === 0 && !isCm;
      const tickH = isCm ? 18 : (isHalf ? 13 : 8);
      svg += `<line x1="${x}" y1="${rY}" x2="${x}" y2="${rY + tickH}" stroke="#0f172a" stroke-width="${isCm ? 1.8 : 0.9}"/>`;
      if (isCm) {
        svg += `<text x="${x}" y="${rY + 35}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f172a">${mm / 10}</text>`;
      }
    }
    svg += `<text x="${leftPad + 14}" y="${rY + 35}" font-size="9" font-weight="800" fill="#64748b">cm</text>`;
    svg += `</svg>`;
    return `<div class="math-stage">${svg}</div>`;
  }

  // 4. 城市距離圖 (Unit 3 Q20-22)
  function renderCityMap() {
    const svg = `<svg viewBox="0 0 460 175" style="width:min(100%, 460px);max-height:175px;" role="img" aria-label="城市距離圖">
      <rect x="8" y="8" width="444" height="159" rx="18" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
      <line x1="250" y1="44" x2="66" y2="124" stroke="#16a34a" stroke-width="3"/>
      <line x1="250" y1="44" x2="196" y2="128" stroke="#0ea5e9" stroke-width="3"/>
      <line x1="250" y1="44" x2="386" y2="92" stroke="#f59e0b" stroke-width="3"/>
      <circle cx="250" cy="44" r="6" fill="#0f172a"/><text x="250" y="30" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">A 城</text>
      <circle cx="66" cy="124" r="6" fill="#0f172a"/><text x="66" y="148" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">B 城</text>
      <circle cx="196" cy="128" r="6" fill="#0f172a"/><text x="196" y="152" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">C 城</text>
      <circle cx="386" cy="92" r="6" fill="#0f172a"/><text x="408" y="97" font-size="15" font-weight="900" fill="#0f172a">D 城</text>
      <text x="132" y="76" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">約 2300 km</text>
      <text x="266" y="108" text-anchor="middle" font-size="14" font-weight="900" fill="#0369a1">約 865 km</text>
      <text x="338" y="58" text-anchor="middle" font-size="14" font-weight="900" fill="#b45309">約 950 km</text>
    </svg>`;
    return `<div class="math-stage">${svg}</div>`;
  }

  // 5. 社區路線圖 (Unit 3 Q23-25)
  function renderTownRoutes() {
    const svg = `<svg viewBox="0 0 540 245" style="width:min(100%, 540px);max-height:220px;" role="img" aria-label="社區路線距離圖">
      <!-- Roads -->
      <path d="M88 64 Q170 22 250 38" stroke="#64748b" stroke-width="5" fill="none"/>
      <path d="M312 40 Q420 42 456 126" stroke="#64748b" stroke-width="5" fill="none"/>
      <line x1="278" y1="54" x2="264" y2="96" stroke="#64748b" stroke-width="5"/>
      <line x1="106" y1="80" x2="224" y2="108" stroke="#64748b" stroke-width="5"/>
      <line x1="292" y1="112" x2="424" y2="140" stroke="#64748b" stroke-width="5"/>
      <line x1="278" y1="126" x2="320" y2="162" stroke="#64748b" stroke-width="5"/>
      <path d="M82 92 Q96 122 126 144" stroke="#64748b" stroke-width="5" fill="none"/>
      <line x1="190" y1="158" x2="306" y2="174" stroke="#64748b" stroke-width="5"/>
      <path d="M68 92 Q78 214 176 218" stroke="#64748b" stroke-width="5" fill="none"/>
      <path d="M242 216 Q304 206 336 186" stroke="#64748b" stroke-width="5" fill="none"/>
      <!-- Distance Labels -->
      <text x="166" y="30" font-size="13" font-weight="900" fill="#1e293b">3 公里</text>
      <text x="415" y="64" font-size="13" font-weight="900" fill="#1e293b">4 公里</text>
      <text x="220" y="78" font-size="13" font-weight="900" fill="#1e293b">1 公里</text>
      <text x="166" y="88" font-size="13" font-weight="900" fill="#1e293b">2 公里</text>
      <text x="364" y="118" font-size="13" font-weight="900" fill="#1e293b">2 公里</text>
      <text x="266" y="152" font-size="13" font-weight="900" fill="#1e293b">1 公里</text>
      <text x="108" y="122" font-size="13" font-weight="900" fill="#dc2626">900 米</text>
      <text x="234" y="182" font-size="13" font-weight="900" fill="#1e293b">2 公里</text>
      <text x="42" y="176" font-size="13" font-weight="900" fill="#1e293b">5 公里</text>
      <text x="304" y="216" font-size="13" font-weight="900" fill="#1e293b">2 公里</text>
      <!-- Place Boxes -->
      <g font-size="13" font-weight="900" text-anchor="middle" fill="#0f172a">
        <rect x="24" y="56" width="84" height="34" rx="6" fill="#fff" stroke="#334155" stroke-width="2.5"/><text x="66" y="78">郵政局</text>
        <rect x="242" y="20" width="84" height="34" rx="6" fill="#fff" stroke="#334155" stroke-width="2.5"/><text x="284" y="42">昇晴居</text>
        <rect x="224" y="94" width="76" height="34" rx="6" fill="#fff" stroke="#334155" stroke-width="2.5"/><text x="262" y="116">街市</text>
        <rect x="114" y="138" width="82" height="34" rx="6" fill="#fff" stroke="#334155" stroke-width="2.5"/><text x="155" y="160">運動場</text>
        <rect x="306" y="156" width="82" height="34" rx="6" fill="#fff" stroke="#334155" stroke-width="2.5"/><text x="347" y="178">巴士站</text>
        <rect x="174" y="200" width="76" height="34" rx="6" fill="#fff" stroke="#334155" stroke-width="2.5"/><text x="212" y="222">商場</text>
        <rect x="424" y="124" width="76" height="34" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/><text x="462" y="146">學校</text>
      </g>
    </svg>`;
    return `<div class="math-stage">${svg}</div>`;
  }

  // 6. 秒錶 SVG (Unit 4 Q1, Q2)
  function renderStopwatch(sec) {
    const cx = 100, cy = 112, r = 74;
    let svg = `<svg viewBox="0 0 200 200" style="width:min(100%, 195px);max-height:190px;" role="img" aria-label="秒錶">`;
    svg += `<rect x="88" y="14" width="24" height="22" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>`;
    svg += `<line x1="60" y1="36" x2="72" y2="50" stroke="#475569" stroke-width="8" stroke-linecap="round"/>`;
    svg += `<line x1="140" y1="36" x2="128" y2="50" stroke="#475569" stroke-width="8" stroke-linecap="round"/>`;
    svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#1e293b" stroke-width="4.5"/>`;
    svg += `<circle cx="${cx}" cy="${cy}" r="${r - 5}" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`;
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 - 90) * Math.PI / 180;
      const isFive = i % 5 === 0;
      const r1 = r - 7, r2 = r - (isFive ? 16 : 11);
      svg += `<line x1="${cx + Math.cos(a) * r1}" y1="${cy + Math.sin(a) * r1}" x2="${cx + Math.cos(a) * r2}" y2="${cy + Math.sin(a) * r2}" stroke="#0f172a" stroke-width="${isFive ? 2.2 : 1}"/>`;
      if (isFive) {
        const lbl = i === 0 ? 60 : i;
        const lr = r - 27;
        svg += `<text x="${cx + Math.cos(a) * lr}" y="${cy + Math.sin(a) * lr + 4}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1e293b">${lbl}</text>`;
      }
    }
    const ang = (sec * 6 - 90) * Math.PI / 180;
    svg += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(ang) * (r - 14)}" y2="${cy + Math.sin(ang) * (r - 14)}" stroke="#dc2626" stroke-width="3.2" stroke-linecap="round"/>`;
    svg += `<circle cx="${cx}" cy="${cy}" r="5" fill="#1e293b"/>`;
    svg += `</svg>`;
    return `<div class="math-stage">${svg}</div>`;
  }

  // 7. 單一指針鐘面 SVG (Unit 4 Q5, Q12, Q13, Q15, Q16)
  function buildClockInner(cx, cy, r, cfg) {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#1e293b" stroke-width="3.5"/>`;
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 - 90) * Math.PI / 180;
      const isH = i % 5 === 0;
      const r1 = r - 2, r2 = r - (isH ? 9 : 5);
      s += `<line x1="${cx + Math.cos(a) * r1}" y1="${cy + Math.sin(a) * r1}" x2="${cx + Math.cos(a) * r2}" y2="${cy + Math.sin(a) * r2}" stroke="#0f172a" stroke-width="${isH ? 2 : 0.9}"/>`;
      if (isH) {
        const num = i === 0 ? 12 : i / 5;
        const nr = r - 18;
        s += `<text x="${cx + Math.cos(a) * nr}" y="${cy + Math.sin(a) * nr + 4}" text-anchor="middle" font-size="11" font-weight="900" fill="#1e293b">${num}</text>`;
      }
    }
    if (cfg.unknown) {
      s += `<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="40" font-weight="900" fill="#0f172a">?</text>`;
      return s;
    }
    const h = Number(cfg.h || 12), m = Number(cfg.m || 0);
    const hAng = (((h % 12) + m / 60) * 30 - 90) * Math.PI / 180;
    const mAng = (m * 6 - 90) * Math.PI / 180;
    // 時針 (短粗)
    s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(hAng) * (r * 0.48)}" y2="${cy + Math.sin(hAng) * (r * 0.48)}" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>`;
    // 分針 (長中)
    s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(mAng) * (r * 0.72)}" y2="${cy + Math.sin(mAng) * (r * 0.72)}" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>`;
    // 秒針 (紅色幼長，若有指定 s)
    if (cfg.s !== undefined && cfg.s !== null) {
      const sAng = (Number(cfg.s) * 6 - 90) * Math.PI / 180;
      s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(sAng) * (r * 0.80)}" y2="${cy + Math.sin(sAng) * (r * 0.80)}" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#0f172a"/>`;
    return s;
  }

  function renderAnalogClock(v) {
    const svg = `<svg viewBox="0 0 180 180" style="width:min(100%, 175px);max-height:175px;" role="img" aria-label="指針時鐘">${buildClockInner(90, 90, 76, v)}</svg>`;
    return `<div class="math-stage">${svg}</div>`;
  }

  function renderClockPair(v) {
    let svg = `<svg viewBox="0 0 430 190" style="width:min(100%, 440px);max-height:185px;" role="img" aria-label="開始與結束時間鐘面">`;
    svg += `<text x="90" y="22" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">${esc(v.leftLabel || "開始時間")}</text>`;
    svg += buildClockInner(90, 106, 72, v.left);
    svg += `<text x="215" y="96" text-anchor="middle" font-size="13" font-weight="900" fill="#0369a1">${esc(v.midLabel || "")}</text>`;
    svg += `<polygon points="185,108 228,108 228,98 248,114 228,130 228,120 185,120" fill="#94a3b8"/>`;
    svg += `<text x="340" y="22" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">${esc(v.rightLabel || "結束時間")}</text>`;
    svg += buildClockInner(340, 106, 72, v.right);
    svg += `</svg>`;
    return `<div class="math-stage">${svg}</div>`;
  }

  // 8. 數字鐘 / 電子手錶 (Unit 4 Q6-11, Q17, Q18)
  function renderDigitalClock(v) {
    return `
      <div class="math-stage">
        <div style="display:inline-flex;align-items:baseline;gap:8px;padding:12px 26px;border-radius:18px;background:#1e293b;color:#38bdf8;border:4px solid #64748b;box-shadow:0 5px 14px rgba(0,0,0,0.22);font-family:'Courier New',Consolas,monospace;">
          <span style="font-size:2.1rem;font-weight:900;letter-spacing:2px;">${esc(v.time)}</span>
          ${v.meridiem ? `<span style="font-size:1.15rem;font-weight:900;color:#fde047;">${esc(v.meridiem)}</span>` : ""}
        </div>
      </div>`;
  }

  // 9. 賽跑計時器比較 (Unit 4 Q14)
  function renderRaceClocks() {
    return `
      <div class="math-stage" style="gap:16px;flex-wrap:wrap;">
        <div style="background:#fff;border:2px solid #94a3b8;border-radius:14px;padding:12px 16px;text-align:center;">
          <div style="font-weight:900;color:#0f172a;margin-bottom:6px;">🏃 柏霖</div>
          <div style="font-family:monospace;font-size:1.25rem;font-weight:900;color:#15803d;">00:00 ➜ 00:20</div>
        </div>
        <div style="background:#fff;border:2px solid #94a3b8;border-radius:14px;padding:12px 16px;text-align:center;">
          <div style="font-weight:900;color:#0f172a;margin-bottom:6px;">🏃 旻祺</div>
          <div style="font-family:monospace;font-size:1.25rem;font-weight:900;color:#dc2626;">00:00 ➜ 00:28</div>
        </div>
      </div>`;
  }

  // 10. 幾何、平行線與四邊形圖件 (Unit 6)
  function renderParallelPair(v) {
    let inner = "";
    if (v.variant === "curved") {
      inner = `<path d="M80 120 Q82 40 165 20" stroke="#0f172a" stroke-width="3.5" fill="none"/><path d="M100 124 Q104 54 185 32" stroke="#0f172a" stroke-width="3.5" fill="none"/>`;
    } else if (v.variant === "nonparallel_slant") {
      inner = `<line x1="55" y1="115" x2="128" y2="28" stroke="#0f172a" stroke-width="3.5"/><line x1="120" y1="115" x2="205" y2="48" stroke="#0f172a" stroke-width="3.5"/>`;
    } else if (v.variant === "vertical_parallel") {
      inner = `<line x1="95" y1="22" x2="95" y2="120" stroke="#0f172a" stroke-width="3.5"/><line x1="165" y1="16" x2="165" y2="108" stroke="#0f172a" stroke-width="3.5"/>`;
    } else if (v.variant === "intersect") {
      inner = `<line x1="80" y1="24" x2="175" y2="118" stroke="#0f172a" stroke-width="3.5"/><line x1="60" y1="95" x2="195" y2="75" stroke="#0f172a" stroke-width="3.5"/>`;
    }
    return `<div class="math-stage"><svg viewBox="0 0 260 140" style="width:min(100%, 260px);max-height:140px;">${inner}</svg></div>`;
  }

  function renderDashedLinesSelect(v) {
    if (v.variant === "q5") {
      // 5 條完全同色同粗細的黑色虛線：a 與 b 互相平行（向量皆為 +40, +95），其餘 c, d, e 不平行
      return `<div class="math-stage"><svg viewBox="0 0 300 185" style="width:min(100%, 300px);max-height:180px;">
        <line x1="78" y1="20" x2="118" y2="115" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="63" y="28" font-size="15" font-weight="900" fill="#0f172a">a</text>
        <line x1="136" y1="64" x2="176" y2="159" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="182" y="164" font-size="15" font-weight="900" fill="#0f172a">b</text>
        <line x1="58" y1="54" x2="238" y2="54" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="244" y="59" font-size="15" font-weight="900" fill="#0f172a">c</text>
        <line x1="210" y1="24" x2="210" y2="132" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="218" y="132" font-size="15" font-weight="900" fill="#0f172a">d</text>
        <line x1="92" y1="172" x2="196" y2="68" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="76" y="174" font-size="15" font-weight="900" fill="#0f172a">e</text>
      </svg></div>`;
    }
    // q6: 6 條完全同色同粗細的黑色虛線：a, b, c 嚴格互相平行（向量比皆為 3:4），d, e, f 不平行
    return `<div class="math-stage"><svg viewBox="0 0 320 192" style="width:min(100%, 320px);max-height:185px;">
      <line x1="192" y1="18" x2="267" y2="118" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="196" y="15" font-size="14.5" font-weight="900" fill="#0f172a">a</text>
      <line x1="132" y1="36" x2="225" y2="160" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="118" y="34" font-size="14.5" font-weight="900" fill="#0f172a">b</text>
      <line x1="102" y1="100" x2="162" y2="180" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="88" y="106" font-size="14.5" font-weight="900" fill="#0f172a">c</text>
      <line x1="64" y1="82" x2="214" y2="58" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="50" y="86" font-size="14.5" font-weight="900" fill="#0f172a">d</text>
      <line x1="104" y1="128" x2="220" y2="16" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="225" y="22" font-size="14.5" font-weight="900" fill="#0f172a">e</text>
      <line x1="122" y1="162" x2="282" y2="88" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="6 4"/><text x="287" y="93" font-size="14.5" font-weight="900" fill="#0f172a">f</text>
    </svg></div>`;
  }

  function renderShapeGallery(v) {
    if (v.variant === "q7") {
      return `<div class="math-stage"><svg viewBox="0 0 480 120" style="width:min(100%, 480px);max-height:130px;">
        <text x="16" y="92" font-size="16" font-weight="900">A</text>
        <polygon points="48,28 114,50 98,98 32,76" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.5"/>
        <text x="138" y="92" font-size="16" font-weight="900">B</text>
        <polygon points="196,26 232,54 218,98 174,98 160,54" fill="#fef3c7" stroke="#0f172a" stroke-width="2.5"/>
        <text x="256" y="92" font-size="16" font-weight="900">C</text>
        <polygon points="282,26 326,26 346,98 302,98" fill="#dcfce7" stroke="#0f172a" stroke-width="2.5"/>
        <text x="366" y="92" font-size="16" font-weight="900">D</text>
        <polygon points="426,26 468,62 426,98 384,62" fill="#fce7f3" stroke="#0f172a" stroke-width="2.5"/>
      </svg></div>`;
    }
    if (v.variant === "q8_q9") {
      return `<div class="math-stage"><svg viewBox="0 0 490 190" style="width:min(100%, 490px);max-height:185px;" font-size="15" font-weight="900" text-anchor="middle">
        <polygon points="35,20 75,20 115,82 35,82" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.3"/><text x="64" y="60">A</text>
        <polygon points="140,26 205,26 225,74 160,74" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.3"/><text x="182" y="56">B</text>
        <polygon points="255,24 295,24 342,76 268,76" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.3"/><text x="290" y="58">C</text>
        <polygon points="370,22 452,22 434,80 388,80" fill="#f1f5f9" stroke="#0f172a" stroke-width="2.3"/><text x="411" y="56">D</text>
        <rect x="82" y="106" width="54" height="68" rx="14" fill="#fff" stroke="#0f172a" stroke-width="2.3"/><text x="109" y="146">E</text>
        <polygon points="198,116 230,98 266,162 234,180" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.3"/><text x="232" y="144">F</text>
        <rect x="320" y="108" width="60" height="60" fill="#f8fafc" stroke="#0f172a" stroke-width="2.3"/><text x="350" y="144">G</text>
      </svg></div>`;
    }
    if (v.variant === "q10") {
      // A: 梯形（右上斜邊 +50,-20 與底邊 +80,-32 嚴格平行，斜率皆 -0.4；左右兩邊不平行）
      // B: 右邊為弧線（非多邊形）
      // C: 長方形（兩對對邊平行，非梯形）
      // D: 斜放直角梯形（左邊 -16,+32 與右邊 -28,+56 嚴格平行且一短一長，上下兩邊明顯不平行！）
      return `<div class="math-stage"><svg viewBox="0 0 495 120" style="width:min(100%, 495px);max-height:125px;" font-size="15" font-weight="900">
        <text x="10" y="24">A</text><polygon points="22,100 52,48 102,28 102,68" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.3"/>
        <text x="130" y="24">B</text><path d="M144 32 L206 32 Q204 70 232 92 L176 92 Z" fill="#fef3c7" stroke="#0f172a" stroke-width="2.3"/>
        <text x="252" y="24">C</text><rect x="266" y="36" width="84" height="54" fill="#dcfce7" stroke="#0f172a" stroke-width="2.3"/>
        <text x="374" y="24">D</text><polygon points="404,32 474,48 446,104 388,64" fill="#fce7f3" stroke="#0f172a" stroke-width="2.3"/>
      </svg></div>`;
    }
    if (v.variant === "q11") {
      // A: 平行四邊形（兩對平行）；B: 不規則四邊形（零對平行）；C: 未封閉折線；D: 梯形（左上邊 +56,-42 與右下邊 +44,-33 嚴格平行，另兩邊不平行）
      return `<div class="math-stage"><svg viewBox="0 0 495 125" style="width:min(100%, 495px);max-height:125px;" font-size="15" font-weight="900">
        <text x="12" y="24">A</text><polygon points="48,36 122,52 100,98 26,82" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.3"/>
        <text x="144" y="24">B</text><polygon points="164,28 210,32 238,90 164,102" fill="#fef3c7" stroke="#0f172a" stroke-width="2.3"/>
        <text x="262" y="24">C</text><polyline points="280,40 294,96 344,96 356,34 294,34" fill="none" stroke="#0f172a" stroke-width="2.3"/>
        <text x="376" y="24">D</text><polygon points="436,36 476,65 432,98 380,78" fill="#dcfce7" stroke="#0f172a" stroke-width="2.3"/>
      </svg></div>`;
    }
    if (v.variant === "q12_chevron") {
      return `<div class="math-stage"><svg viewBox="0 0 220 130" style="width:min(100%, 220px);max-height:130px;">
        <polygon points="40,18 118,18 182,65 118,112 40,112 104,65" fill="#e0f2fe" stroke="#0f172a" stroke-width="3"/>
      </svg></div>`;
    }
    if (v.variant === "q15_pentagon") {
      return `<div class="math-stage"><svg viewBox="0 0 280 135" style="width:min(100%, 280px);max-height:135px;">
        <g stroke="#cbd5e1" stroke-width="1">${Array.from({length:10},(_,i)=>`<line x1="${20+i*26}" y1="15" x2="${20+i*26}" y2="119"/>`).join("")}${Array.from({length:5},(_,i)=>`<line x1="20" y1="${15+i*26}" x2="254" y2="${15+i*26}"/>`).join("")}</g>
        <!-- 與原卷第 15 題完全一致：左上斜平行四邊形 + 左下正方形(亦屬平行四邊形) + 右側 3 個梯形 -->
        <polygon points="72,67 98,41 228,41 202,93 72,93" fill="rgba(56,189,248,0.14)" stroke="#0f172a" stroke-width="2.6"/>
        <line x1="72" y1="67" x2="98" y2="67" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="98" y1="67" x2="98" y2="93" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="98" y1="67" x2="124" y2="41" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="124" y1="41" x2="124" y2="93" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="150" y1="41" x2="176" y2="93" stroke="#0f172a" stroke-width="2.2"/>
      </svg></div>`;
    }
    if (v.variant === "q16_para") {
      return `<div class="math-stage"><svg viewBox="0 0 280 140" style="width:min(100%, 280px);max-height:140px;" font-size="14" font-weight="900">
        <polygon points="94,28 232,28 190,108 52,108" fill="#dcfce7" stroke="#0f172a" stroke-width="2.6"/>
        <text x="82" y="24">A</text><text x="236" y="24">D</text><text x="38" y="114">B</text><text x="196" y="114">C</text>
        <text x="24" y="72" fill="#dc2626">8 cm</text><text x="120" y="128" fill="#0369a1">10 cm</text>
      </svg></div>`;
    }
    if (v.variant === "q22_geoboard") {
      let dots = "";
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 9; c++) {
          dots += `<circle cx="${30 + c * 28}" cy="${20 + r * 26}" r="3" fill="#475569"/>`;
        }
      }
      // A=(2,1)->(86,46), M=(3,1)->(114,46), O=(5,1)->(170,46), B=(6,1)->(198,46), P=(7,1)->(226,46)
      // D=(2,4)->(86,124), N=(4,4)->(142,124), C=(6,4)->(198,124)
      return `<div class="math-stage"><svg viewBox="0 0 284 172" style="width:min(100%, 315px);max-height:175px;" font-size="13" font-weight="900">
        <rect x="6" y="4" width="272" height="164" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        ${dots}
        <rect x="86" y="46" width="112" height="78" fill="rgba(56,189,248,0.12)" stroke="#0f172a" stroke-width="2.6"/>
        <text x="74" y="41">A</text><text x="109" y="41">M</text><text x="165" y="41">O</text><text x="202" y="41">B</text><text x="230" y="41">P</text>
        <text x="73" y="140">D</text><text x="137" y="140">N</text><text x="202" y="140">C</text>
      </svg></div>`;
    }
    return "";
  }

  // 11. 天平與磅秤 SVG（Unit 7：全圖形化金屬砝碼與實物插圖，不直接出文字算式）
  const WEIGHT_SPECS = {
    "1kg":  { w: 38, bodyH: 30, neckW: 13, neckH: 3.5, knobW: 21, knobH: 4.5, label: "1 kg", fontSize: 11, bodyFill: "#fef08a", bodyShade: "#fde047", stroke: "#854d0e", textFill: "#422006" },
    "500g": { w: 31, bodyH: 21, neckW: 11, neckH: 3,   knobW: 17, knobH: 3.5, label: "500g", fontSize: 9.2, bodyFill: "#e2e8f0", bodyShade: "#cbd5e1", stroke: "#334155", textFill: "#0f172a" },
    "100g": { w: 29, bodyH: 20, neckW: 10, neckH: 3,   knobW: 16, knobH: 3.5, label: "100g", fontSize: 9,   bodyFill: "#e2e8f0", bodyShade: "#cbd5e1", stroke: "#334155", textFill: "#0f172a" },
    "50g":  { w: 26, bodyH: 18, neckW: 9,  neckH: 2.8, knobW: 15, knobH: 3.2, label: "50 g", fontSize: 8.6, bodyFill: "#e2e8f0", bodyShade: "#cbd5e1", stroke: "#334155", textFill: "#0f172a" },
    "20g":  { w: 23, bodyH: 16, neckW: 8,  neckH: 2.5, knobW: 13, knobH: 3,   label: "20 g", fontSize: 8.1, bodyFill: "#e2e8f0", bodyShade: "#cbd5e1", stroke: "#334155", textFill: "#0f172a" },
    "10g":  { w: 21, bodyH: 14, neckW: 7.5,neckH: 2.3, knobW: 12, knobH: 2.7, label: "10 g", fontSize: 7.7, bodyFill: "#e2e8f0", bodyShade: "#cbd5e1", stroke: "#334155", textFill: "#0f172a" },
    "2g":   { w: 19, bodyH: 12, neckW: 7,  neckH: 2,   knobW: 11, knobH: 2.5, label: "2 g",  fontSize: 7.5, bodyFill: "#e2e8f0", bodyShade: "#cbd5e1", stroke: "#334155", textFill: "#0f172a" }
  };

  function getWeightTotalH(denom) {
    const sp = WEIGHT_SPECS[denom] || WEIGHT_SPECS["100g"];
    return sp.bodyH + sp.neckH + sp.knobH;
  }

  function drawCalibrationWeight(cx, bottomY, denom) {
    const sp = WEIGHT_SPECS[denom] || WEIGHT_SPECS["100g"];
    const bodyTop = bottomY - sp.bodyH;
    const neckTop = bodyTop - sp.neckH;
    const knobTop = neckTop - sp.knobH;
    const xLeft = cx - sp.w / 2;
    return `<g aria-label="砝碼">
      <rect x="${cx - sp.knobW / 2}" y="${knobTop}" width="${sp.knobW}" height="${sp.knobH}" rx="1.6" fill="${sp.bodyShade}" stroke="${sp.stroke}" stroke-width="1.5"/>
      <rect x="${cx - sp.neckW / 2}" y="${neckTop}" width="${sp.neckW}" height="${sp.neckH + 1}" fill="${sp.bodyShade}" stroke="${sp.stroke}" stroke-width="1.4"/>
      <rect x="${xLeft}" y="${bodyTop}" width="${sp.w}" height="${sp.bodyH}" rx="2.6" fill="${sp.bodyFill}" stroke="${sp.stroke}" stroke-width="1.7"/>
      <rect x="${xLeft + sp.w * 0.68}" y="${bodyTop + 1.2}" width="${sp.w * 0.26}" height="${sp.bodyH - 2.4}" rx="1.2" fill="${sp.bodyShade}" opacity="0.7"/>
      <text x="${cx}" y="${bodyTop + sp.bodyH * 0.68}" text-anchor="middle" font-size="${sp.fontSize}" font-weight="900" fill="${sp.textFill}">${esc(sp.label)}</text>
    </g>`;
  }

  function drawSoccerBall(cx, cy, r) {
    const p1 = `${cx},${cy - r * 0.42} ${cx + r * 0.4},${cy - r * 0.12} ${cx + r * 0.25},${cy + r * 0.34} ${cx - r * 0.25},${cy + r * 0.34} ${cx - r * 0.4},${cy - r * 0.12}`;
    return `<g aria-label="足球">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <polygon points="${p1}" fill="#1e293b"/>
      <line x1="${cx}" y1="${cy - r * 0.42}" x2="${cx}" y2="${cy - r}" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="${cx + r * 0.4}" y1="${cy - r * 0.12}" x2="${cx + r * 0.94}" y2="${cy - r * 0.3}" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="${cx - r * 0.4}" y1="${cy - r * 0.12}" x2="${cx - r * 0.94}" y2="${cy - r * 0.3}" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="${cx + r * 0.25}" y1="${cy + r * 0.34}" x2="${cx + r * 0.64}" y2="${cy + r * 0.76}" stroke="#1e293b" stroke-width="1.6"/>
      <line x1="${cx - r * 0.25}" y1="${cy + r * 0.34}" x2="${cx - r * 0.64}" y2="${cy + r * 0.76}" stroke="#1e293b" stroke-width="1.6"/>
      <path d="M${cx - r * 0.35} ${cy - r * 0.92} Q${cx} ${cy - r * 0.75} ${cx + r * 0.35} ${cy - r * 0.92}" fill="#1e293b"/>
      <path d="M${cx + r * 0.85} ${cy - r * 0.5} Q${cx + r * 0.78} ${cy - r * 0.12} ${cx + r * 0.95} ${cy + r * 0.2}" fill="#1e293b"/>
      <path d="M${cx - r * 0.85} ${cy - r * 0.5} Q${cx - r * 0.78} ${cy - r * 0.12} ${cx - r * 0.95} ${cy + r * 0.2}" fill="#1e293b"/>
    </g>`;
  }

  function drawGingerbreadCookie(cx, bottomY) {
    const headY = bottomY - 22;
    return `<g aria-label="曲奇">
      <circle cx="${cx}" cy="${headY}" r="5.5" fill="#d97706" stroke="#78350f" stroke-width="1.4"/>
      <path d="M${cx - 8} ${bottomY - 14} L${cx + 8} ${bottomY - 14} M${cx} ${bottomY - 16} L${cx} ${bottomY - 7} M${cx} ${bottomY - 7} L${cx - 5.5} ${bottomY - 1} M${cx} ${bottomY - 7} L${cx + 5.5} ${bottomY - 1}" stroke="#d97706" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M${cx - 8} ${bottomY - 14} L${cx + 8} ${bottomY - 14} M${cx} ${bottomY - 16} L${cx} ${bottomY - 7} M${cx} ${bottomY - 7} L${cx - 5.5} ${bottomY - 1} M${cx} ${bottomY - 7} L${cx + 5.5} ${bottomY - 1}" stroke="#78350f" stroke-width="1.2" stroke-linecap="round" fill="none"/>
      <circle cx="${cx - 1.8}" cy="${headY - 0.8}" r="0.9" fill="#451a03"/>
      <circle cx="${cx + 1.8}" cy="${headY - 0.8}" r="0.9" fill="#451a03"/>
      <circle cx="${cx}" cy="${bottomY - 13}" r="1" fill="#fef3c7"/>
      <circle cx="${cx}" cy="${bottomY - 9.5}" r="1" fill="#fef3c7"/>
    </g>`;
  }

  function getPanGroupWidth(g) {
    if (g.weight) return (WEIGHT_SPECS[g.weight] || WEIGHT_SPECS["100g"]).w;
    if (g.stack) {
      return Math.max.apply(null, g.stack.map(w => (WEIGHT_SPECS[w] || WEIGHT_SPECS["100g"]).w));
    }
    if (g.cookieCluster4) return 56;
    switch (g.item) {
      case "toothbrush": return 68;
      case "mug": return 38;
      case "alarm_clock": return 40;
      case "watch": return 64;
      case "tea_tin": return 34;
      case "letter_sphere": return 36;
      case "letter_cube": return 34;
      case "letter_cylinder": return 34;
      case "mouse": return 34;
      case "ball": return 24;
      case "tablet": return 46;
      case "prism": return 24;
      case "pumpkin": return 48;
      case "fish": return 58;
      case "football": return 38;
      default: return 34;
    }
  }

  function drawSinglePanObject(kind, cx, bottomY, label) {
    switch (kind) {
      case "toothbrush":
        return `<g aria-label="牙刷">
          <rect x="${cx - 32}" y="${bottomY - 13}" width="18" height="7" rx="1.5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
          <line x1="${cx - 28}" y1="${bottomY - 13}" x2="${cx - 28}" y2="${bottomY - 6}" stroke="#0284c7" stroke-width="1"/>
          <line x1="${cx - 23}" y1="${bottomY - 13}" x2="${cx - 23}" y2="${bottomY - 6}" stroke="#0284c7" stroke-width="1"/>
          <line x1="${cx - 18}" y1="${bottomY - 13}" x2="${cx - 18}" y2="${bottomY - 6}" stroke="#0284c7" stroke-width="1"/>
          <rect x="${cx - 33}" y="${bottomY - 6}" width="66" height="5" rx="2.5" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
        </g>`;
      case "mug":
        return `<g aria-label="杯">
          <path d="M${cx + 12} ${bottomY - 27} Q${cx + 22} ${bottomY - 27} ${cx + 22} ${bottomY - 17} Q${cx + 22} ${bottomY - 7} ${cx + 12} ${bottomY - 7}" fill="none" stroke="#475569" stroke-width="3.2"/>
          <rect x="${cx - 15}" y="${bottomY - 34}" width="28" height="33" rx="3" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
          <ellipse cx="${cx - 1}" cy="${bottomY - 34}" rx="14" ry="3.5" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>
        </g>`;
      case "alarm_clock":
        return `<g aria-label="鬧鐘">
          <line x1="${cx - 11}" y1="${bottomY - 5}" x2="${cx - 15}" y2="${bottomY}" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="${cx + 11}" y1="${bottomY - 5}" x2="${cx + 15}" y2="${bottomY}" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M${cx - 19} ${bottomY - 34} A7 7 0 0 1 ${cx - 8} ${bottomY - 40}" fill="#fbbf24" stroke="#78350f" stroke-width="1.8"/>
          <path d="M${cx + 8} ${bottomY - 40} A7 7 0 0 1 ${cx + 19} ${bottomY - 34}" fill="#fbbf24" stroke="#78350f" stroke-width="1.8"/>
          <circle cx="${cx}" cy="${bottomY - 21}" r="18" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>
          <circle cx="${cx}" cy="${bottomY - 21}" r="14" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
          <line x1="${cx}" y1="${bottomY - 21}" x2="${cx}" y2="${bottomY - 30}" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
          <line x1="${cx}" y1="${bottomY - 21}" x2="${cx + 7}" y2="${bottomY - 21}" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
        </g>`;
      case "watch":
        return `<g aria-label="手錶">
          <rect x="${cx - 30}" y="${bottomY - 9}" width="60" height="6" rx="2.5" fill="#92400e" stroke="#451a03" stroke-width="1.5"/>
          <circle cx="${cx}" cy="${bottomY - 6}" r="7.5" fill="#fef9c3" stroke="#78350f" stroke-width="1.8"/>
          <line x1="${cx}" y1="${bottomY - 6}" x2="${cx}" y2="${bottomY - 10}" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="${cx}" y1="${bottomY - 6}" x2="${cx + 3.5}" y2="${bottomY - 6}" stroke="#0f172a" stroke-width="1.4"/>
        </g>`;
      case "tea_tin":
        return `<g aria-label="茶葉罐">
          <rect x="${cx - 16}" y="${bottomY - 40}" width="32" height="39" rx="3" fill="#bbf7d0" stroke="#166534" stroke-width="1.8"/>
          <rect x="${cx - 17}" y="${bottomY - 44}" width="34" height="6" rx="2" fill="#86efac" stroke="#166534" stroke-width="1.8"/>
          <circle cx="${cx}" cy="${bottomY - 20}" r="11" fill="#ffffff" stroke="#15803d" stroke-width="1.4"/>
          <text x="${cx}" y="${bottomY - 15.5}" text-anchor="middle" font-size="13" font-weight="900" fill="#14532d">茶</text>
        </g>`;
      case "letter_sphere":
        return `<g aria-label="物件${esc(label)}">
          <circle cx="${cx}" cy="${bottomY - 17}" r="16.5" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>
          <text x="${cx}" y="${bottomY - 12}" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">${esc(label || "A")}</text>
        </g>`;
      case "letter_cube":
        return `<g aria-label="物件${esc(label)}">
          <polygon points="${cx - 14},${bottomY - 26} ${cx - 6},${bottomY - 33} ${cx + 16},${bottomY - 33} ${cx + 8},${bottomY - 26}" fill="#fde68a" stroke="#92400e" stroke-width="1.7"/>
          <polygon points="${cx + 8},${bottomY - 26} ${cx + 16},${bottomY - 33} ${cx + 16},${bottomY - 7} ${cx + 8},${bottomY - 1}" fill="#f59e0b" stroke="#92400e" stroke-width="1.7"/>
          <rect x="${cx - 14}" y="${bottomY - 26}" width="22" height="25" fill="#fef3c7" stroke="#92400e" stroke-width="1.8"/>
          <text x="${cx - 3}" y="${bottomY - 8.5}" text-anchor="middle" font-size="14.5" font-weight="900" fill="#0f172a">${esc(label || "B")}</text>
        </g>`;
      case "letter_cylinder":
        return `<g aria-label="物件${esc(label)}">
          <rect x="${cx - 14}" y="${bottomY - 27}" width="28" height="24" rx="2" fill="#e9d5ff" stroke="#6b21a8" stroke-width="1.8"/>
          <ellipse cx="${cx}" cy="${bottomY - 27}" rx="14" ry="4" fill="#f3e8ff" stroke="#6b21a8" stroke-width="1.7"/>
          <text x="${cx}" y="${bottomY - 9}" text-anchor="middle" font-size="14.5" font-weight="900" fill="#0f172a">${esc(label || "C")}</text>
        </g>`;
      case "mouse":
        return `<g aria-label="滑鼠">
          <path d="M${cx - 15} ${bottomY - 2} Q${cx - 15} ${bottomY - 21} ${cx + 1} ${bottomY - 21} Q${cx + 15} ${bottomY - 21} ${cx + 15} ${bottomY - 2} Z" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
          <line x1="${cx - 2}" y1="${bottomY - 21}" x2="${cx - 2}" y2="${bottomY - 9}" stroke="#334155" stroke-width="1.4"/>
          <line x1="${cx - 14}" y1="${bottomY - 9}" x2="${cx + 3}" y2="${bottomY - 9}" stroke="#334155" stroke-width="1.3"/>
        </g>`;
      case "ball":
        return `<g aria-label="圓球">
          <circle cx="${cx}" cy="${bottomY - 12}" r="11.5" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
          <circle cx="${cx - 3.5}" cy="${bottomY - 15.5}" r="3.2" fill="#f8fafc"/>
        </g>`;
      case "tablet":
        return `<g aria-label="平板電腦">
          <rect x="${cx - 22}" y="${bottomY - 30}" width="44" height="29" rx="3.5" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="${cx - 18}" y="${bottomY - 27}" width="35" height="23" rx="1.5" fill="#e0f2fe"/>
          <path d="M${cx - 16} ${bottomY - 22} Q${cx - 4} ${bottomY - 24} ${cx} ${bottomY - 15} T${cx + 15} ${bottomY - 8}" fill="none" stroke="#0284c7" stroke-width="1.8"/>
          <circle cx="${cx + 19.5}" cy="${bottomY - 15.5}" r="1.3" fill="#e2e8f0"/>
        </g>`;
      case "prism":
        return `<g aria-label="角柱">
          <polygon points="${cx - 10},${bottomY - 23} ${cx - 4},${bottomY - 29} ${cx + 11},${bottomY - 29} ${cx + 5},${bottomY - 23}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
          <polygon points="${cx + 5},${bottomY - 23} ${cx + 11},${bottomY - 29} ${cx + 11},${bottomY - 6} ${cx + 5},${bottomY - 1}" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
          <rect x="${cx - 10}" y="${bottomY - 23}" width="15" height="22" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
        </g>`;
      case "pumpkin":
        return `<g aria-label="南瓜">
          <path d="M${cx - 2} ${bottomY - 33} Q${cx} ${bottomY - 41} ${cx + 5} ${bottomY - 39}" fill="none" stroke="#15803d" stroke-width="3.2" stroke-linecap="round"/>
          <ellipse cx="${cx - 12}" cy="${bottomY - 16}" rx="11" ry="15" fill="#fb923c" stroke="#9a3412" stroke-width="1.7"/>
          <ellipse cx="${cx + 12}" cy="${bottomY - 16}" rx="11" ry="15" fill="#fb923c" stroke="#9a3412" stroke-width="1.7"/>
          <ellipse cx="${cx}" cy="${bottomY - 16}" rx="12" ry="16" fill="#fdba74" stroke="#9a3412" stroke-width="1.7"/>
        </g>`;
      case "fish":
        return `<g aria-label="魚">
          <polygon points="${cx + 16},${bottomY - 15} ${cx + 28},${bottomY - 25} ${cx + 26},${bottomY - 15} ${cx + 28},${bottomY - 5}" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.6"/>
          <path d="M${cx - 27} ${bottomY - 15} Q${cx - 10} ${bottomY - 30} ${cx + 17} ${bottomY - 15} Q${cx - 10} ${bottomY} ${cx - 27} ${bottomY - 15} Z" fill="#bae6fd" stroke="#0369a1" stroke-width="1.8"/>
          <circle cx="${cx - 17}" cy="${bottomY - 17}" r="2.2" fill="#0f172a"/>
          <path d="M${cx - 9} ${bottomY - 21} Q${cx - 6} ${bottomY - 15} ${cx - 9} ${bottomY - 9}" fill="none" stroke="#0369a1" stroke-width="1.5"/>
          <path d="M${cx - 1} ${bottomY - 18} Q${cx + 3} ${bottomY - 15} ${cx - 1} ${bottomY - 12}" fill="none" stroke="#0369a1" stroke-width="1.3"/>
          <path d="M${cx + 6} ${bottomY - 18} Q${cx + 10} ${bottomY - 15} ${cx + 6} ${bottomY - 12}" fill="none" stroke="#0369a1" stroke-width="1.3"/>
        </g>`;
      case "football":
        return drawSoccerBall(cx, bottomY - 19, 18.5);
      default:
        return "";
    }
  }

  function renderPanGroupsSvg(groups, panCx, surfaceY, fallbackText) {
    if (!Array.isArray(groups) || groups.length === 0) {
      if (!fallbackText) return "";
      return `<text x="${panCx}" y="${surfaceY - 8}" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">${esc(fallbackText)}</text>`;
    }
    const gap = 5;
    const widths = groups.map(getPanGroupWidth);
    const totalW = widths.reduce((a, b) => a + b, 0) + gap * (groups.length - 1);
    let curX = panCx - totalW / 2;
    let out = "";

    groups.forEach((g, idx) => {
      const w = widths[idx];
      const cx = curX + w / 2;
      curX += w + gap;

      if (g.weight) {
        out += drawCalibrationWeight(cx, surfaceY, g.weight);
      } else if (g.stack) {
        let curY = surfaceY;
        g.stack.forEach(denom => {
          out += drawCalibrationWeight(cx, curY, denom);
          curY -= getWeightTotalH(denom);
        });
      } else if (g.cookieCluster4) {
        // 3 塊曲奇排前排 + 1 塊曲奇疊在中間上方（與原卷 Q4 插圖完全一致，清晰易數）
        out += drawGingerbreadCookie(cx, surfaceY - 26);
        out += drawGingerbreadCookie(cx - 18, surfaceY);
        out += drawGingerbreadCookie(cx, surfaceY);
        out += drawGingerbreadCookie(cx + 18, surfaceY);
      } else if (g.item) {
        out += drawSinglePanObject(g.item, cx, surfaceY, g.label);
      }
    });
    return out;
  }

  function buildBalanceScaleSvg(v, maxW) {
    // tilt: -1 (left heavier / lower), 0 (balanced), 1 (right heavier / lower)
    const tilt = Number(v.tilt || 0);
    const hanging = v.hanging !== undefined ? Boolean(v.hanging) : (tilt !== 0);
    const wStyle = maxW
      ? `width:min(100%, ${maxW}px);max-height:${Math.round(maxW * 0.58)}px;`
      : `width:min(100%, 375px);max-height:215px;`;

    const lx = 84, rx = 296, midX = 190;
    let svgBody = "";

    if (!hanging) {
      // 平底托盤式天平（與原卷 Q3、Q4、Q8、Q9b 一致，上方完全無吊線遮擋砝碼與曲奇）
      const lPanY = tilt < 0 ? 150 : (tilt > 0 ? 116 : 134);
      const rPanY = tilt > 0 ? 150 : (tilt < 0 ? 116 : 134);
      const lBeamY = lPanY + 18;
      const rBeamY = rPanY + 18;
      const pivotY = (lBeamY + rBeamY) / 2;

      svgBody += `
        <rect x="142" y="190" width="96" height="13" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2.2"/>
        <rect x="183" y="${pivotY}" width="14" height="${190 - pivotY}" fill="#94a3b8" stroke="#334155" stroke-width="2.2"/>
        <polygon points="${midX},${pivotY - 14} ${midX - 5},${pivotY + 2} ${midX + 5},${pivotY + 2}" fill="#f59e0b" stroke="#78350f" stroke-width="1.6"/>
        <line x1="${lx}" y1="${lBeamY}" x2="${rx}" y2="${rBeamY}" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
        <circle cx="${midX}" cy="${pivotY}" r="6.5" fill="#f59e0b" stroke="#78350f" stroke-width="2.2"/>
        <!-- Left Flat Pan -->
        <rect x="${lx - 4}" y="${lPanY + 4}" width="8" height="14" fill="#64748b" stroke="#334155" stroke-width="1.6"/>
        <rect x="${lx - 63}" y="${lPanY}" width="126" height="6" rx="2.5" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
        ${renderPanGroupsSvg(v.leftItems, lx, lPanY, v.leftText)}
        <!-- Right Flat Pan -->
        <rect x="${rx - 4}" y="${rPanY + 4}" width="8" height="14" fill="#64748b" stroke="#334155" stroke-width="1.6"/>
        <rect x="${rx - 63}" y="${rPanY}" width="126" height="6" rx="2.5" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
        ${renderPanGroupsSvg(v.rightItems, rx, rPanY, v.rightText)}
      `;
    } else {
      // 吊盤式天平（與原卷 Q1、Q2、Q7、Q16、Q17D 一致，高吊臂完全避開 2x2 砝碼）
      const lApexY = tilt < 0 ? 58 : (tilt > 0 ? 22 : 40);
      const rApexY = tilt > 0 ? 58 : (tilt < 0 ? 22 : 40);
      const pivotY = (lApexY + rApexY) / 2;
      const hangLen = 92;
      const lPanY = lApexY + hangLen;
      const rPanY = rApexY + hangLen;

      svgBody += `
        <rect x="142" y="192" width="96" height="13" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2.2"/>
        <rect x="183" y="${pivotY - 6}" width="14" height="${198 - pivotY}" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2.2"/>
        <line x1="${lx}" y1="${lApexY}" x2="${rx}" y2="${rApexY}" stroke="#1e293b" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="${midX}" cy="${pivotY}" r="7" fill="#f59e0b" stroke="#78350f" stroke-width="2.2"/>
        <circle cx="${lx}" cy="${lApexY}" r="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
        <circle cx="${rx}" cy="${rApexY}" r="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
        <!-- Left Hanging Pan -->
        <line x1="${lx}" y1="${lApexY + 3}" x2="${lx - 56}" y2="${lPanY}" stroke="#64748b" stroke-width="1.8"/>
        <line x1="${lx}" y1="${lApexY + 3}" x2="${lx + 56}" y2="${lPanY}" stroke="#64748b" stroke-width="1.8"/>
        ${renderPanGroupsSvg(v.leftItems, lx, lPanY, v.leftText)}
        <path d="M${lx - 60} ${lPanY} Q${lx} ${lPanY + 15} ${lx + 60} ${lPanY} Z" fill="#fef3c7" stroke="#92400e" stroke-width="2.1"/>
        <!-- Right Hanging Pan -->
        <line x1="${rx}" y1="${rApexY + 3}" x2="${rx - 56}" y2="${rPanY}" stroke="#64748b" stroke-width="1.8"/>
        <line x1="${rx}" y1="${rApexY + 3}" x2="${rx + 56}" y2="${rPanY}" stroke="#64748b" stroke-width="1.8"/>
        ${renderPanGroupsSvg(v.rightItems, rx, rPanY, v.rightText)}
        <path d="M${rx - 60} ${rPanY} Q${rx} ${rPanY + 15} ${rx + 60} ${rPanY} Z" fill="#fef3c7" stroke="#92400e" stroke-width="2.1"/>
      `;
    }

    return `<svg viewBox="0 0 380 212" style="${wStyle}" role="img" aria-label="天平圖">${svgBody}</svg>`;
  }

  function renderBalanceScale(v) {
    return `<div class="math-stage">${buildBalanceScaleSvg(v)}</div>`;
  }

  function renderDualBalance(v) {
    return `<div class="math-stage" style="gap:10px;flex-wrap:wrap;">
      <div style="text-align:center;">${buildBalanceScaleSvg(v.first, 265)}</div>
      <div style="text-align:center;">${buildBalanceScaleSvg(v.second, 265)}</div>
    </div>`;
  }

  function renderTripleBalance(v) {
    const cards = (v.scales || []).map((sc, idx) => `
      <div style="background:#fff;border:2px solid #cbd5e1;border-radius:12px;padding:6px 8px;text-align:center;">
        <div style="font-weight:900;font-size:0.84rem;color:#0369a1;margin-bottom:2px;">${esc(sc.caption || ("天平 (" + (idx + 1) + ")"))}</div>
        ${buildBalanceScaleSvg(sc, 225)}
      </div>`).join("");
    return `<div class="math-stage" style="gap:10px;flex-wrap:wrap;">${cards}</div>`;
  }

  function buildDialScaleSvg(cfg) {
    // maxVal (e.g. 400, 800, 1000, 1500, 4, 3, 8, 6), unit ('g' or 'kg'), pointerVal, optional trayItems
    const hasTrayGraphics = Array.isArray(cfg.trayItems) && cfg.trayItems.length > 0;
    const trayY = hasTrayGraphics ? 52 : 42;
    const cy = trayY + 86;
    const vbH = cy + 77;
    const cx = 100, r = 56;
    const maxV = Number(cfg.maxVal || 1000);
    const ptrV = Number(cfg.pointerVal || 0);
    const majorCount = Number(cfg.majorCount || 4);
    const subPerMajor = Number(cfg.subPerMajor || 10);
    const totalTicks = majorCount * subPerMajor;
    const numFontSize = majorCount >= 8 ? 8.8 : 10.5;
    const maxW = cfg.compact ? 172 : 195;

    let s = `<svg viewBox="0 0 200 ${vbH}" style="width:min(100%, ${maxW}px);max-height:${maxW + 12}px;" role="img" aria-label="磅秤圖">`;
    // 托盤與物件（支援純圖示足球與堆疊砝碼）
    if (hasTrayGraphics) {
      s += renderPanGroupsSvg(cfg.trayItems, 100, trayY, "");
    } else if (cfg.itemLabel) {
      s += `<text x="100" y="${trayY - 8}" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">${esc(cfg.itemLabel)}</text>`;
    }
    s += `<rect x="40" y="${trayY}" width="120" height="8" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2"/>`;
    s += `<rect x="92" y="${trayY + 8}" width="16" height="14" fill="#64748b"/>`;
    // 磅秤機身
    s += `<polygon points="56,${trayY + 22} 144,${trayY + 22} 162,${vbH - 10} 38,${vbH - 10}" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#1e293b" stroke-width="2.8"/>`;
    for (let i = 0; i < totalTicks; i++) {
      const a = (i / totalTicks * 360 - 90) * Math.PI / 180;
      const isMajor = i % subPerMajor === 0;
      const isHalf = subPerMajor >= 4 && subPerMajor % 2 === 0 && i % (subPerMajor / 2) === 0 && !isMajor;
      const r1 = r - 2, r2 = r - (isMajor ? 10 : (isHalf ? 7.5 : 4.5));
      s += `<line x1="${cx + Math.cos(a) * r1}" y1="${cy + Math.sin(a) * r1}" x2="${cx + Math.cos(a) * r2}" y2="${cy + Math.sin(a) * r2}" stroke="#0f172a" stroke-width="${isMajor ? 2 : 0.9}"/>`;
      if (isMajor) {
        const val = i === 0 ? 0 : Math.round((i / totalTicks) * maxV);
        const nr = r - 19;
        s += `<text x="${cx + Math.cos(a) * nr}" y="${cy + Math.sin(a) * nr + 3.5}" text-anchor="middle" font-size="${numFontSize}" font-weight="900" fill="#0f172a">${val}</text>`;
      }
    }
    s += `<text x="${cx}" y="${cy - 18}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0369a1">${maxV} ${esc(cfg.unit || "g")}</text>`;
    const pAng = (ptrV / maxV * 360 - 90) * Math.PI / 180;
    s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(pAng) * (r - 12)}" y2="${cy + Math.sin(pAng) * (r - 12)}" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#dc2626"/>`;
    s += `</svg>`;
    return s;
  }

  function renderDialScale(v) {
    return `<div class="math-stage">${buildDialScaleSvg(v)}</div>`;
  }

  function renderMultiDialScales(v) {
    const items = (v.scales || []).map(sc => {
      if (sc.digitalText) {
        return `<div style="text-align:center;padding:12px 18px;background:#fff;border:2px solid #94a3b8;border-radius:14px;">
          <div style="font-weight:900;margin-bottom:8px;">${esc(sc.itemLabel)}</div>
          <div style="padding:10px 20px;background:#1e293b;color:#34d399;font-family:monospace;font-size:1.45rem;font-weight:900;border-radius:10px;">${esc(sc.digitalText)}</div>
        </div>`;
      }
      return `<div>${buildDialScaleSvg(sc)}</div>`;
    }).join("");
    return `<div class="math-stage" style="gap:14px;flex-wrap:wrap;">${items}</div>`;
  }

  function renderQ17FootballScales() {
    const cardStyle = "background:#fff;border:2px solid #cbd5e1;border-radius:12px;padding:8px 10px;text-align:center;min-width:178px;";
    const digitalSvgA = `<svg viewBox="0 0 180 155" style="width:165px;max-height:150px;" role="img" aria-label="電子磅圖A">
      ${drawSoccerBall(68, 43, 19)}
      ${drawSoccerBall(112, 43, 19)}
      <rect x="26" y="63" width="128" height="10" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
      <rect x="20" y="73" width="140" height="66" rx="10" fill="#cbd5e1" stroke="#334155" stroke-width="2.3"/>
      <rect x="46" y="90" width="82" height="32" rx="6" fill="#1e293b" stroke="#475569" stroke-width="1.8"/>
      <text x="87" y="112" text-anchor="middle" font-family="monospace" font-size="17" font-weight="900" fill="#34d399">840 g</text>
      <circle cx="141" cy="106" r="5" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
    </svg>`;
    const cardA = `<div style="${cardStyle}">
      <div style="font-weight:900;color:#0369a1;margin-bottom:4px;">圖 A</div>
      ${digitalSvgA}
    </div>`;
    const cardB = `<div style="${cardStyle}">
      <div style="font-weight:900;color:#0369a1;margin-bottom:2px;">圖 B</div>
      ${buildDialScaleSvg({ maxVal: 1000, unit: "g", majorCount: 10, subPerMajor: 5, pointerVal: 420, trayItems: [{ item: "football" }], compact: true })}
    </div>`;
    const cardC = `<div style="${cardStyle}">
      <div style="font-weight:900;color:#0369a1;margin-bottom:2px;">圖 C</div>
      ${buildDialScaleSvg({ maxVal: 1500, unit: "g", majorCount: 5, subPerMajor: 6, pointerVal: 450, trayItems: [{ item: "football" }, { stack: ["20g", "10g"] }], compact: true })}
    </div>`;
    const cardD = `<div style="${cardStyle}">
      <div style="font-weight:900;color:#0369a1;margin-bottom:4px;">圖 D</div>
      ${buildBalanceScaleSvg({
        tilt: 1,
        hanging: true,
        leftItems: [{ item: "football" }],
        rightItems: [{ stack: ["100g", "100g"] }, { stack: ["100g", "100g"] }]
      }, 228)}
    </div>`;
    return `<div class="math-stage" style="gap:10px;flex-wrap:wrap;">${cardA}${cardB}${cardC}${cardD}</div>`;
  }

  // 方格紙 / 釘板作圖四選一圖件 (Unit 6 Q17-Q21：嚴格 20x20 正方格距)
  function renderGridConstructChoices(v) {
    const items = (v.choices || []).map(ch => {
      let bg = "";
      if (v.isDots) {
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 8; c++) bg += `<circle cx="${14 + c * 20}" cy="${16 + r * 20}" r="2.2" fill="#64748b"/>`;
        }
      } else {
        for (let c = 0; c <= 7; c++) bg += `<line x1="${14 + c * 20}" y1="16" x2="${14 + c * 20}" y2="96" stroke="#cbd5e1" stroke-width="1"/>`;
        for (let r = 0; r <= 4; r++) bg += `<line x1="14" y1="${16 + r * 20}" x2="154" y2="${16 + r * 20}" stroke="#cbd5e1" stroke-width="1"/>`;
      }
      const blk = (ch.black || []).map(l => `<line x1="${14 + l[0] * 20}" y1="${16 + l[1] * 20}" x2="${14 + l[2] * 20}" y2="${16 + l[3] * 20}" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>`).join("");
      const red = (ch.red || []).map(l => `<line x1="${14 + l[0] * 20}" y1="${16 + l[1] * 20}" x2="${14 + l[2] * 20}" y2="${16 + l[3] * 20}" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round"/>`).join("");
      return `<div style="background:#fff;border:2px solid #cbd5e1;border-radius:12px;padding:6px 8px;text-align:center;">
        <div style="font-weight:900;font-size:0.9rem;color:#0369a1;margin-bottom:2px;">圖 ${esc(ch.key)}</div>
        <svg viewBox="0 0 168 112" style="width:152px;height:102px;">${bg}${blk}${red}</svg>
      </div>`;
    }).join("");
    return `<div class="math-stage" style="gap:10px;flex-wrap:wrap;">${items}</div>`;
  }

  window.MathVisuals = {
    render(visual) {
      if (!visual) return "";
      switch (visual.type) {
        case "abacus": return renderAbacus(visual.rods);
        case "cards":
          return `<div class="math-stage"><div class="num-cards-row">${visual.cards.map(c => `<div class="num-card">${esc(c)}</div>`).join("")}</div></div>`;
        case "table": {
          const ths = visual.headers.map(h => `<th>${esc(h)}</th>`).join("");
          const trs = visual.rows.map(r => `<tr>${r.map(cell => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("");
          return `<div class="math-stage"><table class="math-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
        }
        case "vertical_mult":
          return `<div class="math-stage"><div class="vertical-mult-box"><div>${esc(visual.top)}</div><div class="vertical-mult-line">× &nbsp;${esc(visual.bottom)}</div><div style="color:var(--accent);text-align:center;">?</div></div></div>`;
        case "banner_text":
          return `<div class="math-stage"><div style="font-size:clamp(1.1rem,2vw,1.42rem);font-weight:900;letter-spacing:1px;text-align:center;">${esc(visual.text)}</div></div>`;
        case "ruler_measure": return renderRulerMeasure(visual);
        case "stationery_ruler": return renderStationeryRuler();
        case "city_map": return renderCityMap();
        case "town_routes": return renderTownRoutes();
        case "stopwatch": return renderStopwatch(visual.seconds);
        case "analog_clock": return renderAnalogClock(visual);
        case "clock_pair": return renderClockPair(visual);
        case "digital_clock": return renderDigitalClock(visual);
        case "race_clocks": return renderRaceClocks();
        case "parallel_pair": return renderParallelPair(visual);
        case "dashed_lines": return renderDashedLinesSelect(visual);
        case "shape_gallery": return renderShapeGallery(visual);
        case "grid_construct": return renderGridConstructChoices(visual);
        case "balance_scale": return renderBalanceScale(visual);
        case "dual_balance": return renderDualBalance(visual);
        case "triple_balance": return renderTripleBalance(visual);
        case "dial_scale": return renderDialScale(visual);
        case "multi_dial_scales": return renderMultiDialScales(visual);
        case "q17_football_scales": return renderQ17FootballScales();
        default: return "";
      }
    }
  };
})();
