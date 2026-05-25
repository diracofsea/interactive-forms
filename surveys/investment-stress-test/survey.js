const SHEET_NAME = "investment-stress-test";

const questions = [
  // 面向一：損失 / 不確定性耐受力（Q1–Q4）
  {
    text: "你計劃好周末爬山，前一天氣象說有 60% 機率下大雨，你會：",
    options: [
      { text: "照原計劃去，雨就雨吧", score: 1 },
      { text: "改室內活動，有點可惜", score: 2 },
      { text: "一直刷氣象，晚上睡不好", score: 3 },
      { text: "直接取消，省得麻煩", score: 4 },
    ],
  },
  {
    text: "你終於買到很期待的限量鞋，穿兩次後發現同款網上便宜 2000 元，你感覺：",
    options: [
      { text: "還好，限量就是要這個價", score: 1 },
      { text: "有點悶，但很快就忘了", score: 2 },
      { text: "連續好幾天心情低落", score: 3 },
      { text: "氣到想趕快賣掉", score: 4 },
    ],
  },
  {
    text: "你認真減肥／健身兩週，某天體重反而增加 0.8 公斤，你：",
    options: [
      { text: "知道會波動，繼續執行", score: 1 },
      { text: "有點失望，但不會停", score: 2 },
      { text: "心情低落一整天，懷疑方法", score: 3 },
      { text: "覺得努力白費，想放棄", score: 4 },
    ],
  },
  {
    text: "玩遊戲角色升很高，卻一次失誤損失大量裝備／等級，你會：",
    options: [
      { text: "笑一笑，重新來過", score: 1 },
      { text: "悶一下，很快就繼續", score: 2 },
      { text: "當天玩不下去，很挫折", score: 3 },
      { text: "氣到想刪遊戲", score: 4 },
    ],
  },
  // 面向二：消息 / FOMO 敏感度（Q5–Q8）
  {
    text: "刷到「XX國家局勢緊張，可能影響全球」的重大新聞，你通常：",
    options: [
      { text: "看一下就繼續過日子", score: 1 },
      { text: "多看幾個來源確認，不影響心情", score: 2 },
      { text: "刷好幾小時，開始擔心連鎖效應", score: 3 },
      { text: "心情瞬間變差，覺得世界要完蛋", score: 4 },
    ],
  },
  {
    text: "朋友／社群熱烈討論某個新趨勢，很多人都投入了，你會：",
    options: [
      { text: "覺得有趣但不一定要跟", score: 1 },
      { text: "研究一下，沒跟上也無所謂", score: 2 },
      { text: "開始焦慮「是不是錯過了」", score: 3 },
      { text: "強烈不舒服，覺得不行動就會落後", score: 4 },
    ],
  },
  {
    text: "疫情、戰爭、自然災害等重大事件發生時，你追新聞的頻率：",
    options: [
      { text: "每天 1–2 次，夠知道就好", score: 1 },
      { text: "會多看一些，但生活正常", score: 2 },
      { text: "幾乎每小時想刷，怕錯過", score: 3 },
      { text: "嚴重影響作息，整天緊張", score: 4 },
    ],
  },
  {
    text: "看到有人因為某決定大成功，在社群大肆分享時，你最常：",
    options: [
      { text: "恭喜他，自己的路不同", score: 1 },
      { text: "有點羨慕，但不影響自己", score: 2 },
      { text: "懷疑自己太保守，錯過機會", score: 3 },
      { text: "強烈後悔「我怎麼沒跟上」", score: 4 },
    ],
  },
  // 面向三：計畫紀律 / 信念持守度（Q9–Q12）
  {
    text: "你研究許久後決定要轉職到某個新領域，已經開始準備（學新技能、聯絡業界人脈）。最近有兩個朋友都跟你說「現在工作變難找，要不要再想想」，你會：",
    options: [
      { text: "謝謝提醒，繼續按原計畫執行", score: 1 },
      { text: "認真聽完，覺得沒新理由就照舊", score: 2 },
      { text: "暫停腳步，重新評估是否要轉", score: 3 },
      { text: "開始懷疑這個決定，傾向回頭", score: 4 },
    ],
  },
  {
    text: "你訂好下個月出國自由行，機票飯店都付清了，期待已久。出發前兩週看到新聞「該城市最近多起抗議事件，社群上討論升溫」，你會：",
    options: [
      { text: "照原計畫去，注意一下情況就好", score: 1 },
      { text: "行程小幅調整避開抗議區域，繼續去", score: 2 },
      { text: "開始猶豫，認真考慮要不要取消", score: 3 },
      { text: "取消行程，認賠機票錢比較安心", score: 4 },
    ],
  },
  {
    text: "你的手機還能用，最近沒打算換。朋友傳訊「某品牌旗艦機特價，比平常便宜 8 千，限三天，這價格之後不會再有了」，你會：",
    options: [
      { text: "婉拒，原本就不需要", score: 1 },
      { text: "看一下價格，雖然心動但不買", score: 2 },
      { text: "認真考慮要不要趁這次換掉", score: 3 },
      { text: "直接下單，反正以後總要換", score: 4 },
    ],
  },
  {
    text: "你維持某種飲食習慣（例如間歇性斷食）一年多，體重和精神狀況都不錯。最近一篇「最新研究：這種飲食方式長期會傷身體」的文章被瘋傳，朋友也轉給你看，你會：",
    options: [
      { text: "繼續執行，自己身體狀況最清楚", score: 1 },
      { text: "看一下研究內容，沒新證據就照舊", score: 2 },
      { text: "暫時調整飲食方式，再觀察一陣子", score: 3 },
      { text: "馬上停止，改用新方法比較安心", score: 4 },
    ],
  },
];

// 三個面向各 4 題，每題 1-4 分 → 各面向分數 4-16
// 二分法：4-9 = low（穩），10-16 = high（敏感/脆弱）
// 邊界註記：分數 9 或 10 屬「邊界值」，提醒使用者
const DIM_THRESHOLD = 10; // >= 10 為 high
const BORDERLINE_RANGE = [9, 10];

function getDimLevel(score) {
  return score >= DIM_THRESHOLD ? "high" : "low";
}

function isBorderline(score) {
  return score >= BORDERLINE_RANGE[0] && score <= BORDERLINE_RANGE[1];
}

const dimLabels = {
  dim1: { name: "損失耐受", low: "不怕痛", high: "怕痛" },
  dim2: { name: "消息敏感", low: "不受消息影響", high: "易受消息影響" },
  dim3: { name: "計畫紀律", low: "紀律強", high: "紀律弱" },
};

// 8 種組合：dim1_dim2_dim3
const combinations = {
  low_low_low: {
    title: "鋼鐵戰士型",
    desc: "三個面向都穩。不怕跌、不被消息帶風向、決定了就執行。理想中的投資人格，適合長期重倉與高波動資產。注意：可能因為太淡定而忽略真實風險訊號，建議定期主動檢視部位是否仍符合自己的目標。",
  },
  low_low_high: {
    title: "自我懷疑型",
    desc: "不怕損失、不受外界消息影響，但內心會自己想東想西，常常改策略。問題不在外面，在於你給自己的雜訊太多。建議：把投資原則白紙黑字寫下，並設定「至少 X 個月才重新評估」的硬規則，把決策頻率降到最低。",
  },
  low_high_low: {
    title: "資訊收集者型",
    desc: "喜歡追蹤新聞、市場動態，但收完資訊還是會回到原計畫。表面看起來焦慮，實際決策卻很穩。挺健康的組合。建議：意識到消息其實對你的決策影響不大，可以省下看新聞的時間。",
  },
  low_high_high: {
    title: "FOMO 追逐型",
    desc: "不怕跌但很容易被熱門話題、社群熱潮拉走，常常追高買在山頂。建議：設定「冷靜期規則」——看到任何熱門趨勢至少等 1–2 週、看過 3 個以上不同立場的分析後才行動，並大幅減少社群投資內容的暴露。",
  },
  high_low_low: {
    title: "穩健保守型",
    desc: "知道自己怕痛，所以走保守路線，且能堅持。適合高比例債券、指數基金、現金部位。建議：避免過度保守錯失合理報酬，可以撥小比例（例如 10%）作為「能完全接受歸零」的衛星部位，逐步擴大心理舒適圈。",
  },
  high_low_high: {
    title: "自己嚇自己型",
    desc: "沒有外在消息壓力，但會自己想像虧損然後改策略，反覆操作反而虧更多。建議：白紙黑字寫下投資原則和「絕對不做」的清單，找信任的人定期 review，避免在情緒高峰時做決定。",
  },
  high_high_low: {
    title: "焦慮但守住型",
    desc: "看新聞會心情起伏、害怕損失，但最終還是會堅持原本計畫。心理上比較辛苦，但行為層面穩。建議：減少看盤與看新聞頻率，降低不必要的情緒消耗。被動投資工具（指數 ETF、定期定額）特別適合你。",
  },
  high_high_high: {
    title: "全方位脆弱型",
    desc: "風險最高的組合：怕痛、易被消息影響、計畫又容易動搖。在市場極端時很可能恐慌賣出 + 後悔錯失反彈 + FOMO 追高的連環錯誤。強烈建議：先用紙上交易或極小額度練習心態，投資金額嚴格控制在「全賠也不影響生活」的範圍，並考慮把決策權交給被動策略或專業顧問。",
  },
};

let current = 0;
const answers = new Array(questions.length).fill(null);

function renderQuestion() {
  const q = questions[current];
  const pct = ((current + 1) / questions.length) * 100;

  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("progress-text").textContent =
    `第 ${current + 1} 題，共 ${questions.length} 題`;

  document.getElementById("question-container").innerHTML = `
    <p class="question-text">${q.text}</p>
    <div class="options">
      ${q.options
        .map(
          (opt, i) => `
        <label class="option ${answers[current] === i ? "selected" : ""}">
          <input type="radio" name="q" value="${i}" ${answers[current] === i ? "checked" : ""}>
          <span class="option-text">${opt.text}</span>
        </label>
      `,
        )
        .join("")}
    </div>
  `;

  document.querySelectorAll('input[name="q"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      answers[current] = parseInt(radio.value);
      document.querySelectorAll(".option").forEach((el, i) => {
        el.classList.toggle("selected", i === answers[current]);
      });
    });
  });

  document.getElementById("prev-btn").disabled = current === 0;
  document.getElementById("next-btn").hidden = current === questions.length - 1;
  document.getElementById("submit-btn").hidden =
    current !== questions.length - 1;
  document.getElementById("error-msg").hidden = true;
}

function dimRow(dimKey, score, level) {
  const meta = dimLabels[dimKey];
  const levelText = meta[level];
  const borderlineMark = isBorderline(score) ? " ⚠️ 邊界值" : "";
  return `<p class="dim-score">${meta.name}：${score} 分 — ${levelText}${borderlineMark}</p>`;
}

function showResult(scores) {
  document.getElementById("survey").hidden = true;
  const result = document.getElementById("result");
  result.hidden = false;

  const levels = {
    dim1: getDimLevel(scores.dim1),
    dim2: getDimLevel(scores.dim2),
    dim3: getDimLevel(scores.dim3),
  };
  const combo = combinations[`${levels.dim1}_${levels.dim2}_${levels.dim3}`];

  document.getElementById("result-title").textContent = combo.title;
  document.getElementById("result-dims").innerHTML = [
    dimRow("dim1", scores.dim1, levels.dim1),
    dimRow("dim2", scores.dim2, levels.dim2),
    dimRow("dim3", scores.dim3, levels.dim3),
  ].join("");

  const anyBorderline = Object.values(scores).some(isBorderline);
  const borderlineNote = anyBorderline
    ? `<p class="borderline-note">⚠️ 你在邊界值附近，分類可能在不同情境下浮動，描述僅供參考。</p>`
    : "";
  document.getElementById("result-desc").innerHTML =
    `<p>${combo.desc}</p>${borderlineNote}`;
}

function computeDimScore(startIdx) {
  return answers
    .slice(startIdx, startIdx + 4)
    .reduce(
      (sum, idx, i) => sum + questions[startIdx + i].options[idx].score,
      0,
    );
}

async function handleSubmit() {
  if (answers[current] === null) {
    const err = document.getElementById("error-msg");
    err.textContent = "請選擇一個選項後再送出";
    err.hidden = false;
    return;
  }

  const submitBtn = document.getElementById("submit-btn");
  submitBtn.disabled = true;
  submitBtn.textContent = "送出中...";

  const scores = {
    dim1: computeDimScore(0),
    dim2: computeDimScore(4),
    dim3: computeDimScore(8),
  };
  const levels = {
    dim1: getDimLevel(scores.dim1),
    dim2: getDimLevel(scores.dim2),
    dim3: getDimLevel(scores.dim3),
  };
  const combo = combinations[`${levels.dim1}_${levels.dim2}_${levels.dim3}`];

  const answersJson = JSON.stringify(
    Object.fromEntries(
      questions.map((q, i) => [q.text, q.options[answers[i]].text]),
    ),
  );

  const data = {
    timestamp: new Date().toISOString(),
    dim1_score: scores.dim1,
    dim1_level: dimLabels.dim1[levels.dim1],
    dim2_score: scores.dim2,
    dim2_level: dimLabels.dim2[levels.dim2],
    dim3_score: scores.dim3,
    dim3_level: dimLabels.dim3[levels.dim3],
    result: combo.title,
    answers: answersJson,
  };

  try {
    await submitToSheets({ sheetName: SHEET_NAME, data });
  } catch (e) {
    const err = document.getElementById("error-msg");
    err.textContent = "資料儲存失敗，但你的結果仍可查看。";
    err.hidden = false;
  }

  showResult(scores);
}

document.getElementById("start-btn").addEventListener("click", () => {
  document.getElementById("intro").hidden = true;
  document.getElementById("survey").hidden = false;
  renderQuestion();
});

document.getElementById("prev-btn").addEventListener("click", () => {
  if (current > 0) {
    current--;
    renderQuestion();
  }
});

document.getElementById("next-btn").addEventListener("click", () => {
  if (answers[current] === null) {
    const err = document.getElementById("error-msg");
    err.textContent = "請選擇一個選項再繼續";
    err.hidden = false;
    return;
  }
  current++;
  renderQuestion();
});

document.getElementById("submit-btn").addEventListener("click", handleSubmit);
