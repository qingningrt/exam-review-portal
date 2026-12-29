(function () {
  window.MCU51Review = window.MCU51Review || {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function toBin(num, width) {
    const s = (num >>> 0).toString(2).padStart(width, "0").slice(-width);
    return s.replace(/(.{4})(?=.)/g, "$1 ");
  }

  function toHex(num, width) {
    return (num >>> 0).toString(16).toUpperCase().padStart(width, "0");
  }

  function countOnes(num) {
    let n = num & 0xFF;
    let c = 0;
    while (n) {
      c += n & 1;
      n >>= 1;
    }
    return c;
  }

  function renderEncodingTab(st) {
    const enc = st.enc || { val: "-5", hexA: "70", hexB: "39", useAddc: false, cyIn: 0 };
    st.enc = enc;

    // 上半区：编码转换
    const rawVal = String(enc.val).trim();
    let encHtml = "";
    let isChar = false;
    let numVal = null;
    if (rawVal.length === 1 && isNaN(Number(rawVal))) {
      isChar = true;
      numVal = rawVal.charCodeAt(0);
    } else if (/^'.'$/.test(rawVal)) {
      isChar = true;
      numVal = rawVal.charCodeAt(1);
    } else if (rawVal !== "" && !isNaN(Number(rawVal))) {
      numVal = parseInt(rawVal, 10);
    }

    if (numVal === null || numVal < -128 || numVal > 255) {
      encHtml = `<div class="banner banner-warning">请输入 <strong>-128 ~ +255</strong> 之间的整数，或单个 ASCII 字符（如 <code>'4'</code>、<code>'A'</code>）。</div>`;
    } else if (isChar) {
      const ascii = numVal & 0x7F;
      const ones = countOnes(ascii);
      const oddBit = (ones % 2 === 0) ? 1 : 0;
      const evenBit = (ones % 2 === 0) ? 0 : 1;
      const oddByte = ascii | (oddBit << 7);
      const evenByte = ascii | (evenBit << 7);
      encHtml = `
        <div class="result-grid">
          <div class="result-box"><div class="r-label">输入字符</div><div class="r-val">'${escapeHtml(String.fromCharCode(ascii))}'</div></div>
          <div class="result-box"><div class="r-label">7位 ASCII (Hex)</div><div class="r-val">${toHex(ascii, 2)}H</div></div>
          <div class="result-box"><div class="r-label">二进制（含 1 个数）</div><div class="r-val" style="font-size:14px;">${toBin(ascii, 8)} (${ones}个1)</div></div>
          <div class="result-box"><div class="r-label">加奇校验 (D7=${oddBit})</div><div class="r-val">${toHex(oddByte, 2)}H</div></div>
          <div class="result-box"><div class="r-label">加偶校验 (D7=${evenBit})</div><div class="r-val">${toHex(evenByte, 2)}H</div></div>
        </div>
        <div class="step-box">
          <strong>推导过程：</strong>字符 '${escapeHtml(String.fromCharCode(ascii))}' 的 ASCII 为 <code>${toHex(ascii, 2)}H</code>（${toBin(ascii, 8)}B），低 7 位含 <strong>${ones}</strong> 个 1。<br>
          • 奇校验要求“数据+校验位”1 的总数为奇数 → D7 置 <strong>${oddBit}</strong> → <code>${toBin(oddByte, 8)}B = ${toHex(oddByte, 2)}H</code>。<br>
          • 偶校验要求“数据+校验位”1 的总数为偶数 → D7 置 <strong>${evenBit}</strong> → <code>${toBin(evenByte, 8)}B = ${toHex(evenByte, 2)}H</code>。
        </div>`;
    } else {
      let signMag, onesComp, twosComp, rangeNote;
      if (numVal >= 0 && numVal <= 127) {
        signMag = onesComp = twosComp = numVal & 0xFF;
        rangeNote = "非负数（0~127）在 8 位下原码 = 反码 = 补码。";
      } else if (numVal < 0) {
        const abs = Math.abs(numVal);
        signMag = numVal === -128 ? null : (0x80 | abs);
        onesComp = numVal === -128 ? null : ((~abs) & 0xFF);
        twosComp = (256 + numVal) & 0xFF;
        rangeNote = numVal === -128
          ? "−128 在 8 位字长下无原码和反码，补码规定为 1000 0000B（80H）。"
          : `负数：原码最高位置 1；反码保留符号位其余取反；补码 = 反码 + 1（反查：256 − ${twosComp} = ${abs}）。`;
      } else {
        signMag = onesComp = twosComp = numVal & 0xFF;
        rangeNote = "当前值 >127，按 8 位无符号整数显示二进制。";
      }
      const bcdStr = (numVal >= 0 && numVal <= 255)
        ? String(numVal).split("").map(d => parseInt(d, 10).toString(2).padStart(4, "0")).join(" ")
        : "仅非负数";
      const ones = countOnes(twosComp);
      encHtml = `
        <div class="result-grid">
          <div class="result-box"><div class="r-label">8 位原码</div><div class="r-val" style="font-size:14.5px;">${signMag === null ? "无" : toBin(signMag, 8)}</div></div>
          <div class="result-box"><div class="r-label">8 位反码</div><div class="r-val" style="font-size:14.5px;">${onesComp === null ? "无" : toBin(onesComp, 8)}</div></div>
          <div class="result-box"><div class="r-label">8 位补码 / 十六进制</div><div class="r-val" style="font-size:14.5px;">${toBin(twosComp, 8)}<br>(${toHex(twosComp, 2)}H)</div></div>
          <div class="result-box"><div class="r-label">8421 BCD 码</div><div class="r-val" style="font-size:14.5px;">${bcdStr}</div></div>
        </div>
        <div class="step-box">
          <strong>说明：</strong>${rangeNote}<br>
          • 若把该 8 位字节 <code>${toHex(twosComp, 2)}H</code> 看作数据，共有 <strong>${ones}</strong> 个 1（奇偶标志 P = ${ones % 2}）。
        </div>`;
    }

    // 下半区：8 位加法与 PSW 推导
    const a = parseInt(String(enc.hexA).replace(/0x|h/gi, ""), 16);
    const b = parseInt(String(enc.hexB).replace(/0x|h/gi, ""), 16);
    const cyIn = enc.useAddc ? (enc.cyIn ? 1 : 0) : 0;
    let pswHtml = "";
    if (isNaN(a) || isNaN(b) || a < 0 || a > 255 || b < 0 || b > 255) {
      pswHtml = `<div class="banner banner-warning">请输入合法的两位十六进制数（00 ~ FF）。</div>`;
    } else {
      const fullSum = a + b + cyIn;
      const res = fullSum & 0xFF;
      const cy = fullSum > 0xFF ? 1 : 0;
      const ac = ((a & 0x0F) + (b & 0x0F) + cyIn) > 0x0F ? 1 : 0;
      const c6 = (((a & 0x7F) + (b & 0x7F) + cyIn) > 0x7F) ? 1 : 0;
      const ov = cy ^ c6;
      const onesRes = countOnes(res);
      const pFlag = onesRes % 2 === 1 ? 1 : 0;
      const pswVal = (cy << 7) | (ac << 6) | (ov << 2) | pFlag;
      const sa = a >= 128 ? a - 256 : a;
      const sb = b >= 128 ? b - 256 : b;
      pswHtml = `
        <div class="result-grid">
          <div class="result-box"><div class="r-label">结果 A (Hex / Bin)</div><div class="r-val" style="font-size:15px;">${toHex(res, 2)}H<br>${toBin(res, 8)}</div></div>
          <div class="result-box ${cy ? "flag-on" : "flag-ok"}"><div class="r-label">CY (D7 进位)</div><div class="r-val">${cy}</div></div>
          <div class="result-box ${ac ? "flag-on" : "flag-ok"}"><div class="r-label">AC (D3 半进位)</div><div class="r-val">${ac}</div></div>
          <div class="result-box ${ov ? "flag-on" : "flag-ok"}"><div class="r-label">OV (D2 有符号溢出)</div><div class="r-val">${ov}</div></div>
          <div class="result-box"><div class="r-label">P (D0 奇偶标志)</div><div class="r-val">${pFlag} (${onesRes}个1)</div></div>
          <div class="result-box"><div class="r-label">PSW* (设其余为0)</div><div class="r-val">${toHex(pswVal, 2)}H</div></div>
        </div>
        <div class="step-box">
          <strong>逐位推导（${enc.useAddc ? `ADDC，进入时 CY=${cyIn}` : "ADD"}）：</strong><br>
          • <code>${toHex(a, 2)}H (${toBin(a, 8)}B)</code> + <code>${toHex(b, 2)}H (${toBin(b, 8)}B)</code>${cyIn ? " + 1" : ""} = <code>${cy ? "1 " : ""}${toBin(res, 8)}B (${toHex(res, 2)}H)</code>。<br>
          • <strong>CY = ${cy}</strong>：无符号 ${a} + ${b}${cyIn ? " + 1" : ""} = ${fullSum}${fullSum > 255 ? " ≥ 256，产生第 9 位进位！" : " < 256，无最高位进位。"}<br>
          • <strong>AC = ${ac}</strong>：低 4 位 ${toHex(a & 0xF, 1)}H + ${toHex(b & 0xF, 1)}H${cyIn ? " + 1" : ""} = ${(a & 0xF) + (b & 0xF) + cyIn}${(a & 0xF) + (b & 0xF) + cyIn > 15 ? " ≥ 16，向高半字节进位！" : " < 16，无半进位。"}<br>
          • <strong>OV = ${ov}</strong>：有符号 ${sa} + (${sb})${cyIn ? " + 1" : ""} = ${sa + sb + cyIn}；C7=${cy}, C6=${c6}，C7 ⊕ C6 = <strong>${ov}</strong>${ov ? "（超出 −128~+127，同号相加异号，溢出！）" : "（未溢出）。"}<br>
          • <strong>P = ${pFlag}</strong>：结果 A=${toHex(res, 2)}H 中有 <strong>${onesRes}</strong> 个 1（${pFlag ? "奇数→P=1" : "偶数→P=0"}）。<br>
          <span style="font-size:12px; color:var(--text-muted);">* 注：只有明确假设 F0、RS1、RS0 等其余位全为 0 时，才可写整字节 PSW=${toHex(pswVal, 2)}H。</span>
        </div>`;
    }

    return `
      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">🔢 1A. 8 位原反补码 / 8421 BCD / ASCII 奇偶校验转换器</h3>
        <div class="preset-row">
          <span style="font-size:12.5px; color:var(--text-muted);">课堂/作业预设：</span>
          ${["-5", "-71", "-13", "14", "106", "'4'", "'9'", "'A'"].map(v => `
            <button class="chip" data-enc-preset="${escapeHtml(v)}">${escapeHtml(v)}</button>
          `).join("")}
        </div>
        <div class="calc-form-grid" style="max-width:340px;">
          <div class="field-group">
            <label>输入整数 (-128~255) 或单字符 (如 '4')</label>
            <input id="enc-val-input" class="field-input mono" type="text" value="${escapeHtml(enc.val)}">
          </div>
        </div>
        ${encHtml}
      </div>

      <div class="card">
        <h3 class="card-title">🧮 1B. 8 位十六进制加法与 PSW 标志推导器（教材 P82–83）</h3>
        <div class="preset-row">
          <span style="font-size:12.5px; color:var(--text-muted);">经典例题：</span>
          <button class="chip" data-psw-preset="70,39,0,0">70H + 39H (教材例)</button>
          <button class="chip" data-psw-preset="7F,01,0,0">7FH + 01H (PDF自测Q2)</button>
          <button class="chip" data-psw-preset="2F,01,1,1">2FH + 01H (ADDC, CY=1)</button>
          <button class="chip" data-psw-preset="F0,20,0,0">F0H + 20H (CY=1, OV=0)</button>
        </div>
        <div class="calc-form-grid">
          <div class="field-group">
            <label>操作数 A（十六进制 00–FF）</label>
            <input id="psw-a-input" class="field-input mono" type="text" maxlength="4" value="${escapeHtml(enc.hexA)}">
          </div>
          <div class="field-group">
            <label>操作数 B（十六进制 00–FF）</label>
            <input id="psw-b-input" class="field-input mono" type="text" maxlength="4" value="${escapeHtml(enc.hexB)}">
          </div>
          <div class="field-group">
            <label>指令类型</label>
            <select id="psw-op-select" class="field-select">
              <option value="ADD" ${!enc.useAddc ? "selected" : ""}>ADD（不加进位）</option>
              <option value="ADDC" ${enc.useAddc ? "selected" : ""}>ADDC（带进位加 CY）</option>
            </select>
          </div>
          <div class="field-group">
            <label>进入前 CY 值（仅 ADDC）</label>
            <select id="psw-cy-select" class="field-select" ${!enc.useAddc ? "disabled" : ""}>
              <option value="0" ${!enc.cyIn ? "selected" : ""}>CY = 0</option>
              <option value="1" ${enc.cyIn ? "selected" : ""}>CY = 1</option>
            </select>
          </div>
        </div>
        ${pswHtml}
      </div>`;
  }

  function renderTimerTab(st) {
    const t = st.timer || { which: "T0", fosc: 12, gate: 0, ct: 0, mode: 1, target: 50, unit: "ms" };
    st.timer = t;

    const foscHz = Number(t.fosc) * 1e6;
    const tcyUs = 12 / Number(t.fosc); // 12T 下机器周期（微秒）
    const targetUs = t.unit === "ms" ? Number(t.target) * 1000 : Number(t.target);
    const modMap = { 0: 8192, 1: 65536, 2: 256 };
    const mod = modMap[t.mode] || 65536;
    const maxUs = mod * tcyUs;
    const N = Math.round(targetUs / tcyUs);
    const over = targetUs <= 0 || N <= 0 || N > mod;

    // 计算 TMOD
    const nibble = ((t.gate ? 1 : 0) << 3) | ((t.ct ? 1 : 0) << 2) | (Number(t.mode) & 0x03);
    const tmodVal = t.which === "T1" ? (nibble << 4) : nibble;

    let calcBody = "";
    if (t.ct === 1) {
      calcBody = `<div class="banner banner-info">当前选择了 <strong>C/T = 1（外部计数模式）</strong>：脉冲来自 ${t.which === "T0" ? "P3.4(T0)" : "P3.5(T1)"} 引脚下降沿，不能再用晶振频率直接换算时间！若要计 N 个外部脉冲，初值仍为 <code>${mod} − N</code>。</div>`;
    } else if (over) {
      const kMin = N > 0 ? Math.ceil(N / mod) : 1;
      const suggestStepUs = targetUs > 0 ? (targetUs / kMin) : 0;
      calcBody = `
        <div class="banner banner-danger">
          <div>
            <strong>⚠️ 超出单次定时上限！</strong> 方式 ${t.mode}（模数 ${mod}）在 ${t.fosc}MHz 下单次最多定时 <strong>${(maxUs / (t.unit === "ms" ? 1000 : 1)).toFixed(3)} ${t.unit}</strong>。
            你需要的计数 <code>N = ${N}</code> &gt; ${mod}，<strong>不能直接装负初值！</strong><br>
            建议方案：改用方式 1，或拆分为至少 <strong>${kMin} 次</strong>定时中断软计数（每次约 ${(suggestStepUs / (t.unit === "ms" ? 1000 : 1)).toFixed(2)} ${t.unit}）。
          </div>
        </div>`;
    } else {
      const X = mod - N;
      let th, tl, splitNote;
      if (t.mode === 0) {
        th = (X >> 5) & 0xFF;
        tl = X & 0x1F;
        splitNote = `方式 0（13 位）特殊拆分：TH = X ÷ 32 的商 = ${X} ÷ 32 = ${th} (0x${toHex(th, 2)})；TL 仅低 5 位 = X mod 32 = ${tl} (0x${toHex(tl, 2)})！`;
      } else if (t.mode === 1) {
        th = (X >> 8) & 0xFF;
        tl = X & 0xFF;
        splitNote = `方式 1（16 位）：TH = X ÷ 256 = ${th} (0x${toHex(th, 2)})；TL = X mod 256 = ${tl} (0x${toHex(tl, 2)})。溢出不自动重装，须在 ISR 内重装！`;
      } else {
        th = X & 0xFF;
        tl = X & 0xFF;
        splitNote = `方式 2（8 位自动重装）：TH 存重装值，TL 计数，首轮也定时相同时间时 TH = TL = 256 − N = 0x${toHex(th, 2)}。`;
      }
      const xHex = toHex(X, t.mode === 2 ? 2 : 4);
      const tIntNum = t.which === "T0" ? 1 : 3;
      const tn = t.which === "T0" ? "0" : "1";
      const mask = t.which === "T0" ? "0xF0" : "0x0F";
      const code = `#include <reg51.h>

void ${t.which.toLowerCase()}_init(void) {
  TMOD = (TMOD & ${mask}) | 0x${toHex(tmodVal, 2)}; // ${t.which} 方式 ${t.mode}, GATE=${t.gate}, C/T=0
  TH${tn} = 0x${toHex(th, 2)};
  TL${tn} = 0x${toHex(tl, 2)};
  TF${tn} = 0;
  ET${tn} = 1;
  EA  = 1;
  TR${tn} = 1;
}

void ${t.which.toLowerCase()}_isr(void) interrupt ${tIntNum} {
${t.mode === 2 ? "  // 方式 2 硬件自动重装，无需重写 TH/TL！" : `  TH${tn} = 0x${toHex(th, 2)};\n  TL${tn} = 0x${toHex(tl, 2)}; // 方式 ${t.mode} 必须软件重装`}
  // 在此处添加定时到达后的操作
}`;
      calcBody = `
        <div class="result-grid">
          <div class="result-box"><div class="r-label">机器周期 Tcy</div><div class="r-val">${tcyUs.toFixed(3)} μs</div></div>
          <div class="result-box"><div class="r-label">单次最大定时</div><div class="r-val">${t.unit === "ms" ? (maxUs / 1000).toFixed(3) + " ms" : maxUs.toFixed(1) + " μs"}</div></div>
          <div class="result-box"><div class="r-label">所需计数值 N</div><div class="r-val">${N}</div></div>
          <div class="result-box"><div class="r-label">初值 X (${mod}−N)</div><div class="r-val">${X} (${xHex}H)</div></div>
          <div class="result-box flag-ok"><div class="r-label">TH${tn} / TL${tn}</div><div class="r-val">0x${toHex(th, 2)} / 0x${toHex(tl, 2)}</div></div>
          <div class="result-box"><div class="r-label">TMOD 控制字</div><div class="r-val">0x${toHex(tmodVal, 2)}</div></div>
        </div>
        <div class="step-box">
          <strong>手算步骤（经典 12T）：</strong><br>
          ① 节拍 Tcy = 12 ÷ ${t.fosc}MHz = ${tcyUs.toFixed(3)} μs；所需计数值 N = ${targetUs} μs ÷ ${tcyUs.toFixed(3)} μs ≈ <strong>${N}</strong>。<br>
          ② 初值 X = ${mod} − ${N} = <strong>${X}</strong> = <code>${xHex}H</code>。<br>
          ③ ${splitNote}<br>
          ④ TMOD（GATE|C/T|M1|M0）= <code>${toBin(tmodVal, 8)}B</code> = <code>0x${toHex(tmodVal, 2)}</code>。
        </div>
        <div class="code-block-dark">
          <button class="btn btn-outline btn-sm" style="position:absolute; right:10px; top:10px; color:#e2e8f0; background:#1e293b; border-color:#475569;" data-copy-code="${escapeHtml(code)}">📋 复制代码</button>
          <pre>${escapeHtml(code)}</pre>
        </div>`;
    }

    return `
      <div class="card">
        <h3 class="card-title">⏱️ 定时器初值 & TMOD 控制字计算器（第 7 章 P185–190）</h3>
        <div class="preset-row">
          <span style="font-size:12.5px; color:var(--text-muted);">作业/真题预设：</span>
          <button class="chip" data-tm-preset="T0,12,0,0,1,1,ms">1ms (重点测试Q13)</button>
          <button class="chip" data-tm-preset="T0,12,0,0,1,10,ms">10ms (习题7.5)</button>
          <button class="chip" data-tm-preset="T0,12,0,0,1,40,ms">40ms (习题7.8)</button>
          <button class="chip" data-tm-preset="T0,12,0,0,1,50,ms">50ms (习题7.7/PDF例)</button>
          <button class="chip" data-tm-preset="T0,12,0,0,2,250,us">250μs 方式2</button>
          <button class="chip" data-tm-preset="T0,12,0,0,2,300,us">300μs 方式2超限</button>
          <button class="chip" data-tm-preset="T1,12,1,0,1,10,ms">T1方式1+GATE=1 (TMOD=0x90)</button>
        </div>
        <div class="calc-form-grid">
          <div class="field-group">
            <label>定时器</label>
            <select id="tm-which" class="field-select">
              <option value="T0" ${t.which === "T0" ? "selected" : ""}>T0（低 4 位）</option>
              <option value="T1" ${t.which === "T1" ? "selected" : ""}>T1（高 4 位）</option>
            </select>
          </div>
          <div class="field-group">
            <label>晶振频率 fosc</label>
            <select id="tm-fosc" class="field-select">
              ${[12, 11.0592, 6, 24].map(f => `<option value="${f}" ${Number(t.fosc) === f ? "selected" : ""}>${f} MHz</option>`).join("")}
            </select>
          </div>
          <div class="field-group">
            <label>工作方式</label>
            <select id="tm-mode" class="field-select">
              <option value="0" ${Number(t.mode) === 0 ? "selected" : ""}>方式 0（13 位 / 8192）</option>
              <option value="1" ${Number(t.mode) === 1 ? "selected" : ""}>方式 1（16 位 / 65536）</option>
              <option value="2" ${Number(t.mode) === 2 ? "selected" : ""}>方式 2（8 位自动重装 / 256）</option>
            </select>
          </div>
          <div class="field-group">
            <label>GATE / C/T</label>
            <div style="display:flex; gap:6px;">
              <select id="tm-gate" class="field-select" style="flex:1;">
                <option value="0" ${!t.gate ? "selected" : ""}>GATE=0</option>
                <option value="1" ${t.gate ? "selected" : ""}>GATE=1</option>
              </select>
              <select id="tm-ct" class="field-select" style="flex:1;">
                <option value="0" ${!t.ct ? "selected" : ""}>定时(0)</option>
                <option value="1" ${t.ct ? "selected" : ""}>计数(1)</option>
              </select>
            </div>
          </div>
          <div class="field-group">
            <label>目标定时时间</label>
            <div style="display:flex; gap:6px;">
              <input id="tm-target" class="field-input mono" type="number" min="0.1" step="any" value="${t.target}" style="flex:1; min-width:80px;">
              <select id="tm-unit" class="field-select" style="width:74px;">
                <option value="ms" ${t.unit === "ms" ? "selected" : ""}>ms</option>
                <option value="us" ${t.unit === "us" ? "selected" : ""}>μs</option>
              </select>
            </div>
          </div>
        </div>
        ${calcBody}
      </div>`;
  }

  function renderUartTab(st) {
    const u = st.uart || { dir: "baud2th", fosc: 11.0592, mode: 1, smod: 0, baud: 9600, th1: "FD" };
    st.uart = u;

    const foscHz = Number(u.fosc) * 1e6;
    const smodMul = u.smod ? 2 : 1;
    let body = "";

    if (u.mode === 0) {
      const actualBaud = foscHz / 12;
      body = `
        <div class="result-grid">
          <div class="result-box"><div class="r-label">帧结构</div><div class="r-val" style="font-size:15px;">同步 8 位</div></div>
          <div class="result-box"><div class="r-label">固定波特率 (fosc/12)</div><div class="r-val">${actualBaud.toFixed(0)} Bd</div></div>
          <div class="result-box"><div class="r-label">SCON</div><div class="r-val">0x00 / 0x10</div></div>
        </div>
        <div class="step-box">方式 0 是<strong>同步移位寄存器方式</strong>（无起始位、无停止位），固定波特率 = <code>fosc / 12</code> = ${u.fosc}MHz ÷ 12 = <strong>${actualBaud.toFixed(0)} Bd</strong>，不受 T1 和 SMOD 影响！</div>`;
    } else if (u.mode === 2) {
      const actualBaud = (smodMul / 64) * foscHz;
      const charRate = actualBaud / 11;
      body = `
        <div class="result-grid">
          <div class="result-box"><div class="r-label">帧结构</div><div class="r-val" style="font-size:15px;">异步 11 位</div></div>
          <div class="result-box"><div class="r-label">固定波特率</div><div class="r-val">${actualBaud.toFixed(0)} Bd</div></div>
          <div class="result-box"><div class="r-label">最大字符率 (÷11)</div><div class="r-val">${charRate.toFixed(1)} 字符/s</div></div>
          <div class="result-box"><div class="r-label">SCON (SM0:SM1=10)</div><div class="r-val">0x80 / 0x90</div></div>
        </div>
        <div class="step-box">方式 2 为异步 11 位（1 起始 + 8 数据 + 第 9 位 + 1 停止），波特率 = <code>(2^${u.smod} / 64) × ${u.fosc}MHz</code> = <strong>${actualBaud.toFixed(0)} Bd</strong>（不受 T1 影响，仅随 SMOD 翻倍）。</div>`;
    } else {
      const frameBits = u.mode === 1 ? 10 : 11;
      const sconVal = u.mode === 1 ? "0x50" : "0xD0";
      let th1Val, stepDesc;
      if (u.dir === "baud2th") {
        const diff = (foscHz * smodMul) / (12 * 32 * Number(u.baud));
        th1Val = Math.max(0, Math.min(255, Math.round(256 - diff)));
        stepDesc = `反推：256 − TH1 = (${u.fosc}MHz × 2^${u.smod}) ÷ (12 × 32 × ${u.baud}) = <strong>${diff.toFixed(2)}</strong> → 取整 <strong>${256 - th1Val}</strong> → TH1 = 256 − ${256 - th1Val} = <strong>${th1Val} (0x${toHex(th1Val, 2)})</strong>。`;
      } else {
        const parsed = parseInt(String(u.th1).replace(/0x|h/gi, ""), 16);
        th1Val = isNaN(parsed) ? 0xFD : Math.max(0, Math.min(255, parsed));
        stepDesc = `正算：给定 TH1 = 0x${toHex(th1Val, 2)} (${th1Val})，则 256 − TH1 = <strong>${256 - th1Val}</strong>。`;
      }
      const denom = 256 - th1Val;
      const overflowRate = denom > 0 ? foscHz / (12 * denom) : 0;
      const actualBaud = (smodMul / 32) * overflowRate;
      const errPct = u.dir === "baud2th" && Number(u.baud) > 0
        ? Math.abs(actualBaud - Number(u.baud)) / Number(u.baud) * 100
        : 0;
      const charRate = actualBaud / frameBits;
      const frameMs = frameBits / actualBaud * 1000;
      const code = `#include <reg51.h>

void uart_init(void) {
  SCON = ${sconVal};                 // 方式 ${u.mode}, REN=1 允许接收
  ${u.smod ? "PCON |= 0x80;                // SMOD=1 (波特率×2)" : "PCON &= 0x7F;                // SMOD=0"}
  TMOD = (TMOD & 0x0F) | 0x20; // T1 方式 2 自动重装
  TH1 = 0x${toHex(th1Val, 2)}; TL1 = 0x${toHex(th1Val, 2)};
  ET1 = 0; TR1 = 1;            // 作波特率发生器通常不开 ET1
}`;
      body = `
        <div class="result-grid">
          <div class="result-box"><div class="r-label">帧结构</div><div class="r-val" style="font-size:15px;">异步 ${frameBits} 位</div></div>
          <div class="result-box flag-ok"><div class="r-label">TH1 = TL1</div><div class="r-val">0x${toHex(th1Val, 2)} (${th1Val})</div></div>
          <div class="result-box"><div class="r-label">实际波特率</div><div class="r-val">${actualBaud.toFixed(1)} Bd</div></div>
          <div class="result-box ${errPct > 2 ? "flag-on" : "flag-ok"}"><div class="r-label">误差率</div><div class="r-val">${u.dir === "baud2th" ? errPct.toFixed(2) + "%" : "—"}</div></div>
          <div class="result-box"><div class="r-label">最大字符率</div><div class="r-val">${charRate.toFixed(0)} 字符/s</div></div>
          <div class="result-box"><div class="r-label">单帧耗时</div><div class="r-val">${frameMs.toFixed(3)} ms</div></div>
        </div>
        <div class="step-box">
          <strong>推导过程（T1 方式 2 自动重装，12T）：</strong><br>
          ① ${stepDesc}<br>
          ② T1 溢出率 = ${foscHz.toLocaleString()} ÷ (12 × ${denom}) = <strong>${overflowRate.toFixed(1)} 次/s</strong>。<br>
          ③ 串口波特率 = (2^${u.smod} ÷ 32) × 溢出率 = <strong>${actualBaud.toFixed(1)} Bd</strong>。<br>
          ④ 方式 ${u.mode} 每帧 <strong>${frameBits} 位</strong>，连续传输最多约 <strong>${charRate.toFixed(0)} 字符/秒</strong>（不是 ${actualBaud.toFixed(0)} 字符/秒！），单帧 ${frameMs.toFixed(3)} ms。
        </div>
        <div class="code-block-dark">
          <button class="btn btn-outline btn-sm" style="position:absolute; right:10px; top:10px; color:#e2e8f0; background:#1e293b; border-color:#475569;" data-copy-code="${escapeHtml(code)}">📋 复制代码</button>
          <pre>${escapeHtml(code)}</pre>
        </div>`;
    }

    return `
      <div class="card">
        <h3 class="card-title">📡 串口波特率双向计算器（第 8 章 P208–220）</h3>
        <div class="preset-row">
          <span style="font-size:12.5px; color:var(--text-muted);">高频预设：</span>
          <button class="chip" data-ua-preset="baud2th,11.0592,1,0,9600,FD">11.0592M/9600 (FDH)</button>
          <button class="chip" data-ua-preset="th2baud,11.0592,1,1,9600,FD">SMOD=1 翻倍 (19200)</button>
          <button class="chip" data-ua-preset="baud2th,11.0592,1,0,4800,FA">习题8.8 (4800→FAH)</button>
          <button class="chip" data-ua-preset="baud2th,11.0592,1,0,2400,F4">习题8.9 (2400→F4H)</button>
          <button class="chip" data-ua-preset="baud2th,12,1,0,1200,E6">重点测试Q14 (12M/1200→E6H)</button>
          <button class="chip" data-ua-preset="baud2th,12,0,0,9600,FD">方式0 (fosc/12)</button>
          <button class="chip" data-ua-preset="baud2th,11.0592,2,0,9600,FD">方式2 (fosc/64)</button>
        </div>
        <div class="calc-form-grid">
          <div class="field-group">
            <label>计算方向</label>
            <select id="ua-dir" class="field-select">
              <option value="baud2th" ${u.dir === "baud2th" ? "selected" : ""}>由波特率反推 TH1</option>
              <option value="th2baud" ${u.dir === "th2baud" ? "selected" : ""}>由 TH1 正算波特率</option>
            </select>
          </div>
          <div class="field-group">
            <label>晶振频率 fosc</label>
            <select id="ua-fosc" class="field-select">
              <option value="11.0592" ${Number(u.fosc) === 11.0592 ? "selected" : ""}>11.0592 MHz</option>
              <option value="12" ${Number(u.fosc) === 12 ? "selected" : ""}>12 MHz</option>
            </select>
          </div>
          <div class="field-group">
            <label>串口工作方式（SCON）</label>
            <select id="ua-mode" class="field-select">
              <option value="0" ${Number(u.mode) === 0 ? "selected" : ""}>方式 0（同步 8 位）</option>
              <option value="1" ${Number(u.mode) === 1 ? "selected" : ""}>方式 1（异步 10 位）</option>
              <option value="2" ${Number(u.mode) === 2 ? "selected" : ""}>方式 2（异步 11 位）</option>
              <option value="3" ${Number(u.mode) === 3 ? "selected" : ""}>方式 3（异步 11 位）</option>
            </select>
          </div>
          <div class="field-group">
            <label>SMOD（PCON.7）</label>
            <select id="ua-smod" class="field-select">
              <option value="0" ${!u.smod ? "selected" : ""}>SMOD = 0（×1）</option>
              <option value="1" ${u.smod ? "selected" : ""}>SMOD = 1（×2 加倍）</option>
            </select>
          </div>
          ${u.dir === "baud2th" ? `
            <div class="field-group">
              <label>目标波特率 (Bd)</label>
              <select id="ua-baud" class="field-select">
                ${[1200, 2400, 4800, 9600, 19200].map(b => `<option value="${b}" ${Number(u.baud) === b ? "selected" : ""}>${b}</option>`).join("")}
              </select>
            </div>` : `
            <div class="field-group">
              <label>TH1 初值（Hex）</label>
              <input id="ua-th1" class="field-input mono" type="text" maxlength="4" value="${escapeHtml(u.th1)}">
            </div>`}
        </div>
        ${body}
      </div>`;
  }

  function renderMemTab(st) {
    const m = st.mem || { start: "8000", kb: 2 };
    st.mem = m;
    const startVal = parseInt(String(m.start).replace(/0x|h/gi, ""), 16);
    const kb = Number(m.kb) || 2;
    const capBytes = kb * 1024;
    const addrBits = Math.round(Math.log2(capBytes));
    let body = "";

    if (isNaN(startVal) || startVal < 0 || startVal > 0xFFFF) {
      body = `<div class="banner banner-warning">请输入合法的 16 位起始地址（0000 – FFFF）。</div>`;
    } else {
      const endVal = startVal + capBytes - 1;
      const overflow = endVal > 0xFFFF;
      const aligned = (startVal % capBytes) === 0;
      const bitsHtml = Array.from({ length: 16 }, (_, idx) => {
        const bit = 15 - idx;
        const isChipAddr = bit < addrBits;
        const val = (startVal >> bit) & 1;
        return `<div class="bit-cell ${isChipAddr ? "bit-addr" : "bit-cs"}">
          <span class="b-idx">A${bit}</span>
          <span class="b-name">${isChipAddr ? "X" : val}</span>
          <span class="b-desc">${isChipAddr ? "片内" : "译码"}</span>
        </div>`;
      }).join("");
      const highBitsStr = ((startVal >> addrBits) & ((1 << (16 - addrBits)) - 1)).toString(2).padStart(16 - addrBits, "0");

      body = `
        ${overflow ? `<div class="banner banner-danger">⚠️ 末地址超出 64KB（FFFFH）寻址空间，请调小起始地址或容量！</div>` : ""}
        ${!aligned ? `<div class="banner banner-warning">提示：当前起始地址 <code>${toHex(startVal, 4)}H</code> 未按容量边界对齐（<code>${kb}KB</code> 建议为 <code>${toHex(capBytes, 4)}H</code> 的整数倍），完全译码高位可能出现跨越。</div>` : ""}
        <div class="result-grid">
          <div class="result-box"><div class="r-label">容量（字节 / Hex）</div><div class="r-val" style="font-size:15px;">${capBytes} B (${toHex(capBytes, 4)}H)</div></div>
          <div class="result-box"><div class="r-label">内部偏移范围</div><div class="r-val" style="font-size:15px;">0000H–${toHex(capBytes - 1, 4)}H</div></div>
          <div class="result-box flag-ok"><div class="r-label">末地址（含减 1）</div><div class="r-val">${toHex(endVal, 4)}H</div></div>
          <div class="result-box"><div class="r-label">片内地址线</div><div class="r-val" style="font-size:15px;">A0–A${addrBits - 1} (${addrBits}根)</div></div>
        </div>
        <div style="margin-top:12px;">
          <div style="font-size:13px; font-weight:700;">16 位地址线分配图（橙色 = 固定高位译码，青色 = 片内地址线 X）</div>
          <div class="bit-strip-16">${bitsHtml}</div>
        </div>
        <div class="step-box">
          <strong>计算与核查：</strong><br>
          ① ${kb} KB = ${kb} × 1024 = <strong>${capBytes}</strong> 字节 = <code>${toHex(capBytes, 4)}H</code>。<br>
          ② 末地址 = 首地址 + 容量 − 1 = <code>${toHex(startVal, 4)}H + ${toHex(capBytes, 4)}H − 1</code> = <strong><code>${toHex(endVal, 4)}H</code></strong>。<br>
          ③ 核查：(<code>${toHex(endVal, 4)}H − ${toHex(startVal, 4)}H</code>) + 1 = <code>${toHex(capBytes, 4)}H</code>（<code>${toHex((endVal + 1) & 0xFFFF, 4)}H</code> 是下一块的起点，不是本块最后一格！）。<br>
          ④ 完全译码时高位 <code>A15–A${addrBits}</code> 固定为 <strong><code>${highBitsStr}B</code></strong>。
        </div>`;
    }

    return `
      <div class="card">
        <h3 class="card-title">🧩 存储器地址范围与片选译码计算器（第 9 章 P237）</h3>
        <div class="preset-row">
          <span style="font-size:12.5px; color:var(--text-muted);">教材/自测预设：</span>
          <button class="chip" data-mem-preset="8000,2">8000H + 2KB (PDF自拟例)</button>
          <button class="chip" data-mem-preset="4000,4">4000H + 4KB (末页自测Q8)</button>
          <button class="chip" data-mem-preset="A000,8">A000H + 8KB (综合大题4)</button>
          <button class="chip" data-mem-preset="2000,8">2000H + 8KB</button>
          <button class="chip" data-mem-preset="0000,16">0000H + 16KB</button>
        </div>
        <div class="calc-form-grid" style="max-width:460px;">
          <div class="field-group">
            <label>起始地址（16 位 Hex）</label>
            <input id="mem-start" class="field-input mono" type="text" maxlength="6" value="${escapeHtml(m.start)}">
          </div>
          <div class="field-group">
            <label>芯片容量</label>
            <select id="mem-kb" class="field-select">
              ${[1, 2, 4, 8, 16, 32].map(k => `<option value="${k}" ${kb === k ? "selected" : ""}>${k} KB (${k * 1024} B)</option>`).join("")}
            </select>
          </div>
        </div>
        ${body}
      </div>`;
  }

  const SEG_DIGITS = {
    "0": 0x3F, "1": 0x06, "2": 0x5B, "3": 0x4F,
    "4": 0x66, "5": 0x6D, "6": 0x7D, "7": 0x07,
    "8": 0x7F, "9": 0x6F, "A": 0x77, "B": 0x7C,
    "C": 0x39, "D": 0x5E, "E": 0x79, "F": 0x71,
    "全亮": 0xFF, "全灭": 0x00
  };

  function renderSegTab(st) {
    const seg = st.seg || { mask: 0x06, type: "cc" }; // mask 按共阴极 bit0=a .. bit7=dp 存储
    st.seg = seg;
    const isCC = seg.type === "cc";
    const outByte = isCC ? (seg.mask & 0xFF) : ((~seg.mask) & 0xFF);
    const bitNames = ["dp", "g", "f", "e", "d", "c", "b", "a"];
    const segPolys = [
      { bit: 0, pts: "36,20 44,12 104,12 112,20 104,28 44,28", lbl: "a", lx: 74, ly: 23 },
      { bit: 1, pts: "114,22 122,30 116,90 108,98 100,90 106,30", lbl: "b", lx: 111, ly: 63 },
      { bit: 2, pts: "106,104 114,112 108,172 100,180 92,172 98,112", lbl: "c", lx: 103, ly: 145 },
      { bit: 3, pts: "20,182 28,174 88,174 96,182 88,190 28,190", lbl: "d", lx: 58, ly: 185 },
      { bit: 4, pts: "26,104 34,112 28,172 20,180 12,172 18,112", lbl: "e", lx: 23, ly: 145 },
      { bit: 5, pts: "34,22 42,30 36,90 28,98 20,90 26,30", lbl: "f", lx: 31, ly: 63 },
      { bit: 6, pts: "30,101 38,93 96,93 104,101 96,109 38,109", lbl: "g", lx: 67, ly: 104 }
    ];

    const tableRows = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].map(d => {
      const cc = SEG_DIGITS[d];
      const ca = (~cc) & 0xFF;
      return `<td><strong>${d}</strong><br><span class="mono" style="color:var(--primary);">0x${toHex(cc, 2)}</span><br><span class="mono" style="color:var(--warning); font-size:11px;">0x${toHex(ca, 2)}</span></td>`;
    }).join("");

    return `
      <div class="card">
        <h3 class="card-title">
          <span>💡 交互式七段数码管段码生成器（bit0=a … bit7=dp）</span>
          <div class="filter-group">
            <button class="chip ${isCC ? "active" : ""}" data-seg-type="cc">共阴极（1亮）</button>
            <button class="chip ${!isCC ? "active" : ""}" data-seg-type="ca">共阳极（0亮）</button>
          </div>
        </h3>
        <div class="seg-panel">
          <div class="seg-svg-box">
            <svg width="160" height="205" viewBox="0 0 160 205" xmlns="http://www.w3.org/2000/svg">
              ${segPolys.map(p => {
                const on = !!((seg.mask >> p.bit) & 1);
                return `<polygon class="seg-poly ${on ? "on" : ""}" data-seg-bit="${p.bit}" points="${p.pts}" />
                        <text x="${p.lx}" y="${p.ly}" text-anchor="middle" font-size="11" fill="${on ? "#fff" : "#64748b"}" font-weight="700" pointer-events="none">${p.lbl}</text>`;
              }).join("")}
              <circle class="seg-poly ${(seg.mask & 0x80) ? "on" : ""}" data-seg-bit="7" cx="132" cy="181" r="10" />
              <text x="132" y="199" text-anchor="middle" font-size="10" fill="#94a3b8" pointer-events="none">dp</text>
            </svg>
            <div style="text-align:center; font-size:11.5px; color:#94a3b8; margin-top:4px;">点击任意段切换亮 / 灭</div>
          </div>

          <div style="flex:1; min-width:260px;">
            <div class="result-grid">
              <div class="result-box flag-ok"><div class="r-label">${isCC ? "共阴极段码" : "共阳极段码"}</div><div class="r-val">0x${toHex(outByte, 2)} (${toHex(outByte, 2)}H)</div></div>
              <div class="result-box"><div class="r-label">对应另一极性</div><div class="r-val">0x${toHex((~outByte) & 0xFF, 2)}</div></div>
            </div>
            <div class="bit-strip">
              ${bitNames.map((nm, idx) => {
                const bIdx = 7 - idx;
                const val = (outByte >> bIdx) & 1;
                return `<div class="bit-cell ${(seg.mask >> bIdx) & 1 ? "bit-addr" : ""}">
                  <span class="b-idx">D${bIdx}</span>
                  <span class="b-name">${nm}</span>
                  <span class="b-desc" style="font-size:13px; font-weight:800;">${val}</span>
                </div>`;
              }).join("")}
            </div>
            <div style="margin-top:12px; font-size:12.5px; font-weight:700; color:var(--text-muted);">快捷显示数字 / 字符：</div>
            <div class="seg-key-grid">
              ${Object.keys(SEG_DIGITS).map(k => `<button class="chip" style="text-align:center; padding:5px 0;" data-seg-digit="${k}">${k}</button>`).join("")}
            </div>
          </div>
        </div>

        <div style="margin-top:16px;">
          <div style="font-size:13px; font-weight:700; margin-bottom:6px;">常用 0–9 段码对照速查（第 1 行共阴极，第 2 行共阳极）</div>
          <div class="table-wrap">
            <table class="data-table" style="text-align:center;">
              <tr>${tableRows}</tr>
            </table>
          </div>
          <div class="code-block-dark" style="font-size:12.5px;">
<pre>unsigned char code cc_tab[10] = {0x3F,0x06,0x5B,0x4F,0x66,0x6D,0x7D,0x07,0x7F,0x6F}; // 共阴极 0~9
unsigned char code ca_tab[10] = {0xC0,0xF9,0xA4,0xB0,0x99,0x92,0x82,0xF8,0x80,0x90}; // 共阳极 0~9</pre>
          </div>
        </div>
      </div>`;
  }

  function render(container, ctx) {
    const { state, saveState, showToast } = ctx;
    const st = state.calc || { tab: "enc" };
    state.calc = st;

    const tabs = [
      ["enc", "🔢 编码与 PSW 推导"],
      ["timer", "⏱️ 定时器初值 & TMOD"],
      ["uart", "📡 串口波特率计算"],
      ["mem", "🧩 存储器片选范围"],
      ["seg", "💡 数码管段码生成器"]
    ];

    let inner = "";
    if (st.tab === "enc") inner = renderEncodingTab(st);
    else if (st.tab === "timer") inner = renderTimerTab(st);
    else if (st.tab === "uart") inner = renderUartTab(st);
    else if (st.tab === "mem") inner = renderMemTab(st);
    else inner = renderSegTab(st);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h2>⚡ 硬件计算实验室（5 合 1 实时验算）</h2>
          <p>覆盖全部计算题型：原反补/BCD/ASCII/PSW、定时器初值、波特率双向反推、地址范围与数码管段码</p>
        </div>
        <span class="tag tag-p1">纯本地实时计算 · 带完整手算步骤</span>
      </div>
      <div class="tabs-bar">
        ${tabs.map(([id, lbl]) => `<button class="tab-btn ${st.tab === id ? "active" : ""}" data-calc-tab="${id}">${lbl}</button>`).join("")}
      </div>
      ${inner}`;

    // Tab 切换
    container.querySelectorAll("[data-calc-tab]").forEach(b => {
      b.addEventListener("click", () => {
        st.tab = b.dataset.calcTab;
        saveState();
        render(container, ctx);
      });
    });

    // 复制代码
    container.querySelectorAll("[data-copy-code]").forEach(b => {
      b.addEventListener("click", () => {
        const txt = b.dataset.copyCode;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => showToast("已复制 C51 初始化代码！"));
        } else {
          showToast("请手动选中代码复制");
        }
      });
    });

    // 编码与 PSW 事件
    const encVal = container.querySelector("#enc-val-input");
    if (encVal) {
      encVal.addEventListener("change", () => { st.enc.val = encVal.value; saveState(); render(container, ctx); });
    }
    container.querySelectorAll("[data-enc-preset]").forEach(b => {
      b.addEventListener("click", () => { st.enc.val = b.dataset.encPreset; saveState(); render(container, ctx); });
    });
    const pswA = container.querySelector("#psw-a-input");
    const pswB = container.querySelector("#psw-b-input");
    const pswOp = container.querySelector("#psw-op-select");
    const pswCy = container.querySelector("#psw-cy-select");
    if (pswA) pswA.addEventListener("change", () => { st.enc.hexA = pswA.value; saveState(); render(container, ctx); });
    if (pswB) pswB.addEventListener("change", () => { st.enc.hexB = pswB.value; saveState(); render(container, ctx); });
    if (pswOp) pswOp.addEventListener("change", () => { st.enc.useAddc = pswOp.value === "ADDC"; saveState(); render(container, ctx); });
    if (pswCy) pswCy.addEventListener("change", () => { st.enc.cyIn = Number(pswCy.value); saveState(); render(container, ctx); });
    container.querySelectorAll("[data-psw-preset]").forEach(b => {
      b.addEventListener("click", () => {
        const [a, bb, addc, cy] = b.dataset.pswPreset.split(",");
        st.enc.hexA = a; st.enc.hexB = bb; st.enc.useAddc = addc === "1"; st.enc.cyIn = Number(cy);
        saveState(); render(container, ctx);
      });
    });

    // 定时器事件
    const bindTm = (id, key, isNum) => {
      const el = container.querySelector(id);
      if (el) el.addEventListener("change", () => { st.timer[key] = isNum ? Number(el.value) : el.value; saveState(); render(container, ctx); });
    };
    bindTm("#tm-which", "which", false);
    bindTm("#tm-fosc", "fosc", true);
    bindTm("#tm-mode", "mode", true);
    bindTm("#tm-gate", "gate", true);
    bindTm("#tm-ct", "ct", true);
    bindTm("#tm-target", "target", true);
    bindTm("#tm-unit", "unit", false);
    container.querySelectorAll("[data-tm-preset]").forEach(b => {
      b.addEventListener("click", () => {
        const [which, fosc, gate, ct, mode, target, unit] = b.dataset.tmPreset.split(",");
        st.timer = { which, fosc: Number(fosc), gate: Number(gate), ct: Number(ct), mode: Number(mode), target: Number(target), unit };
        saveState(); render(container, ctx);
      });
    });

    // 串口事件
    const bindUa = (id, key, isNum) => {
      const el = container.querySelector(id);
      if (el) el.addEventListener("change", () => { st.uart[key] = isNum ? Number(el.value) : el.value; saveState(); render(container, ctx); });
    };
    bindUa("#ua-dir", "dir", false);
    bindUa("#ua-fosc", "fosc", true);
    bindUa("#ua-mode", "mode", true);
    bindUa("#ua-smod", "smod", true);
    bindUa("#ua-baud", "baud", true);
    bindUa("#ua-th1", "th1", false);
    container.querySelectorAll("[data-ua-preset]").forEach(b => {
      b.addEventListener("click", () => {
        const [dir, fosc, mode, smod, baud, th1] = b.dataset.uaPreset.split(",");
        st.uart = { dir, fosc: Number(fosc), mode: Number(mode), smod: Number(smod), baud: Number(baud), th1 };
        saveState(); render(container, ctx);
      });
    });

    // 存储器事件
    const memStart = container.querySelector("#mem-start");
    const memKb = container.querySelector("#mem-kb");
    if (memStart) memStart.addEventListener("change", () => { st.mem.start = memStart.value; saveState(); render(container, ctx); });
    if (memKb) memKb.addEventListener("change", () => { st.mem.kb = Number(memKb.value); saveState(); render(container, ctx); });
    container.querySelectorAll("[data-mem-preset]").forEach(b => {
      b.addEventListener("click", () => {
        const [start, kb] = b.dataset.memPreset.split(",");
        st.mem = { start, kb: Number(kb) };
        saveState(); render(container, ctx);
      });
    });

    // 数码管事件
    container.querySelectorAll("[data-seg-type]").forEach(b => {
      b.addEventListener("click", () => { st.seg.type = b.dataset.segType; saveState(); render(container, ctx); });
    });
    container.querySelectorAll("[data-seg-bit]").forEach(el => {
      el.addEventListener("click", () => {
        const bit = Number(el.dataset.segBit);
        st.seg.mask ^= (1 << bit);
        saveState(); render(container, ctx);
      });
    });
    container.querySelectorAll("[data-seg-digit]").forEach(b => {
      b.addEventListener("click", () => {
        st.seg.mask = SEG_DIGITS[b.dataset.segDigit];
        saveState(); render(container, ctx);
      });
    });
  }

  window.MCU51Review.CalcLab = { render };
})();
