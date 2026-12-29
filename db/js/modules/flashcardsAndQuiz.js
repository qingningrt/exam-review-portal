(function () {
  window.DBReview = window.DBReview || {};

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

  function renderFlashcards(container, ctx) {
    lastCtx = ctx;
    lastFlashContainer = container;
    const { DATA, state, saveState, showToast } = ctx;

    const fcState = state.flashcards || {
      cat: "ALL",
      onlyUnmastered: false,
      index: 0,
      flipped: false,
      knownIds: [],
      order: DATA.flashcards.map(c => c.id)
    };
    state.flashcards = fcState;

    const knownSet = new Set(fcState.knownIds || []);
    const allMap = new Map(DATA.flashcards.map(c => [c.id, c]));
    let pool = (fcState.order || []).map(id => allMap.get(id)).filter(Boolean);
    if (pool.length !== DATA.flashcards.length) {
      pool = DATA.flashcards.slice();
      fcState.order = pool.map(c => c.id);
    }

    if (fcState.cat !== "ALL") {
      pool = pool.filter(c => c.cat === fcState.cat);
    }
    if (fcState.onlyUnmastered) {
      pool = pool.filter(c => !knownSet.has(c.id));
    }

    if (fcState.index >= pool.length) fcState.index = Math.max(0, pool.length - 1);
    const current = pool[fcState.index];
    const cats = ["ALL", "第1章", "第2章", "第3章", "第4章", "第5章", "第8章"];

    let html = `
      <div class="page-header">
        <div>
          <h2>🗂️ 高频记忆闪卡（${DATA.flashcards.length} 张闭卷考点卡）</h2>
          <p>支持键盘快捷键：<kbd>Space</kbd> 翻转卡片 · <kbd>←</kbd>/<kbd>→</kbd> 切卡 · <kbd>1</kbd> 待重背 · <kbd>2</kbd> 已熟记</p>
        </div>
        <span class="tag tag-success">已熟记 ${knownSet.size} / ${DATA.flashcards.length}</span>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="filter-bar" style="margin-bottom:0;">
          <div class="filter-group">
            ${cats.map(cat => `
              <button class="chip ${fcState.cat === cat ? "active" : ""}" data-cat="${cat}">
                ${cat === "ALL" ? "全部章节" : cat}
              </button>
            `).join("")}
          </div>
          <div class="filter-group" style="margin-left:auto;">
            <button class="chip ${fcState.onlyUnmastered ? "active" : ""}" id="fc-filter-unmastered">
              🎯 仅看未熟记
            </button>
            <button class="btn btn-outline btn-sm" id="fc-shuffle">🔀 随机洗牌</button>
            <button class="btn btn-ghost btn-sm" id="fc-reset-known">↺ 重置熟记</button>
          </div>
        </div>
      </div>
    `;

    if (!current) {
      html += `
        <div class="card" style="text-align:center; padding:48px 20px;">
          <h3>🎉 当前筛选范围的闪卡已全部熟记！</h3>
          <p style="color:var(--text-muted);">可以取消“仅看未熟记”再巩固一遍，或直接前往“模拟自测”检验成果。</p>
          <button class="btn btn-primary" id="fc-show-all">查看全部闪卡</button>
        </div>
      `;
    } else {
      const isKnown = knownSet.has(current.id);
      html += `
        <div class="flashcard-stage">
          <div class="flashcard-inner ${fcState.flipped ? "flipped" : ""}" id="fc-card">
            <div class="flashcard-face">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="tag tag-p3">${current.cat}</span>
                <span class="tag ${isKnown ? "tag-success" : "tag-p2"}">${isKnown ? "✅ 已熟记" : "⏳ 待记忆"}</span>
              </div>
              <div class="flashcard-q">${escapeHtml(current.q)}</div>
              <div style="text-align:center; font-size:12.5px; color:var(--text-muted);">
                点击卡片或按 Space 查看标准答案（第 ${fcState.index + 1} / ${pool.length} 张）
              </div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="tag tag-both">标准参考答案</span>
                <span style="font-size:12px; color:var(--text-muted);">${current.cat}</span>
              </div>
              <div class="flashcard-a">${escapeHtml(current.a)}</div>
              <div style="text-align:center; font-size:12.5px; color:var(--text-muted);">
                点击翻回题面 · 请在下方评估掌握度
              </div>
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:16px;">
            <button class="btn btn-outline" id="fc-prev">⬅️ 上一张</button>
            <button class="btn btn-warning" id="fc-mark-again">1️⃣ 待重背</button>
            <button class="btn btn-success" id="fc-mark-known">2️⃣ 已熟记</button>
            <button class="btn btn-outline" id="fc-next">下一张 ➡️</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = html;

    container.querySelectorAll("[data-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        fcState.cat = btn.dataset.cat;
        fcState.index = 0;
        fcState.flipped = false;
        saveState();
        renderFlashcards(container, ctx);
      });
    });

    const filterBtn = container.querySelector("#fc-filter-unmastered");
    if (filterBtn) {
      filterBtn.addEventListener("click", () => {
        fcState.onlyUnmastered = !fcState.onlyUnmastered;
        fcState.index = 0;
        fcState.flipped = false;
        saveState();
        renderFlashcards(container, ctx);
      });
    }

    const showAllBtn = container.querySelector("#fc-show-all");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        fcState.onlyUnmastered = false;
        fcState.cat = "ALL";
        fcState.index = 0;
        saveState();
        renderFlashcards(container, ctx);
      });
    }

    container.querySelector("#fc-shuffle").addEventListener("click", () => {
      const arr = fcState.order.slice();
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      fcState.order = arr;
      fcState.index = 0;
      fcState.flipped = false;
      saveState();
      showToast("闪卡已随机洗牌");
      renderFlashcards(container, ctx);
    });

    container.querySelector("#fc-reset-known").addEventListener("click", () => {
      fcState.knownIds = [];
      fcState.onlyUnmastered = false;
      fcState.index = 0;
      saveState();
      showToast("已重置全部闪卡记忆状态");
      renderFlashcards(container, ctx);
    });

    if (current) {
      container.querySelector("#fc-card").addEventListener("click", () => {
        fcState.flipped = !fcState.flipped;
        saveState();
        renderFlashcards(container, ctx);
      });

      container.querySelector("#fc-prev").addEventListener("click", () => {
        fcState.index = (fcState.index - 1 + pool.length) % pool.length;
        fcState.flipped = false;
        saveState();
        renderFlashcards(container, ctx);
      });

      container.querySelector("#fc-next").addEventListener("click", () => {
        fcState.index = (fcState.index + 1) % pool.length;
        fcState.flipped = false;
        saveState();
        renderFlashcards(container, ctx);
      });

      container.querySelector("#fc-mark-again").addEventListener("click", () => {
        fcState.knownIds = (fcState.knownIds || []).filter(id => id !== current.id);
        fcState.index = (fcState.index + 1) % pool.length;
        fcState.flipped = false;
        saveState();
        renderFlashcards(container, ctx);
      });

      container.querySelector("#fc-mark-known").addEventListener("click", () => {
        if (!knownSet.has(current.id)) {
          fcState.knownIds = [...(fcState.knownIds || []), current.id];
        }
        fcState.flipped = false;
        if (!fcState.onlyUnmastered) {
          fcState.index = (fcState.index + 1) % pool.length;
        }
        saveState();
        renderFlashcards(container, ctx);
      });
    }

    if (!keyBound) {
      keyBound = true;
      window.addEventListener("keydown", e => {
        if (!lastCtx || lastCtx.state.activeView !== "flashcards" || !lastFlashContainer) return;
        const tag = (document.activeElement && document.activeElement.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (e.code === "Space") {
          e.preventDefault();
          const card = lastFlashContainer.querySelector("#fc-card");
          if (card) card.click();
        } else if (e.code === "ArrowLeft") {
          const btn = lastFlashContainer.querySelector("#fc-prev");
          if (btn) btn.click();
        } else if (e.code === "ArrowRight") {
          const btn = lastFlashContainer.querySelector("#fc-next");
          if (btn) btn.click();
        } else if (e.key === "1") {
          const btn = lastFlashContainer.querySelector("#fc-mark-again");
          if (btn) btn.click();
        } else if (e.key === "2") {
          const btn = lastFlashContainer.querySelector("#fc-mark-known");
          if (btn) btn.click();
        }
      });
    }
  }

  function formatSeconds(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function renderQuiz(container, ctx) {
    const { DATA, state, saveState, updateBadges, showToast } = ctx;
    const qState = state.quiz || {
      tab: "objective",
      onlyWrong: false,
      submitted: false,
      answers: {},
      wrongIds: [],
      bigDrafts: {},
      bigOpen: {},
      bigDone: {},
      timerSec: 1200,
      timerRunning: false
    };
    state.quiz = qState;

    const wrongSet = new Set(qState.wrongIds || []);
    const questions = qState.onlyWrong
      ? DATA.quizQuestions.filter(q => wrongSet.has(q.id))
      : DATA.quizQuestions;

    let correctCount = 0;
    if (qState.submitted) {
      questions.forEach(q => {
        if (qState.answers[q.id] === q.answer) correctCount += 1;
      });
    }

    let html = `
      <div class="page-header">
        <div>
          <h2>📝 模拟自测与错题本（第 1–8 章全覆盖）</h2>
          <p>20 道客观小题自动判分 + 错题持久化收集 + 5 道真实题型大题模拟自测卷</p>
        </div>
        <span class="tag ${wrongSet.size > 0 ? "tag-p2" : "tag-success"}">
          错题本：${wrongSet.size} 题
        </span>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${qState.tab === "objective" ? "active" : ""}" data-qtab="objective">
          ✅ 客观小题测验（20题 / 错题本）
        </button>
        <button class="tab-btn ${qState.tab === "subjective" ? "active" : ""}" data-qtab="subjective">
          📄 期末综合大题模拟卷（5道大题）
        </button>
      </div>
    `;

    if (qState.tab === "objective") {
      html += `
        <div class="card" style="margin-bottom:16px;">
          <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between;">
            <div class="filter-group">
              <button class="chip ${!qState.onlyWrong ? "active" : ""}" id="q-mode-all">全部测验 (${DATA.quizQuestions.length}题)</button>
              <button class="chip ${qState.onlyWrong ? "active" : ""}" id="q-mode-wrong">📕 只刷错题本 (${wrongSet.size}题)</button>
            </div>
            <div class="filter-group">
              <span style="font-family:monospace; font-size:15px; font-weight:700; padding:4px 10px; background:var(--bg-surface-alt); border-radius:6px;" id="quiz-clock">
                ⏱️ ${formatSeconds(qState.timerSec)}
              </span>
              <button class="btn btn-outline btn-sm" id="q-toggle-timer">
                ${qState.timerRunning ? "⏸️ 暂停计时" : "▶️ 开启20分钟模拟计时"}
              </button>
              <button class="btn btn-ghost btn-sm" id="q-restart">🔄 重新作答</button>
            </div>
          </div>
          ${qState.submitted ? `
            <div class="banner banner-info" style="margin-top:12px; margin-bottom:0;">
              <div>
                <strong>🎯 本次判分结果：</strong>
                答对 <strong>${correctCount}</strong> / ${questions.length} 题
                （正确率 <strong>${questions.length ? Math.round((correctCount / questions.length) * 100) : 0}%</strong>）。
                答错题目已自动收入错题本！
              </div>
            </div>
          ` : ""}
        </div>
      `;

      if (questions.length === 0) {
        html += `
          <div class="card" style="text-align:center; padding:44px 20px;">
            <h3>🎉 太棒了！你的错题本目前为空</h3>
            <p style="color:var(--text-muted);">还没有错题，或所有错题已消灭干净。</p>
            <button class="btn btn-primary" id="q-back-all">返回全部 20 题测验</button>
          </div>
        `;
      } else {
        questions.forEach((q, idx) => {
          const chosen = qState.answers[q.id];
          const isWrong = wrongSet.has(q.id);
          html += `
            <div class="practice-item">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                <span class="tag tag-page">${q.chapter}</span>
                ${isWrong ? `<button class="btn btn-ghost btn-sm" data-remove-wrong="${q.id}">🗑️ 移出错题本</button>` : ""}
              </div>
              <div style="font-weight:700; margin-bottom:8px;">${idx + 1}. ${escapeHtml(q.q)}</div>
              <div class="option-list">
                ${q.options.map((opt, oi) => {
                  let cls = "option-btn";
                  if (qState.submitted) {
                    if (oi === q.answer) cls += " correct";
                    else if (oi === chosen) cls += " wrong";
                  } else if (oi === chosen) {
                    cls += " selected";
                  }
                  return `
                    <button class="${cls}" data-qid="${q.id}" data-oi="${oi}" ${qState.submitted ? "disabled" : ""}>
                      <strong>${String.fromCharCode(65 + oi)}.</strong>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
              ${qState.submitted ? `
                <div class="explanation-box">
                  <strong>${chosen === q.answer ? "✅ 正确！" : `❌ 错误（正确答案：${String.fromCharCode(65 + q.answer)}）。`}</strong>
                  ${escapeHtml(q.exp)}
                </div>
              ` : ""}
            </div>
          `;
        });

        if (!qState.submitted) {
          const answeredNum = questions.filter(q => qState.answers[q.id] !== undefined).length;
          html += `
            <div style="display:flex; justify-content:center; gap:12px; margin-top:16px;">
              <button class="btn btn-primary" id="q-submit" style="padding:10px 28px; font-size:15px;">
                🚀 提交试卷并自动判分（已答 ${answeredNum} / ${questions.length}）
              </button>
            </div>
          `;
        }
      }
    } else {
      html += `
        <div class="banner banner-warning">
          <div>
            <strong>📋 说明：</strong>本模拟卷严格按照老师透露的期末大题结构命制（SQL 30分 + E-R 5分 + 完整性 + 第三范式 + 并发控制），建议拿纸或直接在下方输入框手写完整步骤后，再展开得分点核对。
          </div>
        </div>
      `;

      DATA.mockBigQuestions.forEach(bq => {
        const isOpen = !!qState.bigOpen[bq.id];
        const isDone = !!qState.bigDone[bq.id];
        html += `
          <div class="card" style="margin-bottom:16px;">
            <div class="card-title">
              <span>${bq.title}</span>
              <span class="tag tag-p1">${bq.score}</span>
            </div>
            <p style="white-space:pre-line; font-size:14px; margin:0 0 10px;">${escapeHtml(bq.prompt)}</p>
            <textarea class="code-editor" style="min-height:105px; background:var(--bg-surface-alt); color:var(--text-main); border-color:var(--border-strong);" data-big-draft="${bq.id}" placeholder="在此键入你的答题要点或 SQL 语句...">${escapeHtml(qState.bigDrafts[bq.id] || "")}</textarea>
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px; align-items:center;">
              <button class="btn btn-primary btn-sm" data-toggle-big="${bq.id}">
                ${isOpen ? "🙈 收起参考答案与得分点" : "👀 查看参考答案与得分点"}
              </button>
              <button class="btn btn-sm ${isDone ? "btn-success" : "btn-outline"}" data-done-big="${bq.id}">
                ${isDone ? "✅ 已自我过关" : "☑️ 标记已过关"}
              </button>
            </div>
            ${isOpen ? `
              <div class="explanation-box" style="margin-top:10px; line-height:1.8;">
                <strong>✅ 标准参考答案与评分要点：</strong>
                ${bq.rubric.map(line => `<div>${escapeHtml(line)}</div>`).join("")}
              </div>
            ` : ""}
          </div>
        `;
      });
    }

    container.innerHTML = html;

    // 子标签切换
    container.querySelectorAll("[data-qtab]").forEach(btn => {
      btn.addEventListener("click", () => {
        stopQuizTimer();
        qState.timerRunning = false;
        qState.tab = btn.dataset.qtab;
        saveState();
        renderQuiz(container, ctx);
      });
    });

    if (qState.tab === "objective") {
      container.querySelector("#q-mode-all").addEventListener("click", () => {
        qState.onlyWrong = false;
        qState.submitted = false;
        saveState();
        renderQuiz(container, ctx);
      });
      container.querySelector("#q-mode-wrong").addEventListener("click", () => {
        qState.onlyWrong = true;
        qState.submitted = false;
        saveState();
        renderQuiz(container, ctx);
      });

      const backAll = container.querySelector("#q-back-all");
      if (backAll) {
        backAll.addEventListener("click", () => {
          qState.onlyWrong = false;
          saveState();
          renderQuiz(container, ctx);
        });
      }

      container.querySelector("#q-restart").addEventListener("click", () => {
        stopQuizTimer();
        qState.timerRunning = false;
        qState.timerSec = 1200;
        qState.submitted = false;
        qState.answers = {};
        saveState();
        renderQuiz(container, ctx);
      });

      container.querySelector("#q-toggle-timer").addEventListener("click", () => {
        if (qState.timerRunning) {
          stopQuizTimer();
          qState.timerRunning = false;
          saveState();
          renderQuiz(container, ctx);
        } else {
          qState.timerRunning = true;
          saveState();
          quizTimer = setInterval(() => {
            if (state.activeView !== "quiz" || qState.tab !== "objective") {
              stopQuizTimer();
              qState.timerRunning = false;
              return;
            }
            if (qState.timerSec > 0) {
              qState.timerSec -= 1;
              const el = document.getElementById("quiz-clock");
              if (el) el.textContent = "⏱️ " + formatSeconds(qState.timerSec);
            } else {
              stopQuizTimer();
              qState.timerRunning = false;
              showToast("20 分钟倒计时结束！请点击提交试卷查看成绩。");
              renderQuiz(container, ctx);
            }
          }, 1000);
          renderQuiz(container, ctx);
        }
      });

      container.querySelectorAll("[data-qid]").forEach(btn => {
        btn.addEventListener("click", () => {
          qState.answers[btn.dataset.qid] = Number(btn.dataset.oi);
          saveState();
          renderQuiz(container, ctx);
        });
      });

      container.querySelectorAll("[data-remove-wrong]").forEach(btn => {
        btn.addEventListener("click", () => {
          qState.wrongIds = (qState.wrongIds || []).filter(id => id !== btn.dataset.removeWrong);
          saveState();
          updateBadges();
          showToast("已将该题移出错题本");
          renderQuiz(container, ctx);
        });
      });

      const submitBtn = container.querySelector("#q-submit");
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          stopQuizTimer();
          qState.timerRunning = false;
          qState.submitted = true;
          const nextWrong = new Set(qState.wrongIds || []);
          questions.forEach(q => {
            if (qState.answers[q.id] !== q.answer) {
              nextWrong.add(q.id);
            }
          });
          qState.wrongIds = Array.from(nextWrong);
          saveState();
          updateBadges();
          renderQuiz(container, ctx);
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    } else {
      container.querySelectorAll("[data-big-draft]").forEach(ta => {
        ta.addEventListener("input", () => {
          qState.bigDrafts[ta.dataset.bigDraft] = ta.value;
          saveState();
        });
      });
      container.querySelectorAll("[data-toggle-big]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.toggleBig;
          qState.bigOpen[id] = !qState.bigOpen[id];
          saveState();
          renderQuiz(container, ctx);
        });
      });
      container.querySelectorAll("[data-done-big]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.doneBig;
          qState.bigDone[id] = !qState.bigDone[id];
          saveState();
          renderQuiz(container, ctx);
        });
      });
    }
  }

  window.DBReview.FlashcardsAndQuiz = { renderFlashcards, renderQuiz, stopQuizTimer };
})();
