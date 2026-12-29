(function () {
  window.DBReview = window.DBReview || {};

  const ER_SVG = `
    <svg viewBox="0 0 740 270" width="100%" style="max-width:720px; height:auto;" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <style>
          .er-entity { fill: #dbeafe; stroke: #2563eb; stroke-width: 2; rx: 4; }
          .er-rel { fill: #fef3c7; stroke: #d97706; stroke-width: 2; }
          .er-attr { fill: #ffffff; stroke: #64748b; stroke-width: 1.5; }
          .er-line { stroke: #475569; stroke-width: 1.6; }
          .er-text { font-family: sans-serif; font-size: 13px; fill: #0f172a; font-weight: 600; text-anchor: middle; dominant-baseline: central; }
          .er-pk { font-family: sans-serif; font-size: 12px; fill: #1d4ed8; font-weight: 700; text-anchor: middle; dominant-baseline: central; text-decoration: underline; }
          .er-small { font-family: sans-serif; font-size: 12px; fill: #334155; text-anchor: middle; dominant-baseline: central; }
          .er-card { font-family: sans-serif; font-size: 13px; fill: #dc2626; font-weight: 800; }
        </style>
      </defs>
      <!-- 属性连线 -->
      <line class="er-line" x1="100" y1="120" x2="55" y2="48" />
      <line class="er-line" x1="100" y1="120" x2="145" y2="48" />
      <line class="er-line" x1="370" y1="120" x2="315" y2="48" />
      <line class="er-line" x1="370" y1="120" x2="425" y2="48" />
      <line class="er-line" x1="635" y1="120" x2="590" y2="48" />
      <line class="er-line" x1="635" y1="120" x2="685" y2="48" />
      <line class="er-line" x1="502" y1="145" x2="502" y2="225" />

      <!-- 实体与联系连线 -->
      <line class="er-line" x1="150" y1="145" x2="195" y2="145" />
      <line class="er-line" x1="275" y1="145" x2="320" y2="145" />
      <line class="er-line" x1="420" y1="145" x2="460" y2="145" />
      <line class="er-line" x1="544" y1="145" x2="585" y2="145" />

      <!-- 基数标注 -->
      <text class="er-card" x="172" y="135">1</text>
      <text class="er-card" x="296" y="135">n</text>
      <text class="er-card" x="438" y="135">m</text>
      <text class="er-card" x="562" y="135">n</text>

      <!-- 实体：部门、员工、项目 -->
      <rect class="er-entity" x="50" y="120" width="100" height="50" />
      <text class="er-text" x="100" y="145">部门</text>

      <rect class="er-entity" x="320" y="120" width="100" height="50" />
      <text class="er-text" x="370" y="145">员工</text>

      <rect class="er-entity" x="585" y="120" width="100" height="50" />
      <text class="er-text" x="635" y="145">项目</text>

      <!-- 联系菱形 -->
      <polygon class="er-rel" points="235,115 275,145 235,175 195,145" />
      <text class="er-text" x="235" y="145">属于</text>

      <polygon class="er-rel" points="502,115 544,145 502,175 460,145" />
      <text class="er-text" x="502" y="145">参与</text>

      <!-- 属性椭圆 -->
      <ellipse class="er-attr" cx="55" cy="44" rx="40" ry="18" />
      <text class="er-pk" x="55" y="44">部门号</text>
      <ellipse class="er-attr" cx="145" cy="44" rx="42" ry="18" />
      <text class="er-small" x="145" y="44">部门名</text>

      <ellipse class="er-attr" cx="315" cy="44" rx="44" ry="18" />
      <text class="er-pk" x="315" y="44">员工编码</text>
      <ellipse class="er-attr" cx="425" cy="44" rx="38" ry="18" />
      <text class="er-small" x="425" y="44">姓名</text>

      <ellipse class="er-attr" cx="590" cy="44" rx="40" ry="18" />
      <text class="er-pk" x="590" y="44">项目号</text>
      <ellipse class="er-attr" cx="685" cy="44" rx="40" ry="18" />
      <text class="er-small" x="685" y="44">项目名</text>

      <ellipse class="er-attr" cx="502" cy="232" rx="38" ry="18" />
      <text class="er-small" x="502" y="232">工时</text>
    </svg>
  `;

  function renderPracticeList(questions, answersMap, prefix, onSelect) {
    return questions.map((q, idx) => {
      const chosen = answersMap[q.id];
      const answered = chosen !== undefined;
      return `
        <div class="practice-item">
          <div style="font-weight:700; margin-bottom:6px;">${q.title}</div>
          ${q.desc ? `<p style="margin:0 0 8px; font-size:13.5px;">${q.desc}</p>` : ""}
          ${q.relation ? `
            <div style="background:var(--bg-surface-alt); padding:8px 12px; border-radius:6px; font-family:monospace; font-size:13px; margin-bottom:8px;">
              <div><strong>关系模式：</strong>${q.relation}</div>
              <div><strong>函数依赖：</strong>${q.fds}</div>
            </div>
          ` : ""}
          <div class="option-list">
            ${q.options.map((opt, oi) => {
              let cls = "option-btn";
              if (answered) {
                if (oi === q.answer) cls += " correct";
                else if (oi === chosen) cls += " wrong";
              }
              return `
                <button class="${cls}" data-q="${q.id}" data-opt="${oi}" ${answered ? "disabled" : ""}>
                  <strong>${String.fromCharCode(65 + oi)}.</strong>
                  <span>${opt}</span>
                </button>
              `;
            }).join("")}
          </div>
          ${answered ? `
            <div class="explanation-box">
              <strong>${chosen === q.answer ? "✅ 回答正确！" : "❌ 回答有误。"}</strong> ${q.explanation}
              <button class="btn btn-ghost btn-sm" style="margin-left:8px;" data-reset-q="${q.id}">重做此题</button>
            </div>
          ` : ""}
        </div>
      `;
    }).join("");
  }

  function render(container, ctx) {
    const { DATA, state, saveState } = ctx;
    const erState = state.er || { tab: "er", erAnswers: {}, normAnswers: {} };
    state.er = erState;

    let html = `
      <div class="page-header">
        <div>
          <h2>🧩 E-R 图与范式专攻（第 4、5 章）</h2>
          <p>攻克 P152/P165 5 分 E-R 转换大题、E-R 关系模式计数小题，以及 P101/P102 第三范式简答与最高范式判定</p>
        </div>
      </div>

      <div class="tabs-bar">
        <button class="tab-btn ${erState.tab === "er" ? "active" : ""}" data-tab="er">
          📐 E-R 图与关系模型转换（P152 / P165）
        </button>
        <button class="tab-btn ${erState.tab === "norm" ? "active" : ""}" data-tab="norm">
          📊 关系规范化与最高范式判定（P101 / P102 / P129）
        </button>
      </div>
    `;

    if (erState.tab === "er") {
      html += `
        <div class="banner banner-danger">
          <div>
            <strong>🚨 去年大量同学丢分警告（录音原话）：</strong>
            第 5 章 P165 综合大题共 <strong>5 分</strong>，分两步作答：<strong>① 画 E-R 图；② 转换为关系模型并标注主码与外码</strong>。去年有同学只画了 E-R 图没写关系模式，<strong>5 分只得了 1 分！</strong>
          </div>
        </div>

        <div class="card" style="margin-bottom:16px;">
          <h3 class="card-title">第 1 步：标准 E-R 图示例（部门–员工–项目）</h3>
          <div class="er-svg-wrap">${ER_SVG}</div>
          <p style="font-size:12.5px; color:var(--text-muted); margin:8px 0 0;">
            图例规范：矩形=实体，椭圆=属性（<u>下划线</u>为主码），菱形=联系，连线标注 1:1 / 1:n / m:n。
          </p>
        </div>

        <div class="card" style="margin-bottom:16px;">
          <h3 class="card-title">第 2 步：对应关系模型标准写法（参照 P152 例 5-4）</h3>
            <div style="font-size:13.5px; line-height:1.85; background:var(--bg-surface-alt); padding:12px 14px; border-radius:8px;">
              <div>1. <strong>部门</strong>(<span class="pk">部门号</span>, 部门名)</div>
              <div style="font-size:12px; color:var(--text-muted); margin-bottom:6px;">主码：部门号</div>

              <div>2. <strong>员工</strong>(<span class="pk">员工编码</span>, 姓名, <span class="fk">部门号</span>)</div>
              <div style="font-size:12px; color:var(--text-muted); margin-bottom:6px;">主码：员工编码；外码：部门号（参照 部门表，由 1:n 联系“属于”合并而来）</div>

              <div>3. <strong>项目</strong>(<span class="pk">项目号</span>, 项目名)</div>
              <div style="font-size:12px; color:var(--text-muted); margin-bottom:6px;">主码：项目号</div>

              <div>4. <strong>参与</strong>(<span class="pk">员工编码, 项目号</span>, 工时)</div>
              <div style="font-size:12px; color:var(--text-muted);">主码：(员工编码, 项目号)；外码：员工编码（参照员工）、项目号（参照项目）</div>
            </div>
            <div style="margin-top:10px; font-size:12.5px; color:var(--text-muted);">
              图例：<span class="pk">实线下划线 = 主码(PK)</span>　<span class="fk">虚线下划线 = 外码(FK)</span>
            </div>
        </div>

        <div class="grid-2" style="margin-bottom:16px;">
          <div class="card">
            <h3 class="card-title">📋 E-R 转换规则速查表</h3>
            <table class="data-table">
              <thead>
                <tr><th>类型</th><th>最简转换规则</th><th>模式数变化</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>每个实体</strong></td><td>转为 1 个关系模式，属性即字段，实体码即主码</td><td>+1 / 实体</td></tr>
                <tr><td><strong>1:1 联系</strong></td><td>可合并到任意一端实体（放入对方主码作外码 + 联系属性），也可单独建表</td><td>+0（合并）</td></tr>
                <tr><td><strong>1:n 联系</strong></td><td>合并到 <strong>n 端</strong>实体中（加入 1 端主码作外码 + 联系属性）</td><td>+0（合并）</td></tr>
                <tr><td><strong>m:n 联系</strong></td><td>必须独立转为 1 个关系模式，主码为两端主码组合，并包含联系属性</td><td>+1 / 联系</td></tr>
                <tr><td><strong>三元及多元联系</strong></td><td>无论基数如何，一律独立转为 1 个关系模式（主码为各方主码组合）</td><td>+1 / 联系</td></tr>
              </tbody>
            </table>
          </div>

          <div class="card">
            <h3 class="card-title">✅ E-R 大题 8 步防丢分检查清单</h3>
            <ol style="margin:0; padding-left:20px; font-size:13.5px; line-height:1.9;">
              <li>仔细审题，圈出所有<strong>实体</strong>（名词）；</li>
              <li>标出每个实体的<strong>属性</strong>与<strong>主码</strong>（下划线）；</li>
              <li>判断实体间的<strong>联系</strong>及基数（1:1 / 1:n / m:n），勿漏联系属性；</li>
              <li>规范画出完整的 <strong>E-R 图</strong>（矩形+椭圆+菱形）；</li>
              <li>按规则写出全部<strong>关系模式</strong> <code>表名(属性1, 属性2, ...)</code>；</li>
              <li>逐表显式写出<strong>主码（PK）</strong>；</li>
              <li>逐表显式写出<strong>外码（FK）</strong>及参照表；</li>
              <li>核对关系模式总个数是否等于“实体数 + m:n 联系数”。</li>
            </ol>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">🎯 选择小题专项：E-R 图转换关系模式个数计算（6 题）</h3>
          ${renderPracticeList(DATA.erCountQuestions, erState.erAnswers, "erc")}
        </div>
      `;
    } else {
      html += `
        <div class="card" style="margin-bottom:16px;">
          <h3 class="card-title">🪜 范式阶梯演化图（1NF → 5NF）</h3>
          <div class="norm-ladder">
            <div class="norm-step"><strong>1NF</strong><span style="font-size:12.5px;">属性不可再分（原子性）</span></div>
            <span>➜</span>
            <div class="norm-step"><strong>2NF</strong><span style="font-size:12.5px;">消除非主属性对码的【部分函数依赖】</span></div>
            <span>➜</span>
            <div class="norm-step"><strong>3NF</strong><span style="font-size:12.5px;">消除非主属性对码的【传递函数依赖】</span></div>
            <span>➜</span>
            <div class="norm-step"><strong>BCNF</strong><span style="font-size:12.5px;">每个非平凡 FD 左部都包含码（消除主属性部分/传递依赖）</span></div>
            <span>➜</span>
            <div class="norm-step"><strong>4NF / 5NF</strong><span style="font-size:12.5px;">4NF 消多值依赖；5NF 消连接依赖</span></div>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:16px;">
          <div class="card">
            <h3 class="card-title">🔍 P101 关系模式 SC“只有一个非主属性”精解</h3>
            <div style="font-size:13.5px; line-height:1.75;">
              <p style="margin-top:0;">老师点名重点理解教材 <strong>P101 倒数第二段</strong>：</p>
              <div class="detail-block">
                以 <code>SC(Sno, Cno, Grade)</code> 为例：候选码为 <code>(Sno, Cno)</code>，非主属性只有 <code>Grade</code> 一个。<br>
                ① <code>(Sno, Cno) → Grade</code> 是<strong>完全函数依赖</strong>（既不单独依赖 Sno，也不单独依赖 Cno），所以满足 <strong>2NF</strong>；<br>
                ② 因为<strong>只有一个非主属性</strong>，不可能出现“码 → 非主属性X → 非主属性Y”的传递函数依赖链条，因此自动满足 <strong>3NF</strong>！<br>
                ⚠️ <em>切记前提：必须先验证该唯一非主属性对复合码不是部分依赖，才能推得 3NF。</em>
              </div>
            </div>
          </div>

          <div class="card">
            <h3 class="card-title">✍️ P102 简答题标准 4 步书写模板</h3>
            <ol style="margin:0; padding-left:20px; font-size:13.5px; line-height:1.85;">
              <li><strong>写依赖</strong>：列出关系模式 R 中的全部非平凡函数依赖 F；</li>
              <li><strong>求码</strong>：确定候选码（能决定所有属性的最小属性集），区分主属性与非主属性；</li>
              <li><strong>判范式</strong>：检查是否存在非主属性对码的部分依赖（判 2NF）、传递依赖（判 3NF）及决定因素是否含码（判 BCNF）；</li>
              <li><strong>做分解</strong>：若未达 3NF，将存在部分/传递依赖的属性投影拆出独立建表，写明各子模式及其主码。</li>
            </ol>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">🎯 选择小题专项：最高范式判定刷题（6 题）</h3>
          ${renderPracticeList(DATA.normQuestions, erState.normAnswers, "nq")}
        </div>
      `;
    }

    container.innerHTML = html;

    // 绑定子标签切换
    container.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        erState.tab = btn.dataset.tab;
        saveState();
        render(container, ctx);
      });
    });

    // 绑定选择题作答
    const targetMap = erState.tab === "er" ? erState.erAnswers : erState.normAnswers;
    container.querySelectorAll(".option-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        targetMap[btn.dataset.q] = Number(btn.dataset.opt);
        saveState();
        render(container, ctx);
      });
    });

    container.querySelectorAll("[data-reset-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        delete targetMap[btn.dataset.resetQ];
        saveState();
        render(container, ctx);
      });
    });
  }

  window.DBReview.ErAndNorm = { render };
})();
