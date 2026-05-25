# Interactive Forms

個人 GitHub Pages 站，放心理測驗 / 問卷。每個測驗是獨立靜態頁，答題結果寫入 Google Sheets。

Live: <https://diracofsea.github.io/interactive-forms/>

---

## 目錄結構

```
interactive-forms/
├── index.html                  # 個人索引頁
├── shared/
│   ├── sheets.js               # submitToSheets() — 前端送資料
│   └── apps-script.gs          # Apps Script doPost() — 後端寫入 Sheets
└── surveys/
    └── <survey-name>/
        ├── index.html
        ├── style.css
        └── survey.js           # 題目、計分、呼叫 submitToSheets()
```

每個測驗自給自足，只共用 `shared/sheets.js`。

---

## 本地開發

```bash
python3 -m http.server 8000
```

開 `http://localhost:8000/surveys/<survey-name>/`。

可直接用 `file://` 開測 UI，但 fetch 到 Apps Script 在 Chrome 下可能會被擋，要驗送資料請用 server。

---

## 首次部署流程

### 1. 建 Google Sheets + 部署 Apps Script

1. 新建 Google Sheets（建議命名 `interactive-forms-responses`）
2. Extensions → Apps Script
3. 把 `shared/apps-script.gs` 內容貼進編輯器（取代預設）
4. 儲存，點右上 Deploy → New deployment
   - Type: **Web App**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. 複製產生的 Web App URL

### 2. 填入 URL

把 URL 貼到 `shared/sheets.js` 第 1 行。

⚠️ 此 URL 會公開在 repo（GitHub Pages 公開站本來就讀得到），可接受。需要換新 URL 時見下方「更換 Apps Script URL」。

### 3. 推到 GitHub + 開 Pages

```bash
gh repo create interactive-forms --public --source=. --remote=origin --push
gh api -X POST /repos/<username>/interactive-forms/pages --input - <<'EOF'
{"source": {"branch": "main", "path": "/"}}
EOF
```

或網頁手動：建 public repo → push → Settings → Pages → Source: main / root。

等 1-2 分鐘 build 完成，網址：
`https://<username>.github.io/interactive-forms/surveys/<survey-name>/`

---

## 新增測驗

1. `surveys/<new-survey>/` 建立 `index.html`, `style.css`, `survey.js`
2. `survey.js` 開頭設定 `SHEET_NAME = 'new-survey'`（會自動在 Sheets 建新 tab）
3. `data` 欄位順序固定（第一筆會建 header，之後若順序變了會錯位）
4. 在 root `index.html` 加一筆連結
5. commit + push 即上線

---

## 更新 Apps Script

改完 `shared/apps-script.gs` 後**需要手動同步**到 Apps Script 編輯器：

1. 複製本檔內容貼到 Apps Script
2. Deploy → Manage deployments → 該 deployment 點鉛筆 → Version: **New version** → Deploy

⚠️ 若只是「Save」沒重 Deploy，線上的 Web App 仍是舊版。

---

## 更換 Apps Script URL

如果 URL 外流或想換：

1. Apps Script: Deploy → Manage deployments → 舊的 **Archive**
2. New deployment 取得新 URL
3. 更新 `shared/sheets.js`
4. commit + push

---

## 注意事項

- **`mode: 'no-cors'`**: 瀏覽器收不到 Apps Script 回應，前端看不出送資料是否成功。前端在送出失敗時會顯示錯誤但仍顯示結果頁，避免擋住使用者。
- **資料順序**: 各測驗 `data` 物件的 key 順序需固定不變，否則 Sheets 同 tab 的歷史資料會欄位錯位。
- **題目修改後**: 如果題目文字變了，`answers` JSON 裡的 key 也會跟著變，分析時要注意版本差異。
- **無驗證機制**: Apps Script URL 任何人都可以 POST。若被亂塞資料，到 Apps Script 改 doPost 加簡單檢查（例如 secret token）。
- **GitHub Pages 限制**: 免費版只支援 public repo，private 需 GitHub Pro。
