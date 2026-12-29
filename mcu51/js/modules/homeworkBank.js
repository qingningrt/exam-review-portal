(function () {
  window.MCU51Review = window.MCU51Review || {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function render(container, ctx) {
    const { HOMEWORK_DATA, state, saveState, updateBadges, openLightbox } = ctx;
    const hw = state.hw || {
      source: "ALL",
      type: "ALL",
      status: "ALL",
      search: "",
      choices: {},
      revealed: {},
      mastered: {},
      drafts: {}
    };
    state.hw = hw;

    const all = HOMEWORK_DATA.questions;
    const masteredCount = all.filter(q => !!hw.mastered[q.id]).length;
    const wrongCount = all.filter(q => q.wasWrong).length;
    const kw = (hw.search || "").trim().toLowerCase();

    const filtered = all.filter(q => {
      if (hw.source !== "ALL" && q.source !== hw.source) return false;
      if (hw.type !== "ALL" && q.type !== hw.type) return false;
      if (hw.status === "wrong" && !q.wasWrong) return false;
      if (hw.status === "mastered" && !hw.mastered[q.id]) return false;
      if (hw.status === "unmastered" && hw.mastered[q.id]) return false;
      if (kw) {
        const hay = `${q.source} ${q.stem} ${q.answer} ${q.analysis || ""}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    let html = `
      <div class="page-header">
        <div>
          <h2>📚 课程作业与测试真题库（去重 ${all.length} 题）</h2>
          <p>覆盖习题 1/5/6/7/8、期中考试与重点章节测试 · 含 5 张高清原电路图（点击可全屏放大）</p>
        </div>
        <span class="tag tag-success">已掌握 ${masteredCount} / ${all.length} 题</span>
      </div>

      <div class="banner banner-warning">
        <div>
          <strong>⚠️ 答案权威性声明：</strong>${escapeHtml(HOMEWORK_DATA.meta.note)}
          如看到 <span class="tag tag-p1">🔥 平时曾做错</span> 标签（共 ${wrongCount} 题），建议考前重点重做！
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="filter-bar" style="margin-bottom:10px;">
          <span style="font-size:12.5px; font-weight:700;">来源：</span>
          <div class="filter-group">
            ${HOMEWORK_DATA.meta.sources.map(s => `
              <button class="chip ${hw.source === s.id ? "active" : ""}" data-hw-src="${escapeHtml(s.id)}">${escapeHtml(s.label)}</button>
            `).join("")}
          </div>
        </div>
        <div class="filter-bar">
          <div class="filter-group">
            <span style="font-size:12.5px; font-weight:700;">题型：</span>
            ${[
              ["ALL", "全部题型"],
              ["single", "单选题 (20)"],
              ["fill", "填空题 (23)"],
              ["essay", "编程/计算/问答 (19)"]
            ].map(([val, lbl]) => `
              <button class="chip ${hw.type === val ? "active" : ""}" data-hw-type="${val}">${lbl}</button>
            `).join("")}
          </div>
          <div class="filter-group">
            <span style="font-size:12.5px; font-weight:700;">状态：</span>
            ${[
              ["ALL", "全部"],
              ["wrong", `🔥 历史曾错 (${wrongCount})`],
              ["unmastered", "未掌握"],
              ["mastered", "已掌握"]
            ].map(([val, lbl]) => `
              <button class="chip ${hw.status === val ? "active" : ""}" data-hw-status="${val}">${lbl}</button>
            `).join("")}
          </div>
          <input id="hw-local-search" class="field-input" style="margin-left:auto; min-width:200px; padding:6px 12px; font-size:13px;" type="search" placeholder="筛选真题关键词..." value="${escapeHtml(hw.search || "")}">
        </div>
      </div>

      <div style="font-size:13px; color:var(--text-muted); margin-bottom:10px;">
        当前筛选显示 <strong>${filtered.length}</strong> / ${all.length} 道题
        ${filtered.length > 0 ? `<button class="btn btn-ghost btn-sm" id="hw-expand-all-btn" style="margin-left:10px;">展开/收起当前页答案</button>` : ""}
      </div>
    `;

    if (filtered.length === 0) {
      html += `
        <div class="card" style="text-align:center; padding:42px 20px;">
          <h3>没有找到匹配的真题</h3>
          <button class="btn btn-primary" id="hw-reset-btn">重置筛选条件</button>
        </div>`;
    } else {
      filtered.forEach(q => {
        const isMastered = !!hw.mastered[q.id];
        const isRevealed = !!hw.revealed[q.id];
        const picked = hw.choices[q.id];
        const cardCls = `practice-item ${q.wasWrong ? "hw-wrong" : ""} ${isMastered ? "hw-mastered" : ""}`;

        let bodyHtml = "";
        if (q.type === "single") {
          bodyHtml = `
            <div class="option-list">
              ${q.options.map((opt, idx) => {
                let cls = "option-btn";
                if (picked !== undefined) {
                  if (idx === q.answerIndex) cls += " correct";
                  else if (idx === picked && picked !== q.answerIndex) cls += " wrong";
                }
                return `<button class="${cls}" data-hw-pick="${q.id}" data-opt-idx="${idx}">${escapeHtml(opt)}</button>`;
              }).join("")}
            </div>
            ${picked !== undefined || isRevealed ? `
              <div class="explanation-box">
                <strong>标准答案：${escapeHtml(q.answer)}</strong><br>
                <span style="white-space:pre-line;">${escapeHtml(q.analysis || "")}</span>
              </div>` : `<button class="btn btn-outline btn-sm" data-hw-toggle="${q.id}">查看答案与解析</button>`}`;
        } else {
          const isCode = q.answer.includes("#include");
          bodyHtml = `
            ${q.type === "essay" ? `
              <details style="margin:8px 0;">
                <summary style="cursor:pointer; font-size:13px; font-weight:600; color:var(--primary);">📝 展开草稿/思路练习区（自动保存）</summary>
                <textarea class="code-editor" style="margin-top:6px; min-height:90px;" data-hw-draft="${q.id}" placeholder="先自己写思路或关键 C51 代码，再核对标答...">${escapeHtml(hw.drafts[q.id] || "")}</textarea>
              </details>` : ""}
            <button class="btn ${isRevealed ? "btn-primary" : "btn-outline"} btn-sm" data-hw-toggle="${q.id}">
              ${isRevealed ? "🙈 隐藏标准答案" : "👁️ 核对验算标准答案与解析"}
            </button>
            ${isRevealed ? `
              ${isCode ? `<div class="code-block-dark"><pre>${escapeHtml(q.answer)}</pre></div>` : `
                <div class="explanation-box" style="border-left-color:var(--success); background:var(--success-soft);">
                  <strong>✅ 标准答案：</strong><div style="white-space:pre-line; font-weight:600; margin-top:3px;">${escapeHtml(q.answer)}</div>
                </div>`}
              ${q.analysis ? `<div class="explanation-box"><div style="white-space:pre-line;">${escapeHtml(q.analysis)}</div></div>` : ""}` : ""}`;
        }

        html += `
          <div class="${cardCls}">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
              <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                <span class="tag tag-page">${escapeHtml(q.source)} · Q${q.no}</span>
                <span class="tag tag-p3">${escapeHtml(q.typeLabel)}</span>
                <span class="tag tag-muted">${q.points} 分</span>
                ${q.wasWrong ? `<span class="tag tag-p1">🔥 平时曾做错</span>` : ""}
              </div>
              <button class="status-btn ${isMastered ? "active-mastered" : ""}" data-hw-master="${q.id}">
                ${isMastered ? "✅ 已掌握" : "标记已掌握"}
              </button>
            </div>
            <div style="white-space:pre-line; font-size:14.5px; font-weight:600; margin-bottom:8px;">${escapeHtml(q.stem)}</div>
            ${q.image ? `
              <div class="hw-img-wrap" data-zoom-img="${escapeHtml(q.image)}" data-zoom-cap="${escapeHtml(q.imageCaption || q.source + " Q" + q.no)}">
                <img src="${escapeHtml(q.image)}" alt="${escapeHtml(q.imageCaption || "题目电路图")}" loading="lazy">
                <div class="hw-img-hint">🔍 点击图片放大查看引脚细节 · ${escapeHtml(q.imageCaption || "")}</div>
              </div>` : ""}
            ${bodyHtml}
          </div>`;
      });
    }

    container.innerHTML = html;

    // 绑定筛选
    container.querySelectorAll("[data-hw-src]").forEach(b => {
      b.addEventListener("click", () => { hw.source = b.dataset.hwSrc; saveState(); render(container, ctx); });
    });
    container.querySelectorAll("[data-hw-type]").forEach(b => {
      b.addEventListener("click", () => { hw.type = b.dataset.hwType; saveState(); render(container, ctx); });
    });
    container.querySelectorAll("[data-hw-status]").forEach(b => {
      b.addEventListener("click", () => { hw.status = b.dataset.hwStatus; saveState(); render(container, ctx); });
    });
    const searchEl = container.querySelector("#hw-local-search");
    if (searchEl) {
      searchEl.addEventListener("input", () => {
        hw.search = searchEl.value;
        saveState();
        render(container, ctx);
        const refocus = container.querySelector("#hw-local-search");
        if (refocus) { refocus.focus(); refocus.setSelectionRange(refocus.value.length, refocus.value.length); }
      });
    }
    const resetBtn = container.querySelector("#hw-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        hw.source = "ALL"; hw.type = "ALL"; hw.status = "ALL"; hw.search = "";
        saveState(); render(container, ctx);
      });
    }
    const expAllBtn = container.querySelector("#hw-expand-all-btn");
    if (expAllBtn) {
      expAllBtn.addEventListener("click", () => {
        const anyHidden = filtered.some(q => !hw.revealed[q.id]);
        filtered.forEach(q => { hw.revealed[q.id] = anyHidden; });
        saveState(); render(container, ctx);
      });
    }

    // 单选即时判分
    container.querySelectorAll("[data-hw-pick]").forEach(btn => {
      btn.addEventListener("click", () => {
        hw.choices[btn.dataset.hwPick] = Number(btn.dataset.optIdx);
        saveState(); render(container, ctx);
      });
    });

    // 展开/隐藏标答
    container.querySelectorAll("[data-hw-toggle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.hwToggle;
        hw.revealed[id] = !hw.revealed[id];
        saveState(); render(container, ctx);
      });
    });

    // 掌握标记
    container.querySelectorAll("[data-hw-master]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.hwMaster;
        hw.mastered[id] = !hw.mastered[id];
        saveState(); updateBadges(); render(container, ctx);
      });
    });

    // 草稿箱
    container.querySelectorAll("[data-hw-draft]").forEach(ta => {
      ta.addEventListener("input", () => {
        hw.drafts[ta.dataset.hwDraft] = ta.value;
        saveState();
      });
    });

    // 原图灯箱
    container.querySelectorAll("[data-zoom-img]").forEach(wrap => {
      wrap.addEventListener("click", () => {
        if (openLightbox) openLightbox(wrap.dataset.zoomImg, wrap.dataset.zoomCap);
      });
    });
  }

  window.MCU51Review.HomeworkBank = { render };
})();
