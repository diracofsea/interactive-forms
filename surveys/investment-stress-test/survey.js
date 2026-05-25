const SHEET_NAME = 'investment-stress-test';

const questions = [
  // 面向一：損失 / 不確定性耐受力（Q1–Q4）
  {
    text: '你計劃好周末爬山，前一天氣象說有 60% 機率下大雨，你會：',
    options: [
      { text: '照原計劃去，雨就雨吧', score: 1 },
      { text: '改室內活動，有點可惜', score: 2 },
      { text: '一直刷氣象，晚上睡不好', score: 3 },
      { text: '直接取消，省得麻煩', score: 4 },
    ],
  },
  {
    text: '你終於買到很期待的限量鞋，穿兩次後發現同款網上便宜 2000 元，你感覺：',
    options: [
      { text: '還好，限量就是要這個價', score: 1 },
      { text: '有點悶，但很快就忘了', score: 2 },
      { text: '連續好幾天心情低落', score: 3 },
      { text: '氣到想趕快賣掉', score: 4 },
    ],
  },
  {
    text: '你認真減肥／健身兩週，某天體重反而增加 0.8 公斤，你：',
    options: [
      { text: '知道會波動，繼續執行', score: 1 },
      { text: '有點失望，但不會停', score: 2 },
      { text: '心情低落一整天，懷疑方法', score: 3 },
      { text: '覺得努力白費，想放棄', score: 4 },
    ],
  },
  {
    text: '玩遊戲角色升很高，卻一次失誤損失大量裝備／等級，你會：',
    options: [
      { text: '笑一笑，重新來過', score: 1 },
      { text: '悶一下，很快就繼續', score: 2 },
      { text: '當天玩不下去，很挫折', score: 3 },
      { text: '氣到想刪遊戲', score: 4 },
    ],
  },
  // 面向二：消息 / FOMO 敏感度（Q5–Q8）
  {
    text: '刷到「XX國家局勢緊張，可能影響全球」的重大新聞，你通常：',
    options: [
      { text: '看一下就繼續過日子', score: 1 },
      { text: '多看幾個來源確認，不影響心情', score: 2 },
      { text: '刷好幾小時，開始擔心連鎖效應', score: 3 },
      { text: '心情瞬間變差，覺得世界要完蛋', score: 4 },
    ],
  },
  {
    text: '朋友／社群熱烈討論某個新趨勢，很多人都投入了，你會：',
    options: [
      { text: '覺得有趣但不一定要跟', score: 1 },
      { text: '研究一下，沒跟上也無所謂', score: 2 },
      { text: '開始焦慮「是不是錯過了」', score: 3 },
      { text: '強烈不舒服，覺得不行動就會落後', score: 4 },
    ],
  },
  {
    text: '疫情、戰爭、自然災害等重大事件發生時，你追新聞的頻率：',
    options: [
      { text: '每天 1–2 次，夠知道就好', score: 1 },
      { text: '會多看一些，但生活正常', score: 2 },
      { text: '幾乎每小時想刷，怕錯過', score: 3 },
      { text: '嚴重影響作息，整天緊張', score: 4 },
    ],
  },
  {
    text: '看到有人因為某決定大成功，在社群大肆分享時，你最常：',
    options: [
      { text: '恭喜他，自己的路不同', score: 1 },
      { text: '有點羨慕，但不影響自己', score: 2 },
      { text: '懷疑自己太保守，錯過機會', score: 3 },
      { text: '強烈後悔「我怎麼沒跟上」', score: 4 },
    ],
  },
];

const combinations = {
  low_low:   { title: '鋼鐵心臟型',    desc: '極強抗壓性，市場大跌或消息滿天飛都難以動搖你。適合高波動資產、長期重倉。但要注意可能太淡定而忽略真實風險，建議保留基本停損機制。' },
  low_mid:   { title: '穩健長期型',    desc: '心態很好，能長期持有，也不會被新聞過度影響。最適合指數化投資、核心資產長期持有，是非常理想的組合。' },
  low_high:  { title: 'FOMO 戰士型',   desc: '不怕實際下跌，但很容易被熱門話題或「別人賺翻」訊息誘惑衝動買高。建議設定「冷靜期規則」（看到熱門趨勢至少等 1–2 週再決定）。' },
  mid_low:   { title: '沉穩務實型',    desc: '對消息免疫，但對實際損失仍有中度敏感。適合穩健配置，市場大跌時能理性判斷，但仍建議做好資產分散與現金準備。' },
  mid_mid:   { title: '一般投資人型',  desc: '最常見的組合。會有壓力但還能控制。建議建立明確的投資計畫（定期定額＋再平衡規則），並減少每日看盤與追新聞的時間。' },
  mid_high:  { title: '消息主導型',    desc: '消息面是最大干擾源，容易在壞消息時恐慌、好消息時追高。強烈建議「資訊斷捨離」：固定時間看新聞、關閉即時通知，或委託部分資金給被動策略。' },
  high_low:  { title: '怕痛但穩得住型', desc: '很怕看到帳面虧損，但不受外界消息影響。適合保守型配置（高債券／高股息／指數基金），並接受較低報酬換取心安。避免重倉單一個股。' },
  high_mid:  { title: '容易煎熬型',    desc: '投資過程比較容易心情起伏。建議大幅降低高風險部位，採用「核心被動＋小額衛星」策略，並設定明確的停損／停利點，減少情緒決策。' },
  high_high: { title: '雙高危險型',    desc: '最容易在市場極端波動時做出錯誤決定（恐慌賣出或 FOMO 追高）。強烈建議以保守配置為主，或先從紙上交易／模擬盤練習心態，投資金額不要超過自己能完全睡得著的範圍。' },
};

const levelLabels = { low: '低敏感', mid: '中敏感', high: '高敏感' };

function getDimLevel(score) {
  if (score <= 7) return 'low';
  if (score <= 11) return 'mid';
  return 'high';
}

let current = 0;
const answers = new Array(questions.length).fill(null);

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

function showResult(dim1Score, dim2Score) {
  document.getElementById('survey').hidden = true;
  const result = document.getElementById('result');
  result.hidden = false;

  const dim1Level = getDimLevel(dim1Score);
  const dim2Level = getDimLevel(dim2Score);
  const combo = combinations[`${dim1Level}_${dim2Level}`];

  document.getElementById('result-title').textContent = combo.title;
  document.getElementById('result-dims').innerHTML = `
    <p class="dim-score">面向一（損失耐受）：${dim1Score} 分 — ${levelLabels[dim1Level]}</p>
    <p class="dim-score">面向二（消息敏感）：${dim2Score} 分 — ${levelLabels[dim2Level]}</p>
  `;
  document.getElementById('result-desc').textContent = combo.desc;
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

  const dim1Score = answers.slice(0, 4).reduce((sum, idx, i) => sum + questions[i].options[idx].score, 0);
  const dim2Score = answers.slice(4, 8).reduce((sum, idx, i) => sum + questions[i + 4].options[idx].score, 0);
  const dim1Level = getDimLevel(dim1Score);
  const dim2Level = getDimLevel(dim2Score);
  const combo = combinations[`${dim1Level}_${dim2Level}`];

  const answersJson = JSON.stringify(
    Object.fromEntries(questions.map((q, i) => [q.text, q.options[answers[i]].text]))
  );

  const data = {
    timestamp: new Date().toISOString(),
    dim1_score: dim1Score,
    dim1_level: levelLabels[dim1Level],
    dim2_score: dim2Score,
    dim2_level: levelLabels[dim2Level],
    result: combo.title,
    answers: answersJson,
  };

  try {
    await submitToSheets({ sheetName: SHEET_NAME, data });
  } catch (e) {
    const err = document.getElementById('error-msg');
    err.textContent = '資料儲存失敗，但你的結果仍可查看。';
    err.hidden = false;
  }

  showResult(dim1Score, dim2Score);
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
