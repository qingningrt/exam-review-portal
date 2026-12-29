(function () {
  window.DBReview = window.DBReview || {};

  let playTimer = null;

  function stopAutoPlay() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
  }

  function render(container, ctx) {
    const { DATA, state, saveState } = ctx;
    const conState = state.concurrency || { scenarioId: "lost_update", stepIndex: 0 };
    state.concurrency = conState;

    const sc = DATA.concurrencyScenarios[conState.scenarioId] || DATA.concurrencyScenarios.lost_update;
    const maxStep = sc.steps.length - 1;
    if (conState.stepIndex > maxStep) conState.stepIndex = maxStep;
    const curStep = sc.steps[conState.stepIndex];

    let html = `
      <div class="page-header">
        <div>
          <h2>🔒 并发控制动态实验室（第 8 章 P214–P220）</h2>
          <p>分步演示售票员卖票等三大并发异常，掌握 P217 封锁协议与 P220 死锁（原声勘误已核实）</p>
        </div>
        <span class="tag tag-p2">简答 / 大题必考 · 双录音确认</span>
      </div>

      <div class="banner banner-info">
        <div>
          <strong>🎧 原声听辨确认：</strong>
          P217 为<strong>“封锁的概念与解决方法”</strong>（非“210封锁”或“分果类型”）；P220 填空为<strong>“什么是死锁”</strong>（非“苹果/词组”）；小题为<strong>“并发控制的主要方法”</strong>。
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-title">
          <span>🎬 交互式双事务并发异常演示器</span>
          <span class="tag tag-page">${sc.initValue}</span>
        </div>

        <div class="filter-group" style="margin-bottom:12px;">
          ${Object.values(DATA.concurrencyScenarios).map(item => `
            <button class="chip ${item.id === sc.id ? "active" : ""}" data-sc="${item.id}">
              ${item.name}
            </button>
          `).join("")}
        </div>

        <p style="font-size:13.5px; color:var(--text-muted); margin:0 0 12px;">${sc.summary}</p>

        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:12px;">
          <button class="btn btn-outline btn-sm" id="con-prev" ${conState.stepIndex <= 0 ? "disabled" : ""}>⬅️ 上一步</button>
          <button class="btn btn-primary btn-sm" id="con-next" ${conState.stepIndex >= maxStep ? "disabled" : ""}>➡️ 下一步</button>
          <button class="btn btn-sm ${playTimer ? "btn-warning" : "btn-outline"}" id="con-play">
            ${playTimer ? "⏸️ 暂停自动演示" : "▶️ 自动播放全过程"}
          </button>
          <button class="btn btn-ghost btn-sm" id="con-reset">🔄 重置到 t1</button>
          <span style="font-size:12.5px; color:var(--text-muted); margin-left:auto;">
            当前时间片：<strong>${curStep.time}</strong>（${conState.stepIndex + 1} / ${sc.steps.length}）
          </span>
        </div>

        <div class="timeline-grid">
          <div class="timeline-head">时间</div>
          <div class="timeline-head">事务 T1（甲）</div>
          <div class="timeline-head">事务 T2（乙）</div>
          <div class="timeline-head">数据库状态</div>

          ${sc.steps.map((st, idx) => {
            let stateCls = "tl-pending";
            if (idx < conState.stepIndex) stateCls = st.error ? "tl-error" : "tl-done";
            else if (idx === conState.stepIndex) stateCls = st.error ? "tl-error tl-active" : "tl-active";
            return `
              <div class="timeline-row">
                <div class="tl-cell tl-time ${stateCls}">${st.time}</div>
                <div class="tl-cell ${stateCls}">${st.t1}</div>
                <div class="tl-cell ${stateCls}">${st.t2}</div>
                <div class="tl-cell ${stateCls}">${st.db}</div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="banner ${curStep.error ? "banner-danger" : "banner-success"}" style="margin-bottom:10px;">
          <div><strong>[${curStep.time} 实时解说]</strong> ${curStep.note}</div>
        </div>

        <div class="detail-block" style="margin-bottom:0;">
          <h4>🛡️ 解决策略</h4>
          <div>${sc.solution}</div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:16px;">
        <div class="card">
          <h3 class="card-title">🗝️ P217 封锁相容矩阵（X 锁 vs S 锁）</h3>
          <table class="data-table">
            <thead>
              <tr><th>当前请求 \ 已有锁</th><th>X 锁（排他/写锁）</th><th>S 锁（共享/读锁）</th><th>无锁</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>请求 X 锁</strong></td><td>❌ N（冲突等待）</td><td>❌ N（冲突等待）</td><td>✅ Y</td></tr>
              <tr><td><strong>请求 S 锁</strong></td><td>❌ N（冲突等待）</td><td>✅ Y（相容共享）</td><td>✅ Y</td></tr>
            </tbody>
          </table>
          <p style="font-size:13px; color:var(--text-muted); margin:8px 0 0;">
            口诀：<strong>“写锁独占（排斥一切），读锁共享（只排写不排读）”</strong>。
          </p>
        </div>

        <div class="card">
          <h3 class="card-title">📜 三级封锁协议对比表</h3>
          <table class="data-table">
            <thead>
              <tr><th>协议级别</th><th>加锁与释放规则</th><th>解决的异常</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>一级封锁协议</strong></td><td>写前加 X 锁，事务结束释放</td><td>丢失修改</td></tr>
              <tr><td><strong>二级封锁协议</strong></td><td>一级 + 读前加 S 锁，<strong>读完即释放</strong></td><td>丢失修改 + 读“脏”数据</td></tr>
              <tr><td><strong>三级封锁协议</strong></td><td>一级 + 读前加 S 锁，<strong>事务结束释放</strong></td><td>全部三类异常（含不可重复读）</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">⚠️ P220 死锁 vs 活锁（填空/简答速记）</h3>
          <div class="detail-block">
            <h4>死锁（Deadlock，P220 原声确认）</h4>
            两个及以上事务各自锁住部分数据，又同时请求对方已锁住的数据而<strong>无限互相等待</strong>。<br>
            • <strong>预防</strong>：一次封锁法、顺序封锁法。<br>
            • <strong>诊断与解除</strong>：超时法、事务等待图法；选择<strong>处理代价最小</strong>的事务撤销（ROLLBACK）并释放锁。
          </div>
          <div class="detail-block" style="margin-bottom:0;">
            <h4>活锁（Livelock）</h4>
            某事务请求的锁总被后来连续到达的其他事务抢先获得，导致该事务长期等待。<br>
            • <strong>避免方法</strong>：采用“先来先服务（FCFS）”策略。
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">✍️ 并发控制大题 4 步满分答题模板</h3>
          <ol style="margin:0; padding-left:20px; font-size:13.5px; line-height:1.85;">
            <li><strong>理清时序</strong>：写出 T1、T2（如甲、乙售票员）读、改、写回（或撤销）的操作先后顺序；</li>
            <li><strong>定性问题</strong>：明确指出属于“丢失修改 / 读脏数据 / 不可重复读”中的哪一类；</li>
            <li><strong>解释机理</strong>：说明为何产生数据错误（如后写覆盖前写、读取了未提交后回滚的值）；</li>
            <li><strong>给出解法</strong>：说明采用封锁机制（具体指出 X 锁/S 锁及对应的<strong>一级/二级/三级封锁协议</strong>）如何消除该异常。</li>
          </ol>
        </div>
      </div>
    `;

    container.innerHTML = html;

    // 绑定场景切换
    container.querySelectorAll("[data-sc]").forEach(btn => {
      btn.addEventListener("click", () => {
        stopAutoPlay();
        conState.scenarioId = btn.dataset.sc;
        conState.stepIndex = 0;
        saveState();
        render(container, ctx);
      });
    });

    container.querySelector("#con-prev").addEventListener("click", () => {
      stopAutoPlay();
      if (conState.stepIndex > 0) {
        conState.stepIndex -= 1;
        saveState();
        render(container, ctx);
      }
    });

    container.querySelector("#con-next").addEventListener("click", () => {
      stopAutoPlay();
      if (conState.stepIndex < maxStep) {
        conState.stepIndex += 1;
        saveState();
        render(container, ctx);
      }
    });

    container.querySelector("#con-reset").addEventListener("click", () => {
      stopAutoPlay();
      conState.stepIndex = 0;
      saveState();
      render(container, ctx);
    });

    container.querySelector("#con-play").addEventListener("click", () => {
      if (playTimer) {
        stopAutoPlay();
        render(container, ctx);
        return;
      }
      if (conState.stepIndex >= maxStep) {
        conState.stepIndex = 0;
      }
      playTimer = setInterval(() => {
        if (state.activeView !== "concurrency") {
          stopAutoPlay();
          return;
        }
        if (conState.stepIndex < maxStep) {
          conState.stepIndex += 1;
          saveState();
          render(container, ctx);
        } else {
          stopAutoPlay();
          render(container, ctx);
        }
      }, 1300);
      render(container, ctx);
    });
  }

  window.DBReview.Concurrency = { render, stopAutoPlay };
})();
