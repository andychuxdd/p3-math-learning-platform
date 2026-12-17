# Google Sheet 及 Apps Script 三分鐘串接與老師 Admin 帳號設定指南

為了確保 **102 位小三學生的真實姓名、登入 ID、密碼與老師管理員密碼絕不洩露至公開的 GitHub**，所有帳密與成績皆儲存在你的私人 Google Sheet：

## 步驟一：初始化 Google Sheet 與設定老師 Admin 密碼
1. 在你的 Google Drive 新增一個空白的 **Google 試算表 (Google Sheet)**，命名為「三上數學 RPG 評估成績冊」。
2. 點選上方選單 **「擴充功能 (Extensions)」 $\rightarrow$ 「Apps Script」**。
3. 刪除編輯器內原有的 `function myFunction() {}`，將同目錄下 `Code.gs` 的全部內容複製貼上，按儲存（Ctrl+S）。
4. 在上方工具列函式選單選擇 **`setupSheets`**，按 **「執行 (Run)」**（首次執行請點選「審查權限 $\rightarrow$ 進階 $\rightarrow$ 允許」）。
5. 回到 Google Sheet，系統已自動建立好 **5 張工作表**：
   - **`Admins`（老師管理員帳號）**：預設建立了一列 `teacher_admin` / `math2026` / `數學科老師`（**請在 Sheet 內直接修改成你專屬的管理員密碼**；亦可在下方新增多位科任老師的 Admin 帳號！在網站同一個登入框輸入此帳密，即可進入「**👩‍🏫 老師教學管理後台**」統一檢視全級進度與常錯題分析）。
   - **`Students`（學生名單與帳密）**：請打開專案內 `raw_uploads/private_students/GoogleSheet_Students_匯入用.csv`，將第 2 列起的 102 位學生資料貼入。
   - **`Summary`**：全班各單元完成度(%)、首次成績與重玩最高分自動統計總表。
   - **`Records`**：每次闖關作答摘要。
   - **`QuestionLogs`**：學生每一題的第 1 次回答、看提示後第 2 次回答、標準答案與得分明細。

## 步驟二：部署 Web App API 並填入網站
1. 在 Apps Script 右上角點選 **「部署 (Deploy)」 $\rightarrow$ 「新增部署作業 (New deployment)」**。
2. 類型選 **「網頁應用程式 (Web app)」**：
   - **執行身分 (Execute as)**：`我 (Me)`
   - **誰可以存取 (Who has access)**：`所有人 (Anyone)`
3. 複製產生的網址（`https://script.google.com/macros/s/xxxxxx/exec`），貼入前端 `src/js/config.js` 的 `GAS_WEB_APP_URL` 即可正式上線！
