(function () {
  window.MCU51Review = window.MCU51Review || {};

  let keyBound = false;
  let lastCtx = null;
  let lastFlashContainer = null;
  let quizTimer = null;

  function stopQuizTimer() {
    if (quizTimer) {
      clearInterval(quizTimer);
      quizTimer = null;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  // ==================== 闪卡模块 ====================
  function renderFlashcards(container, ctx) {
    lastCtx = ctx;
    lastFlashContainer = container;
    const { DATA, state, saveState, showToast } = ctx;

    const fc = state.flashcards || {
      cat: "ALL",
      onlyUnmastered: false,
      index: 0,
      flipped: false,
      knownIds: [],
      order: DATA.flashcards.map(c => c.id)
    };
    state.flashcards = fc;

    const knownSet = new Set(fc.knownIds || []);
    const allMap = new Map(DATA.flashcards.map(c => [c.id, c]));
    let pool = (fc.order || []).map(id => allMap.get(id)).filter(Boolean);
    if (pool.length !== DATA.flashcards.length) {
      pool = DATA.flashcards.slice();
      fc.order = pool.map(c => c.id);
    }

    if (fc.cat !== "ALL") pool = pool.filter(c => c.cat === fc.cat);
    if (fc.onlyUnmastered) pool = pool.filter(c => !knownSet.has(c.id));
    if (fc.index >= pool.length) fc.index = Math.max(0, pool.length - 1);
    const current = pool[fc.index];
    const cats = ["ALL", "第1章", "第3章", "第4章", "第5章", "第6章", "第7章", "第8章", "第9章"];

    let html = `
      <div class="page-header">
        <div>
          <h2>🗂️ 高频记忆闪卡（${DATA.flashcards.length} 张闭卷核心卡）</h2>
          <p>快捷键：<kbd>Space</kbd> 翻转 · <kbd>←</kbd>/<kbd>→</kbd> 切卡 · <kbd>1</kbd> 待重背 · <kbd>2</kbd> 已熟记</p>
        </div>
        <span class="tag tag-success">已熟记 ${knownSet.size} / ${DATA.flashcards.length}</span>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="filter-bar">
          <div class="filter-group">
            ${cats.map(cat => `<button class="chip ${fc.cat === cat ? "active" : ""}" data-fc-cat="${cat}">${cat === "ALL" ? "全部章节" : cat}</button>`).join("")}
          </div>
          <div class="filter-group" style="margin-left:auto;">
            <button class="chip ${fc.onlyUnmastered ? "active" : ""}" id="fc-unmastered">🎯 仅看未熟记</button>
            <button class="btn btn-outline btn-sm" id="fc-shuffle">🔀 洗牌</button>
            <button class="btn btn-ghost btn-sm" id="fc-reset">↺ 重置</button>
          </div>
        </div>
      </div>`;

    if (!current) {
      html += `
        <div class="card" style="text-align:center; padding:48px 20px;">
          <h3>🎉 当前筛选范围的闪卡已全部熟记！</h3>
          <button class="btn btn-primary" id="fc-show-all">查看全部闪卡</button>
        </div>`;
    } else {
      const isKnown = knownSet.has(current.id);
      html += `
        <div class="flashcard-stage">
          <div class="flashcard-inner ${fc.flipped ? "flipped" : ""}" id="fc-card">
            <div class="flashcard-face">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="tag tag-p3">${current.cat}</span>
                <span class="tag ${isKnown ? "tag-success" : "tag-p2"}">${isKnown ? "✅ 已熟记" : "⏳ 待记忆"}</span>
              </div>
              <div class="flashcard-q">${escapeHtml(current.q)}</div>
              <div style="text-align:center; font-size:12.5px; color:var(--text-muted);">
                点击卡片或按 Space 查看标准答案（${fc.index + 1} / ${pool.length}）
              </div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="tag tag-both">验算参考答案</span>
                <span style="font-size:12px; color:var(--text-muted);">${current.cat}</span>
              </div>
              <div class="flashcard-a">${escapeHtml(current.a)}</div>
              <div style="text-align:center; font-size:12.5px; color:var(--text-muted);">点击翻回题面 · 请评估掌握度</div>
            </div>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:14px;">
          <button class="btn btn-outline" id="fc-prev">← 上一张</button>
          <button class="btn btn-warning" id="fc-mark-hard">1 · 待重背</button>
          <button class="btn btn-success" id="fc-mark-known">2 · 已熟记</button>
          <button class="btn btn-outline" id="fc-next">下一张 →</button>
        </div>`;
    }

    container.innerHTML = html;

    const cardEl = container.querySelector("#fc-card");
    if (cardEl) cardEl.addEventListener("click", () => { fc.flipped = !fc.flipped; cardEl.classList.toggle("flipped", fc.flipped); saveState(); });

    const move = delta => {
      if (!pool.length) return;
      fc.index = (fc.index + delta + pool.length) % pool.length;
      fc.flipped = false; saveState(); renderFlashcards(container, ctx);
    };
    const mark = know => {
      if (!current) return;
      const set = new Set(fc.knownIds || []);
      if (know) set.add(current.id); else set.delete(current.id);
      fc.knownIds = Array.from(set);
      fc.flipped = false;
      if (know && pool.length > 1) fc.index = (fc.index + 1) % pool.length;
      saveState(); renderFlashcards(container, ctx);
    };

    container.querySelectorAll("[data-fc-cat]").forEach(b => {
      b.addEventListener("click", () => { fc.cat = b.dataset.fcCat; fc.index = 0; fc.flipped = false; saveState(); renderFlashcards(container, ctx); });
    });
    const um = container.querySelector("#fc-unmastered");
    if (um) um.addEventListener("click", () => { fc.onlyUnmastered = !fc.onlyUnmastered; fc.index = 0; fc.flipped = false; saveState(); renderFlashcards(container, ctx); });
    const sh = container.querySelector("#fc-shuffle");
    if (sh) sh.addEventListener("click", () => {
      const arr = fc.order.slice();
      for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
      fc.order = arr; fc.index = 0; fc.flipped = false; saveState(); showToast("闪卡已随机洗牌"); renderFlashcards(container, ctx);
    });
    const rst = container.querySelector("#fc-reset");
    if (rst) rst.addEventListener("click", () => { fc.knownIds = []; fc.index = 0; fc.flipped = false; saveState(); renderFlashcards(container, ctx); });
    const showAll = container.querySelector("#fc-show-all");
    if (showAll) showAll.addEventListener("click", () => { fc.onlyUnmastered = false; fc.index = 0; saveState(); renderFlashcards(container, ctx); });

    const prev = container.querySelector("#fc-prev");
    const next = container.querySelector("#fc-next");
    const hard = container.querySelector("#fc-mark-hard");
    const known = container.querySelector("#fc-mark-known");
    if (prev) prev.addEventListener("click", () => move(-1));
    if (next) next.addEventListener("click", () => move(1));
    if (hard) hard.addEventListener("click", () => mark(false));
    if (known) known.addEventListener("click", () => mark(true));

    if (!keyBound) {
      keyBound = true;
      document.addEventListener("keydown", e => {
        if (!lastCtx || lastCtx.state.activeView !== "flashcards" || !lastFlashContainer) return;
        const tag = (e.target && e.target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select") return;
        if (e.code === "Space") { e.preventDefault(); const c = lastFlashContainer.querySelector("#fc-card"); if (c) c.click(); }
        else if (e.code === "ArrowLeft") { const b = lastFlashContainer.querySelector("#fc-prev"); if (b) b.click(); }
        else if (e.code === "ArrowRight") { const b = lastFlashContainer.querySelector("#fc-next"); if (b) b.click(); }
        else if (e.key === "1") { const b = lastFlashContainer.querySelector("#fc-mark-hard"); if (b) b.click(); }
        else if (e.key === "2") { const b = lastFlashContainer.querySelector("#fc-mark-known"); if (b) b.click(); }
      });
    }
  }

  // ==================== 模拟自测与错题本 ====================
  function renderQuiz(container, ctx) {
    const { DATA, state, saveState, updateBadges, showToast } = ctx;
    const qz = state.quiz || {
      tab: "objective",
      onlyWrong: false,
      submitted: false,
      answers: {},
      wrongIds: [],
      pdfDrafts: {},
      pdfOpen: {},
      bigDrafts: {},
      bigOpen: {},
      bigChecks: {},
      timerSec: 1500,
      timerRunning: false
    };
    state.quiz = qz;

    const tabs = [
      ["objective", `🎯 客观题全真模考 (${DATA.quizObjective.length}题)`],
      ["pdf8", "📄 PDF 末页 8 题自测"],
      ["big", "🏆 期末综合大题 (4题)"]
    ];

    let inner = "";
    if (qz.tab === "objective") {
      const wrongSet = new Set(qz.wrongIds || []);
      const pool = qz.onlyWrong ? DATA.quizObjective.filter(q => wrongSet.has(q.id)) : DATA.quizObjective;
      const correctCount = DATA.quizObjective.filter(q => qz.answers[q.id] === q.answer).length;
      const score = Math.round((correctCount / DATA.quizObjective.length) * 100);

      inner = `
        <div class="card" style="margin-bottom:16px;">
          <div class="filter-bar" style="justify-content:space-between;">
            <div class="filter-group">
              <span class="tag tag-page" id="qz-timer-display" style="font-size:14px;">⏱️ ${formatTime(qz.timerSec || 0)}</span>
              <button class="btn btn-outline btn-sm" id="qz-timer-toggle">${qz.timerRunning ? "暂停" : "开始计时"}</button>
              <button class="btn btn-ghost btn-sm" id="qz-timer-reset">重置 25:00</button>
            </div>
            <div class="filter-group">
              <button class="chip ${qz.onlyWrong ? "active" : ""}" id="qz-only-wrong">错题本 (${wrongSet.size})</button>
              ${!qz.submitted ? `<button class="btn btn-primary btn-sm" id="qz-submit">✅ 交卷判分</button>` : `<button class="btn btn-outline btn-sm" id="qz-retry">↺ 重做试卷</button>`}
            </div>
          </div>
          ${qz.submitted ? `
            <div class="banner ${score >= 80 ? "banner-success" : "banner-warning"}" style="margin:12px 0 0;">
              <div><strong>📊 本次模考得分：${score} 分</strong>（答对 ${correctCount} / ${DATA.quizObjective.length} 题，错题 ${wrongSet.size} 道已自动加入错题本）。</div>
            </div>` : ""}
        </div>`;

      if (pool.length === 0) {
        inner += `<div class="card" style="text-align:center; padding:42px;"><h3>🎉 错题本为空！</h3><button class="btn btn-primary" id="qz-back-all">返回全部 25 题</button></div>`;
      } else {
        inner += pool.map((q, idx) => {
          const picked = qz.answers[q.id];
          return `
            <div class="practice-item">
              <div style="display:flex; gap:8px; align-items:center; margin-bottom:6px;">
                <span class="tag tag-page">Q${idx + 1}</span>
                <span class="tag tag-p3">${escapeHtml(q.tag)}</span>
              </div>
              <div style="font-weight:600; font-size:14.5px; margin-bottom:8px;">${escapeHtml(q.q)}</div>
              <div class="option-list">
                ${q.options.map((opt, oi) => {
                  let cls = "option-btn";
                  if (qz.submitted) {
                    if (oi === q.answer) cls += " correct";
                    else if (picked === oi) cls += " wrong";
                  } else if (picked === oi) {
                    cls += " selected";
                  }
                  return `<button class="${cls}" ${qz.submitted ? "disabled" : ""} data-qz-pick="${q.id}" data-oi="${oi}">${escapeHtml(opt)}</button>`;
                }).join("")}
              </div>
              ${qz.submitted ? `<div class="explanation-box"><strong>解析：</strong>${escapeHtml(q.exp)}</div>` : ""}
            </div>`;
        }).join("");
      }
    } else if (qz.tab === "pdf8") {
      inner = `
        <div class="banner banner-info">
          <div><strong>📄 《51 单片机：考点与知识点精练》P10 自测题（建议 10 分钟）：</strong>先手写判断理由，再核对答案。算对数字但解释不出条件，还没练熟！</div>
          <button class="btn btn-outline btn-sm" id="pdf8-toggle-all">全部核对 / 隐藏</button>
        </div>
        ${DATA.pdfSelfCheck.map(item => {
          const open = !!(qz.pdfOpen && qz.pdfOpen[item.id]);
          return `
            <div class="card" style="margin-bottom:12px;">
              <div style="font-weight:700; font-size:14.5px; margin-bottom:8px;">${escapeHtml(item.q)}</div>
              <textarea class="note-textarea" style="min-height:60px;" data-pdf-draft="${item.id}" placeholder="先写出你的答案与判断条件...">${escapeHtml((qz.pdfDrafts && qz.pdfDrafts[item.id]) || "")}</textarea>
              <div style="margin-top:8px;">
                <button class="btn ${open ? "btn-primary" : "btn-outline"} btn-sm" data-pdf-toggle="${item.id}">${open ? "隐藏答案" : "核对答案与最短理由"}</button>
              </div>
              ${open ? `<div class="explanation-box" style="border-left-color:var(--success); white-space:pre-line;"><strong>✅ ${escapeHtml(item.a)}</strong></div>` : ""}
            </div>`;
        }).join("")}`;
    } else {
      inner = DATA.bigQuestions.map(bq => {
        const open = !!(qz.bigOpen && qz.bigOpen[bq.id]);
        const checks = (qz.bigChecks && qz.bigChecks[bq.id]) || {};
        return `
          <div class="card" style="margin-bottom:16px;">
            <h3 class="card-title">${escapeHtml(bq.title)}</h3>
            <p style="margin:0 0 10px; font-size:14px;">${escapeHtml(bq.prompt)}</p>
            <textarea class="code-editor" data-bq-draft="${bq.id}" placeholder="在这里手写推导过程或 C51 代码...">${escapeHtml((qz.bigDrafts && qz.bigDrafts[bq.id]) || "")}</textarea>
            <div style="margin-top:10px;">
              <button class="btn ${open ? "btn-primary" : "btn-outline"} btn-sm" data-bq-toggle="${bq.id}">${open ? "隐藏参考答案" : "👁️ 对照参考程序与评分点"}</button>
            </div>
            ${open ? `
              <div class="code-block-dark"><pre>${escapeHtml(bq.answer)}</pre></div>
              <div class="detail-block" style="margin-top:10px;">
                <h4>🎯 得分点自评（对照勾选）：</h4>
                ${bq.rubric.map((r, ri) => `
                  <label class="check-row ${checks[ri] ? "checked" : ""}">
                    <input type="checkbox" data-bq-check="${bq.id}" data-ri="${ri}" ${checks[ri] ? "checked" : ""}>
                    <span>${escapeHtml(r)}</span>
                  </label>
                `).join("")}
              </div>` : ""}
          </div>`;
      }).join("");
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2>📝 模拟自测与错题本</h2>
          <p>25 题客观模考（含倒计时）+ PDF 末页 8 题自测 + 4 道期末压轴综合大题</p>
        </div>
      </div>
      <div class="tabs-bar">
        ${tabs.map(([id, lbl]) => `<button class="tab-btn ${qz.tab === id ? "active" : ""}" data-qz-tab="${id}">${lbl}</button>`).join("")}
      </div>
      ${inner}`;

    // Tab
    container.querySelectorAll("[data-qz-tab]").forEach(b => {
      b.addEventListener("click", () => { stopQuizTimer(); qz.timerRunning = false; qz.tab = b.dataset.qzTab; saveState(); renderQuiz(container, ctx); });
    });

    // 客观题事件
    container.querySelectorAll("[data-qz-pick]").forEach(b => {
      b.addEventListener("click", () => { qz.answers[b.dataset.qzPick] = Number(b.dataset.oi); saveState(); renderQuiz(container, ctx); });
    });
    const submitBtn = container.querySelector("#qz-submit");
    if (submitBtn) submitBtn.addEventListener("click", () => {
      stopQuizTimer(); qz.timerRunning = false; qz.submitted = true;
      qz.wrongIds = DATA.quizObjective.filter(q => qz.answers[q.id] !== q.answer).map(q => q.id);
      saveState(); updateBadges(); showToast("已交卷！错题已自动收录到错题本"); renderQuiz(container, ctx);
    });
    const retryBtn = container.querySelector("#qz-retry");
    if (retryBtn) retryBtn.addEventListener("click", () => {
      qz.submitted = false; qz.answers = {}; qz.onlyWrong = false; qz.timerSec = 1500;
      saveState(); renderQuiz(container, ctx);
    });
    const onlyWrongBtn = container.querySelector("#qz-only-wrong");
    if (onlyWrongBtn) onlyWrongBtn.addEventListener("click", () => { qz.onlyWrong = !qz.onlyWrong; saveState(); renderQuiz(container, ctx); });
    const backAll = container.querySelector("#qz-back-all");
    if (backAll) backAll.addEventListener("click", () => { qz.onlyWrong = false; saveState(); renderQuiz(container, ctx); });

    const tToggle = container.querySelector("#qz-timer-toggle");
    if (tToggle) tToggle.addEventListener("click", () => {
      if (qz.timerRunning) {
        stopQuizTimer(); qz.timerRunning = false;
      } else {
        qz.timerRunning = true;
        quizTimer = setInterval(() => {
          if (qz.timerSec > 0) qz.timerSec -= 1;
          else { stopQuizTimer(); qz.timerRunning = false; }
          const disp = document.getElementById("qz-timer-display");
          if (disp) disp.textContent = "⏱️ " + formatTime(qz.timerSec);
          saveState();
        }, 1000);
      }
      saveState(); renderQuiz(container, ctx);
    });
    const tReset = container.querySelector("#qz-timer-reset");
    if (tReset) tReset.addEventListener("click", () => { stopQuizTimer(); qz.timerRunning = false; qz.timerSec = 1500; saveState(); renderQuiz(container, ctx); });

    // PDF 8 题
    const pdfAll = container.querySelector("#pdf8-toggle-all");
    if (pdfAll) pdfAll.addEventListener("click", () => {
      qz.pdfOpen = qz.pdfOpen || {};
      const anyClosed = DATA.pdfSelfCheck.some(i => !qz.pdfOpen[i.id]);
      DATA.pdfSelfCheck.forEach(i => { qz.pdfOpen[i.id] = anyClosed; });
      saveState(); renderQuiz(container, ctx);
    });
    container.querySelectorAll("[data-pdf-toggle]").forEach(b => {
      b.addEventListener("click", () => {
        qz.pdfOpen = qz.pdfOpen || {};
        qz.pdfOpen[b.dataset.pdfToggle] = !qz.pdfOpen[b.dataset.pdfToggle];
        saveState(); renderQuiz(container, ctx);
      });
    });
    container.querySelectorAll("[data-pdf-draft]").forEach(ta => {
      ta.addEventListener("input", () => { qz.pdfDrafts = qz.pdfDrafts || {}; qz.pdfDrafts[ta.dataset.pdfDraft] = ta.value; saveState(); });
    });

    // 综合大题
    container.querySelectorAll("[data-bq-toggle]").forEach(b => {
      b.addEventListener("click", () => {
        qz.bigOpen = qz.bigOpen || {};
        qz.bigOpen[b.dataset.bqToggle] = !qz.bigOpen[b.dataset.bqToggle];
        saveState(); renderQuiz(container, ctx);
      });
    });
    container.querySelectorAll("[data-bq-draft]").forEach(ta => {
      ta.addEventListener("input", () => { qz.bigDrafts = qz.bigDrafts || {}; qz.bigDrafts[ta.dataset.bqDraft] = ta.value; saveState(); });
    });
    container.querySelectorAll("[data-bq-check]").forEach(cb => {
      cb.addEventListener("change", () => {
        qz.bigChecks = qz.bigChecks || {};
        qz.bigChecks[cb.dataset.bqCheck] = qz.bigChecks[cb.dataset.bqCheck] || {};
        qz.bigChecks[cb.dataset.bqCheck][cb.dataset.ri] = cb.checked;
        saveState(); renderQuiz(container, ctx);
      });
    });
  }

  window.MCU51Review.FlashcardsAndQuiz = { renderFlashcards, renderQuiz, stopQuizTimer };
})();
