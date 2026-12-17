// Google Apps Script API 與本地模擬沙盒雙模同步層 (v5：100% 綁定 P3 student id&pw.xlsx 真實名單，無任何假班別或示範假學生)

(function() {
  // 升級獨立儲存鍵，徹底清除舊版任何 5A 或 NPC 示範緩存資料
  const STORAGE_KEY_SUMMARY = "math_p3_real_summary_v5";
  const STORAGE_KEY_RECORDS = "math_p3_real_records_v5";
  const STORAGE_KEY_QLOGS   = "math_p3_real_qlogs_v5";

  // 本地老師 Admin 帳號（正式上線連接 Google Sheet 後，由私人 Google Sheet 內 Admins 工作表驗證）
  const LOCAL_ADMIN_ACCOUNTS = [
    { admin_id: "admin", password: "123", teacher_name: "數學科老師（Admin）" },
    { admin_id: "teacher_admin", password: "math2026", teacher_name: "數學科老師" }
  ];

  // 5 個專用預覽測試戶口（可供老師、嘉賓或試玩測試，絕不納入排行榜，亦不計入 102 位真實學生名單統計）
  const PREVIEW_ACCOUNTS = [
    { student_id: "preview1", password: "p3demo1", student_name: "預覽測試員 1", class_name: "預覽", class_no: "01", grade_group: "初小" },
    { student_id: "preview2", password: "p3demo2", student_name: "預覽測試員 2", class_name: "預覽", class_no: "02", grade_group: "初小" },
    { student_id: "preview3", password: "p3demo3", student_name: "預覽測試員 3", class_name: "預覽", class_no: "03", grade_group: "初小" },
    { student_id: "preview4", password: "p3demo4", student_name: "預覽測試員 4", class_name: "預覽", class_no: "04", grade_group: "初小" },
    { student_id: "preview5", password: "p3demo5", student_name: "預覽測試員 5", class_name: "預覽", class_no: "05", grade_group: "初小" }
  ];
  const PREVIEW_ID_SET = new Set(PREVIEW_ACCOUNTS.map(a => a.student_id.toLowerCase()));

  function isPreviewAccountId(id) {
    return PREVIEW_ID_SET.has(String(id || "").trim().toLowerCase());
  }

  function resolveGradeGroup(className, rawGroup) {
    const cls = String(className || "").trim();
    const m = cls.match(/^([1-6])/);
    if (m) return Number(m[1]) >= 4 ? "高小" : "初小";
    return String(rawGroup || "").trim() === "高小" ? "高小" : "初小";
  }

  function isCloudMode() {
    const url = (window.MATH_GAME_CONFIG && window.MATH_GAME_CONFIG.GAS_WEB_APP_URL || "").trim();
    return url.startsWith("https://script.google.com/");
  }

  async function callGas(payload) {
    const url = window.MATH_GAME_CONFIG.GAS_WEB_APP_URL.trim();
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("網路連線異常 (" + res.status + ")");
    return await res.json();
  }

  function getLocalSummaryStore() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY_SUMMARY) || "{}"); }
    catch (e) { return {}; }
  }

  function saveLocalSummaryStore(store) {
    localStorage.setItem(STORAGE_KEY_SUMMARY, JSON.stringify(store));
  }

  function getLocalRecords() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY_RECORDS) || "[]"); }
    catch (e) { return []; }
  }

  function getLocalQuestionLogs() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY_QLOGS) || "[]"); }
    catch (e) { return []; }
  }

  function appendLocalRecordAndQLogs(rec, details) {
    const recs = getLocalRecords();
    recs.push(rec);
    localStorage.setItem(STORAGE_KEY_RECORDS, JSON.stringify(recs));

    if (Array.isArray(details) && details.length > 0) {
      const qlogs = getLocalQuestionLogs();
      details.forEach(d => {
        qlogs.push({
          timestamp: rec.timestamp,
          studentId: rec.studentId,
          studentName: rec.studentName,
          className: rec.className,
          unitId: rec.unitId,
          qNum: d.qNum || d.qId || "",
          attempt1Answer: d.attempt1Answer != null ? d.attempt1Answer : "",
          attempt2Answer: d.attempt2Answer != null ? d.attempt2Answer : "—",
          standardAnswer: d.standardAnswer != null ? d.standardAnswer : "",
          outcomeLabel: d.outcomeLabel || "",
          earned: d.earned || 0
        });
      });
      localStorage.setItem(STORAGE_KEY_QLOGS, JSON.stringify(qlogs));
    }
  }

  // 所有學生名單 100% 來自 P3 student id&pw.xlsx（本地由受 .gitignore 保護之 local_dev_students.js 載入）
  function getOfficialLocalStudentRoster() {
    return Array.isArray(window.__LOCAL_DEV_STUDENTS__) ? window.__LOCAL_DEV_STUDENTS__ : [];
  }

  function calcStars(score, maxScore) {
    const pct = (score / Math.max(1, maxScore)) * 100;
    if (pct >= 90) return 3;
    if (pct >= 75) return 2;
    if (pct >= 50) return 1;
    return 0;
  }

  function round1(n) { return Math.round(n * 10) / 10; }

  window.MathGameAPI = {
    isCloudMode: isCloudMode,
    resolveGradeGroup: resolveGradeGroup,

    hasLocalPrivateRoster: function() {
      return getOfficialLocalStudentRoster().length > 0;
    },

    getLocalRosterCount: function() {
      return getOfficialLocalStudentRoster().length;
    },

    async login(studentId, password) {
      if (isCloudMode()) {
        return await callGas({ action: "login", studentId, password });
      }

      const inputId = String(studentId || "").trim().toLowerCase();
      const inputPw = String(password || "").trim();
      if (!inputId || !inputPw) return { ok: false, error: "請輸入登入 ID 和密碼！" };

      // 1. 檢查是否為老師 Admin 帳號
      const foundAdmin = LOCAL_ADMIN_ACCOUNTS.find(
        a => String(a.admin_id).trim().toLowerCase() === inputId && String(a.password).trim() === inputPw
      );
      if (foundAdmin) {
        return {
          ok: true,
          isAdmin: true,
          student: {
            studentId: foundAdmin.admin_id,
            name: foundAdmin.teacher_name,
            role: "admin",
            isAdmin: true
          },
          progress: {}
        };
      }

      // 2. 檢查是否為 5 個專用預覽測試戶口（不會納入排行榜）
      const foundPreview = PREVIEW_ACCOUNTS.find(
        p => p.student_id.toLowerCase() === inputId && p.password === inputPw
      );
      if (foundPreview) {
        const student = {
          studentId: foundPreview.student_id,
          name: foundPreview.student_name,
          className: foundPreview.class_name,
          classNo: foundPreview.class_no,
          gradeGroup: "初小",
          role: "student",
          isAdmin: false,
          isPreview: true
        };
        const store = getLocalSummaryStore();
        const entry = store[inputId];
        const progress = (entry && entry.progress) ? entry.progress : {};
        return { ok: true, isAdmin: false, isPreview: true, student, progress };
      }

      // 3. 嚴格根據 P3 student id&pw.xlsx 名單驗證學生登入
      const roster = getOfficialLocalStudentRoster();
      if (roster.length === 0) {
        return { ok: false, error: "尚未設定雲端 Google Sheet 網址 (GAS_WEB_APP_URL)，請先完成後端串接。" };
      }

      const found = roster.find(
        s => String(s.student_id).trim().toLowerCase() === inputId && String(s.password).trim() === inputPw
      );
      if (!found) {
        return { ok: false, error: "登入ID 或密碼不正確，請重新輸入！" };
      }

      const cls = String(found.class_name || "").trim();
      const student = {
        studentId: String(found.student_id).trim(),
        name: String(found.student_name).trim(),
        className: cls,
        classNo: String(found.class_no || "").trim(),
        gradeGroup: resolveGradeGroup(cls, found.grade_group),
        role: "student",
        isAdmin: false
      };

      const store = getLocalSummaryStore();
      const entry = store[inputId];
      const progress = (entry && entry.progress) ? entry.progress : {};
      return { ok: true, isAdmin: false, student, progress };
    },

    async adminGetDashboard(adminId, adminPassword) {
      if (isCloudMode()) {
        return await callGas({ action: "adminGetDashboard", adminId, adminPassword });
      }

      const inputId = String(adminId || "").trim().toLowerCase();
      const inputPw = String(adminPassword || "").trim();
      const okAdmin = LOCAL_ADMIN_ACCOUNTS.find(
        a => a.admin_id.toLowerCase() === inputId && a.password === inputPw
      );
      if (!okAdmin) {
        return { ok: false, error: "管理員權限驗證失敗" };
      }

      const store = getLocalSummaryStore();
      const officialAccounts = getOfficialLocalStudentRoster();
      const validIds = new Set();
      const roster = [];

      // 只顯示 P3 student id&pw.xlsx 正式名單內的學生（絕不混入 5A 或任何虛擬假學生）
      officialAccounts.forEach(acc => {
        const sid = String(acc.student_id).trim();
        const key = sid.toLowerCase();
        if (validIds.has(key)) return;
        validIds.add(key);

        const cls = String(acc.class_name || "").trim();
        const sumEntry = store[key] || { progress: {} };
        const pMap = sumEntry.progress || {};

        let totalBest = 0, totalStars = 0, accSum = 0, count = 0;
        Object.keys(pMap).forEach(uid => {
          if (uid.startsWith("_")) return;
          const u = pMap[uid];
          if (u) {
            totalBest += Number(u.bestScore || 0);
            totalStars += Number(u.stars || 0);
            if (u.attempts > 0) {
              accSum += Number(u.bestAccuracyPct || 0);
              count++;
            }
          }
        });

        roster.push({
          studentId: sid,
          name: String(acc.student_name || sid).trim(),
          className: cls,
          classNo: String(acc.class_no || "").trim(),
          gradeGroup: resolveGradeGroup(cls, acc.grade_group),
          totalBestScore: round1(totalBest),
          totalStars: totalStars,
          overallAccuracyPct: count > 0 ? Math.round(accSum / count) : 0,
          progress: pMap
        });
      });

      roster.sort((a, b) => {
        if (a.className !== b.className) return a.className.localeCompare(b.className);
        return Number(a.classNo || 999) - Number(b.classNo || 999);
      });

      const validRecords = getLocalRecords()
        .filter(r => validIds.has(String(r.studentId || "").trim().toLowerCase()))
        .reverse();
      const validQLogs = getLocalQuestionLogs()
        .filter(q => validIds.has(String(q.studentId || "").trim().toLowerCase()))
        .reverse();

      return {
        ok: true,
        roster: roster,
        records: validRecords,
        questionLogs: validQLogs
      };
    },

    async saveAvatar(studentId, avatarId, studentMeta = {}) {
      if (isCloudMode()) {
        return await callGas({ action: "saveAvatar", studentId, avatarId });
      }
      const key = String(studentId || "").trim().toLowerCase();
      const store = getLocalSummaryStore();
      const cls = studentMeta.className || "";
      const existing = store[key] || {
        studentId: studentId,
        name: studentMeta.name || studentId,
        className: cls,
        classNo: studentMeta.classNo || "",
        gradeGroup: resolveGradeGroup(cls, studentMeta.gradeGroup),
        progress: {}
      };
      existing.progress = existing.progress || {};
      existing.progress._avatarId = avatarId;
      store[key] = existing;
      saveLocalSummaryStore(store);
      return { ok: true, avatarId, progress: existing.progress };
    },

    async saveProgress(payload) {
      if (isCloudMode()) {
        return await callGas(Object.assign({ action: "saveProgress" }, payload));
      }

      const key = String(payload.studentId || "").trim().toLowerCase();
      const store = getLocalSummaryStore();
      const cls = payload.className || "";
      const existing = store[key] || {
        studentId: payload.studentId,
        name: payload.studentName || payload.studentId,
        className: cls,
        classNo: payload.classNo || "",
        gradeGroup: resolveGradeGroup(cls, payload.gradeGroup),
        progress: {}
      };

      const unitId = payload.unitId;
      const maxScore = Number(payload.maxScore || 18);
      const score = round1(Number(payload.score || 0));
      const completionPct = Math.min(100, Math.max(0, Number(payload.completionPct || 0)));
      const isCompleted = Boolean(payload.isCompleted);
      const firstTryCorrect = Number(payload.firstTryCorrect || 0);
      const secondTryCorrect = Number(payload.secondTryCorrect || 0);
      const totalQuestions = Math.max(1, Number(payload.totalQuestions || 1));
      const accuracyPct = Math.round((firstTryCorrect / totalQuestions) * 100);
      const durationSec = Number(payload.durationSec || 0);
      const details = Array.isArray(payload.details) ? payload.details : [];
      const nowIso = new Date().toISOString();

      appendLocalRecordAndQLogs({
        timestamp: nowIso, studentId: payload.studentId, studentName: existing.name,
        className: existing.className, unitId: unitId, isCompleted: isCompleted,
        completionPct: completionPct, score: score, maxScore: maxScore,
        firstTryCorrect: firstTryCorrect, secondTryCorrect: secondTryCorrect,
        totalQuestions: totalQuestions, durationSec: durationSec, details: details
      }, details);

      const prev = existing.progress[unitId] || {
        completionPct: 0, firstScore: null, bestScore: 0, maxScore: maxScore,
        attempts: 0, bestAccuracyPct: 0, bestDurationSec: 999999, stars: 0
      };

      prev.completionPct = Math.max(prev.completionPct || 0, completionPct);
      prev.maxScore = maxScore;

      if (isCompleted) {
        prev.attempts = (prev.attempts || 0) + 1;
        if (prev.firstScore === null || prev.firstScore === undefined) prev.firstScore = score;
        if (score > (prev.bestScore || 0) || (score === prev.bestScore && accuracyPct > (prev.bestAccuracyPct || 0))) {
          prev.bestScore = score;
          prev.bestAccuracyPct = accuracyPct;
          prev.bestDurationSec = durationSec;
        } else if (prev.attempts === 1) {
          prev.bestScore = score;
          prev.bestAccuracyPct = accuracyPct;
          prev.bestDurationSec = durationSec;
        }
        prev.stars = Math.max(prev.stars || 0, calcStars(prev.bestScore, maxScore));
        prev.lastScore = score;
      } else {
        prev.draftScore = score;
      }
      prev.updatedAt = nowIso;

      existing.progress[unitId] = prev;
      store[key] = existing;
      saveLocalSummaryStore(store);

      return { ok: true, progress: existing.progress };
    },

    async getMyRecords(studentId) {
      if (isCloudMode()) return await callGas({ action: "getMyRecords", studentId });
      const target = String(studentId || "").trim().toLowerCase();
      const all = getLocalRecords();
      const mine = all.filter(r => String(r.studentId || "").trim().toLowerCase() === target).reverse();
      return { ok: true, records: mine };
    },

    async getLeaderboard({ scope = "overall", gradeGroup = "初小", classFilter = "ALL", studentId = "" }) {
      if (isCloudMode()) {
        return await callGas({ action: "getLeaderboard", scope, gradeGroup, classFilter, studentId });
      }

      const validIds = new Set(getOfficialLocalStudentRoster().map(s => String(s.student_id).trim().toLowerCase()));
      const store = getLocalSummaryStore();
      const entries = [];
      const reqLower = String(studentId || "").trim().toLowerCase();

      Object.keys(store).forEach(k => {
        if (isPreviewAccountId(k)) return;
        if (validIds.size > 0 && !validIds.has(k)) return;
        const row = store[k];
        if (row.isPreview || row.className === "預覽") return;
        const gGroup = resolveGradeGroup(row.className, row.gradeGroup);
        if (gradeGroup !== "ALL" && gGroup !== gradeGroup) return;
        if (classFilter !== "ALL" && (row.className || "") !== classFilter) return;

        const pMap = row.progress || {};
        let score = 0, stars = 0, accuracyPct = 0, durationSec = 999999;

        if (scope === "overall") {
          let accSum = 0, count = 0, durSum = 0;
          Object.keys(pMap).forEach(uid => {
            if (uid.startsWith("_")) return;
            const u = pMap[uid];
            if (u && u.attempts > 0) {
              score += Number(u.bestScore || 0);
              stars += Number(u.stars || 0);
              accSum += Number(u.bestAccuracyPct || 0);
              durSum += Number(u.bestDurationSec || 0);
              count++;
            }
          });
          if (count === 0) return;
          accuracyPct = Math.round(accSum / count);
          durationSec = durSum || 999999;
        } else {
          const u = pMap[scope];
          if (!u || !u.attempts) return;
          score = Number(u.bestScore || 0);
          stars = Number(u.stars || 0);
          accuracyPct = Number(u.bestAccuracyPct || 0);
          durationSec = Number(u.bestDurationSec || 999999);
        }

        entries.push({
          _sidLower: k, name: row.name, className: row.className,
          avatarId: String(pMap._avatarId || ""),
          score: round1(score), stars: stars, accuracyPct: accuracyPct, durationSec: durationSec
        });
      });

      entries.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.accuracyPct !== a.accuracyPct) return b.accuracyPct - a.accuracyPct;
        return a.durationSec - b.durationSec;
      });

      const top10 = [];
      let myRank = null;
      entries.forEach((e, idx) => {
        const rank = idx + 1;
        const pub = { rank: rank, name: e.name, className: e.className, avatarId: e.avatarId || "", score: e.score, stars: e.stars, accuracyPct: e.accuracyPct };
        if (idx < 10) top10.push(pub);
        if (reqLower && e._sidLower === reqLower) {
          const gapToNext = idx > 0 ? round1(entries[idx - 1].score - e.score) : 0;
          myRank = { rank: rank, score: e.score, stars: e.stars, accuracyPct: e.accuracyPct, gapToNext: gapToNext };
        }
      });

      return { ok: true, top10, myRank, totalParticipants: entries.length };
    }
  };
})();
