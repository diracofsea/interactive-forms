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
