(function () {
  window.MCU51Review = window.MCU51Review || {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderCodeWithCloze(tpl, clozeMode) {
    const escaped = escapeHtml(tpl);
    if (!clozeMode) {
      return escaped.replace(/\[\[(.*?)\]\]/g, '<strong style="color:#5eead4;">$1</strong>');
    }
    return escaped.replace(/\[\[(.*?)\]\]/g, function (_, kw) {
      return '<span class="cloze-blank" title="点击揭晓/隐藏关键语句" onclick="this.classList.toggle(\'revealed\')">' + kw + '</span>';
    });
  }

  function renderC51Tab(DATA, st) {
    return `
      <div class="banner banner-danger">
        <div>
          <strong>🚨 考场红线（录音 10:12 反复强调）：</strong>
          大题明确要求<strong>用 C 语言编写</strong>时，务必交 C51 代码！<strong>提交汇编代码不符合要求不给分。</strong>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="filter-bar" style="justify-content:space-between;">
          <div style="font-size:13.5px;">
            <strong>当前模式：</strong>
            ${st.cloze ? "✍️ 挖空默写模式（点击深色横线单个揭晓，或点右侧一键显示）" : "📖 完整精读模式（青色高亮为必背核心配置语句）"}
          </div>
          <div class="filter-group">
            <button class="btn ${!st.cloze ? "btn-primary" : "btn-outline"} btn-sm" id="c51-mode-read">精读模式</button>
            <button class="btn ${st.cloze ? "btn-primary" : "btn-outline"} btn-sm" id="c51-mode-cloze">挖空默写模式</button>
            ${st.cloze ? `<button class="btn btn-outline btn-sm" id="c51-reveal-all">👁️ 全部揭晓</button>` : ""}
          </div>
        </div>
      </div>

      ${DATA.c51Templates.map(tpl => `
        <div class="card" style="margin-bottom:16px;">
          <div class="card-title">
            <span>${escapeHtml(tpl.title)}</span>
            <span class="tag tag-p3">${escapeHtml(tpl.chapter)}</span>
          </div>
          <p style="margin:0 0 8px; font-size:13.5px; color:var(--text-muted);">${escapeHtml(tpl.scene)}</p>
          <div class="code-block-dark">
            <pre>${renderCodeWithCloze(tpl.code, st.cloze)}</pre>
          </div>
          <div class="explanation-box" style="margin-top:10px;">
            <strong>🔄 考场变式防踩坑：</strong>${escapeHtml(tpl.variantHint)}
          </div>
          <details style="margin-top:10px;">
            <summary style="cursor:pointer; font-size:13px; font-weight:600; color:var(--primary);">📝 打开我的默写草稿箱（自动保存）</summary>
            <textarea class="code-editor" style="margin-top:8px;" data-c51-draft="${tpl.id}" placeholder="遮住上方代码，在这里手写核心语句练习...">${escapeHtml((st.drafts && st.drafts[tpl.id]) || "")}</textarea>
          </details>
        </div>
      `).join("")}`;
  }

  function renderAsmTab(DATA, st) {
    return `
      <div class="banner banner-info">
        <div>
          <strong>📌 汇编复习定位：</strong>不要求手写汇编大题，只需<strong>看例子辨认 6 种寻址方式</strong>，并能读懂 2–3 条指令算出累加器 A 或端口的结果。
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">🔎 8051 六种寻址方式速查（教材 P99–101）</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>寻址方式</th>
                <th>操作数特征</th>
                <th>经典例句</th>
                <th>实际取得的数据</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.addressingModes.map(m => `
                <tr>
                  <td><strong>${escapeHtml(m.name)}</strong></td>
                  <td><span class="tag tag-page">${escapeHtml(m.feature)}</span></td>
                  <td><code>${escapeHtml(m.example)}</code></td>
                  <td>${escapeHtml(m.result)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <h3 style="margin:18px 0 10px;">🎯 读两条汇编算结果（6 道互动追踪题）</h3>
      <div class="grid-2">
        ${DATA.asmDrills.map(d => {
          const userVal = (st.asmInputs && st.asmInputs[d.id]) || "";
          const checked = st.asmChecked && st.asmChecked[d.id];
          const ok = checked && d.accept.includes(userVal.trim().toLowerCase().replace(/\s+/g, ""));
          return `
            <div class="card">
              <div style="font-weight:700; font-size:14.5px; margin-bottom:6px;">${escapeHtml(d.title)}</div>
              <div style="font-size:13px; color:var(--text-muted); margin-bottom:8px;">${escapeHtml(d.given)}</div>
              <div class="code-block-dark" style="margin-top:0;"><pre>${escapeHtml(d.code)}</pre></div>
              <div style="display:flex; gap:8px; margin-top:10px; align-items:center;">
                <input class="field-input mono" style="flex:1;" data-asm-input="${d.id}" placeholder="输入结果，如 ${d.answer}" value="${escapeHtml(userVal)}">
                <button class="btn btn-primary btn-sm" data-asm-check="${d.id}">判对错</button>
              </div>
              ${checked ? `
                <div class="explanation-box" style="border-left-color:${ok ? "var(--success)" : "var(--danger)"};">
                  <strong style="color:${ok ? "var(--success)" : "var(--danger)"};">
                    ${ok ? "✅ 回答正确！" : `❌ 参考答案：${d.answer}`}
                  </strong><br>
                  <div style="white-space:pre-line; margin-top:4px;">${escapeHtml(d.steps)}</div>
                </div>` : ""}
            </div>`;
        }).join("")}
      </div>`;
  }

  function renderHardwareTab(DATA) {
    const resetSvg = `
      <svg viewBox="0 0 360 190" width="340" xmlns="http://www.w3.org/2000/svg">
        <style>
          .w { stroke: currentColor; stroke-width: 2; fill: none; }
          .t { font-family: monospace; font-size: 12px; fill: currentColor; font-weight: 700; }
        </style>
        <text x="125" y="18" class="t">+5V (VCC)</text>
        <line x1="150" y1="24" x2="150" y2="55" class="w"/>
        <line x1="90" y1="42" x2="150" y2="42" class="w"/>
        <line x1="90" y1="42" x2="90" y2="62" class="w"/>
        <!-- 手动按键 -->
        <circle cx="90" cy="64" r="3" fill="currentColor"/>
        <circle cx="90" cy="94" r="3" fill="currentColor"/>
        <line x1="78" y1="68" x2="86" y2="90" class="w"/>
        <text x="20" y="83" class="t">手动按键 K</text>
        <line x1="90" y1="94" x2="90" y2="112" class="w"/>
        <line x1="90" y1="112" x2="150" y2="112" class="w"/>
        <!-- 电容 C 10uF -->
        <line x1="132" y1="56" x2="168" y2="56" class="w"/>
        <line x1="132" y1="68" x2="168" y2="68" class="w"/>
        <text x="176" y="66" class="t">C = 10μF</text>
        <line x1="150" y1="68" x2="150" y2="122" class="w"/>
        <!-- RST 引出 -->
        <circle cx="150" cy="112" r="3.5" fill="#0f766e"/>
        <line x1="150" y1="112" x2="255" y2="112" class="w"/>
        <text x="262" y="116" class="t" fill="#0f766e">→ RST (9脚)</text>
        <!-- 电阻 10k -->
        <rect x="142" y="122" width="16" height="36" class="w"/>
        <text x="166" y="144" class="t">R = 10kΩ</text>
        <line x1="150" y1="158" x2="150" y2="172" class="w"/>
        <line x1="136" y1="172" x2="164" y2="172" class="w"/>
        <line x1="142" y1="178" x2="158" y2="178" class="w"/>
        <line x1="147" y1="184" x2="153" y2="184" class="w"/>
        <text x="170" y="178" class="t">GND</text>
      </svg>`;

    const xtalSvg = `
      <svg viewBox="0 0 360 190" width="340" xmlns="http://www.w3.org/2000/svg">
        <style>
          .w { stroke: currentColor; stroke-width: 2; fill: none; }
          .t { font-family: monospace; font-size: 12px; fill: currentColor; font-weight: 700; }
        </style>
        <rect x="235" y="25" width="95" height="140" class="w" rx="4"/>
        <text x="282" y="100" text-anchor="middle" class="t">8051</text>
        <line x1="235" y1="55" x2="120" y2="55" class="w"/>
        <line x1="235" y1="130" x2="120" y2="130" class="w"/>
        <text x="228" y="48" text-anchor="end" class="t">XTAL1(19)</text>
        <text x="228" y="146" text-anchor="end" class="t">XTAL2(18)</text>
        <!-- 晶振 -->
        <line x1="135" y1="55" x2="135" y2="82" class="w"/>
        <line x1="135" y1="130" x2="135" y2="102" class="w"/>
        <line x1="120" y1="82" x2="150" y2="82" class="w"/>
        <line x1="120" y1="102" x2="150" y2="102" class="w"/>
        <rect x="124" y="86" width="22" height="12" class="w"/>
        <text x="158" y="96" class="t">X1 12MHz</text>
        <!-- C1 / C2 -->
        <line x1="120" y1="55" x2="88" y2="55" class="w"/>
        <line x1="88" y1="40" x2="88" y2="70" class="w"/>
        <line x1="78" y1="40" x2="78" y2="70" class="w"/>
        <text x="64" y="34" class="t">C1 30pF</text>
        <line x1="120" y1="130" x2="88" y2="130" class="w"/>
        <line x1="88" y1="115" x2="88" y2="145" class="w"/>
        <line x1="78" y1="115" x2="78" y2="145" class="w"/>
        <text x="64" y="162" class="t">C2 30pF</text>
        <!-- 公共接地 -->
        <line x1="78" y1="55" x2="45" y2="55" class="w"/>
        <line x1="78" y1="130" x2="45" y2="130" class="w"/>
        <line x1="45" y1="55" x2="45" y2="145" class="w"/>
        <line x1="30" y1="145" x2="60" y2="145" class="w"/>
        <line x1="36" y1="151" x2="54" y2="151" class="w"/>
        <line x1="41" y1="157" x2="49" y2="157" class="w"/>
        <text x="20" y="172" class="t">GND</text>
      </svg>`;

    const p0Svg = `
      <svg viewBox="0 0 360 190" width="340" xmlns="http://www.w3.org/2000/svg">
        <style>
          .w { stroke: currentColor; stroke-width: 2; fill: none; }
          .t { font-family: monospace; font-size: 12px; fill: currentColor; font-weight: 700; }
        </style>
        <rect x="20" y="30" width="90" height="130" class="w" rx="4"/>
        <text x="65" y="90" text-anchor="middle" class="t">8051</text>
        <text x="65" y="110" text-anchor="middle" class="t">P0 口</text>
        <text x="65" y="128" text-anchor="middle" font-size="10" fill="#dc2626" font-weight="700">(开漏输出)</text>
        <line x1="110" y1="80" x2="290" y2="80" class="w"/>
        <text x="295" y="84" class="t">输出</text>
        <!-- 上拉电阻排阻 -->
        <text x="155" y="18" class="t">+5V (VCC)</text>
        <line x1="190" y1="24" x2="190" y2="38" class="w"/>
        <rect x="181" y="38" width="18" height="30" class="w"/>
        <line x1="190" y1="68" x2="190" y2="80" class="w"/>
        <circle cx="190" cy="80" r="3.5" fill="#0f766e"/>
        <text x="206" y="56" class="t">4.7k~10kΩ</text>
        <text x="120" y="140" font-size="12" fill="currentColor">⚠️ 普通 I/O 输出必须外接上拉排阻，</text>
        <text x="120" y="158" font-size="12" fill="currentColor">写 1 才能拉高电平！</text>
      </svg>`;

    return `
      <div class="grid-3" style="margin-bottom:16px;">
        <div class="card">
          <h3 class="card-title">① 复位电路（图 3-43(b)）</h3>
          <div class="circuit-svg-wrap">${resetSvg}</div>
        </div>
        <div class="card">
          <h3 class="card-title">② 晶振电路（P92 图 A）</h3>
          <div class="circuit-svg-wrap">${xtalSvg}</div>
        </div>
        <div class="card">
          <h3 class="card-title">③ P0 口开漏上拉排阻</h3>
          <div class="circuit-svg-wrap">${p0Svg}</div>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">🔔 经典 8051 五个中断源全景速查表（P171–176）</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>默认优先</th>
                <th>中断源</th>
                <th>引脚</th>
                <th>interrupt 编号</th>
                <th>入口地址</th>
                <th>请求标志（准确位号）</th>
                <th>允许位</th>
                <th>标志撤销方式</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.interruptTable.map(row => `
                <tr>
                  <td>${escapeHtml(row.order)}</td>
                  <td><strong>${escapeHtml(row.name)}</strong></td>
                  <td class="mono">${escapeHtml(row.pin)}</td>
                  <td><code>${escapeHtml(row.num)}</code></td>
                  <td class="mono"><strong>${escapeHtml(row.addr)}</strong></td>
                  <td class="mono">${escapeHtml(row.flag)}</td>
                  <td class="mono">${escapeHtml(row.enable)}</td>
                  <td>${escapeHtml(row.clear)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">🧱 七大核心 SFR 寄存器位结构速查</h3>
        <div class="grid-2">
          ${DATA.registers.map(reg => `
            <div style="border:1px solid var(--border); border-radius:10px; padding:12px; background:var(--bg-surface-alt);">
              <div style="font-weight:700; font-size:13.5px; color:var(--primary);">${escapeHtml(reg.name)}</div>
              <div style="font-size:12px; color:var(--text-muted); margin-bottom:6px;">${escapeHtml(reg.desc)}</div>
              <div class="bit-strip">
                ${reg.bits.map(b => `
                  <div class="bit-cell">
                    <span class="b-idx">${escapeHtml(b.idx)}</span>
                    <span class="b-name">${escapeHtml(b.name)}</span>
                    <span class="b-desc">${escapeHtml(b.desc)}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">🔁 复位后寄存器初值（表 3-10）</h3>
          <div class="table-wrap">
            <table class="data-table">
              <tr><th>寄存器</th><th>复位值</th><th>考试注意</th></tr>
              <tr><td>PC</td><td class="mono">0000H</td><td>复位后从 0000H 取第一条指令</td></tr>
              <tr><td><strong>SP</strong></td><td class="mono"><strong>07H</strong></td><td>⚠️ 不是 00H！堆栈从 08H 开始</td></tr>
              <tr><td><strong>P0–P3</strong></td><td class="mono"><strong>FFH</strong></td><td>⚠️ 端口锁存器全置 1</td></tr>
              <tr><td>PSW / ACC / B / DPTR</td><td class="mono">00H</td><td>RS1:RS0=00，默认第 0 组 R0–R7</td></tr>
              <tr><td>IE / IP / TMOD / TCON / SCON / PCON</td><td class="mono">00H</td><td>中断默认全部关闭</td></tr>
            </table>
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">📘 C51 关键字与绝对地址宏（表 4-4 / 4-5）</h3>
          <div class="table-wrap">
            <table class="data-table">
              <tr><th>关键字 / 宏</th><th>含义与用法</th></tr>
              <tr><td><code>bit / sbit</code></td><td>位变量（位于位区）/ 映射 SFR 或 bdata 某一位</td></tr>
              <tr><td><code>sfr / sfr16</code></td><td>定义 8 位 / 16 位特殊功能寄存器</td></tr>
              <tr><td><code>data / bdata / xdata / code</code></td><td>片内直接 / 可位寻址 / 片外 64KB / ROM 常量区</td></tr>
              <tr><td><code>CBYTE / DBYTE / PBYTE / XBYTE</code></td><td><code>#include &lt;absacc.h&gt;</code>，按字节绝对访问 ROM/片内/分页/片外；<code>WORD</code> 为双字节</td></tr>
            </table>
          </div>
        </div>
      </div>`;
  }

  function render(container, ctx) {
    const { DATA, state, saveState } = ctx;
    const st = state.codeLab || { tab: "c51", cloze: false, drafts: {}, asmInputs: {}, asmChecked: {} };
    state.codeLab = st;

    const tabs = [
      ["c51", "💻 C51 大题模板与挖空"],
      ["asm", "🔎 汇编 6 寻址互动追踪"],
      ["hw", "📐 电路草图与寄存器速查"]
    ];

    let inner = "";
    if (st.tab === "c51") inner = renderC51Tab(DATA, st);
    else if (st.tab === "asm") inner = renderAsmTab(DATA, st);
    else inner = renderHardwareTab(DATA);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2>💻 C51 大题训练与汇编寻址营</h2>
          <p>6 套必考 C51 编程挖空模板 + 6 道汇编两行追踪演练 + 经典电路草图与 7 大寄存器位图</p>
        </div>
        <span class="tag tag-p1">第 4–8 章核心大题突破</span>
      </div>
      <div class="tabs-bar">
        ${tabs.map(([id, lbl]) => `<button class="tab-btn ${st.tab === id ? "active" : ""}" data-cl-tab="${id}">${lbl}</button>`).join("")}
      </div>
      ${inner}`;

    container.querySelectorAll("[data-cl-tab]").forEach(b => {
      b.addEventListener("click", () => { st.tab = b.dataset.clTab; saveState(); render(container, ctx); });
    });

    const readBtn = container.querySelector("#c51-mode-read");
    const clozeBtn = container.querySelector("#c51-mode-cloze");
    const revBtn = container.querySelector("#c51-reveal-all");
    if (readBtn) readBtn.addEventListener("click", () => { st.cloze = false; saveState(); render(container, ctx); });
    if (clozeBtn) clozeBtn.addEventListener("click", () => { st.cloze = true; saveState(); render(container, ctx); });
    if (revBtn) revBtn.addEventListener("click", () => {
      container.querySelectorAll(".cloze-blank").forEach(el => el.classList.add("revealed"));
    });

    container.querySelectorAll("[data-c51-draft]").forEach(ta => {
      ta.addEventListener("input", () => {
        st.drafts = st.drafts || {};
        st.drafts[ta.dataset.c51Draft] = ta.value;
        saveState();
      });
    });

    container.querySelectorAll("[data-asm-input]").forEach(inp => {
      inp.addEventListener("input", () => {
        st.asmInputs = st.asmInputs || {};
        st.asmInputs[inp.dataset.asmInput] = inp.value;
        saveState();
      });
    });
    container.querySelectorAll("[data-asm-check]").forEach(btn => {
      btn.addEventListener("click", () => {
        st.asmChecked = st.asmChecked || {};
        st.asmChecked[btn.dataset.asmCheck] = true;
        saveState();
        render(container, ctx);
      });
    });
  }

  window.MCU51Review.CodeLab = { render };
})();
