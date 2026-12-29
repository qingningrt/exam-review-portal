(function () {
  window.DBReview = window.DBReview || {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function stripMarkers(tpl) {
    return tpl.replace(/\[\[(.*?)\]\]/g, "$1");
  }

  function renderCodeWithCloze(tpl, clozeMode) {
    const escaped = escapeHtml(tpl);
    if (!clozeMode) {
      return escaped.replace(/\[\[(.*?)\]\]/g, '<strong style="color:#93c5fd;">$1</strong>');
    }
    return escaped.replace(/\[\[(.*?)\]\]/g, function (_, kw) {
      return '<span class="cloze-blank" title="点击揭晓/隐藏关键字" onclick="this.classList.toggle(\'revealed\')">' + kw + '</span>';
    });
  }

  function render(container, ctx) {
    const { DATA, state, saveState, showToast } = ctx;
    const sqlState = state.sql || { scenario: "employee", cloze: false, drafts: {}, openAnswers: {} };
    state.sql = sqlState;

    const currentScenario = DATA.sqlLab.scenarios[sqlState.scenario];
    const exercises = DATA.sqlLab.exercises;

    let html = `
      <div class="page-header">
        <div>
          <h2>💻 SQL 30分专项训练营（第 3 章 P87）</h2>
          <p>覆盖老师点名必考的 7 大操作，支持“学生选课库 ↔ 员工部门库”一键变式切换与挖空默写</p>
        </div>
        <span class="tag tag-p1">占卷面 30 分 · 双录音确认</span>
      </div>

      <div class="banner banner-danger">
        <div>
          <strong>⚠️ 考场防踩坑提醒（录音原话）：</strong>
          题目绝不会照搬学生学号！如果题干让你插入<strong>“员工编码”</strong>或查询<strong>“部门”</strong>，务必按题目改写表名和字段名。尤其注意练习较陌生的<strong>创建索引（CREATE INDEX）</strong>和<strong>创建视图（CREATE VIEW）</strong>。
        </div>
      </div>

      <div class="card" style="margin-bottom: 16px;">
        <div class="sql-toolbar">
          <div class="filter-group">
            <span style="font-size:13.5px; font-weight:700;">表结构场景：</span>
            <button class="chip ${sqlState.scenario === "student" ? "active" : ""}" data-action="set-scenario" data-val="student">
              🎓 教材经典：学生选课库
            </button>
            <button class="chip ${sqlState.scenario === "employee" ? "active" : ""}" data-action="set-scenario" data-val="employee">
              🏢 高频变式：员工部门库
            </button>
          </div>
          <div class="filter-group">
            <button class="btn btn-sm ${sqlState.cloze ? "btn-warning" : "btn-outline"}" data-action="toggle-cloze">
              ${sqlState.cloze ? "🧩 挖空默写模式：开启（点击灰块揭晓）" : "🧩 开启关键字挖空默写"}
            </button>
            <button class="btn btn-sm btn-outline" data-action="toggle-all-answers">
              👁️ 展开/收起全部参考答案
            </button>
          </div>
        </div>

        <div class="sql-schema-box">
          <strong>当前练习数据库模式（${currentScenario.name}）：</strong>
          <div style="margin-top:6px; font-family:monospace; line-height:1.7;">
            ${currentScenario.tables.map(t => `<div>• ${t}</div>`).join("")}
          </div>
        </div>
      </div>
    `;

    exercises.forEach(ex => {
      const item = ex[sqlState.scenario];
      const draftKey = `${ex.id}_${sqlState.scenario}`;
      const draftVal = sqlState.drafts[draftKey] || "";
      const isOpen = !!sqlState.openAnswers[ex.id];

      html += `
        <div class="card sql-exercise-card" data-ex="${ex.id}">
          <div class="card-title">
            <span>${ex.tag}</span>
            <span class="tag tag-p2">${ex.hotNote}</span>
          </div>
          <p style="margin:0 0 10px; font-size:14px;"><strong>题目要求：</strong>${escapeHtml(item.prompt)}</p>

          <textarea class="code-editor" data-draft-key="${draftKey}" placeholder="-- 在此闭卷手写 SQL 语句（支持 Tab 缩进），写完后点击下方按钮对比参考答案...">${escapeHtml(draftVal)}</textarea>

          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px; align-items:center;">
            <button class="btn btn-primary btn-sm" data-action="toggle-answer" data-id="${ex.id}">
              ${isOpen ? "🙈 隐藏参考答案" : "👀 显示参考答案与解析"}
            </button>
            <button class="btn btn-outline btn-sm" data-action="copy-sql" data-id="${ex.id}">
              📋 复制参考 SQL
            </button>
            <button class="btn btn-ghost btn-sm" data-action="clear-draft" data-draft-key="${draftKey}">
              🗑️ 清空练习区
            </button>
          </div>

          ${isOpen ? `
            <div class="sql-answer-box">
              <pre>${renderCodeWithCloze(item.template, sqlState.cloze)}</pre>
            </div>
            <div class="explanation-box">
              <strong>💡 易错点与语法解析：</strong>${escapeHtml(item.explanation)}
            </div>
          ` : ""}
        </div>
      `;
    });

    container.innerHTML = html;

    // 绑定事件
    container.querySelectorAll('[data-action="set-scenario"]').forEach(btn => {
      btn.addEventListener("click", () => {
        sqlState.scenario = btn.dataset.val;
        saveState();
        render(container, ctx);
      });
    });

    container.querySelector('[data-action="toggle-cloze"]').addEventListener("click", () => {
      sqlState.cloze = !sqlState.cloze;
      if (sqlState.cloze) {
        exercises.forEach(e => { sqlState.openAnswers[e.id] = true; });
      }
      saveState();
      render(container, ctx);
    });

    container.querySelector('[data-action="toggle-all-answers"]').addEventListener("click", () => {
      const anyClosed = exercises.some(e => !sqlState.openAnswers[e.id]);
      exercises.forEach(e => { sqlState.openAnswers[e.id] = anyClosed; });
      saveState();
      render(container, ctx);
    });

    container.querySelectorAll('[data-action="toggle-answer"]').forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        sqlState.openAnswers[id] = !sqlState.openAnswers[id];
        saveState();
        render(container, ctx);
      });
    });

    container.querySelectorAll('[data-action="copy-sql"]').forEach(btn => {
      btn.addEventListener("click", () => {
        const ex = exercises.find(e => e.id === btn.dataset.id);
        const cleanSql = stripMarkers(ex[sqlState.scenario].template);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(cleanSql).then(() => showToast("已复制参考 SQL 到剪贴板"));
        } else {
          showToast("请手动选中代码复制");
        }
      });
    });

    container.querySelectorAll('[data-action="clear-draft"]').forEach(btn => {
      btn.addEventListener("click", () => {
        delete sqlState.drafts[btn.dataset.draftKey];
        saveState();
        render(container, ctx);
      });
    });

    container.querySelectorAll("textarea.code-editor").forEach(ta => {
      ta.addEventListener("input", () => {
        sqlState.drafts[ta.dataset.draftKey] = ta.value;
        saveState();
      });
      ta.addEventListener("keydown", e => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = ta.selectionStart;
          const end = ta.selectionEnd;
          ta.value = ta.value.substring(0, start) + "  " + ta.value.substring(end);
          ta.selectionStart = ta.selectionEnd = start + 2;
          sqlState.drafts[ta.dataset.draftKey] = ta.value;
          saveState();
        }
      });
    });
  }

  window.DBReview.SqlLab = { render };
})();
