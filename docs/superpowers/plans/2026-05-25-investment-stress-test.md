# Investment Stress Test Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the repo scaffold and the first survey (投資情緒壓力測驗) as a standalone static page with Google Sheets response recording.

**Architecture:** Shared `sheets.js` utility handles all Sheets submission. Each survey owns its HTML/CSS/JS independently. Root `index.html` is a personal dashboard listing all surveys.

**Tech Stack:** Vanilla HTML, CSS, JS. Google Sheets + Apps Script (manual deploy step documented).

---

## File Map

| File | Action | Responsibility |
|------|--------|---------------|
| `.gitignore` | Create | Ignore OS/editor junk |
| `index.html` | Create | Personal survey index |
| `shared/sheets.js` | Create | `submitToSheets()` utility |
| `surveys/investment-stress-test/index.html` | Create | Survey HTML shell |
| `surveys/investment-stress-test/style.css` | Create | Survey styles |
| `surveys/investment-stress-test/survey.js` | Create | Questions, scoring, submit |

---

## Task 1: Repo Init

**Files:**
- Create: `.gitignore`

- [ ] **Step 1: Init git**

```bash
cd /Users/dirac/code/interactive-forms
git init
```

- [ ] **Step 2: Create `.gitignore`**

```
.DS_Store
Thumbs.db
*.swp
.vscode/
.idea/
```

- [ ] **Step 3: Commit**

```bash
git add .gitignore
git commit -m "chore: init repo"
```

---

## Task 2: Personal Index Page

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>互動測驗 & 問卷</title>
  <style>
    body { font-family: sans-serif; max-width: 600px; margin: 60px auto; padding: 0 20px; }
    h1 { font-size: 1.4rem; margin-bottom: 8px; }
    p.subtitle { color: #666; margin-bottom: 32px; }
    ul { list-style: none; padding: 0; }
    li { margin-bottom: 16px; }
    a { color: #1a73e8; text-decoration: none; font-size: 1.1rem; }
    a:hover { text-decoration: underline; }
    .desc { color: #666; font-size: 0.9rem; margin-top: 2px; }
  </style>
</head>
<body>
  <h1>互動測驗 & 問卷</h1>
  <p class="subtitle">個人索引，請直接分享各測驗連結</p>
  <ul>
    <li>
      <a href="surveys/investment-stress-test/">投資情緒壓力測驗</a>
      <div class="desc">評估你在市場波動時的情緒反應與壓力程度</div>
    </li>
  </ul>
</body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add index.html
git commit -m "feat: add personal index page"
```

---

## Task 3: Shared Sheets Utility

**Files:**
- Create: `shared/sheets.js`

- [ ] **Step 1: Create `shared/sheets.js`**

```js
const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL_HERE';

async function submitToSheets({ sheetName, data }) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sheetName, data }),
  });
}
```

Note: `mode: 'no-cors'` is required because Apps Script Web Apps don't return CORS headers by default. With `no-cors`, the response is opaque — we cannot read it. Treat any fetch that doesn't throw as success. Replace `YOUR_APPS_SCRIPT_URL_HERE` after deploying Apps Script (Task 5).

- [ ] **Step 2: Commit**

```bash
git add shared/sheets.js
git commit -m "feat: add shared sheets utility"
```

---

## Task 4: Investment Stress Test Survey

**Files:**
- Create: `surveys/investment-stress-test/index.html`
- Create: `surveys/investment-stress-test/style.css`
- Create: `surveys/investment-stress-test/survey.js`

### 4a — HTML

- [ ] **Step 1: Create `surveys/investment-stress-test/index.html`**

```html
<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>投資情緒壓力測驗</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div id="app">
    <div id="intro">
      <h1>投資情緒壓力測驗</h1>
      <p>測驗包含 8 道題目，評估你在市場波動時的情緒反應與壓力程度。</p>
      <p>填寫需約 3 分鐘，答案沒有對錯，請依照直覺作答。</p>
      <button id="start-btn">開始測驗</button>
    </div>

    <div id="survey" hidden>
      <div id="progress-bar"><div id="progress-fill"></div></div>
      <p id="progress-text"></p>
      <div id="question-container"></div>
      <div id="nav">
        <button id="prev-btn">上一題</button>
        <button id="next-btn">下一題</button>
        <button id="submit-btn" hidden>送出結果</button>
      </div>
      <p id="error-msg" hidden></p>
    </div>

    <div id="result" hidden>
      <h2 id="result-title"></h2>
      <p id="result-score"></p>
      <p id="result-desc"></p>
    </div>
  </div>

  <script src="../../shared/sheets.js"></script>
  <script src="survey.js"></script>
</body>
</html>
```

### 4b — CSS

- [ ] **Step 2: Create `surveys/investment-stress-test/style.css`**

```css
* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f5f5f5;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

#app {
  background: #fff;
  border-radius: 12px;
  padding: 40px;
  max-width: 600px;
  width: 100%;
  box-shadow: 0 2px 16px rgba(0,0,0,0.08);
}

h1 { font-size: 1.5rem; margin-bottom: 16px; color: #1a1a1a; }
h2 { font-size: 1.3rem; margin-bottom: 16px; color: #1a1a1a; }
p { color: #444; line-height: 1.6; margin-bottom: 12px; }

button {
  cursor: pointer;
  border: none;
  border-radius: 8px;
  padding: 10px 24px;
  font-size: 1rem;
  transition: opacity 0.15s;
}
button:hover { opacity: 0.85; }
button:disabled { opacity: 0.4; cursor: not-allowed; }

#start-btn { background: #1a73e8; color: #fff; margin-top: 8px; }

#progress-bar {
  background: #e0e0e0;
  border-radius: 4px;
  height: 6px;
  margin-bottom: 8px;
}
#progress-fill {
  background: #1a73e8;
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s;
}
#progress-text { font-size: 0.85rem; color: #888; margin-bottom: 24px; }

.question-text {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 20px;
  line-height: 1.5;
}

.options { display: flex; flex-direction: column; gap: 10px; margin-bottom: 24px; }

.option {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.option:hover { border-color: #1a73e8; background: #f0f6ff; }
.option.selected { border-color: #1a73e8; background: #e8f0fe; }
.option input[type="radio"] { margin-top: 2px; accent-color: #1a73e8; }
.option-text { color: #333; line-height: 1.4; }

#nav { display: flex; gap: 12px; flex-wrap: wrap; }
#prev-btn { background: #f0f0f0; color: #333; }
#next-btn, #submit-btn { background: #1a73e8; color: #fff; }

#error-msg {
  margin-top: 12px;
  color: #d32f2f;
  font-size: 0.9rem;
}

#result { text-align: center; }
#result-score { font-size: 1rem; color: #888; margin-bottom: 8px; }
#result-desc { font-size: 1rem; color: #444; max-width: 440px; margin: 0 auto; }
```

### 4c — Survey JS

- [ ] **Step 3: Create `surveys/investment-stress-test/survey.js`**

```js
const SHEET_NAME = 'investment-stress-test';

const questions = [
  {
    text: '當你的投資組合在一天內下跌 5%，你的第一反應是？',
    options: [
      { text: '完全不在意，這很正常', score: 1 },
      { text: '有點緊張，但不會採取行動', score: 2 },
      { text: '感到焦慮，考慮減碼', score: 3 },
      { text: '非常不安，想立刻賣出', score: 4 },
    ],
  },
  {
    text: '你多久查看一次投資帳戶？',
    options: [
      { text: '每週或更少', score: 1 },
      { text: '每天一次', score: 2 },
      { text: '每天好幾次', score: 3 },
      { text: '幾乎隨時都在看', score: 4 },
    ],
  },
  {
    text: '市場大跌時，你通常會？',
    options: [
      { text: '趁機加碼買入', score: 1 },
      { text: '按兵不動，等待回升', score: 2 },
      { text: '小幅減碼，降低風險', score: 3 },
      { text: '大幅出清，保存現金', score: 4 },
    ],
  },
  {
    text: '當投資虧損超過 20%，你能平靜等待多久？',
    options: [
      { text: '數年，我有長期計畫', score: 1 },
      { text: '幾個月，但會開始不安', score: 2 },
      { text: '幾週，很難持續等待', score: 3 },
      { text: '幾天，無法接受持續虧損', score: 4 },
    ],
  },
  {
    text: '看到市場利空消息，你會？',
    options: [
      { text: '分析後決定，不受情緒影響', score: 1 },
      { text: '關注但不立即行動', score: 2 },
      { text: '感到擔憂，重新審視持倉', score: 3 },
      { text: '立刻做出反應調整部位', score: 4 },
    ],
  },
  {
    text: '你的投資決策主要受什麼影響？',
    options: [
      { text: '長期基本面分析', score: 1 },
      { text: '個人研究加上市場趨勢', score: 2 },
      { text: '市場熱門話題和新聞', score: 3 },
      { text: '朋友推薦和社群討論', score: 4 },
    ],
  },
  {
    text: '投資虧損時，你的睡眠品質如何？',
    options: [
      { text: '完全不受影響', score: 1 },
      { text: '偶爾會想到，但還好', score: 2 },
      { text: '明顯受影響，睡不好', score: 3 },
      { text: '嚴重失眠或焦慮', score: 4 },
    ],
  },
  {
    text: '你對於「停損」的態度是？',
    options: [
      { text: '設定好停損點，到了就執行', score: 1 },
      { text: '有停損概念，但執行不易', score: 2 },
      { text: '很難停損，總是期待反彈', score: 3 },
      { text: '不設停損，靠感覺決定', score: 4 },
    ],
  },
];

const levels = [
  { max: 13, title: '低壓力型', desc: '情緒穩定，不容易因市場波動而衝動決策，適合長期投資策略。' },
  { max: 20, title: '中壓力型', desc: '有一定情緒波動，在市場劇烈變動時需注意決策品質，建議建立投資紀律。' },
  { max: 27, title: '高壓力型', desc: '情緒對投資決策影響較大，建議降低高風險資產比例，設定明確的投資規則。' },
  { max: 32, title: '極高壓力型', desc: '投資壓力已明顯影響生活與情緒，建議重新評估投資策略，必要時諮詢理財顧問。' },
];

let current = 0;
const answers = new Array(questions.length).fill(null);

function getLevel(score) {
  return levels.find(l => score <= l.max);
}

function renderQuestion() {
  const q = questions[current];
  const pct = ((current + 1) / questions.length) * 100;

  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-text').textContent =
    `第 ${current + 1} 題，共 ${questions.length} 題`;

  document.getElementById('question-container').innerHTML = `
    <p class="question-text">${q.text}</p>
    <div class="options">
      ${q.options.map((opt, i) => `
        <label class="option ${answers[current] === i ? 'selected' : ''}">
          <input type="radio" name="q" value="${i}" ${answers[current] === i ? 'checked' : ''}>
          <span class="option-text">${opt.text}</span>
        </label>
      `).join('')}
    </div>
  `;

  document.querySelectorAll('input[name="q"]').forEach(radio => {
    radio.addEventListener('change', () => {
      answers[current] = parseInt(radio.value);
      document.querySelectorAll('.option').forEach((el, i) => {
        el.classList.toggle('selected', i === answers[current]);
      });
    });
  });

  document.getElementById('prev-btn').disabled = current === 0;
  document.getElementById('next-btn').hidden = current === questions.length - 1;
  document.getElementById('submit-btn').hidden = current !== questions.length - 1;
  document.getElementById('error-msg').hidden = true;
}

function showResult(score) {
  document.getElementById('survey').hidden = true;
  const result = document.getElementById('result');
  result.hidden = false;
  const level = getLevel(score);
  document.getElementById('result-title').textContent = level.title;
  document.getElementById('result-score').textContent = `總分：${score} / ${questions.length * 4}`;
  document.getElementById('result-desc').textContent = level.desc;
}

async function handleSubmit() {
  if (answers[current] === null) {
    const err = document.getElementById('error-msg');
    err.textContent = '請選擇一個選項後再送出';
    err.hidden = false;
    return;
  }

  const submitBtn = document.getElementById('submit-btn');
  submitBtn.disabled = true;
  submitBtn.textContent = '送出中...';

  const score = answers.reduce((sum, idx, qi) => sum + questions[qi].options[idx].score, 0);
  const level = getLevel(score);

  const answersJson = JSON.stringify(
    Object.fromEntries(questions.map((q, i) => [q.text, q.options[answers[i]].text]))
  );

  const data = {
    timestamp: new Date().toISOString(),
    score: score,
    result: level.title,
    answers: answersJson,
  };

  try {
    await submitToSheets({ sheetName: SHEET_NAME, data });
  } catch (e) {
    const err = document.getElementById('error-msg');
    err.textContent = '資料儲存失敗，但你的結果仍可查看。';
    err.hidden = false;
  }

  showResult(score);
}

document.getElementById('start-btn').addEventListener('click', () => {
  document.getElementById('intro').hidden = true;
  document.getElementById('survey').hidden = false;
  renderQuestion();
});

document.getElementById('prev-btn').addEventListener('click', () => {
  if (current > 0) { current--; renderQuestion(); }
});

document.getElementById('next-btn').addEventListener('click', () => {
  if (answers[current] === null) {
    const err = document.getElementById('error-msg');
    err.textContent = '請選擇一個選項再繼續';
    err.hidden = false;
    return;
  }
  current++;
  renderQuestion();
});

document.getElementById('submit-btn').addEventListener('click', handleSubmit);
```

- [ ] **Step 4: Commit**

```bash
git add surveys/investment-stress-test/
git commit -m "feat: add investment stress test survey"
```

---

## Task 5: Apps Script Setup (Manual)

This task is manual — cannot be automated.

- [ ] **Step 1: Open Google Sheets, create new spreadsheet**
  Name it: `interactive-forms-responses`

- [ ] **Step 2: Open Apps Script**
  Extensions → Apps Script

- [ ] **Step 3: Replace default code with**

```js
function doPost(e) {
  const payload = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let sheet = ss.getSheetByName(payload.sheetName);
  if (!sheet) sheet = ss.insertSheet(payload.sheetName);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(Object.keys(payload.data));
  }
  sheet.appendRow(Object.values(payload.data));

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

- [ ] **Step 4: Deploy as Web App**
  - Click Deploy → New deployment
  - Type: Web App
  - Execute as: Me
  - Who has access: Anyone
  - Click Deploy, copy the Web App URL

- [ ] **Step 5: Paste URL into `shared/sheets.js`**

```js
// Replace this line:
const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL_HERE';
// With the actual URL:
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/<your-id>/exec';
```

- [ ] **Step 6: Commit**

```bash
git add shared/sheets.js
git commit -m "chore: set apps script url"
```

---

## Task 6: GitHub Pages Deploy

- [ ] **Step 1: Push to GitHub**

```bash
git remote add origin https://github.com/<your-username>/interactive-forms.git
git branch -M main
git push -u origin main
```

- [ ] **Step 2: Enable GitHub Pages**
  Repository → Settings → Pages → Source: Deploy from branch → Branch: main / root

- [ ] **Step 3: Verify**
  Open `https://<your-username>.github.io/interactive-forms/surveys/investment-stress-test/`
  Complete the survey and check Google Sheets for a new row.
