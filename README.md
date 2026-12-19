# 逐格顯影｜集章抽獎與留言板（GitHub Pages 版）

- `index.html`：**觀展者留言頁**（把這個網址做成 QR code 給觀展者掃）
- `staff.html`：**工作人員頁**（抽獎、獎品設定、輪播與全螢幕留言板，需輸入密碼）
- `firebase-config.js`：資料庫設定（要自己填）
- `firestore.rules`：資料庫安全規則（要貼到 Firebase）

GitHub Pages 只能放靜態網頁，沒有後台，所以獎品數量和留言存在 Firebase（Google 的免費資料庫，這種規模用 Spark 免費方案就夠）。

## 一、建立 Firebase（約 10 分鐘）
1. 到 https://console.firebase.google.com 用 Google 帳號登入 → 「新增專案」，名稱隨意，Google Analytics 可以關閉。
2. 左側「建構」→ **Firestore Database** → 建立資料庫 → 選離台灣近的位置（例如 asia-east1）→ 先選「正式版模式」。
3. 左側「建構」→ **Authentication** → 開始使用 → 「電子郵件/密碼」啟用。
4. 在 Authentication 的「使用者」分頁 → 新增使用者：Email 填 `staff@example.com`（可換成自己的），**密碼填 `2026逐格顯影`**。這就是工作人員頁的密碼。
5. 專案總覽旁的齒輪 → 專案設定 → 「你的應用程式」→ 點網頁圖示 `</>` 註冊應用程式 → 複製 `firebaseConfig`，貼進 `firebase-config.js`，並把 `STAFF_EMAIL` 改成步驟 4 的 Email。
6. Firestore → 「規則」分頁 → 把 `firestore.rules` 全部貼上（`staff@example.com` 要換成同一個 Email）→ 發布。

## 二、放到 GitHub Pages
1. 在 GitHub 建立新的 repository（公開）。
2. 把這個資料夾裡的所有檔案上傳到 repository 根目錄。
3. Settings → Pages → Source 選 `Deploy from a branch`，Branch 選 `main`、資料夾 `/ (root)` → Save。
4. 等一兩分鐘後網址會是 `https://你的帳號.github.io/repo名稱/`：
   - 觀展者：`https://你的帳號.github.io/repo名稱/`
   - 工作人員：`https://你的帳號.github.io/repo名稱/staff.html`
5. 回到 Firebase → Authentication → 設定 → **已授權的網域** → 新增 `你的帳號.github.io`。

## 三、展場使用
- 第一次開 `staff.html`，輸入密碼後按「⚙」→「新增獎品」，設定名稱、剩餘數量、機率權重與動畫等級。每天換獎品數量也是在這裡改。
- 每次重新整理 `staff.html` 都要重新輸入密碼。
- 觀展者掃 QR code 進 `index.html` 留言，留言會即時出現在工作人員的輪播與全螢幕留言板。

## 注意事項
- `firebaseConfig`（含 apiKey）放在公開的 repository 是正常的，真正的保護是 `firestore.rules`：任何人只能新增格式正確、50 字內的留言，只有工作人員帳號能改獎品或刪留言。
- 不要把工作人員密碼寫在公開頁面或 README 以外的地方；想換密碼，到 Firebase Authentication 直接改。
- 免費額度對一場畢展綽綽有餘；若擔心被惡意灌留言，可到 Firebase 設定「預算提醒」。
