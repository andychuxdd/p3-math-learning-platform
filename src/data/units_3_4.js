// 第一批新增單元題庫：單元 3（6–7 毫米和公里，25 題）+ 單元 4（8–10 秒和 24 小時報時制，21 題）
// 嚴格遵守：1 分 1 題、零紙本大題標題句、不洩題提示 (Hint) 與官方答案卷容錯規則

(function() {
  if (!window.MATH_GAME_DATA || !Array.isArray(window.MATH_GAME_DATA.units)) return;

  function registerUnit(unitObj) {
    const idx = window.MATH_GAME_DATA.units.findIndex(u => u.id === unitObj.id);
    if (idx !== -1) window.MATH_GAME_DATA.units[idx] = unitObj;
    else window.MATH_GAME_DATA.units.push(unitObj);
  }

  // =========================================================================
  // 單元 3：6–7 毫米和公里（共 25 題，1 分 1 題，滿分 25 分，Boss 2500 HP）
  // =========================================================================
  registerUnit({
    id: "unit3",
    order: 3,
    lessonRange: "第 6–7 課",
    title: "毫米和公里",
    subtitle: "Millimetre & Kilometre",
    iconJunior: "🦌",
    bossJunior: {
      name: "巨角迷霧山鹿王",
      title: "森林第三關守衛",
      img: "./assets/images/boss_junior_u3.svg"
    },
    timeLimitMinutes: 20,
    maxScore: 25,
    status: "available",
    badgeNameJunior: "森林測量小鹿",
    description: "長度單位換算（mm、cm、m、km）、直尺量度與路線距離應用題。",
    questions: [
      {
        id: "u3_q1", qNum: "1", type: "fill", marks: 1,
        template: "30 mm = {0} cm", placeholders: ["輸入數字"], answers: [["3"]],
        hint: "每一厘米等於十毫米，把毫米數除以十就能換成厘米喔！",
        explanation: "10 mm = 1 cm，所以 30 mm = 3 cm。"
      },
      {
        id: "u3_q2", qNum: "2", type: "fill", marks: 1,
        template: "10 cm 5 mm = {0} 毫米", placeholders: ["輸入數字"], answers: [["105"]],
        hint: "先把前面的厘米乘以十換成毫米，再加上後面的五毫米。",
        explanation: "10 cm = 100 毫米，100 + 5 = 105 毫米。"
      },
      {
        id: "u3_q3", qNum: "3", type: "fill", marks: 1,
        template: "23 厘米 8 毫米 = {0} mm", placeholders: ["輸入數字"], answers: [["238"]],
        hint: "先把二十三厘米乘以十變成毫米，再加上八毫米。",
        explanation: "23 厘米 = 230 mm，230 + 8 = 238 mm。"
      },
      {
        id: "u3_q4", qNum: "4", type: "fill", marks: 1,
        template: "6 km = {0} m", placeholders: ["輸入數字"], answers: [["6000"]],
        hint: "一公里等於一千米，把公里數乘以一千即可！",
        explanation: "1 km = 1000 m，所以 6 km = 6000 m。"
      },
      {
        id: "u3_q5", qNum: "5", type: "fill", marks: 1,
        template: "5 km 108 m = {0} m", placeholders: ["輸入數字"], answers: [["5108"]],
        hint: "五公里等於五千米，再加上一百零八米是多少米？",
        explanation: "5 km = 5000 m，5000 + 108 = 5108 m。"
      },
      {
        id: "u3_q6", qNum: "6", type: "fill", marks: 1,
        template: "13 公里 5 米 = {0} 米", placeholders: ["輸入數字"], answers: [["13005"]],
        hint: "小心補零！十三公里是一萬三千米，加上五米後，百位和十位都是零喔！",
        explanation: "13 公里 = 13000 米，13000 + 5 = 13005 米。"
      },
      {
        id: "u3_q7", qNum: "7", type: "combo_fill", marks: 1,
        prompt: "選擇最適當的長度單位：",
        template: "八達通咭厚約 1 {0} 。",
        slots: [{ kind: "select", options: ["毫米 (mm)", "厘米 (cm)", "米 (m)", "公里 (km)"] }],
        answers: [["毫米 (mm)"]],
        hint: "八達通咭非常薄，大約只有一張硬膠片那麼厚，要用最小的長度單位。",
        explanation: "八達通咭厚度非常薄，約為 1 毫米 (mm)。"
      },
      {
        id: "u3_q8", qNum: "8", type: "combo_fill", marks: 1,
        prompt: "選擇最適當的長度單位：",
        template: "書櫃闊約 29 {0} 5 {1} 。",
        slots: [
          { kind: "select", options: ["毫米 (mm)", "厘米 (cm)", "米 (m)", "公里 (km)"] },
          { kind: "select", options: ["毫米 (mm)", "厘米 (cm)", "米 (m)", "公里 (km)"] }
        ],
        answers: [["厘米 (cm)"], ["毫米 (mm)"]],
        hint: "這是一個小書櫃的寬度，大約像一把三十厘米長尺那麼闊，後面配較細的刻度單位。",
        explanation: "書櫃闊約 29 厘米 (cm) 5 毫米 (mm)。"
      },
      {
        id: "u3_q9", qNum: "9", type: "combo_fill", marks: 1,
        prompt: "選擇最適當的長度單位：",
        template: "大帽山高約 957 {0} 。",
        slots: [{ kind: "select", options: ["毫米 (mm)", "厘米 (cm)", "米 (m)", "公里 (km)"] }],
        answers: [["米 (m)"]],
        hint: "大帽山是香港最高的山，高度接近一公里（不到一公里），應該用哪個單位？",
        explanation: "大帽山高約 957 米 (m)。"
      },
      {
        id: "u3_q10", qNum: "10", type: "combo_fill", marks: 1,
        prompt: "選擇最適當的長度單位：",
        template: "荃灣距離屯門約 18 {0} 。",
        slots: [{ kind: "select", options: ["毫米 (mm)", "厘米 (cm)", "米 (m)", "公里 (km)"] }],
        answers: [["公里 (km)"]],
        hint: "兩個地區之間很長的行車路程，要使用最大的長度單位。",
        explanation: "地區之間的長距離使用公里，荃灣距離屯門約 18 公里 (km)。"
      },
      {
        id: "u3_q11", qNum: "11", type: "mc", marks: 1,
        prompt: "以下哪個長度最長？",
        options: [
          { key: "A", text: "3 公里 2 米" },
          { key: "B", text: "30 公里" },
          { key: "C", text: "3200 米" },
          { key: "D", text: "30002 米" }
        ],
        answer: "D",
        hint: "先把所有選項統一換算成「米」（每公里等於一千米），再比較哪一個數值最大！",
        explanation: "A = 3002 米，B = 30000 米，C = 3200 米，D = 30002 米，所以 D 最長。"
      },
      {
        id: "u3_q12", qNum: "12", type: "mc", marks: 1,
        prompt: "以下哪種工具最適合用來量度公園小徑的長度？",
        options: [
          { key: "A", text: "厘米尺" },
          { key: "B", text: "米尺" },
          { key: "C", text: "滾輪" },
          { key: "D", text: "捲尺" }
        ],
        answer: "C",
        hint: "公園小徑又長又彎曲，想想哪一種推著走的輪狀測量工具最適合量度彎曲長路？",
        explanation: "滾輪可以沿著彎曲且較長的公園小徑滾動量度，答案是 C。"
      },
      {
        id: "u3_q13", qNum: "13", type: "mc", marks: 1,
        prompt: "香港和北京之間的距離約是多少？",
        options: [
          { key: "A", text: "2 毫米" },
          { key: "B", text: "200 厘米" },
          { key: "C", text: "20 米" },
          { key: "D", text: "2000 公里" }
        ],
        answer: "D",
        hint: "香港到北京需要坐飛機約三小時，距離非常遙遠，應選擇以「公里」為單位的長距離。",
        explanation: "兩座遠距離城市之間以千公里計算，約為 2000 公里，答案是 D。"
      },
      {
        id: "u3_q14", qNum: "14", type: "mc", marks: 1,
        prompt: "一張黃色紙長 6 厘米，比綠色紙短 5 厘米 8 毫米，綠色紙長多少毫米？",
        options: [
          { key: "A", text: "5 厘米 8 毫米" },
          { key: "B", text: "118 毫米" },
          { key: "C", text: "1 厘米 8 毫米" },
          { key: "D", text: "12 厘米 8 毫米" }
        ],
        answer: "B",
        hint: "黃色紙比綠色紙「短」，代表綠色紙更長！把兩段長度都換成毫米再相加。",
        explanation: "黃色紙 = 60 毫米，綠色紙比它長 58 毫米：60 + 58 = 118 毫米，答案是 B。"
      },
      {
        id: "u3_q15", qNum: "15", type: "combo_fill", marks: 1,
        visual: { type: "ruler_measure", itemType: "eraser", lengthMm: 51, maxCm: 7 },
        prompt: "樂妍估計上圖膠擦長 3 cm。觀察直尺刻度，膠擦的實際長度比樂妍估計的長還是短多少 mm？",
        template: "比樂妍估計的 {0} 了 {1} mm。",
        slots: [
          { kind: "select", options: ["長", "短"] },
          { kind: "input", placeholder: "輸入 mm" }
        ],
        answers: [["長"], ["20", "21", "22"]],
        hint: "先在直尺上讀出膠擦的實際毫米數（剛過五厘米多一格），再與樂妍估計的三厘米（三十毫米）相減！",
        explanation: "膠擦實際長約 51 mm，3 cm = 30 mm，51 − 30 = 21 mm，所以比估計的長 21 mm（20 至 22 mm 均接受）。"
      },
      {
        id: "u3_q16", qNum: "16", type: "fill", marks: 1,
        visual: { type: "ruler_measure", itemType: "rect", label: "長方形的「長」", lengthMm: 55, maxCm: 7 },
        prompt: "觀察直尺刻度，圖中長方形的「長」是多少 mm？",
        template: "長：{0} mm",
        placeholders: ["輸入 mm"],
        answers: [["54", "55", "56"]],
        hint: "細看物件右端對準直尺上五厘米和六厘米正中間的那條中長刻度線，換算成毫米是多少？",
        explanation: "直尺對準 5 cm 5 mm，即 55 mm（54 至 56 mm 均接受）。"
      },
      {
        id: "u3_q17", qNum: "17", type: "fill", marks: 1,
        visual: { type: "ruler_measure", itemType: "rect", label: "長方形的「闊」", lengthMm: 31, maxCm: 7 },
        prompt: "觀察直尺刻度，圖中長方形的「闊」是多少 mm？",
        template: "闊：{0} mm",
        placeholders: ["輸入 mm"],
        answers: [["30", "31", "32"]],
        hint: "觀察右端虛線剛好超過三厘米一毫米刻度線，三厘米等於三十毫米，再加上一小格！",
        explanation: "直尺對準 3 cm 1 mm，即 31 mm（30 至 32 mm 均接受）。"
      },
      {
        id: "u3_q18", qNum: "18", type: "fill", marks: 1,
        visual: { type: "stationery_ruler" },
        prompt: "細閱上圖直尺，文具 B 長多少 mm？",
        template: "文具 B 長 {0} mm。",
        placeholders: ["輸入 mm"],
        answers: [["35"]],
        hint: "小心！文具 B 不是由零刻度開始，它的左端在八厘米，右端在十一點五厘米，請用右端減去左端再換成毫米！",
        explanation: "文具 B 由 8.0 cm 到 11.5 cm，長度為 115 − 80 = 35 mm。"
      },
      {
        id: "u3_q19", qNum: "19", type: "pill_choice", marks: 1,
        visual: { type: "stationery_ruler" },
        prompt: "如果文具 C 比文具 A 短 6 cm 2 mm，A、B、C 三款文具中，哪一款最短？",
        prefixText: "文具", suffixText: "最短。",
        options: ["A", "B", "C"],
        answer: "C",
        hint: "先從直尺讀出文具 A 長九厘米二毫米，減去六厘米二毫米得出文具 C 的長度，再與剛才算出的文具 B 比較！",
        explanation: "文具 A 長 9 cm 2 mm (92 mm)，文具 C 長 92 − 62 = 30 mm，比文具 B (35 mm) 更短，所以文具 C 最短。"
      },
      {
        id: "u3_q20", qNum: "20", type: "fill", marks: 1,
        visual: { type: "city_map" },
        prompt: "根據上圖，A 城和 B 城的距離約是多少 km？",
        template: "A 城和 B 城的距離約是 {0} km。",
        placeholders: ["輸入距離"],
        answers: [["2300"]],
        hint: "在圖上找出連接「A 城」與左下方「B 城」的那條綠線，直接讀出旁邊標示的公里數字！",
        explanation: "由圖中標示可見，A 城和 B 城的距離約是 2300 km。"
      },
      {
        id: "u3_q21", qNum: "21", type: "pill_choice", marks: 1,
        visual: { type: "city_map" },
        prompt: "根據上圖，A 城和哪個城市的距離約是 865 km？",
        prefixText: "A 城和（", suffixText: "）的距離約是 865 km。",
        options: ["B 城", "C 城", "D 城"],
        answer: "C 城",
        hint: "順著標示「約 865 km」的藍色線段往下看，它連接到哪一座城市？",
        explanation: "圖中連接 A 城與 C 城的距離標示為約 865 km。"
      },
      {
        id: "u3_q22", qNum: "22", type: "pill_choice", marks: 1,
        visual: { type: "city_map" },
        prompt: "根據上圖，比較 A 城到 D 城與 A 城到 C 城的距離：",
        prefixText: "A 城和 D 城的距離比 A 城和 C 城的距離（", suffixText: "）。",
        options: ["遠", "近"],
        answer: "遠",
        hint: "比較兩段距離的數值：九百五十公里比八百六十五公里大，數值越大代表距離越遠還是越近？",
        explanation: "950 km > 865 km，所以 A 城和 D 城的距離比 A 城和 C 城的距離遠。"
      },
      {
        id: "u3_q23", qNum: "23", type: "pill_choice", marks: 1,
        visual: { type: "town_routes" },
        prompt: "根據上圖，由「巴士站」經哪一個地方前往「郵政局」是最短的路程？",
        prefixText: "由巴士站經（", suffixText: "）前往郵政局是最短的路程。",
        options: ["運動場", "街市", "商場"],
        answer: "運動場",
        hint: "分別計算三條路線總長（記得九百米比一公里短喔！）：經運動場是二公里加九百米，經街市是一公里加二公里。",
        explanation: "經運動場：2 公里 + 900 米 = 2900 米；經街市：1 + 2 = 3 公里 (3000 米)；經商場：2 + 5 = 7 公里，所以經運動場最短。"
      },
      {
        id: "u3_q24", qNum: "24", type: "fill", marks: 1,
        visual: { type: "town_routes" },
        prompt: "根據上圖，由「商場」前往「運動場」，最短的路程要走多少米？",
        template: "最短的路程要走 {0} 米。",
        placeholders: ["輸入米數"],
        answers: [["4000"]],
        hint: "先從商場經巴士站走到運動場共是多少公里，最後記得題目問的單位是「米」，要把公里乘以一千！",
        explanation: "商場 → 巴士站 (2 公里) → 運動場 (2 公里) 共 4 公里，即 4000 米。"
      },
      {
        id: "u3_q25", qNum: "25", type: "fill", marks: 1,
        visual: { type: "town_routes" },
        prompt: "李小姐由「郵政局」前往「學校」，走了 10 公里的路，比最短的路程多走了多少公里？",
        template: "比最短的路程多走了 {0} 公里。",
        placeholders: ["輸入公里數"],
        answers: [["6"]],
        hint: "先在圖中找出郵政局經街市直達學校的最短路程是多少公里，再用十公里減去最短路程！",
        explanation: "最短路程：郵政局 → 街市 (2 km) → 學校 (2 km) = 4 公里；10 − 4 = 6 公里。"
      }
    ]
  });

  // =========================================================================
  // 單元 4：8–10 秒和 24 小時報時制（共 21 題，1 分 1 題，滿分 21 分，Boss 2100 HP）
  // =========================================================================
  const FERRY_TABLE = {
    type: "table",
    headers: ["由中環碼頭開出時間", "由長洲碼頭開出時間"],
    rows: [
      ["7:20 a.m.", "6:45 a.m."],
      ["10:20 a.m.", "9:35 a.m."],
      ["1:50 p.m.", "12:40 p.m."],
      ["4:50 p.m.", "4:05 p.m."],
      ["8:20 p.m.", "7:35 p.m."],
      ["11:30 p.m.", "10:40 p.m."]
    ]
  };

  registerUnit({
    id: "unit4",
    order: 4,
    lessonRange: "第 8–10 課",
    title: "秒和 24 小時報時制",
    subtitle: "Second & the 24-hour time",
    iconJunior: "🐰",
    bossJunior: {
      name: "滴答發條時鐘怪",
      title: "森林第四關守衛",
      img: "./assets/images/boss_junior_u4.svg"
    },
    timeLimitMinutes: 25,
    maxScore: 21,
    status: "available",
    badgeNameJunior: "時間守衛白兔",
    description: "認識秒針與秒錶、12 小時與 24 小時報時制互換及渡輪時間表計算。",
    questions: [
      {
        id: "u4_q1", qNum: "1", type: "fill", marks: 1,
        visual: { type: "stopwatch", seconds: 26 },
        prompt: "讀出秒錶所表示的時間：",
        template: "{0} 秒", placeholders: ["輸入秒數"], answers: [["26"]],
        hint: "看清楚紅針指向二十五後面的第一小格，每一小格代表一秒喔！",
        explanation: "指針指在 25 後第 1 小格，表示 26 秒。"
      },
      {
        id: "u4_q2", qNum: "2", type: "fill", marks: 1,
        visual: { type: "stopwatch", seconds: 49 },
        prompt: "讀出秒錶所表示的時間：",
        template: "{0} 秒", placeholders: ["輸入秒數"], answers: [["49"]],
        hint: "紅針剛好在五十前面的一小格（還差一格才到五十），數數看是多少秒？",
        explanation: "指針指在 50 前 1 小格，表示 49 秒。"
      },
      {
        id: "u4_q3", qNum: "3", type: "mc", marks: 1,
        prompt: "秒針走 10 小格，表示時間過了多久？",
        options: [
          { key: "A", text: "10 秒" },
          { key: "B", text: "10 分鐘" },
          { key: "C", text: "10 小時" },
          { key: "D", text: "10 天" }
        ],
        answer: "A",
        hint: "秒針每走一小格代表一秒鐘，走了十小格就是多少？",
        explanation: "秒針走 1 小格是 1 秒，走 10 小格表示過了 10 秒，答案是 A。"
      },
      {
        id: "u4_q4", qNum: "4", type: "mc", marks: 1,
        prompt: "秒針走 3 圈，表示時間過了多久？",
        options: [
          { key: "A", text: "3 秒" },
          { key: "B", text: "3 分鐘" },
          { key: "C", text: "30 分鐘" },
          { key: "D", text: "3 小時" }
        ],
        answer: "B",
        hint: "秒針走一整圈（六十秒）等於一分鐘，走了三圈就是幾分鐘？",
        explanation: "秒針走 1 圈 = 1 分鐘，走 3 圈 = 3 分鐘，答案是 B。"
      },
      {
        id: "u4_q5", qNum: "5", type: "mc", marks: 1,
        visual: { type: "analog_clock", h: 6, m: 30, s: 0 },
        prompt: "分針走 2 小格，表示時間過了多少秒？",
        options: [
          { key: "A", text: "3 秒" },
          { key: "B", text: "60 秒" },
          { key: "C", text: "120 秒" },
          { key: "D", text: "180 秒" }
        ],
        answer: "C",
        hint: "分針走一小格是一分鐘（六十秒）；走了兩小格就是兩分鐘，把六十乘以二換成秒！",
        explanation: "分針走 2 小格 = 2 分鐘 = 60 × 2 = 120 秒，答案是 C。"
      },
      {
        id: "u4_q6", qNum: "6", type: "combo_fill", marks: 1,
        visual: { type: "digital_clock", time: "08:00" },
        prompt: "用「12 小時報時制」寫出鐘面顯示的時間：",
        template: "{0} 午 {1} 時 {2} 分",
        slots: [
          { kind: "select", options: ["上", "下"] },
          { kind: "input", placeholder: "時" },
          { kind: "input", placeholder: "分" }
        ],
        answers: [["上"], ["8", "08"], ["0", "00"]],
        hint: "小時部分小於十二屬於上午，鐘面上的小時與分鐘數字可以直接寫下來喔！",
        explanation: "08:00 是上午 8 時 0 分。"
      },
      {
        id: "u4_q7", qNum: "7", type: "combo_fill", marks: 1,
        visual: { type: "digital_clock", time: "17:08" },
        prompt: "用「12 小時報時制」寫出鐘面顯示的時間：",
        template: "{0} 午 {1} 時 {2} 分",
        slots: [
          { kind: "select", options: ["上", "下"] },
          { kind: "input", placeholder: "時" },
          { kind: "input", placeholder: "分" }
        ],
        answers: [["下"], ["5", "05"], ["8", "08"]],
        hint: "十七比十二大，屬於下午！把十七減去十二得出下午的小時數，分鐘不變。",
        explanation: "17 − 12 = 5，所以 17:08 是下午 5 時 8 分。"
      },
      {
        id: "u4_q8", qNum: "8", type: "combo_fill", marks: 1,
        visual: { type: "digital_clock", time: "23:45" },
        prompt: "用「12 小時報時制」寫出鐘面顯示的時間：",
        template: "{0} 午 {1} 時 {2} 分",
        slots: [
          { kind: "select", options: ["上", "下"] },
          { kind: "input", placeholder: "時" },
          { kind: "input", placeholder: "分" }
        ],
        answers: [["下"], ["11"], ["45"]],
        hint: "二十三大於十二屬於下午，把二十三減去十二求出下午幾時，分鐘保持不變。",
        explanation: "23 − 12 = 11，所以 23:45 是下午 11 時 45 分。"
      },
      {
        id: "u4_q9", qNum: "9", type: "multi_fill", marks: 1,
        visual: { type: "digital_clock", time: "6:24", meridiem: "a.m." },
        prompt: "用「24 小時報時制」寫出鐘面顯示的時間（小時和分鐘須用兩位數表示）：",
        template: "{0} ： {1}",
        placeholders: ["兩位小時", "兩位分鐘"],
        answers: [["06"], ["24"]],
        hint: "a.m. 代表上午，小時不需加十二；但二十四小時制的小時要寫成兩位數字，前面記得補零喔！",
        explanation: "6:24 a.m. 用 24 小時報時制寫作 06:24。"
      },
      {
        id: "u4_q10", qNum: "10", type: "multi_fill", marks: 1,
        visual: { type: "digital_clock", time: "7:23", meridiem: "p.m." },
        prompt: "用「24 小時報時制」寫出鐘面顯示的時間：",
        template: "{0} ： {1}",
        placeholders: ["兩位小時", "兩位分鐘"],
        answers: [["19"], ["23"]],
        hint: "p.m. 代表下午，把小時數加上十二，分鐘保持不變！",
        explanation: "7 + 12 = 19，所以 7:23 p.m. 寫作 19:23。"
      },
      {
        id: "u4_q11", qNum: "11", type: "multi_fill", marks: 1,
        visual: { type: "digital_clock", time: "12:05", meridiem: "a.m." },
        prompt: "用「24 小時報時制」寫出鐘面顯示的時間（留意午夜零時！）：",
        template: "{0} ： {1}",
        placeholders: ["兩位小時", "兩位分鐘"],
        answers: [["00"], ["05"]],
        hint: "小心午夜陷阱！凌晨十二時多是一天的開始，在 24 小時制裡小時要寫成兩個零，分鐘不足十也要補零！",
        explanation: "凌晨 12:05 a.m. 用 24 小時報時制寫作 00:05。"
      },
      {
        id: "u4_q12", qNum: "12", type: "fill", marks: 1,
        visual: {
          type: "clock_pair",
          left: { h: 1, m: 20 },
          right: { h: 4, m: 20 }
        },
        prompt: "觀察開始時間與結束時間的鐘面，經過了多少小時？",
        template: "時間過了 {0} 小時。",
        placeholders: ["輸入小時"],
        answers: [["3"]],
        hint: "兩個鐘面的分針都指在同一個位置（二十分），只需看時針從一時走到四時走了幾大格！",
        explanation: "開始時間是 1:20，結束時間是 4:20，4 − 1 = 3 小時。"
      },
      {
        id: "u4_q13", qNum: "13", type: "fill", marks: 1,
        visual: {
          type: "clock_pair",
          left: { h: 3, m: 52, s: 25 },
          right: { h: 3, m: 52, s: 58 }
        },
        prompt: "觀察紅色秒針的移動，時間過了多少秒？",
        template: "時間過了 {0} 秒。",
        placeholders: ["輸入秒數"],
        answers: [["33"]],
        hint: "細看紅色秒針：開始時指在數字五（即二十五秒），結束時指在十二前面兩小格（五十八秒），把兩者相減！",
        explanation: "秒針由 25 秒走到 58 秒，58 − 25 = 33 秒。"
      },
      {
        id: "u4_q14", qNum: "14", type: "combo_fill", marks: 1,
        visual: { type: "race_clocks" },
        prompt: "以上是柏霖和旻祺參加 100 米賽跑的時間：",
        template: "旻祺所用的時間比柏霖所用的 {0} {1} 秒。",
        slots: [
          { kind: "select", options: ["快", "慢"] },
          { kind: "input", placeholder: "輸入秒數" }
        ],
        answers: [["慢"], ["8"]],
        hint: "賽跑時，花的時間「越多」代表跑得越慢！把兩人的秒數相減看看相差幾秒。",
        explanation: "柏霖用 20 秒，旻祺用 28 秒；28 − 20 = 8，所以旻祺比柏霖慢 8 秒。"
      },
      {
        id: "u4_q15", qNum: "15", type: "multi_fill", marks: 1,
        visual: { type: "analog_clock", h: 6, m: 48 },
        prompt: "上圖鐘面顯示子穎開始溫習的時間。她用了 2 小時溫習，結束時間是多少？",
        template: "她結束溫習的時間是 {0} 時 {1} 分。",
        placeholders: ["時", "分"],
        answers: [["8"], ["48"]],
        hint: "小心看時針！分針已過了九（四十八分），所以時針快到七但其實還在六時多！把開始的小時數加二，分鐘不變。",
        explanation: "開始時間是 6 時 48 分，加 2 小時後結束時間是 8 時 48 分。"
      },
      {
        id: "u4_q16", qNum: "16", type: "multi_fill", marks: 1,
        visual: {
          type: "clock_pair",
          leftLabel: "開始時間",
          rightLabel: "結束時間",
          midLabel: "2 小時後",
          left: { unknown: true },
          right: { h: 4, m: 37 }
        },
        prompt: "以上鐘面顯示媽媽製作蛋糕的結束時間，她在甚麼時候開始製作蛋糕？",
        template: "媽媽在 {0} 時 {1} 分開始製作蛋糕。",
        placeholders: ["時", "分"],
        answers: [["2"], ["37"]],
        hint: "先讀出右邊結束鐘面是四時三十七分，往前倒推兩小時（小時減二，分鐘不變）！",
        explanation: "結束時間是 4 時 37 分，倒推 2 小時即 2 時 37 分開始。"
      },
      {
        id: "u4_q17", qNum: "17", type: "combo_fill", marks: 1,
        visual: { type: "digital_clock", time: "2:25", meridiem: "p.m." },
        prompt: "上圖顯示廚師煮完一碗拉麵的時間，他煮了 15 分鐘，他在甚麼時候開始煮？",
        template: "廚師在 {0} 午 {1} 時 {2} 分開始煮拉麵。",
        slots: [
          { kind: "select", options: ["上", "下"] },
          { kind: "input", placeholder: "時" },
          { kind: "input", placeholder: "分" }
        ],
        answers: [["下"], ["2"], ["10"]],
        hint: "p.m. 是下午，把二十五分鐘減去十五分鐘，小時保持不變！",
        explanation: "下午 2 時 25 分減去 15 分鐘，即下午 2 時 10 分開始。"
      },
      {
        id: "u4_q18", qNum: "18", type: "combo_fill", marks: 1,
        visual: { type: "digital_clock", time: "12:25", meridiem: "p.m." },
        prompt: "海岸樂園的海豚表演每場長半小時，第二場在以上時間結束，何時開始？",
        template: "第二場表演在 {0} 午 {1} 時 {2} 分開始。",
        slots: [
          { kind: "select", options: ["上", "下"] },
          { kind: "input", placeholder: "時" },
          { kind: "input", placeholder: "分" }
        ],
        answers: [["上"], ["11"], ["55"]],
        hint: "半小時等於三十分鐘！從下午十二時二十五分往回退三十分鐘，會退過中午十二時進入「上午」喔！",
        explanation: "12:25 p.m. 減去 25 分鐘是 12:00 中午，再減去 5 分鐘就是上午 11 時 55 分。"
      },
      {
        id: "u4_q19", qNum: "19", type: "combo_fill", marks: 1,
        visual: FERRY_TABLE,
        prompt: "依渡輪時間表，第二班由「長洲碼頭」開出的渡輪時間是甚麼時候？",
        template: "時間是 {0} 午 {1} 時 {2} 分。",
        slots: [
          { kind: "select", options: ["上", "下"] },
          { kind: "input", placeholder: "時" },
          { kind: "input", placeholder: "分" }
        ],
        answers: [["上"], ["9"], ["35"]],
        hint: "看表格右欄「由長洲碼頭開出時間」從上往下數第二班，注意 a.m. 代表上午。",
        explanation: "長洲碼頭第二班是 9:35 a.m.，即上午 9 時 35 分。"
      },
      {
        id: "u4_q20", qNum: "20", type: "combo_fill", marks: 1,
        visual: FERRY_TABLE,
        prompt: "林先生在 18:35 到達長洲碼頭，他最早可乘搭哪一班由長洲開出的渡輪？",
        template: "最早可乘搭在 {0} 午 {1} 時 {2} 分開出的渡輪。",
        slots: [
          { kind: "select", options: ["上", "下"] },
          { kind: "input", placeholder: "時" },
          { kind: "input", placeholder: "分" }
        ],
        answers: [["下"], ["7"], ["35"]],
        hint: "先把 18:35 換算成 12 小時制（十八減十二是下午六時三十五分），再到右欄找出在該時間之後最近的一班船！",
        explanation: "18:35 = 6:35 p.m.，長洲碼頭在 6:35 p.m. 後最早開出的是 7:35 p.m.（下午 7 時 35 分）。"
      },
      {
        id: "u4_q21", qNum: "21", type: "fill", marks: 1,
        visual: FERRY_TABLE,
        prompt: "現在是 13:00，已有多少班渡輪由「中環碼頭」開出？",
        template: "已有 {0} 班渡輪由中環碼頭開出。",
        placeholders: ["輸入班數"],
        answers: [["2"]],
        hint: "先把十三時換算成十二小時制（下午一時正），再數一數左欄中環碼頭在下午一時正之前開出了幾班船！",
        explanation: "13:00 = 1:00 p.m.，在此之前中環開出了 7:20 a.m. 與 10:20 a.m. 共 2 班（1:50 p.m. 尚未開出）。"
      }
    ]
  });
})();
