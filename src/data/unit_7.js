// 第三批新增單元題庫：單元 7（18–20 重量的量度，22 題）
// 嚴格遵守：1 分 1 題、零紙本大題標題句、不洩題提示 (Hint)

(function() {
  if (!window.MATH_GAME_DATA || !Array.isArray(window.MATH_GAME_DATA.units)) return;

  function registerUnit(unitObj) {
    const idx = window.MATH_GAME_DATA.units.findIndex(u => u.id === unitObj.id);
    if (idx !== -1) window.MATH_GAME_DATA.units[idx] = unitObj;
    else window.MATH_GAME_DATA.units.push(unitObj);
  }

  const Q8_TRIPLE_BALANCE = {
    type: "triple_balance",
    scales: [
      { caption: "天平 (1)", tilt: 0, hanging: false, leftItems: [{ item: "mouse" }], rightItems: [{ item: "ball" }, { item: "ball" }] },
      { caption: "天平 (2)", tilt: 0, hanging: false, leftItems: [{ item: "tablet" }], rightItems: [{ item: "prism" }, { item: "prism" }] },
      { caption: "天平 (3)", tilt: 0, hanging: false, leftItems: [{ item: "ball" }, { item: "ball" }], rightItems: [{ item: "prism" }] }
    ]
  };

  const Q10_FRUIT_SCALES = {
    type: "multi_dial_scales",
    scales: [
      { maxVal: 3, unit: "kg", majorCount: 3, subPerMajor: 10, pointerVal: 1, itemLabel: "🍌 香蕉" },
      { maxVal: 8, unit: "kg", majorCount: 8, subPerMajor: 10, pointerVal: 1.5, itemLabel: "🍊 橙" },
      { maxVal: 6, unit: "kg", majorCount: 6, subPerMajor: 10, pointerVal: 1.2, itemLabel: "🍒 車厘子" }
    ]
  };

  // =========================================================================
  // 單元 7：18–20 重量的量度（共 22 題，1 分 1 題，滿分 22 分，Boss 2200 HP）
  // =========================================================================
  registerUnit({
    id: "unit7",
    order: 7,
    lessonRange: "第 18–20 課",
    title: "重量的量度",
    subtitle: "Measurement of Weight (g & kg)",
    iconJunior: "⚖️",
    bossJunior: {
      name: "黃金天平猛獁王",
      title: "森林最終關守衛",
      img: "./assets/images/boss_junior_u7.svg"
    },
    timeLimitMinutes: 25,
    maxScore: 22,
    status: "available",
    badgeNameJunior: "森林黃金秤星",
    description: "認識天平比較輕重、閱讀磅秤刻度與電子磅、克與公斤換算及重量應用解題。",
    questions: [
      {
        id: "u7_q1", qNum: "1", type: "pill_choice", marks: 1,
        prompt: "觀察下圖的天平，選出正確的字詞：",
        visual: { type: "balance_scale", tilt: 1, hanging: true, leftItems: [{ item: "toothbrush" }], rightItems: [{ item: "mug" }] },
        prefixText: "一個杯比一枝牙刷", suffixText: "。",
        options: ["輕", "重"], answer: "重",
        hint: "看看天平哪一邊向下沉，向下沉的那邊物件分量較大喔！",
        explanation: "右邊放杯的托盤向下沉，所以一個杯比一枝牙刷重。"
      },
      {
        id: "u7_q2", qNum: "2", type: "pill_choice", marks: 1,
        prompt: "觀察下圖的天平，選出正確的字詞：",
        visual: { type: "balance_scale", tilt: -1, hanging: true, leftItems: [{ item: "alarm_clock" }], rightItems: [{ item: "watch" }] },
        prefixText: "一隻手錶比一個鬧鐘", suffixText: "。",
        options: ["輕", "重"], answer: "輕",
        hint: "看看天平哪一邊向上翹起，向上翹起的那邊物件比較不沉喔！",
        explanation: "右邊放手錶的托盤向上翹起，所以一隻手錶比一個鬧鐘輕。"
      },
      {
        id: "u7_q3", qNum: "3", type: "fill", marks: 1,
        prompt: "下圖天平處於平衡狀態，觀察天平上的砝碼，計算一罐茶葉的重量：",
        visual: {
          type: "balance_scale",
          tilt: 0,
          hanging: false,
          leftItems: [{ item: "tea_tin" }, { weight: "20g" }, { weight: "20g" }],
          rightItems: [{ weight: "100g" }, { weight: "50g" }]
        },
        template: "一罐茶葉重 {0} 克。", placeholders: ["輸入克數"], answers: [["110"]],
        hint: "天平平衡表示左右一樣重！先算出右盤兩個砝碼的總重量，再減去左盤兩個小砝碼的重量吧！",
        explanation: "右邊砝碼共重 100 + 50 = 150 克；減去左邊兩個 20 克砝碼（共 40 克），得茶葉罐重 150 − 40 = 110 克。"
      },
      {
        id: "u7_q4", qNum: "4", type: "fill", marks: 1,
        prompt: "下圖天平處於平衡狀態，左盤每塊曲奇的重量相同，計算每塊曲奇的重量：",
        visual: {
          type: "balance_scale",
          tilt: 0,
          hanging: false,
          leftItems: [{ cookieCluster4: true }, { stack: ["2g", "2g", "2g", "2g"] }],
          rightItems: [{ weight: "100g" }, { weight: "20g" }, { weight: "20g" }]
        },
        template: "每塊曲奇重 {0} 克。", placeholders: ["輸入克數"], answers: [["33"]],
        hint: "先數清楚右盤各砝碼合共多少克，減去左盤疊起來的小砝碼總重量後，再除以左盤曲奇的塊數！",
        explanation: "右邊砝碼共重 100 + 20 + 20 = 140 克；減去左邊 4 個 2 克砝碼（共 8 克），4 塊曲奇共重 132 克；每塊重 132 ÷ 4 = 33 克。"
      },
      {
        id: "u7_q5", qNum: "5", type: "fill", marks: 1,
        prompt: "讀出以下磅秤所顯示的重量：",
        visual: { type: "dial_scale", maxVal: 400, unit: "g", majorCount: 4, subPerMajor: 10, pointerVal: 200, itemLabel: "📌 一盒圖釘" },
        template: "一盒圖釘重 {0} 克。", placeholders: ["輸入克數"], answers: [["200"]],
        hint: "看看磅秤上的紅色指針正好指在鐘面正下方的哪一個整百刻度上？",
        explanation: "指針正好指向 200 g 的刻度，所以一盒圖釘重 200 克。"
      },
      {
        id: "u7_q6", qNum: "6", type: "fill", marks: 1,
        prompt: "讀出以下磅秤所顯示的重量：",
        visual: { type: "dial_scale", maxVal: 800, unit: "g", majorCount: 4, subPerMajor: 10, pointerVal: 680, itemLabel: "💿 一筒光碟" },
        template: "一筒光碟重 {0} 克。", placeholders: ["輸入克數"], answers: [["680"]],
        hint: "每個大格代表二百克，內分十個小格，即每小格是二十克；從六百起再順時針數四小格是多少克？",
        explanation: "600 與 800 之間分 10 小格，每小格為 20 克；指針在 600 後第 4 小格，即 600 + 20 × 4 = 680 克。"
      },
      {
        id: "u7_q7", qNum: "7", type: "multi_fill", marks: 1,
        prompt: "根據以下兩個天平，把物件 A、B、C 由重至輕排列（輸入英文字母）：",
        visual: {
          type: "dual_balance",
          first: { tilt: 1, hanging: true, leftItems: [{ item: "letter_sphere", label: "A" }], rightItems: [{ item: "letter_cube", label: "B" }] },
          second: { tilt: -1, hanging: true, leftItems: [{ item: "letter_cylinder", label: "C" }], rightItems: [{ item: "letter_cube", label: "B" }] }
        },
        template: "（最重） {0} ＞ {1} ＞ {2} （最輕）",
        placeholders: ["最重", "中間", "最輕"],
        answers: [["C"], ["B"], ["A"]],
        hint: "先看左邊天平找出哪一個比較沉，再看右邊天平找出最沉的那一個，就能由重至輕排好順序！",
        explanation: "左圖顯示 B 比 A 重，右圖顯示 C 比 B 重，所以由重至輕是 C ＞ B ＞ A。"
      },
      {
        id: "u7_q8a", qNum: "8(a)", type: "fill", marks: 1,
        prompt: "觀察以下三個平衡的天平，找出物件之間的重量關係：",
        visual: Q8_TRIPLE_BALANCE,
        template: "一個滑鼠的重量等於 {0} 個角柱的重量。", placeholders: ["輸入數量"], answers: [["1"]],
        hint: "對照第一個天平和第三個天平，兩邊都與兩個球一樣重，可以直接代換比較喔！",
        explanation: "1 個滑鼠 = 2 個球，而 2 個球 = 1 個角柱，所以 1 個滑鼠 = 1 個角柱。"
      },
      {
        id: "u7_q8b", qNum: "8(b)", type: "fill", marks: 1,
        prompt: "繼續觀察以下三個平衡的天平，計算等效重量：",
        visual: Q8_TRIPLE_BALANCE,
        template: "3 部平板電腦的重量等於 {0} 個球的重量。", placeholders: ["輸入數量"], answers: [["12"]],
        hint: "先看一部平板等於幾個角柱，再把每個角柱換成球，算出一部平板等於幾個球後再乘以三！",
        explanation: "1 部平板 = 2 個角柱 = 4 個球，所以 3 部平板 = 4 × 3 = 12 個球。"
      },
      {
        id: "u7_q9a", qNum: "9(a)", type: "fill", marks: 1,
        prompt: "讀出以下磅秤上菠蘿的重量（注意題目要求填寫的單位是「克」）：",
        visual: { type: "dial_scale", maxVal: 4, unit: "kg", majorCount: 4, subPerMajor: 10, pointerVal: 2.5, itemLabel: "🍍 一個菠蘿" },
        template: "一個菠蘿重 {0} 克。", placeholders: ["輸入克數"], answers: [["2500"]],
        hint: "先看指針在二公斤和三公斤的正中間（即二公斤五百克），再記住一公斤等於一千克來換算成克！",
        explanation: "指針指在 2 kg 與 3 kg 正中間，即 2 公斤 500 克 = 2500 克。"
      },
      {
        id: "u7_q9b", qNum: "9(b)", type: "fill", marks: 1,
        prompt: "下圖天平處於平衡狀態，觀察右盤的砝碼，計算一個南瓜的重量：",
        visual: {
          type: "balance_scale",
          tilt: 0,
          hanging: false,
          leftItems: [{ item: "pumpkin" }],
          rightItems: [{ weight: "1kg" }, { stack: ["500g", "500g"] }]
        },
        template: "一個南瓜重 {0} 公斤。", placeholders: ["輸入公斤數"], answers: [["2"]],
        hint: "先把右盤兩個疊起來的克砝碼加起來換算成公斤，再加上旁邊的大砝碼，合共是多少公斤？",
        explanation: "500 g + 500 g = 1000 g = 1 kg，再加上 1 kg 砝碼，所以一個南瓜重 1 + 1 = 2 公斤。"
      },
      {
        id: "u7_q10a", qNum: "10(a)", type: "fill", marks: 1,
        prompt: "觀察以下三種水果在磅秤上的重量：",
        visual: Q10_FRUIT_SCALES,
        template: "三種水果中，最重的一種重 {0} 克。", placeholders: ["輸入克數"], answers: [["1500"]],
        hint: "逐一讀出香蕉、橙和車厘子的公斤數（注意橙的指針在一與二正中間），找出最重的那種再換算成克！",
        explanation: "香蕉重 1 kg = 1000 g，橙重 1.5 kg = 1500 g，車厘子重 1.2 kg = 1200 g，所以最重的是橙，重 1500 克。"
      },
      {
        id: "u7_q10b", qNum: "10(b)", type: "combo_fill", marks: 1,
        prompt: "根據三種水果的重量，比較香蕉和車厘子：",
        visual: Q10_FRUIT_SCALES,
        template: "香蕉比車厘子 {0} {1} 克。",
        slots: [
          { kind: "select", options: ["輕", "重"] },
          { kind: "input", placeholder: "相差克數" }
        ],
        answers: [["輕"], ["200"]],
        hint: "先把香蕉和車厘子的重量都換算成克（車厘子一公斤多兩小格），再相減找出相差多少克！",
        explanation: "香蕉重 1000 克，車厘子重 1200 克，1200 − 1000 = 200 克，所以香蕉比車厘子輕 200 克。"
      },
      {
        id: "u7_q10c", qNum: "10(c)", type: "fill", marks: 1,
        prompt: "香蕉每 100 克售 5 元，計算買下圖香蕉所需的價錢：",
        visual: Q10_FRUIT_SCALES,
        template: "買上圖的香蕉需付 {0} 元。", placeholders: ["輸入元數"], answers: [["50"]],
        hint: "上圖的香蕉重一公斤即一千克，想一想一千克裡面包含多少個一百克，再乘以五元！",
        explanation: "香蕉重 1000 克，共有 1000 ÷ 100 = 10 份 100 克，需付 5 × 10 = 50 元。"
      },
      {
        id: "u7_q11a", qNum: "11(a)", type: "fill", marks: 1,
        prompt: "讀出以下磅秤上雞脾的重量：",
        visual: { type: "dial_scale", maxVal: 1000, unit: "g", majorCount: 10, subPerMajor: 2, pointerVal: 450, itemLabel: "🍗 一隻雞脾" },
        template: "一隻雞脾重 {0} g。", placeholders: ["輸入克數"], answers: [["450"]],
        hint: "看看紅色指針正好指在四百與五百之間的正中間刻度上，那代表多少克？",
        explanation: "400 g 與 500 g 正中間的刻度是 450 g，所以一隻雞脾重 450 g。"
      },
      {
        id: "u7_q11b", qNum: "11(b)", type: "fill", marks: 1,
        prompt: "比較下圖中一隻雞脾和一隻雞翼的重量：",
        visual: {
          type: "multi_dial_scales",
          scales: [
            { maxVal: 1000, unit: "g", majorCount: 10, subPerMajor: 2, pointerVal: 450, itemLabel: "🍗 一隻雞脾" },
            { itemLabel: "🍗 一隻雞翼", digitalText: "90 g" }
          ]
        },
        template: "一隻雞脾和一隻雞翼的重量相差 {0} g。", placeholders: ["輸入相差克數"], answers: [["360"]],
        hint: "用剛才讀出雞脾的重量，減去電子磅上顯示雞翼的重量，就可以找到兩者相差多少克！",
        explanation: "雞脾重 450 g，雞翼重 90 g，兩者相差 450 − 90 = 360 g。"
      },
      {
        id: "u7_q12", qNum: "12", type: "pill_choice", marks: 1,
        prompt: "為以下物件選擇最適合的重量單位：",
        prefixText: "一個橙重約 200", suffixText: "。",
        options: ["克 (g)", "公斤 (kg)"], answer: "克 (g)",
        hint: "想一想生活中用手拿一個橙的感覺，它比一公斤輕得多，應該選用較小的重量單位喔！",
        explanation: "一個橙屬於較輕的物件，重約 200 克 (g)。"
      },
      {
        id: "u7_q13", qNum: "13", type: "pill_choice", marks: 1,
        prompt: "為以下人物選擇最適合的重量單位：",
        prefixText: "媽媽的體重是 52", suffixText: "。",
        options: ["克 (g)", "公斤 (kg)"], answer: "公斤 (kg)",
        hint: "人的體重屬於較重的量度，日常量體重時我們通常選用較大的重量單位喔！",
        explanation: "成人的體重通常以公斤計算，媽媽的體重是 52 公斤 (kg)。"
      },
      {
        id: "u7_q14", qNum: "14", type: "fill", marks: 1,
        prompt: "進行重量單位換算：",
        template: "1 公斤 310 克 = {0} 克", placeholders: ["輸入克數"], answers: [["1310"]],
        hint: "一公斤等於一千克，再加上後面的三百一十克，合起來是多少克？",
        explanation: "1 公斤 = 1000 克，1000 + 310 = 1310 克。"
      },
      {
        id: "u7_q15", qNum: "15", type: "fill", marks: 1,
        prompt: "進行重量單位換算：",
        template: "35 公斤 = {0} 克", placeholders: ["輸入克數"], answers: [["35000"]],
        hint: "每一公斤等於一千克，把公斤換算成克只要在數值後面加上三個零就可以了！",
        explanation: "1 公斤 = 1000 克，所以 35 公斤 = 35000 克。"
      },
      {
        id: "u7_q16", qNum: "16", type: "mc", marks: 1,
        prompt: "觀察下圖的天平，以下哪個最有可能是圖中這條魚的重量？",
        visual: {
          type: "balance_scale",
          tilt: 1,
          hanging: true,
          leftItems: [{ item: "fish" }],
          rightItems: [{ weight: "1kg" }]
        },
        options: [
          { key: "A", text: "600 g" },
          { key: "B", text: "1000 g" },
          { key: "C", text: "1500 g" },
          { key: "D", text: "1 kg" }
        ],
        answer: "A",
        hint: "天平放著魚的那邊向上翹起，代表魚比一公斤（即一千克）輕，找找唯一小於一千克的選項！",
        explanation: "右盤 1 kg (1000 g) 下沉，表示魚的重量小於 1000 g，四個選項中只有 A (600 g) 小於 1000 g。"
      },
      {
        id: "u7_q17", qNum: "17", type: "mc", marks: 1,
        prompt: "一個足球重 420 克，以下哪張圖是錯誤的？",
        visual: { type: "q17_football_scales" },
        options: [
          { key: "A", text: "圖 A" },
          { key: "B", text: "圖 B" },
          { key: "C", text: "圖 C" },
          { key: "D", text: "圖 D" }
        ],
        answer: "D",
        hint: "逐張圖核對重量：兩個足球是多少克？加上十克與二十克砝碼又是多少克？天平右盤四個百克砝碼合共比一個足球重還是輕？",
        explanation: "圖 A：420 × 2 = 840 g（正確）；圖 B：指針指在 420 g（正確）；圖 C：420 + 10 + 20 = 450 g（正確）；圖 D：右盤四個 100 g 砝碼共重 400 g，比足球 (420 g) 輕，不應該下沉，所以圖 D 是錯誤的。"
      }
    ]
  });
})();
