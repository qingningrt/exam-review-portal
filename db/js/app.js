(function () {
  const STORAGE_KEY = "db_review_state_v1";

  function defaultState() {
    return {
      theme: "light",
      activeView: "dashboard",
      topicStatus: {},   // id -> 'todo' | 'review' | 'mastered'
      topicNotes: {},    // id -> string
      topicFilter: { priority: "ALL", source: "ALL", status: "ALL", search: "" },
      expandedTopics: { "t-p87": true, "t-p165": true },
      checklist: {},     // index -> boolean
      sql: { scenario: "employee", cloze: false, drafts: {}, openAnswers: { "sql-5": true, "sql-6": true } },
      er: { tab: "er", erAnswers: {}, normAnswers: {} },
      concurrency: { scenarioId: "lost_update", stepIndex: 0 },
      flashcards: { cat: "ALL", onlyUnmastered: false, index: 0, flipped: false, knownIds: [], order: [] },
      quiz: { tab: "objective", onlyWrong: false, submitted: false, answers: {}, wrongIds: [], bigDrafts: {}, bigOpen: {}, bigDone: {}, timerSec: 1200, timerRunning: false }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      return defaultState();
    }
  }

  const state = loadState();
  const DATA = window.DBReview.DATA;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // 忽略隐私模式配额错误
    }
  }

  function showToast(msg) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function calcProgress() {
    const total = DATA.topics.length;
    let mastered = 0;
    const byP = { P1: { total: 0, done: 0 }, P2: { total: 0, done: 0 }, P3: { total: 0, done: 0 } };
    DATA.topics.forEach(t => {
      const st = state.topicStatus[t.id] || "todo";
      if (byP[t.priority]) byP[t.priority].total += 1;
      if (st === "mastered") {
        mastered += 1;
        if (byP[t.priority]) byP[t.priority].done += 1;
      }
    });
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    return { total, mastered, pct, byP };
  }

  function updateBadges() {
    const prog = calcProgress();
    const pctEl = document.getElementById("sidebar-overall-pct");
    const barEl = document.getElementById("sidebar-overall-bar");
    const cntEl = document.getElementById("sidebar-mastered-count");
    if (pctEl) pctEl.textContent = prog.pct + "%";
    if (barEl) barEl.style.width = prog.pct + "%";
    if (cntEl) cntEl.textContent = `已掌握 ${prog.mastered} / ${prog.total} 个核心考点`;

    const wrongBadge = document.getElementById("nav-wrong-badge");
    const wrongCount = (state.quiz && state.quiz.wrongIds ? state.quiz.wrongIds.length : 0);
    if (wrongBadge) {
      if (wrongCount > 0) {
        wrongBadge.style.display = "inline-block";
        wrongBadge.textContent = wrongCount + " 错";
      } else {
        wrongBadge.style.display = "none";
      }
    }
  }

  function switchView(viewName) {
    if (window.DBReview.Concurrency && window.DBReview.Concurrency.stopAutoPlay) {
      window.DBReview.Concurrency.stopAutoPlay();
    }
    if (window.DBReview.FlashcardsAndQuiz && window.DBReview.FlashcardsAndQuiz.stopQuizTimer) {
      window.DBReview.FlashcardsAndQuiz.stopQuizTimer();
      if (state.quiz) state.quiz.timerRunning = false;
    }

    state.activeView = viewName;
    saveState();

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-section").forEach(sec => {
      sec.classList.toggle("active", sec.id === "view-" + viewName);
    });

    // 关闭移动端侧边栏
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    if (sidebar) sidebar.classList.remove("open");
    if (backdrop) backdrop.classList.remove("show");

    renderActiveView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const ctx = { DATA, state, saveState, showToast, updateBadges, switchView };

  function renderDashboard(container) {
    const prog = calcProgress();
    const checkTotal = DATA.checklist.length;
    const checkDone = DATA.checklist.filter((_, idx) => !!state.checklist[idx]).length;
    const fcKnown = (state.flashcards && state.flashcards.knownIds ? state.flashcards.knownIds.length : 0);

    const pPct = key => {
      const item = prog.byP[key];
      return item && item.total ? Math.round((item.done / item.total) * 100) : 0;
    };

    let html = `
      <div class="page-header">
        <div>
          <h2>📊 数据库期末复习总览</h2>
          <p>依据课堂双录音转写 + 12:49 原声听辨核对整理 · 高效冲刺第 1–8 章</p>
        </div>
        <span class="tag tag-p1">🎯 ${DATA.meta.examScope}</span>
      </div>

      <div class="banner banner-info">
        <div>
          <strong>📌 考前定心丸：</strong>
          老师明确表示<strong>“第九章不考，只考第 1 到 8 章”</strong>！其中<strong>第 3 章 SQL 编程题占整整 30 分</strong>，<strong>第 5 章 E-R 图+关系模型占 5 分</strong>（只画图仅得 1 分）。
        </div>
        <button class="btn btn-primary btn-sm" data-goto="sql">🚀 先攻 30 分 SQL</button>
      </div>

      <div class="grid-4" style="margin-bottom:16px;">
        <div class="card stat-card">
          <span class="stat-label">考点总掌握度</span>
          <span class="stat-value" style="color:var(--primary);">${prog.pct}%</span>
          <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
          <span class="stat-label">${prog.mastered} / ${prog.total} 个考点已掌握</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">第一优先（SQL + E-R 35分）</span>
          <span class="stat-value" style="color:var(--danger);">${pPct("P1")}%</span>
          <div class="progress-track"><div class="progress-fill" style="width:${pPct("P1")}%"></div></div>
          <span class="stat-label">${prog.byP.P1.done} / ${prog.byP.P1.total} 项已完成</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">第二优先（理论大题）</span>
          <span class="stat-value" style="color:var(--warning);">${pPct("P2")}%</span>
          <div class="progress-track"><div class="progress-fill" style="width:${pPct("P2")}%"></div></div>
          <span class="stat-label">${prog.byP.P2.done} / ${prog.byP.P2.total} 项已完成</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">闪卡记忆 / 考前核对</span>
          <span class="stat-value" style="color:var(--success);">${fcKnown}/${DATA.flashcards.length}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((checkDone / checkTotal) * 100)}%"></div></div>
          <span class="stat-label">核对清单已勾 ${checkDone} / ${checkTotal} 项</span>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">🎯 考试题型与分值结构一览</h3>
        <div class="grid-3">
          ${DATA.examStructure.map(item => `
            <div style="border:1px solid var(--border); border-radius:10px; padding:12px 14px; background:var(--bg-surface-alt); display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                  <span class="tag ${item.priority === "P1" ? "tag-p1" : item.priority === "P2" ? "tag-p2" : "tag-p3"}">${item.score}</span>
                  <span style="font-size:12px; color:var(--text-muted);">${item.chapter}</span>
                </div>
                <div style="font-weight:700; font-size:14.5px; margin-bottom:4px;">${item.title}</div>
                <div style="font-size:12.5px; color:var(--text-muted);">${item.detail}</div>
              </div>
              <button class="btn btn-outline btn-sm" data-goto="${item.targetView}">进入专项练习 →</button>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">🗺️ 推荐四轮复习路线图</h3>
        <div class="roadmap-grid">
          ${DATA.roadmap.map(step => `
            <div class="roadmap-step">
              <div>
                <div style="font-weight:700; color:var(--primary); margin-bottom:4px;">${step.round}</div>
                <div style="font-size:12px; font-family:monospace; color:var(--text-muted); margin-bottom:6px;">${step.range}</div>
                <div style="font-size:13px;">${step.goal}</div>
              </div>
              <button class="btn btn-primary btn-sm" data-goto="${step.targetView}">${step.btnText}</button>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">🎧 12:49 原声录音听辨勘误（避坑必看）</h3>
        <div class="grid-2">
          ${DATA.audioCorrections.map(c => `
            <div class="correction-item">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <strong>${c.page}</strong>
                <span class="tag tag-page">${c.time}</span>
              </div>
              <div style="font-size:12.5px; color:var(--text-muted);">原转写误识：${c.wrongText}</div>
              <div style="font-weight:700; margin:2px 0;">✅ ${c.correctText}</div>
              <div style="font-size:12.5px;">${c.note}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">
          <span>✅ 考前 15 项最终核对清单</span>
          <span class="tag tag-success">${checkDone} / ${checkTotal}</span>
        </h3>
        <div class="checklist-grid">
          ${DATA.checklist.map((text, idx) => {
            const checked = !!state.checklist[idx];
            return `
              <label class="check-row ${checked ? "checked" : ""}">
                <input type="checkbox" data-check-idx="${idx}" ${checked ? "checked" : ""}>
                <span>${idx + 1}. ${text}</span>
              </label>
            `;
          }).join("")}
        </div>
      </div>
    `;

    container.innerHTML = html;

    container.querySelectorAll("[data-goto]").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.goto));
    });

    container.querySelectorAll("[data-check-idx]").forEach(cb => {
      cb.addEventListener("change", () => {
        state.checklist[cb.dataset.checkIdx] = cb.checked;
        saveState();
        updateBadges();
        renderDashboard(container);
      });
    });
  }

  function renderTopics(container) {
    const tf = state.topicFilter;
    const kw = (tf.search || "").trim().toLowerCase();

    const filtered = DATA.topics.filter(t => {
      if (tf.priority !== "ALL" && t.priority !== tf.priority) return false;
      if (tf.source !== "ALL" && t.source !== tf.source) return false;
      const st = state.topicStatus[t.id] || "todo";
      if (tf.status !== "ALL" && st !== tf.status) return false;
      if (kw) {
        const note = state.topicNotes[t.id] || "";
        const hay = `${t.page} ${t.chapter} ${t.title} ${t.type} ${t.teacherNote} ${t.analysis} ${note}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    let html = `
      <div class="page-header">
        <div>
          <h2>📖 考点与教材页码全索引（共 ${DATA.topics.length} 项）</h2>
          <p>收录 16 个教材精确页码 + 7 个零散小题考点；支持记录个人教材原文摘录并实时保存</p>
        </div>
        <span class="tag tag-page">当前显示 ${filtered.length} / ${DATA.topics.length}</span>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="filter-bar">
          <div class="filter-group">
            <span style="font-size:12.5px; font-weight:700;">优先级：</span>
            ${["ALL", "P1", "P2", "P3"].map(p => `
              <button class="chip ${tf.priority === p ? "active" : ""}" data-f-priority="${p}">
                ${p === "ALL" ? "全部" : p === "P1" ? "P1 核心操作(35分)" : p === "P2" ? "P2 理论大题" : "P3 基础小题"}
              </button>
            `).join("")}
          </div>
          <div class="filter-group">
            <span style="font-size:12.5px; font-weight:700;">来源：</span>
            ${[
              ["ALL", "全部"],
              ["both", "双录音共同提及"],
              ["src1", "仅录音1"],
              ["src2", "仅录音2"]
            ].map(([val, label]) => `
              <button class="chip ${tf.source === val ? "active" : ""}" data-f-source="${val}">${label}</button>
            `).join("")}
          </div>
          <div class="filter-group">
            <span style="font-size:12.5px; font-weight:700;">掌握度：</span>
            ${[
              ["ALL", "全部"],
              ["todo", "未复习"],
              ["review", "需巩固"],
              ["mastered", "已掌握"]
            ].map(([val, label]) => `
              <button class="chip ${tf.status === val ? "active" : ""}" data-f-status="${val}">${label}</button>
            `).join("")}
          </div>
          <div class="filter-group" style="margin-left:auto;">
            <button class="btn btn-outline btn-sm" id="topics-expand-all">展开/收起全部</button>
          </div>
        </div>
      </div>
    `;

    if (filtered.length === 0) {
      html += `
        <div class="card" style="text-align:center; padding:42px 20px;">
          <h3>没有找到匹配的考点</h3>
          <p style="color:var(--text-muted);">尝试清空搜索关键词或重置筛选条件。</p>
          <button class="btn btn-primary" id="topics-reset-filters">重置全部筛选</button>
        </div>
      `;
    } else {
      filtered.forEach(t => {
        const st = state.topicStatus[t.id] || "todo";
        const isExpanded = !!state.expandedTopics[t.id];
        const note = state.topicNotes[t.id] || "";
        const pCls = t.priority === "P1" ? "tag-p1" : t.priority === "P2" ? "tag-p2" : "tag-p3";
        const sCls = t.source === "both" ? "tag-both" : "tag-src1";

        html += `
          <div class="card topic-card ${isExpanded ? "expanded" : ""}" data-topic-id="${t.id}" data-status="${st}">
            <div class="topic-card-header" data-toggle-topic="${t.id}">
              <div style="flex:1; min-width:240px;">
                <div class="topic-title-row">
                  <span class="tag tag-page">${escapeHtml(t.page)}</span>
                  <span class="tag ${pCls}">${t.priority}</span>
                  <span class="tag ${sCls}">${escapeHtml(t.sourceLabel)}</span>
                  <span class="tag tag-src2">${escapeHtml(t.type)}</span>
                  ${t.needsBookVerify ? `<span class="tag tag-p2">📌 需核对教材原文</span>` : ""}
                </div>
                <h3 class="topic-title">${isExpanded ? "▾" : "▸"} ${escapeHtml(t.chapter)} · ${escapeHtml(t.title)}</h3>
                <p class="topic-summary">${escapeHtml(t.teacherNote)}</p>
              </div>
              <div class="topic-status-btns" onclick="event.stopPropagation()">
                <button class="status-btn ${st === "todo" ? "active-todo" : ""}" data-set-st="${t.id}" data-val="todo">未复习</button>
                <button class="status-btn ${st === "review" ? "active-review" : ""}" data-set-st="${t.id}" data-val="review">需巩固</button>
                <button class="status-btn ${st === "mastered" ? "active-mastered" : ""}" data-set-st="${t.id}" data-val="mastered">已掌握</button>
              </div>
            </div>

            <div class="topic-body">
              <div class="detail-block">
                <h4>📚 考点精讲与答题指南</h4>
                <div style="white-space:pre-line; line-height:1.7;">${escapeHtml(t.analysis)}</div>
              </div>
              <div>
                <div style="font-size:13px; font-weight:700; margin-bottom:6px;">
                  📝 我的教材原文摘录 / 个人笔记（自动保存）
                </div>
                <textarea class="note-textarea" data-note-id="${t.id}" placeholder="可将教材对应页码（如 P2、P5、P9、P22、P129）的原文或例题答案摘录于此...">${escapeHtml(note)}</textarea>
              </div>
            </div>
          </div>
        `;
      });
    }

    container.innerHTML = html;

    // 筛选事件
    container.querySelectorAll("[data-f-priority]").forEach(b => {
      b.addEventListener("click", () => {
        state.topicFilter.priority = b.dataset.fPriority;
        saveState();
        renderTopics(container);
      });
    });
    container.querySelectorAll("[data-f-source]").forEach(b => {
      b.addEventListener("click", () => {
        state.topicFilter.source = b.dataset.fSource;
        saveState();
        renderTopics(container);
      });
    });
    container.querySelectorAll("[data-f-status]").forEach(b => {
      b.addEventListener("click", () => {
        state.topicFilter.status = b.dataset.fStatus;
        saveState();
        renderTopics(container);
      });
    });

    const expandAllBtn = container.querySelector("#topics-expand-all");
    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => {
        const anyClosed = filtered.some(t => !state.expandedTopics[t.id]);
        filtered.forEach(t => { state.expandedTopics[t.id] = anyClosed; });
        saveState();
        renderTopics(container);
      });
    }

    const resetBtn = container.querySelector("#topics-reset-filters");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.topicFilter = { priority: "ALL", source: "ALL", status: "ALL", search: "" };
        const gs = document.getElementById("global-search-input");
        if (gs) gs.value = "";
        const clr = document.getElementById("global-search-clear");
        if (clr) clr.style.display = "none";
        saveState();
        renderTopics(container);
      });
    }

    container.querySelectorAll("[data-toggle-topic]").forEach(hdr => {
      hdr.addEventListener("click", () => {
        const id = hdr.dataset.toggleTopic;
        state.expandedTopics[id] = !state.expandedTopics[id];
        saveState();
        renderTopics(container);
      });
    });

    container.querySelectorAll("[data-set-st]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.topicStatus[btn.dataset.setSt] = btn.dataset.val;
        saveState();
        updateBadges();
        renderTopics(container);
      });
    });

    container.querySelectorAll("[data-note-id]").forEach(ta => {
      ta.addEventListener("input", () => {
        state.topicNotes[ta.dataset.noteId] = ta.value;
        saveState();
      });
    });
  }

  function renderActiveView() {
    const view = state.activeView || "dashboard";
    const container = document.getElementById("view-" + view);
    if (!container) return;

    if (view === "dashboard") {
      renderDashboard(container);
    } else if (view === "topics") {
      renderTopics(container);
    } else if (view === "sql") {
      window.DBReview.SqlLab.render(container, ctx);
    } else if (view === "er") {
      window.DBReview.ErAndNorm.render(container, ctx);
    } else if (view === "concurrency") {
      window.DBReview.Concurrency.render(container, ctx);
    } else if (view === "flashcards") {
      window.DBReview.FlashcardsAndQuiz.renderFlashcards(container, ctx);
    } else if (view === "quiz") {
      window.DBReview.FlashcardsAndQuiz.renderQuiz(container, ctx);
    }
  }

  function init() {
    applyTheme(state.theme || "light");
    updateBadges();

    // 侧边栏导航
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // 移动端抽屉菜单
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    document.getElementById("open-sidebar-btn").addEventListener("click", () => {
      sidebar.classList.add("open");
      backdrop.classList.add("show");
    });
    const closeDrawer = () => {
      sidebar.classList.remove("open");
      backdrop.classList.remove("show");
    };
    document.getElementById("close-sidebar-btn").addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    // 主题切换
    document.getElementById("theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme(state.theme);
      saveState();
    });

    // 打印
    document.getElementById("print-checklist-btn").addEventListener("click", () => {
      window.print();
    });

    // 全局搜索
    const searchInput = document.getElementById("global-search-input");
    const searchClear = document.getElementById("global-search-clear");
    if (state.topicFilter && state.topicFilter.search) {
      searchInput.value = state.topicFilter.search;
      searchClear.style.display = "inline";
    }
    searchInput.addEventListener("input", () => {
      state.topicFilter.search = searchInput.value;
      searchClear.style.display = searchInput.value ? "inline" : "none";
      saveState();
      if (state.activeView !== "topics" && searchInput.value.trim()) {
        switchView("topics");
      } else if (state.activeView === "topics") {
        renderTopics(document.getElementById("view-topics"));
      }
    });
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      searchClear.style.display = "none";
      state.topicFilter.search = "";
      saveState();
      if (state.activeView === "topics") {
        renderTopics(document.getElementById("view-topics"));
      }
    });

    // 导出备份
    document.getElementById("export-data-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `数据库期末复习备份_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("复习进度与笔记已导出为 JSON");
    });

    // 恢复备份
    document.getElementById("import-data-input").addEventListener("change", e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const imported = JSON.parse(ev.target.result);
          Object.assign(state, defaultState(), imported);
          saveState();
          applyTheme(state.theme);
          updateBadges();
          switchView(state.activeView || "dashboard");
          showToast("备份恢复成功！");
        } catch (err) {
          showToast("导入失败：JSON 文件格式无效");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // 首次渲染
    switchView(state.activeView || "dashboard");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
