# 正式版設定（約 20 分鐘）

請用**同一個 Google 帳號**完成。金鑰只貼在 Apps Script 的指令碼屬性，不要貼到 GitHub 或聊天室。

## 1. Gemini 金鑰
到 https://aistudio.google.com/apikey 建立一把 API 金鑰，先複製起來。

## 2. Google 登入用的用戶端 ID
1. 打開 https://console.cloud.google.com/auth/clients ，選擇或建立一個專案。第一次會要求填應用程式名稱和聯絡信箱，對象選「外部」。
2. 建立用戶端，類型選「網頁應用程式」。
3. 「已授權的 JavaScript 來源」加入 `https://cyanlee1147.github.io`（結尾不要有斜線或路徑）。
4. 複製用戶端 ID（結尾是 `.apps.googleusercontent.com`）。用戶端密鑰用不到。
5. 如果「目標對象」頁面顯示為測試狀態，把兩個 Gmail 都加入測試使用者。

## 3. Apps Script 後端
1. 打開 https://script.google.com 新增專案，把 `backend/Code.gs` 全部貼上。
2. 專案設定 → 勾選「在編輯器中顯示 appsscript.json」，把 `backend/appsscript.json` 貼進那個檔案。
3. 專案設定 → 指令碼屬性，新增三項：

| 屬性 | 值 |
|---|---|
| `GEMINI_API_KEY` | 第 1 步的金鑰 |
| `CLIENT_ID` | 第 2 步的用戶端 ID |
| `ALLOWED_EMAILS` | 可登入的 Gmail，用逗號分隔，要寫完整地址 |

4. 回到編輯器，選擇函式 `setup` 後按「執行」，完成授權。看到「設定完成，可登入帳號數：2」就對了。
5. 部署 → 新增部署作業 → 網頁應用程式，執行身分選「我」，存取權選「所有人」。複製 `/exec` 結尾的網址。

存取權選「所有人」是讓網頁連得到後端；每個請求仍會檢查登入和白名單。

## 4. 連上網站
把 `/exec` 網址填到 `config.js` 的 `api`，用戶端 ID 填到 `clientId`，執行 `python3 build.py` 後推上 GitHub。這兩個值可以公開。

## 之後要調整
- 增減使用者：改 `ALLOWED_EMAILS`，立即生效。
- 限制誰能當老師：新增 `TEACHER_EMAILS`。
- 每人每日次數：`ASK_LIMIT`（預設 30）、`IMPORT_LIMIT`（預設 10）。
- 改了 `Code.gs`：部署 → 管理部署作業 → 編輯 → 新版本。
