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
      // 5 條標號虛線：A(左上向右斜)、B(橫線)、C(右下向右斜，與A平行!)、D(左斜向上)、E(垂直線)
      return `<div class="math-stage"><svg viewBox="0 0 300 185" style="width:min(100%, 300px);max-height:180px;">
        <line x1="78" y1="20" x2="118" y2="115" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/><text x="64" y="28" font-size="15" font-weight="900" fill="#dc2626">a</text>
        <line x1="144" y1="68" x2="184" y2="163" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/><text x="190" y="166" font-size="15" font-weight="900" fill="#dc2626">b</text>
        <line x1="58" y1="54" x2="238" y2="54" stroke="#0f172a" stroke-width="2.5" stroke-dasharray="6 4"/><text x="244" y="59" font-size="15" font-weight="900" fill="#0f172a">c</text>
        <line x1="210" y1="24" x2="210" y2="132" stroke="#0f172a" stroke-width="2.5" stroke-dasharray="6 4"/><text x="218" y="132" font-size="15" font-weight="900" fill="#0f172a">d</text>
        <line x1="88" y1="168" x2="190" y2="74" stroke="#0f172a" stroke-width="2.5" stroke-dasharray="6 4"/><text x="72" y="170" font-size="15" font-weight="900" fill="#0f172a">e</text>
      </svg></div>`;
    }
    // q6: 3 條平行斜線 (a, b, c) + 3 條非平行干擾線 (d, e, f)
    return `<div class="math-stage"><svg viewBox="0 0 320 190" style="width:min(100%, 320px);max-height:185px;">
      <line x1="196" y1="22" x2="270" y2="118" stroke="#0f172a" stroke-width="2.6" stroke-dasharray="6 4"/><text x="200" y="18" font-size="14" font-weight="900" fill="#0369a1">a</text>
      <line x1="132" y1="40" x2="226" y2="162" stroke="#0f172a" stroke-width="2.6" stroke-dasharray="6 4"/><text x="122" y="36" font-size="14" font-weight="900" fill="#0369a1">b</text>
      <line x1="112" y1="108" x2="168" y2="180" stroke="#0f172a" stroke-width="2.6" stroke-dasharray="6 4"/><text x="98" y="114" font-size="14" font-weight="900" fill="#0369a1">c</text>
      <line x1="72" y1="78" x2="214" y2="62" stroke="#64748b" stroke-width="2.2" stroke-dasharray="6 4"/><text x="58" y="82" font-size="14" font-weight="900" fill="#64748b">d</text>
      <line x1="106" y1="126" x2="224" y2="18" stroke="#64748b" stroke-width="2.2" stroke-dasharray="6 4"/><text x="230" y="24" font-size="14" font-weight="900" fill="#64748b">e</text>
      <line x1="126" y1="158" x2="278" y2="92" stroke="#64748b" stroke-width="2.2" stroke-dasharray="6 4"/><text x="284" y="96" font-size="14" font-weight="900" fill="#64748b">f</text>
    </svg></div>`;
  }

  function renderShapeGallery(v) {
    if (v.variant === "q7") {
      return `<div class="math-stage"><svg viewBox="0 0 480 120" style="width:min(100%, 480px);max-height:130px;">
        <text x="18" y="92" font-size="16" font-weight="900">A</text>
        <polygon points="50,30 116,52 98,100 32,78" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.5"/>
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
        <rect x="82" y="106" width="54" height="68" rx="12" fill="#fff" stroke="#0f172a" stroke-width="2.3"/><text x="109" y="146">E</text>
        <polygon points="200,112 234,96 266,158 232,174" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.3"/><text x="233" y="142">F</text>
        <rect x="318" y="108" width="66" height="58" fill="#f8fafc" stroke="#0f172a" stroke-width="2.3"/><text x="351" y="143">G</text>
      </svg></div>`;
    }
    if (v.variant === "q10") {
      return `<div class="math-stage"><svg viewBox="0 0 490 120" style="width:min(100%, 490px);max-height:125px;" font-size="15" font-weight="900">
        <text x="14" y="24">A</text><polygon points="26,96 54,44 102,26 102,72" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.3"/>
        <text x="134" y="24">B</text><path d="M148 34 L208 34 Q206 72 232 90 L178 90 Z" fill="#fef3c7" stroke="#0f172a" stroke-width="2.3"/>
        <text x="256" y="24">C</text><rect x="268" y="38" width="84" height="52" fill="#dcfce7" stroke="#0f172a" stroke-width="2.3"/>
        <text x="378" y="24">D</text><polygon points="402,22 474,46 456,96 384,72" fill="#fce7f3" stroke="#0f172a" stroke-width="2.3"/>
      </svg></div>`;
    }
    if (v.variant === "q11") {
      return `<div class="math-stage"><svg viewBox="0 0 490 125" style="width:min(100%, 490px);max-height:125px;" font-size="15" font-weight="900">
        <text x="14" y="24">A</text><polygon points="48,36 122,52 100,98 26,82" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.3"/>
        <text x="146" y="24">B</text><polygon points="164,30 212,32 238,94 164,104" fill="#fef3c7" stroke="#0f172a" stroke-width="2.3"/>
        <text x="264" y="24">C</text><polyline points="282,38 294,96 344,96 356,34 294,34" fill="none" stroke="#0f172a" stroke-width="2.3"/>
        <text x="380" y="24">D</text><polygon points="434,38 476,62 434,96 382,78" fill="#dcfce7" stroke="#0f172a" stroke-width="2.3"/>
      </svg></div>`;
    }
    if (v.variant === "q12_chevron") {
      return `<div class="math-stage"><svg viewBox="0 0 220 130" style="width:min(100%, 220px);max-height:130px;">
        <polygon points="40,18 118,18 182,65 118,112 40,112 104,65" fill="#e0f2fe" stroke="#0f172a" stroke-width="3"/>
      </svg></div>`;
    }
    if (v.variant === "q15_pentagon") {
      return `<div class="math-stage"><svg viewBox="0 0 280 135" style="width:min(100%, 280px);max-height:135px;">
        <g stroke="#cbd5e1" stroke-width="1">${Array.from({length:10},(_,i)=>`<line x1="${20+i*26}" y1="15" x2="${20+i*26}" y2="120"/>`).join("")}${Array.from({length:5},(_,i)=>`<line x1="20" y1="${15+i*26}" x2="254" y2="${15+i*26}"/>`).join("")}</g>
        <!-- Outer pentagon split into 2 parallelograms + 3 trapeziums -->
        <polygon points="72,67 98,41 228,41 202,93 72,93" fill="rgba(56,189,248,0.14)" stroke="#0f172a" stroke-width="2.6"/>
        <line x1="98" y1="41" x2="98" y2="93" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="72" y1="67" x2="98" y2="67" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="124" y1="41" x2="124" y2="93" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="98" y1="67" x2="124" y2="41" stroke="#0f172a" stroke-width="2.2"/>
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
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 9; c++) {
          dots += `<circle cx="${26 + c * 30}" cy="${24 + r * 26}" r="3.2" fill="#64748b"/>`;
        }
      }
      return `<div class="math-stage"><svg viewBox="0 0 296 150" style="width:min(100%, 310px);max-height:160px;" font-size="13" font-weight="900">
        <rect x="6" y="6" width="284" height="138" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        ${dots}
        <rect x="86" y="50" width="120" height="78" fill="rgba(56,189,248,0.14)" stroke="#0f172a" stroke-width="2.6"/>
        <text x="82" y="42">A</text><text x="112" y="42" fill="#dc2626">M</text><text x="172" y="42" fill="#0369a1">O</text><text x="202" y="42">B</text><text x="232" y="42" fill="#64748b">P</text>
        <text x="82" y="142">D</text><text x="142" y="142" fill="#0369a1">N</text><text x="206" y="142">C</text>
      </svg></div>`;
    }
    return "";
  }

  // 11. 天平與磅秤 SVG (Unit 7)
  function buildBalanceScaleSvg(v, maxW) {
    // tilt: -1 (left heavier / lower), 0 (balanced), 1 (right heavier / lower)
    const tilt = Number(v.tilt || 0);
    const ly = tilt < 0 ? 118 : (tilt > 0 ? 84 : 100);
    const ry = tilt > 0 ? 118 : (tilt < 0 ? 84 : 100);
    const wStyle = maxW ? `width:min(100%, ${maxW}px);max-height:${Math.round(maxW * 0.52)}px;` : `width:min(100%, 350px);max-height:175px;`;
    return `<svg viewBox="0 0 360 175" style="${wStyle}" role="img" aria-label="天平圖">
      <rect x="135" y="150" width="90" height="14" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2.2"/>
      <rect x="174" y="68" width="12" height="82" fill="#94a3b8" stroke="#334155" stroke-width="2.2"/>
      <line x1="76" y1="${ly - 22}" x2="284" y2="${ry - 22}" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="180" cy="78" r="8" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/>
      <!-- Left Pan -->
      <line x1="76" y1="${ly - 22}" x2="48" y2="${ly + 16}" stroke="#64748b" stroke-width="2"/>
      <line x1="76" y1="${ly - 22}" x2="104" y2="${ly + 16}" stroke="#64748b" stroke-width="2"/>
      <path d="M32 ${ly + 16} Q76 ${ly + 32} 120 ${ly + 16} Z" fill="#fef3c7" stroke="#92400e" stroke-width="2.2"/>
      <text x="76" y="${ly + 8}" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">${esc(v.leftText)}</text>
      <!-- Right Pan -->
      <line x1="284" y1="${ry - 22}" x2="256" y2="${ry + 16}" stroke="#64748b" stroke-width="2"/>
      <line x1="284" y1="${ry - 22}" x2="312" y2="${ry + 16}" stroke="#64748b" stroke-width="2"/>
      <path d="M240 ${ry + 16} Q284 ${ry + 32} 328 ${ry + 16} Z" fill="#fef3c7" stroke="#92400e" stroke-width="2.2"/>
      <text x="284" y="${ry + 8}" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">${esc(v.rightText)}</text>
    </svg>`;
  }

  function renderBalanceScale(v) {
    return `<div class="math-stage">${buildBalanceScaleSvg(v)}</div>`;
  }

  function renderDualBalance(v) {
    return `<div class="math-stage" style="gap:10px;flex-wrap:wrap;">
      <div style="text-align:center;">${buildBalanceScaleSvg(v.first, 250)}</div>
      <div style="text-align:center;">${buildBalanceScaleSvg(v.second, 250)}</div>
    </div>`;
  }

  function renderTripleBalance(v) {
    const cards = (v.scales || []).map((sc, idx) => `
      <div style="background:#fff;border:2px solid #cbd5e1;border-radius:12px;padding:6px 8px;text-align:center;">
        <div style="font-weight:900;font-size:0.84rem;color:#0369a1;margin-bottom:2px;">${esc(sc.caption || ("天平 (" + (idx + 1) + ")"))}</div>
        ${buildBalanceScaleSvg(sc, 210)}
      </div>`).join("");
    return `<div class="math-stage" style="gap:10px;flex-wrap:wrap;">${cards}</div>`;
  }

  function buildDialScaleSvg(cfg) {
    // maxVal (e.g. 400, 800, 1000, 1500, 4, 3, 8, 6), unit ('g' or 'kg'), pointerVal
    const cx = 100, cy = 128, r = 56;
    const maxV = Number(cfg.maxVal || 1000);
    const ptrV = Number(cfg.pointerVal || 0);
    const majorCount = Number(cfg.majorCount || 4);
    const subPerMajor = Number(cfg.subPerMajor || 10);
    const totalTicks = majorCount * subPerMajor;
    const numFontSize = majorCount >= 8 ? 8.8 : 10.5;
    const maxW = cfg.compact ? 165 : 195;

    let s = `<svg viewBox="0 0 200 205" style="width:min(100%, ${maxW}px);max-height:${maxW}px;" role="img" aria-label="磅秤圖">`;
    // 托盤與物件
    s += `<rect x="40" y="42" width="120" height="9" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2"/>`;
    s += `<rect x="92" y="51" width="16" height="14" fill="#64748b"/>`;
    s += `<text x="100" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">${esc(cfg.itemLabel || "")}</text>`;
    // 磅秤機身
    s += `<polygon points="56,65 144,65 162,194 38,194" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>`;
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
    const cardStyle = "background:#fff;border:2px solid #cbd5e1;border-radius:12px;padding:8px 10px;text-align:center;min-width:170px;";
    const cardA = `<div style="${cardStyle}">
      <div style="font-weight:900;color:#0369a1;margin-bottom:6px;">圖 A</div>
      <div style="font-weight:900;font-size:0.95rem;margin-bottom:8px;">⚽ ⚽（2 個足球）</div>
      <div style="padding:12px 16px;background:#1e293b;color:#34d399;font-family:monospace;font-size:1.35rem;font-weight:900;border-radius:10px;">840 g</div>
      <div style="font-size:0.78rem;color:#64748b;margin-top:6px;">電子磅讀數</div>
    </div>`;
    const cardB = `<div style="${cardStyle}">
      <div style="font-weight:900;color:#0369a1;margin-bottom:2px;">圖 B</div>
      ${buildDialScaleSvg({ maxVal: 1000, unit: "g", majorCount: 10, subPerMajor: 5, pointerVal: 420, itemLabel: "⚽（1 個足球）", compact: true })}
    </div>`;
    const cardC = `<div style="${cardStyle}">
      <div style="font-weight:900;color:#0369a1;margin-bottom:2px;">圖 C</div>
      ${buildDialScaleSvg({ maxVal: 1500, unit: "g", majorCount: 5, subPerMajor: 6, pointerVal: 450, itemLabel: "⚽ + 10g + 20g", compact: true })}
    </div>`;
    const cardD = `<div style="${cardStyle}">
      <div style="font-weight:900;color:#0369a1;margin-bottom:6px;">圖 D</div>
      ${buildBalanceScaleSvg({ tilt: 1, leftText: "⚽ 1個足球", rightText: "100g×4" }, 215)}
      <div style="font-size:0.78rem;color:#64748b;margin-top:4px;">右盤（4個100g砝碼）較低</div>
    </div>`;
    return `<div class="math-stage" style="gap:10px;flex-wrap:wrap;">${cardA}${cardB}${cardC}${cardD}</div>`;
  }

  // 方格紙 / 釘板作圖四選一圖件 (Unit 6 Q17-Q21)
  function renderGridConstructChoices(v) {
    const items = (v.choices || []).map(ch => {
      let bg = "";
      if (v.isDots) {
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 7; c++) bg += `<circle cx="${16 + c * 22}" cy="${16 + r * 20}" r="2.2" fill="#94a3b8"/>`;
        }
      } else {
        for (let c = 0; c <= 6; c++) bg += `<line x1="${16 + c * 22}" y1="16" x2="${16 + c * 22}" y2="96" stroke="#cbd5e1" stroke-width="1"/>`;
        for (let r = 0; r <= 4; r++) bg += `<line x1="16" y1="${16 + r * 20}" x2="148" y2="${16 + r * 20}" stroke="#cbd5e1" stroke-width="1"/>`;
      }
      const blk = (ch.black || []).map(l => `<line x1="${16 + l[0] * 22}" y1="${16 + l[1] * 20}" x2="${16 + l[2] * 22}" y2="${16 + l[3] * 20}" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>`).join("");
      const red = (ch.red || []).map(l => `<line x1="${16 + l[0] * 22}" y1="${16 + l[1] * 20}" x2="${16 + l[2] * 22}" y2="${16 + l[3] * 20}" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>`).join("");
      return `<div style="background:#fff;border:2px solid #cbd5e1;border-radius:12px;padding:6px 8px;text-align:center;">
        <div style="font-weight:900;font-size:0.9rem;color:#0369a1;margin-bottom:2px;">圖 ${esc(ch.key)}</div>
        <svg viewBox="0 0 164 112" style="width:146px;height:100px;">${bg}${blk}${red}</svg>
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
