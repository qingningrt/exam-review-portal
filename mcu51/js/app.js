(function () {
  const STORAGE_KEY = "mcu51_review_state_v1";

  function defaultState() {
    return {
      theme: "light",
      activeView: "dashboard",
      topicStatus: {},
      topicNotes: {},
      topicFilter: { priority: "ALL", chapter: "ALL", status: "ALL", search: "" },
      expandedTopics: { "t-p82": true, "t-p175": true, "t-p185": true },
      checklist: {},
      calc: {
        tab: "enc",
        enc: { val: "-5", hexA: "70", hexB: "39", useAddc: false, cyIn: 0 },
        timer: { which: "T0", fosc: 12, gate: 0, ct: 0, mode: 1, target: 50, unit: "ms" },
        uart: { dir: "baud2th", fosc: 11.0592, mode: 1, smod: 0, baud: 9600, th1: "FD" },
        mem: { start: "8000", kb: 2 },
        seg: { mask: 0x06, type: "cc" }
      },
      codeLab: { tab: "c51", cloze: false, drafts: {}, asmInputs: {}, asmChecked: {} },
      hw: { source: "ALL", type: "ALL", status: "ALL", search: "", choices: {}, revealed: {}, mastered: {}, drafts: {} },
      flashcards: { cat: "ALL", onlyUnmastered: false, index: 0, flipped: false, knownIds: [], order: [] },
      quiz: {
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
      }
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
  const DATA = window.MCU51Review.DATA;
  const HOMEWORK_DATA = window.MCU51Review.HOMEWORK_DATA;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // 忽略无痕模式配额异常
    }
  }

  function showToast(msg) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2500);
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

  function openLightbox(src, caption) {
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (!modal || !img) return;
    img.src = src;
    if (cap) cap.textContent = caption || "题目原图";
    modal.classList.add("open");
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    if (modal) modal.classList.remove("open");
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
    if (cntEl) cntEl.textContent = `已掌握 ${prog.mastered} / ${prog.total} 个页码考点`;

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
    if (window.MCU51Review.FlashcardsAndQuiz && window.MCU51Review.FlashcardsAndQuiz.stopQuizTimer) {
      window.MCU51Review.FlashcardsAndQuiz.stopQuizTimer();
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

    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    if (sidebar) sidebar.classList.remove("open");
    if (backdrop) backdrop.classList.remove("show");

    renderActiveView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const ctx = { DATA, HOMEWORK_DATA, state, saveState, showToast, updateBadges, switchView, openLightbox };

  function renderDashboard(container) {
    const prog = calcProgress();
    const hwTotal = HOMEWORK_DATA.questions.length;
    const hwDone = HOMEWORK_DATA.questions.filter(q => !!(state.hw && state.hw.mastered && state.hw.mastered[q.id])).length;
    const checkTotal = DATA.checklist.length;
    const checkDone = DATA.checklist.filter((_, idx) => !!state.checklist[idx]).length;
    const fcKnown = (state.flashcards && state.flashcards.knownIds ? state.flashcards.knownIds.length : 0);

    const pPct = key => {
      const item = prog.byP[key];
      return item && item.total ? Math.round((item.done / item.total) * 100) : 0;
    };

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2>📊 51 单片机期末复习总览</h2>
          <p>整合 34 分钟考前录音 + 两册 PDF 划重点 + 62 道去重验算真题 · 经典 8051 架构</p>
        </div>
        <span class="tag tag-p3">🎯 ${escapeHtml(DATA.meta.examScope)}</span>
      </div>

      <div class="banner banner-danger">
        <div>
          <strong>🚨 考前第一条铁律（录音 10:12 起）：</strong>
          题目要求用 <strong>C 语言编程</strong>，就必须写 <strong>C51</strong>！<strong>交汇编程序不符合要求，不给分！</strong>
          汇编仍要看，但练的是<strong>辨认 6 种寻址、读两条指令、算出 A 和标志位</strong>。<br>
          <span style="font-size:12.5px; color:var(--text-muted);">${escapeHtml(DATA.meta.notice)}</span>
        </div>
        <button class="btn btn-primary btn-sm" data-goto="codeLab">🚀 先攻 C51 大题</button>
      </div>

      <div class="grid-4" style="margin-bottom:16px;">
        <div class="card stat-card">
          <span class="stat-label">页码考点掌握度</span>
          <span class="stat-value" style="color:var(--primary);">${prog.pct}%</span>
          <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
          <span class="stat-label">${prog.mastered} / ${prog.total} 个页码考点已掌握</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">P1 大题核心（第 5–8 章）</span>
          <span class="stat-value" style="color:var(--danger);">${pPct("P1")}%</span>
          <div class="progress-track"><div class="progress-fill" style="width:${pPct("P1")}%"></div></div>
          <span class="stat-label">${prog.byP.P1.done} / ${prog.byP.P1.total} 项已完成</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">课程真题刷题进度</span>
          <span class="stat-value" style="color:var(--accent-blue);">${hwDone}/${hwTotal}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((hwDone / hwTotal) * 100)}%"></div></div>
          <span class="stat-label">含 4 道历史错题待定向清零</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">闪卡熟记 / 考前核对</span>
          <span class="stat-value" style="color:var(--success);">${fcKnown}/${DATA.flashcards.length}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((checkDone / checkTotal) * 100)}%"></div></div>
          <span class="stat-label">核对清单已勾 ${checkDone} / ${checkTotal} 项</span>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">🎯 核心章节与复习模块导览</h3>
        <div class="grid-3">
          ${DATA.examModules.map(item => `
            <div style="border:1px solid var(--border); border-radius:10px; padding:13px 15px; background:var(--bg-surface-alt); display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                  <span class="tag ${item.priority === "P1" ? "tag-p1" : "tag-p2"}">${escapeHtml(item.tagText)}</span>
                  <span style="font-size:12px; color:var(--text-muted);">${escapeHtml(item.chapter)}</span>
                </div>
                <div style="font-weight:700; font-size:15px; margin-bottom:4px;">${escapeHtml(item.title)}</div>
                <div style="font-size:12.5px; color:var(--text-muted);">${escapeHtml(item.detail)}</div>
              </div>
              <button class="btn btn-outline btn-sm" data-goto="${item.targetView}">${escapeHtml(item.btnText)}</button>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">🗺️ 60 分钟四轮极速冲刺路线图</h3>
        <div class="roadmap-grid">
          ${DATA.roadmap.map(step => `
            <div class="roadmap-step">
              <div>
                <div style="font-weight:700; color:var(--primary); margin-bottom:4px;">${escapeHtml(step.round)}</div>
                <div style="font-size:12px; font-family:monospace; color:var(--text-muted); margin-bottom:6px;">${escapeHtml(step.range)}</div>
                <div style="font-size:13px;">${escapeHtml(step.goal)}</div>
              </div>
              <button class="btn btn-primary btn-sm" data-goto="${step.targetView}">${escapeHtml(step.btnText)}</button>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">🎧 录音转写 & 原题库资料勘误（8 大高频避坑）</h3>
        <div class="grid-2">
          ${DATA.audioCorrections.map(c => `
            <div class="correction-item">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px;">
                <strong>${escapeHtml(c.tag)}</strong>
                <span class="tag tag-page">${escapeHtml(c.time)}</span>
              </div>
              <div style="font-size:12.5px; color:var(--text-muted);">原误识/误标：${escapeHtml(c.wrongText)}</div>
              <div style="font-weight:700; margin:2px 0;">✅ ${escapeHtml(c.correctText)}</div>
              <div style="font-size:12.5px;">${escapeHtml(c.note)}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">
          <span>✅ 考前 15 项开卷自检清单</span>
          <span class="tag tag-success">${checkDone} / ${checkTotal}</span>
        </h3>
        <div class="checklist-grid">
          ${DATA.checklist.map((text, idx) => {
            const checked = !!state.checklist[idx];
            return `
              <label class="check-row ${checked ? "checked" : ""}">
                <input type="checkbox" data-check-idx="${idx}" ${checked ? "checked" : ""}>
                <span>${idx + 1}. ${escapeHtml(text)}</span>
              </label>`;
          }).join("")}
        </div>
      </div>`;

    container.querySelectorAll("[data-goto]").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.goto));
    });
    container.querySelectorAll("[data-check-idx]").forEach(cb => {
      cb.addEventListener("change", () => {
        state.checklist[cb.dataset.checkIdx] = cb.checked;
        saveState();
        renderDashboard(container);
      });
    });
  }

  function renderTopics(container) {
    const tf = state.topicFilter;
    const kw = (tf.search || "").trim().toLowerCase();
    const chapters = ["ALL", "第 1 章", "第 3 章", "第 4 章", "第 5 章", "第 6 章", "第 7 章", "第 8 章", "第 9–10 章"];

    const filtered = DATA.topics.filter(t => {
      if (tf.priority !== "ALL" && t.priority !== tf.priority) return false;
      if (tf.chapter !== "ALL" && t.chapter !== tf.chapter) return false;
      const st = state.topicStatus[t.id] || "todo";
      if (tf.status !== "ALL" && st !== tf.status) return false;
      if (kw) {
        const note = state.topicNotes[t.id] || "";
        const hay = `${t.page} ${t.chapter} ${t.title} ${t.type} ${t.teacherNote} ${t.analysis} ${t.homeworkRef} ${note}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    let html = `
      <div class="page-header">
        <div>
          <h2>📖 开卷翻书与教材页码全索引（共 ${DATA.topics.length} 项）</h2>
          <p>覆盖录音与两册 PDF 全部精准页码（第 2 章跳过）；支持记录个人教材页码批注</p>
        </div>
        <span class="tag tag-page">当前显示 ${filtered.length} / ${DATA.topics.length}</span>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="filter-bar" style="margin-bottom:10px;">
          <span style="font-size:12.5px; font-weight:700;">章节：</span>
          <div class="filter-group">
            ${chapters.map(c => `<button class="chip ${tf.chapter === c ? "active" : ""}" data-f-ch="${escapeHtml(c)}">${c === "ALL" ? "全部" : c}</button>`).join("")}
          </div>
        </div>
        <div class="filter-bar">
          <div class="filter-group">
            <span style="font-size:12.5px; font-weight:700;">优先级：</span>
            ${[["ALL", "全部"], ["P1", "P1 核心必会"], ["P2", "P2 高频重点"], ["P3", "P3 基础小题"]].map(([p, lbl]) => `
              <button class="chip ${tf.priority === p ? "active" : ""}" data-f-priority="${p}">${lbl}</button>
            `).join("")}
          </div>
          <div class="filter-group">
            <span style="font-size:12.5px; font-weight:700;">掌握度：</span>
            ${[["ALL", "全部"], ["todo", "未复习"], ["review", "需巩固"], ["mastered", "已掌握"]].map(([val, lbl]) => `
              <button class="chip ${tf.status === val ? "active" : ""}" data-f-status="${val}">${lbl}</button>
            `).join("")}
          </div>
          <button class="btn btn-outline btn-sm" id="topics-expand-all" style="margin-left:auto;">展开/收起全部</button>
        </div>
      </div>`;

    if (filtered.length === 0) {
      html += `
        <div class="card" style="text-align:center; padding:42px 20px;">
          <h3>没有找到匹配的页码考点</h3>
          <button class="btn btn-primary" id="topics-reset-filters">重置全部筛选</button>
        </div>`;
    } else {
      filtered.forEach(t => {
        const st = state.topicStatus[t.id] || "todo";
        const isExpanded = !!state.expandedTopics[t.id];
        const note = state.topicNotes[t.id] || "";
        const pCls = t.priority === "P1" ? "tag-p1" : t.priority === "P2" ? "tag-p2" : "tag-p3";
        html += `
          <div class="card topic-card ${isExpanded ? "expanded" : ""}" data-status="${st}">
            <div class="topic-card-header" data-toggle-topic="${t.id}">
              <div style="flex:1; min-width:240px;">
                <div class="topic-title-row">
                  <span class="tag tag-page">${escapeHtml(t.page)}</span>
                  <span class="tag ${pCls}">${t.priority}</span>
                  <span class="tag tag-muted">${escapeHtml(t.type)}</span>
                  <span class="tag tag-blue">🎙️ ${escapeHtml(t.timeRef)}</span>
                  ${t.needsBookVerify ? `<span class="tag tag-p2">📌 需对照教材核对原题/笔记</span>` : ""}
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
                <h4>📚 考点精讲与公式速记</h4>
                <div style="white-space:pre-line; line-height:1.75;">${escapeHtml(t.analysis)}</div>
              </div>
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; font-size:13px;">
                <span>🔗 <strong>关联作业/真题：</strong>${escapeHtml(t.homeworkRef)}</span>
                ${t.gotoView ? `<button class="btn btn-outline btn-sm" data-goto="${t.gotoView}">前往对应互动练习 →</button>` : ""}
              </div>
              <div style="font-size:13px; font-weight:700; margin-bottom:5px;">📝 我的开卷翻书批注 / 教材笔记（自动保存）</div>
              <textarea class="note-textarea" data-note-id="${t.id}" placeholder="可将教材对应页码的补充例题、自己画的图位置记在这里...">${escapeHtml(note)}</textarea>
            </div>
          </div>`;
      });
    }

    container.innerHTML = html;

    container.querySelectorAll("[data-f-ch]").forEach(b => b.addEventListener("click", () => { tf.chapter = b.dataset.fCh; saveState(); renderTopics(container); }));
    container.querySelectorAll("[data-f-priority]").forEach(b => b.addEventListener("click", () => { tf.priority = b.dataset.fPriority; saveState(); renderTopics(container); }));
    container.querySelectorAll("[data-f-status]").forEach(b => b.addEventListener("click", () => { tf.status = b.dataset.fStatus; saveState(); renderTopics(container); }));
    container.querySelectorAll("[data-goto]").forEach(b => b.addEventListener("click", () => switchView(b.dataset.goto)));

    const expBtn = container.querySelector("#topics-expand-all");
    if (expBtn) expBtn.addEventListener("click", () => {
      const anyClosed = filtered.some(t => !state.expandedTopics[t.id]);
      filtered.forEach(t => { state.expandedTopics[t.id] = anyClosed; });
      saveState(); renderTopics(container);
    });
    const rstBtn = container.querySelector("#topics-reset-filters");
    if (rstBtn) rstBtn.addEventListener("click", () => {
      state.topicFilter = { priority: "ALL", chapter: "ALL", status: "ALL", search: "" };
      const gs = document.getElementById("global-search-input");
      if (gs) gs.value = "";
      const clr = document.getElementById("global-search-clear");
      if (clr) clr.style.display = "none";
      saveState(); renderTopics(container);
    });

    container.querySelectorAll("[data-toggle-topic]").forEach(hdr => hdr.addEventListener("click", () => {
      const id = hdr.dataset.toggleTopic;
      state.expandedTopics[id] = !state.expandedTopics[id];
      saveState(); renderTopics(container);
    }));
    container.querySelectorAll("[data-set-st]").forEach(btn => btn.addEventListener("click", () => {
      state.topicStatus[btn.dataset.setSt] = btn.dataset.val;
      saveState(); updateBadges(); renderTopics(container);
    }));
    container.querySelectorAll("[data-note-id]").forEach(ta => ta.addEventListener("input", () => {
      state.topicNotes[ta.dataset.noteId] = ta.value; saveState();
    }));
  }

  function renderActiveView() {
    const view = state.activeView || "dashboard";
    const container = document.getElementById("view-" + view);
    if (!container) return;

    if (view === "dashboard") renderDashboard(container);
    else if (view === "topics") renderTopics(container);
    else if (view === "calcLab") window.MCU51Review.CalcLab.render(container, ctx);
    else if (view === "codeLab") window.MCU51Review.CodeLab.render(container, ctx);
    else if (view === "homeworkBank") window.MCU51Review.HomeworkBank.render(container, ctx);
    else if (view === "flashcards") window.MCU51Review.FlashcardsAndQuiz.renderFlashcards(container, ctx);
    else if (view === "quiz") window.MCU51Review.FlashcardsAndQuiz.renderQuiz(container, ctx);
  }

  function init() {
    applyTheme(state.theme || "light");
    updateBadges();

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // 移动端抽屉
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    document.getElementById("open-sidebar-btn").addEventListener("click", () => {
      sidebar.classList.add("open"); backdrop.classList.add("show");
    });
    const closeDrawer = () => { sidebar.classList.remove("open"); backdrop.classList.remove("show"); };
    document.getElementById("close-sidebar-btn").addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    // 灯箱关闭
    const lbModal = document.getElementById("lightbox-modal");
    document.getElementById("lightbox-close-btn").addEventListener("click", closeLightbox);
    lbModal.addEventListener("click", e => { if (e.target === lbModal) closeLightbox(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

    // 主题切换
    document.getElementById("theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme(state.theme);
      saveState();
    });

    // 打印
    document.getElementById("print-checklist-btn").addEventListener("click", () => window.print());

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
      if (state.activeView !== "topics" && searchInput.value.trim()) switchView("topics");
      else if (state.activeView === "topics") renderTopics(document.getElementById("view-topics"));
    });
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      searchClear.style.display = "none";
      state.topicFilter.search = "";
      saveState();
      if (state.activeView === "topics") renderTopics(document.getElementById("view-topics"));
    });

    // 导出备份
    document.getElementById("export-data-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `51单片机期末复习备份_${new Date().toISOString().slice(0, 10)}.json`;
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

    switchView(state.activeView || "dashboard");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
