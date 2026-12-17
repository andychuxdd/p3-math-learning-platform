/**
 * 荃灣公立何傳耀紀念小學 — 數學科 三年級 網上自學平台 後端 (Google Apps Script v4)
 * -----------------------------------------------------------------------------------------
 * 自動建立並維護 5 張工作表：
 * 1. Admins       — 老師管理員帳密（admin_id, password, teacher_name），登入網站即可進入「老師教學管理後台」
 * 2. Students     — 學生登入帳密、班別與年級組別（P1–P3 初小 / P4–P6 高小，決定鎖定主題）
 * 3. Summary      — 全班各單元完成度(%)、首次成績、重玩最高分與排行榜統計（1分1題制）
 * 4. Records      — 每次闖關作答摘要
 * 5. QuestionLogs — 逐題回答情況明細（第 1 次回答、看提示後第 2 次回答、標準答案、結果與得分）
 */

const UNIT_IDS = ["unit1", "unit2", "unit3", "unit4", "unit5", "unit6", "unit7"];

// 5 個專用預覽測試戶口（免手動加入 Students 表亦可直接登入測試，且絕不納入排行榜或正式學生名冊統計）
const PREVIEW_ACCOUNTS = [
  { student_id: "preview1", password: "p3demo1", student_name: "預覽測試員 1", class_name: "預覽", class_no: "01", grade_group: "初小" },
  { student_id: "preview2", password: "p3demo2", student_name: "預覽測試員 2", class_name: "預覽", class_no: "02", grade_group: "初小" },
  { student_id: "preview3", password: "p3demo3", student_name: "預覽測試員 3", class_name: "預覽", class_no: "03", grade_group: "初小" },
  { student_id: "preview4", password: "p3demo4", student_name: "預覽測試員 4", class_name: "預覽", class_no: "04", grade_group: "初小" },
  { student_id: "preview5", password: "p3demo5", student_name: "預覽測試員 5", class_name: "預覽", class_no: "05", grade_group: "初小" }
];

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error("找不到綁定的 Google 試算表！請務必從試算表上方選單「擴充功能 → Apps Script」開啟，不要從獨立的 script.google.com 建立。");
  }

  // 0. Admins 工作表（老師管理員帳號）
  let shAdmins = ss.getSheetByName("Admins");
  if (!shAdmins) shAdmins = ss.insertSheet("Admins");
  const adminHeaders = ["admin_id", "password", "teacher_name"];
  if (shAdmins.getLastRow() === 0) {
    shAdmins.appendRow(adminHeaders);
    // 預設建立一組管理員帳號，請老師建立後自行在 Sheet 修改密碼
    shAdmins.appendRow(["teacher_admin", "math2026", "數學科老師"]);
    shAdmins.setFrozenRows(1);
    shAdmins.getRange(1, 1, 1, adminHeaders.length).setFontWeight("bold").setBackground("#e0e7ff");
  }

  // 1. Students 工作表
  let shStudents = ss.getSheetByName("Students");
  if (!shStudents) shStudents = ss.insertSheet("Students");
  const studentHeaders = ["student_id", "password", "student_name", "class_name", "class_no", "grade_group"];
  if (shStudents.getLastRow() === 0) {
    shStudents.appendRow(studentHeaders);
    shStudents.setFrozenRows(1);
    shStudents.getRange(1, 1, 1, studentHeaders.length).setFontWeight("bold").setBackground("#dcfce7");
  }

  // 2. Summary 工作表
  let shSummary = ss.getSheetByName("Summary");
  if (!shSummary) shSummary = ss.insertSheet("Summary");
  const summaryHeaders = [
    "student_id", "student_name", "class_name", "class_no", "grade_group",
    "total_best_score", "total_stars", "overall_accuracy_pct", "updated_at",
    "progress_json"
  ];
  for (let i = 0; i < UNIT_IDS.length; i++) {
    const uid = UNIT_IDS[i];
    summaryHeaders.push(uid + "_completion_pct", uid + "_first_score", uid + "_best_score", uid + "_attempts");
  }
  if (shSummary.getLastRow() === 0) {
    shSummary.appendRow(summaryHeaders);
    shSummary.setFrozenRows(1);
    shSummary.getRange(1, 1, 1, summaryHeaders.length).setFontWeight("bold").setBackground("#dbeafe");
  }

  // 3. Records 工作表
  let shRecords = ss.getSheetByName("Records");
  if (!shRecords) shRecords = ss.insertSheet("Records");
  const recordHeaders = [
    "timestamp", "student_id", "student_name", "class_name", "unit_id",
    "is_completed", "completion_pct", "score", "max_score",
    "first_try_correct", "second_try_correct", "total_questions",
    "duration_sec", "details_json"
  ];
  if (shRecords.getLastRow() === 0) {
    shRecords.appendRow(recordHeaders);
    shRecords.setFrozenRows(1);
    shRecords.getRange(1, 1, 1, recordHeaders.length).setFontWeight("bold").setBackground("#fef9c3");
  }

  // 4. QuestionLogs 工作表
  let shQLogs = ss.getSheetByName("QuestionLogs");
  if (!shQLogs) shQLogs = ss.insertSheet("QuestionLogs");
  const qLogHeaders = [
    "timestamp", "student_id", "student_name", "class_name", "unit_id",
    "question_num", "attempt1_answer", "attempt2_answer", "standard_answer",
    "outcome", "earned_score"
  ];
  if (shQLogs.getLastRow() === 0) {
    shQLogs.appendRow(qLogHeaders);
    shQLogs.setFrozenRows(1);
    shQLogs.getRange(1, 1, 1, qLogHeaders.length).setFontWeight("bold").setBackground("#fce7f3");
  }

  SpreadsheetApp.flush();
  Logger.log("✅ 初始化完成！已確認 5 張工作表：Admins、Students、Summary、Records、QuestionLogs");
}

function isPreviewAccountId(sid) {
  const key = String(sid || "").trim().toLowerCase();
  for (let i = 0; i < PREVIEW_ACCOUNTS.length; i++) {
    if (PREVIEW_ACCOUNTS[i].student_id.toLowerCase() === key) return true;
  }
  return false;
}

function findPreviewAccount(sid, pw, checkPassword) {
  const key = String(sid || "").trim().toLowerCase();
  const pwStr = String(pw || "").trim();
  for (let i = 0; i < PREVIEW_ACCOUNTS.length; i++) {
    const p = PREVIEW_ACCOUNTS[i];
    if (p.student_id.toLowerCase() === key && (!checkPassword || p.password === pwStr)) {
      return {
        studentId: p.student_id,
        name: p.student_name,
        className: p.class_name,
        classNo: p.class_no,
        gradeGroup: "初小",
        role: "student",
        isAdmin: false,
        isPreview: true
      };
    }
  }
  return null;
}

function doGet() {
  return jsonResponse({ ok: true, status: "Math RPG GAS API v3 Running" });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const action = body.action;

    if (action === "login") return handleLogin(body);
    if (action === "saveAvatar") return handleSaveAvatar(body);
    if (action === "saveProgress") return handleSaveProgress(body);
    if (action === "getLeaderboard") return handleGetLeaderboard(body);
    if (action === "getMyRecords") return handleGetMyRecords(body);
    if (action === "adminGetDashboard") return handleAdminGetDashboard(body);

    return jsonResponse({ ok: false, error: "未知的操作請求：" + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: "伺服器處理錯誤：" + err.message });
  }
}

function resolveGradeGroup(className, rawGroup) {
  const cls = String(className || "").trim();
  const m = cls.match(/^([1-6])/);
  if (m) return Number(m[1]) >= 4 ? "高小" : "初小";
  return String(rawGroup || "").trim() === "高小" ? "高小" : "初小";
}

function verifyAdminCredentials(ss, inputId, inputPw) {
  const shAdmins = ss.getSheetByName("Admins");
  if (!shAdmins || shAdmins.getLastRow() <= 1) return null;
  const data = shAdmins.getDataRange().getValues();
  const idLower = String(inputId || "").trim().toLowerCase();
  const pwStr = String(inputPw || "").trim();
  if (!idLower || !pwStr) return null;

  for (let i = 1; i < data.length; i++) {
    const aid = String(data[i][0] || "").trim();
    const apw = String(data[i][1] || "").trim();
    if (aid.toLowerCase() === idLower && apw === pwStr) {
      return {
        studentId: aid,
        name: String(data[i][2] || "數學科老師").trim(),
        role: "admin",
        isAdmin: true
      };
    }
  }
  return null;
}

function handleLogin(body) {
  const inputId = String(body.studentId || "").trim();
  const inputPw = String(body.password || "").trim();
  if (!inputId || !inputPw) {
    return jsonResponse({ ok: false, error: "請輸入登入 ID 和密碼" });
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. 先檢查是否為老師 Admin 帳號
  const adminUser = verifyAdminCredentials(ss, inputId, inputPw);
  if (adminUser) {
    return jsonResponse({ ok: true, isAdmin: true, student: adminUser, progress: {} });
  }

  // 2. 檢查是否為 5 個專用預覽測試戶口（不會納入排行榜）
  const previewUser = findPreviewAccount(inputId, inputPw, true);
  if (previewUser) {
    const previewProgress = getStudentProgressMap(ss, previewUser.studentId);
    return jsonResponse({ ok: true, isAdmin: false, isPreview: true, student: previewUser, progress: previewProgress });
  }

  // 3. 再檢查一般學生帳號
  const shStudents = ss.getSheetByName("Students");
  if (!shStudents) return jsonResponse({ ok: false, error: "尚未執行 setupSheets 初始化工作表" });

  const data = shStudents.getDataRange().getValues();
  let matched = null;
  const idLower = inputId.toLowerCase();
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const sid = String(row[0] || "").trim();
    const pw = String(row[1] || "").trim();
    if (sid.toLowerCase() === idLower && pw === inputPw) {
      const cls = String(row[3] || "").trim();
      matched = {
        studentId: sid,
        name: String(row[2] || sid).trim(),
        className: cls,
        classNo: String(row[4] || "").trim(),
        gradeGroup: resolveGradeGroup(cls, row[5]),
        role: "student",
        isAdmin: false
      };
      break;
    }
  }

  if (!matched) {
    return jsonResponse({ ok: false, error: "登入 ID 或密碼不正確，請重新檢查！" });
  }

  const progress = getStudentProgressMap(ss, matched.studentId);
  return jsonResponse({ ok: true, isAdmin: false, student: matched, progress: progress });
}

// 老師後台專用 API：每次請求皆在伺服器端重新驗證老師帳密，確保學生無法越權存取全班資料
function handleAdminGetDashboard(body) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const adminUser = verifyAdminCredentials(ss, body.adminId, body.adminPassword);
  if (!adminUser) {
    return jsonResponse({ ok: false, error: "管理員權限驗證失敗，請重新登入老師帳號！" });
  }

  // 1. 讀取全體學生名單（不回傳學生密碼）與整合 Summary 進度
  const shStudents = ss.getSheetByName("Students");
  const shSummary = ss.getSheetByName("Summary");
  const summaryMap = {};
  if (shSummary && shSummary.getLastRow() > 1) {
    const sData = shSummary.getDataRange().getValues();
    for (let i = 1; i < sData.length; i++) {
      const sidKey = String(sData[i][0] || "").trim().toLowerCase();
      let pJson = {};
      try { pJson = JSON.parse(sData[i][9] || "{}"); } catch (e) {}
      summaryMap[sidKey] = {
        totalBestScore: Number(sData[i][5] || 0),
        totalStars: Number(sData[i][6] || 0),
        overallAccuracyPct: Number(sData[i][7] || 0),
        updatedAt: sData[i][8] || "",
        progress: pJson
      };
    }
  }

  const roster = [];
  const seenIds = {};
  if (shStudents && shStudents.getLastRow() > 1) {
    const stData = shStudents.getDataRange().getValues();
    for (let i = 1; i < stData.length; i++) {
      const sid = String(stData[i][0] || "").trim();
      if (!sid || isPreviewAccountId(sid)) continue;
      const key = sid.toLowerCase();
      seenIds[key] = true;
      const cls = String(stData[i][3] || "").trim();
      const sumEntry = summaryMap[key] || { totalBestScore: 0, totalStars: 0, overallAccuracyPct: 0, updatedAt: "", progress: {} };
      roster.push({
        studentId: sid,
        name: String(stData[i][2] || sid).trim(),
        className: cls,
        classNo: String(stData[i][4] || "").trim(),
        gradeGroup: resolveGradeGroup(cls, stData[i][5]),
        totalBestScore: sumEntry.totalBestScore,
        totalStars: sumEntry.totalStars,
        overallAccuracyPct: sumEntry.overallAccuracyPct,
        updatedAt: sumEntry.updatedAt,
        progress: sumEntry.progress
      });
    }
  }

  // 2. 讀取最近作答摘要 Records（最多 500 筆）
  const records = [];
  const shRecords = ss.getSheetByName("Records");
  if (shRecords && shRecords.getLastRow() > 1) {
    const rData = shRecords.getDataRange().getValues();
    const startIdx = Math.max(1, rData.length - 500);
    for (let i = rData.length - 1; i >= startIdx; i--) {
      const r = rData[i];
      if (isPreviewAccountId(r[1])) continue;
      let details = [];
      try { details = JSON.parse(r[13] || "[]"); } catch (e) {}
      records.push({
        timestamp: r[0],
        studentId: String(r[1] || ""),
        studentName: String(r[2] || ""),
        className: String(r[3] || ""),
        unitId: String(r[4] || ""),
        isCompleted: r[5] === "YES",
        completionPct: Number(r[6] || 0),
        score: Number(r[7] || 0),
        maxScore: Number(r[8] || 0),
        firstTryCorrect: Number(r[9] || 0),
        secondTryCorrect: Number(r[10] || 0),
        totalQuestions: Number(r[11] || 0),
        durationSec: Number(r[12] || 0),
        details: details
      });
    }
  }

  // 3. 讀取逐題作答明細 QuestionLogs（供老師分析常錯題目與常見錯誤答案，最多 3000 筆）
  const questionLogs = [];
  const shQLogs = ss.getSheetByName("QuestionLogs");
  if (shQLogs && shQLogs.getLastRow() > 1) {
    const qData = shQLogs.getDataRange().getValues();
    const qStart = Math.max(1, qData.length - 3000);
    for (let i = qData.length - 1; i >= qStart; i--) {
      const q = qData[i];
      if (isPreviewAccountId(q[1])) continue;
      questionLogs.push({
        timestamp: q[0],
        studentId: String(q[1] || ""),
        studentName: String(q[2] || ""),
        className: String(q[3] || ""),
        unitId: String(q[4] || ""),
        qNum: String(q[5] || ""),
        attempt1Answer: String(q[6] || ""),
        attempt2Answer: String(q[7] || ""),
        standardAnswer: String(q[8] || ""),
        outcomeLabel: String(q[9] || ""),
        earned: Number(q[10] || 0)
      });
    }
  }

  return jsonResponse({
    ok: true,
    roster: roster,
    records: records,
    questionLogs: questionLogs
  });
}

function handleSaveAvatar(body) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const student = verifyStudentByIdOnly(ss, body.studentId);
    if (!student) return jsonResponse({ ok: false, error: "找不到學生帳號" });
    const avatarId = String(body.avatarId || "").trim();
    if (!avatarId) return jsonResponse({ ok: false, error: "缺少角色 ID" });

    let shSummary = ss.getSheetByName("Summary");
    if (!shSummary) { setupSheets(); shSummary = ss.getSheetByName("Summary"); }
    const sumData = shSummary.getDataRange().getValues();
    let rowIdx = -1;
    let progressMap = {};
    for (let i = 1; i < sumData.length; i++) {
      if (String(sumData[i][0]).trim().toLowerCase() === student.studentId.toLowerCase()) {
        rowIdx = i + 1;
        try { progressMap = JSON.parse(sumData[i][9] || "{}"); } catch (e) { progressMap = {}; }
        break;
      }
    }
    progressMap._avatarId = avatarId;
    const nowIso = new Date().toISOString();

    if (rowIdx === -1) {
      const rowValues = [
        student.studentId, student.name, student.className, student.classNo, student.gradeGroup,
        0, 0, 0, nowIso, JSON.stringify(progressMap)
      ];
      UNIT_IDS.forEach(function() { rowValues.push(0, "", 0, 0); });
      shSummary.appendRow(rowValues);
    } else {
      shSummary.getRange(rowIdx, 9, 1, 2).setValues([[nowIso, JSON.stringify(progressMap)]]);
    }
    return jsonResponse({ ok: true, avatarId: avatarId, progress: progressMap });
  } finally {
    lock.releaseLock();
  }
}

function handleSaveProgress(body) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const student = verifyStudentByIdOnly(ss, body.studentId);
    if (!student) return jsonResponse({ ok: false, error: "找不到學生帳號" });

    const unitId = String(body.unitId || "");
    const isCompleted = Boolean(body.isCompleted);
    const completionPct = Math.min(100, Math.max(0, Number(body.completionPct || 0)));
    const score = round1(Number(body.score || 0));
    const maxScore = Number(body.maxScore || 18);
    const firstTryCorrect = Number(body.firstTryCorrect || 0);
    const secondTryCorrect = Number(body.secondTryCorrect || 0);
    const totalQuestions = Number(body.totalQuestions || 1);
    const durationSec = Number(body.durationSec || 0);
    const details = Array.isArray(body.details) ? body.details : [];
    const nowIso = new Date().toISOString();

    let shRecords = ss.getSheetByName("Records");
    if (!shRecords) { setupSheets(); shRecords = ss.getSheetByName("Records"); }
    shRecords.appendRow([
      nowIso, student.studentId, student.name, student.className, unitId,
      isCompleted ? "YES" : "PARTIAL", completionPct, score, maxScore,
      firstTryCorrect, secondTryCorrect, totalQuestions, durationSec,
      JSON.stringify(details)
    ]);

    let shQLogs = ss.getSheetByName("QuestionLogs");
    if (!shQLogs) { setupSheets(); shQLogs = ss.getSheetByName("QuestionLogs"); }
    if (details.length > 0) {
      const qRows = details.map(function(d) {
        return [
          nowIso, student.studentId, student.name, student.className, unitId,
          String(d.qNum || d.qId || ""),
          String(d.attempt1Answer != null ? d.attempt1Answer : ""),
          String(d.attempt2Answer != null ? d.attempt2Answer : ""),
          String(d.standardAnswer != null ? d.standardAnswer : ""),
          String(d.outcomeLabel || d.outcome || ""),
          Number(d.earned || 0)
        ];
      });
      shQLogs.getRange(shQLogs.getLastRow() + 1, 1, qRows.length, qRows[0].length).setValues(qRows);
    }

    const shSummary = ss.getSheetByName("Summary");
    const sumData = shSummary.getDataRange().getValues();
    let rowIdx = -1;
    let progressMap = {};

    for (let i = 1; i < sumData.length; i++) {
      if (String(sumData[i][0]).trim().toLowerCase() === student.studentId.toLowerCase()) {
        rowIdx = i + 1;
        try { progressMap = JSON.parse(sumData[i][9] || "{}"); } catch (e) { progressMap = {}; }
        break;
      }
    }

    const prev = progressMap[unitId] || {
      completionPct: 0, firstScore: null, bestScore: 0, maxScore: maxScore,
      attempts: 0, bestAccuracyPct: 0, bestDurationSec: 999999, stars: 0
    };

    const accuracyPct = Math.round((firstTryCorrect / Math.max(1, totalQuestions)) * 100);
    prev.completionPct = Math.max(prev.completionPct || 0, completionPct);
    prev.maxScore = maxScore;

    if (isCompleted) {
      prev.attempts = (prev.attempts || 0) + 1;
      if (prev.firstScore === null || prev.firstScore === undefined) {
        prev.firstScore = score;
      }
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
    progressMap[unitId] = prev;

    let totalBest = 0, totalStars = 0, accSum = 0, completedUnits = 0;
    UNIT_IDS.forEach(function(uid) {
      const u = progressMap[uid];
      if (u) {
        totalBest += Number(u.bestScore || 0);
        totalStars += Number(u.stars || 0);
        if (u.attempts > 0) {
          accSum += Number(u.bestAccuracyPct || 0);
          completedUnits++;
        }
      }
    });
    const overallAcc = completedUnits > 0 ? Math.round(accSum / completedUnits) : 0;

    const rowValues = [
      student.studentId, student.name, student.className, student.classNo, student.gradeGroup,
      round1(totalBest), totalStars, overallAcc, nowIso, JSON.stringify(progressMap)
    ];

    UNIT_IDS.forEach(function(uid) {
      const u = progressMap[uid] || {};
      rowValues.push(
        u.completionPct || 0,
        u.firstScore !== null && u.firstScore !== undefined ? u.firstScore : "",
        u.bestScore || 0,
        u.attempts || 0
      );
    });

    if (rowIdx === -1) shSummary.appendRow(rowValues);
    else shSummary.getRange(rowIdx, 1, 1, rowValues.length).setValues([rowValues]);

    return jsonResponse({ ok: true, progress: progressMap });
  } finally {
    lock.releaseLock();
  }
}

function handleGetMyRecords(body) {
  const sid = String(body.studentId || "").trim().toLowerCase();
  if (!sid) return jsonResponse({ ok: false, error: "缺少 studentId" });

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shRecords = ss.getSheetByName("Records");
  if (!shRecords || shRecords.getLastRow() <= 1) {
    return jsonResponse({ ok: true, records: [] });
  }
  const data = shRecords.getDataRange().getValues();
  const list = [];
  for (let i = data.length - 1; i >= 1 && list.length < 20; i--) {
    const r = data[i];
    if (String(r[1]).trim().toLowerCase() === sid) {
      let details = [];
      try { details = JSON.parse(r[13] || "[]"); } catch (e) {}
      list.push({
        timestamp: r[0], unitId: r[4], isCompleted: r[5] === "YES",
        completionPct: Number(r[6] || 0), score: Number(r[7] || 0), maxScore: Number(r[8] || 0),
        firstTryCorrect: Number(r[9] || 0), secondTryCorrect: Number(r[10] || 0),
        totalQuestions: Number(r[11] || 0), durationSec: Number(r[12] || 0), details: details
      });
    }
  }
  return jsonResponse({ ok: true, records: list });
}

function handleGetLeaderboard(body) {
  const scope = String(body.scope || "overall");
  const gradeGroup = String(body.gradeGroup || "初小");
  const classFilter = String(body.classFilter || "ALL");
  const requesterId = String(body.studentId || "").trim().toLowerCase();

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shSummary = ss.getSheetByName("Summary");
  if (!shSummary || shSummary.getLastRow() <= 1) {
    return jsonResponse({ ok: true, top10: [], myRank: null, totalParticipants: 0 });
  }

  const data = shSummary.getDataRange().getValues();
  const entries = [];

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const sid = String(row[0] || "").trim();
    const name = String(row[1] || "").trim();
    const cls = String(row[2] || "").trim();
    // 嚴格排除 5 個預覽測試戶口，絕不納入排行榜
    if (isPreviewAccountId(sid) || cls === "預覽") continue;
    const gGroup = resolveGradeGroup(cls, row[4]);
    if (gradeGroup !== "ALL" && gGroup !== gradeGroup) continue;
    if (classFilter !== "ALL" && cls !== classFilter) continue;

    let pMap = {};
    try { pMap = JSON.parse(row[9] || "{}"); } catch (e) {}

    let score = 0, stars = 0, accuracyPct = 0, durationSec = 999999;
    if (scope === "overall") {
      score = Number(row[5] || 0);
      stars = Number(row[6] || 0);
      accuracyPct = Number(row[7] || 0);
      let durSum = 0;
      UNIT_IDS.forEach(function(uid) {
        if (pMap[uid] && pMap[uid].attempts > 0) durSum += Number(pMap[uid].bestDurationSec || 0);
      });
      durationSec = durSum || 999999;
    } else {
      const u = pMap[scope];
      if (!u || !u.attempts) continue;
      score = Number(u.bestScore || 0);
      stars = Number(u.stars || 0);
      accuracyPct = Number(u.bestAccuracyPct || 0);
      durationSec = Number(u.bestDurationSec || 999999);
    }

    if (score <= 0 && scope !== "overall") continue;
    entries.push({
      _sidLower: sid.toLowerCase(), name: name, className: cls,
      avatarId: String(pMap._avatarId || ""),
      score: round1(score), stars: stars, accuracyPct: accuracyPct, durationSec: durationSec
    });
  }

  entries.sort(function(a, b) {
    if (b.score !== a.score) return b.score - a.score;
    if (b.accuracyPct !== a.accuracyPct) return b.accuracyPct - a.accuracyPct;
    return a.durationSec - b.durationSec;
  });

  let myRank = null;
  const top10 = [];
  for (let idx = 0; idx < entries.length; idx++) {
    const e = entries[idx];
    const rank = idx + 1;
    const publicItem = {
      rank: rank, name: e.name, className: e.className, avatarId: e.avatarId || "",
      score: e.score, stars: e.stars, accuracyPct: e.accuracyPct
    };
    if (idx < 10) top10.push(publicItem);
    if (requesterId && e._sidLower === requesterId) {
      const gapToNext = idx > 0 ? round1(entries[idx - 1].score - e.score) : 0;
      myRank = { rank: rank, score: e.score, stars: e.stars, accuracyPct: e.accuracyPct, gapToNext: gapToNext };
    }
  }

  return jsonResponse({ ok: true, top10: top10, myRank: myRank, totalParticipants: entries.length });
}

function getStudentProgressMap(ss, studentId) {
  const shSummary = ss.getSheetByName("Summary");
  if (!shSummary || shSummary.getLastRow() <= 1) return {};
  const data = shSummary.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).trim().toLowerCase() === studentId.toLowerCase()) {
      try { return JSON.parse(data[i][9] || "{}"); } catch (e) { return {}; }
    }
  }
  return {};
}

function verifyStudentByIdOnly(ss, studentId) {
  const previewUser = findPreviewAccount(studentId, "", false);
  if (previewUser) return previewUser;

  const shStudents = ss.getSheetByName("Students");
  if (!shStudents) return null;
  const data = shStudents.getDataRange().getValues();
  const target = String(studentId || "").trim().toLowerCase();
  for (let i = 1; i < data.length; i++) {
    const sid = String(data[i][0] || "").trim();
    if (sid.toLowerCase() === target) {
      const cls = String(data[i][3] || "").trim();
      return {
        studentId: sid,
        name: String(data[i][2] || sid).trim(),
        className: cls,
        classNo: String(data[i][4] || "").trim(),
        gradeGroup: resolveGradeGroup(cls, data[i][5])
      };
    }
  }
  return null;
}

function calcStars(score, maxScore) {
  const pct = (score / Math.max(1, maxScore)) * 100;
  if (pct >= 90) return 3;
  if (pct >= 75) return 2;
  if (pct >= 50) return 1;
  return 0;
}

function round1(n) { return Math.round(n * 10) / 10; }

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
