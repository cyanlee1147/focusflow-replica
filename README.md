# FocusFlow 課程復刻練習版

依課程作業要求復刻 https://focusflow.ntub.edu.tw/ 。
原作：國立臺北商業大學 資訊管理系 第 115413 組。本專案為課程練習，與原系統沒有從屬關係，也不是官方網站。
畫面與流程參考原站公開頁面及其系統手冊第 12 章；程式碼與課程示範資料為重新撰寫。

線上版：https://cyanlee1147.github.io/focusflow-replica/

## 開啟方式
用瀏覽器直接開啟 `index.html`，不需安裝。
修改 `style.css`、`data.js`、`app.js` 後，執行 `python3 build.py` 重新產生。

## 示範帳號（密碼任意 4 個字以上，請勿輸入真實密碼）
| 身分 | Email | 入口 |
|---|---|---|
| 學生 | student@demo.test | #/login |
| 教師 | teacher@demo.test | #/login |
| 管理員 | admin@demo.test | #/admin |

## 與原系統的差異
| 功能 | 原系統 | 練習版 |
|---|---|---|
| 前端 | React 19 + Vite | 原生 HTML / CSS / JavaScript |
| 資料庫 | MongoDB Atlas | 瀏覽器 localStorage |
| 檢索 | Gemini Embedding + 餘弦相似度 | 字元 bigram TF-IDF + 餘弦相似度 |
| 回答 | Gemini 生成 | 直接引用最相關的片段 |
| 語音轉文字 | Faster-Whisper | 上傳時手動貼逐字稿 |
| 影片 | YouTube 嵌入 | 示範影片為字幕投影片；上傳的影片只在目前分頁播放 |
| LINE Bot | LINE Messaging API | 網頁內聊天室模擬 |
| 短影片 | Gemini 腳本 + ComfyUI | 以片段套用固定分鏡範本 |
| 登入 | JWT、鎖定、驗證信 | 只核對帳號與身分，不驗證密碼 |

## 問答流程
問題 → 去除「什麼是」等停用詞 → 切成二字詞 → 與課程片段計算餘弦相似度 → 低於門檻則回答資料不足 → 否則附上片段與時間點。
