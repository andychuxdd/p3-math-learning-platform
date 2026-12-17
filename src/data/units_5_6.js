// 第二批新增單元題庫：單元 5（11–14 除法，18 題）+ 單元 6（15–17 平行線和四邊形，22 題）
// 嚴格遵守：1 分 1 題、零紙本大題標題句、不洩題提示 (Hint)

(function() {
  if (!window.MATH_GAME_DATA || !Array.isArray(window.MATH_GAME_DATA.units)) return;

  function registerUnit(unitObj) {
    const idx = window.MATH_GAME_DATA.units.findIndex(u => u.id === unitObj.id);
    if (idx !== -1) window.MATH_GAME_DATA.units[idx] = unitObj;
    else window.MATH_GAME_DATA.units.push(unitObj);
  }

  // =========================================================================
  // 單元 5：11–14 除法（共 18 題，1 分 1 題，滿分 18 分，Boss 1800 HP）
  // =========================================================================
  registerUnit({
    id: "unit5",
    order: 5,
    lessonRange: "第 11–14 課",
    title: "除法",
    subtitle: "Division",
    iconJunior: "🐻",
    bossJunior: {
      name: "蜂巢巨熊統領",
      title: "森林第五關守衛",
      img: "./assets/images/boss_junior_u5.svg"
    },
    timeLimitMinutes: 30,
    maxScore: 18,
    status: "available",
    badgeNameJunior: "蜂蜜均分小熊",
    description: "一位數除兩位及三位數、有餘數除法、直式填空及日常分配應用題。",
    questions: [
      {
        id: "u5_q1", qNum: "1", type: "fill", marks: 1,
        template: "46 ÷ 2 = {0}", placeholders: ["輸入商"], answers: [["23"]],
        hint: "先把十位的四除以二，再把個位的六除以二，看看組成的兩位數是多少？",
        explanation: "46 ÷ 2 = 23。"
      },
      {
        id: "u5_q2", qNum: "2", type: "multi_fill", marks: 1,
        prompt: "計算有餘數除法（分別填上商和餘數）：",
        template: "88 ÷ 5 = {0} … {1}", placeholders: ["商", "餘數"], answers: [["17"], ["3"]],
        hint: "十位八除以五商一餘三，把個位八落下來變成三十八，再除以五（五七三十五），看看餘下多少？",
        explanation: "88 ÷ 5 = 17…3（5 × 17 + 3 = 88）。"
      },
      {
        id: "u5_q3", qNum: "3", type: "fill", marks: 1,
        template: "712 ÷ 8 = {0}", placeholders: ["輸入商"], answers: [["89"]],
        hint: "百位七不夠除以八，用前兩位七十一除以八（八八六十四）餘七，再把二落下來變成七十二除以八！",
        explanation: "712 ÷ 8 = 89（8 × 89 = 712）。"
      },
      {
        id: "u5_q4", qNum: "4", type: "fill", marks: 1,
        template: "963 ÷ 3 = {0}", placeholders: ["輸入商"], answers: [["321"]],
        hint: "百位、十位、個位三個數字都能剛好被三整除，由高位至低位逐一除以三吧！",
        explanation: "9 ÷ 3 = 3，6 ÷ 3 = 2，3 ÷ 3 = 1，所以 963 ÷ 3 = 321。"
      },
      {
        id: "u5_q5", qNum: "5", type: "fill", marks: 1,
        template: "552 ÷ 4 = {0}", placeholders: ["輸入商"], answers: [["138"]],
        hint: "百位五除以四商一餘一；十五除以四商三餘三；最後三十二除以四剛好整除！",
        explanation: "552 ÷ 4 = 138。"
      },
      {
        id: "u5_q6", qNum: "6", type: "fill", marks: 1,
        template: "72 ÷ 3 ÷ 8 = {0}", placeholders: ["輸入答案"], answers: [["3"]],
        hint: "由左至右依序計算：先算出七十二除以三等於二十四，再把二十四除以八！",
        explanation: "72 ÷ 3 = 24，24 ÷ 8 = 3。"
      },
      {
        id: "u5_q10", qNum: "10", type: "mc", marks: 1,
        prompt: "以下哪道算式的商最大？",
        options: [
          { key: "A", text: "88 ÷ 8" },
          { key: "B", text: "75 ÷ 5" },
          { key: "C", text: "69 ÷ 3" },
          { key: "D", text: "60 ÷ 3" }
        ],
        answer: "C",
        hint: "先分別心算四道算式的商（特別比較最後兩個都是除以三的算式，被除數越大商越大！）。",
        explanation: "A = 11，B = 15，C = 23，D = 20，所以 C 的商最大。"
      },
      {
        id: "u5_q11", qNum: "11", type: "mc", marks: 1,
        prompt: "最大的三位偶數除以最大的一位奇數，商是多少？",
        options: [
          { key: "A", text: "90" },
          { key: "B", text: "110" },
          { key: "C", text: "130" },
          { key: "D", text: "150" }
        ],
        answer: "B",
        hint: "最大的三位偶數是九百九十八，最大的一位奇數是九，列直式把它們相除求商（注意個位不夠除要補零喔！）。",
        explanation: "998 ÷ 9 = 110…8，所以商是 110，答案是 B。"
      },
      {
        id: "u5_q12", qNum: "12", type: "mc", marks: 1,
        prompt: "一個果籃需用梨 6 個。現有梨 69 個，最多可包裝果籃多少個？",
        options: [
          { key: "A", text: "408 個" },
          { key: "B", text: "62 個" },
          { key: "C", text: "12 個" },
          { key: "D", text: "11 個" }
        ],
        answer: "D",
        hint: "用六十九除以六求出商和餘數；剩下的三個梨不夠再包一個完整果籃，所以不能進一喔！",
        explanation: "69 ÷ 6 = 11…3，餘下 3 個不足以多包一籃，最多可包 11 個，答案是 D。"
      },
      {
        id: "u5_q13", qNum: "13", type: "fill", marks: 1,
        prompt: "每份套餐售 180 元，子希和 3 名同學合資買了一份套餐，每人需付多少元？",
        template: "每人需付 {0} 元。", placeholders: ["輸入金額"], answers: [["45"]],
        hint: "小心隱藏人數！「子希和三名同學」總共有多少人平分這份套餐的價錢？",
        explanation: "共有 1 + 3 = 4 人，180 ÷ 4 = 45 元。"
      },
      {
        id: "u5_q14", qNum: "14", type: "fill", marks: 1,
        prompt: "工人把 648 瓶飲料每 6 瓶裝成一盒後，把全部飲料平均運送到 9 個倉庫，每個倉庫分得飲料多少盒？",
        template: "每個倉庫分得飲料 {0} 盒。", placeholders: ["輸入盒數"], answers: [["12"]],
        hint: "分兩步連除：先把六百四十八除以六算出總盒數，再除以九算出每個倉庫分得多少盒！",
        explanation: "648 ÷ 6 = 108 盒，108 ÷ 9 = 12 盒。"
      },
      {
        id: "u5_q15", qNum: "15", type: "word_problem", marks: 1,
        prompt: "君君把 740 隻餃子每 5 隻分成一份，可分成多少份？",
        unitSuffix: "份",
        acceptedEquations: ["740÷5"],
        acceptedAnswers: ["148"],
        hint: "求七百四十裡面包含多少個五，用除法列出橫式，再細心計算直式商數！",
        explanation: "橫式：740 ÷ 5 = 148。答：可分成 148 份。"
      },
      {
        id: "u5_q16", qNum: "16", type: "word_problem", marks: 1,
        hasRemainder: true,
        prompt: "麵包店製作了 860 個麵包，每 6 個裝成一袋出售。最多可分成多少袋？還餘麵包多少個？",
        unitSuffix: "袋", remSuffix: "個",
        acceptedEquations: ["860÷6"],
        acceptedAnswers: ["143"],
        acceptedRemainders: ["2"],
        hint: "用八百六十除以六列出橫式；計算出的商是「最多可分成的袋數」，餘數就是「還餘的麵包個數」。",
        explanation: "橫式：860 ÷ 6 = 143…2。答：最多可分成 143 袋，還餘麵包 2 個。"
      },
      {
        id: "u5_q17", qNum: "17", type: "word_problem", marks: 1,
        prompt: "茶葉店職員把 237 罐茶葉平均分成 5 箱。職員把餘下的茶葉放在其中一箱，這箱有茶葉多少罐？",
        unitSuffix: "罐",
        acceptedEquations: ["237÷5"],
        acceptedAnswers: ["49"],
        hint: "先用二百三十七除以五列出橫式算出每箱原本有幾罐和餘下幾罐；再把原本那箱的罐數「加上餘下的罐數」作為最終答案！",
        explanation: "橫式：237 ÷ 5 = 47…2；把餘下 2 罐放入其中一箱：47 + 2 = 49 罐。"
      },
      {
        id: "u5_q18", qNum: "18", type: "word_problem", marks: 1,
        prompt: "嘉恩把自己有的款項平均分成 4 份，並把其中 1 份分給冠晴。冠晴有 71 元。嘉恩原有款項多少元？",
        unitSuffix: "元",
        acceptedEquations: ["71×4", "4×71"],
        acceptedAnswers: ["284"],
        hint: "小心逆向思考！每份是七十一元，嘉恩原本有完整的四份，求原有總數應該用乘法還是除法？",
        explanation: "橫式：71 × 4 = 284。答：嘉恩原有款項 284 元。"
      },
      {
        id: "u5_q19", qNum: "19", type: "word_problem", marks: 1,
        prompt: "花店裡有 400 朵玫瑰花。店員要把玫瑰花每半打包成一束。要包好所有玫瑰花，最少需要包多少束？",
        unitSuffix: "束",
        acceptedEquations: ["400÷6"],
        acceptedAnswers: ["67"],
        hint: "「半打」是六朵喔！用四百除以六算出商和餘數，剩下的花也要再多包一束才能包完「所有」玫瑰花！",
        explanation: "半打 = 6 朵。橫式：400 ÷ 6 = 66…4；餘下 4 朵需多包 1 束，最少需要 67 束。"
      },
      {
        id: "u5_q20", qNum: "20", type: "long_division_puzzle", marks: 1,
        prompt: "把適當的一位數字填在除法直式方格內：",
        divisionRows: [
          { cells: [{ text: "" }, { text: "2" }, { blank: 0 }], underline: true },
          { cells: [{ text: "3 )" }, { blank: 1 }, { text: "8" }] },
          { cells: [{ text: "" }, { text: "6" }, { text: "" }], underline: true },
          { cells: [{ text: "" }, { text: "1" }, { blank: 2 }] },
          { cells: [{ text: "" }, { blank: 3 }, { text: "8" }], underline: true }
        ],
        answers: [["6"], ["7"], ["8"], ["1"]],
        hint: "由上往下推算：被除數十位減六餘一，想想被除數十位是多少？再把個位的八拉下來，十八除以三商是多少？",
        explanation: "7 − 6 = 1，把 8 落下來得 18；18 ÷ 3 = 6（3 × 6 = 18），所以方格依次填 6、7、8、1。"
      },
      {
        id: "u5_q21", qNum: "21", type: "long_division_puzzle", marks: 1,
        prompt: "把適當的一位數字填在除法直式方格內：",
        divisionRows: [
          { cells: [{ text: "" }, { text: "1" }, { blank: 0 }], underline: true },
          { cells: [{ text: "8 )" }, { blank: 1 }, { text: "5" }] },
          { cells: [{ text: "" }, { blank: 2 }, { text: "" }], underline: true },
          { cells: [{ text: "" }, { text: "1" }, { blank: 3 }] },
          { cells: [{ text: "" }, { text: "" }, { text: "8" }], underline: true },
          { cells: [{ text: "" }, { text: "" }, { blank: 4 }] }
        ],
        answers: [["1"], ["9"], ["8"], ["5"], ["7"]],
        hint: "先看除數八乘商的十位一等於八；哪個一位數減八會餘一？再把個位五落下來得十五，十五減八得出最後餘數！",
        explanation: "95 ÷ 8：十位 9 − 8 = 1，落 5 得 15；商個位 1（8 × 1 = 8），15 − 8 = 7，依次填 1、9、8、5、7。"
      }
    ]
  });

  // =========================================================================
  // 單元 6：15–17 平行線和四邊形（共 22 題，1 分 1 題，滿分 22 分，Boss 2200 HP）
  // =========================================================================
  registerUnit({
    id: "unit6",
    order: 6,
    lessonRange: "第 15–17 課",
    title: "平行線和四邊形",
    subtitle: "Parallel line & Quadrilateral",
    iconJunior: "🦊",
    bossJunior: {
      name: "幻影稜鏡狐妖",
      title: "森林第六關守衛",
      img: "./assets/images/boss_junior_u6.svg"
    },
    timeLimitMinutes: 20,
    maxScore: 22,
    status: "available",
    badgeNameJunior: "幾何拼圖小狐",
    description: "辨認平行線、梯形與平行四邊形的特性及釘板方格圖形推理。",
    questions: [
      {
        id: "u6_q1", qNum: "1", type: "pill_choice", marks: 1,
        visual: { type: "parallel_pair", variant: "curved" },
        prompt: "上圖這組線是不是平行線？",
        prefixText: "判斷結果：", suffixText: "",
        options: ["✓ 是平行線", "✗ 不是平行線"], answer: "✗ 不是平行線",
        hint: "平行線必須是兩條「直線」喔！觀察上圖的線條是直的還是彎曲的？",
        explanation: "圖中是曲線而非直線，因此不是平行線。"
      },
      {
        id: "u6_q2", qNum: "2", type: "pill_choice", marks: 1,
        visual: { type: "parallel_pair", variant: "nonparallel_slant" },
        prompt: "上圖這組線是不是平行線？",
        prefixText: "判斷結果：", suffixText: "",
        options: ["✓ 是平行線", "✗ 不是平行線"], answer: "✗ 不是平行線",
        hint: "試想像把兩條直線一直往右上或左下延長，它們之間的距離保持一樣，還是最後會碰在一起？",
        explanation: "兩條直線傾斜角度不同，向左下延長後會相交，因此不是平行線。"
      },
      {
        id: "u6_q3", qNum: "3", type: "pill_choice", marks: 1,
        visual: { type: "parallel_pair", variant: "vertical_parallel" },
        prompt: "上圖這組線是不是平行線？",
        prefixText: "判斷結果：", suffixText: "",
        options: ["✓ 是平行線", "✗ 不是平行線"], answer: "✓ 是平行線",
        hint: "兩條都是垂直的直線，無論向上或向下無限延長，它們之間的距離始終相等、永不相交。",
        explanation: "兩條垂直線距離處處相等、永不相交，是一組平行線。"
      },
      {
        id: "u6_q4", qNum: "4", type: "pill_choice", marks: 1,
        visual: { type: "parallel_pair", variant: "intersect" },
        prompt: "上圖這組線是不是平行線？",
        prefixText: "判斷結果：", suffixText: "",
        options: ["✓ 是平行線", "✗ 不是平行線"], answer: "✗ 不是平行線",
        hint: "看看這兩條直線有沒有交叉相交在一起？平行線是永不相交的喔！",
        explanation: "兩條直線已經相交，因此不是平行線。"
      },
      {
        id: "u6_q5", qNum: "5", type: "multi_select", marks: 1,
        visual: { type: "dashed_lines", variant: "q5" },
        prompt: "觀察上圖，點選出互相平行的一組虛線（共 2 條）：",
        options: ["線 a", "線 b", "線 c", "線 d", "線 e"],
        answers: ["線 a", "線 b"],
        hint: "找找看圖中哪兩條傾斜方向完全相同的虛線，無論怎樣延長都距離處處相等、永不相交？",
        explanation: "線 a 與線 b 傾斜方向完全相同且永不相交，是一組平行線。"
      },
      {
        id: "u6_q6", qNum: "6", type: "multi_select", marks: 1,
        visual: { type: "dashed_lines", variant: "q6" },
        prompt: "觀察上圖，點選出互相平行的 3 條虛線：",
        options: ["線 a", "線 b", "線 c", "線 d", "線 e", "線 f"],
        answers: ["線 a", "線 b", "線 c"],
        hint: "細看圖中哪三條「由左上斜向右下」的虛線傾斜角度完全一致、彼此距離處處相等？",
        explanation: "線 a、線 b、線 c 三條由左上斜向右下的虛線傾斜度完全相同，互相平行。"
      },
      {
        id: "u6_q7", qNum: "7", type: "multi_select", marks: 1,
        visual: { type: "shape_gallery", variant: "q7" },
        prompt: "以下哪些平面圖形有平行線？（請選出所有正確英文字母）",
        options: ["A", "B", "C", "D"],
        answers: ["A", "C", "D"],
        hint: "正五邊形的對邊都會相交沒有平行線；而長方形、平行四邊形和菱形都有兩對對邊平行喔！",
        explanation: "圖 A（長方形）、C（平行四邊形）、D（菱形）皆有平行線；正五邊形 B 沒有平行線，答案是 A、C、D。"
      },
      {
        id: "u6_q8", qNum: "8", type: "multi_select", marks: 1,
        visual: { type: "shape_gallery", variant: "q8_q9" },
        prompt: "觀察以上平面圖形，選出所有代表「梯形」的英文字母：",
        options: ["A", "B", "C", "D", "E", "F", "G"],
        answers: ["A", "C", "D"],
        hint: "梯形必須是「只有一對」對邊平行的四邊形！檢查哪些圖形上底和下底平行，但左右兩條腰不平行。",
        explanation: "A、C、D 都只有一對對邊平行，屬於梯形。"
      },
      {
        id: "u6_q9", qNum: "9", type: "multi_select", marks: 1,
        visual: { type: "shape_gallery", variant: "q8_q9" },
        prompt: "觀察以上平面圖形，選出所有代表「平行四邊形」的英文字母：",
        options: ["A", "B", "C", "D", "E", "F", "G"],
        answers: ["B", "F", "G"],
        hint: "平行四邊形有「兩對」對邊平行！小心別漏掉長方形和正方形——它們也是特別的平行四邊形喔！（圓角的 E 不是多邊形）",
        explanation: "B、F（長方形）與 G（正方形）都具備兩對對邊平行，皆屬於平行四邊形。"
      },
      {
        id: "u6_q10", qNum: "10", type: "multi_select", marks: 1,
        visual: { type: "shape_gallery", variant: "q10" },
        prompt: "以下哪些圖形是「梯形」？（答案可多於一個）",
        options: ["A", "B", "C", "D"],
        answers: ["A", "D"],
        hint: "梯形四條邊都要是直線，且「只有一對」對邊平行（留意 B 有彎邊不是四邊形，C 是長方形有兩對平行邊！）。",
        explanation: "A 和 D 都是由直線圍成且只有一對對邊平行的梯形。"
      },
      {
        id: "u6_q11", qNum: "11", type: "mc", marks: 1,
        visual: { type: "shape_gallery", variant: "q11" },
        prompt: "以下哪個四邊形「只有一對」對邊平行？",
        options: [
          { key: "A", text: "圖 A" },
          { key: "B", text: "圖 B" },
          { key: "C", text: "圖 C" },
          { key: "D", text: "圖 D" }
        ],
        answer: "D",
        hint: "逐一排除：A 有兩對平行邊，B 上下左右都不平行，C 沒有封閉不是四邊形，剩下哪一個？",
        explanation: "只有圖 D 是封閉四邊形且僅有一對對邊平行，答案是 D。"
      },
      {
        id: "u6_q12", qNum: "12", type: "mc", marks: 1,
        visual: { type: "shape_gallery", variant: "q12_chevron" },
        prompt: "上圖的平面圖形有多少組平行線？",
        options: [
          { key: "A", text: "1 組" },
          { key: "B", text: "2 組" },
          { key: "C", text: "3 組" },
          { key: "D", text: "4 組" }
        ],
        answer: "C",
        hint: "分方向數一數：水平方向有上下兩條邊（一組），加上左右兩組對稱斜邊各成平行，合共多少組？",
        explanation: "上下水平邊 1 組，加上兩對平行斜邊，合共有 3 組平行線，答案是 C。"
      },
      {
        id: "u6_q13", qNum: "13", type: "mc", marks: 1,
        prompt: "以下哪些是「平行四邊形」和「長方形」都具備的性質？\n(1) 兩對對邊長度相等  (2) 四個角都是直角  (3) 兩對對邊平行  (4) 只有一對對邊平行",
        options: [
          { key: "A", text: "只有 (1) 和 (2)" },
          { key: "B", text: "只有 (1) 和 (3)" },
          { key: "C", text: "只有 (2) 和 (3)" },
          { key: "D", text: "只有 (1) 和 (4)" }
        ],
        answer: "B",
        hint: "一般的平行四邊形四個角不一定是直角喔！找出兩者「共同」都一定符合的兩項性質。",
        explanation: "平行四邊形與長方形都具備「兩對對邊長度相等」及「兩對對邊平行」，即 (1) 和 (3)，答案是 B。"
      },
      {
        id: "u6_q14", qNum: "14", type: "mc", marks: 1,
        prompt: "以下哪項描述是「不正確」的？",
        options: [
          { key: "A", text: "正方形和平行四邊形的兩對對邊平行。" },
          { key: "B", text: "梯形一定有直角。" },
          { key: "C", text: "所有長方形皆是平行四邊形。" },
          { key: "D", text: "所有正方形皆是平行四邊形。" }
        ],
        answer: "B",
        hint: "想想等腰梯形（兩邊都斜斜的梯形）有沒有直角？找出說法太絕對、錯誤的那一項！",
        explanation: "梯形不一定有直角（例如等腰梯形便沒有直角），所以不正確的是 B。"
      },
      {
        id: "u6_q15", qNum: "15", type: "combo_fill", marks: 1,
        visual: { type: "shape_gallery", variant: "q15_pentagon" },
        prompt: "冠晴在方格紙上畫了一個五邊形，點選它是由哪兩種圖形拼成的：",
        template: "這個五邊形由 2 個 {0} 形和 3 個 {1} 形組成。",
        slots: [
          { kind: "select", options: ["平行四邊", "梯", "三角", "正方"] },
          { kind: "select", options: ["平行四邊", "梯", "三角", "正方"] }
        ],
        answers: [["平行四邊"], ["梯"]],
        hint: "左上角有一個斜平行四邊形、左下角有一個正方形（正方形也是特別的平行四邊形！），而中間與右邊的三個四邊形都只有一對對邊平行喔！",
        explanation: "左上斜平行四邊形與左下正方形皆屬於平行四邊形（共 2 個），其餘 3 個只有一對對邊平行的四邊形是梯形。"
      },
      {
        id: "u6_q16", qNum: "16", type: "fill", marks: 1,
        visual: { type: "shape_gallery", variant: "q16_para" },
        prompt: "在平行四邊形 ABCD 中，AB 長 8 cm，BC 長 10 cm。不用厘米尺量度，CD 長多少 cm？",
        template: "CD 長 {0} cm。", placeholders: ["輸入長度"], answers: [["8"]],
        hint: "平行四邊形的兩對「對邊長度相等」！看看 CD 的對邊是哪一條邊？",
        explanation: "平行四邊形對邊相等，CD 的對邊是 AB，所以 CD = AB = 8 cm。"
      },
      {
        id: "u6_q17", qNum: "17", type: "mc", marks: 1,
        visual: {
          type: "grid_construct", isDots: false,
          choices: [
            { key: "A", black: [[1,3,4,4]], red: [[1,1,4,1]] },
            { key: "B", black: [[1,3,4,4]], red: [[2,1,5,2]] },
            { key: "C", black: [[1,3,4,4]], red: [[1,2,4,1]] },
            { key: "D", black: [[1,3,4,4]], red: [[2,0,3,3]] }
          ]
        },
        prompt: "哪一幅方格紙上的紅線與黑線「互相平行」？",
        options: [
          { key: "A", text: "圖 A" }, { key: "B", text: "圖 B" },
          { key: "C", text: "圖 C" }, { key: "D", text: "圖 D" }
        ],
        answer: "B",
        hint: "數方格斜度：黑線「向右走三格，向下走一格」，找出紅線也是「向右走三格，向下走一格」的那一幅圖！",
        explanation: "只有圖 B 的紅線與黑線一樣都是向右 3 格、向下 1 格，兩線互相平行，答案是 B。"
      },
      {
        id: "u6_q18", qNum: "18", type: "mc", marks: 1,
        visual: {
          type: "grid_construct", isDots: true,
          choices: [
            { key: "A", black: [[1,4,4,4],[1,4,3,1]], red: [[3,1,6,1],[4,4,6,1]] },
            { key: "B", black: [[1,4,4,4],[1,4,3,1]], red: [[3,1,4,1],[4,4,4,1]] },
            { key: "C", black: [[1,4,4,4],[1,4,3,1]], red: [[3,1,6,2],[4,4,6,2]] },
            { key: "D", black: [[1,4,4,4],[1,4,3,1]], red: [[3,1,4,4]] }
          ]
        },
        prompt: "哪一幅釘板圖加畫的兩條紅線能與原有黑線組成「平行四邊形」？",
        options: [
          { key: "A", text: "圖 A" }, { key: "B", text: "圖 B" },
          { key: "C", text: "圖 C" }, { key: "D", text: "圖 D" }
        ],
        answer: "A",
        hint: "平行四邊形的上下對邊要一樣長且平行（下底長三格，上底也要長三格），左右斜邊的斜度也要完全一樣！",
        explanation: "圖 A 的紅線與黑線上下平行等長（均為 3 格）、左右斜度相同，組成平行四邊形，答案是 A。"
      },
      {
        id: "u6_q19", qNum: "19", type: "mc", marks: 1,
        visual: {
          type: "grid_construct", isDots: true,
          choices: [
            { key: "A", black: [[1,1,5,1],[2,3,4,3]], red: [[1,1,1,3],[5,1,5,3]] },
            { key: "B", black: [[1,1,5,1],[2,3,4,3]], red: [[1,1,4,3],[5,1,2,3]] },
            { key: "C", black: [[1,1,5,1],[2,3,4,3]], red: [[1,1,2,3],[5,1,4,3]] },
            { key: "D", black: [[1,1,5,1],[2,3,4,3]], red: [[2,1,2,3],[4,1,4,3]] }
          ]
        },
        prompt: "哪一幅釘板圖加畫的兩條紅線能與原有黑線組成「梯形」？",
        options: [
          { key: "A", text: "圖 A" }, { key: "B", text: "圖 B" },
          { key: "C", text: "圖 C" }, { key: "D", text: "圖 D" }
        ],
        answer: "C",
        hint: "把上方較長水平黑線的兩端，分別用不交叉的紅線連到下方較短水平黑線的兩端，形成一個封閉的四邊形！",
        explanation: "圖 C 以兩條不平行的斜腰連接上下兩條平行黑線，圍成梯形，答案是 C。"
      },
      {
        id: "u6_q20", qNum: "20", type: "mc", marks: 1,
        visual: {
          type: "grid_construct", isDots: false,
          choices: [
            { key: "A", black: [[2,1,5,1],[5,1,4,3]], red: [[2,1,2,3],[2,3,4,3]] },
            { key: "B", black: [[2,1,5,1],[5,1,4,3]], red: [[2,1,1,3],[1,3,4,3]] },
            { key: "C", black: [[2,1,5,1],[5,1,4,3]], red: [[2,1,0,3],[0,3,4,3]] },
            { key: "D", black: [[2,1,5,1],[5,1,4,3]], red: [[2,1,3,3],[3,3,4,3]] }
          ]
        },
        prompt: "哪一幅方格紙加畫的紅線能與黑線組成「平行四邊形」？",
        options: [
          { key: "A", text: "圖 A" }, { key: "B", text: "圖 B" },
          { key: "C", text: "圖 C" }, { key: "D", text: "圖 D" }
        ],
        answer: "B",
        hint: "右邊黑色斜邊是「向下兩格、向左一格」，所以左邊紅線也要「向下兩格、向左一格」，且下底要長三格！",
        explanation: "只有圖 B 左右兩邊斜度相同且上下底均為 3 格，組成平行四邊形，答案是 B。"
      },
      {
        id: "u6_q21", qNum: "21", type: "mc", marks: 1,
        visual: {
          type: "grid_construct", isDots: false,
          choices: [
            { key: "A", black: [[1,1,4,1],[1,1,1,3]], red: [[4,1,4,3],[1,3,4,3]] },
            { key: "B", black: [[1,1,4,1],[1,1,1,3]], red: [[4,1,5,2],[1,3,5,2]] },
            { key: "C", black: [[1,1,4,1],[1,1,1,3]], red: [[4,1,1,3]] },
            { key: "D", black: [[1,1,4,1],[1,1,1,3]], red: [[4,1,5,3],[1,3,5,3]] }
          ]
        },
        prompt: "哪一幅方格紙加畫的兩條紅線能與原有黑線組成「梯形」？",
        options: [
          { key: "A", text: "圖 A" }, { key: "B", text: "圖 B" },
          { key: "C", text: "圖 C" }, { key: "D", text: "圖 D" }
        ],
        answer: "D",
        hint: "梯形「只有一對」對邊平行！圖 A 是長方形（兩對平行），找出上下底平行但右邊斜斜的那幅圖！",
        explanation: "圖 D 上下底平行且長度不同（上底 3 格、下底 4 格），左垂直右斜，是一個直角梯形，答案是 D。"
      },
      {
        id: "u6_q22", qNum: "22", type: "combo_fill", marks: 1,
        visual: { type: "shape_gallery", variant: "q22_geoboard" },
        prompt: "小豐用橡皮圈在上面的釘板上圍出長方形 ABCD。當 A 點移到 M 點時，要把橡皮圈由 B 點與 C 點分別移到哪一點，才能圍出一個「沒有直角」的平行四邊形？",
        template: "B 點移到 {0} 點，C 點移到 {1} 點。",
        slots: [
          { kind: "select", options: ["O", "P", "N", "M"] },
          { kind: "select", options: ["N", "O", "P", "M"] }
        ],
        answers: [["O"], ["N"]],
        hint: "A 移到 M 後，DM 變成一條向右斜一格的邊！要令對邊也向右斜一格且上下底等長（都是兩格），想想上排和下排的頂點應移去哪裡？",
        explanation: "A 移到 M 後，DM 向右斜 1 格；把 B 移到 O（上底 MO = 2 格），C 移到 N（下底 DN = 2 格，NO 亦向右斜 1 格），圍成平行四邊形 DMON。"
      }
    ]
  });
})();
