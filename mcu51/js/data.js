window.MCU51Review = window.MCU51Review || {};

window.MCU51Review.DATA = {
  meta: {
    title: "51 单片机原理与应用 · 期末复习冲刺站",
    examScope: "第 1–10 章（第 2 章跳过 · 第 10 章略讲 · 课堂按开卷复习）",
    lastUpdated: "2026-12-30",
    notice: "考试日期可能到 1 月份，如有补充范围老师会在易班通知；开卷不等同于允许带手机，请以正式通知为准。"
  },

  // 8 条录音转写 & 资料勘误避坑清单
  audioCorrections: [
    {
      id: "corr-1",
      tag: "第 1 章 · P18–20",
      time: "录音 00:00",
      wrongText: "语音转写识别为“返股的计算”",
      correctText: "原码、反码、补码的计算",
      note: "重点练负数补码（符号位不变其余取反加 1）与有符号加法溢出判别，重做 P23 第 9/10/11/14/15 题。"
    },
    {
      id: "corr-2",
      tag: "第 1 章 · P21 表1-5",
      time: "录音 00:50",
      wrongText: "语音转写识别为“ASK 码”",
      correctText: "ASCII 码",
      note: "记住基准：字符 '0'=30H、'A'=41H、'a'=61H；区分数字字符 '0'(30H) 与数值 0(00H)。"
    },
    {
      id: "corr-3",
      tag: "第 3 / 6 章 · EA 混淆",
      time: "录音 04:45 / 23:00",
      wrongText: "转写均听成“A / IA 接高低电平 / 总开关”",
      correctText: "区分芯片引脚 /EA 与中断总允许位 IE.EA",
      note: "芯片引脚 /EA(31脚)：接高优先取片内 ROM，接低直接取片外 ROM；寄存器位 IE.EA：置 1 开放总中断。"
    },
    {
      id: "corr-4",
      tag: "第 5 章 · P154",
      time: "录音 17:34",
      wrongText: "口述/转写为“P0 输出高电流需外接上电阻”",
      correctText: "P0 作普通 GPIO 为开漏输出，必须外接上拉电阻",
      note: "写 1 相当于释放引脚（高阻态），不外接上拉电阻就无法输出稳定的高电平（复用地址/数据总线时除外）。"
    },
    {
      id: "corr-5",
      tag: "第 6 章 · P175–176",
      time: "录音 24:04–25:30",
      wrongText: "前面口误称“电平触发自动撤销”，随后更正",
      correctText: "低电平触发必须由外部撤销低电平！",
      note: "T0/T1 溢出和下降沿触发 INT0/INT1：响应后硬件自动清标志；低电平触发：只清 IE0 没用，外部低电平不断开会反复进中断；串口 RI/TI：必须软件清零。"
    },
    {
      id: "corr-6",
      tag: "第 8 章 · P208–215",
      time: "录音 31:00–32:20",
      wrongText: "转写混句为“方式 1 以 8 位为一帧，波特率 f÷12”",
      correctText: "方式 0 同步 8 位(fosc/12)；方式 1 异步 10 位",
      note: "方式 1 每帧 10 位（1 起始 + 8 数据 + 1 停止），波特率由 T1 溢出率决定，并非 fosc÷12。"
    },
    {
      id: "corr-7",
      tag: "第 4 章 · 表4-4 / 4-5",
      time: "录音 14:20–16:00",
      wrongText: "转写听成“比特S / Beta区 / XD是CDX”",
      correctText: "bit/sbit/sfr/sfr16；data/bdata/xdata；absacc.h",
      note: "绝对地址宏是 CBYTE/DBYTE/XBYTE/PBYTE 与对应 WORD（需 #include <absacc.h>），不要照抄转写拼音。"
    },
    {
      id: "corr-8",
      tag: "原题库 · 重点测试 Q12",
      time: "数据验算勘误",
      wrongText: "原参考文本将 IE0 写成 TCON.0、IE1 写成 TCON.2",
      correctText: "IE0 是 TCON.1、IE1 是 TCON.3",
      note: "TCON.0 是 IT0（触发方式位），TCON.2 是 IT1；请求标志位 IE0=TCON.1、IE1=TCON.3、TF0=TCON.5、TF1=TCON.7。"
    }
  ],

  // 考试模块导览卡片（首页 6 张）
  examModules: [
    {
      priority: "P1",
      tagText: "画图 + C编程",
      chapter: "第 5 章 · 例 5-3 / 5-4",
      title: "I/O 口与数码管显示",
      detail: "P0 开漏外接上拉、共阴/共阳段码、静态 vs 动态扫描消隐、按键消抖。",
      targetView: "codeLab",
      btnText: "练 C51 模板与数码管 →"
    },
    {
      priority: "P1",
      tagText: "核心机制 + 编程",
      chapter: "第 6 章 · 例 6-1/2/3/5",
      title: "中断系统与优先级",
      detail: "5 个中断源、入口地址 0003H–0023H、标志撤销对比、双中断嵌套。",
      targetView: "codeLab",
      btnText: "查寄存器与中断模板 →"
    },
    {
      priority: "P1",
      tagText: "必算初值",
      chapter: "第 7 章 · P185–198",
      title: "定时/计数器与初值",
      detail: "方式 0/1/2/3 模数、TMOD 配置、TH/TL 计算、1s 软计数与矩形脉冲。",
      targetView: "calcLab",
      btnText: "打开定时器计算器 →"
    },
    {
      priority: "P1",
      tagText: "重点计算 + 收发",
      chapter: "第 8 章 · 例 8-3 / P229",
      title: "串行通信与波特率",
      detail: "SCON 四方式、帧长、SMOD 加倍、T1 方式 2 初值反推、查询与中断接收。",
      targetView: "calcLab",
      btnText: "打开波特率计算器 →"
    },
    {
      priority: "P2",
      tagText: "小题 + 汇编读图",
      chapter: "第 1 / 3 / 4 / 9 章",
      title: "编码、PSW、寻址与片选",
      detail: "原反补、BCD、ASCII、奇偶校验、P3 第二功能、6 寻址读 2 条汇编、末址减 1。",
      targetView: "topics",
      btnText: "查看 24 项页码索引 →"
    },
    {
      priority: "P1",
      tagText: "62 道独立真题",
      chapter: "作业 + 期中 + 重点测试",
      title: "课程真题与错题清零",
      detail: "去重整理 62 题，含 5 张原电路图放大灯箱，非选择题全部重新按标答验算。",
      targetView: "homeworkBank",
      btnText: "进入真题刷题库 →"
    }
  ],

  // 60 分钟四轮冲刺路线图
  roadmap: [
    {
      round: "第 1 轮 · 练大题合图",
      range: "00–20 min",
      goal: "关书完成第 5 章例 5-3/5-4 与第 6 章例 6-5，画出“开关→引脚→中断/服务函数→LED/数码管”对应关系，尝试换引脚或改共阴/共阳。",
      targetView: "codeLab",
      btnText: "练 C51 大题模板"
    },
    {
      round: "第 2 轮 · 定时与串口公式",
      range: "20–35 min",
      goal: "用同一晶振分别算机器周期、定时器初值（方式 1/2）与串口波特率，再单独改一次 SMOD 对比结果变化。",
      targetView: "calcLab",
      btnText: "打开硬件计算实验室"
    },
    {
      round: "第 3 轮 · 小题与汇编手推",
      range: "35–50 min",
      goal: "手推两条汇编（注意 #/@ 与 ADDC 的 CY）及一次 PSW（70H+39H）；默画复位与晶振草图；复查存储器末址减 1。",
      targetView: "topics",
      btnText: "过开卷页码索引"
    },
    {
      round: "第 4 轮 · 错题清零与自测",
      range: "50–60 min",
      goal: "定向重做 4 道历史错题与 PDF 末页 8 道 10 分钟自测题，说出判断理由再对答案，错哪回哪一页。",
      targetView: "quiz",
      btnText: "开始自测模考"
    }
  ],

  // 考前 15 项自检清单
  checklist: [
    "已牢记红线：题目要求写 C 语言程序就写 C，绝不交汇编代码（否则不给分）。",
    "看到一对十六进制数相加（如 70H+39H、7FH+01H），能独立解释 CY、AC、OV、P 四位。",
    "能区分十进制 14 的 8421 BCD（0001 0100）与普通二进制（1110），记住 '0'=30H、'A'=41H、'a'=61H。",
    "能按顺序默出 P3.0–P3.7 第二功能：RXD、TXD、/INT0、/INT1、T0、T1、/WR、/RD。",
    "能分清芯片 /EA 引脚（选片内/片外 ROM）与中断允许位 IE.EA（总中断开关）。",
    "会画上电+按键复位电路（图 3-43(b)）与晶振电路（图 A），记住复位值 SP=07H、P0–P3=FFH。",
    "能算清 12T 下 12MHz 晶振的振荡周期(83.3ns)、状态周期(166.7ns)、机器周期(1μs)。",
    "读两条汇编指令能圈出 #（立即数）、@（间接地址）、无前缀（直接地址），区分 ADD 与 ADDC。",
    "清楚 P0 作普通输出口必须外接上拉电阻，并能写出共阴/共阳数码管显示“1”“8”的段码。",
    "拿到引脚已更换的按键、LED 或数码管图，能同步修改 C 代码的端口定义、极性与消隐步骤。",
    "能列出 5 个中断源、入口地址(0003H–0023H)、interrupt 0–4，并分清硬件/软件/外部撤销。",
    "遇到定时器题能先圈出晶振、工作方式(0/1/2/3)，正确拆出 THx 与 TLx（方式 0 除以 32）。",
    "遇到波特率题能先认串口方式(0/1/2/3)与 SMOD 位，记住方式 1 一帧 10 位、SMOD=1 速率翻倍。",
    "会用“末地址 = 首地址 + 容量 − 1”计算第 9 章片选范围并核对高位译码地址线。",
    "已按易班/学校正式通知准备好开卷纸质教材与笔记（不带手机，注意考场规定）。"
  ],

  // 24 项精确开卷页码考点
  topics: [
    {
      id: "t-p18",
      page: "P18–20",
      chapter: "第 1 章",
      title: "原码、反码、补码转换与有符号加法溢出判别",
      priority: "P2",
      type: "选择/填空",
      timeRef: "00:16 起",
      teacherNote: "老师说 18 页有特别好的例子，如果会做 P23 那几道课后题，这几页可以快速过。",
      analysis: "• 正数（固定位宽）：原码 = 反码 = 补码。\n• 负数：原码最高位为 1，其余为绝对值；反码保留符号位其余取反；补码 = 反码 + 1。\n  例（8 位 −5）：原码 1000 0101，反码 1111 1010，补码 1111 1011（FBH，反查 256−FBH=5）。\n• 8 位补码范围：−128 ~ +127；无符号 8 位范围：0 ~ 255。\n• 溢出判别（OV）：单符号位看进/出符号位的进位异或（C7 ⊕ C6），即“同号相加而结果异号”；若用双符号位法，两符号位不同表示溢出。\n• 注意：不能把普通结果的最高两个数据位直接异或！",
      homeworkRef: "习题1 Q1、Q4、Q6",
      needsBookVerify: false,
      gotoView: "calcLab"
    },
    {
      id: "t-p20",
      page: "P20–22 / 表1-5",
      chapter: "第 1 章",
      title: "8421 BCD 码、ASCII 码与奇偶校验位",
      priority: "P3",
      type: "选择/填空",
      timeRef: "01:05 起",
      teacherNote: "一般都是小题，考试时查表 1-5 找 ASCII，奇偶校验自己数 1 的个数算一下。",
      analysis: "• 8421 BCD 码：每个十进制数字独立用 4 位二进制表示。\n  例：14 → 0001 0100（普通二进制是 1110）；106 → 0001 0000 0110。\n• ASCII 码常用基准：字符 '0'=30H（注意数值 0 是 00H）、'A'=41H、'a'=61H（小写比大写大 20H）。\n• 奇偶校验：统计“数据位 + 校验位”中 1 的总个数。\n  奇校验使 1 的总数为奇数；偶校验使 1 的总数为偶数。\n  例：字符 '4'(34H=0011 0100, 3 个 1) 加奇校验仍为 34H；字符 '9'(39H=0011 1001, 4 个 1) 最高位置 1 得 B9H。",
      homeworkRef: "习题1 Q2、Q5",
      needsBookVerify: false,
      gotoView: "calcLab"
    },
    {
      id: "t-p23",
      page: "P23",
      chapter: "第 1 章",
      title: "课后必做五道基础题（第 9、10、11、14、15 题）",
      priority: "P2",
      type: "选择/填空",
      timeRef: "00:16 起",
      teacherNote: "老师明确点名上课做了第 9、10、11、14、15 题，回去一定再独立做一遍。",
      analysis: "• 第 9 题：数制转换（二进制↔十进制↔十六进制，含小数如 0.11B=0.75D）。\n• 第 10 题：写出真值的原码和补码（如 −71D、+1001001B、−1110011B）。\n• 第 11 题：补码运算与溢出判断（先对齐位宽，按有符号/无符号分别说明）。\n• 第 14 题：字符串转 ASCII 码（如 “4A3=!” → 34H,41H,33H,3DH,21H）。\n• 第 15 题：字符 ASCII 码加奇/偶校验。",
      homeworkRef: "习题1 Q1–Q7",
      needsBookVerify: false,
      gotoView: "homeworkBank"
    },
    {
      id: "t-p59",
      page: "P59–61 / 表3-3",
      chapter: "第 3 章",
      title: "引脚功能、P3 第二功能与控制引脚（RST/EA/ALE/PSEN）",
      priority: "P2",
      type: "选择/填空/简答",
      timeRef: "02:30 起",
      teacherNote: "第 2 章跳过。第 3 章引脚功能写得很清楚，答作用时要说出控制谁、何时有效，别只写缩写。",
      analysis: "• P3.0–P3.7 第二功能（按顺序记）：\n  P3.0=RXD(串行输入)  P3.1=TXD(串行输出)  P3.2=/INT0(外中断0)  P3.3=/INT1(外中断1)\n  P3.4=T0(定时/计数0)  P3.5=T1(定时/计数1)  P3.6=/WR(片外写)  P3.7=/RD(片外读)\n• /EA（31 脚）：低电平仅访问片外程序存储器；高电平先访问片内 ROM，超出容量后转片外。\n• /PSEN（29 脚）：片外程序存储器读选通（低有效）。\n• ALE（30 脚）：地址锁存允许，用于锁存 P0 口分时复用的低 8 位地址 A0–A7。\n• RST（9 脚）：高电平持续至少 2 个机器周期（24 个振荡周期）使芯片复位。",
      homeworkRef: "期中 Q5、Q12、Q13；重点测试 Q3、Q10",
      needsBookVerify: false,
      gotoView: "codeLab"
    },
    {
      id: "t-p63",
      page: "P63",
      chapter: "第 3 章",
      title: "程序计数器 PC 的概念与作用",
      priority: "P3",
      type: "选择/填空",
      timeRef: "04:00 起",
      teacherNote: "注意书上红字部分：PC 是什么、几位、存放什么内容、怎么工作。",
      analysis: "• PC 是 16 位专用加 1 计数器（不属于 SFR，用户不能直接按名读写），可寻址 64KB 程序存储器。\n• 核心考点：PC 存放的是“下一条待取指令字节在 ROM 中的地址”，不是那条指令本身！\n• 复位时 PC=0000H；顺序取指时自动加 1；遇到转移、调用、中断时被改写为目标地址。",
      homeworkRef: "期中 Q25",
      needsBookVerify: false,
      gotoView: "flashcards"
    },
    {
      id: "t-p77",
      page: "P77–78 / 表3-6, 3-7",
      chapter: "第 3 章",
      title: "片内 RAM 分区：工作寄存器组与位寻址区",
      priority: "P2",
      type: "选择/填空",
      timeRef: "04:45 起",
      teacherNote: "问 RS1:RS0=11 时工作寄存器范围是多少？位寻址区有多少字节、多少位？",
      analysis: "• /EA 接高先执行片内程序，接低直接执行片外程序（P78 第一、二段）。\n• 工作寄存器区（00H–1FH，32 字节，分 4 组，每组 R0–R7 共 8 字节）：\n  RS1:RS0 = 00 → 第0组 (00H–07H)\n  RS1:RS0 = 01 → 第1组 (08H–0FH)\n  RS1:RS0 = 10 → 第2组 (10H–17H)\n  RS1:RS0 = 11 → 第3组 (18H–1FH)\n• 位寻址区：字节地址 20H–2FH（共 16 字节 = 128 位），位地址 00H–7FH。\n  换算公式：位地址 = (字节地址 − 20H) × 8 + 位序号。例：22H.3 → (2)×8+3 = 19 = 13H。",
      homeworkRef: "期中 Q7、Q8、Q20",
      needsBookVerify: false,
      gotoView: "codeLab"
    },
    {
      id: "t-p82",
      page: "P82–83 / 例3-3",
      chapter: "第 3 章",
      title: "PSW 程序状态字各位含义与运算推导",
      priority: "P1",
      type: "选择/填空/计算",
      timeRef: "06:30 起",
      teacherNote: "不能只背概念！给如 70H+39H 的加法，必须能算出结果和 PSW 各位的值。",
      analysis: "• PSW（字节地址 D0H）各位：D7=CY、D6=AC、D5=F0、D4=RS1、D3=RS0、D2=OV、D1=保留、D0=P。\n• 例 70H + 39H = A9H (1010 1001B)：\n  - CY=0（无第 8 位进位）；\n  - AC=0（低 4 位 0+9=9，未向高半字节进位）；\n  - OV=1（正数 112 + 正数 57 = 169 > +127，同号相加异号，C7⊕C6=0⊕1=1）；\n  - P=0（A9H 中 1 的个数为 4，偶数）。\n• 写整字节 PSW=04H 前须明确前提：假设 F0/RS1/RS0 等其余位均为 0。",
      homeworkRef: "期中 Q20；末页自测 Q2",
      needsBookVerify: false,
      gotoView: "calcLab"
    },
    {
      id: "t-p89",
      page: "P89–90 / 图3-43(b), 表3-10",
      chapter: "第 3 章",
      title: "复位电路画法与复位后寄存器初值",
      priority: "P2",
      type: "画图/选择/填空",
      timeRef: "07:30 起",
      teacherNote: "参考图 3-43(b) 连接 RST 引脚，记住表 3-10 里哪些复位后不是 0。",
      analysis: "• 上电+手动按键复位（高电平有效）：\n  10μF 电解电容接 VCC(+5V) 与 RST 之间，10kΩ 电阻接 RST 与 GND 之间；手动按键并联在电容两端（通常串 22Ω 限流电阻），按下将 RST 拉高到 VCC。\n• 表 3-10 核心复位值（经典 8051）：\n  - PC = 0000H\n  - SP = 07H（堆栈从 08H 开始向上生长！）\n  - P0、P1、P2、P3 端口锁存器 = FFH\n  - ACC、B、PSW、DPTR、IE、IP、TMOD、TCON、SCON、PCON 等 = 00H\n• 易错：不能说“所有寄存器和内部 RAM 均清零”。",
      homeworkRef: "期中 Q5、Q17、Q24",
      needsBookVerify: false,
      gotoView: "codeLab"
    },
    {
      id: "t-p92",
      page: "P92–94 / 图A",
      chapter: "第 3 章",
      title: "晶振电路画法与四个周期的换算",
      priority: "P2",
      type: "画图/计算/选择",
      timeRef: "09:13 起",
      teacherNote: "会画图 A 晶振接法；会按晶振频率算时钟周期、状态周期、机器周期和指令周期。",
      analysis: "• 内部时钟晶振接法（图 A）：石英晶振跨接在 XTAL1(19脚) 与 XTAL2(18脚) 之间，两侧各接一只约 30pF（20–30pF）瓷片电容到地 GND。\n• 经典 12T 四周期关系：\n  - 振荡（时钟）周期 Tosc = 1 / fosc\n  - 状态周期 S = 2 × Tosc = 2 / fosc\n  - 机器周期 Tcy = 6 × S = 12 × Tosc = 12 / fosc\n  - 指令周期 = (1 ~ 4) × Tcy（乘该指令占用的机器周期数）\n• 12MHz 数值：Tosc ≈ 83.33ns，S ≈ 166.67ns，Tcy = 1μs。\n• 6MHz→2μs；24MHz→0.5μs；11.0592MHz→约 1.085μs。",
      homeworkRef: "期中 Q6、Q16",
      needsBookVerify: false,
      gotoView: "calcLab"
    },
    {
      id: "t-p99",
      page: "P99–101",
      chapter: "第 4 章",
      title: "汇编 6 种寻址方式（读指令算结果 · 大题禁写汇编！）",
      priority: "P1",
      type: "问答题/追踪",
      timeRef: "10:12–13:30",
      teacherNote: "【铁律】题目要求用 C 语言编程就交 C，交汇编不给分！汇编只考理解 6 种寻址方式的例子，给两条指令算 A。",
      analysis: "• 圈符号法区分操作数：\n  1. 立即寻址：MOV A, #30H → 取常数 30H 本身。\n  2. 寄存器寻址：MOV A, R0 → 取 R0 中当前数值。\n  3. 直接寻址：MOV A, 30H → 取片内 RAM 30H 单元内容。\n  4. 寄存器间接寻址：MOV A, @R0 → 若 R0=30H，取 RAM[30H] 内容。\n  5. 变址寻址（查表）：MOVC A, @A+DPTR → 读 ROM[DPTR+A]。\n  6. 相对寻址 / 位寻址：SJMP rel（目标=PC+2+rel）；SETB P1.0（只置 P1.0 为 1）。\n• 注意 ADD 与 ADDC 的区别：ADDC 会额外加上当前进位 CY！",
      homeworkRef: "期中 Q9、Q10、Q11、Q19、Q23",
      needsBookVerify: true,
      gotoView: "codeLab"
    },
    {
      id: "t-p113",
      page: "P113 / 表4-4",
      chapter: "第 4 章",
      title: "C51 扩展数据类型（bit / sbit / sfr / sfr16）",
      priority: "P2",
      type: "选择/填空/编程",
      timeRef: "14:00 起",
      teacherNote: "老师让在表 4-4 最后四个关键字上做记号，编写 C51 程序时经常用到。",
      analysis: "• bit：声明位变量（存于片内 RAM 位寻址区 20H–2FH，取值 0/1）。例：bit flag = 0;\n• sbit：映射可位寻址的 SFR 或 bdata 变量的某一位。例：sbit LED = P1^0;\n• sfr：定义 8 位特殊功能寄存器。例：sfr P1 = 0x90;\n• sfr16：定义 16 位特殊功能寄存器。例：sfr16 DPTR = 0x82;\n• 注意：不要照抄录音转写中的汉语音节，拼写一律以教材表 4-4 为准。",
      homeworkRef: "重点测试 Q7；所有 C51 编程题",
      needsBookVerify: true,
      gotoView: "codeLab"
    },
    {
      id: "t-p120",
      page: "P120–121 / 表4-5",
      chapter: "第 4 章",
      title: "C51 绝对地址访问宏（absacc.h）",
      priority: "P2",
      type: "选择/填空",
      timeRef: "14:38 起",
      teacherNote: "看清存储区域与访问宽度如何组合（左边空间 + 右边 BYTE/WORD），课上让拍了笔记。",
      analysis: "• 使用前须 #include <absacc.h>：\n  - 存储空间前缀：C(ROM 程序区) / D(片内 RAM data) / P(外部低256B pdata) / X(片外 RAM xdata)\n  - 访问宽度后缀：BYTE(单字节 unsigned char) / WORD(双字节 unsigned int)\n• 常见组合：XBYTE[0x2000]（读写片外 RAM 2000H 单字节）、CBYTE[0x0000]、DBYTE[0x30]、PBYTE[0x10]、XWORD[0x2000]。\n• 注意：不同宏对应不同地址空间与下标换算，不能把“任意组合”理解成可越界访问。",
      homeworkRef: "课本 P121 课堂笔记",
      needsBookVerify: true,
      gotoView: "codeLab"
    },
    {
      id: "t-p151",
      page: "P151 第8题",
      chapter: "第 4 章",
      title: "在指定存储区定义 C51 变量",
      priority: "P3",
      type: "填空/简答",
      timeRef: "16:10 起",
      teacherNote: "会写带存储类型关键字的变量定义，例如在 data/bdata/xdata 区定义字符型变量 v1。",
      analysis: "• 经典写法格式：数据类型 存储类型 变量名;\n  - 片内直接寻址区 data：unsigned char data v1;\n  - 可位寻址区 bdata：unsigned char bdata v1;\n  - 片内间接寻址区 idata：unsigned char idata v1;\n  - 片外 RAM 分页区 pdata：unsigned char pdata v1;\n  - 片外 64KB 区 xdata：unsigned char xdata v1;\n  - 程序存储区（只读常量表）code：unsigned char code tab[] = {...};",
      homeworkRef: "教材 P151 第 8 题",
      needsBookVerify: true,
      gotoView: "codeLab"
    },
    {
      id: "t-p154",
      page: "P154",
      chapter: "第 5 章",
      title: "P0 口作普通输出口必须外接上拉电阻",
      priority: "P2",
      type: "选择/填空",
      timeRef: "17:10 起",
      teacherNote: "选择填空常考！P0 口和 P1–P3 不一样，作普通输出口必须外接上拉电阻。",
      analysis: "• 原因：经典 8051 的 P0 口内部没有上拉电阻，作普通 I/O 输出时为“开漏输出”。写 1 仅关闭下管释放引脚，需外接上拉电阻（常用 4.7kΩ–10kΩ 排阻接 VCC）才能得到高电平。\n• P1、P2、P3 内部自带上拉电阻，称为“准双向口”。\n• 复用状态例外：P0 作外部地址/数据总线时，内部转换开关接通总线，是真正的双向口。",
      homeworkRef: "期中 Q12；重点测试 Q3；习题6 Q2 电路图",
      needsBookVerify: false,
      gotoView: "codeLab"
    },
    {
      id: "t-p160",
      page: "P160–162 / 表5-1",
      chapter: "第 5 章",
      title: "共阴极/共阳极数码管与静态/动态显示差异",
      priority: "P1",
      type: "选择/填空/画图",
      timeRef: "18:00 起",
      teacherNote: "理解什么是静态连接、什么是动态显示，记住静态显示的优点及共阴共阳段码。",
      analysis: "• 共阴极：公共端接 GND（低），字段高电平(1)亮。显示 '0'–'9'：3FH, 06H, 5BH, 4FH, 66H, 6DH, 7DH, 07H, 7FH, 6FH。\n• 共阳极：公共端接 VCC（高），字段低电平(0)亮（与共阴按位取反）。'0'–'9'：C0H, F9H, A4H, B0H, 99H, 92H, 82H, F8H, 80H, 90H。\n• 静态显示：每位独立驱动/锁存，无需反复刷新，亮度高、CPU 占用低；缺点是占用 I/O 和硬件多。\n• 动态扫描：各位共用段线，通过位选分时轮流点亮，利用视觉暂留显示多位。节省引脚，但需软件刷新且切换时必须“先关位选消隐→送段码→再开位选”。",
      homeworkRef: "期中 Q21(曾错)；重点测试 Q13",
      needsBookVerify: false,
      gotoView: "calcLab"
    },
    {
      id: "t-p162",
      page: "P162–166 / 例5-3, 例5-4",
      chapter: "第 5 章",
      title: "I/O、按键与数码管画图 + C51 编程大题",
      priority: "P1",
      type: "画图+编程大题",
      timeRef: "19:17 起",
      teacherNote: "大题必看例 5-3、5-4 和 P166 平时做的 3 道题！画图别死背，换引脚或极性要会跟着改代码。",
      analysis: "• 解题三步：\n  1. 先画电流方向，确定 LED/数码管是低有效还是高有效、按键按下是读 0 还是 1；\n  2. 标清段线、位选、公共端、限流电阻（200Ω–330Ω），接 P0 口别忘画上拉排阻；\n  3. 按图写 C51：注意按键检测的 10ms 软件消抖和松手检测 while(!KEY);。\n• “两位的可能不考”不等于排除多位显示，重点练 4 位动态扫描！",
      homeworkRef: "习题5 Q1–Q3；期中 Q26、Q28、Q29",
      needsBookVerify: false,
      gotoView: "homeworkBank"
    },
    {
      id: "t-p171",
      page: "P171–174 / 例6-1, 6-2, 表6-1",
      chapter: "第 6 章",
      title: "5 个中断源、入口地址与 TCON/SCON/IE/IP 寄存器",
      priority: "P1",
      type: "选择/填空/简答",
      timeRef: "21:54 起",
      teacherNote: "必须背熟 5 个中断源、IE 开关对应关系、每位是干什么用的。",
      analysis: "• 5 个中断源（默认同级优先从高到低）：\n  1. INT0 (P3.2) → 入口 0003H, interrupt 0, 标志 IE0(TCON.1), 允许 EX0\n  2. T0 溢出     → 入口 000BH, interrupt 1, 标志 TF0(TCON.5), 允许 ET0\n  3. INT1 (P3.3) → 入口 0013H, interrupt 2, 标志 IE1(TCON.3), 允许 EX1\n  4. T1 溢出     → 入口 001BH, interrupt 3, 标志 TF1(TCON.7), 允许 ET1\n  5. 串口 RI/TI  → 入口 0023H, interrupt 4, 标志 RI/TI(SCON.0/1), 允许 ES\n• 记忆要点：入口地址相邻间隔 8 字节；2 级优先级由 IP 控制（置 1 高优先，0 低优先）。",
      homeworkRef: "期中 Q14、Q15、Q22；重点测试 Q1、Q9、Q11(曾错)、Q12",
      needsBookVerify: false,
      gotoView: "codeLab"
    },
    {
      id: "t-p175",
      page: "P175–176",
      chapter: "第 6 章",
      title: "中断请求标志撤销机制（硬件 vs 外部 vs 软件）",
      priority: "P1",
      type: "选择/填空/简答",
      timeRef: "24:04–26:00",
      teacherNote: "老师专门总结：T0/T1 和边沿触发是硬件清零；串口和电平触发不能靠硬件自动完成！",
      analysis: "• 定时/计数器 T0、T1 溢出（TF0/TF1）：进入中断响应后硬件自动清零（注意：若是主程序轮询 while(!TF0)，必须软件手动写 TF0=0！）。\n• 外部中断边沿触发（ITx=1）：响应后硬件自动清 IE0/IE1。\n• 外部中断低电平触发（ITx=0）：硬件只撤销内部采样，只要引脚仍是低电平就会反复申请！单写 IE0=0 没用，必须让外部电路撤销低电平。\n• 串行口中断（RI/TI）：两者共用一个入口，响应后必须由软件判断并分别清零（读/写 SBUF 不会自动清 RI/TI！）。",
      homeworkRef: "重点测试 Q12；末页自测 Q5",
      needsBookVerify: false,
      gotoView: "flashcards"
    },
    {
      id: "t-p177",
      page: "P177, P181 / 例6-3, 6-5",
      chapter: "第 6 章",
      title: "外部中断综合电路图与 C51 优先级嵌套编程",
      priority: "P1",
      type: "画图+编程大题",
      timeRef: "26:30 起",
      teacherNote: "看例 6-5 的电路图（开关+LED+数码管）和 P181 课后第 7、8 题（对应作业习题 6）。",
      analysis: "• 初始化模板：\n  IT0 = 1; IT1 = 1;  // 下降沿触发\n  EX0 = 1; EX1 = 1;  // 开分允许\n  PX1 = 1; PX0 = 0;  // 设 INT1 高优先、INT0 低优先\n  EA = 1;            // 最后开总中断\n• 服务函数：void int1_isr(void) interrupt 2 { ... }（无返回值、无参数）。",
      homeworkRef: "习题6 Q1(6.7)、Q2(6.8)；期中 Q27",
      needsBookVerify: false,
      gotoView: "homeworkBank"
    },
    {
      id: "t-p185",
      page: "P185–190",
      chapter: "第 7 章",
      title: "定时/计数器 TMOD 与方式 0/1/2/3 初值计算",
      priority: "P1",
      type: "计算/填空/编程",
      timeRef: "28:21 起",
      teacherNote: "重点区分四种方式的位数、计数范围、工作原理与 TH/TL 填写公式。",
      analysis: "• TMOD（89H，不可位寻址）：高 4 位管 T1，低 4 位管 T0，顺序均为 GATE | C/T | M1 | M0。\n  - C/T=0 定时（计内部机器周期）；C/T=1 计数（计 Tx 引脚外部负跳变脉冲）。\n  - GATE=0 由 TRx 启动；GATE=1 需 TRx=1 且 /INTx 引脚为高电平。\n• 四种方式模数与装入公式（设所需计数 N = 定时时间 / Tcy）：\n  - 方式 0（13 位，8192）：X = 8192 − N；TH = X / 32（高 8 位），TL = X % 32（低 5 位）！\n  - 方式 1（16 位，65536）：X = 65536 − N；TH = X / 256，TL = X % 256（溢出不重装，ISR 内需重装）。\n  - 方式 2（8 位自动重装，256）：TH = TL = 256 − N（适合做波特率发生器）。\n  - 方式 3：T0 拆成两个 8 位（TL0 占 T0 控制，TH0 只能定时借用 TR1/TF1）。",
      homeworkRef: "重点测试 Q2、Q5、Q8(TMOD=0x90)",
      needsBookVerify: false,
      gotoView: "calcLab"
    },
    {
      id: "t-p198",
      page: "P198 / 第6题及作业3题",
      chapter: "第 7 章",
      title: "定时器中断综合编程（方波 / 1s 流水 / 矩形脉冲）",
      priority: "P1",
      type: "编程大题",
      timeRef: "30:00 起",
      teacherNote: "复习平时作业 3 题和剩下的第 6 题，能根据波形/时间计算初值并结合软计数。",
      analysis: "• 周期 20ms 方波（半周期 10ms）：12MHz 方式 1 → N=10000，X=55536=0xD8F0，ISR 中 P1_0 = !P1_0;。\n• 1s 定时（超单次最大 65.536ms）：选 50ms（0x3CB0）中断一次，软件计数 cnt==20 即 1s。\n• 不等占空比（高 40ms/低 360ms）：取最大公约数 40ms（0x63C0），cnt 0–9 循环，cnt==0 输出高，其余输出低。",
      homeworkRef: "习题7 Q1(7.5)、Q2(7.7)、Q3(7.8)；重点测试 Q13",
      needsBookVerify: true,
      gotoView: "homeworkBank"
    },
    {
      id: "t-p201",
      page: "P201, 203, 208–209 / 表8-2",
      chapter: "第 8 章",
      title: "波特率概念与 SCON 串行口 4 种工作方式",
      priority: "P1",
      type: "选择/填空/计算",
      timeRef: "30:20 起",
      teacherNote: "老师把波特率计算列为第 8 章最重要考点！务必分清 SCON 的 SM0/SM1 与四种方式。",
      analysis: "• 波特率（Bd）：单位时间内传输码元（二进制下即比特）的个数。\n  方式 1 每帧 10 位（1 起始+8 数据+1 停止），所以 9600 Bd 连续传输最多 960 字符/秒，不是 9600 字符/秒！\n• SCON（98H，可位寻址）：SM0 | SM1 | SM2 | REN | TB8 | RB8 | TI | RI。常用方式 1 允许接收：SCON = 0x50。\n• 四种方式：\n  - 方式 0 (00)：同步移位，8 位，固定 fosc / 12。\n  - 方式 1 (01)：异步 10 位，波特率 = (2^SMOD / 32) × T1 溢出率。\n  - 方式 2 (10)：异步 11 位，波特率 = (2^SMOD / 64) × fosc。\n  - 方式 3 (11)：异步 11 位，波特率公式同方式 1。",
      homeworkRef: "习题8 Q1(8.7)；重点测试 Q4、Q6",
      needsBookVerify: false,
      gotoView: "calcLab"
    },
    {
      id: "t-p215",
      page: "P215–220, P229 / 例8-3",
      chapter: "第 8 章",
      title: "波特率公式反推 TH1 与查询/中断收发编程",
      priority: "P1",
      type: "计算+编程大题",
      timeRef: "31:40–33:52",
      teacherNote: "重点看例 8-3 两段程序（标出哪段初始化、哪段收发清标志）及 P229 第 7、8、9、10 题。",
      analysis: "• 经典公式（T1 方式 2 自动重装，12T）：\n  TH1 = 256 − [ fosc × 2^SMOD / (12 × 32 × Baud) ]\n• 高频速查（11.0592MHz, SMOD=0）：\n  9600 → FDH(253) | 4800 → FAH(250) | 2400 → F4H(244) | 1200 → E8H(232)\n• 高频速查（12MHz, SMOD=0）：1200 → E6H(230，误差仅 0.16%)。\n• 易错：SMOD 在 PCON.7（87H，不可位寻址！），不在 SCON！\n• 读/写 SBUF 不会自动清 RI/TI，必须软件写 RI=0 或 TI=0。",
      homeworkRef: "习题8 Q2–Q4；重点测试 Q14",
      needsBookVerify: false,
      gotoView: "homeworkBank"
    },
    {
      id: "t-p237",
      page: "P237 / 例9-2, 9-3 & 第10章",
      chapter: "第 9–10 章",
      title: "外部存储器地址范围计算与译码；第 10 章略讲",
      priority: "P2",
      type: "计算/选择/填空",
      timeRef: "34:03 起",
      teacherNote: "第 9 章不会做课后题就参照例 9-2、9-3；第 10 章只略讲，可能考一两道小题，熟悉目录即可。",
      analysis: "• 地址范围黄金公式（按字节连续编址）：\n  - 容量换算：1KB = 1024 = 0400H；2KB = 0800H；4KB = 1000H；8KB = 2000H；16KB = 4000H。\n  - 末地址 = 起始地址 + 容量 − 1\n  - 核查：(末地址 − 起始地址) + 1 = 容量。\n• 例：2KB 从 8000H 开始 → 8000H + 0800H − 1 = 87FFH。A0–A10 为片内地址线，完全译码下 A15–A11 固定为 10000B。\n• 录音末尾的“9.12”“298页”识别不稳，请以手中教材核对练习 9.1 题号。",
      homeworkRef: "末页自测 Q8；综合大题 Q4",
      needsBookVerify: true,
      gotoView: "calcLab"
    }
  ],

  // 6 套 C51 必考大题模板（支持 [[...]] 挖空默写）
  c51Templates: [
    {
      id: "tpl-led-key",
      chapter: "第 5 章",
      title: "1. LED 端口控制 + 按键消抖翻转",
      scene: "设按键 K1 接 P3.2（按下接地读 0），LED 接 P1.0（阳极接 VCC，阴极经限流电阻接 P1.0，低电平点亮）。每按一次翻转一次 LED。",
      variantHint: "变式自检：① 若 LED 改为共阴极接法（高电平亮），初始化 LED=0 或 1 怎么变？② 若改为电平跟随而非按一次翻转，代码怎么精简？（去掉消抖与等待释放，直接 LED = KEY;）",
      code: `#include <reg51.h>
[[sbit KEY = P3^2;]]
[[sbit LED = P1^0;]]

void delay_ms(unsigned int ms) {
  unsigned int i, j;
  for (i = 0; i < ms; i++)
    for (j = 0; j < 120; j++);
}

void main(void) {
  [[KEY = 1;]]        // 读引脚前先写 1 置输入态
  LED = 1;            // 初始灭（低有效）
  while (1) {
    if (KEY == 0) {   // 首次检测到按下
      [[delay_ms(10);]] // 软件消抖 10ms
      if (KEY == 0) {
        [[LED = !LED;]]   // 状态翻转
        [[while (!KEY);]] // 等待按键释放
      }
    }
  }
}`
    },
    {
      id: "tpl-seg-scan",
      chapter: "第 5 章 · 例 5-3 / 习题 5.3",
      title: "2. 4 位共阴极数码管动态扫描显示 1234",
      scene: "P1 口输出段码（a–g 接 P1.0–P1.6），P3.0–P3.3 经反相器/驱动控制 4 位共阴数码管位选（高电平选中），循环动态扫描显示 1234。",
      variantHint: "变式自检：① 若改为共阳极数码管，tab 数组怎么变？（按位取反得 0xF9, 0xA4, 0xB0, 0x99）② 为什么必须先写 P3 = 0x00？（消隐，防止上一位段码残影串到下一位！）",
      code: `#include <reg51.h>
#define uchar unsigned char
#define uint  unsigned int

// 共阴极 "1","2","3","4" 段码（dp=0, bit0=a）
uchar code tab[4] = {[[0x06, 0x5B, 0x4F, 0x66]]};

void delay_ms(uint ms) {
  uint i, j;
  for (i = 0; i < ms; i++)
    for (j = 0; j < 120; j++);
}

void main(void) {
  uchar i;
  while (1) {
    for (i = 0; i < 4; i++) {
      [[P3 = 0x00;]]        // 1. 先关全部位选，消隐防重影
      [[P1 = tab[i];]]      // 2. 送当前位的段码
      [[P3 = 1 << i;]]      // 3. 打开第 i 位位选（高有效）
      delay_ms(2);          // 短暂延时 1~5ms，利用视觉暂留
    }
  }
}`
    },
    {
      id: "tpl-ext-int",
      chapter: "第 6 章 · 例 6-5 / 习题 6.8",
      title: "3. 外部中断 INT0/INT1 边沿触发与优先级嵌套",
      scene: "主程序 P0 口（共阳）循环显示 0–9；INT0 发生时 P2 口显示 0–9（低优先级）；INT1 发生时 P1 口显示 0–9（高优先级），均边沿触发。",
      variantHint: "变式自检：① 若要求 P0 口接普通共阳数码管，硬件图必须补什么？（外接上拉排阻！）② 若 INT0 改为低电平触发，哪一行改动？（IT0 = 0; 且注意必须外部撤销低电平）",
      code: `#include <reg51.h>
#define uchar unsigned char
uchar code tab[10] = {
  0xC0, 0xF9, 0xA4, 0xB0, 0x99,
  0x92, 0x82, 0xF8, 0x80, 0x90
}; // 共阳极 0~9 段码

void delay_ms(unsigned int ms) {
  unsigned int i, j;
  for (i = 0; i < ms; i++)
    for (j = 0; j < 120; j++);
}

void int_init(void) {
  [[IT0 = 1; IT1 = 1;]]  // 下降沿触发
  [[PX1 = 1; PX0 = 0;]]  // INT1 高优先级，INT0 低优先级
  [[EX0 = 1; EX1 = 1;]]  // 开放两个外部中断
  [[EA = 1;]]            // 最后开总中断
}

void int0_isr(void) [[interrupt 0]] {
  uchar j;
  for (j = 0; j < 10; j++) { P2 = tab[j]; delay_ms(300); }
  P2 = 0xFF;
}

void int1_isr(void) [[interrupt 2]] {
  uchar k;
  for (k = 0; k < 10; k++) { P1 = tab[k]; delay_ms(300); }
  P1 = 0xFF;
}

void main(void) {
  uchar i = 0;
  int_init();
  while (1) {
    P0 = tab[i];
    i = (i + 1) % 10;
    delay_ms(300);
  }
}`
    },
    {
      id: "tpl-timer-wave",
      chapter: "第 7 章 · 习题 7.5 / 7.7 / 7.8",
      title: "4. 定时器 T0 方式 1 中断：50ms 软计数实现 1s 周期",
      scene: "fosc=12MHz（12T，1μs/计），利用 T0 方式 1 定时 50ms，累计 20 次达到 1s，使 P1.0 翻转（输出周期 2s 方波）。",
      variantHint: "变式自检：① 改成定时 10ms 输出 20ms 方波？N=10000，TH0=0xD8, TL0=0xF0，每次 ISR 直接 P1_0 = !P1_0。② 改成高 40ms/低 360ms？定时 40ms(0x63C0)，cnt 0~9 循环，cnt==0 时拉高。",
      code: `#include <reg51.h>
sbit OUT = P1^0;
unsigned char cnt = 0;

void t0_init(void) {
  [[TMOD = (TMOD & 0xF0) | 0x01;]] // T0 方式 1（16 位定时）
  [[TH0 = 0x3C; TL0 = 0xB0;]]      // 65536 - 50000 = 15536 = 3CB0H
  TF0 = 0;
  [[ET0 = 1;]]                     // 允许 T0 中断
  [[EA = 1;]]                      // 开总中断
  [[TR0 = 1;]]                     // 启动 T0
}

void t0_isr(void) [[interrupt 1]] {
  [[TH0 = 0x3C; TL0 = 0xB0;]]      // 方式 1 必须软件重装初值！
  if (++cnt >= 20) {               // 50ms × 20 = 1000ms = 1s
    cnt = 0;
    OUT = !OUT;
  }
}

void main(void) {
  t0_init();
  while (1);
}`
    },
    {
      id: "tpl-uart-poll",
      chapter: "第 8 章 · 例 8-3 / 习题 8.9",
      title: "5. 串口方式 1 查询方式初始化与收发",
      scene: "fosc=11.0592MHz，串口方式 1，波特率 9600bps（SMOD=0），查询方式发送一字节或接收存入变量。",
      variantHint: "变式自检：① 改成 4800bps？TH1=TL1=0xFA。② 改成 12MHz / 1200bps？TH1=TL1=0xE6。③ 若只发送不接收，SCON 可写 0x40。",
      code: `#include <reg51.h>

void uart_init(void) {
  [[TMOD = (TMOD & 0x0F) | 0x20;]] // T1 方式 2（8 位自动重装）
  [[TH1 = 0xFD; TL1 = 0xFD;]]      // 11.0592MHz, 9600bps, SMOD=0
  [[PCON &= 0x7F;]]                // SMOD = 0（位于 PCON.7）
  [[SCON = 0x50;]]                 // 串口方式 1, REN=1 允许接收
  ET1 = 0;                         // T1 作波特率源不开中断
  [[TR1 = 1;]]                     // 启动 T1
}

void uart_send_byte(unsigned char dat) {
  SBUF = dat;
  [[while (!TI);]]                 // 等待发送完成
  [[TI = 0;]]                      // 必须软件清 TI！
}

unsigned char uart_recv_byte(void) {
  [[while (!RI);]]                 // 等待接收完成
  [[RI = 0;]]                      // 必须软件清 RI！
  return SBUF;
}`
    },
    {
      id: "tpl-uart-int",
      chapter: "第 8 章 · 重点测试 Q14 / 习题 8.10",
      title: "6. 串口方式 1 中断接收 16 字节存入片内 RAM 20H–2FH",
      scene: "fosc=12MHz，波特率 1200bps（SMOD=0），串口中断方式接收 16 个字节，依次存至片内 RAM 20H–2FH。",
      variantHint: "变式自检：① 若题目改为存至片外 RAM（如习题 8.10 的 BLACK 单元），指针类型要改成什么？（unsigned char xdata *p = 0x...;）② 怎么判断偶校验？把字节送 ACC，检查 PSW.0 (P==0)。",
      code: `#include <reg51.h>
#define uchar unsigned char

uchar count = 0;
[[uchar data *p;]]                 // 指向片内 RAM 的指针

void serial_isr(void) [[interrupt 4]] {
  if ([[RI]]) {                    // 区分接收还是发送中断
    [[*p++ = SBUF;]]               // 读 SBUF 存入当前单元并后移
    [[RI = 0;]]                    // 必须软件清 RI
    count++;
  }
}

void main(void) {
  p = 0x20;                        // 指向首地址 20H
  TMOD = (TMOD & 0x0F) | 0x20;     // T1 方式 2
  [[TH1 = 0xE6; TL1 = 0xE6;]]      // 12MHz, 1200bps, SMOD=0
  PCON &= 0x7F;
  SCON = 0x50;                     // 方式 1, 允许接收
  TR1 = 1;
  [[ES = 1; EA = 1;]]              // 开串口中断与总中断
  while (count < 16);              // 等待收满 16 字节
  [[ES = 0;]]                      // 收满后关闭串口中断
  while (1);
}`
    }
  ],

  // 汇编 6 种寻址方式速查
  addressingModes: [
    { name: "立即寻址", feature: "操作数前有 #", example: "MOV A, #30H", result: "直接取常数 30H 送入 A（操作数就在指令码中）。" },
    { name: "寄存器寻址", feature: "R0–R7、A、B、DPTR", example: "MOV A, R0", result: "取当前工作寄存器 R0 中的值送入 A。" },
    { name: "直接寻址", feature: "无前缀的 8 位地址", example: "MOV A, 30H", result: "把片内 RAM（或 SFR）地址 30H 单元里存放的内容送入 A。" },
    { name: "寄存器间接寻址", feature: "前有 @（仅 R0/R1/DPTR）", example: "MOV A, @R0", result: "若 R0=30H，则到 RAM[30H] 处取出内容送入 A。" },
    { name: "变址寻址（查表）", feature: "@A+DPTR 或 @A+PC", example: "MOVC A, @A+DPTR", result: "用于从程序存储器 ROM 常数表读取数据：ROM[DPTR+A]。" },
    { name: "位寻址 / 相对寻址", feature: "位名或 rel 偏移量", example: "SETB P1.0 / SJMP rel", result: "SETB 仅把 P1.0 置 1；SJMP 转移目标 = PC + 2 + rel。" }
  ],

  // 6 道交互式“读两条汇编算结果”追踪题
  asmDrills: [
    {
      id: "asm-1",
      title: "寻址对照①：立即寻址 vs 直接寻址",
      given: "已知片内 RAM[30H] = 56H。执行以下两条指令后，A 的值分别是多少？（填第二个指令后的 A，如 56H）",
      code: "MOV A, #30H\nMOV A, 30H",
      answer: "56H",
      accept: ["56h", "56", "0x56"],
      steps: "第 1 条 MOV A, #30H：# 代表立即数，A = 30H。\n第 2 条 MOV A, 30H：无 # 代表直接寻址，去片内 RAM 的 30H 单元取数，A = 56H。"
    },
    {
      id: "asm-2",
      title: "寻址对照②：间接寻址 @R0",
      given: "已知 R0 = 30H，片内 RAM[30H] = 55H，RAM[55H] = AAH。执行后 A = ?",
      code: "MOV A, @R0",
      answer: "55H",
      accept: ["55h", "55", "0x55"],
      steps: "@R0 表示寄存器间接寻址，R0 里存的是地址 30H，所以取出的是 RAM[30H] 里的内容 55H（不是 30H，也不是二次间接的 AAH）。"
    },
    {
      id: "asm-3",
      title: "带进位加法③：ADDC（进入时 CY=1）",
      given: "已知执行前 CY = 1。依次执行下列两条指令后，A = ?",
      code: "MOV A, #2FH\nADDC A, #01H",
      answer: "31H",
      accept: ["31h", "31", "0x31"],
      steps: "第 1 条 A = 2FH。\n第 2 条是 ADDC（带进位加法），计算 2FH + 01H + CY = 2FH + 01H + 1 = 31H！\n易错点：普通 ADD 不加 CY（结果为 30H），考试时务必看清有没有字母 C。"
    },
    {
      id: "asm-4",
      title: "带进位加法④：ADDC（进入时 CY=0）",
      given: "已知执行前 CY = 0。依次执行下列两条指令后，A = ?",
      code: "MOV A, #2FH\nADDC A, #01H",
      answer: "30H",
      accept: ["30h", "30", "0x30"],
      steps: "因为进入时 CY=0，所以 2FH + 01H + 0 = 30H。注意缺 CY 初始值时不能乱猜答案！"
    },
    {
      id: "asm-5",
      title: "变址查表⑤：MOVC A, @A+DPTR",
      given: "已知程序存储器 ROM[1000H]=11H，ROM[1001H]=22H，ROM[1002H]=33H。执行后 A = ?",
      code: "MOV DPTR, #1000H\nMOV A, #02H\nMOVC A, @A+DPTR",
      answer: "33H",
      accept: ["33h", "33", "0x33"],
      steps: "DPTR + A = 1000H + 02H = 1002H。\nMOVC 从程序存储器 ROM 的 1002H 单元读取表项，得 A = 33H。"
    },
    {
      id: "asm-6",
      title: "位寻址⑥：SETB 仅修改单一位",
      given: "已知执行前 P1 锁存器为 F0H（1111 0000B）。执行 SETB P1.0 后，P1 = ?",
      code: "SETB P1.0",
      answer: "F1H",
      accept: ["f1h", "f1", "0xf1"],
      steps: "SETB 是位操作指令，只把 P1.0 置为 1，其余位保持不变：1111 0000B → 1111 0001B = F1H（绝不是整个 P1 赋为 01H！）。"
    }
  ],

  // 5 个中断源全景表
  interruptTable: [
    { order: "1 (最高)", name: "外部中断 0 (INT0)", pin: "P3.2", num: "interrupt 0", addr: "0003H", flag: "IE0 (TCON.1)", enable: "EX0 (IE.0)", clear: "边沿：硬件自动清；低电平：外部撤销低电平" },
    { order: "2", name: "定时/计数器 0 (T0)", pin: "P3.4 (计数)", num: "interrupt 1", addr: "000BH", flag: "TF0 (TCON.5)", enable: "ET0 (IE.1)", clear: "响应中断硬件自动清；轮询时需软件清" },
    { order: "3", name: "外部中断 1 (INT1)", pin: "P3.3", num: "interrupt 2", addr: "0013H", flag: "IE1 (TCON.3)", enable: "EX1 (IE.2)", clear: "边沿：硬件自动清；低电平：外部撤销低电平" },
    { order: "4", name: "定时/计数器 1 (T1)", pin: "P3.5 (计数)", num: "interrupt 3", addr: "001BH", flag: "TF1 (TCON.7)", enable: "ET1 (IE.3)", clear: "响应中断硬件自动清；轮询时需软件清" },
    { order: "5 (最低)", name: "串行口中断 (UART)", pin: "P3.0/P3.1", num: "interrupt 4", addr: "0023H", flag: "RI(SCON.0)/TI(SCON.1)", enable: "ES (IE.4)", clear: "必须软件判断并分别清零（读/写 SBUF 不清！）" }
  ],

  // 7 个核心寄存器 8 位结构卡片
  registers: [
    {
      name: "PSW（D0H · 可位寻址）",
      desc: "程序状态字：算术标志与工作寄存器组选择",
      bits: [
        { idx: "D7", name: "CY", desc: "进位/借位" },
        { idx: "D6", name: "AC", desc: "半进位" },
        { idx: "D5", name: "F0", desc: "用户标志" },
        { idx: "D4", name: "RS1", desc: "组选择高" },
        { idx: "D3", name: "RS0", desc: "组选择低" },
        { idx: "D2", name: "OV", desc: "溢出标志" },
        { idx: "D1", name: "—", desc: "保留未用" },
        { idx: "D0", name: "P", desc: "奇偶(偶0奇1)" }
      ]
    },
    {
      name: "TCON（88H · 可位寻址）",
      desc: "定时器/外部中断控制寄存器（留意 IE0=TCON.1, IE1=TCON.3）",
      bits: [
        { idx: "D7", name: "TF1", desc: "T1溢出标志" },
        { idx: "D6", name: "TR1", desc: "T1启停控制" },
        { idx: "D5", name: "TF0", desc: "T0溢出标志" },
        { idx: "D4", name: "TR0", desc: "T0启停控制" },
        { idx: "D3", name: "IE1", desc: "INT1请求" },
        { idx: "D2", name: "IT1", desc: "1边沿0电平" },
        { idx: "D1", name: "IE0", desc: "INT0请求" },
        { idx: "D0", name: "IT0", desc: "1边沿0电平" }
      ]
    },
    {
      name: "TMOD（89H · 不可位寻址）",
      desc: "定时器工作方式寄存器：高 4 位 T1，低 4 位 T0",
      bits: [
        { idx: "D7", name: "GATE", desc: "T1门控" },
        { idx: "D6", name: "C/T", desc: "0定时1计数" },
        { idx: "D5", name: "M1", desc: "T1方式高" },
        { idx: "D4", name: "M0", desc: "T1方式低" },
        { idx: "D3", name: "GATE", desc: "T0门控" },
        { idx: "D2", name: "C/T", desc: "0定时1计数" },
        { idx: "D1", name: "M1", desc: "T0方式高" },
        { idx: "D0", name: "M0", desc: "T0方式低" }
      ]
    },
    {
      name: "IE（A8H · 可位寻址）",
      desc: "中断允许寄存器：EA 为总开关（注意区别于 /EA 引脚）",
      bits: [
        { idx: "D7", name: "EA", desc: "总允许开关" },
        { idx: "D6", name: "—", desc: "未用" },
        { idx: "D5", name: "ET2", desc: "8052 T2" },
        { idx: "D4", name: "ES", desc: "串口允许" },
        { idx: "D3", name: "ET1", desc: "T1允许" },
        { idx: "D2", name: "EX1", desc: "INT1允许" },
        { idx: "D1", name: "ET0", desc: "T0允许" },
        { idx: "D0", name: "EX0", desc: "INT0允许" }
      ]
    },
    {
      name: "IP（B8H · 可位寻址）",
      desc: "中断优先级寄存器：1 高优先级，0 低优先级（不负责开关中断）",
      bits: [
        { idx: "D7", name: "—", desc: "未用" },
        { idx: "D6", name: "—", desc: "未用" },
        { idx: "D5", name: "PT2", desc: "8052 T2" },
        { idx: "D4", name: "PS", desc: "串口优先" },
        { idx: "D3", name: "PT1", desc: "T1优先" },
        { idx: "D2", name: "PX1", desc: "INT1优先" },
        { idx: "D1", name: "PT0", desc: "T0优先" },
        { idx: "D0", name: "PX0", desc: "INT0优先" }
      ]
    },
    {
      name: "SCON（98H · 可位寻址）",
      desc: "串口控制寄存器：决定工作方式、接收使能与收发中断标志",
      bits: [
        { idx: "D7", name: "SM0", desc: "方式高位" },
        { idx: "D6", name: "SM1", desc: "方式低位" },
        { idx: "D5", name: "SM2", desc: "多机通信" },
        { idx: "D4", name: "REN", desc: "允许接收" },
        { idx: "D3", name: "TB8", desc: "发送第9位" },
        { idx: "D2", name: "RB8", desc: "接收第9位" },
        { idx: "D1", name: "TI", desc: "发送中断" },
        { idx: "D0", name: "RI", desc: "接收中断" }
      ]
    },
    {
      name: "PCON（87H · 不可位寻址）",
      desc: "电源控制寄存器：最高位 SMOD 控制波特率倍增（不在 SCON！）",
      bits: [
        { idx: "D7", name: "SMOD", desc: "波特率×2" },
        { idx: "D6", name: "—", desc: "未用" },
        { idx: "D5", name: "—", desc: "未用" },
        { idx: "D4", name: "—", desc: "未用" },
        { idx: "D3", name: "GF1", desc: "通用标志1" },
        { idx: "D2", name: "GF0", desc: "通用标志0" },
        { idx: "D1", name: "PD", desc: "掉电模式" },
        { idx: "D0", name: "IDL", desc: "空闲模式" }
      ]
    }
  ],

  // 30 张精选高频闪卡
  flashcards: [
    { id: "fc-1", cat: "第1章", q: "8 位有符号数 −5 的原码、反码、补码分别是多少？", a: "原码：1000 0101B\n反码：1111 1010B\n补码：1111 1011B（FBH）\n反查验证：256 − FBH = 256 − 251 = 5。" },
    { id: "fc-2", cat: "第1章", q: "8 位补码和 8 位无符号数的表示范围分别是？", a: "8 位补码：−128 ~ +127\n8 位无符号：0 ~ 255\n（非负数在固定位宽下原码 = 反码 = 补码）" },
    { id: "fc-3", cat: "第1章", q: "十进制 14 的 8421 BCD 码和普通二进制有什么区别？", a: "8421 BCD 码：0001 0100B（每个十进制位独立占 4 位）\n普通二进制：1110B\n例：106 的 BCD 码是 0001 0000 0110B。" },
    { id: "fc-4", cat: "第1章", q: "记住哪 3 个基准 ASCII 码就能快速推算字母和数字？", a: "字符 '0' = 30H（注意数值 0 是 00H）\n大写 'A' = 41H\n小写 'a' = 61H（小写比大写大 20H）" },
    { id: "fc-5", cat: "第1章", q: "奇校验和偶校验统计的是哪些位？", a: "统计“数据位 + 校验位”中 1 的总个数。\n• 奇校验：使 1 的总个数为奇数\n• 偶校验：使 1 的总个数为偶数" },
    { id: "fc-6", cat: "第1章", q: "8 位加法中 CY（进位）和 OV（溢出）的区别是什么？", a: "• CY（无符号）：看最高位 D7 是否产生进位/借位。\n• OV（有符号）：看“同号相加而结果异号”，或 C7 ⊕ C6。\n例：70H + 39H = A9H → CY=0，OV=1（112+57=169 > +127）。" },
    { id: "fc-7", cat: "第3章", q: "请按顺序默出 P3.0–P3.7 的第二功能。", a: "P3.0=RXD  P3.1=TXD\nP3.2=/INT0  P3.3=/INT1\nP3.4=T0  P3.5=T1\nP3.6=/WR  P3.7=/RD\n（斜线表示低电平有效）" },
    { id: "fc-8", cat: "第3章", q: "芯片的 /EA 引脚与中断允许寄存器里的 IE.EA 有什么区别？", a: "• /EA 引脚（31 脚）：接低电平仅从片外 ROM 取指；接高电平优先访问片内 ROM。\n• IE.EA（AFH）：中断总允许位，置 1 才允许 CPU 响应各中断源。" },
    { id: "fc-9", cat: "第3章", q: "ALE 和 /PSEN 引脚的作用分别是什么？", a: "• ALE（地址锁存允许）：锁存 P0 口分时复用的低 8 位地址 A0–A7。\n• /PSEN（程序存储允许）：片外程序存储器的读选通信号（低有效）。" },
    { id: "fc-10", cat: "第3章", q: "程序计数器 PC 是几位？它存放的是指令还是地址？", a: "PC 是 16 位加 1 计数器（可寻址 64KB ROM）。\n它存放的是“下一条待取指令字节的程序存储器地址”，不是指令本身！复位时 PC=0000H。" },
    { id: "fc-11", cat: "第3章", q: "RS1:RS0 = 11 时选中的是哪组工作寄存器？字节地址范围是多少？", a: "第 3 组 R0–R7，字节地址范围是 18H–1FH。\n（00→00H–07H；01→08H–0FH；10→10H–17H；11→18H–1FH）" },
    { id: "fc-12", cat: "第3章", q: "片内 RAM 位寻址区范围？如何换算位地址？", a: "字节地址 20H–2FH（16 字节），对应位地址 00H–7FH（128 位）。\n公式：位地址 = (字节地址 − 20H) × 8 + 位序号。\n例：22H.3 → 2×8+3 = 19 = 13H。" },
    { id: "fc-13", cat: "第3章", q: "经典 8051 复位后，哪些关键寄存器不是 00H？", a: "PC = 0000H（是 0），但：\n• SP = 07H（堆栈从 08H 开始）\n• P0、P1、P2、P3 锁存器 = FFH\nRST 需持续高电平至少 2 个机器周期才能复位。" },
    { id: "fc-14", cat: "第3章", q: "经典 12T、12MHz 下，振荡/状态/机器周期分别是多少？", a: "• 振荡周期 = 1/12MHz ≈ 83.33 ns\n• 状态周期 = 2/12MHz ≈ 166.67 ns\n• 机器周期 = 12/12MHz = 1 μs\n（指令耗时再乘该指令占用的机器周期数）" },
    { id: "fc-15", cat: "第4章", q: "如何用符号秒辨 MOV A,#30H、MOV A,30H、MOV A,@R0？", a: "• #30H：立即寻址，取常数 30H。\n• 30H：直接寻址，取 RAM[30H] 的内容。\n• @R0：寄存器间接寻址，取 RAM[R0] 的内容。" },
    { id: "fc-16", cat: "第4章", q: "执行 MOV A,#2FH; ADDC A,#01H，为什么不能直接写 30H？", a: "因为 ADDC 是带进位加法，会加上执行前的 CY！\n• 若 CY=1，结果 = 2FH + 01H + 1 = 31H。\n• 若 CY=0，结果 = 30H。\n普通 ADD 才不加 CY。" },
    { id: "fc-17", cat: "第4章", q: "C51 表 4-4 的 bit、sbit、sfr、sfr16 各有什么作用？", a: "• bit：声明位变量（位于 20H–2FH 位区）。\n• sbit：映射可位寻址 SFR 或 bdata 变量的某一位。\n• sfr：定义 8 位特殊功能寄存器。\n• sfr16：定义 16 位特殊功能寄存器（如 DPTR）。" },
    { id: "fc-18", cat: "第4章", q: "MOVC、MOVX 和 absacc.h 中的 XBYTE 分别访问哪个空间？", a: "• MOVC / CBYTE：访问程序存储器 ROM。\n• MOVX / XBYTE：访问片外数据存储器 RAM（16 位常用 DPTR）。\n• DBYTE：片内 RAM；PBYTE：片外分页 RAM。" },
    { id: "fc-19", cat: "第5章", q: "为什么经典 8051 的 P0 口作普通输出口必须外接上拉电阻？", a: "因为 P0 口内部没有上拉电阻，作普通 GPIO 输出时为开漏结构；写 1 仅释放引脚，须外接上拉电阻才能输出高电平。（复用外部地址/数据总线时除外）" },
    { id: "fc-20", cat: "第5章", q: "共阴极与共阳极数码管显示“1”和“8”的段码是多少？（dp=0, bit0=a）", a: "• 共阴极（高电平亮）：'1'=06H，'8'=7FH。\n• 共阳极（低电平亮）：'1'=F9H，'8'=80H。\n（同一位序无反相时两者按位取反）" },
    { id: "fc-21", cat: "第5章", q: "动态扫描数码管切换每一位时，标准的三步防重影顺序是什么？", a: "① 先关所有位选（消隐，防上一位残影串扰）\n② 送当前位的新段码\n③ 再打开当前位的位选并短延时（1–5ms）" },
    { id: "fc-22", cat: "第6章", q: "列出经典 8051 的 5 个中断源、入口地址与 C51 interrupt 编号。", a: "INT0：0003H (interrupt 0)\nT0：  000BH (interrupt 1)\nINT1：0013H (interrupt 2)\nT1：  001BH (interrupt 3)\n串口：0023H (interrupt 4)\n（相邻入口间隔 8 字节）" },
    { id: "fc-23", cat: "第6章", q: "哪个中断标志由硬件自动清零，哪个要外部撤销，哪个要软件清零？", a: "• 硬件自动清零：T0/T1 溢出(TF0/TF1，仅中断响应时)、下降沿 INT0/INT1(IE0/IE1)。\n• 外部撤销：低电平触发 INT0/INT1（只清 IE0 没用）。\n• 软件清零：串口 RI 和 TI（读/写 SBUF 不清！），以及轮询模式下的 TF0/TF1。" },
    { id: "fc-24", cat: "第6章", q: "TCON 中 IE0/IE1 和 IT0/IT1 的准确位号分别是？", a: "D0=IT0、D1=IE0、D2=IT1、D3=IE1\nD4=TR0、D5=TF0、D6=TR1、D7=TF1\n（注意纠正错误说法：IE0 不是 TCON.0，而是 TCON.1！）" },
    { id: "fc-25", cat: "第7章", q: "定时器方式 0、1、2、3 的位数、模数和特点？", a: "• 方式 0：13 位 / 8192（TH=X/32, TL=X%32）\n• 方式 1：16 位 / 65536（溢出不重装，需 ISR 内重装）\n• 方式 2：8 位 / 256（TH 存重装值自动装入 TL）\n• 方式 3：T0 拆成两个 8 位（TL0 原控，TH0 借 TR1/TF1）" },
    { id: "fc-26", cat: "第7章", q: "TMOD 每 4 位从高到低的顺序是什么？它能位寻址吗？", a: "顺序：GATE | C/T | M1 | M0（高 4 位 T1，低 4 位 T0）。\n地址 89H，不能位寻址！必须整字节赋值，例如 TMOD = (TMOD & 0xF0) | 0x01;。" },
    { id: "fc-27", cat: "第8章", q: "串口方式 0、1、2、3 的帧结构与波特率公式？", a: "• 方式 0：同步移位 8 位，fosc / 12\n• 方式 1：异步 10 位，(2^SMOD / 32) × T1 溢出率\n• 方式 2：异步 11 位，(2^SMOD / 64) × fosc\n• 方式 3：异步 11 位，同方式 1" },
    { id: "fc-28", cat: "第8章", q: "SMOD 位在哪个寄存器里？它从 0 改为 1 波特率怎么变？", a: "SMOD 位于 PCON.7（87H，不可位寻址），不在 SCON 里！\n方式 1/2/3 中 SMOD 从 0 改为 1，波特率翻倍（×2）。" },
    { id: "fc-29", cat: "第8章", q: "串口方式 1 波特率 9600 Bd，每秒最多能连续传多少个 8 位字符？", a: "最多 960 个字符/秒！\n因为方式 1 每帧占 10 位（1 起始 + 8 数据 + 1 停止），9600 ÷ 10 = 960 字符/秒，单帧耗时约 1.042 ms。" },
    { id: "fc-30", cat: "第9章", q: "2KB 存储器从 8000H 开始连续按字节编址，末地址是多少？", a: "2KB = 2 × 1024 = 2048 = 0800H。\n末地址 = 首地址 + 容量 − 1 = 8000H + 0800H − 1 = 87FFH。\n（核查：87FFH − 8000H + 1 = 0800H）" }
  ],

  // 25 题客观模考（20 道真题单选 + 5 道录音重点精选辨析）
  quizObjective: [
    { id: "qz-1", tag: "期中真题", q: "单片机是将微处理器、存储器、I/O接口、定时器/计数器和中断系统集成在一块芯片上的微型计算机，又常被称为（ ）。", options: ["A. 微处理器", "B. 微控制器", "C. 数字信号处理器", "D. 嵌入式系统"], answer: 1, exp: "微控制器（MCU）是单片机的另一称谓；MPU 仅指 CPU。" },
    { id: "qz-2", tag: "期中真题", q: "与十进制数 25 相等的二进制数是（ ）。", options: ["A. 11001B", "B. 10101B", "C. 11010B", "D. 10011B"], answer: 0, exp: "25 = 16 + 8 + 1 = 11001B。" },
    { id: "qz-3", tag: "期中真题", q: "与十进制数 100 相等的十六进制数是（ ）。", options: ["A. 64H", "B. 68H", "C. 63H", "D. 60H"], answer: 0, exp: "100 = 6×16 + 4 = 64H。" },
    { id: "qz-4", tag: "期中真题", q: "在 80C51 应用系统开发中，用于编辑、编译、连接源程序并生成可下载代码的集成开发环境是（ ）。", options: ["A. Proteus", "B. Keil μVision", "C. MATLAB", "D. Visual Studio"], answer: 1, exp: "Keil μVision 用于编写编译；Proteus 主要用于电路仿真。" },
    { id: "qz-5", tag: "期中真题", q: "80C51 单片机复位引脚 RST 需保持（ ）以上高电平才能复位。", options: ["A. 1 个时钟周期", "B. 2 个机器周期", "C. 1 个机器周期", "D. 4 个状态周期"], answer: 1, exp: "2 个机器周期 = 24 个振荡周期。" },
    { id: "qz-6", tag: "期中真题", q: "80C51 单片机中，1 个机器周期等于（ ）个时钟周期（12T）。", options: ["A. 1", "B. 4", "C. 12", "D. 6"], answer: 2, exp: "1 机器周期 = 6 状态周期 = 12 时钟周期。" },
    { id: "qz-7", tag: "期中真题", q: "80C51 片内 RAM 中，工作寄存器 R0~R7 所在的地址范围是（ ）。", options: ["A. 00H~1FH", "B. 20H~2FH", "C. 30H~7FH", "D. 80H~FFH"], answer: 0, exp: "00H~1FH 分 4 组工作寄存器，每组 8 字节。" },
    { id: "qz-8", tag: "期中真题", q: "80C51 片内 RAM 中，既能字节寻址又能位寻址的区域是（ ）。", options: ["A. 00H~1FH", "B. 20H~2FH", "C. 30H~7FH", "D. 80H~FFH"], answer: 1, exp: "20H~2FH 共 16 字节 128 位，位地址 00H~7FH。" },
    { id: "qz-9", tag: "期中真题", q: "指令 MOV A, #30H 中，操作数 #30H 采用的寻址方式是（ ）。", options: ["A. 直接寻址", "B. 立即寻址", "C. 寄存器寻址", "D. 寄存器间接寻址"], answer: 1, exp: "# 表示立即数，属于立即寻址。" },
    { id: "qz-10", tag: "期中真题", q: "指令 MOV A, @R0 中，寄存器 R0 中存放的是（ ）。", options: ["A. 操作数本身", "B. 操作数所在的地址", "C. 指令操作码", "D. 程序计数器值"], answer: 1, exp: "@R0 是寄存器间接寻址，R0 存地址指针。" },
    { id: "qz-11", tag: "期中真题", q: "用于从程序存储器读取常数表（查表）的指令是（ ）。", options: ["A. MOV", "B. MOVC", "C. MOVX", "D. PUSH"], answer: 1, exp: "MOVC 读 ROM 常数表；MOVX 访问片外 RAM。" },
    { id: "qz-12", tag: "期中真题", q: "80C51 四个并行口中，作普通 I/O 使用时内部无上拉电阻、需要外接上拉的是（ ）。", options: ["A. P0", "B. P1", "C. P2", "D. P3"], answer: 0, exp: "P0 作普通输出口为开漏输出，必须外接上拉电阻。" },
    { id: "qz-13", tag: "期中真题", q: "80C51 中 P3.0 和 P3.1 引脚的第二功能分别是（ ）。", options: ["A. INT0、INT1", "B. T0、T1", "C. RXD、TXD", "D. WR、RD"], answer: 2, exp: "P3.0=RXD，P3.1=TXD。" },
    { id: "qz-14", tag: "期中真题", q: "经典 80C51 共有（ ）个中断源，可设置为（ ）级中断优先级。", options: ["A. 5，1", "B. 5，2", "C. 6，2", "D. 4，2"], answer: 1, exp: "5 个中断源，2 级优先级（IP 控制高/低）。" },
    { id: "qz-15", tag: "期中真题", q: "80C51 外部中断 0（INT0）的中断服务程序入口地址是（ ）。", options: ["A. 0000H", "B. 0003H", "C. 000BH", "D. 0013H"], answer: 1, exp: "INT0=0003H，T0=000BH，INT1=0013H，T1=001BH，串口=0023H。" },
    { id: "qz-16", tag: "重点测试", q: "下面哪种方式适合用于处理外部突发事件？（ ）", options: ["A. DMA", "B. 无条件传送", "C. 中断", "D. 条件查询传送"], answer: 2, exp: "中断具有实时响应外部突发事件的能力。" },
    { id: "qz-17", tag: "重点测试", q: "定时器/计数器工作于方式 1 时，其计数器为几位？（ ）", options: ["A. 8 位", "B. 16 位", "C. 14 位", "D. 13 位"], answer: 1, exp: "方式 0=13 位，方式 1=16 位，方式 2=8 位自动重装。" },
    { id: "qz-18", tag: "重点测试", q: "控制串行接口工作方式的寄存器是（ ）。", options: ["A. TCON", "B. PCON", "C. SCON", "D. TMOD"], answer: 2, exp: "SCON 的 SM0/SM1 决定串口 4 种工作方式。" },
    { id: "qz-19", tag: "重点测试", q: "若振荡频率为 12MHz，定时/计数器在方式 0 下最大定时时间为（ ）。", options: ["A. 8.192ms", "B. 65.536ms", "C. 0.256ms", "D. 16.384ms"], answer: 0, exp: "方式 0 为 13 位（模 8192），12MHz 下 1 计 = 1μs，最大 8192×1μs = 8.192ms。" },
    { id: "qz-20", tag: "重点测试", q: "【补充】T1 作为波特率发生器时，通常工作于哪种定时器方式？", options: ["A. 方式 0", "B. 方式 1", "C. 方式 2（8位自动重装）", "D. 方式 3"], answer: 2, exp: "方式 2 溢出后自动将 TH1 重装入 TL1，无软件重装误差。" },
    { id: "qz-21", tag: "录音重点", q: "8 位加法执行 70H + 39H 后，CY 和 OV 标志分别为（ ）。", options: ["A. CY=0, OV=0", "B. CY=0, OV=1", "C. CY=1, OV=0", "D. CY=1, OV=1"], answer: 1, exp: "70H+39H=A9H，无第 9 位进位 CY=0；两正数 112+57=169 > +127 溢出变负，OV=1。" },
    { id: "qz-22", tag: "录音重点", q: "关于中断标志清零，以下说法正确的是（ ）。", options: ["A. 低电平触发 INT0 只需在 ISR 内写 IE0=0", "B. 读 SBUF 会自动清零 RI", "C. 串口 RI 和 TI 必须由软件清零", "D. T0 溢出在轮询时会自动清零 TF0"], answer: 2, exp: "低电平需外部撤销；读/写 SBUF 不清 RI/TI；轮询 TF0 必须手动清零；只有响应中断时 TF0 和边沿 IE0 才硬件自动清零。" },
    { id: "qz-23", tag: "录音重点", q: "经典 8051 在 12MHz（12T）下，T0 方式 2 定时 250μs，TH0/TL0 应装（ ）。", options: ["A. 06H", "B. FAH", "C. 18H", "D. B0H"], answer: 0, exp: "方式 2 模数 256，N=250，256−250=6=06H。" },
    { id: "qz-24", tag: "录音重点", q: "关于波特率倍增位 SMOD，下列说法正确的是（ ）。", options: ["A. 位于 SCON.7", "B. 位于 PCON.7，可位寻址", "C. 位于 PCON.7，不可位寻址，置 1 使波特率翻倍", "D. 仅对方式 0 有效"], answer: 2, exp: "SMOD 在 PCON(87H，不可位寻址) 最高位，对方式 1/2/3 波特率翻倍。" },
    { id: "qz-25", tag: "录音重点", q: "一片 4KB 的存储器从 4000H 开始连续按字节编址，其末地址是（ ）。", options: ["A. 4FFFH", "B. 5000H", "C. 47FFH", "D. 7FFFH"], answer: 0, exp: "4KB = 4096 = 1000H；末地址 = 4000H + 1000H − 1 = 4FFFH。" }
  ],

  // 第二册 PDF 末页 8 题自测（100% 还原）
  pdfSelfCheck: [
    { id: "sc-1", q: "01｜写出 −13 的 8 位补码，以及十进制 13 的 8421 BCD。", a: "−13 的补码：1111 0011B（原码 1000 1101 → 反码 1111 0010 → +1）；\n13 的 8421 BCD：0001 0011B（每个十进制位各占 4 位）。→ 见 PDF 第 02 页" },
    { id: "sc-2", q: "02｜A=7FH，执行 ADD A,#01H。新 A、CY、AC、OV、P 分别是多少？", a: "7FH + 01H = 80H（1000 0000B）。\nCY=0（无第9位进位）、AC=1（F+1=10H 有半进位）、OV=1（正+正变负，溢出）、P=1（80H 有 1 个 1，奇数）。→ 见 PDF 第 02 页" },
    { id: "sc-3", q: "03｜已知 RAM[30H]=55H、R0=30H。MOV A,#30H 和 MOV A,@R0 的结果为何不同？", a: "#30H 是立即寻址，直接取常数 30H；\n@R0 是寄存器间接寻址，取 R0 所指地址 30H 单元中的内容 55H。→ 见 PDF 第 04 页" },
    { id: "sc-4", q: "04｜LED 由 VCC 经电阻接到 P1.0（低有效）；数码管为共阳。若显示“1”，对应的 b、c 段要输出 0 还是 1？", a: "共阳极在无反相驱动下亮段输出 0（低有效）；题中 LED 低有效点亮同样须输出 P1.0=0。→ 见 PDF 第 04–05 页" },
    { id: "sc-5", q: "05｜INT0 配低电平触发，按键长按后中断反复出现。只在服务函数写 IE0=0 能解决吗？", a: "不能！低电平触发只要引脚仍保持低电平就会再次申请，必须让外部输入源撤销低电平（释放按键）才能彻底消除。→ 见 PDF 第 06 页" },
    { id: "sc-6", q: "06｜经典 12T、12 MHz，T0 方式 1 定时 1 ms。TH0 与 TL0 应各装多少？", a: "1 计 = 1μs，N = 1000。初值 X = 65536 − 1000 = 64536 = FC18H。\n故 TH0 = FCH（0xFC），TL0 = 18H（0x18）。→ 见 PDF 第 06–07 页" },
    { id: "sc-7", q: "07｜取 T1 初值 FDH 与 11.0592MHz 晶振，SMOD 从 0 改为 1，波特率如何变？", a: "SMOD 加倍因子由 2^0=1 变为 2^1=2，波特率由 9600 Bd 翻倍至 19 200 Bd。→ 见 PDF 第 08 页" },
    { id: "sc-8", q: "08｜一片 4 KB 存储器从 4000H 开始，按字节连续编址，末地址是多少？", a: "4KB = 4096 = 1000H。末地址 = 4000H + 1000H − 1 = 4FFFH。（5000H 是下一块的起点）→ 见 PDF 第 08–09 页" }
  ],

  // 4 道期末综合大题模考
  bigQuestions: [
    {
      id: "bq-1",
      title: "大题 1｜外部中断 + 共阳数码管综合（15 分）",
      prompt: "画出思路并编写 C51 程序：P1 口接一个共阳极数码管，INT0(P3.2) 接按键 K（按下接地），采用下降沿触发。主程序让数码管保持熄灭或显示 0；每按一次 K，在中断服务函数中让显示数字加 1（0→1→…→9→0 循环）。",
      rubric: ["sbit/code 共阳段码表正确（3分）", "主程序正确配置 IT0=1, EX0=1, EA=1（4分）", "interrupt 0 服务函数无参无返回值（3分）", "按键递增取模与 P1 输出段码正确（3分）", "电路说明含限流电阻与 P3.2 下拉按键（2分）"],
      answer: `【电路要点】共阳数码管 COM 接 +5V，a~g 经 220Ω–330Ω 电阻接 P1.0~P1.6；按键 K 一端接 P3.2(/INT0)，另一端接 GND（P3.2 内部有上拉）。

#include <reg51.h>
#define uchar unsigned char
uchar code tab[10] = {0xC0,0xF9,0xA4,0xB0,0x99,0x92,0x82,0xF8,0x80,0x90};
uchar num = 0;

void int0_isr(void) interrupt 0 {
  num = (num + 1) % 10;
  P1 = tab[num];
}

void main(void) {
  P1 = tab[0];
  IT0 = 1;  // 下降沿触发
  EX0 = 1;  // 允许 INT0 中断
  EA  = 1;  // 开总中断
  while (1);
}`
    },
    {
      id: "bq-2",
      title: "大题 2｜定时器方式 1 矩形脉冲计算与编程（15 分）",
      prompt: "设系统晶振 fosc = 12MHz（12T），使用定时器 T0 方式 1 中断法在 P2.7 引脚输出高电平 40ms、低电平 360ms（周期 400ms）的连续矩形脉冲。写出初值计算过程与完整 C51 程序。",
      rubric: ["机器周期 1μs 与最大公约数 40ms 选取正确（3分）", "初值 65536−40000=25536=63C0H 计算正确（4分）", "TMOD=0x01, ET0=1, EA=1, TR0=1 初始化（3分）", "ISR 内重装 TH0/TL0 并用 0~9 软计数控制占空比（5分）"],
      answer: `【初值计算】
• Tcy = 12 / 12MHz = 1μs。高 40ms 与低 360ms 的最大公约数为 40ms。
• 每次定时 40ms 需计数 N = 40000。
• X = 65536 − 40000 = 25536 = 63C0H → TH0 = 0x63, TL0 = 0xC0。
• 10 个 40ms 构成 400ms 周期：第 0 段 P2.7=1，第 1~9 段 P2.7=0。

#include <reg51.h>
sbit PULSE = P2^7;
unsigned char cnt = 0;

void t0_isr(void) interrupt 1 {
  TH0 = 0x63; TL0 = 0xC0;
  PULSE = (cnt == 0) ? 1 : 0;
  if (++cnt >= 10) cnt = 0;
}

void main(void) {
  TMOD = (TMOD & 0xF0) | 0x01;
  TH0 = 0x63; TL0 = 0xC0;
  PULSE = 1;
  ET0 = 1; EA = 1; TR0 = 1;
  while (1);
}`
    },
    {
      id: "bq-3",
      title: "大题 3｜串口方式 1 波特率计算与中断接收（20 分）",
      prompt: "设 8051 晶振为 11.0592MHz，串口方式 1，波特率 4800bps（SMOD=0），采用中断方式接收 10 个字节并依次存入片内 RAM 30H–39H。请写出 T1 初值推导过程与完整 C51 程序。",
      rubric: ["TMOD=0x20 与 SCON=0x50 正确（4分）", "TH1=TL1=0xFA 计算过程正确（5分）", "interrupt 4 中断内判断 RI、读 SBUF、清 RI（6分）", "指针指向 30H、计数满 10 关中断（5分）"],
      answer: `【波特率初值推导】
• 方式 1：Baud = (2^SMOD / 32) × fosc / [12 × (256 − TH1)]
• 代入 SMOD=0, Baud=4800, fosc=11059200：
  256 − TH1 = 11059200 / (12 × 32 × 4800) = 6
  TH1 = TL1 = 250 = FAH（0xFA）。

#include <reg51.h>
#define uchar unsigned char
uchar cnt = 0;
uchar data *p;

void uart_isr(void) interrupt 4 {
  if (RI) {
    *p++ = SBUF;
    RI = 0;
    cnt++;
  }
}

void main(void) {
  p = 0x30;
  TMOD = (TMOD & 0x0F) | 0x20;
  TH1 = 0xFA; TL1 = 0xFA;
  PCON &= 0x7F;
  SCON = 0x50;
  TR1 = 1; ES = 1; EA = 1;
  while (cnt < 10);
  ES = 0;
  while (1);
}`
    },
    {
      id: "bq-4",
      title: "大题 4｜外部存储器扩展地址范围与译码分析（10 分）",
      prompt: "现有一片 8KB 的 SRAM 芯片，按字节连续编址，要求将其地址范围安排在从 A000H 开始的区域。求：（1）末地址；（2）需要占用哪几根低位地址线作片内寻址？（3）完全译码时其余高位地址线应为何值？",
      rubric: ["8KB = 8192 = 2000H 换算正确（3分）", "末地址 A000H + 2000H − 1 = BFFFH（3分）", "片内地址线 A0–A12 共 13 根（2分）", "A15–A13 固定为 101B（2分）"],
      answer: `（1）容量换算与末地址：
  8KB = 8 × 1024 = 8192 字节 = 2000H。
  末地址 = A000H + 2000H − 1 = BFFFH。
  核查：(BFFFH − A000H) + 1 = 2000H = 8KB。

（2）片内地址线：
  2^13 = 8192，故需 13 根低位地址线 A0 ~ A12 接入芯片地址端。

（3）高位完全译码：
  A000H 高 4 位是 1010B，BFFFH 高 4 位是 1011B，不变的高 3 位是 A15 A14 A13 = 101B。`
    }
  ]
};
