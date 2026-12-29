window.MCU51Review = window.MCU51Review || {};

window.MCU51Review.HOMEWORK_DATA = {
  meta: {
    totalUnique: 62,
    note: "已合并重复的“重点章节测试(未提交/已完成)”；除平台客观选择题外，全部填空/计算/问答/编程答案均已按经典 8051 规范独立重新验算，不采用历史个人作答。",
    sources: [
      { id: "ALL", label: "全部 (62)" },
      { id: "习题1", label: "习题1·数制编码 (7)" },
      { id: "习题5", label: "习题5·I/O与数码管 (3)" },
      { id: "习题6", label: "习题6·中断 (2)" },
      { id: "习题7", label: "习题7·定时器 (3)" },
      { id: "习题8", label: "习题8·串口 (4)" },
      { id: "期中考试", label: "期中考试 (29)" },
      { id: "重点章节测试", label: "重点章节测试 (14)" }
    ]
  },

  questions: [
    // ==================== 习题 1（7 题） ====================
    {
      id: "hw1-1",
      source: "习题1",
      no: 1,
      type: "fill",
      typeLabel: "填空题",
      points: 5,
      wasWrong: false,
      stem: "1.10 写出下列真值对应的原码和补码的形式：\n(2) X = −71D\n原码：( )B    补码：( )B",
      answer: "原码：11000111B；补码：10111001B",
      analysis: "① 绝对值 71 = 64 + 4 + 2 + 1 = 01000111B。\n② 负数原码最高位置 1 → 11000111B。\n③ 反码保留符号位其余取反 → 10111000B。\n④ 补码 = 反码 + 1 → 10111001B（B9H，验证：256−185=71）。"
    },
    {
      id: "hw1-2",
      source: "习题1",
      no: 2,
      type: "fill",
      typeLabel: "填空题",
      points: 5,
      wasWrong: false,
      stem: "1.15 若给字符 4 和 9 的 ASCII 码加奇校验（校验位置最高位 D7），应是多少？",
      answer: "34H；B9H",
      analysis: "① 字符 '4' 的 ASCII 码为 34H = 0011 0100B，含 3 个 1（已是奇数）→ 奇校验位取 0 → 0011 0100B = 34H。\n② 字符 '9' 的 ASCII 码为 39H = 0011 1001B，含 4 个 1（偶数）→ 奇校验位取 1 → 1011 1001B = B9H。"
    },
    {
      id: "hw1-3",
      source: "习题1",
      no: 3,
      type: "fill",
      typeLabel: "填空题",
      points: 5,
      wasWrong: false,
      stem: "1.9 完成数制转换：\n(1) 10100110B = ( )D = ( )H",
      answer: "166；A6",
      analysis: "① 转十进制：128 + 32 + 4 + 2 = 166。\n② 转十六进制（4 位一组）：1010 = A，0110 = 6 → A6H。"
    },
    {
      id: "hw1-4",
      source: "习题1",
      no: 4,
      type: "fill",
      typeLabel: "填空题",
      points: 5,
      wasWrong: false,
      stem: "1.10 写出下列真值对应的原码和补码的形式：\n(3) X = +1001001B\n原码：( )B    补码：( )B",
      answer: "原码：01001001B；补码：01001001B",
      analysis: "正数在固定 8 位字长下，原码 = 反码 = 补码，符号位为 0。"
    },
    {
      id: "hw1-5",
      source: "习题1",
      no: 5,
      type: "fill",
      typeLabel: "填空题",
      points: 5,
      wasWrong: false,
      stem: "1.14 请写出下列字符串的 ASCII 码：\n4A3=!",
      answer: "34H，41H，33H，3DH，21H",
      analysis: "查表 1-5：'4'=34H、'A'=41H、'3'=33H、'='=3DH、'!'=21H。"
    },
    {
      id: "hw1-6",
      source: "习题1",
      no: 6,
      type: "fill",
      typeLabel: "填空题",
      points: 5,
      wasWrong: false,
      stem: "1.10 写出下列真值对应的原码和补码的形式：\n(1) X = −1110011B  （已修正原题干 OCR 错字 l→1）\n原码：( )B    补码：( )B",
      answer: "原码：11110011B；补码：10001101B",
      analysis: "① 7 位数值 1110011B 前补符号位 1 得原码 11110011B。\n② 保留符号位其余取反得反码 10001100B。\n③ 加 1 得补码 10001101B。"
    },
    {
      id: "hw1-7",
      source: "习题1",
      no: 7,
      type: "fill",
      typeLabel: "填空题",
      points: 5,
      wasWrong: false,
      stem: "1.9 完成下列数制的转换：\n(2) 0.11B = ( )D",
      answer: "0.75",
      analysis: "0.11B = 1 × 2⁻¹ + 1 × 2⁻² = 0.5 + 0.25 = 0.75D。"
    },

    // ==================== 习题 5（3 题，全部补全标准答案） ====================
    {
      id: "hw5-1",
      source: "习题5",
      no: 1,
      type: "essay",
      typeLabel: "设计/编程题",
      points: 10,
      wasWrong: false,
      stem: "【习题5.1(4)】设计 51 单片机与 8 个发光二极管相连的电路，编程使相邻的 4 个 LED 为一组，两组 LED 每隔 0.5s 交替发亮一次，周而复始。",
      answer: `【电路连接说明】
8 个 LED（D1–D8）采用共阳极接法：阳极全部接 +5V(VCC)，阴极各自经 220Ω–330Ω 限流电阻接 AT89C51 的 P1.0–P1.7（输出低电平 0 点亮）。

【标准 C51 程序】
#include <reg51.h>

void delay_ms(unsigned int ms) {
  unsigned int i, j;
  for (i = 0; i < ms; i++)
    for (j = 0; j < 120; j++); // 12MHz 下约 1ms
}

void main(void) {
  while (1) {
    P1 = 0x0F;    // 0000 1111B：高 4 位(D5~D8)亮，低 4 位灭
    delay_ms(500);
    P1 = 0xF0;    // 1111 0000B：低 4 位(D1~D4)亮，高 4 位灭
    delay_ms(500);
  }
}`,
      analysis: "要点：若改为高电平点亮（共阴接法），输出值仍是 0x0F 与 0xF0 交替；如要求精准 0.5s 定时，可用 T0 方式 1 定时 50ms 软计数 10 次。"
    },
    {
      id: "hw5-2",
      source: "习题5",
      no: 2,
      type: "essay",
      typeLabel: "设计/编程题",
      points: 10,
      wasWrong: false,
      stem: "【习题5.3】设计 51 单片机与一个 4 位数码管相连的电路，并用 C 语言编程实现数码管从左到右显示 1-4。",
      answer: `【电路连接说明】
采用 4 位一体共阴极数码管：
• 段选端 a–g、dp 经 200Ω–330Ω 限流电阻接 P0 口（必须外接 10kΩ 上拉排阻！）或 P1 口；
• 位选端 COM1–COM4 经反相驱动/三极管接 P2.0–P2.3（设高电平选中，若直连共阴 COM 则改为低电平选中并取反位码）。

【标准 C51 程序（动态扫描 · 段选 P1，位选 P2.0~P2.3 高有效）】
#include <reg51.h>
#define uchar unsigned char
#define uint  unsigned int

uchar code seg_tab[4] = {0x06, 0x5B, 0x4F, 0x66}; // 共阴 "1","2","3","4"

void delay_ms(uint ms) {
  uint i, j;
  for (i = 0; i < ms; i++)
    for (j = 0; j < 120; j++);
}

void main(void) {
  uchar i;
  while (1) {
    for (i = 0; i < 4; i++) {
      P2 = 0x00;        // 先关位选，消隐防重影
      P1 = seg_tab[i];  // 送段码
      P2 = 1 << i;      // 打开第 i 位
      delay_ms(2);      // 每位延时约 2ms，轮流刷新
    }
  }
}`,
      analysis: "若题目改用共阳极数码管：seg_tab 改为 {0xF9, 0xA4, 0xB0, 0x99}，公共端高电平有效。"
    },
    {
      id: "hw5-3",
      source: "习题5",
      no: 3,
      type: "essay",
      typeLabel: "设计/编程题",
      points: 10,
      wasWrong: false,
      stem: "【习题5.4】52 单片机有 2 个开关分别是 K1、K2，一个数码管。当 K1 按下数码管加 1，K2 按下数码管减 1，设计出单片机与外设连接的电路，并编程实现以上要求。",
      answer: `【电路连接说明】
• 共阴极数码管：公共端 COM 接 GND，段选 a–g、dp 经 220Ω 电阻接 P1.0–P1.7；
• 按键 K1 接 P3.2 与 GND 之间，K2 接 P3.3 与 GND 之间（按下读 0）。

【标准 C51 程序（含 10ms 消抖与等待释放）】
#include <reg52.h>
#define uchar unsigned char
#define uint  unsigned int

sbit K1 = P3^2;
sbit K2 = P3^3;

uchar code seg_tab[10] = {
  0x3F, 0x06, 0x5B, 0x4F, 0x66,
  0x6D, 0x7D, 0x07, 0x7F, 0x6F
}; // 共阴 0~9

void delay_ms(uint ms) {
  uint i, j;
  for (i = 0; i < ms; i++)
    for (j = 0; j < 120; j++);
}

void main(void) {
  uchar num = 0;
  K1 = 1; K2 = 1;
  P1 = seg_tab[num];
  while (1) {
    if (K1 == 0) {
      delay_ms(10);
      if (K1 == 0) {
        num = (num + 1) % 10;
        P1 = seg_tab[num];
        while (!K1);
      }
    }
    if (K2 == 0) {
      delay_ms(10);
      if (K2 == 0) {
        num = (num == 0) ? 9 : (num - 1);
        P1 = seg_tab[num];
        while (!K2);
      }
    }
  }
}`,
      analysis: "得分要点：消抖延时 10ms、二次确认按键低电平、释放等待 while(!K1); 以及 0–9 循环边界处理（尤其减 1 到 0 回到 9）。"
    },

    // ==================== 习题 6（2 题，清理原标答 OCR 瑕疵） ====================
    {
      id: "hw6-1",
      source: "习题6",
      no: 1,
      type: "essay",
      typeLabel: "编程题",
      points: 10,
      wasWrong: false,
      image: "assets/media/q_hw6_1.png",
      imageCaption: "习题 6.7 / 图 6-11：P1 接共阴极数码管，INT1(P3.3) 接按键",
      stem: "【课后习题6.7】电路如图 6-11 所示，要求单片机的主程序实现 P1 口控制一个共阴极数码管的各段依次点亮，不断循环；当有外中断 INT1 输入时，使数码管显示 0，闪烁 4 次后，返回原断点处继续执行程序，外中断 INT1 采用边沿触发方式。试编写程序。",
      answer: `#include <reg51.h>
#include <intrins.h>
#define uchar unsigned char
#define uint  unsigned int

void delay_ms(uint z) {
  uint x, y;
  for (x = z; x > 0; x--)
    for (y = 110; y > 0; y--);
}

void main(void) {
  uchar aa = 0x01;
  P3 = 0xFF;     // 确保 INT1 引脚初始为高
  IT1 = 1;       // INT1 下降沿触发
  EX1 = 1;       // 允许 INT1 中断
  EA  = 1;       // 开总中断
  while (1) {
    P1 = aa;              // 依次点亮各段
    delay_ms(500);
    aa = _crol_(aa, 1);   // 循环左移 1 位
  }
}

void int1_isr(void) interrupt 2 {
  uchar i;
  for (i = 0; i < 4; i++) {
    P1 = 0x3F;      // 共阴段码 0x3F 显示数字“0”
    delay_ms(500);
    P1 = 0x00;      // 全灭
    delay_ms(500);
  }
}`,
      analysis: "【已清理原答案 OCR 瑕疵】去掉了原标答中的 `delay(1000);33` 多余字符，修正了注释（0x3F 是显示“0”不是“8”），并将中断函数名规范为 `int1_isr() interrupt 2`（INT1 对应 interrupt 2）。"
    },
    {
      id: "hw6-2",
      source: "习题6",
      no: 2,
      type: "essay",
      typeLabel: "编程题",
      points: 10,
      wasWrong: false,
      image: "assets/media/q_hw6_2.png",
      imageCaption: "习题 6.8 / 图 6-12：P0(带外接上拉排阻)/P1/P2 各接共阳数码管，INT0/INT1 接按键",
      stem: "【课后习题6.8】电路如图 6-12 所示，要求单片机主程序控制 P0 口数码管循环显示 0～9；外部中断 INT0 发生时，控制 P2 口数码管显示 0～9；外部中断 INT1 发生时，控制 P1 口数码管显示 0～9。外部中断 INT1 为高优先级，INT0 为低优先级，都采用边沿触发方式，数码管为共阳极数码管。试编写程序。",
      answer: `#include <reg51.h>
#define uchar unsigned char
#define uint  unsigned int

uchar code table[10] = {
  0xC0, 0xF9, 0xA4, 0xB0, 0x99,
  0x92, 0x82, 0xF8, 0x80, 0x90
}; // 共阳极 0~9 段码

void delay_ms(uint x) {
  uint i, j;
  for (i = x; i > 0; i--)
    for (j = 110; j > 0; j--);
}

void init(void) {
  IT0 = 1; IT1 = 1; // INT0、INT1 均边沿触发
  PX1 = 1; PX0 = 0; // INT1 高优先级，INT0 低优先级
  EX0 = 1; EX1 = 1; // 使能 INT0、INT1
  EA  = 1;          // 开总中断
}

void main(void) {
  uchar i = 0;      // 必须初始化为 0
  init();
  while (1) {
    P0 = table[i];
    i = (i + 1) % 10;
    delay_ms(500);
  }
}

void int0_isr(void) interrupt 0 {
  uchar j;
  for (j = 0; j < 10; j++) {
    P2 = table[j];
    delay_ms(500);
  }
  P2 = 0xFF;
}

void int1_isr(void) interrupt 2 {
  uchar k;
  for (k = 0; k < 10; k++) {
    P1 = table[k];
    delay_ms(500);
  }
  P1 = 0xFF;
}`,
      analysis: "【已清理原答案瑕疵】修复了重复 `#include`、尾部 `36` 杂字以及变量 `i` 未初始化的问题。注意看图 6-12：P0 口驱动共阳数码管时专门外接了上拉排阻，这就是第 5 章必考知识点！"
    },

    // ==================== 习题 7（3 题，全部补全标准答案） ====================
    {
      id: "hw7-1",
      source: "习题7",
      no: 1,
      type: "essay",
      typeLabel: "计算/编程题",
      points: 10,
      wasWrong: false,
      stem: "【课后习题7.5】利用定时器/计数器 T0 的方式 1，产生 10ms 的定时，并使 P1.0 引脚上输出周期为 20ms 的方波，要求采用中断方式，设系统的晶振频率 fosc = 12MHz。",
      answer: `【初值计算】
• 12T 经典 8051，机器周期 Tcy = 12 / 12MHz = 1μs。
• 定时 10ms（半周期）需计数 N = 10000。
• 初值 X = 65536 − 10000 = 55536 = D8F0H → TH0 = 0xD8, TL0 = 0xF0。

【标准 C51 程序】
#include <reg51.h>
sbit WAVE = P1^0;

void t0_isr(void) interrupt 1 {
  TH0 = 0xD8;       // 方式 1 溢出不重装，必须软件重装
  TL0 = 0xF0;
  WAVE = !WAVE;     // 每 10ms 翻转一次 → 周期 20ms 方波
}

void main(void) {
  TMOD = (TMOD & 0xF0) | 0x01; // T0 方式 1
  TH0 = 0xD8;
  TL0 = 0xF0;
  TF0 = 0;
  ET0 = 1;
  EA  = 1;
  TR0 = 1;
  while (1);
}`,
      analysis: "周期 20ms 的方波即高电平 10ms、低电平 10ms，所以定时时间为半周期 10ms。"
    },
    {
      id: "hw7-2",
      source: "习题7",
      no: 2,
      type: "essay",
      typeLabel: "计算/编程题",
      points: 10,
      wasWrong: false,
      stem: "【课后习题7.7】利用定时器/计数器 T0 产生定时，由单片机的 P1 口控制 8 个发光二极管，使 8 个发光二极管每隔 1s 依次点亮，采用中断方式，设 fosc = 12MHz。",
      answer: `【初值计算】
• Tcy = 1μs；T0 方式 1 单次最大定时 65.536ms，无法一次定时 1s。
• 选取基础定时 50ms → N = 50000，X = 65536 − 50000 = 15536 = 3CB0H。
• TH0 = 0x3C, TL0 = 0xB0；软件计数 20 次 → 50ms × 20 = 1s。

【标准 C51 程序（设 LED 低电平点亮）】
#include <reg51.h>
#include <intrins.h>

unsigned char cnt = 0;
unsigned char led = 0xFE; // 1111 1110B，先点亮 P1.0

void t0_isr(void) interrupt 1 {
  TH0 = 0x3C;
  TL0 = 0xB0;
  if (++cnt >= 20) {
    cnt = 0;
    led = _crol_(led, 1); // 依次左移点亮下一个
    P1 = led;
  }
}

void main(void) {
  P1 = led;
  TMOD = (TMOD & 0xF0) | 0x01;
  TH0 = 0x3C;
  TL0 = 0xB0;
  ET0 = 1; EA = 1; TR0 = 1;
  while (1);
}`,
      analysis: "超长定时黄金解法：先选能整除目标时间且 ≤65.536ms 的定时步长（如 50ms），再在中断里用软件计数器累加。"
    },
    {
      id: "hw7-3",
      source: "习题7",
      no: 3,
      type: "essay",
      typeLabel: "计算/编程题",
      points: 10,
      wasWrong: false,
      image: "assets/media/q_hw7_3.png",
      imageCaption: "图 7-13：高电平 40ms，低电平 360ms 的连续矩形脉冲",
      stem: "【课后习题7.8】已知 fosc = 12MHz，试编写程序使 P2.7 输出如图 7-13 所示的连续矩形脉冲（高 40ms、低 360ms，周期 400ms）。",
      answer: `【初值计算】
• 高电平 40ms、低电平 360ms，最大公约数为 40ms（周期 400ms = 10 × 40ms）。
• Tcy = 1μs → N = 40000，X = 65536 − 40000 = 25536 = 63C0H。
• TH0 = 0x63, TL0 = 0xC0。

【标准 C51 程序】
#include <reg51.h>
sbit OUT = P2^7;
unsigned char cnt = 0;

void t0_isr(void) interrupt 1 {
  TH0 = 0x63;
  TL0 = 0xC0;
  if (++cnt >= 10) cnt = 0;
  OUT = (cnt == 0) ? 1 : 0; // cnt=0 高 40ms，cnt=1~9 低 360ms
}

void main(void) {
  TMOD = (TMOD & 0xF0) | 0x01;
  TH0 = 0x63;
  TL0 = 0xC0;
  OUT = 1;                  // 起始输出高电平
  ET0 = 1; EA = 1; TR0 = 1;
  while (1);
}`,
      analysis: "也可用双初值交替法（高 40ms 装 63C0H，低 360ms 用软计数），取最大公约数 40ms 的状态计数写法最简洁不易出错。"
    },

    // ==================== 习题 8（4 题，全部补全标准答案） ====================
    {
      id: "hw8-1",
      source: "习题8",
      no: 1,
      type: "essay",
      typeLabel: "计算题",
      points: 10,
      wasWrong: false,
      stem: "【课后习题8.7】某 AT89C51 单片机串行口，传送数据的帧格式由 1 个起始位(0)、7 个数据位、1 个偶校验位和 1 个停止位(1)组成。当该串行口每分钟传送 1800 个字符时，试计算它的波特率。",
      answer: "波特率 = 300 b/s（300 Bd）",
      analysis: "① 每帧总位数 = 1 + 7 + 1 + 1 = 10 位/字符。\n② 每秒传送字符数 = 1800 ÷ 60 = 30 字符/秒。\n③ 波特率 = 30 字符/秒 × 10 位/字符 = 300 b/s (Bd)。"
    },
    {
      id: "hw8-2",
      source: "习题8",
      no: 2,
      type: "essay",
      typeLabel: "计算题",
      points: 5,
      wasWrong: false,
      stem: "【课后习题8.8】若晶体振荡器为 11.0592MHz，串行口工作于方式 1，波特率为 4800b/s，写出用 T1 作为波特率发生器的方式控制字和计数初值。",
      answer: "TMOD = 0x20（T1 方式 2，8 位自动重装）；\nSMOD = 0 时：TH1 = TL1 = 250 = 0xFA（FAH）；\nSMOD = 1 时：TH1 = TL1 = 244 = 0xF4（F4H）。",
      analysis: "方式 1 波特率公式：Baud = (2^SMOD / 32) × fosc / [12 × (256 − TH1)]\n反推：256 − TH1 = 11059200 × 2^SMOD / (12 × 32 × 4800) = 6 × 2^SMOD\n• SMOD=0 → TH1 = 256 − 6 = 250 = FAH\n• SMOD=1 → TH1 = 256 − 12 = 244 = F4H"
    },
    {
      id: "hw8-3",
      source: "习题8",
      no: 3,
      type: "essay",
      typeLabel: "编程题",
      points: 5,
      wasWrong: true,
      stem: "【课后习题8.9】使用 AT89C51 的串行口按工作方式 1 进行串行数据通信，假定波特率为 2400b/s（设 fosc=11.0592MHz, SMOD=0），以查询方式传送数据，请编写发送程序。",
      answer: `【参数计算】
• TMOD = 0x20（T1 方式 2 自动重装）
• SCON = 0x40（方式 1，SM0=0, SM1=1；仅发送 REN=0）
• 256 − TH1 = 11059200 / (12 × 32 × 2400) = 12 → TH1 = TL1 = 244 = 0xF4

【标准 C51 发送程序（查询方式，假设发送 buf[] 的 n 字节）】
#include <reg51.h>
#define uchar unsigned char

void uart_init(void) {
  TMOD = (TMOD & 0x0F) | 0x20; // T1 方式 2
  TH1 = 0xF4; TL1 = 0xF4;      // 2400bps @11.0592MHz, SMOD=0
  PCON &= 0x7F;                // SMOD = 0
  SCON = 0x40;                 // 方式 1（若需同时接收写 0x50）
  TR1 = 1;                     // 启动 T1
}

void uart_send_buf(uchar *buf, uchar len) {
  uchar i;
  for (i = 0; i < len; i++) {
    SBUF = buf[i];             // 写入发送缓冲器启动发送
    while (!TI);               // 查询等待发送完成
    TI = 0;                    // 必须软件清 TI！
  }
}

void main(void) {
  uchar msg[5] = {'H','E','L','L','O'};
  uart_init();
  uart_send_buf(msg, 5);
  while (1);
}`,
      analysis: "平时曾失分重点：注意写清 `TH1=TL1=0xF4` 推导、`SCON=0x40`（或 `0x50`）、`while(!TI);` 与必须软件清零 `TI = 0;`。"
    },
    {
      id: "hw8-4",
      source: "习题8",
      no: 4,
      type: "essay",
      typeLabel: "编程题",
      points: 10,
      wasWrong: false,
      stem: "【课后习题8.10】请用中断法编写串行口方式 1 下的接收程序。设 80C51 单片机主频为 11.0592MHz，波特率为 1200b/s，接收数据缓冲区在片外 RAM 起始地址为 BLACK 单元，接收数据长度为 30，采用偶校验（数据长度不发送）。",
      answer: `【参数计算】
• 11.0592MHz、1200bps、SMOD=0：256 − TH1 = 11059200 / (12 × 32 × 1200) = 24 → TH1 = TL1 = 232 = 0xE8。
• 片外 RAM 缓冲区使用 xdata 指针；利用累加器 ACC 与 PSW.0（P 标志位）核对 7 位数据 + 1 位偶校验（偶校验时 ACC 中 1 的总个数为偶，即 P==0）。

【标准 C51 程序】
#include <reg51.h>
#define uchar unsigned char
#define BLACK 0x2000   // 示例片外 RAM 起始地址

uchar xdata *p = (uchar xdata *)BLACK;
uchar cnt = 0;
bit err_flag = 0;

void uart_isr(void) interrupt 4 {
  uchar dat;
  if (RI) {
    RI = 0;                  // 必须软件清 RI
    dat = SBUF;
    ACC = dat;               // 送入累加器以刷新奇偶标志 P
    if (P == 0) {            // 偶校验通过（1 的个数为偶数）
      *p++ = dat & 0x7F;     // 去除最高位校验位后存入片外 RAM
      cnt++;
    } else {
      err_flag = 1;          // 记录校验出错
    }
  }
}

void main(void) {
  TMOD = (TMOD & 0x0F) | 0x20; // T1 方式 2
  TH1 = 0xE8; TL1 = 0xE8;      // 1200bps @11.0592MHz, SMOD=0
  PCON &= 0x7F;
  SCON = 0x50;                 // 方式 1, REN=1 允许接收
  TR1 = 1;
  ES = 1; EA = 1;
  while (cnt < 30 && !err_flag);
  ES = 0;                      // 收满 30 字节或出错后关串口中断
  while (1);
}`,
      analysis: "考点综合度很高：① 片外 RAM 用 `xdata`；② 波特率初值 `0xE8`；③ 偶校验可借用 8051 硬件 `ACC` 和奇偶标志 `P`（`P==0` 表示 1 的个数为偶）。"
    },

    // ==================== 期中考试（29 题） ====================
    {
      id: "mid-1", source: "期中考试", no: 1, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "单片机是将微处理器、存储器、输入/输出接口、定时器/计数器和中断系统等集成在一块半导体芯片上的微型计算机，又常被称为（ ）。",
      options: ["A. 微处理器", "B. 微控制器", "C. 数字信号处理器", "D. 嵌入式系统"],
      answerIndex: 1, answer: "B. 微控制器",
      analysis: "微控制器（Microcontroller）是单片机的另一称谓；微处理器(MPU)仅指 CPU，不含存储器与 I/O。"
    },
    {
      id: "mid-2", source: "期中考试", no: 2, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "与十进制数 25 相等的二进制数是（ ）。",
      options: ["A. 11001B", "B. 10101B", "C. 11010B", "D. 10011B"],
      answerIndex: 0, answer: "A. 11001B",
      analysis: "25 = 16 + 8 + 1 = 11001B。"
    },
    {
      id: "mid-3", source: "期中考试", no: 3, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "与十进制数 100 相等的十六进制数是（ ）。",
      options: ["A. 64H", "B. 68H", "C. 63H", "D. 60H"],
      answerIndex: 0, answer: "A. 64H",
      analysis: "100 = 6 × 16 + 4 = 64H。"
    },
    {
      id: "mid-4", source: "期中考试", no: 4, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "在 80C51 单片机应用系统开发中，通常用来编辑、编译、连接源程序并最终生成可下载到芯片的二进制代码文件的集成开发环境是（ ）。",
      options: ["A. Proteus", "B. Keil μVision", "C. MATLAB", "D. Visual Studio"],
      answerIndex: 1, answer: "B. Keil μVision",
      analysis: "Keil μVision 是 51 单片机集成开发环境；Proteus 主要用于电路与软硬件联合仿真。"
    },
    {
      id: "mid-5", source: "期中考试", no: 5, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "80C51 单片机复位引脚 RST，复位时需要在该引脚保持（ ）以上高电平。",
      options: ["A. 1个时钟周期", "B. 2个机器周期", "C. 1个机器周期", "D. 4个状态周期"],
      answerIndex: 1, answer: "B. 2个机器周期",
      analysis: "RST 端持续得到 2 个机器周期（24 个振荡周期）以上高电平即可复位。"
    },
    {
      id: "mid-6", source: "期中考试", no: 6, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "80C51 单片机中，1 个机器周期等于（ ）个时钟周期。",
      options: ["A. 1", "B. 4", "C. 12", "D. 6"],
      answerIndex: 2, answer: "C. 12",
      analysis: "1 机器周期 = 6 状态周期 = 12 时钟周期（12T）。"
    },
    {
      id: "mid-7", source: "期中考试", no: 7, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "80C51 片内 RAM 中，工作寄存器 R0~R7 所在的地址范围是（ ）。",
      options: ["A. 00H~1FH", "B. 20H~2FH", "C. 30H~7FH", "D. 80H~FFH"],
      answerIndex: 0, answer: "A. 00H~1FH",
      analysis: "00H~1FH 为工作寄存器区，分 4 组，每组 R0~R7。"
    },
    {
      id: "mid-8", source: "期中考试", no: 8, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "80C51 片内 RAM 中，既能作字节寻址又能作位寻址的区域是（ ）。",
      options: ["A. 00H~1FH", "B. 20H~2FH", "C. 30H~7FH", "D. 80H~FFH"],
      answerIndex: 1, answer: "B. 20H~2FH",
      analysis: "20H~2FH 为位寻址区，共 16 字节 128 位，位地址 00H~7FH。"
    },
    {
      id: "mid-9", source: "期中考试", no: 9, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "指令 MOV A, #30H 中，操作数 #30H 所采用的寻址方式是（ ）。",
      options: ["A. 直接寻址", "B. 立即寻址", "C. 寄存器寻址", "D. 寄存器间接寻址"],
      answerIndex: 1, answer: "B. 立即寻址",
      analysis: "# 表示立即数，紧跟其后的 30H 即操作数本身。"
    },
    {
      id: "mid-10", source: "期中考试", no: 10, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "指令 MOV A, @R0 中，寄存器 R0 中存放的是（ ）。",
      options: ["A. 操作数本身", "B. 操作数所在的地址", "C. 指令操作码", "D. 程序计数器值"],
      answerIndex: 1, answer: "B. 操作数所在的地址",
      analysis: "@ 表示以 R0 的内容为地址去取数，属寄存器间接寻址。"
    },
    {
      id: "mid-11", source: "期中考试", no: 11, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "下列指令中，用于从程序存储器读取常数表（查表）的是（ ）。",
      options: ["A. MOV", "B. MOVC", "C. MOVX", "D. PUSH"],
      answerIndex: 1, answer: "B. MOVC",
      analysis: "MOVC 配合变址寻址访问 ROM 常数表；MOVX 访问片外 RAM。"
    },
    {
      id: "mid-12", source: "期中考试", no: 12, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "80C51 的 4 个 8 位并行口中，唯一一个真正的双向口、常作地址/数据总线且内部无上拉电阻的是（ ）。",
      options: ["A. P0", "B. P1", "C. P2", "D. P3"],
      answerIndex: 0, answer: "A. P0",
      analysis: "P0 为开漏结构（无内部上拉），作普通 I/O 输出需外接上拉电阻；P1–P3 为准双向口。"
    },
    {
      id: "mid-13", source: "期中考试", no: 13, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "80C51 中，P3.0 和 P3.1 引脚的第二功能分别是（ ）。",
      options: ["A. INT0、INT1", "B. T0、T1", "C. RXD、TXD", "D. WR、RD"],
      answerIndex: 2, answer: "C. RXD、TXD",
      analysis: "P3.0=RXD，P3.1=TXD，P3.2=/INT0，P3.3=/INT1，P3.4=T0，P3.5=T1，P3.6=/WR，P3.7=/RD。"
    },
    {
      id: "mid-14", source: "期中考试", no: 14, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "80C51 单片机共有（ ）个中断源，可设置为（ ）级中断优先级。",
      options: ["A. 5，1", "B. 5，2", "C. 6，2", "D. 4，2"],
      answerIndex: 1, answer: "B. 5，2",
      analysis: "标准 80C51 有 5 个中断源，可设为 2 级优先级（高/低）。"
    },
    {
      id: "mid-15", source: "期中考试", no: 15, type: "single", typeLabel: "单选题", points: 2, wasWrong: false,
      stem: "80C51 外部中断 0（INT0）的中断服务程序入口地址是（ ）。",
      options: ["A. 0000H", "B. 0003H", "C. 000BH", "D. 0013H"],
      answerIndex: 1, answer: "B. 0003H",
      analysis: "中断入口：INT0=0003H，T0=000BH，INT1=0013H，T1=001BH，串口=0023H。"
    },
    {
      id: "mid-16", source: "期中考试", no: 16, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "80C51 工作在 12T 方式下。当晶振频率为 6MHz 时，其机器周期为 ___；当晶振频率为 24MHz 时，机器周期为 ___。",
      answer: "2μs；0.5μs",
      analysis: "机器周期 = 12 / fosc。6MHz：12÷6=2μs；24MHz：12÷24=0.5μs。"
    },
    {
      id: "mid-17", source: "期中考试", no: 17, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "80C51 上电复位后，堆栈指针 SP 的值为 ___，程序状态字 PSW 的值为 ___。",
      answer: "07H；00H",
      analysis: "复位后 SP=07H（堆栈从 08H 单元向上生长），PSW=00H，PC=0000H，P0–P3=FFH。"
    },
    {
      id: "mid-18", source: "期中考试", no: 18, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "80C51 的 P1 口字节地址为 ___，P2 口字节地址为 ___。",
      answer: "90H；A0H",
      analysis: "端口字节地址：P0=80H、P1=90H、P2=A0H、P3=B0H。"
    },
    {
      id: "mid-19", source: "期中考试", no: 19, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "访问片外数据存储器应使用 ___ 指令，其 16 位地址指针常用 ___。",
      answer: "MOVX；DPTR",
      analysis: "MOVX 访问片外 RAM；MOVC 访问程序存储器 ROM。"
    },
    {
      id: "mid-20", source: "期中考试", no: 20, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "位操作中的位累加器（进位标志位）是 PSW 中的 ___ 位；片内 RAM 20H 单元最低位 D0 的位地址为 ___。",
      answer: "Cy（或 CY / C）；00H",
      analysis: "Cy 为 PSW.7，兼作位累加器；位地址 = (20H − 20H) × 8 + 0 = 00H。"
    },
    {
      id: "mid-21", source: "期中考试", no: 21, type: "fill", typeLabel: "填空题", points: 2, wasWrong: true,
      stem: "LED 七段数码管按公共端连接分为共阳极和共 ___ 极两类；共阴极数码管显示数字“8”(小数点灭)的段码为 ___。",
      answer: "阴；7FH",
      analysis: "平时曾失分重点：共阴极高电平亮，显示“8”时 a~g 全为 1、dp=0 → 0111 1111B = 7FH（共阳极则为 80H）。"
    },
    {
      id: "mid-22", source: "期中考试", no: 22, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "开总中断应使 IE 中的 ___ 位为 1；允许外部中断 0 中断应使 ___ 位为 1。",
      answer: "EA；EX0",
      analysis: "IE 中 EA 为总中断允许位，EX0 为外部中断 0 允许位。"
    },
    {
      id: "mid-23", source: "期中考试", no: 23, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "指令 MOV A, 30H 中的 30H 采用 ___ 寻址方式；指令 SJMP rel 中的 rel 采用 ___ 寻址方式。",
      answer: "直接；相对",
      analysis: "MOV A,30H 的 30H 为直接地址；SJMP rel 为相对寻址，目标地址 = PC + 2 + rel。"
    },
    {
      id: "mid-24", source: "期中考试", no: 24, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "80C51 的复位电路分为 ___ 复位和 ___ 复位两种方式。",
      answer: "上电；按键（手动）",
      analysis: "图 3-43(b) 同时包含上电复位电容与手动复位按键。"
    },
    {
      id: "mid-25", source: "期中考试", no: 25, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "80C51 的程序计数器 PC 是 ___ 位寄存器，用于存放下一条待执行指令的 ___。",
      answer: "16；地址",
      analysis: "PC 为 16 位加 1 计数器，存放地址而非指令本身。"
    },
    {
      id: "mid-26", source: "期中考试", no: 26, type: "essay", typeLabel: "编程题", points: 10, wasWrong: false,
      stem: "设 P1 口外接 8 个发光二极管，LED 阳极接 VCC、阴极经限流电阻接 P1 引脚（低电平点亮）。用 C51 编写程序，使 8 个 LED 以约 0.5s 间隔循环闪烁（全亮↔全灭）。",
      answer: `#include <reg51.h>

void delay_ms(unsigned int t) {
  unsigned int i, j;
  for (i = 0; i < t; i++)
    for (j = 0; j < 120; j++);
}

void main(void) {
  while (1) {
    P1 = 0x00;      // 全亮（低电平有效）
    delay_ms(500);
    P1 = 0xFF;      // 全灭
    delay_ms(500);
  }
}`,
      analysis: "评分要点：主循环闪烁结构 4 分；端口电平控制 2 分；延时函数设计与时间估算 4 分。"
    },
    {
      id: "mid-27", source: "期中考试", no: 27, type: "essay", typeLabel: "编程题", points: 10, wasWrong: false,
      stem: "设 P1 口外接 8 个 LED（高电平点亮）；主程序使 P1 口 8 个 LED 循环左移流水（周期约 0.3s）。当接在 P3.2(INT0) 的按键按下产生边沿触发中断时，在中断服务函数中使 P2 口取反一次。完成中断初始化并写出中断函数。",
      answer: `#include <reg51.h>
#include <intrins.h>

void delay_ms(unsigned int t) {
  unsigned int i, j;
  for (i = 0; i < t; i++)
    for (j = 0; j < 120; j++);
}

void int0_isr(void) interrupt 0 {
  P2 = ~P2;             // 取反 P2 口状态
}

void main(void) {
  P1 = 0x01;
  IT0 = 1;              // INT0 下降沿触发
  EX0 = 1;              // 允许 INT0 中断
  EA  = 1;              // 开总中断
  while (1) {
    delay_ms(300);
    P1 = _crol_(P1, 1); // 循环左移流水（高有效）
  }
}`,
      analysis: "评分要点：主循环流水 4 分；中断初始化(IT0/EX0/EA) 4 分；中断函数(interrupt 0) 2 分。"
    },
    {
      id: "mid-28", source: "期中考试", no: 28, type: "essay", typeLabel: "编程题", points: 20, wasWrong: false,
      image: "assets/media/q_mid_28.jpg",
      imageCaption: "期中考试 Q28：P1.0–P1.7 接 8 个共阳 LED（低电平点亮）",
      stem: "电路如图，编写程序实现 2 个发光二极管为一组，两两依次从上到下轮流点亮。",
      answer: `#include <reg51.h>
#include <intrins.h>
#define uchar unsigned char

void delay_ms(uchar ms) {
  uchar i;
  while (ms--)
    for (i = 0; i < 124; i++);
}

void main(void) {
  uchar led = 0xFC;        // 1111 1100B：先点亮 D1、D2（低有效）
  while (1) {
    P1 = led;
    delay_ms(200);
    led = _crol_(led, 2);  // 循环左移 2 位（已修正原注释“1位”笔误）
  }
}`,
      analysis: "【已修正原注释】`_crol_(led, 2)` 是循环左移 **2** 位，依次产生 11111100 → 11110011 → 11001111 → 00111111。"
    },
    {
      id: "mid-29", source: "期中考试", no: 29, type: "essay", typeLabel: "编程题", points: 10, wasWrong: false,
      stem: "使用 C 语言编程使四个数码管跑马显示“1234”8 次。（设段选 P1、位选 P3.0–P3.3 高有效、共阴极数码管）",
      answer: `#include <reg51.h>
#define uchar unsigned char
#define uint  unsigned int

uchar code tab[4] = {0x06, 0x5B, 0x4F, 0x66}; // 共阴 "1","2","3","4"

void delay_ms(uint ms) {
  uint i, j;
  for (i = 0; i < ms; i++)
    for (j = 0; j < 120; j++);
}

void main(void) {
  uchar m, i;
  for (m = 0; m < 8; m++) {    // 跑马 8 轮
    for (i = 0; i < 4; i++) {
      P3 = 0x00;               // 先消隐防重影
      P1 = tab[i];             // 送段码
      P3 = 1 << i;             // 选中第 i 位（依次 0x01,0x02,0x04,0x08）
      delay_ms(250);           // 跑马可见延时
    }
  }
  P3 = 0x00;                   // 8 轮结束熄灭
  while (1);
}`,
      analysis: "【已修复原参考答案严重语法错】原文本中存在 `P3<< =1`（运算符间多了空格）、`for(j=0; j<=25000;j++)` 缺分号以及无消隐的问题，此处已重写为规范可编译的 C51 代码。"
    },

    // ==================== 重点章节测试（14 题，已合并去重） ====================
    {
      id: "exam-1", source: "重点章节测试", no: 1, type: "single", typeLabel: "单选题", points: 4, wasWrong: false,
      stem: "下面哪种方式适合用于处理外部突发事件？（ ）",
      options: ["A. DMA", "B. 无条件传送", "C. 中断", "D. 条件查询传送"],
      answerIndex: 2, answer: "C. 中断",
      analysis: "中断机制能实时响应外部突发事件，无需 CPU 持续轮询。"
    },
    {
      id: "exam-2", source: "重点章节测试", no: 2, type: "single", typeLabel: "单选题", points: 4, wasWrong: false,
      stem: "定时器/计数器工作于方式 1 时，其计数器为几位？（ ）",
      options: ["A. 8位", "B. 16位", "C. 14位", "D. 13位"],
      answerIndex: 1, answer: "B. 16位",
      analysis: "方式 0=13 位，方式 1=16 位，方式 2=8 位自动重装，方式 3=两个 8 位（T0）。"
    },
    {
      id: "exam-3", source: "重点章节测试", no: 3, type: "single", typeLabel: "单选题", points: 4, wasWrong: false,
      stem: "8051 单片机的四个并行口中，当作为 I/O 使用时，需要外接上拉电阻的是（ ）。",
      options: ["A. P0", "B. P1", "C. P2", "D. P3"],
      answerIndex: 0, answer: "A. P0",
      analysis: "P0 作普通输出口为开漏结构，无内部上拉电阻。"
    },
    {
      id: "exam-4", source: "重点章节测试", no: 4, type: "single", typeLabel: "单选题", points: 4, wasWrong: false,
      stem: "控制串行接口工作方式的寄存器是（ ）。",
      options: ["A. TCON", "B. PCON", "C. SCON", "D. TMOD"],
      answerIndex: 2, answer: "C. SCON",
      analysis: "SCON 的 SM0、SM1 决定串口 4 种工作方式。"
    },
    {
      id: "exam-5", source: "重点章节测试", no: 5, type: "single", typeLabel: "单选题", points: 4, wasWrong: false,
      stem: "若振荡频率为 12MHz，定时/计数器在方式 0 下最大定时时间为（ ）。",
      options: ["A. 8.192ms", "B. 65.536ms", "C. 0.256ms", "D. 16.384ms"],
      answerIndex: 0, answer: "A. 8.192ms",
      analysis: "12MHz(12T) 下 1 计 = 1μs；方式 0 为 13 位（模 8192），最大定时 = 8192 × 1μs = 8.192ms。"
    },
    {
      id: "exam-6", source: "重点章节测试", no: 6, type: "fill", typeLabel: "填空题", points: 4, wasWrong: false,
      stem: "波特率的定义是 ___，单位为 ___。",
      answer: "单位时间内传输码元的个数；波特（Bd）",
      analysis: "在二进制 UART 中，1 码元 = 1 比特；注意区分波特率(位/秒)与字符率(帧/秒)。"
    },
    {
      id: "exam-7", source: "重点章节测试", no: 7, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "SFR 是指 ___。",
      answer: "特殊功能寄存器",
      analysis: "Special Function Register，映射在片内 80H–FFH 地址空间。"
    },
    {
      id: "exam-8", source: "重点章节测试", no: 8, type: "fill", typeLabel: "填空题", points: 2, wasWrong: false,
      stem: "设定 T1 为定时方式 1，外启动（GATE=1），控制字 TMOD 应为 0x___。",
      answer: "90",
      analysis: "TMOD 高 4 位管 T1（GATE|C/T|M1|M0）= 1 0 0 1 = 9，低 4 位为 0000 → 0x90。"
    },
    {
      id: "exam-9", source: "重点章节测试", no: 9, type: "fill", typeLabel: "填空题", points: 4, wasWrong: false,
      stem: "8051 单片机响应中断时自动转向入口地址，外部中断 0 入口地址为 ___，T1 入口地址为 ___。",
      answer: "0003H；001BH",
      analysis: "记住等差间隔 8 字节：INT0=0003H，T0=000BH，INT1=0013H，T1=001BH，串口=0023H。"
    },
    {
      id: "exam-10", source: "重点章节测试", no: 10, type: "fill", typeLabel: "填空题", points: 8, wasWrong: true,
      stem: "MCS-51 单片机有 ___ 个并行输入/输出口，扩展外部存储器或 I/O 口时，___ 口作地址低 8 位和数据传送总线，___ 口作地址总线高 8 位输出，___ 口的相应引脚输出控制信号。",
      answer: "4；P0；P2；P3",
      analysis: "平时曾失分重点：扩展系统时 P0 分时复用低 8 位地址/数据（配合 ALE 锁存），P2 输出高 8 位地址，P3.6(/WR)/P3.7(/RD) 输出读写控制信号。"
    },
    {
      id: "exam-11", source: "重点章节测试", no: 11, type: "fill", typeLabel: "填空题", points: 2, wasWrong: true,
      stem: "8051 单片机在同一级别里，级别最高的中断源是 ___。",
      answer: "INT0（外部中断 0）",
      analysis: "平时曾失分重点：自然默认优先级从高到低依次为：INT0 > T0 > INT1 > T1 > 串行口。"
    },
    {
      id: "exam-12", source: "重点章节测试", no: 12, type: "essay", typeLabel: "问答题", points: 10, wasWrong: false,
      stem: "51 单片机有多少种中断源？中断触发的条件分别是什么？中断到来的标志分别是什么？",
      answer: `经典 8051 共有 5 个中断源（8052 为 6 个）：
① 外部中断 0（INT0，P3.2 引脚）：由 IT0(TCON.0) 选触发方式——IT0=1 下降沿触发，IT0=0 低电平触发；
   请求标志为 IE0（TCON.1）【勘误：原题库误写为 TCON.0】；下降沿响应后硬件自动清零，低电平须外部撤销低电平。
② 外部中断 1（INT1，P3.3 引脚）：由 IT1(TCON.2) 选触发方式；
   请求标志为 IE1（TCON.3）【勘误：原题库误写为 TCON.2】；清除规则同①。
③ 定时器/计数器 0 溢出中断：方式 0/1/2 溢出置 TF0（TCON.5）；方式 3 下由 TL0 溢出置位；
   响应中断后硬件自动清零（轮询模式须软件清）。
④ 定时器/计数器 1 溢出中断：计数溢出置 TF1（TCON.7）；响应中断后硬件自动清零。
⑤ 串行口中断：收完一帧置 RI（SCON.0），发完一帧置 TI（SCON.1）；两者共用入口 0023H，响应后必须由软件分别清零。`,
      analysis: "【重大勘误】原参考文本错把 IE0 标为 TCON.0、IE1 标为 TCON.2；实际上 TCON.0=IT0、TCON.1=IE0、TCON.2=IT1、TCON.3=IE1！"
    },
    {
      id: "exam-13", source: "重点章节测试", no: 13, type: "essay", typeLabel: "编程题", points: 16, wasWrong: false,
      image: "assets/media/q_exam_13.png",
      imageCaption: "重点测试 Q13：P1.0–P1.6 接段选，P3.0–P3.3 经反相器接 4 位共阴数码管位选",
      stem: "用 8XX51 单片机的并行口设计显示 4 个共阴极数码管的电路，如图所示。使用 C 语言编程使四个数码管跑马显示“1234”8 次，要求用定时器控制每个数码管亮的时间为 1ms。",
      answer: `#include <reg51.h>
#define uchar unsigned char

uchar code tab[4] = {0x06, 0x5B, 0x4F, 0x66}; // "1""2""3""4" 共阴段码
uchar idx = 0;     // 当前扫描位 0~3
uchar round = 0;   // 已完成轮数

void t0_isr(void) interrupt 1 {
  TH0 = 0xFC; TL0 = 0x18;  // 重装 1ms 初值(12MHz, 65536−1000=FC18H)
  P3 = 0x00;               // 先关全部位选，消隐防重影
  P1 = tab[idx];           // 送该位段码
  P3 = 1 << idx;           // 选中第 idx 位（图中经反相器，P3 输出 1 有效）
  if (++idx >= 4) {
    idx = 0;
    if (++round >= 8) TR0 = 0; // 跑 8 轮后停止
  }
}

void main(void) {
  TMOD = (TMOD & 0xF0) | 0x01; // T0 方式 1
  TH0 = 0xFC; TL0 = 0x18;
  ET0 = 1; EA = 1; TR0 = 1;
  while (1);
}`,
      analysis: "【16 分评分标准】① 定时器初始化 4 分（TMOD=0x01、初值 0xFC/0x18）；② 中断重装或查询清 TF0 3 分；③ 先关位选消隐+送段码+移位选 5 分；④ 段码表 3 分；⑤ 满 8 轮停止 1 分。"
    },
    {
      id: "exam-14", source: "重点章节测试", no: 14, type: "essay", typeLabel: "编程题", points: 32, wasWrong: false,
      stem: "（32 分）采用串行通信方式 1 接收 16 个数据，要求收到的数据依次存到片内 RAM 20H–2FH 单元中。设晶振频率为 12MHz，传送的波特率为 1200 波特。\n（1）用查询方式写出 C 语言程序。\n（2）用中断方式写出 C 语言程序。",
      answer: `/* 参数计算：12MHz、1200bps、SMOD=0：
   256 - TH1 = 12000000 / (12 * 32 * 1200) = 26.04 ≈ 26
   TH1 = TL1 = 230 = 0xE6（实际 1201.9bps，误差 0.16%） */

/* （1）查询方式（16 分） */
#include <reg51.h>
#define uchar unsigned char

void main(void) {
  uchar i;
  uchar data *p = 0x20;        // 指向片内 RAM 20H
  TMOD = (TMOD & 0x0F) | 0x20; // T1 方式 2 自动重装
  TH1 = 0xE6; TL1 = 0xE6;
  PCON &= 0x7F;                // SMOD = 0
  SCON = 0x50;                 // 方式 1, REN=1 允许接收
  TR1 = 1;
  for (i = 0; i < 16; i++) {
    while (!RI);               // 等待接收完成
    RI = 0;                    // 软件清标志
    *p++ = SBUF;               // 读 SBUF 存入并后移
  }
  while (1);
}

/* （2）中断方式（16 分） */
#include <reg51.h>
#define uchar unsigned char

uchar i = 0;
uchar data *p;

void serial_isr(void) interrupt 4 {
  if (RI) {
    *p++ = SBUF;
    RI = 0;
    i++;
  }
}

void main(void) {
  p = 0x20;
  TMOD = (TMOD & 0x0F) | 0x20;
  TH1 = 0xE6; TL1 = 0xE6;
  PCON &= 0x7F;
  SCON = 0x50;
  TR1 = 1;
  ES = 1; EA = 1;
  while (i < 16);
  ES = 0; EA = 0;
  while (1);
}`,
      analysis: "【32 分评分标准】每问 16 分：初始化(TMOD/TH1/TL1/TR1/SCON)、指针指向 20H、查询 while(!RI) 或中断 interrupt 4 内判 RI/读 SBUF/清 RI、满 16 字节后结束或关中断。"
    }
  ]
};
