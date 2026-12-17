// 荃灣公立何傳耀紀念小學 — 數學科 三年級 網上自學平台 主程式 (v4)
// 核心設計：
// 1. 平台名稱：數學科 三年級 網上自學平台
// 2. 開始時自選角色 Icon：學生首次登入即進入「選擇出戰角色」畫面（初小 4 款森林英雄／高小 4 款星際英雄），隨時可更換角色，並同步顯示於主頁、戰鬥舞台與排行榜。
// 3. 跨舞台專屬攻擊動畫：答對時角色衝刺並發射專屬武器光束／劍氣／光箭飛向魔王，觸發爆炸十字斬擊、舞台震動與雙層格鬥扣血條動畫；答錯時觸發魔王護盾格擋動畫。
// 4. 視窗大小自適應 + 老師 Admin 教學管理後台 + 逐題回答情況紀錄。

(function() {
  const SESSION_KEY = "math_p3_active_session_v5";
  const HP_PER_MARK = (window.MATH_GAME_DATA && window.MATH_GAME_DATA.hpPerMark) || 100;

  const state = {
    theme: "junior",
    view: "login", // "login" | "avatar_select" | "home" | "quiz" | "result" | "leaderboard" | "records" | "admin"
    student: null,
    selectedAvatarId: null,
    pendingAvatarPick: null,
    adminAuth: null,
    admin: {
      loading: false,
      tab: "roster",
      classFilter: "ALL",
      studentFilter: "ALL", // "ALL" 或個別學生的 studentId
      statusFilter: "ALL",
      unitFocus: "unit1",
      searchQuery: "",
      selectedStudentId: null,
      roster: [],
      records: [],
      questionLogs: [],
      error: ""
    },
    progress: {},
    leaderboard: { scope: "overall", classFilter: "ALL", loading: false, data: null },
    recordsView: { loading: false, list: [] },
    quiz: null
  };

  const root = document.getElementById("app-root");
  const zoneIndicator = document.getElementById("locked-zone-indicator");
  const btnChangeAvatarNav = document.getElementById("btn-change-avatar-nav");
  const btnRecordsNav = document.getElementById("btn-records-nav");
  const btnLbNav = document.getElementById("btn-leaderboard-nav");
  const btnSound = document.getElementById("btn-toggle-sound");
  const btnLogout = document.getElementById("btn-logout");
  const brandMascotImg = document.getElementById("brand-mascot-img");
  const brandHome = document.getElementById("nav-home-brand");

  function isTeacherAdmin() {
    return Boolean(state.student && state.student.isAdmin);
  }

  function resolveLockedTheme(student) {
    // 若上載題庫為初小（gradeLevelMode === "junior"），任何使用者（含老師管理員）皆嚴格鎖定初小介面，禁止使用高小介面
    if (window.MATH_GAME_DATA && window.MATH_GAME_DATA.gradeLevelMode === "junior") {
      return "junior";
    }
    if (!student) return "junior";
    const cls = String(student.className || "").trim();
    const m = cls.match(/^([1-6])/);
    if (m) return Number(m[1]) >= 4 ? "senior" : "junior";
    return student.gradeGroup === "高小" ? "senior" : "junior";
  }

  function getThemeHeroCatalog(theme = state.theme) {
    const heroesObj = (window.MATH_GAME_DATA && window.MATH_GAME_DATA.heroes) || {};
    return (theme === "senior" ? heroesObj.senior : heroesObj.junior) || [];
  }

  function getAllHeroesMap() {
    const map = {};
    const heroesObj = (window.MATH_GAME_DATA && window.MATH_GAME_DATA.heroes) || {};
    (heroesObj.junior || []).forEach(h => { map[h.id] = h; });
    (heroesObj.senior || []).forEach(h => { map[h.id] = h; });
    return map;
  }

  function getCurrentHero() {
    const list = getThemeHeroCatalog(state.theme);
    const chosenId = state.selectedAvatarId || (state.progress && state.progress._avatarId);
    const found = list.find(h => h.id === chosenId);
    return found || list[0] || {
      id: "default",
      name: "自學小勇者",
      skillName: "星光魔法斬",
      fxType: "star",
      fxColor: "#f59e0b",
      fxGlow: "#fde047",
      weaponEmoji: "🌟",
      img: state.theme === "senior" ? "./assets/images/mascot_senior.png" : "./assets/images/mascot_junior.png"
    };
  }

  function getHeroSrc() {
    return getCurrentHero().img;
  }

  function resolveAvatarThumbById(avatarId, fallbackTheme = state.theme) {
    const map = getAllHeroesMap();
    if (avatarId && map[avatarId]) return map[avatarId].img;
    return fallbackTheme === "senior" ? "./assets/images/mascot_senior.png" : "./assets/images/mascot_junior.png";
  }

  function applyLockedTheme(theme) {
    const forcedJunior = window.MATH_GAME_DATA && window.MATH_GAME_DATA.gradeLevelMode === "junior";
    state.theme = forcedJunior ? "junior" : (theme === "senior" ? "senior" : "junior");
    document.documentElement.setAttribute("data-theme", state.theme);
    brandMascotImg.src = getHeroSrc();
    if (zoneIndicator) {
      if (isTeacherAdmin()) {
        zoneIndicator.textContent = state.view === "admin"
          ? "👩‍🏫 老師教學管理後台 (Admin)"
          : "👩‍🏫 老師巡關預覽中（點此返回管理後台）";
        zoneIndicator.style.cursor = "pointer";
      } else {
        zoneIndicator.textContent = "🌿 初小森林戰區 (三年級)";
        zoneIndicator.style.cursor = "default";
      }
    }
  }

  if (zoneIndicator) {
    zoneIndicator.addEventListener("click", () => {
      if (isTeacherAdmin() && state.view !== "admin") {
        applyLockedTheme("junior");
        openAdminDashboard();
      }
    });
  }

  function getBossInfo(unit) {
    const b = state.theme === "senior" ? unit.bossSenior : unit.bossJunior;
    return b || { name: "守關魔王", title: "單元首領", img: getHeroSrc() };
  }

  function getHintTitle() {
    return `${getCurrentHero().weaponEmoji || "💡"} ${getCurrentHero().name}破防小錦囊`;
  }

  function updateNavVisibility() {
    const loggedIn = Boolean(state.student);
    const adminMode = isTeacherAdmin();
    brandMascotImg.src = getHeroSrc();
    if (zoneIndicator) zoneIndicator.style.display = loggedIn ? "inline-flex" : "none";
    if (btnChangeAvatarNav) btnChangeAvatarNav.style.display = (loggedIn && !adminMode) ? "inline-flex" : "none";
    if (btnRecordsNav) btnRecordsNav.style.display = (loggedIn && !adminMode) ? "inline-flex" : "none";
    if (btnLbNav) btnLbNav.style.display = (loggedIn && !adminMode) ? "inline-flex" : "none";
    if (btnLogout) btnLogout.style.display = loggedIn ? "inline-flex" : "none";
  }

  function persistSession() {
    if (!state.student) return;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({
      student: state.student,
      progress: state.progress,
      selectedAvatarId: state.selectedAvatarId,
      adminAuth: state.adminAuth
    }));
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function round1(n) { return Math.round(n * 10) / 10; }

  function formatScore(n) {
    if (n === null || n === undefined || n === "") return "—";
    const r = round1(Number(n));
    return Number.isInteger(r) ? String(r) : r.toFixed(1);
  }

  function renderStarsHtml(stars) {
    const s = Number(stars || 0);
    let out = "";
    for (let i = 1; i <= 3; i++) out += `<span class="${i <= s ? "star-on" : "star-off"}">★</span>`;
    return out;
  }

  function formatUserAnswerForLog(q, userVal) {
    if (userVal == null) return "";
    if (q.type === "word_problem") {
      if (q.hasRemainder) {
        return `橫式:${(userVal.eq || "").trim()} | 答案:${(userVal.ans || "").trim()}${q.unitSuffix || ""} 餘 ${(userVal.rem || "").trim()}${q.remSuffix || ""}`;
      }
      return `橫式:${(userVal.eq || "").trim()} | 答案:${(userVal.ans || "").trim()}${q.unitSuffix || ""}`;
    }
    if (Array.isArray(userVal)) return userVal.map(v => String(v || "").trim()).join(" , ");
    return String(userVal).trim();
  }

  function downloadCsvFile(filename, rowsArray) {
    const csvContent = "\uFEFF" + rowsArray.map(row =>
      row.map(cell => `"${String(cell == null ? "" : cell).replace(/"/g, '""')}"`).join(",")
    ).join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
  }

  // =========================================================================
  // 數學判分核心（1 分 1 題）
  // =========================================================================
  function normalizeText(val) {
    let s = String(val == null ? "" : val).trim();
    s = s.replace(/[０-９]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xfee0));
    s = s.replace(/＞/g, ">").replace(/＜/g, "<").replace(/＝/g, "=");
    s = s.replace(/,/g, "").replace(/\s+/g, "");
    return s;
  }

  function normalizeEquation(eq, expectedAnsList) {
    let s = normalizeText(eq);
    s = s.replace(/[*xX✕✖]/g, "×").replace(/[/]/g, "÷").replace(/−/g, "-");
    if (s.includes("=")) {
      const parts = s.split("=");
      if (parts.length === 2 && expectedAnsList.some(a => normalizeText(a) === parts[1])) s = parts[0];
    }
    return s;
  }

  function evaluateQuestion(q, userVal) {
    if (q.type === "mc" || q.type === "pill_choice" || q.type === "compare_choice") {
      const picked = normalizeText(userVal);
      if (!picked) return { empty: true };
      const ok = picked.toUpperCase() === normalizeText(q.answer).toUpperCase();
      return { empty: false, allCorrect: ok, slotCorrect: [ok] };
    }
    if (q.type === "multi_select") {
      const pickedArr = Array.isArray(userVal) ? userVal.map(v => normalizeText(v).toUpperCase()).filter(Boolean) : [];
      if (pickedArr.length === 0) return { empty: true };
      const expected = (q.answers || []).map(v => normalizeText(v).toUpperCase()).sort();
      const actual = Array.from(new Set(pickedArr)).sort();
      const ok = actual.length === expected.length && actual.every((v, i) => v === expected[i]);
      return { empty: false, allCorrect: ok, slotCorrect: [ok] };
    }
    if (q.type === "fill" || q.type === "multi_fill" || q.type === "sequence_fill" || q.type === "combo_fill" || q.type === "long_division_puzzle") {
      const arr = Array.isArray(userVal) ? userVal : [userVal];
      if (arr.length < q.answers.length || arr.some(v => normalizeText(v) === "")) return { empty: true };
      const slotCorrect = q.answers.map((acceptedList, idx) => {
        const u = normalizeText(arr[idx]).toUpperCase();
        return acceptedList.some(acc => normalizeText(acc).toUpperCase() === u);
      });
      return { empty: false, allCorrect: slotCorrect.every(Boolean), slotCorrect };
    }
    if (q.type === "vertical_puzzle") {
      const arr = Array.isArray(userVal) ? userVal : [];
      const expectedLen = q.acceptedAnswerSets[0].length;
      if (arr.length < expectedLen || arr.some(v => normalizeText(v) === "")) return { empty: true };
      const normArr = arr.map(normalizeText);
      const matchedSet = q.acceptedAnswerSets.find(set => set.every((digit, i) => normalizeText(digit) === normArr[i]));
      const slotCorrect = normArr.map((d, i) => q.acceptedAnswerSets.some(set => normalizeText(set[i]) === d));
      return { empty: false, allCorrect: Boolean(matchedSet), slotCorrect };
    }
    if (q.type === "word_problem") {
      const eqRaw = userVal && userVal.eq;
      const ansRaw = userVal && userVal.ans;
      const remRaw = userVal && userVal.rem;
      if (!normalizeText(eqRaw) || !normalizeText(ansRaw) || (q.hasRemainder && !normalizeText(remRaw))) {
        return { empty: true };
      }
      const normEq = normalizeEquation(eqRaw, q.acceptedAnswers);
      const normAns = normalizeText(ansRaw);
      const eqOk = q.acceptedEquations.some(e => normalizeEquation(e, q.acceptedAnswers) === normEq);
      const ansOk = q.acceptedAnswers.some(a => normalizeText(a) === normAns);
      if (q.hasRemainder) {
        const normRem = normalizeText(remRaw);
        const remOk = (q.acceptedRemainders || []).some(r => normalizeText(r) === normRem);
        return { empty: false, allCorrect: eqOk && ansOk && remOk, slotCorrect: [eqOk, ansOk, remOk] };
      }
      return { empty: false, allCorrect: eqOk && ansOk, slotCorrect: [eqOk, ansOk] };
    }
    return { empty: true };
  }

  function getStandardAnswerDisplay(q) {
    if (q.type === "mc") {
      const opt = q.options.find(o => o.key === q.answer);
      return `${q.answer}. ${opt ? opt.text : ""}`;
    }
    if (q.type === "pill_choice" || q.type === "compare_choice") return q.answer;
    if (q.type === "multi_select") return (q.answers || []).join("、");
    if (q.type === "fill" || q.type === "multi_fill" || q.type === "sequence_fill" || q.type === "combo_fill" || q.type === "long_division_puzzle") {
      return q.answers.map(slot => slot[0]).join(" ， ");
    }
    if (q.type === "vertical_puzzle") return q.acceptedAnswerSets.map(s => s.join("、")).join(" 或 ");
    if (q.type === "word_problem") {
      if (q.hasRemainder) {
        return `橫式：${q.acceptedEquations[0]} = ${q.acceptedAnswers[0]}…${q.acceptedRemainders[0]}（${q.acceptedAnswers[0]}${q.unitSuffix}，餘 ${q.acceptedRemainders[0]}${q.remSuffix}）`;
      }
      return `橫式：${q.acceptedEquations[0]} = ${q.acceptedAnswers[0]}（答案：${q.acceptedAnswers[0]}${q.unitSuffix}）`;
    }
    return "";
  }

  function renderVisualHtml(visual) {
    if (window.MathVisuals && typeof window.MathVisuals.render === "function") {
      return window.MathVisuals.render(visual);
    }
    return "";
  }

  // =========================================================================
  // 畫面一：登入頁（平台名稱：數學科 三年級 網上自學平台）
  // =========================================================================
  function renderLoginView(errMsg = "") {
    applyLockedTheme("junior");
    updateNavVisibility();

    root.innerHTML = `
      <div class="login-wrap">
        <img class="login-mascot" src="./assets/images/mascot_junior.png" alt="平台吉祥物" />
        <div class="student-pill">${escapeHtml(window.MATH_GAME_DATA.schoolName)}</div>
        <h1 style="margin:6px 0 18px;font-size:clamp(1.35rem,2.2vw,1.62rem);">${escapeHtml(window.MATH_GAME_DATA.courseTitle)}</h1>

        ${errMsg ? `<div class="feedback-card reveal" style="margin-bottom:14px;padding:12px 16px;"><div>⚠️ ${escapeHtml(errMsg)}</div></div>` : ""}

        <form id="login-form">
          <div class="form-group">
            <label for="login-id">登入ID</label>
            <input id="login-id" class="input-field" type="text" placeholder="請輸入登入ID" autocomplete="username" required />
          </div>
          <div class="form-group">
            <label for="login-pw">登入密碼</label>
            <input id="login-pw" class="input-field" type="password" placeholder="請輸入密碼" autocomplete="current-password" required />
          </div>
          <button type="submit" class="btn btn-primary btn-lg" style="width:100%;margin-top:4px;" id="btn-login-submit">
            🚀 登入自學平台
          </button>
        </form>
      </div>
    `;

    document.getElementById("login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      await performLogin(
        document.getElementById("login-id").value,
        document.getElementById("login-pw").value
      );
    });
  }

  async function performLogin(sid, pw) {
    const btn = document.getElementById("btn-login-submit");
    if (btn) { btn.disabled = true; btn.textContent = "驗證登入中..."; }
    try {
      const res = await window.MathGameAPI.login(sid, pw);
      if (!res.ok) {
        renderLoginView(res.error || "登入失敗");
        return;
      }
      state.student = res.student;
      state.progress = res.progress || {};

      if (res.isAdmin || (state.student && state.student.isAdmin)) {
        state.student.isAdmin = true;
        state.adminAuth = { adminId: sid, adminPassword: pw };
        persistSession();
        await openAdminDashboard();
        return;
      }

      state.adminAuth = null;
      applyLockedTheme(resolveLockedTheme(state.student));
      const savedAvatar = state.progress._avatarId || null;
      state.selectedAvatarId = savedAvatar;
      persistSession();

      // 若學生尚未自選角色 Icon，在開始時先進入「自選角色畫面」！
      if (!savedAvatar) {
        openAvatarSelectionView(true);
      } else {
        state.view = "home";
        renderHomeView();
      }
    } catch (err) {
      renderLoginView("連線錯誤：" + err.message);
    }
  }

  // =========================================================================
  // 畫面一之二：🎭 開始時學生自選角色 Icon 畫面
  // =========================================================================
  function openAvatarSelectionView(isInitialPick = false) {
    state.view = "avatar_select";
    const list = getThemeHeroCatalog(state.theme);
    const currentId = state.selectedAvatarId || (list[0] && list[0].id);
    state.pendingAvatarPick = currentId;
    renderAvatarSelectionView(isInitialPick);
  }

  function renderAvatarSelectionView(isInitialPick = false) {
    updateNavVisibility();
    const list = getThemeHeroCatalog(state.theme);
    const pickedId = state.pendingAvatarPick || (list[0] && list[0].id);
    const pickedHero = list.find(h => h.id === pickedId) || list[0];

    const cardsHtml = list.map(h => {
      const sel = h.id === pickedId ? "selected" : "";
      return `
        <div class="hero-choice-card ${sel}" data-pick-hero="${escapeHtml(h.id)}" role="button" tabindex="0">
          <img class="hero-choice-img" src="${escapeHtml(h.img)}" alt="${escapeHtml(h.name)}" />
          <div style="font-size:1.08rem;font-weight:900;">${escapeHtml(h.name)}</div>
          <div class="hero-skill-pill" style="color:${escapeHtml(h.fxColor)};">
            ${escapeHtml(h.weaponEmoji)} 招式：${escapeHtml(h.skillName)}
          </div>
          <div style="font-size:0.82rem;color:var(--text-muted);font-weight:700;">${escapeHtml(h.desc)}</div>
        </div>
      `;
    }).join("");

    root.innerHTML = `
      <section class="hero-select-wrap" id="avatar-select-screen">
        <div class="student-pill">歡迎你，${escapeHtml(state.student.name)}！</div>
        <h1 style="margin:6px 0 4px;font-size:clamp(1.35rem,2.4vw,1.72rem);">🎭 選擇你的專屬出戰角色！</h1>
        <p style="margin:0;color:var(--text-muted);font-size:0.92rem;">
          每位角色都擁有專屬的攻擊招式與特效動畫，答對題目時會施展招式扣減魔王血量！
        </p>

        <div class="hero-select-grid">
          ${cardsHtml}
        </div>

        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-lg" id="btn-confirm-avatar">
            ✨ 確認選擇「${escapeHtml(pickedHero ? pickedHero.name : "")}」開始自學！
          </button>
          ${!isInitialPick ? `<button type="button" class="btn btn-ghost btn-lg" id="btn-cancel-avatar">返回主頁</button>` : ""}
        </div>
      </section>
    `;

    root.querySelectorAll("[data-pick-hero]").forEach(card => {
      card.addEventListener("click", () => {
        state.pendingAvatarPick = card.getAttribute("data-pick-hero");
        renderAvatarSelectionView(isInitialPick);
      });
    });

    document.getElementById("btn-confirm-avatar").addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = "儲存角色中...";
      state.selectedAvatarId = state.pendingAvatarPick;
      state.progress._avatarId = state.selectedAvatarId;
      brandMascotImg.src = getHeroSrc();

      if (!isTeacherAdmin()) {
        try {
          const res = await window.MathGameAPI.saveAvatar(state.student.studentId, state.selectedAvatarId, state.student);
          if (res && res.ok && res.progress) state.progress = res.progress;
        } catch (err) {}
      }
      persistSession();
      state.view = "home";
      renderHomeView();
    });

    const cancelBtn = document.getElementById("btn-cancel-avatar");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        state.view = "home";
        renderHomeView();
      });
    }
  }

  // =========================================================================
  // 畫面 Admin：👩‍🏫 老師教學管理後台
  // =========================================================================
  async function openAdminDashboard() {
    state.view = "admin";
    applyLockedTheme("junior");
    updateNavVisibility();
    state.admin.loading = true;
    state.admin.error = "";
    renderAdminDashboard();

    try {
      const auth = state.adminAuth || {};
      const res = await window.MathGameAPI.adminGetDashboard(auth.adminId, auth.adminPassword);
      if (!res || !res.ok) {
        state.admin.error = (res && res.error) || "無法讀取管理員資料";
      } else {
        state.admin.roster = res.roster || [];
        state.admin.records = res.records || [];
        state.admin.questionLogs = res.questionLogs || [];
      }
    } catch (err) {
      state.admin.error = err.message;
    }
    state.admin.loading = false;
    renderAdminDashboard();
  }

  function getAdminFilteredTargetRoster() {
    const adm = state.admin;
    return adm.roster.filter(s => {
      if (adm.classFilter !== "ALL" && s.className !== adm.classFilter) return false;
      if (adm.studentFilter !== "ALL" && s.studentId !== adm.studentFilter) return false;
      return true;
    });
  }

  function getAdminExportSuffix() {
    const adm = state.admin;
    if (adm.studentFilter !== "ALL") {
      const stu = adm.roster.find(s => s.studentId === adm.studentFilter);
      if (stu) return `${stu.className}_${stu.name}`;
    }
    return adm.classFilter === "ALL" ? "全級" : adm.classFilter;
  }

  function exportAdminSummaryCsv() {
    const availUnits = window.MATH_GAME_DATA.units.filter(u => u.status === "available");
    const headers = ["班別", "學號", "學生姓名", "學生ID", "年級組別", "累計最高總分", "總星數"];
    availUnits.forEach(u => {
      headers.push(
        `單元${u.order}(${u.title})_狀態`,
        `單元${u.order}_完成度(%)`,
        `單元${u.order}_首次分(/${u.maxScore})`,
        `單元${u.order}_最高分(/${u.maxScore})`,
        `單元${u.order}_挑戰次數`
      );
    });

    const rows = getAdminFilteredTargetRoster().map(s => {
      const base = [s.className, s.classNo, s.name, s.studentId, s.gradeGroup, formatScore(s.totalBestScore), s.totalStars];
      availUnits.forEach(u => {
        const p = (s.progress && s.progress[u.id]) || {};
        const attempts = Number(p.attempts || 0);
        const pct = Number(p.completionPct || 0);
        const st = attempts > 0 ? "已完成" : (pct > 0 ? "進行中" : "未開始");
        base.push(st, pct, attempts > 0 ? formatScore(p.firstScore) : "", attempts > 0 ? formatScore(p.bestScore) : "", attempts);
      });
      return base;
    });

    downloadCsvFile(`數學自學平台成績總表_${getAdminExportSuffix()}.csv`, [headers].concat(rows));
  }

  function exportAdminQuestionLogsCsv() {
    const adm = state.admin;
    const headers = ["作答時間", "班別", "學生姓名", "學生ID", "單元", "題號", "第1次回答", "第2次回答(看提示後)", "標準答案", "結果狀態", "得分"];
    const rows = adm.questionLogs
      .filter(q => {
        if (adm.classFilter !== "ALL" && q.className !== adm.classFilter) return false;
        if (adm.studentFilter !== "ALL" && String(q.studentId).toLowerCase() !== String(adm.studentFilter).toLowerCase()) return false;
        return true;
      })
      .map(q => [
        q.timestamp, q.className, q.studentName, q.studentId, q.unitId,
        q.qNum, q.attempt1Answer, q.attempt2Answer, q.standardAnswer, q.outcomeLabel, q.earned
      ]);
    downloadCsvFile(`數學自學平台逐題明細_${getAdminExportSuffix()}.csv`, [headers].concat(rows));
  }

  function renderAdminDashboard() {
    updateNavVisibility();
    const adm = state.admin;
    const availUnits = window.MATH_GAME_DATA.units.filter(u => u.status === "available");
    const focusUnit = availUnits.find(u => u.id === adm.unitFocus) || availUnits[0];

    if (adm.loading) {
      root.innerHTML = `<div class="admin-wrap" style="text-align:center;padding:54px;font-weight:900;">⏳ 正在彙整全級學生學習數據與常錯題分析...</div>`;
      return;
    }
    if (adm.error) {
      root.innerHTML = `<div class="admin-wrap"><div class="feedback-card reveal">⚠️ ${escapeHtml(adm.error)}</div></div>`;
      return;
    }

    // 1. 動態從真實名單建立班別清單與人數（僅 3A、3B、3C、3D，絕無 5A）
    const classCounts = {};
    adm.roster.forEach(s => {
      if (s.className) classCounts[s.className] = (classCounts[s.className] || 0) + 1;
    });
    const sortedClasses = Object.keys(classCounts).sort();

    // 2. 依當前所選班別，建立「個別同學」下拉選單（支援「全部同學」或單選任一位同學）
    const classScopedRoster = adm.roster.filter(s => adm.classFilter === "ALL" || s.className === adm.classFilter);
    if (adm.studentFilter !== "ALL" && !classScopedRoster.some(s => s.studentId === adm.studentFilter)) {
      adm.studentFilter = "ALL";
    }

    let studentOptionsHtml = `<option value="ALL">${adm.classFilter === "ALL" ? `全部同學 (${classScopedRoster.length}人)` : `全部 ${escapeHtml(adm.classFilter)} 同學 (${classScopedRoster.length}人)`}</option>`;
    if (adm.classFilter === "ALL") {
      sortedClasses.forEach(cls => {
        const stuInCls = classScopedRoster.filter(s => s.className === cls);
        studentOptionsHtml += `<optgroup label="${escapeHtml(cls)} 班">` +
          stuInCls.map(s => `<option value="${escapeHtml(s.studentId)}" ${adm.studentFilter === s.studentId ? "selected" : ""}>${escapeHtml(s.className)} (${escapeHtml(s.classNo)}) ${escapeHtml(s.name)}</option>`).join("") +
          `</optgroup>`;
      });
    } else {
      studentOptionsHtml += classScopedRoster.map(s =>
        `<option value="${escapeHtml(s.studentId)}" ${adm.studentFilter === s.studentId ? "selected" : ""}>${escapeHtml(s.className)} (${escapeHtml(s.classNo)}) ${escapeHtml(s.name)}</option>`
      ).join("");
    }

    // 3. 目標分析範圍（全級 / 指定班別 / 指定個別同學）
    const scopeRoster = getAdminFilteredTargetRoster();
    const singleStudent = adm.studentFilter !== "ALL"
      ? (adm.roster.find(s => s.studentId === adm.studentFilter) || null)
      : null;

    let completedStudents = 0, partialStudents = 0, notStartedStudents = 0;
    let firstScoreSum = 0, bestScoreSum = 0, accSum = 0;

    scopeRoster.forEach(s => {
      const p = (s.progress && focusUnit && s.progress[focusUnit.id]) || {};
      const attempts = Number(p.attempts || 0);
      const pct = Number(p.completionPct || 0);
      if (attempts > 0) {
        completedStudents++;
        firstScoreSum += Number(p.firstScore != null ? p.firstScore : p.bestScore || 0);
        bestScoreSum += Number(p.bestScore || 0);
        accSum += Number(p.bestAccuracyPct || 0);
      } else if (pct > 0) {
        partialStudents++;
      } else {
        notStartedStudents++;
      }
    });

    const totalInScope = scopeRoster.length;
    const completionRate = totalInScope > 0 ? Math.round((completedStudents / totalInScope) * 100) : 0;
    const avgFirst = completedStudents > 0 ? formatScore(firstScoreSum / completedStudents) : "—";
    const avgBest = completedStudents > 0 ? formatScore(bestScoreSum / completedStudents) : "—";
    const avgAcc = completedStudents > 0 ? Math.round(accSum / completedStudents) + "%" : "—";

    // 若選中了「個別同學」，顯示該名學生的專屬個人成績總覽卡
    let spotlightHtml = "";
    if (singleStudent) {
      const avSrc = resolveAvatarThumbById(singleStudent.progress && singleStudent.progress._avatarId, "junior");
      const unitBadges = availUnits.map(u => {
        const p = (singleStudent.progress && singleStudent.progress[u.id]) || {};
        const att = Number(p.attempts || 0);
        const pct = Number(p.completionPct || 0);
        return `
          <div class="stat-chip" style="text-align:left;min-width:210px;">
            <div style="font-size:0.8rem;font-weight:800;color:var(--text-muted);">單元 ${u.order}：${escapeHtml(u.title)}</div>
            <div style="font-size:1.05rem;font-weight:900;margin:3px 0;">
              ${att > 0
                ? `首次 ${formatScore(p.firstScore)} ➜ 最高 <span style="color:var(--accent);">${formatScore(p.bestScore)}</span> / ${u.maxScore} 分`
                : (pct > 0 ? `⏳ 進行中 (${pct}%)` : `⚠️ 未開始 (0%)`)}
            </div>
            <div style="font-size:0.76rem;color:var(--text-muted);">完成度 ${pct}% ・ 挑戰 ${att} 次 ・ ⭐ ${p.stars || 0}</div>
          </div>`;
      }).join("");

      spotlightHtml = `
        <div class="student-spotlight-card" id="admin-student-spotlight">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <img src="${escapeHtml(avSrc)}" alt="頭像" style="width:52px;height:52px;border-radius:50%;border:2.5px solid var(--accent);object-fit:cover;" />
              <div>
                <span class="student-pill">${escapeHtml(singleStudent.className)} 班（學號：${escapeHtml(singleStudent.classNo)}）</span>
                <div style="font-size:1.22rem;font-weight:900;">👤 ${escapeHtml(singleStudent.name)} <span style="font-size:0.84rem;color:var(--text-muted);font-weight:700;">(ID: ${escapeHtml(singleStudent.studentId)})</span></div>
              </div>
            </div>
            <button type="button" class="btn btn-ghost" id="btn-clear-single-student">✕ 返回全班同學列表</button>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">${unitBadges}</div>
        </div>
      `;
    }

    let tabBodyHtml = "";

    if (adm.tab === "roster") {
      const qLower = adm.searchQuery.trim().toLowerCase();
      const filteredStudents = scopeRoster.filter(s => {
        if (!singleStudent) {
          const p = (s.progress && focusUnit && s.progress[focusUnit.id]) || {};
          const attempts = Number(p.attempts || 0);
          const pct = Number(p.completionPct || 0);
          if (adm.statusFilter === "COMPLETED" && attempts === 0) return false;
          if (adm.statusFilter === "PARTIAL" && !(attempts === 0 && pct > 0)) return false;
          if (adm.statusFilter === "NOT_STARTED" && (attempts > 0 || pct > 0)) return false;
          if (qLower) {
            const hay = `${s.name} ${s.studentId} ${s.className} ${s.classNo}`.toLowerCase();
            if (!hay.includes(qLower)) return false;
          }
        }
        return true;
      });

      const studentRowsHtml = filteredStudents.length === 0
        ? `<tr><td colspan="${4 + availUnits.length}" style="text-align:center;padding:28px;color:var(--text-muted);">沒有符合篩選條件的學生</td></tr>`
        : filteredStudents.map(s => {
            const unitCells = availUnits.map(u => {
              const p = (s.progress && s.progress[u.id]) || {};
              const attempts = Number(p.attempts || 0);
              const pct = Number(p.completionPct || 0);
              if (attempts > 0) {
                return `<td>
                  <span class="status-tag s-ok1">已完成</span>
                  <div style="font-size:0.82rem;margin-top:3px;">
                    首次 <strong>${formatScore(p.firstScore)}</strong> ➜ 最高 <strong style="color:var(--accent);">${formatScore(p.bestScore)}</strong> / ${u.maxScore}
                    <span style="color:var(--text-muted);">(${attempts}次)</span>
                  </div>
                </td>`;
              }
              if (pct > 0) return `<td><span class="status-tag s-ok2">進行中 (${pct}%)</span></td>`;
              return `<td><span class="status-tag s-todo">未開始 (0%)</span></td>`;
            }).join("");

            // 當在選單選中單一同學時，直接自動展開其逐題明細！
            const isExpanded = Boolean(singleStudent) || adm.selectedStudentId === s.studentId;
            return `
              <tr>
                <td><strong>${escapeHtml(s.className || "—")}</strong> ${s.classNo ? "(" + escapeHtml(s.classNo) + ")" : ""}</td>
                <td><strong>${escapeHtml(s.name)}</strong><div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(s.studentId)}</div></td>
                ${unitCells}
                <td>⭐ ${s.totalStars}（總分 ${formatScore(s.totalBestScore)}）</td>
                <td>
                  ${singleStudent ? `<span class="status-tag s-ok1">已展開明細</span>` : `
                    <button type="button" class="btn btn-ghost" style="padding:5px 12px;font-size:0.8rem;" data-inspect-student="${escapeHtml(s.studentId)}">
                      ${isExpanded ? "🔼 收起明細" : "🔍 逐題明細"}
                    </button>
                  `}
                </td>
              </tr>
              ${isExpanded ? renderAdminStudentDetailRowHtml(s, 4 + availUnits.length) : ""}
            `;
          }).join("");

      tabBodyHtml = `
        ${!singleStudent ? `
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn ${adm.statusFilter === "ALL" ? "btn-primary" : "btn-ghost"}" data-st-filter="ALL">全部 (${scopeRoster.length})</button>
              <button type="button" class="btn ${adm.statusFilter === "COMPLETED" ? "btn-primary" : "btn-ghost"}" data-st-filter="COMPLETED">✅ ${escapeHtml(focusUnit.title)} 已完成 (${completedStudents})</button>
              <button type="button" class="btn ${adm.statusFilter === "PARTIAL" ? "btn-primary" : "btn-ghost"}" data-st-filter="PARTIAL">⏳ 進行中 (${partialStudents})</button>
              <button type="button" class="btn ${adm.statusFilter === "NOT_STARTED" ? "btn-primary" : "btn-ghost"}" data-st-filter="NOT_STARTED">⚠️ 未開始名單 (${notStartedStudents})</button>
            </div>
            <input id="admin-student-search" type="text" class="input-field" style="max-width:240px;padding:8px 14px;font-size:0.88rem;" placeholder="🔍 搜尋姓名、學號或 ID..." value="${escapeHtml(adm.searchQuery)}" />
          </div>
        ` : ""}

        <div style="overflow-x:auto;">
          <table class="lb-table" id="admin-roster-table">
            <thead>
              <tr>
                <th>班別 (學號)</th>
                <th>學生姓名</th>
                ${availUnits.map(u => `<th>單元 ${u.order}：${escapeHtml(u.title)}</th>`).join("")}
                <th>累計星章與總分</th>
                <th>個人回答紀錄</th>
              </tr>
            </thead>
            <tbody>${studentRowsHtml}</tbody>
          </table>
        </div>`;
    } else if (adm.tab === "weakness") {
      const logsInUnit = adm.questionLogs.filter(l => {
        if (l.unitId !== focusUnit.id) return false;
        if (adm.classFilter !== "ALL" && l.className !== adm.classFilter) return false;
        if (adm.studentFilter !== "ALL" && String(l.studentId).toLowerCase() !== String(adm.studentFilter).toLowerCase()) return false;
        return true;
      });

      const qStatsMap = {};
      (focusUnit.questions || []).forEach(q => {
        qStatsMap[q.qNum] = { q, total: 0, ok1: 0, ok2: 0, miss: 0, wrongAnswersCount: {} };
      });

      logsInUnit.forEach(l => {
        const st = qStatsMap[l.qNum];
        if (!st) return;
        st.total++;
        if (l.outcomeLabel === "一次答對") {
          st.ok1++;
        } else if (l.outcomeLabel === "提示後答對") {
          st.ok2++;
          if (l.attempt1Answer) st.wrongAnswersCount[l.attempt1Answer] = (st.wrongAnswersCount[l.attempt1Answer] || 0) + 1;
        } else {
          st.miss++;
          if (l.attempt1Answer) st.wrongAnswersCount[l.attempt1Answer] = (st.wrongAnswersCount[l.attempt1Answer] || 0) + 1;
          if (l.attempt2Answer && l.attempt2Answer !== "—" && l.attempt2Answer !== l.attempt1Answer) {
            st.wrongAnswersCount[l.attempt2Answer] = (st.wrongAnswersCount[l.attempt2Answer] || 0) + 1;
          }
        }
      });

      const qStatsArr = Object.values(qStatsMap).sort((a, b) => {
        const errRateA = a.total > 0 ? (a.ok2 + a.miss) / a.total : -1;
        const errRateB = b.total > 0 ? (b.ok2 + b.miss) / b.total : -1;
        return errRateB - errRateA;
      });

      const rowsHtml = qStatsArr.map(item => {
        const q = item.q;
        const summaryPrompt = (q.prompt || q.template || "").replace(/\{\d+\}/g, "___");
        const ok1Rate = item.total > 0 ? Math.round((item.ok1 / item.total) * 100) : null;
        const topWrongs = Object.entries(item.wrongAnswersCount)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([ans, cnt]) => `<span class="wrong-ans-chip">${escapeHtml(ans)} (${cnt}次)</span>`)
          .join("");

        return `
          <tr>
            <td><strong>第 ${escapeHtml(q.qNum)} 題</strong></td>
            <td style="max-width:290px;">${escapeHtml(summaryPrompt)}<div style="font-size:0.76rem;color:var(--text-muted);">正解：${escapeHtml(getStandardAnswerDisplay(q))}</div></td>
            <td>${item.total} 人次</td>
            <td>${ok1Rate !== null ? `<strong style="color:${ok1Rate < 60 ? "#dc2626" : "var(--accent)"};">${ok1Rate}%</strong> (${item.ok1})` : "尚無作答"}</td>
            <td>${item.ok2} 次</td>
            <td>${item.miss > 0 ? `<strong style="color:#dc2626;">${item.miss} 次</strong>` : "0"}</td>
            <td>${topWrongs || `<span style="color:var(--text-muted);font-size:0.82rem;">—</span>`}</td>
          </tr>`;
      }).join("");

      tabBodyHtml = `
        <div style="margin-bottom:12px;font-size:0.88rem;color:var(--text-muted);">
          💡 目前分析範圍：<strong>${singleStudent ? escapeHtml(singleStudent.className + " " + singleStudent.name) : (adm.classFilter === "ALL" ? "全級三年級" : escapeHtml(adm.classFilter + " 班"))}</strong> — 「<strong>${escapeHtml(focusUnit.title)}</strong>」各題錯誤率排序：
        </div>
        <div style="overflow-x:auto;">
          <table class="lb-table" id="admin-weakness-table">
            <thead>
              <tr><th>題號</th><th>題目摘要與標準答案</th><th>作答次數</th><th>一次答對率</th><th>看提示後答對</th><th>兩次皆錯</th><th>錯誤答案紀錄</th></tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>`;
    } else if (adm.tab === "logs") {
      const filteredLogs = adm.questionLogs
        .filter(q => {
          if (adm.classFilter !== "ALL" && q.className !== adm.classFilter) return false;
          if (adm.studentFilter !== "ALL" && String(q.studentId).toLowerCase() !== String(adm.studentFilter).toLowerCase()) return false;
          return true;
        })
        .slice(0, 150);

      const rowsHtml = filteredLogs.length === 0
        ? `<tr><td colspan="8" style="text-align:center;padding:28px;color:var(--text-muted);">目前尚無逐題作答紀錄</td></tr>`
        : filteredLogs.map(l => {
            const cls = l.outcomeLabel === "一次答對" ? "s-ok1" : (l.outcomeLabel === "提示後答對" ? "s-ok2" : "s-miss");
            return `
              <tr>
                <td style="font-size:0.8rem;">${escapeHtml(new Date(l.timestamp).toLocaleString("zh-HK"))}</td>
                <td>${escapeHtml(l.className)}</td>
                <td><strong>${escapeHtml(l.studentName)}</strong></td>
                <td>${escapeHtml(l.unitId)} ・ 第 ${escapeHtml(l.qNum)} 題</td>
                <td>${escapeHtml(l.attempt1Answer || "—")}</td>
                <td>${escapeHtml(l.attempt2Answer || "—")}</td>
                <td><span class="status-tag ${cls}">${escapeHtml(l.outcomeLabel)}</span></td>
                <td><strong>${formatScore(l.earned)} 分</strong></td>
              </tr>`;
          }).join("");

      tabBodyHtml = `
        <div style="overflow-x:auto;">
          <table class="lb-table">
            <thead>
              <tr><th>時間</th><th>班別</th><th>學生</th><th>單元與題號</th><th>第 1 次回答</th><th>第 2 次回答 (提示後)</th><th>結果</th><th>得分</th></tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>`;
    } else if (adm.tab === "preview") {
      tabBodyHtml = `
        <div class="demo-box" style="text-align:left;padding:22px;">
          <h3 style="margin-top:0;">🎮 老師巡關試玩模式（初小森林介面）</h3>
          <p style="color:var(--text-muted);">
            因本平台上載的題庫屬三年級（初小）課程，所有使用者及老師管理員均統一鎖定初小森林介面（不開放高小介面）。點擊下方按鈕即可巡查所有單元題目、選角與魔王戰鬥動畫（試玩不會寫入真實學生成績冊）：
          </p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:14px;">
            <button type="button" class="btn btn-primary btn-lg" id="btn-admin-preview-junior">🌿 巡查三年級（初小森林）自學介面</button>
          </div>
        </div>`;
    }

    root.innerHTML = `
      <section class="admin-wrap">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <div class="student-pill">管理員帳號：${escapeHtml(state.student.studentId)}</div>
            <h1 style="margin:2px 0 0;font-size:clamp(1.25rem,2vw,1.52rem);">👩‍🏫 ${escapeHtml(state.student.name)} — 學生自學情況管理後台</h1>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-ghost" id="btn-admin-refresh">🔄 重新整理</button>
            <button type="button" class="btn btn-primary" id="btn-admin-csv-summary">📥 匯出成績總表 CSV</button>
            <button type="button" class="btn btn-secondary" id="btn-admin-csv-qlogs">📥 匯出逐題明細 CSV</button>
          </div>
        </div>

        <!-- 單行對齊篩選列：班別篩選 + 個別同學選單 + 單元指標選單 -->
        <div class="admin-filter-bar" style="margin-top:14px;">
          <div class="filter-group-row">
            <div class="filter-item">
              <span class="filter-label">班別篩選：</span>
              <select id="admin-class-select" class="select-inline" aria-label="班別篩選">
                <option value="ALL" ${adm.classFilter === "ALL" ? "selected" : ""}>全部班別 (${adm.roster.length}人)</option>
                ${sortedClasses.map(c => `<option value="${escapeHtml(c)}" ${adm.classFilter === c ? "selected" : ""}>${escapeHtml(c)} 班 (${classCounts[c]}人)</option>`).join("")}
              </select>
            </div>

            <div class="filter-item">
              <span class="filter-label">個別同學：</span>
              <select id="admin-student-select" class="select-inline" aria-label="個別同學選擇">
                ${studentOptionsHtml}
              </select>
            </div>

            <div class="filter-item">
              <span class="filter-label">檢視單元：</span>
              <select id="admin-unit-select" class="select-inline" aria-label="檢視單元">
                ${availUnits.map(u => `<option value="${u.id}" ${adm.unitFocus === u.id ? "selected" : ""}>單元 ${u.order}：${escapeHtml(u.title)}</option>`).join("")}
              </select>
            </div>
          </div>
        </div>

        ${spotlightHtml}

        ${!singleStudent ? `
          <div class="admin-kpi-grid">
            <div class="admin-kpi-card">
              <div class="admin-kpi-val">${completedStudents} / ${totalInScope} 人</div>
              <div class="admin-kpi-sub">${escapeHtml(focusUnit.title)} 已完成人數（完成率 ${completionRate}%）</div>
            </div>
            <div class="admin-kpi-card">
              <div class="admin-kpi-val" style="color:#dc2626;">${notStartedStudents} 人</div>
              <div class="admin-kpi-sub">尚未開始作答人數（可點「未開始名單」追蹤）</div>
            </div>
            <div class="admin-kpi-card">
              <div class="admin-kpi-val">${avgFirst} ➜ ${avgBest}</div>
              <div class="admin-kpi-sub">平均首次分 ➜ 重玩後平均最高分（滿分 ${focusUnit.maxScore}）</div>
            </div>
            <div class="admin-kpi-card">
              <div class="admin-kpi-val">${avgAcc}</div>
              <div class="admin-kpi-sub">已完成學生平均一次答對率</div>
            </div>
          </div>
        ` : ""}

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;border-bottom:2px solid var(--border-card);padding-bottom:10px;">
          <button type="button" class="btn ${adm.tab === "roster" ? "btn-primary" : "btn-ghost"}" data-admin-tab="roster">📊 ${singleStudent ? "個人進度與逐題明細" : "學生進度與未做名單"}</button>
          <button type="button" class="btn ${adm.tab === "weakness" ? "btn-primary" : "btn-ghost"}" data-admin-tab="weakness">🎯 常錯題目與弱點分析</button>
          <button type="button" class="btn ${adm.tab === "logs" ? "btn-primary" : "btn-ghost"}" data-admin-tab="logs">📋 逐題作答流水帳</button>
          <button type="button" class="btn ${adm.tab === "preview" ? "btn-primary" : "btn-ghost"}" data-admin-tab="preview">🎮 老師巡關試玩</button>
        </div>

        ${tabBodyHtml}
      </section>
    `;

    document.getElementById("btn-admin-refresh").addEventListener("click", () => openAdminDashboard());
    document.getElementById("btn-admin-csv-summary").addEventListener("click", exportAdminSummaryCsv);
    document.getElementById("btn-admin-csv-qlogs").addEventListener("click", exportAdminQuestionLogsCsv);

    document.getElementById("admin-class-select").addEventListener("change", (e) => {
      adm.classFilter = e.target.value;
      adm.studentFilter = "ALL";
      adm.selectedStudentId = null;
      renderAdminDashboard();
    });

    document.getElementById("admin-student-select").addEventListener("change", (e) => {
      adm.studentFilter = e.target.value;
      adm.selectedStudentId = adm.studentFilter === "ALL" ? null : adm.studentFilter;
      renderAdminDashboard();
    });

    document.getElementById("admin-unit-select").addEventListener("change", (e) => {
      adm.unitFocus = e.target.value;
      renderAdminDashboard();
    });

    const btnClearSingle = document.getElementById("btn-clear-single-student");
    if (btnClearSingle) {
      btnClearSingle.addEventListener("click", () => {
        adm.studentFilter = "ALL";
        adm.selectedStudentId = null;
        renderAdminDashboard();
      });
    }

    root.querySelectorAll("[data-admin-tab]").forEach(btn => {
      btn.addEventListener("click", () => { adm.tab = btn.getAttribute("data-admin-tab"); renderAdminDashboard(); });
    });
    root.querySelectorAll("[data-st-filter]").forEach(btn => {
      btn.addEventListener("click", () => { adm.statusFilter = btn.getAttribute("data-st-filter"); renderAdminDashboard(); });
    });

    const searchInput = document.getElementById("admin-student-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        adm.searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderAdminDashboard();
        const newSearch = document.getElementById("admin-student-search");
        if (newSearch) { newSearch.focus(); newSearch.setSelectionRange(pos, pos); }
      });
    }

    root.querySelectorAll("[data-inspect-student]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-inspect-student");
        adm.selectedStudentId = adm.selectedStudentId === sid ? null : sid;
        renderAdminDashboard();
      });
    });

    const pJun = document.getElementById("btn-admin-preview-junior");
    if (pJun) {
      pJun.addEventListener("click", () => {
        state.student.gradeGroup = "初小";
        applyLockedTheme("junior");
        openAvatarSelectionView(false);
      });
    }
  }

  function renderAdminStudentDetailRowHtml(studentObj, colSpan) {
    const sidLower = String(studentObj.studentId).toLowerCase();
    const stuLogs = state.admin.questionLogs.filter(q => String(q.studentId).toLowerCase() === sidLower);

    const inner = stuLogs.length === 0
      ? `<div style="padding:12px;color:var(--text-muted);">此學生目前尚無逐題作答明細紀錄。</div>`
      : `
        <div style="padding:12px;background:var(--bg-card);border-radius:12px;border:1.5px solid var(--border-strong);">
          <div style="font-weight:900;margin-bottom:8px;">📋 ${escapeHtml(studentObj.name)} (${escapeHtml(studentObj.className)}) 的逐題作答紀錄（共 ${stuLogs.length} 筆）：</div>
          <table class="lb-table" style="font-size:0.84rem;">
            <thead>
              <tr><th>時間</th><th>單元與題號</th><th>第 1 次回答</th><th>第 2 次回答 (提示後)</th><th>標準答案</th><th>結果</th><th>得分</th></tr>
            </thead>
            <tbody>
              ${stuLogs.slice(0, 40).map(l => {
                const cls = l.outcomeLabel === "一次答對" ? "s-ok1" : (l.outcomeLabel === "提示後答對" ? "s-ok2" : "s-miss");
                return `<tr>
                  <td>${escapeHtml(new Date(l.timestamp).toLocaleString("zh-HK"))}</td>
                  <td>${escapeHtml(l.unitId)} ・ 第 ${escapeHtml(l.qNum)} 題</td>
                  <td>${escapeHtml(l.attempt1Answer || "—")}</td>
                  <td>${escapeHtml(l.attempt2Answer || "—")}</td>
                  <td>${escapeHtml(l.standardAnswer || "—")}</td>
                  <td><span class="status-tag ${cls}">${escapeHtml(l.outcomeLabel)}</span></td>
                  <td><strong>${formatScore(l.earned)} 分</strong></td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>`;
    return `<tr><td colspan="${colSpan}" style="background:var(--bg-card-alt);">${inner}</td></tr>`;
  }

  // =========================================================================
  // 畫面二：主頁單元地圖
  // =========================================================================
  function renderHomeView() {
    updateNavVisibility();
    applyLockedTheme(state.theme);
    const units = window.MATH_GAME_DATA.units;
    const pMap = state.progress || {};
    const hero = getCurrentHero();

    let totalStars = 0, totalBest = 0, completedCount = 0;
    units.forEach(u => {
      const p = pMap[u.id];
      if (p) {
        totalStars += Number(p.stars || 0);
        totalBest += Number(p.bestScore || 0);
        if (p.attempts > 0) completedCount++;
      }
    });

    const cardsHtml = units.map(u => {
      const isAvail = u.status === "available";
      const p = pMap[u.id] || {};
      const pct = Math.round(Number(p.completionPct || 0));
      const attempts = Number(p.attempts || 0);
      const boss = getBossInfo(u);
      const icon = state.theme === "senior" ? u.iconSenior : u.iconJunior;
      const qCount = u.questions ? u.questions.length : (u.questionCountPreview || u.maxScore);
      const bossMaxHp = u.maxScore * HP_PER_MARK;
      const bestRemainingHp = attempts > 0
        ? Math.max(0, Math.round((u.maxScore - Number(p.bestScore || 0)) * HP_PER_MARK))
        : bossMaxHp;

      return `
        <article class="unit-card ${isAvail ? "available" : "locked"}" data-unit-card="${u.id}">
          <div>
            <div class="unit-top">
              <div class="unit-boss-mini">
                ${boss.img
                  ? `<img class="unit-boss-thumb" src="${escapeHtml(boss.img)}" alt="${escapeHtml(boss.name)}" />`
                  : `<div class="unit-icon">${icon}</div>`}
                <div>
                  <div class="unit-lesson">單元 ${u.order} ・ ${escapeHtml(u.lessonRange)}</div>
                  <div style="font-size:0.78rem;font-weight:800;color:var(--text-muted);">共 ${qCount} 題（1 分 1 題）</div>
                </div>
              </div>
              <div class="unit-stars">${isAvail ? renderStarsHtml(p.stars || 0) : "🔒"}</div>
            </div>

            <h3 class="unit-title">${escapeHtml(u.title)}</h3>
            <div class="boss-tag-pill">
              👾 魔王：${escapeHtml(boss.name)}（HP ${bossMaxHp}）
              ${attempts > 0 && bestRemainingHp === 0 ? "・ 💀 已擊破！" : ""}
            </div>
            <div class="unit-desc">${escapeHtml(u.description)}</div>
          </div>

          <div>
            ${isAvail ? `
              <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:800;">
                <span>完成程度：${pct}%</span>
                <span>魔王最低剩餘：${bestRemainingHp} HP</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
              <div class="unit-scores-row">
                <span>首次成績：${attempts > 0 ? formatScore(p.firstScore) + " / " + u.maxScore : "未挑戰"}</span>
                <span>最高成績：<strong style="color:var(--accent);">${attempts > 0 ? formatScore(p.bestScore) + " / " + u.maxScore : "—"}</strong></span>
              </div>
              <div style="display:flex;gap:8px;">
                <button type="button" class="btn btn-primary" style="flex:1;" data-start-unit="${u.id}">
                  ${attempts > 0 ? "⚔️ 再次挑戰魔王" : (pct > 0 ? "▶️ 繼續自學" : "⚔️ 開始單元自學")}
                </button>
                <button type="button" class="btn btn-ghost" data-unit-lb="${u.id}" title="本單元排行榜">🏆</button>
              </div>
            ` : `
              <div class="progress-track"><div class="progress-fill" style="width:0%"></div></div>
              <div class="unit-scores-row">
                <span>滿分 ${u.maxScore} 分（1 分 1 題）</span>
                <span>即將開放</span>
              </div>
              <button type="button" class="btn btn-ghost" style="width:100%;" disabled>🔒 待老師開放單元</button>
            `}
          </div>
        </article>
      `;
    }).join("");

    root.innerHTML = `
      ${isTeacherAdmin() ? `
        <div class="my-rank-bar" style="margin-top:0;margin-bottom:16px;">
          <div>👩‍🏫 目前正以<strong>老師管理員身分</strong>預覽「${state.theme === "senior" ? "高小星際 (P4–P6)" : "初小森林 (P1–P3)"}」自學介面</div>
          <button type="button" class="btn btn-primary" id="btn-back-to-admin">⬅️ 返回老師教學管理後台</button>
        </div>
      ` : ""}

      <section class="hero-banner">
        <div class="hero-left">
          <div class="hero-avatar-clickable" id="btn-hero-banner-avatar" title="點擊更換出戰角色">
            <img class="hero-mascot" src="${escapeHtml(hero.img)}" alt="出戰角色" />
            <span class="change-avatar-tag">🎭 換角色</span>
          </div>
          <div style="min-width:0;">
            <span class="student-pill">
              ${escapeHtml(state.student.className ? state.student.className + "班" : "")}
              ${escapeHtml(state.student.classNo ? "(" + state.student.classNo + ") " : "")}
              ・ 出戰角色：${escapeHtml(hero.name)} (${escapeHtml(hero.weaponEmoji)} ${escapeHtml(hero.skillName)})
            </span>
            <h2 style="margin:2px 0 4px;font-size:clamp(1.22rem,2vw,1.48rem);">歡迎你，${escapeHtml(state.student.name)}！</h2>
            <div style="color:var(--text-muted);font-size:0.88rem;">
              ⚔️ 自學規則：每題 1 分！<strong>一次答對施展「${escapeHtml(hero.skillName)}」暴擊魔王 -100 HP（得 1 分）</strong>；答錯先看提示再答一次，<strong>答對仍可扣魔王 -60 HP（得 0.6 分）</strong>！
            </div>
          </div>
        </div>

        <div class="hero-stats">
          <div class="stat-chip"><div class="stat-val">${formatScore(totalBest)}</div><div class="stat-lbl">累計最高總分</div></div>
          <div class="stat-chip"><div class="stat-val">⭐ ${totalStars}</div><div class="stat-lbl">獲得星章</div></div>
          <div class="stat-chip"><div class="stat-val">${completedCount} / ${units.length}</div><div class="stat-lbl">已完成單元</div></div>
        </div>
      </section>

      <div class="section-heading">
        <h2 style="margin:0;font-size:clamp(1.12rem,1.8vw,1.32rem);">🗺️ 三年級數學自學單元地圖（共 ${units.length} 個單元）</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-ghost" id="btn-home-change-avatar">🎭 更換出戰角色</button>
          ${!isTeacherAdmin() ? `<button type="button" class="btn btn-ghost" id="btn-open-my-records">📋 個人作答紀錄</button>` : ""}
          <button type="button" class="btn btn-secondary" id="btn-open-overall-lb">🏆 排行榜</button>
        </div>
      </div>

      <section class="units-grid">
        ${cardsHtml}
      </section>
    `;

    const backAdmin = document.getElementById("btn-back-to-admin");
    if (backAdmin) backAdmin.addEventListener("click", () => openAdminDashboard());

    document.getElementById("btn-hero-banner-avatar").addEventListener("click", () => openAvatarSelectionView(false));
    document.getElementById("btn-home-change-avatar").addEventListener("click", () => openAvatarSelectionView(false));

    root.querySelectorAll("[data-start-unit]").forEach(btn => {
      btn.addEventListener("click", () => startUnitQuiz(btn.getAttribute("data-start-unit")));
    });
    root.querySelectorAll("[data-unit-lb]").forEach(btn => {
      btn.addEventListener("click", () => openLeaderboard(btn.getAttribute("data-unit-lb")));
    });
    document.getElementById("btn-open-overall-lb").addEventListener("click", () => openLeaderboard("overall"));
    const myRecBtn = document.getElementById("btn-open-my-records");
    if (myRecBtn) myRecBtn.addEventListener("click", () => openRecordsView());
  }

  // =========================================================================
  // 畫面三：RPG 魔王對決答題舞台（含跨舞台攻擊動畫與雙層削血條）
  // =========================================================================
  function startUnitQuiz(unitId) {
    const unit = window.MATH_GAME_DATA.units.find(u => u.id === unitId);
    if (!unit || !unit.questions) return;
    const bossMaxHp = unit.maxScore * HP_PER_MARK;
    const hero = getCurrentHero();

    state.quiz = {
      unit: unit,
      bossMaxHp: bossMaxHp,
      bossHp: bossMaxHp,
      prevBossHp: bossMaxHp,
      lastDamageDealt: 0,
      battleLog: `👾 遭遇守關魔王「${getBossInfo(unit).name}」！答對問題讓「${hero.name}」施展「${hero.skillName}」扣減魔王血量！`,
      justHitBoss: false,
      currentIndex: 0,
      attemptNumber: 1,
      phase: "answering",
      lastOutcome: null,
      lastEarned: 0,
      attempt1LogStr: "",
      slotFeedback: null,
      draftValue: null,
      totalScore: 0,
      combo: 0,
      maxCombo: 0,
      firstTryCorrectCount: 0,
      secondTryCorrectCount: 0,
      startedAtMs: Date.now(),
      details: []
    };
    state.view = "quiz";
    renderQuizView();
  }

  function collectCurrentInput(q) {
    if (q.type === "mc" || q.type === "pill_choice" || q.type === "compare_choice") return state.quiz.draftValue || "";
    if (q.type === "multi_select") return Array.isArray(state.quiz.draftValue) ? state.quiz.draftValue : [];
    if (q.type === "fill" || q.type === "multi_fill" || q.type === "sequence_fill" || q.type === "combo_fill" || q.type === "long_division_puzzle") {
      const inputs = Array.from(root.querySelectorAll("[data-blank-idx]"));
      inputs.sort((a, b) => Number(a.getAttribute("data-blank-idx")) - Number(b.getAttribute("data-blank-idx")));
      return inputs.map(el => el.value);
    }
    if (q.type === "vertical_puzzle") {
      const inputs = Array.from(root.querySelectorAll("[data-vpuzzle-idx]"));
      inputs.sort((a, b) => Number(a.getAttribute("data-vpuzzle-idx")) - Number(b.getAttribute("data-vpuzzle-idx")));
      return inputs.map(el => el.value);
    }
    if (q.type === "word_problem") {
      const eqEl = document.getElementById("wp-eq-input");
      const ansEl = document.getElementById("wp-ans-input");
      const remEl = document.getElementById("wp-rem-input");
      return {
        eq: eqEl ? eqEl.value : "",
        ans: ansEl ? ansEl.value : "",
        rem: remEl ? remEl.value : ""
      };
    }
    return "";
  }

  function renderQuestionInteractiveBody(q, qState) {
    const locked = qState.phase === "resolved";
    const draft = qState.draftValue;

    if (q.type === "mc") {
      return `<div class="mc-grid">${q.options.map(opt => `
        <button type="button" class="mc-option ${draft === opt.key ? "selected" : ""}" data-mc-key="${escapeHtml(opt.key)}" ${locked ? "disabled" : ""}>
          <span class="mc-key">${escapeHtml(opt.key)}</span>
          <span>${escapeHtml(opt.text)}</span>
        </button>`).join("")}</div>`;
    }
    if (q.type === "pill_choice") {
      return `
        <div style="text-align:center;font-size:clamp(1.08rem,1.6vw,1.25rem);font-weight:800;margin:8px 0;">
          ${escapeHtml(q.prefixText || "")} <span style="color:var(--accent);">${draft ? escapeHtml(draft) : " ？ "}</span> ${escapeHtml(q.suffixText || "")}
        </div>
        <div class="pill-choices">${q.options.map(opt => `
          <button type="button" class="pill-btn ${draft === opt ? "selected" : ""}" data-pill-val="${escapeHtml(opt)}" ${locked ? "disabled" : ""}>${escapeHtml(opt)}</button>`).join("")}</div>`;
    }
    if (q.type === "compare_choice") {
      return `
        <div class="compare-stage">
          <span>${escapeHtml(q.leftVal)}</span>
          <span class="compare-circle">${draft ? escapeHtml(draft) : "?"}</span>
          <span>${escapeHtml(q.rightVal)}</span>
        </div>
        <div class="pill-choices">${q.options.map(opt => `
          <button type="button" class="pill-btn ${draft === opt ? "selected" : ""}" data-pill-val="${escapeHtml(opt)}" ${locked ? "disabled" : ""}>${escapeHtml(opt)}</button>`).join("")}</div>`;
    }
    if (q.type === "sequence_fill") {
      const arr = Array.isArray(draft) ? draft : [];
      const nodes = q.sequenceItems.map((item, idx) => {
        const arrow = idx > 0 ? `<span style="font-weight:900;color:var(--text-muted);">➜</span>` : "";
        if (item.fixed !== undefined) return `${arrow}<div class="seq-node">${escapeHtml(item.fixed)}</div>`;
        const bi = item.blankIndex;
        const val = arr[bi] !== undefined ? arr[bi] : "";
        const badBorder = (qState.phase === "hint_retry" && qState.slotFeedback && qState.slotFeedback[bi] === false) ? "border-color:#f43f5e;" : "";
        return `${arrow}<input type="text" inputmode="numeric" class="seq-input" style="${badBorder}" data-blank-idx="${bi}" value="${escapeHtml(val)}" placeholder="填數字" ${locked ? "disabled" : ""} />`;
      }).join("");
      return `<div class="math-stage"><div class="seq-row">${nodes}</div></div>`;
    }
    if (q.type === "vertical_puzzle") {
      const arr = Array.isArray(draft) ? draft : [];
      const renderCell = (cell) => {
        if (cell.digit !== undefined) return `<div class="vpuzzle-cell">${escapeHtml(cell.digit)}</div>`;
        const bi = cell.blank;
        const val = arr[bi] !== undefined ? arr[bi] : "";
        return `<input type="text" inputmode="numeric" maxlength="1" class="vpuzzle-input" data-vpuzzle-idx="${bi}" value="${escapeHtml(val)}" placeholder="?" ${locked ? "disabled" : ""} />`;
      };
      return `
        <div class="math-stage">
          <div class="vpuzzle-grid">
            <div class="vpuzzle-row">${q.puzzleLayout.row1.map(renderCell).join("")}</div>
            <div class="vpuzzle-row">
              <div class="vpuzzle-cell" style="margin-right:10px;">${escapeHtml(q.puzzleLayout.op)}</div>
              ${q.puzzleLayout.row2.map(renderCell).join("")}
            </div>
            <div class="vpuzzle-divider"></div>
            <div class="vpuzzle-row">${q.puzzleLayout.result.map(renderCell).join("")}</div>
          </div>
        </div>`;
    }
    if (q.type === "multi_select") {
      const picked = Array.isArray(draft) ? draft : [];
      return `
        <div style="font-size:0.86rem;color:var(--text-muted);font-weight:800;margin-bottom:8px;">（可多選，請點選所有符合條件的項目）</div>
        <div class="pill-choices" style="flex-wrap:wrap;">${q.options.map(opt => {
          const val = typeof opt === "string" ? opt : opt.key;
          const lbl = typeof opt === "string" ? opt : `${opt.key}. ${opt.text}`;
          const isSel = picked.includes(val);
          return `<button type="button" class="pill-btn ${isSel ? "selected" : ""}" data-multi-val="${escapeHtml(val)}" ${locked ? "disabled" : ""}>${isSel ? "✓ " : ""}${escapeHtml(lbl)}</button>`;
        }).join("")}</div>`;
    }
    if (q.type === "combo_fill") {
      const arr = Array.isArray(draft) ? draft : [];
      const tpl = q.template || "{0}";
      const htmlLine = escapeHtml(tpl).replace(/\{(\d+)\}/g, (_, idxStr) => {
        const bi = Number(idxStr);
        const slot = (q.slots && q.slots[bi]) || { kind: "input" };
        const val = arr[bi] !== undefined ? arr[bi] : "";
        const badBorder = (qState.phase === "hint_retry" && qState.slotFeedback && qState.slotFeedback[bi] === false) ? "border-color:#f43f5e;" : "";
        if (slot.kind === "select") {
          const opts = [`<option value="">請選擇</option>`].concat(
            (slot.options || []).map(o => `<option value="${escapeHtml(o)}" ${val === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
          ).join("");
          return `<select class="select-inline" style="min-width:108px;${badBorder}" data-blank-idx="${bi}" ${locked ? "disabled" : ""}>${opts}</select>`;
        }
        return `<input type="text" inputmode="${slot.inputMode || "numeric"}" class="inline-input" style="width:clamp(88px,15vw,130px);${badBorder}" data-blank-idx="${bi}" value="${escapeHtml(val)}" placeholder="${escapeHtml(slot.placeholder || "填數字")}" ${locked ? "disabled" : ""} />`;
      });
      return `<div class="inline-template">${htmlLine}</div>`;
    }
    if (q.type === "long_division_puzzle") {
      const arr = Array.isArray(draft) ? draft : [];
      const box = (idx) => {
        const val = arr[idx] !== undefined ? arr[idx] : "";
        const badBorder = (qState.phase === "hint_retry" && qState.slotFeedback && qState.slotFeedback[idx] === false) ? "border-color:#f43f5e;" : "";
        return `<input type="text" inputmode="numeric" maxlength="1" class="vpuzzle-input" style="width:46px;height:48px;font-size:1.45rem;${badBorder}" data-blank-idx="${idx}" value="${escapeHtml(val)}" placeholder="?" ${locked ? "disabled" : ""} />`;
      };
      const cell = (txt) => `<div class="vpuzzle-cell" style="width:46px;height:48px;font-size:1.45rem;">${escapeHtml(txt)}</div>`;
      const rowsHtml = (q.divisionRows || []).map(r => {
        const inner = r.cells.map(c => c.blank !== undefined ? box(c.blank) : cell(c.text || "")).join("");
        const bar = r.underline ? `<div class="vpuzzle-divider" style="margin:2px 0;"></div>` : "";
        return `<div class="vpuzzle-row" style="gap:6px;">${inner}</div>${bar}`;
      }).join("");
      return `<div class="math-stage"><div class="vpuzzle-grid" style="align-items:center;">${rowsHtml}</div></div>`;
    }
    if (q.type === "word_problem") {
      const eqVal = (draft && draft.eq) || "";
      const ansVal = (draft && draft.ans) || "";
      const remVal = (draft && draft.rem) || "";
      const eqBad = (qState.phase === "hint_retry" && qState.slotFeedback && qState.slotFeedback[0] === false) ? "border-color:#f43f5e;" : "";
      const ansBad = (qState.phase === "hint_retry" && qState.slotFeedback && qState.slotFeedback[1] === false) ? "border-color:#f43f5e;" : "";
      const remBad = (qState.phase === "hint_retry" && qState.slotFeedback && qState.slotFeedback[2] === false) ? "border-color:#f43f5e;" : "";
      return `
        <div class="word-problem-box">
          <div>
            <label style="font-weight:800;display:block;margin-bottom:5px;">步驟 1：列出橫式</label>
            <input id="wp-eq-input" type="text" class="input-field" style="${eqBad}" value="${escapeHtml(eqVal)}" placeholder="例如：740 ÷ 5 或 8 × 56" ${locked ? "disabled" : ""} />
            ${!locked ? `
              <div class="op-keypad" style="margin-top:6px;">
                <span style="font-size:0.82rem;color:var(--text-muted);font-weight:700;">快速符號鍵：</span>
                <button type="button" class="op-key" data-insert-op=" × ">×</button>
                <button type="button" class="op-key" data-insert-op=" ÷ ">÷</button>
                <button type="button" class="op-key" data-insert-op=" + ">+</button>
                <button type="button" class="op-key" data-insert-op=" - ">−</button>
              </div>` : ""}
          </div>
          <div>
            <label style="font-weight:800;display:block;margin-bottom:5px;">步驟 2：最終答案</label>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <input id="wp-ans-input" type="text" inputmode="numeric" class="input-field" style="max-width:170px;${ansBad}" value="${escapeHtml(ansVal)}" placeholder="輸入數字" ${locked ? "disabled" : ""} />
              <span style="font-size:1.12rem;font-weight:900;">${escapeHtml(q.unitSuffix)}</span>
              ${q.hasRemainder ? `
                <span style="font-size:1.05rem;font-weight:900;margin-left:6px;">，還餘</span>
                <input id="wp-rem-input" type="text" inputmode="numeric" class="input-field" style="max-width:120px;${remBad}" value="${escapeHtml(remVal)}" placeholder="餘數" ${locked ? "disabled" : ""} />
                <span style="font-size:1.12rem;font-weight:900;">${escapeHtml(q.remSuffix || "")}</span>
              ` : ""}
            </div>
          </div>
        </div>`;
    }

    const arr = Array.isArray(draft) ? draft : [];
    const tpl = q.template || "{0}";
    const mode = q.inputMode === "text" ? "text" : "numeric";
    const htmlLine = escapeHtml(tpl).replace(/\{(\d+)\}/g, (_, idxStr) => {
      const bi = Number(idxStr);
      const val = arr[bi] !== undefined ? arr[bi] : "";
      const ph = (q.placeholders && q.placeholders[bi]) || "輸入答案";
      const badBorder = (qState.phase === "hint_retry" && qState.slotFeedback && qState.slotFeedback[bi] === false) ? "border-color:#f43f5e;" : "";
      const widthStyle = q.inputMode === "text" ? "width:min(100%, 230px);" : "";
      return `<input type="text" inputmode="${mode}" class="inline-input" style="${widthStyle}${badBorder}" data-blank-idx="${bi}" value="${escapeHtml(val)}" placeholder="${escapeHtml(ph)}" ${locked ? "disabled" : ""} />`;
    });
    return `<div class="inline-template">${htmlLine}</div>`;
  }

  function renderQuizView(validationToast = "") {
    updateNavVisibility();
    const qz = state.quiz;
    const unit = qz.unit;
    const boss = getBossInfo(unit);
    const hero = getCurrentHero();
    const questions = unit.questions;
    const q = questions[qz.currentIndex];
    const bossHpPct = Math.max(0, Math.round((qz.bossHp / qz.bossMaxHp) * 100));
    const ghostStartPct = Math.max(bossHpPct, Math.round(((qz.prevBossHp || qz.bossHp) / qz.bossMaxHp) * 100));

    let feedbackHtml = "";
    if (validationToast) {
      feedbackHtml = `<div class="feedback-card hint"><div>✍️ <strong>${escapeHtml(validationToast)}</strong></div></div>`;
    } else if (qz.phase === "hint_retry") {
      feedbackHtml = `
        <div class="feedback-card hint" id="hint-box">
          <img class="feedback-avatar" src="${escapeHtml(hero.img)}" alt="提示角色" />
          <div>
            <div style="font-weight:900;font-size:1rem;margin-bottom:3px;">
              🛡️ 魔王擋下了第 1 次攻擊！${escapeHtml(getHintTitle())}（再答一次命中可扣魔王 60 HP、得 0.6 分！）
            </div>
            <div style="font-weight:700;">💡 ${escapeHtml(q.hint)}</div>
          </div>
        </div>`;
    } else if (qz.phase === "resolved") {
      if (qz.lastOutcome === "correct_1") {
        feedbackHtml = `
          <div class="feedback-card ok" id="result-feedback-box">
            <img class="feedback-avatar" src="${escapeHtml(hero.img)}" alt="暴擊角色" />
            <div>
              <div style="font-weight:900;font-size:1.02rem;margin-bottom:3px;">
                💥 施展「${escapeHtml(hero.skillName)}」暴擊命中！扣減魔王 -${qz.lastDamageDealt} HP（獲得 +1 分）
              </div>
              <div>${escapeHtml(q.explanation)}</div>
            </div>
          </div>`;
      } else if (qz.lastOutcome === "correct_2") {
        feedbackHtml = `
          <div class="feedback-card ok" id="result-feedback-box">
            <img class="feedback-avatar" src="${escapeHtml(hero.img)}" alt="追擊角色" />
            <div>
              <div style="font-weight:900;font-size:1.02rem;margin-bottom:3px;">
                ⚡ 看提示後破防追擊命中！扣減魔王 -${qz.lastDamageDealt} HP（獲得 +0.6 分）
              </div>
              <div>${escapeHtml(q.explanation)}</div>
            </div>
          </div>`;
      } else {
        feedbackHtml = `
          <div class="feedback-card reveal" id="result-feedback-box">
            <img class="feedback-avatar" src="${escapeHtml(hero.img)}" alt="教學角色" />
            <div>
              <div style="font-weight:900;font-size:1.02rem;margin-bottom:3px;">
                🛡️ 兩次攻擊都落空了（+0 分）！正確答案是：<span style="text-decoration:underline;">${escapeHtml(getStandardAnswerDisplay(q))}</span>
              </div>
              <div><strong>詳解：</strong>${escapeHtml(q.explanation)}</div>
            </div>
          </div>`;
      }
    }

    const isLastQ = qz.currentIndex === questions.length - 1;
    const koClass = qz.bossHp <= 0 ? "boss-ko" : "";
    const showHitPopup = qz.justHitBoss && qz.lastDamageDealt > 0;

    root.innerHTML = `
      <section class="rpg-arena" id="rpg-battle-stage">
        <div class="rpg-top-bar">
          <div style="font-weight:900;font-size:clamp(0.84rem,1.2vw,0.95rem);">
            ⚔️ 單元 ${unit.order}：${escapeHtml(unit.title)}（第 ${qz.currentIndex + 1} / ${questions.length} 題 ・ 得分：<span style="color:var(--accent);" id="live-score-val">${formatScore(qz.totalScore)}</span> / ${unit.maxScore}）
          </div>
          <button type="button" class="btn btn-ghost" id="btn-save-exit" style="padding:5px 12px;font-size:0.8rem;">
            💾 暫存並返回主頁
          </button>
        </div>

        <div class="rpg-fighters">
          <div class="fighter-box">
            <div class="fighter-avatar-wrap">
              <img id="arena-hero-img" class="hero-avatar-img" src="${escapeHtml(hero.img)}" alt="${escapeHtml(hero.name)}" />
            </div>
            <div style="min-width:0;">
              <div style="font-size:0.75rem;font-weight:800;color:var(--text-muted);">${escapeHtml(hero.weaponEmoji)} ${escapeHtml(hero.name)}</div>
              <div style="font-size:clamp(0.95rem,1.3vw,1.06rem);font-weight:900;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(state.student.name)}</div>
              ${qz.combo >= 2
                ? `<span class="combo-badge">🔥 連擊 x${qz.combo}</span>`
                : `<span style="font-size:0.76rem;color:var(--accent);font-weight:800;">招式：${escapeHtml(hero.skillName)}</span>`}
            </div>
          </div>

          <div class="vs-badge">VS</div>

          <div class="fighter-box boss-side">
            <div class="boss-hp-wrap">
              <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;">
                <span style="font-size:0.74rem;font-weight:800;color:#ef4444;">👾 ${escapeHtml(boss.title)}</span>
                <span style="font-size:clamp(0.92rem,1.3vw,1.04rem);font-weight:900;">${escapeHtml(boss.name)}</span>
              </div>
              <div class="boss-hp-track" aria-label="魔王血量條">
                <div class="boss-hp-ghost" id="boss-hp-ghost-fill" style="width:${ghostStartPct}%"></div>
                <div class="boss-hp-fill" id="boss-hp-bar-fill" style="width:${bossHpPct}%"></div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:900;">
                <span style="color:#ef4444;" id="boss-hp-text">❤️ 魔王 HP：${qz.bossHp} / ${qz.bossMaxHp} (${bossHpPct}%)</span>
                <span>${qz.bossHp <= 0 ? "💀 K.O. 已擊破！" : ""}</span>
              </div>
            </div>

            <div class="fighter-avatar-wrap">
              ${showHitPopup ? `<div class="dmg-popup" id="boss-dmg-popup">💥 -${qz.lastDamageDealt} HP!</div>` : ""}
              <img id="arena-boss-img" class="boss-avatar-img ${koClass}" src="${escapeHtml(boss.img)}" alt="${escapeHtml(boss.name)}" />
            </div>
          </div>
        </div>

        <div class="rpg-battle-log" id="rpg-battle-log-text">${escapeHtml(qz.battleLog)}</div>
      </section>

      <section class="question-card">
        <div class="q-header-line">
          <span class="q-num-badge">第 ${escapeHtml(q.qNum)} 題</span>
          <span class="q-marks-tag">
            ${qz.phase === "hint_retry"
              ? "⚡ 二次破防攻擊：答對得 0.6 分（扣魔王 60 HP）"
              : `💥 首次暴擊機會：答對施展「${escapeHtml(hero.skillName)}」得 1 分（扣魔王 100 HP）`}
          </span>
        </div>

        ${q.prompt ? `<div class="q-prompt">${escapeHtml(q.prompt)}</div>` : ""}
        ${renderVisualHtml(q.visual)}
        ${renderQuestionInteractiveBody(q, qz)}

        ${feedbackHtml}

        <div style="margin-top:clamp(14px,2vh,22px);display:flex;justify-content:flex-end;gap:12px;">
          ${qz.phase !== "resolved" ? `
            <button type="button" class="btn btn-primary btn-lg" id="btn-submit-answer">
              ${qz.phase === "hint_retry" ? `⚡ 看過提示，施展二次攻擊！` : `${escapeHtml(hero.weaponEmoji)} 發動攻擊（提交答案）`}
            </button>
          ` : `
            <button type="button" class="btn btn-secondary btn-lg" id="btn-next-question">
              ${isLastQ ? "🏆 查看自學戰果與作答明細！" : "進攻下一題 ➜"}
            </button>
          `}
        </div>
      </section>
    `;

    // 觸發雙層殘影扣血條平滑縮減動畫
    if (ghostStartPct > bossHpPct) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const ghostEl = document.getElementById("boss-hp-ghost-fill");
          if (ghostEl) ghostEl.style.width = bossHpPct + "%";
        });
      });
    }
    qz.prevBossHp = qz.bossHp;
    qz.justHitBoss = false;

    root.querySelectorAll("[data-mc-key]").forEach(btn => {
      btn.addEventListener("click", () => { qz.draftValue = btn.getAttribute("data-mc-key"); renderQuizView(); });
    });
    root.querySelectorAll("[data-pill-val]").forEach(btn => {
      btn.addEventListener("click", () => { qz.draftValue = btn.getAttribute("data-pill-val"); renderQuizView(); });
    });
    root.querySelectorAll("[data-multi-val]").forEach(btn => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-multi-val");
        const cur = Array.isArray(qz.draftValue) ? qz.draftValue.slice() : [];
        const i = cur.indexOf(val);
        if (i === -1) cur.push(val);
        else cur.splice(i, 1);
        qz.draftValue = cur;
        renderQuizView();
      });
    });
    root.querySelectorAll("[data-insert-op]").forEach(btn => {
      btn.addEventListener("click", () => {
        const eqInput = document.getElementById("wp-eq-input");
        if (!eqInput) return;
        const op = btn.getAttribute("data-insert-op");
        const start = eqInput.selectionStart || eqInput.value.length;
        const end = eqInput.selectionEnd || eqInput.value.length;
        eqInput.value = eqInput.value.slice(0, start) + op + eqInput.value.slice(end);
        eqInput.focus();
      });
    });

    const btnSubmit = document.getElementById("btn-submit-answer");
    if (btnSubmit) btnSubmit.addEventListener("click", handleSubmitAnswer);

    const btnNext = document.getElementById("btn-next-question");
    if (btnNext) btnNext.addEventListener("click", handleNextQuestion);

    document.getElementById("btn-save-exit").addEventListener("click", async () => {
      const answeredCount = qz.details.length;
      const pct = Math.round((answeredCount / questions.length) * 100);
      if (answeredCount > 0 && !isTeacherAdmin()) {
        const res = await window.MathGameAPI.saveProgress({
          studentId: state.student.studentId, studentName: state.student.name,
          className: state.student.className, classNo: state.student.classNo,
          gradeGroup: state.student.gradeGroup, unitId: unit.id,
          isCompleted: false, completionPct: pct, score: qz.totalScore, maxScore: unit.maxScore,
          firstTryCorrect: qz.firstTryCorrectCount, secondTryCorrect: qz.secondTryCorrectCount,
          totalQuestions: questions.length, durationSec: Math.round((Date.now() - qz.startedAtMs) / 1000),
          details: qz.details
        });
        if (res && res.ok && res.progress) {
          res.progress._avatarId = state.selectedAvatarId;
          state.progress = res.progress;
        }
      }
      state.view = "home";
      renderHomeView();
    });
  }

  function handleSubmitAnswer() {
    const qz = state.quiz;
    const q = qz.unit.questions[qz.currentIndex];
    const boss = getBossInfo(qz.unit);
    const hero = getCurrentHero();
    const userVal = collectCurrentInput(q);
    qz.draftValue = userVal;

    const evalRes = evaluateQuestion(q, userVal);
    if (evalRes.empty) {
      renderQuizView("請先填寫或選擇答案再發動攻擊喔！");
      return;
    }

    const formattedUserAns = formatUserAnswerForLog(q, userVal);
    const stdAns = getStandardAnswerDisplay(q);

    if (qz.attemptNumber === 1) {
      qz.attempt1LogStr = formattedUserAns;
      if (evalRes.allCorrect) {
        const earned = 1;
        const dmg = Math.round(earned * HP_PER_MARK);
        qz.prevBossHp = qz.bossHp;
        qz.totalScore = round1(qz.totalScore + earned);
        qz.bossHp = Math.max(0, qz.bossHp - dmg);
        qz.lastDamageDealt = dmg;
        qz.justHitBoss = true;
        qz.lastEarned = earned;
        qz.lastOutcome = "correct_1";
        qz.phase = "resolved";
        qz.combo += 1;
        qz.maxCombo = Math.max(qz.maxCombo, qz.combo);
        qz.firstTryCorrectCount += 1;
        qz.battleLog = `💥 ${hero.name}施展「${hero.skillName}」暴擊命中！「${boss.name}」受到 -${dmg} HP 傷害！（剩餘 ${qz.bossHp} HP）`;

        qz.details.push({
          qId: q.id, qNum: q.qNum, attempt1Answer: formattedUserAns, attempt2Answer: "—",
          standardAnswer: stdAns, outcome: "correct_1", outcomeLabel: "一次答對", earned: earned
        });

        renderQuizView();
        window.GameFX.playCorrectFirst(hero);
      } else {
        qz.attemptNumber = 2;
        qz.phase = "hint_retry";
        qz.combo = 0;
        qz.lastDamageDealt = 0;
        qz.slotFeedback = evalRes.slotCorrect || null;
        qz.battleLog = `🛡️ 「${boss.name}」張開護盾擋下了攻擊！快看下方提示，再發動二次攻擊！`;
        if (q.type === "mc" || q.type === "pill_choice" || q.type === "compare_choice") qz.draftValue = "";
        renderQuizView();
        window.GameFX.playHintPrompt(hero);
      }
    } else {
      if (evalRes.allCorrect) {
        const ratio2 = window.MATH_GAME_DATA.secondAttemptRatio || 0.6;
        const earned = round1(1 * ratio2);
        const dmg = Math.round(earned * HP_PER_MARK);
        qz.prevBossHp = qz.bossHp;
        qz.totalScore = round1(qz.totalScore + earned);
        qz.bossHp = Math.max(0, qz.bossHp - dmg);
        qz.lastDamageDealt = dmg;
        qz.justHitBoss = true;
        qz.lastEarned = earned;
        qz.lastOutcome = "correct_2";
        qz.phase = "resolved";
        qz.secondTryCorrectCount += 1;
        qz.battleLog = `⚡ ${hero.name}破防追擊命中！「${boss.name}」受到 -${dmg} HP 傷害！（剩餘 ${qz.bossHp} HP）`;

        qz.details.push({
          qId: q.id, qNum: q.qNum, attempt1Answer: qz.attempt1LogStr, attempt2Answer: formattedUserAns,
          standardAnswer: stdAns, outcome: "correct_2", outcomeLabel: "提示後答對", earned: earned
        });

        renderQuizView();
        window.GameFX.playCorrectSecond(hero);
      } else {
        qz.lastDamageDealt = 0;
        qz.lastEarned = 0;
        qz.lastOutcome = "revealed";
        qz.phase = "resolved";
        qz.battleLog = `🛡️ 攻擊被擋下（0 HP）！系統已顯示正確答案與詳解，學起來下次擊破它！`;

        qz.details.push({
          qId: q.id, qNum: q.qNum, attempt1Answer: qz.attempt1LogStr, attempt2Answer: formattedUserAns,
          standardAnswer: stdAns, outcome: "wrong_both", outcomeLabel: "兩次皆錯", earned: 0
        });

        renderQuizView();
        window.GameFX.playRevealAnswer(hero);
      }
    }
  }

  async function handleNextQuestion() {
    const qz = state.quiz;
    const questions = qz.unit.questions;
    if (qz.currentIndex < questions.length - 1) {
      qz.currentIndex += 1;
      qz.attemptNumber = 1;
      qz.phase = "answering";
      qz.lastOutcome = null;
      qz.lastEarned = 0;
      qz.attempt1LogStr = "";
      qz.slotFeedback = null;
      qz.draftValue = null;
      renderQuizView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      await finishUnitQuiz();
    }
  }

  async function finishUnitQuiz() {
    const qz = state.quiz;
    const unit = qz.unit;
    const durationSec = Math.max(1, Math.round((Date.now() - qz.startedAtMs) / 1000));

    if (!isTeacherAdmin()) {
      const res = await window.MathGameAPI.saveProgress({
        studentId: state.student.studentId, studentName: state.student.name,
        className: state.student.className, classNo: state.student.classNo,
        gradeGroup: state.student.gradeGroup, unitId: unit.id,
        isCompleted: true, completionPct: 100, score: qz.totalScore, maxScore: unit.maxScore,
        firstTryCorrect: qz.firstTryCorrectCount, secondTryCorrect: qz.secondTryCorrectCount,
        totalQuestions: unit.questions.length, durationSec: durationSec, details: qz.details
      });
      if (res && res.ok && res.progress) {
        res.progress._avatarId = state.selectedAvatarId;
        state.progress = res.progress;
        persistSession();
      }
    }

    state.view = "result";
    window.GameFX.playVictory();
    renderResultView(durationSec);
  }

  // =========================================================================
  // 畫面四：結算與逐題回答情況明細
  // =========================================================================
  function renderDetailsTableHtml(details) {
    if (!Array.isArray(details) || details.length === 0) return "";
    const rows = details.map(d => {
      const cls = d.outcome === "correct_1" ? "s-ok1" : (d.outcome === "correct_2" ? "s-ok2" : "s-miss");
      return `
        <tr>
          <td><strong>第 ${escapeHtml(d.qNum)} 題</strong></td>
          <td>${escapeHtml(d.attempt1Answer || "—")}</td>
          <td>${escapeHtml(d.attempt2Answer || "—")}</td>
          <td>${escapeHtml(d.standardAnswer || "—")}</td>
          <td><span class="status-tag ${cls}">${escapeHtml(d.outcomeLabel || d.outcome)}</span></td>
          <td><strong>${formatScore(d.earned)} 分</strong></td>
        </tr>`;
    }).join("");

    return `
      <div style="overflow-x:auto;text-align:left;margin-top:12px;">
        <table class="lb-table">
          <thead>
            <tr><th>題號</th><th>第 1 次回答</th><th>第 2 次回答 (看提示後)</th><th>標準答案</th><th>作答情況</th><th>得分</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  function renderResultView(durationSec) {
    const qz = state.quiz;
    const unit = qz.unit;
    const boss = getBossInfo(unit);
    const hero = getCurrentHero();
    const p = (state.progress && state.progress[unit.id]) || {};
    const pctScore = Math.round((qz.totalScore / unit.maxScore) * 100);
    const stars = pctScore >= 90 ? 3 : (pctScore >= 75 ? 2 : (pctScore >= 50 ? 1 : 0));
    const dmgDealt = qz.bossMaxHp - qz.bossHp;
    const mins = Math.floor(durationSec / 60);
    const secs = durationSec % 60;

    root.innerHTML = `
      <section class="question-card" style="text-align:center;">
        <div style="display:flex;justify-content:center;align-items:center;gap:18px;margin-bottom:10px;">
          <img class="hero-avatar-img" src="${escapeHtml(hero.img)}" alt="出戰角色" />
          <span style="font-size:1.6rem;font-weight:900;">⚔️</span>
          <img class="boss-avatar-img ${qz.bossHp <= 0 ? "boss-ko" : ""}" src="${escapeHtml(boss.img)}" alt="魔王" />
        </div>

        <div class="student-pill">單元 ${unit.order} ・ ${escapeHtml(unit.title)}</div>
        <h1 style="margin:6px 0;font-size:clamp(1.4rem,2.3vw,1.8rem);">
          ${qz.bossHp <= 0 ? `🏆 完美擊破魔王「${escapeHtml(boss.name)}」(K.O.)！` : `⚔️ 成功擊退魔王「${escapeHtml(boss.name)}」！`}
        </h1>
        <div style="font-size:2.2rem;margin:4px 0;">${renderStarsHtml(stars)}</div>

        <div class="hero-stats" style="justify-content:center;margin:14px 0 18px;">
          <div class="stat-chip"><div class="stat-val">${formatScore(qz.totalScore)} / ${unit.maxScore}</div><div class="stat-lbl">本次得分 (${pctScore}%)</div></div>
          <div class="stat-chip"><div class="stat-val">-${dmgDealt} HP</div><div class="stat-lbl">魔王剩餘 ${qz.bossHp} HP</div></div>
          <div class="stat-chip"><div class="stat-val">${qz.firstTryCorrectCount} 題</div><div class="stat-lbl">一次暴擊 (+1分)</div></div>
          <div class="stat-chip"><div class="stat-val">${qz.secondTryCorrectCount} 題</div><div class="stat-lbl">提示後破防 (+0.6分)</div></div>
          <div class="stat-chip"><div class="stat-val">${mins}分${secs}秒</div><div class="stat-lbl">作答用時</div></div>
        </div>

        <div class="demo-box" style="margin-bottom:18px;">
          ${isTeacherAdmin()
            ? "👩‍🏫 老師巡關試玩完成（試玩成績不會寫入學生成績冊）。"
            : `📊 作答情況已完整紀錄！本單元<strong>首次成績：${formatScore(p.firstScore)} / ${unit.maxScore} 分</strong> ・ <strong>歷史最高分：${formatScore(p.bestScore)} / ${unit.maxScore} 分</strong>（共完成 ${p.attempts || 1} 次）`}
        </div>

        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:22px;">
          <button type="button" class="btn btn-primary btn-lg" id="btn-replay-unit">🔄 再次挑戰刷滿分</button>
          ${isTeacherAdmin()
            ? `<button type="button" class="btn btn-secondary btn-lg" id="btn-back-admin-res">👩‍🏫 返回老師管理後台</button>`
            : `<button type="button" class="btn btn-secondary btn-lg" id="btn-result-lb">🏆 查看本單元排行榜</button>`}
          <button type="button" class="btn btn-ghost btn-lg" id="btn-back-home">🗺️ 返回自學地圖</button>
        </div>

        <div style="border-top:2px solid var(--border-card);padding-top:16px;text-align:left;">
          <h3 style="margin:0 0 6px;">📋 本次逐題回答情況明細</h3>
          ${renderDetailsTableHtml(qz.details)}
        </div>
      </section>
    `;

    document.getElementById("btn-replay-unit").addEventListener("click", () => startUnitQuiz(unit.id));
    const btnLb = document.getElementById("btn-result-lb");
    if (btnLb) btnLb.addEventListener("click", () => openLeaderboard(unit.id));
    const btnAdm = document.getElementById("btn-back-admin-res");
    if (btnAdm) btnAdm.addEventListener("click", () => openAdminDashboard());
    document.getElementById("btn-back-home").addEventListener("click", () => { state.view = "home"; renderHomeView(); });
  }

  // =========================================================================
  // 畫面五：個人作答情況紀錄頁
  // =========================================================================
  async function openRecordsView() {
    state.view = "records";
    state.recordsView.loading = true;
    renderRecordsView();
    try {
      const res = await window.MathGameAPI.getMyRecords(state.student.studentId);
      state.recordsView.list = (res && res.records) || [];
    } catch (e) {
      state.recordsView.list = [];
    }
    state.recordsView.loading = false;
    renderRecordsView();
  }

  function renderRecordsView() {
    updateNavVisibility();
    const list = state.recordsView.list;
    const unitsMap = {};
    window.MATH_GAME_DATA.units.forEach(u => { unitsMap[u.id] = u; });

    let contentHtml = "";
    if (state.recordsView.loading) {
      contentHtml = `<div style="text-align:center;padding:36px;font-weight:800;">⏳ 正在讀取你的作答紀錄...</div>`;
    } else if (list.length === 0) {
      contentHtml = `<div class="demo-box" style="text-align:center;padding:28px;">目前尚無作答紀錄，快去挑戰任一單元吧！</div>`;
    } else {
      contentHtml = list.map((rec, idx) => {
        const u = unitsMap[rec.unitId] || { title: rec.unitId };
        const timeStr = new Date(rec.timestamp).toLocaleString("zh-HK");
        return `
          <div style="border:2px solid var(--border-card);border-radius:16px;padding:14px 16px;margin-bottom:14px;background:var(--bg-card-alt);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <div>
                <strong>${escapeHtml(u.title)}</strong>
                <span class="student-pill" style="margin-left:8px;">${rec.isCompleted ? "已完成 (100%)" : "中途暫存 (" + rec.completionPct + "%)"}</span>
                <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(timeStr)} ・ 用時 ${rec.durationSec} 秒</div>
              </div>
              <div style="font-size:1.1rem;font-weight:900;color:var(--accent);">
                得分：${formatScore(rec.score)} / ${rec.maxScore} 分
                <span style="font-size:0.82rem;color:var(--text-muted);">（一次對 ${rec.firstTryCorrect} 題 / 提示後對 ${rec.secondTryCorrect} 題）</span>
              </div>
            </div>
            ${Array.isArray(rec.details) && rec.details.length > 0 ? `
              <details style="margin-top:10px;" ${idx === 0 ? "open" : ""}>
                <summary style="cursor:pointer;font-weight:800;color:var(--accent);">展開查看逐題回答內容（共 ${rec.details.length} 題）</summary>
                ${renderDetailsTableHtml(rec.details)}
              </details>` : ""}
          </div>`;
      }).join("");
    }

    root.innerHTML = `
      <section class="leaderboard-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <div>
            <div class="student-pill">${escapeHtml(state.student.name)} ・ 自學歷程回顧</div>
            <h2 style="margin:4px 0 0;">📋 我的作答情況紀錄</h2>
          </div>
          <button type="button" class="btn btn-ghost" id="btn-rec-back-home">⬅️ 返回自學地圖</button>
        </div>
        ${contentHtml}
      </section>
    `;

    document.getElementById("btn-rec-back-home").addEventListener("click", () => { state.view = "home"; renderHomeView(); });
  }

  // =========================================================================
  // 畫面六：排行榜（顯示每位學生的自選角色頭像！）
  // =========================================================================
  async function openLeaderboard(scope = "overall") {
    state.view = "leaderboard";
    state.leaderboard.scope = scope;
    state.leaderboard.loading = true;
    renderLeaderboardView();

    try {
      const res = await window.MathGameAPI.getLeaderboard({
        scope: state.leaderboard.scope,
        gradeGroup: state.student.gradeGroup || "初小",
        classFilter: state.leaderboard.classFilter,
        studentId: state.student.studentId
      });
      state.leaderboard.data = res;
    } catch (err) {
      state.leaderboard.data = { ok: false, error: err.message };
    }
    state.leaderboard.loading = false;
    renderLeaderboardView();
  }

  function renderLeaderboardView() {
    updateNavVisibility();
    const lb = state.leaderboard;
    const availUnits = window.MATH_GAME_DATA.units.filter(u => u.status === "available");

    const scopeTabs = [
      { id: "overall", label: "🌟 總分榮譽榜" },
      ...availUnits.map(u => ({ id: u.id, label: `單元 ${u.order}：${u.title} (滿分 ${u.maxScore})` }))
    ];

    const tabsHtml = scopeTabs.map(t => `
      <button type="button" class="btn ${lb.scope === t.id ? "btn-primary" : "btn-ghost"}" data-lb-scope="${t.id}">
        ${escapeHtml(t.label)}
      </button>`).join("");

    const classes = ["ALL", "3A", "3B", "3C", "3D"];
    const classOptions = classes.map(c =>
      `<option value="${c}" ${lb.classFilter === c ? "selected" : ""}>${c === "ALL" ? "全部班別" : c + " 班"}</option>`
    ).join("");

    let bodyHtml = "";
    if (lb.loading) {
      bodyHtml = `<div style="text-align:center;padding:40px;font-weight:800;">⏳ 正在載入排行榜...</div>`;
    } else if (!lb.data || !lb.data.ok) {
      bodyHtml = `<div class="feedback-card reveal">無法讀取排行榜：${escapeHtml(lb.data && lb.data.error || "未知錯誤")}</div>`;
    } else {
      const top10 = lb.data.top10 || [];
      const myRank = lb.data.myRank;
      const rowsHtml = top10.length === 0
        ? `<tr><td colspan="5" style="text-align:center;padding:28px;color:var(--text-muted);">目前尚未有同學完成此單元，快來搶佔榜首吧！</td></tr>`
        : top10.map(item => {
            const rCls = item.rank <= 3 ? `rank-${item.rank}` : "";
            const medal = item.rank === 1 ? "🥇" : (item.rank === 2 ? "🥈" : (item.rank === 3 ? "🥉" : item.rank));
            const avSrc = resolveAvatarThumbById(item.avatarId, state.theme);
            return `
              <tr>
                <td><span class="lb-rank-pill ${rCls}">${medal}</span></td>
                <td><img class="lb-hero-mini" src="${escapeHtml(avSrc)}" alt="角色" /><strong>${escapeHtml(item.name)}</strong></td>
                <td>${escapeHtml(item.className || "—")}</td>
                <td>⭐ ${item.stars}（一次答對率 ${item.accuracyPct}%）</td>
                <td style="font-size:1.08rem;color:var(--accent);font-weight:900;">${formatScore(item.score)} 分</td>
              </tr>`;
          }).join("");

      const isPreviewUser = Boolean(state.student && state.student.isPreview);
      const myRankHtml = isTeacherAdmin()
        ? ""
        : (isPreviewUser
            ? `<div class="my-rank-bar" id="my-rank-banner"><div>🔍 目前為預覽測試戶口，此戶口成績不會納入排行榜排名。</div></div>`
            : (myRank
                ? `<div class="my-rank-bar" id="my-rank-banner">
                    <div>🙋 你的目前排名：<strong>第 ${myRank.rank} 名</strong>（最高分：${formatScore(myRank.score)} 分 ・ 一次答對率 ${myRank.accuracyPct}%）</div>
                    <div>${myRank.rank === 1 ? "👑 你目前榮登榜首！" : `💪 距離上一名只差 ${formatScore(myRank.gapToNext)} 分，再次挑戰即可追上！`}</div>
                  </div>`
                : `<div class="my-rank-bar" id="my-rank-banner"><div>🙋 你尚未完成此榜單單元，快去擊倒魔王登上排行榜吧！</div></div>`));

      bodyHtml = `
        <div style="overflow-x:auto;">
          <table class="lb-table">
            <thead><tr><th>名次</th><th>同學</th><th>班別</th><th>星章與一次答對率</th><th>最高得分</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        ${myRankHtml}`;
    }

    root.innerHTML = `
      <section class="leaderboard-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <div class="student-pill">${escapeHtml(state.student.gradeGroup || "初小")}組 ・ Top 10 榮譽榜</div>
            <h2 style="margin:4px 0 0;">🏆 自學闖關排行榜</h2>
          </div>
          <button type="button" class="btn btn-ghost" id="btn-lb-back-home">⬅️ 返回地圖</button>
        </div>

        <div class="lb-controls">
          <div class="lb-tabs">${tabsHtml}</div>
          <div class="filter-item">
            <span class="filter-label">班別篩選：</span>
            <select id="lb-class-filter" class="select-inline" aria-label="排行榜班別篩選">
              ${classOptions}
            </select>
          </div>
        </div>
        ${bodyHtml}
      </section>
    `;

    document.getElementById("btn-lb-back-home").addEventListener("click", () => { state.view = "home"; renderHomeView(); });
    root.querySelectorAll("[data-lb-scope]").forEach(btn => {
      btn.addEventListener("click", () => openLeaderboard(btn.getAttribute("data-lb-scope")));
    });
    document.getElementById("lb-class-filter").addEventListener("change", (e) => {
      state.leaderboard.classFilter = e.target.value;
      openLeaderboard(state.leaderboard.scope);
    });
  }

  // 全域導覽綁定
  if (btnChangeAvatarNav) {
    btnChangeAvatarNav.addEventListener("click", () => {
      if (state.student && !isTeacherAdmin()) openAvatarSelectionView(false);
    });
  }

  btnSound.addEventListener("click", () => {
    const muted = window.GameFX.toggleMute();
    btnSound.textContent = muted ? "🔇 靜音" : "🔊 音效";
  });

  btnRecordsNav.addEventListener("click", () => {
    if (state.student && !isTeacherAdmin()) openRecordsView();
  });

  btnLbNav.addEventListener("click", () => {
    if (state.student && !isTeacherAdmin()) openLeaderboard("overall");
  });

  brandHome.addEventListener("click", () => {
    if (!state.student) return;
    if (isTeacherAdmin()) {
      openAdminDashboard();
    } else {
      state.view = "home";
      renderHomeView();
    }
  });

  btnLogout.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    state.student = null;
    state.selectedAvatarId = null;
    state.adminAuth = null;
    state.progress = {};
    state.quiz = null;
    state.view = "login";
    renderLoginView();
  });

  (function init() {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.student) {
          state.student = parsed.student;
          if (state.student.isAdmin && parsed.adminAuth) {
            state.adminAuth = parsed.adminAuth;
            openAdminDashboard();
            return;
          }
          state.progress = parsed.progress || {};
          state.selectedAvatarId = parsed.selectedAvatarId || state.progress._avatarId || null;
          applyLockedTheme(resolveLockedTheme(state.student));
          if (!state.selectedAvatarId) {
            openAvatarSelectionView(true);
          } else {
            state.view = "home";
            renderHomeView();
          }
          return;
        }
      }
    } catch (e) {}
    renderLoginView();
  })();
})();
