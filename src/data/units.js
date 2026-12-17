// 荃灣公立何傳耀紀念小學 — 數學科 三年級 網上自學平台 題庫與角色／魔王設定
// 規格：
// 1. 所有題目統一為 1 分 1 題 (marks: 1)，單元滿分 = 該單元總題數，魔王總血量 = 題數 × 100 HP。
// 2. 已徹底移除所有紙本試卷大題指示句（如「(一) 看看下面的算柱…」等）。
// 3. 初小（P1–P3）與高小（P4–P6）主題於登入時依年級嚴格鎖定，學生可在所屬主題內自選出戰角色 Icon 與專屬攻擊特效。

window.MATH_GAME_DATA = {
  schoolName: "荃灣公立何傳耀紀念小學",
  courseTitle: "數學科 三年級 網上自學平台",
  gradeLevelMode: "junior", // 本專案上載題庫為初小（三年級），全站嚴格鎖定初小森林介面，不開放任何使用者切換至高小介面
  hpPerMark: 100,          // 每 1 分可扣減魔王 100 HP
  secondAttemptRatio: 0.6, // 首次答對得 1 分（暴擊 -100 HP），看提示後第 2 次答對得 0.6 分（追擊 -60 HP）
  heroes: {
    junior: [
      {
        id: "owl_mage",
        name: "貓頭鷹星光法師",
        skillName: "黃金星光魔法彈",
        fxType: "star",
        fxColor: "#f59e0b",
        fxGlow: "#fde047",
        weaponEmoji: "🌟",
        img: "./assets/images/mascot_junior.png",
        desc: "擅長發射閃耀星光魔法攻擊魔王！"
      },
      {
        id: "fox_knight",
        name: "小狐狸森林劍士",
        skillName: "翡翠旋風劍氣斬",
        fxType: "slash",
        fxColor: "#10b981",
        fxGlow: "#6ee7b7",
        weaponEmoji: "🗡️",
        img: "./assets/images/hero_junior_fox.png",
        desc: "揮動森林之劍劈出高速翡翠劍氣！"
      },
      {
        id: "bunny_archer",
        name: "白兔疾風神射手",
        skillName: "彩虹光矢連射",
        fxType: "arrow",
        fxColor: "#ec4899",
        fxGlow: "#f9a8d4",
        weaponEmoji: "🏹",
        img: "./assets/images/hero_junior_bunny.png",
        desc: "百發百中的彩虹光箭穿透魔王防線！"
      },
      {
        id: "bear_paladin",
        name: "小熊橡果星杖手",
        skillName: "黃金星杖震地波",
        fxType: "star",
        fxColor: "#ea580c",
        fxGlow: "#fde047",
        weaponEmoji: "🪄",
        img: "./assets/images/hero_junior_bear.png",
        desc: "高舉黃金星辰法杖釋放閃耀震地波！"
      }
    ],
    senior: [
      {
        id: "astro_nav",
        name: "星際光翼領航員",
        skillName: "量子離子光束",
        fxType: "laser",
        fxColor: "#38bdf8",
        fxGlow: "#bae6fd",
        weaponEmoji: "⚡",
        img: "./assets/images/mascot_senior.png",
        desc: "鎖定座標發射高能量子離子雷射！"
      },
      {
        id: "cyber_blade",
        name: "幻影雷霆機甲劍士",
        skillName: "霓虹電漿雙刃斬",
        fxType: "slash",
        fxColor: "#a855f7",
        fxGlow: "#e9d5ff",
        weaponEmoji: "⚔️",
        img: "./assets/images/hero_senior_blade.png",
        desc: "超高速瞬移揮出十字紫電雙刃斬！"
      },
      {
        id: "nova_gunner",
        name: "超新星重砲遊俠",
        skillName: "軌道電磁脈衝砲",
        fxType: "cannon",
        fxColor: "#f97316",
        fxGlow: "#fed7aa",
        weaponEmoji: "☄️",
        img: "./assets/images/hero_senior_gunner.png",
        desc: "充能轟出超新星烈焰電磁砲彈！"
      },
      {
        id: "mecha_dragon",
        name: "銀河機械龍騎士",
        skillName: "星雲龍息衝擊波",
        fxType: "dragon",
        fxColor: "#14b8a6",
        fxGlow: "#99f6e4",
        weaponEmoji: "🐉",
        img: "./assets/images/hero_senior_dragon.png",
        desc: "召喚星雲能量巨龍轟擊敵陣！"
      }
    ]
  },
  units: [
    {
      id: "unit1",
      order: 1,
      lessonRange: "第 1–2 課",
      title: "五位數與比較數的大小",
      subtitle: "5-digit numbers & Comparing numbers",
      iconJunior: "🦉",
      iconSenior: "🪐",
      bossJunior: {
        name: "迷宮木紋石像怪",
        title: "森林第一關守衛",
        img: "./assets/images/boss_junior_u1.png"
      },
      bossSenior: {
        name: "量子矩陣巨像",
        title: "星域第一區魔王",
        img: "./assets/images/boss_senior_u1.png"
      },
      timeLimitMinutes: 20,
      maxScore: 21,
      status: "available",
      badgeNameJunior: "森林數位小勇者",
      badgeNameSenior: "星際座標領航員",
      description: "認識算柱與五位數位值、讀法寫法、數列規律及比較五位數大小。",
      questions: [
        {
          id: "u1_q1",
          qNum: "1",
          type: "multi_fill",
          marks: 1,
          allOrNothing: true,
          visual: { type: "abacus", rods: [4, 1, 6, 0, 6] },
          template: "{0} 在萬位，表示 {1} ；",
          placeholders: ["數字", "表示數值"],
          answers: [["4"], ["40000"]],
          hint: "先數一數最左邊「萬位」算柱上有多少粒算珠；每一粒萬位算珠代表一萬，想想它表示的數值是多少？",
          explanation: "萬位算柱上有 4 粒算珠，所以 4 在萬位，表示 40000。"
        },
        {
          id: "u1_q2",
          qNum: "2",
          type: "multi_fill",
          marks: 1,
          allOrNothing: true,
          visual: { type: "abacus", rods: [4, 1, 6, 0, 6] },
          template: "{0} 在百位，表示 {1} ；",
          placeholders: ["數字", "表示數值"],
          answers: [["6"], ["600"]],
          hint: "數一數正中間「百位」算柱上有多少粒算珠；每一粒百位算珠代表一百。",
          explanation: "百位算柱上有 6 粒算珠，所以 6 在百位，表示 600。"
        },
        {
          id: "u1_q3",
          qNum: "3",
          type: "multi_fill",
          marks: 1,
          allOrNothing: true,
          visual: { type: "abacus", rods: [4, 1, 6, 0, 6] },
          template: "{0} 在十位，表示 {1} ；",
          placeholders: ["數字", "表示數值"],
          answers: [["0"], ["0"]],
          hint: "觀察右起第二根「十位」算柱，上面有沒有算珠？沒有算珠時應填哪個數字，表示的數值又是多少？",
          explanation: "十位算柱上沒有算珠，所以 0 在十位，表示 0。"
        },
        {
          id: "u1_q4",
          qNum: "4",
          type: "multi_fill",
          marks: 1,
          allOrNothing: true,
          template: "52080 = 50000 + 2000 + {0} + {1} + 0",
          placeholders: ["百位數值", "十位數值"],
          answers: [["0"], ["80"]],
          hint: "按萬位、千位、百位、十位、個位的順序拆解這個五位數：第一格填「百位」表示的數值，第二格填「十位」表示的數值。",
          explanation: "52080 的百位沒有數值（填 0），十位是 8（表示 80），所以 52080 = 50000 + 2000 + 0 + 80 + 0。"
        },
        {
          id: "u1_q5",
          qNum: "5",
          type: "fill",
          inputMode: "text",
          marks: 1,
          template: "20082 讀作 {0} 。",
          placeholders: ["輸入中文讀法"],
          answers: [["二萬零八十二"]],
          hint: "由萬位開始用中文字讀出：當千位和百位連續出現兩個零時，中間只需讀出一個「零」字，十位記得讀出「幾十」。",
          explanation: "20082 萬位是二萬，千位與百位連續兩個 0 只讀一個「零」，十位及個位是八十二，合讀作「二萬零八十二」。"
        },
        {
          id: "u1_q6",
          qNum: "6",
          type: "fill",
          marks: 1,
          prompt: "在 48215 這個數中，哪個數字表示的數值最小？",
          template: "答案：{0}",
          placeholders: ["填一個數字"],
          answers: [["5"]],
          hint: "小心陷阱！題目問的是哪個數字「表示的數值」最小（例如十位的一代表十，個位的數字只代表幾），請找出位於最低數位（個位）的那個數字。",
          explanation: "在 48215 中，1 在十位表示 10，而 5 在個位只表示 5（最小），所以答案是 5。"
        },
        {
          id: "u1_q7a",
          qNum: "7(a)",
          type: "sequence_fill",
          marks: 1,
          allOrNothing: true,
          prompt: "依規律，在空格內填上適當的數：",
          sequenceItems: [
            { blankIndex: 0 },
            { fixed: "53872" },
            { blankIndex: 1 },
            { blankIndex: 2 },
            { fixed: "53866" }
          ],
          answers: [["53874"], ["53870"], ["53868"]],
          hint: "觀察第二格到第五格：往右走了三步，數值共減少了六。想想每走一步相差多少？往左推第一格則要把步距加回去喔！",
          explanation: "數列每格減少 2：第一格是 53872 + 2 = 53874；第三、四格依次是 53870、53868。"
        },
        {
          id: "u1_q7b",
          qNum: "7(b)",
          type: "pill_choice",
          marks: 1,
          prompt: "承上題（由 53872 排到 53866），這組數列是順數還是倒數？",
          prefixText: "這是（",
          suffixText: "）。",
          options: ["順數", "倒數"],
          answer: "倒數",
          hint: "觀察數列由左至右的變化：數字是越來越大，還是越來越小？由大至小數屬於哪一種？",
          explanation: "因為數字由大至小排列（每次減 2），所以這是「倒數」。"
        },
        {
          id: "u1_q8a",
          qNum: "8(a)",
          type: "compare_choice",
          marks: 1,
          prompt: "選出 > 或 < 填在圈內：",
          leftVal: "27800",
          rightVal: "27540",
          options: [">", "<"],
          answer: ">",
          hint: "兩個五位數的萬位和千位都相同，接著請比較「百位」數字誰比較大，符號的開口要朝向較大的那個數！",
          explanation: "萬位都是 2、千位都是 7，百位 8 比 5 大，所以 27800 > 27540。"
        },
        {
          id: "u1_q8b",
          qNum: "8(b)",
          type: "compare_choice",
          marks: 1,
          prompt: "選出 > 或 < 填在圈內：",
          leftVal: "37805",
          rightVal: "37850",
          options: [">", "<"],
          answer: "<",
          hint: "這兩個數的萬位、千位和百位都一模一樣，請比較「十位」數字的大小，符號尖端指向較小的數。",
          explanation: "前三位都是 378，比較十位：0 比 5 小，所以 37805 < 37850。"
        },
        {
          id: "u1_q9",
          qNum: "9",
          type: "multi_fill",
          marks: 1,
          allOrNothing: true,
          visual: {
            type: "table",
            headers: ["產品", "電腦產品", "衣服", "家庭電器"],
            rows: [["數量", "9776", "80013", "73029"]]
          },
          prompt: "以下是花田屋售出產品的數量。把售出產品數量（填數字）由少至多排列出來：",
          template: "答案：{0} ， {1} ， {2}",
          placeholders: ["最少數量", "中間數量", "最多數量"],
          answers: [["9776"], ["73029"], ["80013"]],
          hint: "先看每個數字是幾位數：四位數一定比五位數少！剩下的兩個五位數再比較萬位數字，由小排到大。",
          explanation: "四位數 9776 最少；五位數中萬位 7 小於 8，所以由少至多排列是：9776 ， 73029 ， 80013。"
        },
        {
          id: "u1_q10a",
          qNum: "10(a)",
          type: "fill",
          marks: 1,
          visual: { type: "cards", cards: ["4", "6", "0", "1", "3"] },
          prompt: "利用以上五張數卡排出最小的五位數：",
          template: "最小的五位數：{0}",
          placeholders: ["輸入五位數"],
          answers: [["10346"]],
          hint: "五位數的最高位（萬位）不能是零喔！先挑除零以外最小的那張卡放萬位，接著把零放千位，其餘由小至大排好。",
          explanation: "萬位不能放 0，最小放 1，千位放 0，百、十、個位由小至大放 3、4、6，得 10346。"
        },
        {
          id: "u1_q10b",
          qNum: "10(b)",
          type: "fill",
          marks: 1,
          visual: { type: "cards", cards: ["4", "6", "0", "1", "3"] },
          prompt: "利用以上五張數卡排出最大的五位偶數：",
          template: "最大的五位偶數：{0}",
          placeholders: ["輸入五位數"],
          answers: [["64310"]],
          hint: "要令五位數最大，請由左至右把數卡由大至小排列，最後確認個位是否雙數（偶數）。",
          explanation: "由大至小排列為 64310，個位 0 是偶數，因此最大的五位偶數是 64310。"
        },
        {
          id: "u1_q11",
          qNum: "11",
          type: "mc",
          marks: 1,
          prompt: "下列哪個數的百位數字是「3」？",
          options: [
            { key: "A", text: "24 030" },
            { key: "B", text: "43 852" },
            { key: "C", text: "69 423" },
            { key: "D", text: "81 300" }
          ],
          answer: "D",
          hint: "從最右邊的個位往左數：個位、十位、百位（即右起第三個數字），檢查哪個選項右起第三位符合要求。",
          explanation: "81 300 的百位（右起第三位）是 3（A 在十位、B 在千位、C 在個位），所以答案是 D。"
        },
        {
          id: "u1_q12",
          qNum: "12",
          type: "mc",
          marks: 1,
          prompt: "在 23556 這個數裏，兩個「5」表示的數值相差多少？",
          options: [
            { key: "A", text: "5500" },
            { key: "B", text: "4500" },
            { key: "C", text: "450" },
            { key: "D", text: "550" }
          ],
          answer: "C",
          hint: "左邊那個位於「百位」，右邊那個位於「十位」。先寫出它們各自代表的數值，再用減法算出「相差」多少！",
          explanation: "百位的 5 表示 500，十位的 5 表示 50，相差 500 − 50 = 450，所以答案是 C。"
        },
        {
          id: "u1_q13",
          qNum: "13",
          type: "mc",
          marks: 1,
          prompt: "下列哪個數是「七萬零一十」？",
          options: [
            { key: "A", text: "71000" },
            { key: "B", text: "70001" },
            { key: "C", text: "70100" },
            { key: "D", text: "70010" }
          ],
          answer: "D",
          hint: "對照萬、千、百、十、個五個位置：「七萬」放萬位，「一十」放十位，其餘千位、百位與個位都是零。",
          explanation: "萬位是 7、十位是 1，千位、百位、個位補 0，即 70010，答案是 D。"
        },
        {
          id: "u1_q14",
          qNum: "14",
          type: "mc",
          marks: 1,
          prompt: "以下哪一個數是最接近 24000 的五位數？",
          options: [
            { key: "A", text: "20000" },
            { key: "B", text: "23980" },
            { key: "C", text: "24050" },
            { key: "D", text: "25550" }
          ],
          answer: "B",
          hint: "分別用減法算算看中間兩個最接近的選項與二萬四千相差多少，距離較短的那個數就最接近！",
          explanation: "24000 − 23980 = 20；24050 − 24000 = 50。相差 20 更近，所以答案是 B。"
        },
        {
          id: "u1_q15",
          qNum: "15",
          type: "fill",
          marks: 1,
          prompt: "用阿拉伯數字寫出「三萬零二十」。",
          template: "答案：{0}",
          placeholders: ["輸入五位數"],
          answers: [["30020"]],
          hint: "先畫出五個數位空位：萬位寫三，十位寫二，沒有讀出數值的千位、百位和個位全部填上零。",
          explanation: "三萬（萬位 3）、千位 0、百位 0、二十（十位 2、個位 0），合寫為 30020。"
        },
        {
          id: "u1_q16",
          qNum: "16",
          type: "fill",
          marks: 1,
          template: "最小的五位奇數是 {0} 。",
          placeholders: ["輸入五位數"],
          answers: [["10001"]],
          hint: "最小的五位數是一萬，但一萬的個位是零（屬於偶數）；把一萬往上加一，變成最小的五位單數（奇數）是多少？",
          explanation: "最小的五位數是 10000（偶數），因此最小的五位奇數是 10001。"
        },
        {
          id: "u1_q17",
          qNum: "17",
          type: "fill",
          marks: 1,
          visual: { type: "cards", cards: ["8", "3", "0", "1", "6", "7"] },
          prompt: "用「8、3、0、1、6、7」組成一個千位數字是「8」，而十位數字是「0」的最大的五位偶數。",
          template: "答案：{0}",
          placeholders: ["輸入五位數"],
          answers: [["78306"]],
          hint: "這裡有六個數字，只需選五個組成五位數！先把千位和十位固定好，再看餘下四個數字中只有哪一個雙數可以放在「個位」，最後挑最大的數字放萬位與百位。",
          explanation: "千位放 8、十位放 0 後，餘下 3、1、6、7。偶數個位必放唯一的雙數 6，再把最大的 7 放萬位、3 放百位，得 78306。"
        },
        {
          id: "u1_q18",
          qNum: "18",
          type: "fill",
          marks: 1,
          visual: { type: "banner_text", text: "10100 ， ★ ， 10500 ， ▲ ， 10900" },
          prompt: "以上的數依規律排列，▲ 代表的數是甚麼？",
          template: "答案：{0}",
          placeholders: ["輸入五位數"],
          answers: [["10700"]],
          hint: "由第一個數跳兩步到第三個數共增加了四百，想想每跳一步增加多少？把第三個數加上一步的差距就是 ▲ 了！",
          explanation: "每格順數加 200（10100 → 10300 → 10500 → 10700 → 10900），所以 ▲ 代表 10700。"
        }
      ]
    },
    {
      id: "unit2",
      order: 2,
      lessonRange: "第 3–5 課",
      title: "乘法",
      subtitle: "Multiplication",
      iconJunior: "🐿️",
      iconSenior: "🚀",
      bossJunior: {
        name: "貪吃松果鎧甲龍",
        title: "森林第二關守衛",
        img: "./assets/images/boss_junior_u2.png"
      },
      bossSenior: {
        name: "超新星電漿泰坦",
        title: "星域第二區魔王",
        img: "./assets/images/boss_senior_u2.png"
      },
      timeLimitMinutes: 30,
      maxScore: 18,
      status: "available",
      badgeNameJunior: "松果乘法大王",
      badgeNameSenior: "超光速倍增艦長",
      description: "掌握一位數乘兩位及三位數直式、乘法巧算、估算、直式推理及列式應用題。",
      questions: [
        {
          id: "u2_q1",
          qNum: "1",
          type: "fill",
          marks: 1,
          visual: { type: "vertical_mult", top: "90", bottom: "6" },
          template: "答案：{0}",
          placeholders: ["輸入積"],
          answers: [["540"]],
          hint: "先用六乘個位的零寫在個位，再用六乘十位的九（想想六九是多少個十）。",
          explanation: "90 × 6 = 540。"
        },
        {
          id: "u2_q2",
          qNum: "2",
          type: "fill",
          marks: 1,
          visual: { type: "vertical_mult", top: "65", bottom: "5" },
          template: "答案：{0}",
          placeholders: ["輸入積"],
          answers: [["325"]],
          hint: "個位五乘五等於二十五（個位寫五並向十位進二）；十位六乘五之後，別忘了加上進位的二喔！",
          explanation: "個位 5 × 5 = 25（進 2），十位 6 × 5 + 2 = 32，所以 65 × 5 = 325。"
        },
        {
          id: "u2_q3",
          qNum: "3",
          type: "fill",
          marks: 1,
          visual: { type: "vertical_mult", top: "236", bottom: "3" },
          template: "答案：{0}",
          placeholders: ["輸入積"],
          answers: [["708"]],
          hint: "由右至左逐位乘三：個位六乘三向十位進一；十位三乘三加一剛好滿十，十位寫零並向百位進一；最後算百位二乘三加進位。",
          explanation: "個位 6 × 3 = 18（寫 8 進 1），十位 3 × 3 + 1 = 10（寫 0 進 1），百位 2 × 3 + 1 = 7，得 708。"
        },
        {
          id: "u2_q4",
          qNum: "4",
          type: "fill",
          marks: 1,
          template: "8 × 43 = {0}",
          placeholders: ["輸入答案"],
          answers: [["344"]],
          hint: "可在草稿列直式算四十三乘八：個位三乘八等於二十四（進二），十位四乘八再加上進位的二。",
          explanation: "8 × 43 = 344。"
        },
        {
          id: "u2_q5",
          qNum: "5",
          type: "fill",
          marks: 1,
          template: "302 × 9 = {0}",
          placeholders: ["輸入答案"],
          answers: [["2718"]],
          hint: "小心中間的零！個位二乘九等於十八（向十位進一），十位零乘九等於零，加上進位的一後十位是多少？最後再算百位三乘九。",
          explanation: "個位 2 × 9 = 18（寫 8 進 1），十位 0 × 9 + 1 = 1，百位 3 × 9 = 27，得 2718。"
        },
        {
          id: "u2_q6",
          qNum: "6",
          type: "fill",
          marks: 1,
          template: "4 × 9 × 25 = {0}",
          placeholders: ["輸入答案"],
          answers: [["900"]],
          hint: "巧算小錦囊：連乘算式可以先調換順序！先把頭尾兩個數（四與二十五）相乘湊成整百，再乘以中間那個數。",
          explanation: "先算 4 × 25 = 100，再算 100 × 9 = 900。"
        },
        {
          id: "u2_q7",
          qNum: "7",
          type: "mc",
          marks: 1,
          prompt: "估計 762 × 8 的結果約是多少？",
          options: [
            { key: "A", text: "6000" },
            { key: "B", text: "6400" },
            { key: "C", text: "6800" },
            { key: "D", text: "7200" }
          ],
          answer: "B",
          hint: "先把三位數取近似值到最接近的「整百數」（看看十位數字是六，應進位變成幾百？），再乘以八。",
          explanation: "762 約是 800，800 × 8 = 6400，所以答案是 B。"
        },
        {
          id: "u2_q8",
          qNum: "8",
          type: "mc",
          marks: 1,
          prompt: "用 5、6 和 0 組成一個最小的三位偶數，這個數和 7 相乘的結果是甚麼？",
          options: [
            { key: "A", text: "3036" },
            { key: "B", text: "3360" },
            { key: "C", text: "3542" },
            { key: "D", text: "3920" }
          ],
          answer: "C",
          hint: "分兩步計算：第一，百位不能是零且個位要是偶數，先排出最小的三位偶數（五百零幾）；第二，把這個數乘以七（留意五七三十五，別誤乘六喔！）。",
          explanation: "用 5、6、0 組成的最小三位偶數是 506，506 × 7 = 3542，所以正確答案是 C。"
        },
        {
          id: "u2_q9",
          qNum: "9",
          type: "vertical_puzzle",
          marks: 1,
          allOrNothing: true,
          prompt: "在直式方格內填上適當的一位數字：",
          puzzleLayout: {
            row1: [{ blank: 0 }, { digit: "7" }],
            op: "×",
            row2: [{ digit: "5" }],
            result: [{ digit: "4" }, { blank: 1 }, { blank: 2 }]
          },
          acceptedAnswerSets: [
            ["8", "3", "5"],
            ["9", "8", "5"]
          ],
          hint: "先看個位：七乘五等於三十五，所以最右下角方格必填五並向十位進三；再想想被乘數的十位填哪個數字，乘五加三後百位會是四（四十幾）？",
          explanation: "個位 7 × 5 = 35（右下格填 5，進 3）；十位填 8 得 87 × 5 = 435，或填 9 得 97 × 5 = 485，兩組答案都完全正確！"
        },
        {
          id: "u2_q10",
          qNum: "10",
          type: "vertical_puzzle",
          marks: 1,
          allOrNothing: true,
          prompt: "在直式方格內填上適當的一位數字：",
          puzzleLayout: {
            row1: [{ digit: "4" }, { digit: "1" }, { digit: "6" }],
            op: "×",
            row2: [{ blank: 0 }],
            result: [{ blank: 1 }, { blank: 2 }, { digit: "2" }]
          },
          acceptedAnswerSets: [
            ["2", "8", "3"]
          ],
          hint: "看個位：六乘哪個數字尾數會是二？再留意下方的積只有「三位數」（沒有千位），想想乘數應該填較小的那個數還是較大的？",
          explanation: "因積是三位數，乘數只能填 2（若填 7 積會變成四位數 2912）：416 × 2 = 832，所以方格依次填 2、8、3。"
        },
        {
          id: "u2_q11",
          qNum: "11",
          type: "fill",
          marks: 1,
          prompt: "每枝原子筆售 18 元。梁老師和 3 位同事各買了 1 枝，他們共需付多少元？",
          template: "他們共需付 {0} 元。",
          placeholders: ["輸入金額"],
          answers: [["72"]],
          hint: "小心看清楚人數！「梁老師和三位同事」加起來總共有幾個人？先算出買筆總人數，再乘以每枝筆的價錢。",
          explanation: "梁老師加 3 位同事共 4 人，18 × 4 = 72（元）。"
        },
        {
          id: "u2_q12",
          qNum: "12",
          type: "fill",
          marks: 1,
          prompt: "體育館 A 可容納觀眾 125 個，體育館 B 可容納的觀眾人數是體育館 A 的 6 倍。體育館 B 可容納觀眾多少個？",
          template: "體育館 B 可容納觀眾 {0} 個。",
          placeholders: ["輸入人數"],
          answers: [["750"]],
          hint: "體育館 B 的人數是 A 的倍數，請把體育館 A 可容納的人數乘以六，小心連續進位。",
          explanation: "125 × 6 = 750（個）。"
        },
        {
          id: "u2_q13",
          qNum: "13",
          type: "fill",
          marks: 1,
          prompt: "文具店有曲別針 4 袋，每袋有 5 盒，每盒有 100 個。文具店共有曲別針多少個？",
          template: "文具店共有曲別針 {0} 個。",
          placeholders: ["輸入數量"],
          answers: [["2000"]],
          hint: "先用乘法算出四袋合共有多少「盒」，再把總盒數乘以每盒的一百個。",
          explanation: "4 × 5 × 100 = 20 × 100 = 2000（個）。"
        },
        {
          id: "u2_q14",
          qNum: "14",
          type: "fill",
          marks: 1,
          prompt: "子生計算 250 × 4 時，把被乘數的百位數字和十位數字對調了，子生計算出的結果是多少？",
          template: "子生計算出的結果是 {0} 。",
          placeholders: ["輸入結果"],
          answers: [["2080"]],
          hint: "先把原本三位數的「百位」和「十位」數字互換位置（個位保持是零），寫出對調後的新三位數，再把它乘以四！",
          explanation: "250 的百位與十位對調後變成 520，計算 520 × 4 = 2080。"
        },
        {
          id: "u2_q15",
          qNum: "15",
          type: "word_problem",
          marks: 1,
          prompt: "一盒迷你月餅有 8 個，56 盒共有迷你月餅多少個？",
          unitSuffix: "個",
          acceptedEquations: ["8×56", "56×8"],
          acceptedAnswers: ["448"],
          hint: "每盒有八個，有五十六盒，請在「橫式」欄輸入兩個數相乘的算式（可點按下方 × 符號按鈕），並在「答案」欄填上計算結果。",
          explanation: "橫式：8 × 56 = 448。答：56 盒共有迷你月餅 448 個。"
        },
        {
          id: "u2_q16",
          qNum: "16",
          type: "word_problem",
          marks: 1,
          prompt: "子超每月有零用錢 208 元，他已儲蓄了半年的零用錢，即他儲蓄了多少元？",
          unitSuffix: "元",
          acceptedEquations: ["208×6", "6×208"],
          acceptedAnswers: ["1248"],
          hint: "想想「半年」等於多少個月？（一年有十二個月，半年就是它的一半！）請用每月零用錢乘以半年的月數列出橫式。",
          explanation: "半年有 6 個月。橫式：208 × 6 = 1248。答：即他儲蓄了 1248 元。"
        },
        {
          id: "u2_q17",
          qNum: "17",
          type: "word_problem",
          marks: 1,
          prompt: "西餅店每天製作蛋撻 4 打，一星期共製作蛋撻多少個？",
          unitSuffix: "個",
          acceptedEquations: ["12×4×7", "4×12×7", "12×7×4", "7×12×4", "4×7×12", "7×4×12"],
          acceptedAnswers: ["336"],
          hint: "注意兩個生活單位：「一打」代表十二個，「一星期」代表七天！把每打個數、每天打數及一星期天數連乘列出橫式吧！",
          explanation: "1 打 = 12 個，1 星期 = 7 天。橫式：12 × 4 × 7 = 48 × 7 = 336。答：一星期共製作蛋撻 336 個。"
        },
        {
          id: "u2_q18",
          qNum: "18",
          type: "word_problem",
          marks: 1,
          prompt: "兩棵大樹相距 64 米，小狗在兩棵大樹之間來回跑了 8 次，共跑了多少米？",
          unitSuffix: "米",
          acceptedEquations: ["64×2×8", "64×8×2", "2×64×8", "8×64×2", "2×8×64", "8×2×64"],
          acceptedAnswers: ["1024"],
          hint: "小心「來回」的意思！來回跑一次代表去一程再回一程（走了兩段距離），記得把兩棵樹的距離乘以二、再乘以八次列出橫式！",
          explanation: "來回 1 次即跑了 2 程。橫式：64 × 2 × 8 = 1024（或 64 × 8 × 2 = 1024）。答：共跑了 1024 米。"
        }
      ]
    },
    {
      id: "unit3",
      order: 3,
      lessonRange: "第 6–7 課",
      title: "毫米和公里",
      subtitle: "Millimetre & Kilometre",
      iconJunior: "🦌",
      iconSenior: "🛰️",
      bossJunior: { name: "巨角迷霧山神", title: "森林第三關守衛" },
      bossSenior: { name: "曲速軌道攔截艦", title: "星域第三區魔王" },
      timeLimitMinutes: 20,
      maxScore: 25,
      questionCountPreview: 25,
      status: "coming_soon",
      badgeNameJunior: "森林測量小鹿",
      badgeNameSenior: "星際航距探測員",
      description: "長度單位換算（mm、cm、m、km）、直尺量度與路線距離應用題。"
    },
    {
      id: "unit4",
      order: 4,
      lessonRange: "第 8–10 課",
      title: "秒和 24 小時報時制",
      subtitle: "Second & the 24-hour time",
      iconJunior: "🐰",
      iconSenior: "⏱️",
      bossJunior: { name: "滴答發條時鐘怪", title: "森林第四關守衛" },
      bossSenior: { name: "時空裂縫主宰", title: "星域第四區魔王" },
      timeLimitMinutes: 25,
      maxScore: 21,
      questionCountPreview: 21,
      status: "coming_soon",
      badgeNameJunior: "時間守衛白兔",
      badgeNameSenior: "時空躍遷領航官",
      description: "認識秒針與秒錶、12 小時與 24 小時報時制互換及渡輪時間表計算。"
    },
    {
      id: "unit5",
      order: 5,
      lessonRange: "第 11–14 課",
      title: "除法",
      subtitle: "Division",
      iconJunior: "🐻",
      iconSenior: "⚡",
      bossJunior: { name: "蜂巢巨熊統領", title: "森林第五關守衛" },
      bossSenior: { name: "裂變電弧裝甲", title: "星域第五區魔王" },
      timeLimitMinutes: 30,
      maxScore: 18,
      questionCountPreview: 18,
      status: "coming_soon",
      badgeNameJunior: "蜂蜜均分小熊",
      badgeNameSenior: "能量分配核心官",
      description: "一位數除兩位及三位數、有餘數除法、直式填空及日常分配應用題。"
    },
    {
      id: "unit6",
      order: 6,
      lessonRange: "第 15–17 課",
      title: "平行線和四邊形",
      subtitle: "Parallel line & Quadrilateral",
      iconJunior: "🦊",
      iconSenior: "🔷",
      bossJunior: { name: "幻影稜鏡狐妖", title: "森林第六關守衛" },
      bossSenior: { name: "多維晶格母體", title: "星域第六區魔王" },
      timeLimitMinutes: 20,
      maxScore: 22,
      questionCountPreview: 22,
      status: "coming_soon",
      badgeNameJunior: "幾何拼圖小狐",
      badgeNameSenior: "晶格矩陣工程師",
      description: "辨認平行線、梯形與平行四邊形的特性及釘板方格圖形推理。"
    },
    {
      id: "unit7",
      order: 7,
      lessonRange: "第 18–20 課",
      title: "重量的量度（克與公斤）",
      subtitle: "Measuring weights (g & kg)",
      iconJunior: "🐘",
      iconSenior: "🌌",
      bossJunior: { name: "黃金天平猛獁王", title: "森林最終魔王" },
      bossSenior: { name: "黑洞重力奇點王", title: "星域最終魔王" },
      timeLimitMinutes: 20,
      maxScore: 17,
      questionCountPreview: 17,
      status: "coming_soon",
      badgeNameJunior: "天平大力小象",
      badgeNameSenior: "重力平衡指揮官",
      description: "天平輕重比較、磅秤讀數、克(g)與公斤(kg)換算及購物重量計算。"
    }
  ]
};
