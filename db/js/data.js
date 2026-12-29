window.DBReview = window.DBReview || {};

window.DBReview.DATA = {
  meta: {
    title: "数据库系统概论期末复习冲刺站",
    examScope: "考查第 1 章 至 第 8 章；第 9 章明确不考",
    lastUpdated: "2026-12-15"
  },

  // 12:49 原声听辨勘误表
  audioCorrections: [
    {
      id: "corr-p220",
      page: "P220",
      time: "原声 08:54",
      wrongText: "转写1识别为“什么是苹果”，转写2识别为“什么是词组”",
      correctText: "原声清晰念出：“什么是死锁，220页”",
      note: "第 8 章填空题核心概念为【死锁】（Deadlock），复习时请对照教材 P220 核对原文定义。"
    },
    {
      id: "corr-p217",
      page: "P217",
      time: "原声 08:14",
      wrongText: "转写1识别为“210封锁”，部分摘要误记为“分果类型”",
      correctText: "原声清晰念出：“217页的这个封锁的概念搞明白”",
      note: "第 8 章简答重点确定为 P217【封锁（Locking）】的概念、封锁类型（X 锁/S 锁）及解决方法（活锁/死锁预防与解除）。"
    },
    {
      id: "corr-method",
      page: "小题考点",
      time: "原声 11:38",
      wrongText: "转写1识别为“对方控制的主要方法”",
      correctText: "原声原话为：“并发控制的主要方法”",
      note: "对应选择/填空小题：列举并发控制的主要技术方法（封锁、时间戳、乐观控制法、多版本并发控制等）。"
    },
    {
      id: "corr-lab",
      page: "实验验收",
      time: "原声 12:14–12:47",
      wrongText: "转写1记为“时间1到10写完”“工程师第22”",
      correctText: "原声听辨：找老师验收实验 6；“实验一到实验六”的报告写完（注：总结报告另记 1–10，请按班级通知核对），打印后次日交，次日下午/晚上在工程实训楼 22 答疑",
      note: "确保实验 6 验收与全部应交实验报告按时提交。"
    }
  ],

  // 考试大题与题型构成
  examStructure: [
    {
      id: "struct-sql",
      title: "SQL 编程大题",
      chapter: "第 3 章 P87",
      score: "30 分",
      priority: "P1",
      source: "双录音共同提及",
      detail: "综合应用题 1、2、3 逐句掌握，涵盖查询、排序、建表与插入、删除、创建索引、创建视图、权限授权。务必灵活改写字段与表名，切忌死背学生学号。",
      targetView: "sql"
    },
    {
      id: "struct-er",
      title: "E-R 图 + 关系模型转换",
      chapter: "第 5 章 P152 / P165",
      score: "5 分",
      priority: "P1",
      source: "双录音共同提及（录音2明确5分）",
      detail: "两步缺一不可：第1步画 E-R 图（只画图仅得 1 分）；第2步写出对应关系模式（关系名(属性1, 属性2, ...)）并明确标注主码与外码。",
      targetView: "er"
    },
    {
      id: "struct-norm",
      title: "关系规范化简答 / 大题",
      chapter: "第 4 章 P101–102 / P129",
      score: "1 题",
      priority: "P2",
      source: "双录音共同提及",
      detail: "掌握 1NF→2NF→3NF 规范化步骤，读懂 P101 关系模式 SC“只有一个非主属性”的表述，分析 P102 例 4-5、4-6 及 P129 第 8 题。",
      targetView: "er"
    },
    {
      id: "struct-con",
      title: "并发控制简答 / 大题",
      chapter: "第 8 章 P214–217",
      score: "1 题",
      priority: "P2",
      source: "双录音共同提及",
      detail: "结合售票员卖票案例分析丢失修改、读“脏”数据、不可重复读三类异常，并结合 P217 封锁机制说明如何实现并发控制。",
      targetView: "concurrency"
    },
    {
      id: "struct-int",
      title: "关系完整性约束大题",
      chapter: "第 2 章 P27",
      score: "1 题",
      priority: "P2",
      source: "仅录音转写2明确",
      detail: "无原题，需理解作答：完整阐述实体完整性（主属性非空、主码唯一）、参照完整性（条件与规则）与用户自定义完整性。",
      targetView: "topics"
    },
    {
      id: "struct-small",
      title: "选择 / 填空小题查漏",
      chapter: "P2/P5/P9/P16/P22/P81/P220 + 7 项零散",
      score: "多题",
      priority: "P3",
      source: "双录音综合",
      detail: "覆盖教材基础概念（三级模式、视图、死锁）、外键、最高范式判定、E-R 关系模式计数、并发控制方法、事务并发概念、查询类型与函数依赖查询。",
      targetView: "flashcards"
    }
  ],

  // 四轮复习路线图
  roadmap: [
    {
      round: "第一轮：操作大题",
      range: "P87 应用题 1–3；P152 例 5-4；P165 第 4 题(1)",
      goal: "不看答案手写 7 类 SQL（含员工部门变式）；完整画出 E-R 图并写出主外码关系模型。",
      targetView: "sql",
      btnText: "进入 SQL 训练营"
    },
    {
      round: "第二轮：理论大题",
      range: "P27；P101–102；P129；P214–217",
      goal: "吃透完整性约束、第三范式及 SC 描述、并发三异常（售票员案例）与封锁解决策略。",
      targetView: "concurrency",
      btnText: "进入并发实验室"
    },
    {
      round: "第三轮：基础小题",
      range: "P2、P5、P9、P16、P22、P81、P220 + 7 项零散",
      goal: "借助闪卡背诵核心定义，补充 P2/P5/P9/P22 教材原文笔记，攻克范式与计数小题。",
      targetView: "flashcards",
      btnText: "开启记忆闪卡"
    },
    {
      round: "第四轮：模拟检测",
      range: "全覆盖 1–8 章核心考点",
      goal: "限时 20 分钟完成 20 道客观题并清理错题本，手写核对 5 道模拟综合大题得分点。",
      targetView: "quiz",
      btnText: "开始模拟自测"
    }
  ],

  // 23 个核心考点（16 个教材页码 + 7 个零散小题）
  topics: [
    // === 第 1 章 ===
    {
      id: "t-p2",
      page: "P2",
      chapter: "第1章 绪论",
      title: "数据库的设计包括哪些内容",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "src2",
      sourceLabel: "仅录音转写2",
      needsBookVerify: true,
      teacherNote: "老师在总结小题时点出 P2“数据库的设计包括哪些内容”，但录音中未逐项念出答案。",
      analysis: "【标准教材参考（王珊《数据库系统概论》常见版本，请核对您手头教材第 2 页原文）】：\n一般数据库设计步骤包括：①需求分析 ②概念结构设计 ③逻辑结构设计 ④物理结构设计 ⑤数据库实施 ⑥数据库运行和维护。\n⚠️ 注意：若您使用的教材第 2 页表述侧重“数据库管理系统的功能/数据库系统组成”，请务必翻阅第 2 页并将准确列表抄录到下方个人笔记中。"
    },
    {
      id: "t-p5",
      page: "P5",
      chapter: "第1章 1.2节",
      title: "数据库管理技术 / DBMS 包括哪几种（前两行）",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "src2",
      sourceLabel: "仅录音转写2",
      needsBookVerify: true,
      teacherNote: "重点看 1.2 节标题及前两行。录音转写先出现“数据库管理技术”，后出现“数据库管理系统”。",
      analysis: "【标准原理辅助参考（请对照教材 P5 核实）】：\n1. 数据管理技术发展的三个阶段：人工管理阶段、文件系统阶段、数据库系统阶段。\n2. 若教材 P5 1.2 节讨论的是数据模型或 DBMS 功能，常见分类为数据定义、数据操纵、事务与运行管理、数据库建立与维护。请以教材 P5 前两行原话为准。"
    },
    {
      id: "t-p9",
      page: "P9",
      chapter: "第1章 数据模型",
      title: "数据模型三要素 & 页面下方三个最常用模型",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "src2",
      sourceLabel: "仅录音转写2",
      needsBookVerify: true,
      teacherNote: "两个小问：①数据模型由什么组成；②最常用的数据模型有哪些（重点看第 9 页最下面三个）。",
      analysis: "【标准原理辅助参考（请对照教材 P9 核实）】：\n① 数据模型三要素：数据结构、数据操作、数据的完整性约束条件。\n② 常用逻辑/传统数据模型常见三类：层次模型、网状模型、关系模型（部分教材页面下方也可能列举：概念模型、逻辑模型、物理模型，或面向对象模型等，请以您教材 P9 最下方三项为准）。"
    },
    {
      id: "t-p16",
      page: "P16",
      chapter: "第1章 系统结构",
      title: "数据库系统的三级模式结构",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "src2",
      sourceLabel: "仅录音转写2",
      needsBookVerify: false,
      teacherNote: "能准确闭卷写出三级模式名称及含义，并理解二级映像与数据独立性。",
      analysis: "【核心考点精讲】：\n数据库系统的三级模式结构由外到内包括：\n1. 外模式（子模式 / 用户模式）：面向单个用户或应用程序的局部逻辑视图，一个库可有多个外模式。\n2. 模式（概念模式 / 逻辑模式）：面向全体用户的全局逻辑结构与特征描述，一个库只有一个模式。\n3. 内模式（存储模式）：数据在物理存储介质上的组织与存储方式（如 B+ 树、聚簇索引等），一个库只有一个内模式。\n💡 拓展必记：外模式/模式映像保证【逻辑独立性】；模式/内模式映像保证【物理独立性】。"
    },
    {
      id: "t-p22",
      page: "P22",
      chapter: "第1章 课后习题",
      title: "第 1 章课后习题第一题第 10 小题",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "src2",
      sourceLabel: "仅录音转写2",
      needsBookVerify: true,
      teacherNote: "老师直接指定做第 22 页第 1 题第 10 小题，录音未念出具体题干。",
      analysis: "【复习动作】：\n请立即翻开教材第 22 页，找到第一大题的第 10 小题独立作答，并将题干关键词和标准答案抄录到下方笔记区，方便考前快速过一遍。"
    },

    // === 第 2 章 ===
    {
      id: "t-p27",
      page: "P27",
      chapter: "第2章 关系模型",
      title: "关系数据模型的三类完整性约束（大题）",
      type: "简答 / 大题（1题）",
      priority: "P2",
      source: "src2",
      sourceLabel: "仅录音转写2",
      needsBookVerify: false,
      teacherNote: "明确是简答/大题，且无原题需理解后完整作答。实体完整性必须写出“主属性不能为空、主码值不能重复”；参照完整性要写明条件和规则。",
      analysis: "【标准满分答题模板】：\n关系模型的完整性规则分为三类：\n1. 实体完整性（Entity Integrity）：若属性（或属性组）A 是基本关系 R 的主属性，则 A 不能取空值（NULL），且主码值必须唯一、不能重复。（保证现实中每个实体唯一可区分）\n2. 参照完整性（Referential Integrity）：设 F 是基本关系 R 的外码，它与基本关系 S 的主码 Ks 相对应。对于 R 中每个元组在 F 上的值必须满足以下条件之一：\n   ① 或者取空值（每个属性值均为空值）；\n   ② 或者等于 S 中某个元组的主码值。\n3. 用户自定义完整性（User-defined Integrity）：针对某一具体关系数据库的约束条件，反映具体应用所涉及的数据必须满足的语义要求（如成绩 0~100、性别男/女、非空 UNIQUE 等）。"
    },

    // === 第 3 章 ===
    {
      id: "t-p81",
      page: "P81",
      chapter: "第3章 视图",
      title: "什么是视图（视图的基本概念与作用）",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "src2",
      sourceLabel: "仅录音转写2",
      needsBookVerify: false,
      teacherNote: "要求能解释视图定义，按教材表述掌握，并与 P87 的 CREATE VIEW 联动。",
      analysis: "【核心考点精讲】：\n1. 定义：视图是从一个或几个基本表（或视图）导出的表。它是一个【虚表】，数据字典中只存放视图的定义（SELECT 查询语句），而不存放视图对应的数据（数据仍存放在原来的基本表中）。\n2. 特点与作用：简化用户操作、使用户能以多种角度看待同一数据、对重构数据库提供一定程度的逻辑独立性、对机密数据提供安全保护。"
    },
    {
      id: "t-p87",
      page: "P87",
      chapter: "第3章 SQL 编程",
      title: "第三章所有代码 & P87 应用题 1、2、3（30分编程大题）",
      type: "编程大题（30分）",
      priority: "P1",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "考整整 30 分！P87 应用题 1、2、3 每句代码都要写全并理解，题目会换表和字段（如把学生学号改成员工编码/部门），绝对不能死背原题字段。特别点名“索引”和“视图”较陌生。",
      analysis: "【7 大必考 SQL 操作清单（请前往“SQL 30分训练营”逐题手写通关）】：\n1. 基本查询、条件查询、连接查询、分组统计（SELECT ... FROM ... WHERE ... GROUP BY ... HAVING）\n2. 排序操作（ORDER BY 字段 ASC|DESC）\n3. 建表与插入数据（CREATE TABLE 主外码约束 + INSERT INTO ... VALUES ...）\n4. 删除操作（DELETE FROM 表 WHERE 条件；区分 DROP TABLE/VIEW/INDEX）\n5. 创建索引（CREATE [UNIQUE] INDEX 索引名 ON 表名(列名 ASC|DESC)）\n6. 创建视图（CREATE VIEW 视图名 AS SELECT ... [WITH CHECK OPTION]）\n7. 权限管理/授权（GRANT SELECT, INSERT ON 表名 TO 用户名 [WITH GRANT OPTION]）"
    },

    // === 第 4 章 ===
    {
      id: "t-p101",
      page: "P101",
      chapter: "第4章 关系规范化",
      title: "第三范式（3NF）规范化 & 关系模式 SC 段落分析",
      type: "简答题（1题）",
      priority: "P2",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "要把 1NF→2NF→3NF 如何逐步规范化搞明白，并特别读懂 P101 倒数第二段“关系模式 SC 中只有一个非主属性”属于第几范式及原因。",
      analysis: "【核心原理解析】：\n1. 规范化递进路径：\n   • 1NF：所有属性均为不可再分的原子项。\n   • 2NF：满足 1NF 且每一个非主属性【完全函数依赖】于任何一个候选码（消除非主属性对码的部分函数依赖）。\n   • 3NF：满足 2NF 且每一个非主属性既不部分依赖也不【传递函数依赖】于码（消除传递函数依赖）。\n2. 为什么“SC 中只有一个非主属性”时往往直接属于 3NF（前提是满足 2NF）？\n   • 设 SC(Sno, Cno, Grade)，候选码为 (Sno, Cno)，非主属性只有 Grade 一个。\n   • 因为 (Sno, Cno) → Grade 是完全函数依赖（不存在部分依赖），满足 2NF；又因为只有一个非主属性，不可能存在“码 → 非主属性X → 非主属性Y”的传递链条，所以不存在传递函数依赖，因此 SC ∈ 3NF！\n   • 注：如果题目中唯一非主属性对复合码存在部分依赖（如只依赖 Sno），则仍连 2NF 都达不到，分析时务必先查 2NF 再查 3NF！"
    },
    {
      id: "t-p102",
      page: "P102",
      chapter: "第4章 例题",
      title: "例 4-5、例 4-6 规范化分析原理",
      type: "简答题",
      priority: "P2",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "两道例题的原理必须搞懂，考试方式可能变化，但需用 P101 概念去分析简答题。",
      analysis: "【标准规范化简答题分析步骤】：\n第一步：写出给定关系模式 R 的所有函数依赖（FD）。\n第二步：求出 R 的候选码，区分【主属性】和【非主属性】。\n第三步：逐级检验：\n  • 是否满足 1NF（属性原子性）；\n  • 检验是否存在非主属性对候选码的【部分函数依赖】（若无则 ∈ 2NF）；\n  • 检验是否存在非主属性对候选码的【传递函数依赖】（若无则 ∈ 3NF）；\n  • 检验每个决定因素是否都包含码（若是则 ∈ BCNF）。\n第四步：若需规范化分解，按“消除部分/传递依赖”原则投影分解为多个保持无损连接且保持函数依赖的子模式，并标出每个新模式的主码。"
    },
    {
      id: "t-p129",
      page: "P129",
      chapter: "第4章 课后习题",
      title: "第 4 章课后习题第 8 题",
      type: "简答题参考练习",
      priority: "P2",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: true,
      teacherNote: "结合 P101–P102 的三范式知识把 P129 第 8 题独立分析清楚。",
      analysis: "【复习要求】：\n翻阅教材 P129 第 8 题，严格按“找函数依赖 → 求候选码 → 判断部分/传递依赖 → 判定最高范式 → 给出规范化分解方案”五步演练一遍，可将原题核心函数依赖记在下方笔记。"
    },

    // === 第 5 章 ===
    {
      id: "t-p152",
      page: "P152",
      chapter: "第5章 例题",
      title: "例 5-4：E-R 模型转换为关系模型的标准写法",
      type: "综合应用题参照",
      priority: "P1",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "老师专门翻到 152 页 5-4 举例：“把五个实体转换为一个关系模式，C 括号什么什么，这就是关系模型”。作为 P165 大题第二步的标准写法参照。",
      analysis: "【标准书写格式（务必熟练）】：\n关系模式必须写出【关系名(属性1, 属性2, ..., 属性n)】，并在下方或括号旁注明主码（PK）和外码（FK）：\n• 实体转换：每个实体转化为一个关系模式，实体的属性即关系的属性，实体的码即关系的码。\n  示例：系(系编号, 系名, 办公地点)，主码为系编号。\n• 1:1 联系：可合并到任意一端实体中（放入另一端主码及联系属性），或独立建表。\n• 1:n 联系：通常合并到【n 端】实体中（在 n 端加入 1 端的主码作为外码，并放入联系属性）。\n• m:n 联系：必须独立转换为一个关系模式，属性为两端实体的主码（共同组成主码，同时各自是外码）加上联系本身的属性。"
    },
    {
      id: "t-p165",
      page: "P165",
      chapter: "第5章 综合应用",
      title: "第 5 章第 4 题第 1 小题（E-R 图绘制 + 关系模型转换）",
      type: "综合应用大题（5分）",
      priority: "P1",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "去年有学生只画了 E-R 图没写关系模式，5 分只拿了 1 分！考试非原题需现场分析，必须完成两步：①画 E-R 图；②写关系模式并标出主码和外码。",
      analysis: "【满分两步答题规范】：\n第 1 步（画 E-R 图）：\n  • 实体用【矩形】；属性用【椭圆】（主码属性下划线）；联系用【菱形】。\n  • 用无向边连接并清晰标注联系类型（1:1、1:n、m:n），联系如有属性也用椭圆连在菱形上。\n第 2 步（转换关系模式 + 标主外码）：\n  • 逐一写出每个关系模式：表名(属性1, 属性2, ...)\n  • 明确写出“主码：xxx；外码：yyy（参照表名）”。\n  • 最后自查一遍联系是否全部落地，关系模式总数是否正确。"
    },

    // === 第 8 章 ===
    {
      id: "t-p214",
      page: "P214–P216",
      chapter: "第8章 并发控制",
      title: "并发控制概述与三类数据不一致性（售票员卖票案例）",
      type: "简答 / 大题（1题）",
      priority: "P2",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "结合甲乙售票员卖票（车票）的例子，讲清楚会产生什么并发异常、原因是什么、怎样实现并发控制。",
      analysis: "【核心原理与案例分析】：\n并发操作带来的三类数据不一致性：\n1. 丢失修改（Lost Update）：两个事务 T1、T2 读入同一数据并修改，T2 提交的结果破坏了 T1 提交的结果，导致 T1 的修改丢失。\n   ▶ 售票员案例：初始余票 A=16，甲读 A=16 售出1张写回 15；几乎同时乙也读 A=16 售出1张写回 15。实际卖出两张票但数据库只减了 1 张！\n2. 读“脏”数据（Dirty Read）：事务 T1 修改某数据后，T2 读取了该数据，随后 T1 因故撤销（ROLLBACK），数据恢复原值，导致 T2 读到了根本不存在的“脏数据”。\n3. 不可重复读（Non-Repeatable Read）：事务 T1 读取某一数据后，T2 对其进行了修改/删除/插入并提交，当 T1 再次读取该数据时，得到与前一次不同的结果（包括前后记录数变化的幻读）。"
    },
    {
      id: "t-p217",
      page: "P217",
      chapter: "第8章 封锁机制",
      title: "封锁（Locking）的概念、类型与解决方法（原声勘误已核实）",
      type: "简答题重点",
      priority: "P2",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "【原声 08:14 核实】老师清晰念出“217页的这个封锁的概念搞明白”（纠正转写1的“210封锁”与存疑的“分果类型”）。",
      analysis: "【核心考点精讲】：\n1. 封锁概念：事务 T 在对某个数据对象操作之前，先向系统发出请求，对其加锁，获得控制权，释放前其他事务不能更新此数据对象。\n2. 两种基本封锁类型：\n   • 排他锁（X 锁 / 写锁）：若 T 对数据对象 A 加了 X 锁，则只允许 T 读取和修改 A，其他任何事务既不能对 A 加 X 锁也不能加 S 锁，直到 T 释放。\n   • 共享锁（S 锁 / 读锁）：若 T 对 A 加了 S 锁，其他事务只能对 A 再加 S 锁而不能加 X 锁（只读不写）。\n3. 三级封锁协议解决问题：\n   • 一级封锁协议（写前加 X 锁，事务结束释放）→ 解决【丢失修改】。\n   • 二级封锁协议（在一级基础上，读前加 S 锁，读完即释放）→ 解决【丢失修改 + 读脏数据】。\n   • 三级封锁协议（在一级基础上，读前加 S 锁，事务结束释放）→ 解决【丢失修改 + 读脏数据 + 不可重复读】。"
    },
    {
      id: "t-p220",
      page: "P220",
      chapter: "第8章 死锁",
      title: "什么是死锁（原声 08:54 听辨已核实）",
      type: "填空题",
      priority: "P3",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "【原声 08:54 核实】老师原话为“什么是死锁，220页”（纠正转写1“苹果”与转写2“词组”）。",
      analysis: "【核心考点精讲】：\n1. 死锁（Deadlock）定义：两个或两个以上的事务分别封锁了某些数据对象，又都请求对已被对方封锁的数据对象加锁，导致事务之间相互等待、永远无法继续执行的僵持状态。\n2. 活锁（Livelock）区分：某事务请求封锁被其他连续到达的事务插队，导致该事务永远等待（可用先来先服务 FCFS 避免）。\n3. 死锁预防方法：一次封锁法（一次申请所有所需锁，降低并发度）、顺序封锁法（按固定顺序加锁）。\n4. 死锁诊断与解除：超时法、事务等待图法（存在回路即死锁）；解除方法是选择一个处理死锁代价最小的事务将其撤销（ROLLBACK），释放其所有锁。"
    },

    // === 7 个零散小题考点 ===
    {
      id: "t-fk",
      page: "小题-外键",
      chapter: "第2章 关系模型",
      title: "外键（外码）的概念及其作用",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "老师专门强调“什么是外键？找一下标一下”，需记住定义及它与参照完整性的联系。",
      analysis: "【核心考点精讲】：\n1. 定义：设 F 是基本关系 R 的一个或一组属性，但不是关系 R 的码。如果 F 与基本关系 S 的主码 Ks 相对应，则称 F 是 R 的外码（Foreign Key），R 称为参照关系，S 称为被参照关系。\n2. 作用：建立两个关系（表）之间的联系，并通过【参照完整性约束】保证表与表之间引用数据的一致性与正确性。"
    },
    {
      id: "t-maxnf",
      page: "小题-最高范式",
      chapter: "第4章 关系规范化",
      title: "最高范式判定（1NF / 2NF / 3NF / BCNF / 4NF / 5NF）",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "掌握各级范式定义，给出关系模式与函数依赖能迅速判定其最高属于第几范式。",
      analysis: "【各级范式快速判定表】：\n• 1NF：属性不可分（原子性）。\n• 2NF：∈ 1NF 且消除【非主属性】对码的【部分函数依赖】。\n• 3NF：∈ 2NF 且消除【非主属性】对码的【传递函数依赖】。\n• BCNF：∈ 1NF 且每一个决定因素都包含码（消除主属性对码的部分与传递依赖，所有平凡以外的 X→Y，X 必含候选码）。\n• 4NF：∈ BCNF 且消除非平凡且非函数依赖的多值依赖。\n• 5NF：消除连接依赖（PJNF）。"
    },
    {
      id: "t-ercount",
      page: "小题-ER计数",
      chapter: "第5章 数据库设计",
      title: "E-R 图转换关系模式的数量计算",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "给出包含若干实体及 1:1、1:n、m:n 联系的 E-R 图，计算最少/通常转换后得到多少个关系模式。",
      analysis: "【通用计数公式（前往“E-R 图与范式专攻”可刷 6 道真题练习）】：\n最常见考法（要求最简关系模式数，即 1:1 和 1:n 均合并到实体中）：\n• 关系模式总数 = 【实体个数】 + 【m:n 联系个数】 + 【三元及多元联系个数】。\n⚠️ 提示：若题目问“将 1:1 或 1:n 也单独转换为关系模式”或某联系独立建表，注意审题要求；标准默认合并 1:1 和 1:n，只为 m:n（及三元联系）额外建表！"
    },
    {
      id: "t-conmethod",
      page: "小题-并发方法",
      chapter: "第8章 并发控制",
      title: "并发控制的主要方法（原声 11:38 勘误核实）",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "both",
      sourceLabel: "双录音共同提及",
      needsBookVerify: false,
      teacherNote: "原声 11:38 实为“并发控制的主要方法”（纠正转写1的“对方控制的主要方法”）。",
      analysis: "【核心考点精讲】：\n数据库并发控制的主要技术方法包括：\n1. 封锁（Locking）—— 最常用、教材重点讲解\n2. 时间戳（Timestamp）\n3. 乐观控制法（Optimistic Concurrency Control）\n4. 多版本并发控制（MVCC，Multi-Version Concurrency Control）"
    },
    {
      id: "t-tx",
      page: "小题-事务并发",
      chapter: "第8章 事务管理",
      title: "事务及事务并发执行的概念",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "src1",
      sourceLabel: "仅录音转写1",
      needsBookVerify: false,
      teacherNote: "理解什么是事务（ACID 特性）及单处理机/多处理机下事务并发执行的概念。",
      analysis: "【核心考点精讲】：\n1. 事务（Transaction）：用户定义的一个数据库操作序列，这些操作要么全做，要么全不做，是一个不可分割的工作单位。\n2. 事务 ACID 特性：原子性（Atomicity）、一致性（Consistency）、隔离性（Isolation）、持久性（Durability）。\n3. 事务并发执行：在宏观上多个事务同时运行（在单处理机中为交叉/分时并行调度），目的是提高系统吞吐量和资源利用率，但交叉执行可能破坏事务隔离性并引发三类数据不一致性。"
    },
    {
      id: "t-querytype",
      page: "小题-查询类型",
      chapter: "第3章 SQL 查询",
      title: "数据库中查询的类型分类",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "src1",
      sourceLabel: "仅录音转写1",
      needsBookVerify: false,
      teacherNote: "原声 11:52 明确提出“查询的类型”。掌握第 3 章 SQL 查询的四大分类。",
      analysis: "【核心考点精讲】：\n按照教材第 3 章结构，SQL 数据查询主要分为四大类型：\n1. 单表查询（简单查询）：只涉及一个表的查询（选择列、选择元组、ORDER BY 排序、聚集函数、GROUP BY 分组）。\n2. 连接查询：同时涉及两个以上表的查询（等值/非等值连接、自然连接、自身连接、外连接 LEFT/RIGHT JOIN）。\n3. 嵌套查询：一个 SELECT-FROM-WHERE 查询块嵌套在另一个查询块的 WHERE 或 HAVING 子句中（IN、比较运算符、ANY/ALL、EXISTS）。\n4. 集合查询：多个 SELECT 结果的集合运算（UNION 并、INTERSECT 交、EXCEPT 差）。"
    },
    {
      id: "t-fd",
      page: "小题-函数依赖",
      chapter: "第4章 关系数据理论",
      title: "函数依赖的基本概念与判定查询",
      type: "选择 / 填空小题",
      priority: "P3",
      source: "src2",
      sourceLabel: "仅录音转写2",
      needsBookVerify: false,
      teacherNote: "理解函数依赖（完全/部分/传递、平凡/非平凡）概念，能判定 X→Y 是否成立或查询某属性集闭包。",
      analysis: "【核心考点精讲】：\n1. 定义：设 R(U) 是属性集 U 上的关系模式，X、Y ⊆ U。若对 R(U) 的任意一个可能关系 r，r 中不可能存在两个元组在 X 上的属性值相等而在 Y 上的属性值不等，则称 X 函数确定 Y 或 Y 函数依赖于 X，记作 X → Y。\n2. 关键分类：\n   • 平凡 vs 非平凡：若 Y ⊆ X，则 X→Y 为平凡函数依赖；否则为非平凡函数依赖。\n   • 完全 vs 部分：X→Y，若对 X 的任意真子集 X' 都有 X' ↛ Y，则为完全函数依赖（记作 X —F→ Y）；否则为部分函数依赖（X —P→ Y）。\n   • 传递函数依赖：X→Y（Y ⊈ X），Y ↛ X，且 Y→Z（Z ⊈ Y），则 Z 传递函数依赖于 X。"
    }
  ],

  // 考前 15 项核对清单
  checklist: [
    "P2 数据库设计内容已对照教材原文整理",
    "P5 已确认 1.2 小节准确标题并掌握前两行",
    "P9 已掌握数据模型三要素及页底最常用的三个模型",
    "P16 三级模式结构（外模式/模式/内模式）能闭卷写出",
    "P22 第一题第 10 小题已核对教材完成作答",
    "P27 三类完整性约束大题能完整写出条件和规则",
    "P81 视图概念（虚表、只存定义不存数据）会解释",
    "P87 应用题 1、2、3 与 7 类 SQL（含员工部门变式、索引、视图）已练会",
    "P101 SC 段落、P102 例 4-5/4-6、P129 第 8 题能用第三范式分析",
    "P152 例 5-4 E-R 模型到关系模型的标准写法已掌握",
    "P165 第 4 题(1) 能画 E-R 图 + 写关系模型 + 标主码和外码（拿满 5 分）",
    "P214–P216 三类并发异常（结合售票员卖票）能识别并完整分析",
    "P217 封锁概念、X/S 锁与三级封锁协议已核实掌握",
    "P220 填空概念【什么是死锁】及防解方法已闭卷记住",
    "外键、最高范式、E-R 计数、并发方法、事务并发、查询类型、函数依赖 7 项小题已过"
  ],

  // SQL 30分训练营数据（双场景切换）
  sqlLab: {
    scenarios: {
      student: {
        name: "教材经典：学生选课库",
        tables: [
          "Student(<u>Sno</u>, Sname, Ssex, Sage, Sdept)  -- 学生表（学号、姓名、性别、年龄、所在系）",
          "Course(<u>Cno</u>, Cname, Cpno, Ccredit)       -- 课程表（课程号、课程名、先修课、学分）",
          "SC(<u>Sno, Cno</u>, Grade)                      -- 选修表（学号、课程号、成绩）"
        ]
      },
      employee: {
        name: "考场高频变式：员工部门库",
        tables: [
          "Dept(<u>Dno</u>, Dname, Manager, Location)    -- 部门表（部门号、部门名、主管、地点）",
          "Emp(<u>Eno</u>, Ename, Esex, Eage, Salary, Dno) -- 员工表（员工编码、姓名、性别、年龄、工资、所属部门号）",
          "Works(<u>Eno, Pno</u>, Hours)                   -- 参与项目表（员工编码、项目号、工时）"
        ]
      }
    },
    exercises: [
      {
        id: "sql-1",
        tag: "1. 建表与插入（含主外码）",
        hotNote: "录音1点名：可能会让你创建表格并插入“员工编码”而非“学生学号”",
        student: {
          prompt: "创建学生表 Student（Sno 为主码，Sname 非空且唯一，Sage 默认 18），并向其中插入一条学号为 '2026001'、姓名为 '李华'、性别 '男'、年龄 20、系别 'CS' 的记录。",
          template: `[[CREATE TABLE]] Student (
  Sno CHAR(10) [[PRIMARY KEY]],
  Sname VARCHAR(20) [[NOT NULL]] [[UNIQUE]],
  Ssex CHAR(2),
  Sage SMALLINT DEFAULT 18,
  Sdept VARCHAR(20)
);

[[INSERT INTO]] Student (Sno, Sname, Ssex, Sage, Sdept)
[[VALUES]] ('2026001', '李华', '男', 20, 'CS');`,
          explanation: "注意字符串使用单引号，主码约束用 PRIMARY KEY；INSERT INTO 后括号内建议显式列出字段名，避免列顺序出错。"
        },
        employee: {
          prompt: "创建员工表 Emp（Eno 为主码，Ename 非空，Dno 为外码参照 Dept(Dno)），并向其中插入一条员工编码为 'E1008'、姓名为 '张敏'、性别 '女'、工资 8500、部门号 'D02' 的记录。",
          template: `[[CREATE TABLE]] Emp (
  Eno CHAR(8) [[PRIMARY KEY]],
  Ename VARCHAR(20) [[NOT NULL]],
  Esex CHAR(2),
  Salary NUMERIC(10, 2),
  Dno CHAR(6),
  [[FOREIGN KEY]] (Dno) [[REFERENCES]] Dept(Dno)
);

[[INSERT INTO]] Emp (Eno, Ename, Esex, Salary, Dno)
[[VALUES]] ('E1008', '张敏', '女', 8500, 'D02');`,
          explanation: "遇到员工编码/部门题时，主码改成 Eno，外码用 FOREIGN KEY (Dno) REFERENCES Dept(Dno) 建立参照完整性！"
        }
      },
      {
        id: "sql-2",
        tag: "2. 检索查询与分组统计",
        hotNote: "必考核心：单表条件、多表连接、GROUP BY + HAVING 聚合过滤",
        student: {
          prompt: "查询选修了 2 门及以上课程且平均成绩高于 80 分的学生学号、姓名及平均成绩。",
          template: `[[SELECT]] Student.Sno, Sname, [[AVG]](Grade) AS AvgGrade
[[FROM]] Student, SC
[[WHERE]] Student.Sno = SC.Sno
[[GROUP BY]] Student.Sno, Sname
[[HAVING]] [[COUNT]](*) >= 2 [[AND]] AVG(Grade) > 80;`,
          explanation: "SELECT 中出现非聚集列（Student.Sno, Sname）时，必须全部出现在 GROUP BY 中；分组后的聚集条件只能用 HAVING，不能用 WHERE。"
        },
        employee: {
          prompt: "查询员工人数不少于 3 人且平均工资高于 7000 的部门编号、部门名称及平均工资。",
          template: `[[SELECT]] Dept.Dno, Dname, [[AVG]](Salary) AS AvgSal
[[FROM]] Dept, Emp
[[WHERE]] Dept.Dno = Emp.Dno
[[GROUP BY]] Dept.Dno, Dname
[[HAVING]] [[COUNT]](*) >= 3 [[AND]] AVG(Salary) > 7000;`,
          explanation: "表连接条件 Dept.Dno = Emp.Dno 放在 WHERE；统计人数用 COUNT(*)，平均工资用 AVG(Salary)，组条件在 HAVING 中书写。"
        }
      },
      {
        id: "sql-3",
        tag: "3. 排序操作（ORDER BY）",
        hotNote: "录音1点名：查询后“排序你肯定得会”",
        student: {
          prompt: "查询选修了课程号为 'C02' 的学生学号及成绩，结果按成绩降序排列；成绩相同时按学号升序排列。",
          template: `[[SELECT]] Sno, Grade
[[FROM]] SC
[[WHERE]] Cno = 'C02'
[[ORDER BY]] Grade [[DESC]], Sno [[ASC]];`,
          explanation: "DESC 表示降序，ASC 表示升序（可省略，默认升序）。多列排序用逗号隔开，写在整个 SELECT 语句末尾。"
        },
        employee: {
          prompt: "查询属于部门 'D01' 的员工编码、姓名及工资，结果按工资降序排列；工资相同时按员工编码升序排列。",
          template: `[[SELECT]] Eno, Ename, Salary
[[FROM]] Emp
[[WHERE]] Dno = 'D01'
[[ORDER BY]] Salary [[DESC]], Eno [[ASC]];`,
          explanation: "核心模板一致，只需替换表名 Emp 与字段 Eno/Salary/Dno。"
        }
      },
      {
        id: "sql-4",
        tag: "4. 删除操作（DELETE / DROP）",
        hotNote: "双录音强调：删除操作一定要写全，区分删元组(DELETE)与删表/视图(DROP)",
        student: {
          prompt: "① 删除学号为 '2026001' 的所有选课记录；② 删除姓名包含 '测试' 的学生记录；③ 彻底删除临时表 Temp_Student。",
          template: `-- ① 按主/外码删除指定选课记录
[[DELETE FROM]] SC
[[WHERE]] Sno = '2026001';

-- ② 模糊匹配删除
[[DELETE FROM]] Student
[[WHERE]] Sname [[LIKE]] '%测试%';

-- ③ 删除整张表结构与数据
[[DROP TABLE]] Temp_Student;`,
          explanation: "DELETE FROM 表名 WHERE 条件 用于删除行数据（注意别漏 WHERE 否则清空全表）；DROP TABLE 表名 用于删除表定义本身。"
        },
        employee: {
          prompt: "① 删除员工编码为 'E1008' 的全部项目工时记录；② 删除部门 'D09' 中所有员工记录；③ 删除临时表 Temp_Emp。",
          template: `-- ① 删除指定员工工时记录
[[DELETE FROM]] Works
[[WHERE]] Eno = 'E1008';

-- ② 按条件删除员工
[[DELETE FROM]] Emp
[[WHERE]] Dno = 'D09';

-- ③ 销毁表结构
[[DROP TABLE]] Temp_Emp;`,
          explanation: "注意参照完整性：若 Emp 被 Works 参照，通常应先删除子表 Works 中的关联记录，再删除父表 Emp 中的员工。"
        }
      },
      {
        id: "sql-5",
        tag: "5. 创建索引（老师点名：较陌生必会）",
        hotNote: "⚠️ 老师原话：“比较陌生的是一个是索引，一个是视图，翻书都要把它学会！”",
        student: {
          prompt: "① 在 Student 表的 Sname 上建立唯一索引 Stusname；② 在 SC 表上按 Sno 升序、Cno 降序建立复合索引 idx_sc。",
          template: `-- ① 单列唯一索引
[[CREATE UNIQUE INDEX]] Stusname
[[ON]] Student(Sname);

-- ② 多列复合索引（指定排序方向）
[[CREATE INDEX]] idx_sc
[[ON]] SC(Sno [[ASC]], Cno [[DESC]]);`,
          explanation: "标准语法：CREATE [UNIQUE] INDEX <索引名> ON <表名>(<列名> [ASC|DESC], ...); 删除索引语句为 DROP INDEX <索引名> ON <表名>（或 DROP INDEX <索引名>）。"
        },
        employee: {
          prompt: "① 在 Emp 表的 Eno 上建立唯一索引 idx_emp_eno；② 在 Emp 表上按 Dno 升序、Salary 降序建立复合索引 idx_emp_dept_sal。",
          template: `-- ① 员工编码唯一索引
[[CREATE UNIQUE INDEX]] idx_emp_eno
[[ON]] Emp(Eno);

-- ② 部门升序 + 工资降序复合索引
[[CREATE INDEX]] idx_emp_dept_sal
[[ON]] Emp(Dno [[ASC]], Salary [[DESC]]);`,
          explanation: "牢记关键词顺序：CREATE [UNIQUE] INDEX 索引名 ON 表名(列名 排序方式)。"
        }
      },
      {
        id: "sql-6",
        tag: "6. 创建视图（老师点名：较陌生必会）",
        hotNote: "⚠️ 老师原话：“创建一个视图这种必须得会，与 P81 视图定义联动考察”",
        student: {
          prompt: "建立计算机系（Sdept='CS'）学生的视图 CS_Student（包含学号、姓名、年龄），并要求今后对该视图进行修改或插入操作时，仍须满足“属于 CS 系”的条件。",
          template: `[[CREATE VIEW]] CS_Student (Sno, Sname, Sage)
[[AS]]
[[SELECT]] Sno, Sname, Sage
[[FROM]] Student
[[WHERE]] Sdept = 'CS'
[[WITH CHECK OPTION]];`,
          explanation: "CREATE VIEW 视图名 [(列名列表)] AS <子查询>；加上 WITH CHECK OPTION 可保证通过视图插入/修改的数据依然满足视图定义的 WHERE 谓词条件。"
        },
        employee: {
          prompt: "建立研发部（Dname='研发部'）员工的视图 V_RD_Emp（包含员工编码、姓名、工资），并确保通过该视图更新数据时满足研发部条件（或直接按 Dno='D01' 过滤）。",
          template: `[[CREATE VIEW]] V_RD_Emp (Eno, Ename, Salary)
[[AS]]
[[SELECT]] Eno, Ename, Salary
[[FROM]] Emp
[[WHERE]] Dno = 'D01'
[[WITH CHECK OPTION]];`,
          explanation: "视图名后列出的字段数量和顺序必须与子查询 SELECT 的投影列完全对应。"
        }
      },
      {
        id: "sql-7",
        tag: "7. 权限管理与授权（GRANT / REVOKE）",
        hotNote: "双录音原话：“比如授权将查询权限和插入权限授权给谁”",
        student: {
          prompt: "① 将对 Student 表的查询（SELECT）和插入（INSERT）权限授予用户 U1，并允许 U1 将该权限再转授给其他用户；② 收回用户 U1 对 Student 表的插入权限。",
          template: `-- ① 授权并允许转授
[[GRANT]] SELECT, INSERT
[[ON TABLE]] Student
[[TO]] U1
[[WITH GRANT OPTION]];

-- ② 收回部分权限
[[REVOKE]] INSERT
[[ON TABLE]] Student
[[FROM]] U1;`,
          explanation: "GRANT <权限列表> ON [TABLE] <表名> TO <用户> [WITH GRANT OPTION]; 注意权限之间用英文逗号分隔，收回权限用 REVOKE ... FROM ...。"
        },
        employee: {
          prompt: "① 将对 Emp 表的查询（SELECT）和插入（INSERT）权限授予用户 UserA（不允许转授）；② 将对 Dept 表的所有操作权限（ALL PRIVILEGES）授予所有用户（PUBLIC）。",
          template: `-- ① 授予查询和插入权限（无转授选项）
[[GRANT]] SELECT, INSERT
[[ON TABLE]] Emp
[[TO]] UserA;

-- ② 授予全部权限给全体用户
[[GRANT]] ALL PRIVILEGES
[[ON TABLE]] Dept
[[TO]] PUBLIC;`,
          explanation: "若题目没说“允许再授权给他人”，则不写 WITH GRANT OPTION；给所有用户授权用关键词 PUBLIC。"
        }
      }
    ]
  },

  // E-R 图转换关系模式计数刷题（6 题）
  erCountQuestions: [
    {
      id: "erc-1",
      title: "练习 1：基础 1:n 与 m:n 混合",
      desc: "某高校选课系统的 E-R 图包含 3 个实体（学院、学生、课程），其中“学院-学生”为 1:n 联系，“学生-课程”为 m:n 联系。请问转换为最简关系模式后共有多少个关系模式？",
      options: ["3 个", "4 个", "5 个", "6 个"],
      answer: 1,
      explanation: "计算公式：实体(3) + 1:n 联系(合并进学生表，+0) + m:n 联系(独立建选课表，+1) = 4 个关系模式（学院、学生、课程、选课）。"
    },
    {
      id: "erc-2",
      title: "练习 2：含 1:1、1:n、m:n 的完整模型",
      desc: "某企业管理 E-R 图中有 4 个实体（部门、员工、经理、项目）：部门与经理是 1:1 联系，部门与员工是 1:n 联系，员工与项目是 m:n 联系（含工时属性）。最简转换后共有几个关系模式？",
      options: ["4 个", "5 个", "6 个", "7 个"],
      answer: 1,
      explanation: "4 个实体基础表；1:1 联系（部门-经理）可合并到任意一端（+0）；1:n 联系（部门-员工）合并到员工表（+0）；m:n 联系（员工-项目）必须独立建表（+1）。合计 4 + 1 = 5 个。"
    },
    {
      id: "erc-3",
      title: "练习 3：多个 m:n 联系",
      desc: "某电商系统 E-R 图中有 4 个实体（用户、商品、订单、仓库），联系包括：用户-订单(1:n)、订单-商品(m:n)、仓库-商品(m:n)。转换后至少有多少个关系模式？",
      options: ["4 个", "5 个", "6 个", "7 个"],
      answer: 2,
      explanation: "4 个实体 + 1:n(0) + 2 个 m:n 联系(独立建 2 张表) = 4 + 2 = 6 个关系模式。"
    },
    {
      id: "erc-4",
      title: "练习 4：带属性的三元联系",
      desc: "某供应链 E-R 图包含 3 个实体（供应商、零件、工程项目），它们之间存在一个三元 m:n:p 联系“供应”（带属性数量）。转换为关系模式后共有几个？",
      options: ["3 个", "4 个", "5 个", "6 个"],
      answer: 1,
      explanation: "三个及以上实体间的多元联系（m:n:p）一律独立转换为一个关系模式，其属性为三方主码加上联系属性数量。共 3 + 1 = 4 个。"
    },
    {
      id: "erc-5",
      title: "练习 5：实体内部自联系（递归联系）",
      desc: "某公司“员工”实体（1 个实体）内部存在“领导-被领导”的 1:n 自联系，且员工与“部门”之间是 n:1 联系（共 2 个实体）。转换后最少需要几个关系模式？",
      options: ["1 个", "2 个", "3 个", "4 个"],
      answer: 1,
      explanation: "1:n 的自联系可以直接在员工表中增加一个“上级工号(MgrNo)”外码字段来表示，无需新建表！部门-员工 1:n 也合并到员工表，故总共只需 2 个关系模式（部门、员工）。"
    },
    {
      id: "erc-6",
      title: "练习 6：若课程“先修课”为 m:n 自联系",
      desc: "某教学系统只有“课程”和“教师”2 个实体：教师与课程是 1:n 联系；课程与课程之间存在“先修关系”的 m:n 自联系（一门课可有多门先修课，也可作为多门课的先修课）。转换后有几个关系模式？",
      options: ["2 个", "3 个", "4 个", "5 个"],
      answer: 1,
      explanation: "2 个实体（教师、课程）+ 教师-课程 1:n（合并，+0）+ 课程自身 m:n 先修关系（必须单独建表 先修(课程号, 先修课号)，+1）= 3 个关系模式。"
    }
  ],

  // 最高范式判定刷题（6 题）
  normQuestions: [
    {
      id: "nq-1",
      title: "判定 1：P101 经典 SC 模式",
      relation: "SC(Sno, Cno, Grade)",
      fds: "F = { (Sno, Cno) → Grade }",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      answer: 3,
      explanation: "候选码为 (Sno, Cno)。唯一非主属性 Grade 完全依赖候选码（满足 2NF）；无其他非主属性故无传递依赖（满足 3NF）；唯一非平凡 FD 左部 (Sno, Cno) 就是候选码，每个决定因素都包含码，所以最高达到 BCNF（若选项最高到 3NF 亦属 3NF，按严格最高范式为 BCNF）。"
    },
    {
      id: "nq-2",
      title: "判定 2：存在部分函数依赖",
      relation: "S_C(Sno, Cno, Sname, Grade)",
      fds: "F = { (Sno, Cno) → Grade, Sno → Sname }",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      answer: 0,
      explanation: "候选码为 (Sno, Cno)，非主属性有 Sname 和 Grade。由于 Sno → Sname，非主属性 Sname 部分函数依赖于候选码 (Sno, Cno)，破坏了 2NF，故最高只属于 1NF。"
    },
    {
      id: "nq-3",
      title: "判定 3：存在传递函数依赖",
      relation: "Stu_Dept(Sno, Sname, Dno, Dname)",
      fds: "F = { Sno → Sname, Sno → Dno, Dno → Dname }",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      answer: 1,
      explanation: "候选码为单属性 Sno，因此不可能存在部分函数依赖，自动满足 2NF。但存在 Sno → Dno 且 Dno → Dname（Dno 非码且 Dname 非主属性），即传递函数依赖，不满足 3NF，故最高范式为 2NF。"
    },
    {
      id: "nq-4",
      title: "判定 4：消除传递依赖后的 3NF（但非 BCNF）",
      relation: "STC(S, T, C)  -- 学生 S、教师 T、课程 C",
      fds: "F = { (S, C) → T, (S, T) → C, T → C }（每名教师只教一门课）",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      answer: 2,
      explanation: "候选码有两个：(S, C) 和 (S, T)。三个属性 S、T、C 全是主属性，没有非主属性！因此不存在非主属性对码的部分/传递依赖，直接满足 3NF。但因 T → C 的决定因素 T 不是候选码（主属性 C 对码存在部分依赖），故不满足 BCNF，最高范式为 3NF。"
    },
    {
      id: "nq-5",
      title: "判定 5：所有决定因素都包含码",
      relation: "Emp(Eno, Ename, Dno)",
      fds: "F = { Eno → Ename, Eno → Dno }",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      answer: 3,
      explanation: "唯一候选码为 Eno，所有非平凡函数依赖的左部（决定因素）均为 Eno，全部包含码，故最高范式为 BCNF。"
    },
    {
      id: "nq-6",
      title: "判定 6：P101 变式思考（仅一个非主属性但仍只是 1NF？）",
      relation: "R(A, B, C)",
      fds: "F = { (A, B) → C, A → C }（注：实际等价于 A → C，若题干给定码为 (A, B) 且 A → C）",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      answer: 0,
      explanation: "⚠️ 陷阱提示！若题目明确码为 (A, B)，虽然只有一个非主属性 C，但因为存在 A → C，C 对复合码 (A, B) 存在【部分函数依赖】，所以连 2NF 都达不到，只能是 1NF！只有当唯一非主属性完全依赖于码时，才可直接推得 3NF。"
    }
  ],

  // 并发控制三大场景时间轴
  concurrencyScenarios: {
    lost_update: {
      id: "lost_update",
      name: "1. 丢失修改（售票员卖票案例）",
      initValue: "余票 A = 16",
      summary: "甲售票员（事务 T1）与乙售票员（事务 T2）几乎同时售卖同一班次车票（初始 A=16），各自读入 16、减 1 后写回 15，导致明明卖出 2 张票，数据库余票却只减少 1 张（T1 的修改被 T2 覆盖丢失）！",
      solution: "采用【一级封锁协议】（事务在修改数据 A 前必须先加 X 锁，直到事务结束才释放），迫使 T2 等待 T1 提交释放锁后再读取 A=15 并写回 14。",
      steps: [
        { time: "t1", t1: "读 A = 16", t2: "—", db: "A = 16", note: "甲(T1)查询当前余票为 16 张", error: false },
        { time: "t2", t1: "（准备卖1张）", t2: "读 A = 16", db: "A = 16", note: "乙(T2)同时查询当前余票，也读到 16 张", error: false },
        { time: "t3", t1: "A ← 16 - 1 = 15，写回 A", t2: "（准备卖1张）", db: "A = 15", note: "甲卖出 1 张，把 15 写入数据库", error: false },
        { time: "t4", t1: "COMMIT 提交", t2: "A ← 16 - 1 = 15，写回 A", db: "A = 15 ❌", note: "⚠️ 异常发生！乙基于旧值 16 计算出 15 并覆盖写回，甲的扣减被丢失，实际应为 14！", error: true }
      ]
    },
    dirty_read: {
      id: "dirty_read",
      name: "2. 读“脏”数据（Dirty Read）",
      initValue: "余票 A = 16",
      summary: "事务 T1 修改余票 A 为 15 后尚未提交，事务 T2 就读取了这个临时值 15；随后 T1 因支付失败等原因撤销（ROLLBACK）恢复 A=16，导致 T2 拿到的数据成了无效的“脏数据”。",
      solution: "采用【二级封锁协议】（写加 X 锁至结束释放；读数据前必须加 S 锁，读完即可释放）。由于 T1 持有 X 锁未释放，T2 申请 S 锁被阻塞，直至 T1 回滚结束。",
      steps: [
        { time: "t1", t1: "读 A = 16，改为 A = 15 写回", t2: "—", db: "A = 15 (未提交)", note: "T1 修改数据库为 15，但事务尚未提交", error: false },
        { time: "t2", t1: "（正在确认支付...）", t2: "读 A = 15", db: "A = 15 (未提交)", note: "⚠️ 异常发生！T2 读到了 T1 尚未提交的临时修改值 15", error: true },
        { time: "t3", t1: "支付失败！ROLLBACK 撤销", t2: "（拿着 15 继续后续业务）", db: "A = 16 (已恢复)", note: "T1 回滚，数据库恢复为 A = 16，T2 手里的 15 成了完全虚假的“脏数据”！", error: true }
      ]
    },
    non_repeatable: {
      id: "non_repeatable",
      name: "3. 不可重复读（Non-Repeatable Read）",
      initValue: "余票 A = 16",
      summary: "事务 T1 在同一事务内两次读取余票 A：第一次读到 16，期间事务 T2 修改 A 为 15 并已提交；当 T1 再次校验读取 A 时变成了 15，前后结果不一致。",
      solution: "采用【三级封锁协议】（写加 X 锁至结束释放；读加 S 锁也必须保持到【整个事务结束】才释放）。T1 持有 S 锁期间，T2 无法加 X 锁修改 A，保证 T1 多次读取结果一致。",
      steps: [
        { time: "t1", t1: "第1次读 A = 16", t2: "—", db: "A = 16", note: "T1 第一次读取余票，值为 16", error: false },
        { time: "t2", t1: "（进行其他计算...）", t2: "读 A=16，改写 A=15 并 COMMIT", db: "A = 15 (已提交)", note: "T2 介入修改余票为 15 并正常提交", error: false },
        { time: "t3", t1: "第2次读 A = 15 ❌", t2: "—", db: "A = 15", note: "⚠️ 异常发生！同一事务 T1 内前后两次读同一数据结果不同（16 ≠ 15），无法重复读！", error: true }
      ]
    }
  },

  // 22 张高频记忆闪卡
  flashcards: [
    { id: "fc-1", cat: "第1章", q: "P16：数据库系统的三级模式结构是哪三级？", a: "1. 外模式（子模式/用户模式）：局部逻辑视图，可有多个。\n2. 模式（概念模式）：全局逻辑结构，只有一个。\n3. 内模式（存储模式）：物理存储结构与方式，只有一个。" },
    { id: "fc-2", cat: "第1章", q: "P16 拓展：二级映像分别保证了哪两种数据独立性？", a: "① 外模式/模式映像 → 保证【逻辑独立性】（模式变，外模式和程序不变）。\n② 模式/内模式映像 → 保证【物理独立性】（存储结构变，模式和程序不变）。" },
    { id: "fc-3", cat: "第1章", q: "P9：数据模型的三要素是什么？常见数据模型有哪些？", a: "三要素：①数据结构 ②数据操作 ③数据的完整性约束条件。\n常见逻辑模型：层次模型、网状模型、关系模型（请对照教材 P9 页底核对具体三项名称）。" },
    { id: "fc-4", cat: "第1章", q: "P2 & P5：数据库设计一般步骤与数据管理技术发展阶段？", a: "设计步骤：需求分析、概念设计、逻辑设计、物理设计、实施、运行维护（对照 P2 原文）。\n管理阶段：人工管理、文件系统、数据库系统（对照 P5 1.2 节前两行原文）。" },
    { id: "fc-5", cat: "第2章", q: "P27 大题：关系模型的三类完整性约束及实体完整性两条规则？", a: "三类：实体完整性、参照完整性、用户自定义完整性。\n实体完整性两条核心要求：①主属性不能为空（NULL）；②主码值不能重复（唯一）。" },
    { id: "fc-6", cat: "第2章", q: "P27 大题：参照完整性必须满足的规则条件是什么？", a: "设 F 是 R 的外码，对应 S 的主码 Ks，则 R 中每个元组在 F 上的值必须满足：\n① 或者取空值（每个属性均为空）；\n② 或者等于 S 中某个元组的主码值。" },
    { id: "fc-7", cat: "第2章", q: "小题：什么是外键（外码）？它有什么作用？", a: "定义：F 是关系 R 的属性（组）但不是 R 的码，若 F 与关系 S 的主码 Ks 相对应，则称 F 是 R 的外码。\n作用：建立表间联系，通过参照完整性保证引用数据的一致性与正确性。" },
    { id: "fc-8", cat: "第3章", q: "P81：什么是视图（View）？它存放实际数据吗？", a: "视图是从一个或几个基本表（或视图）导出的【虚表】。\n数据库只存放视图的定义（SELECT 语句），不存放视图对应的数据，数据仍存储在原基本表中。" },
    { id: "fc-9", cat: "第3章", q: "P87：创建索引（Index）的完整 SQL 语法怎么写？", a: "CREATE [UNIQUE] INDEX <索引名>\nON <表名>(<列名> [ASC|DESC], ...);\n示例：CREATE UNIQUE INDEX idx_eno ON Emp(Eno);" },
    { id: "fc-10", cat: "第3章", q: "P87：创建视图（View）与权限授权（GRANT）语法怎么写？", a: "视图：CREATE VIEW 视图名(列名...) AS SELECT ... [WITH CHECK OPTION];\n授权：GRANT SELECT, INSERT ON 表名 TO 用户名 [WITH GRANT OPTION];" },
    { id: "fc-11", cat: "第3章", q: "小题：数据库中 SQL 查询的四大基本类型是什么？", a: "1. 单表查询（简单查询）\n2. 连接查询（等值/外连接/自连接）\n3. 嵌套查询（IN / EXISTS / ANY / ALL 子查询）\n4. 集合查询（UNION / INTERSECT / EXCEPT）" },
    { id: "fc-12", cat: "第4章", q: "P101：如何从 1NF 逐步规范化到 2NF、3NF？", a: "• 1NF → 2NF：消除非主属性对候选码的【部分函数依赖】。\n• 2NF → 3NF：消除非主属性对候选码的【传递函数依赖】。" },
    { id: "fc-13", cat: "第4章", q: "P101：为什么“关系模式 SC 只有一个非主属性”常直接属于 3NF？", a: "若只有一个非主属性且对候选码是完全函数依赖（满足 2NF），由于不存在第二个非主属性，就不可能构成“码→非主A→非主B”的传递依赖链，故满足 3NF。" },
    { id: "fc-14", cat: "第4章", q: "小题：BCNF、4NF、5NF 的核心定义分别是什么？", a: "• BCNF：∈ 1NF 且每个非平凡函数依赖的决定因素都包含码（消除主属性对码的部分与传递依赖）。\n• 4NF：消除非平凡且非函数依赖的多值依赖。\n• 5NF：消除连接依赖（PJNF）。" },
    { id: "fc-15", cat: "第4章", q: "小题：什么是函数依赖？什么是部分依赖与传递依赖？", a: "函数依赖 X→Y：任意合法关系中 X 值相等则 Y 值必相等。\n部分依赖：X→Y 且存在 X 的真子集 X'→Y。\n传递依赖：X→Y(Y⊈X)，Y↛X，且 Y→Z(Z⊈Y)，则 Z 传递依赖于 X。" },
    { id: "fc-16", cat: "第5章", q: "P152 / P165：E-R 图转换为关系模式的 1:1、1:n、m:n 规则？", a: "• 1:1 联系：可合并到任意一端实体（加入对方主码及联系属性），或独立建表。\n• 1:n 联系：通常合并到【n 端】实体（加入 1 端主码作外码及联系属性）。\n• m:n 联系：必须独立建表，属性为两端主码（联合主码）+ 联系属性。" },
    { id: "fc-17", cat: "第5章", q: "P165 大题避坑：E-R 图综合题要写哪两部分才能拿满 5 分？", a: "① 根据题意画出完整的 E-R 图（只画图仅得 1 分！）；\n② 写出对应的关系模式（表名(属性...)），并明确标注【主码】和【外码】。" },
    { id: "fc-18", cat: "第8章", q: "P214–216：并发控制解决的三大数据不一致性问题是什么？", a: "1. 丢失修改（如两售票员同时卖票，后写覆盖前写）\n2. 读“脏”数据（读了未提交而后被回滚的数据）\n3. 不可重复读（同一事务两次读期间被其他事务修改提交）" },
    { id: "fc-19", cat: "第8章", q: "P217（原声核实）：什么是封锁？X 锁和 S 锁有什么区别？", a: "封锁是事务操作数据前先申请加锁控制。\n• X 锁（排他/写锁）：只允许持锁事务读写，其他事务不能加任何锁。\n• S 锁（共享/读锁）：允许其他事务再加 S 锁（只读），但不能加 X 锁。" },
    { id: "fc-20", cat: "第8章", q: "P217：一级、二级、三级封锁协议分别解决什么并发异常？", a: "• 一级（写加X锁至结束）→ 解决【丢失修改】\n• 二级（+读加S锁读完即放）→ 解决【丢失修改 + 读脏数据】\n• 三级（+读加S锁至结束）→ 解决【全部三类异常】" },
    { id: "fc-21", cat: "第8章", q: "P220（原声核实）：什么是死锁？如何预防和解除死锁？", a: "死锁：两个及以上事务互相等待对方占有的锁而永远僵持。\n预防：一次封锁法、顺序封锁法。\n诊断与解除：超时法、等待图法；撤销代价最小的事务释放其锁。" },
    { id: "fc-22", cat: "第8章", q: "小题：并发控制的主要方法有哪些？事务 ACID 特性是什么？", a: "并发控制主要方法：封锁、时间戳、乐观控制法、多版本并发控制（MVCC）。\n事务 ACID：原子性、一致性、隔离性、持久性。" }
  ],

  // 20 道客观模拟自测题
  quizQuestions: [
    {
      id: "q-1",
      chapter: "第1章 P16",
      q: "数据库系统的三级模式结构中，描述全体用户全局逻辑结构与特征的是（ ）。",
      options: ["外模式", "模式（概念模式）", "内模式", "物理模式"],
      answer: 1,
      exp: "外模式面向局部用户，内模式面向物理存储，模式（概念模式）是整个数据库的全局逻辑结构，一个库只有一个模式。"
    },
    {
      id: "q-2",
      chapter: "第1章 P16",
      q: "当数据库的物理存储结构改变时，通过修改（ ）映像，可以使模式保持不变，从而保证了物理独立性。",
      options: ["外模式 / 模式", "模式 / 内模式", "外模式 / 内模式", "用户 / 概念"],
      answer: 1,
      exp: "模式/内模式映像连接逻辑模式与物理内模式，保证数据的物理独立性。"
    },
    {
      id: "q-3",
      chapter: "第1章 P9",
      q: "数据模型的三要素不包括下列哪一项？（ ）",
      options: ["数据结构", "数据操作", "数据的完整性约束条件", "数据存储路径"],
      answer: 3,
      exp: "数据模型由数据结构、数据操作和数据的完整性约束条件三部分组成，数据存储路径属于物理实现细节。"
    },
    {
      id: "q-4",
      chapter: "第2章 P27",
      q: "下列关于关系模型实体完整性的描述，正确的是（ ）。",
      options: ["外码值可以为空，也可以等于被参照表主码", "主属性不能为空值，且主码值不能重复", "非主属性不能取空值", "主码可以由用户随意修改为重复值"],
      answer: 1,
      exp: "实体完整性规则规定：若属性 A 是基本关系 R 的主属性，则 A 不能取空值，且主码值唯一不重复。"
    },
    {
      id: "q-5",
      chapter: "第2章 小题",
      q: "设 F 是基本关系 R 的外码，它与基本关系 S 的主码 Ks 相对应。R 中每个元组在 F 上的值（ ）。",
      options: ["只能等于 S 中某个元组的 Ks 值", "只能取空值", "或者取空值，或者等于 S 中某个元组的 Ks 值", "必须非空且唯一"],
      answer: 2,
      exp: "这就是参照完整性的核心条件：外码要么全为空（NULL），要么等于被参照关系 S 中某个已存在元组的主码值。"
    },
    {
      id: "q-6",
      chapter: "第3章 P81",
      q: "关于 SQL 视图（View），下列说法错误的是（ ）。",
      options: ["视图是从一个或几个基本表导出的虚表", "数据库中只存放视图的定义，不存放视图的数据", "基本表数据更新后，通过视图查询也能看到最新数据", "创建视图会复制一份独立的数据存储在磁盘中"],
      answer: 3,
      exp: "视图是虚表，不独立存储物理数据（普通视图），数据仍保存在基表中。"
    },
    {
      id: "q-7",
      chapter: "第3章 P87",
      q: "在 SQL 中，要在 Emp 表的员工编码 Eno 列上创建唯一索引 idx_eno，正确的语句是（ ）。",
      options: [
        "CREATE UNIQUE INDEX idx_eno ON Emp(Eno);",
        "CREATE INDEX UNIQUE idx_eno IN Emp(Eno);",
        "ADD UNIQUE INDEX idx_eno FOR Emp(Eno);",
        "ALTER TABLE Emp ADD VIEW idx_eno(Eno);"
      ],
      answer: 0,
      exp: "创建唯一索引的标准 SQL 语法为 CREATE UNIQUE INDEX <索引名> ON <表名>(<列名>);"
    },
    {
      id: "q-8",
      chapter: "第3章 P87",
      q: "将关系 Emp 的查询和插入权限授予用户 U1，并允许 U1 将权限转授给他人，正确的 SQL 语句结尾应包含（ ）。",
      options: ["WITH CHECK OPTION", "WITH GRANT OPTION", "CASCADE", "TO PUBLIC"],
      answer: 1,
      exp: "WITH GRANT OPTION 允许被授权者转授权限；WITH CHECK OPTION 用于创建视图时的条件检查。"
    },
    {
      id: "q-9",
      chapter: "第3章 小题",
      q: "下列哪一项不属于 SQL 数据查询的基本类型？（ ）",
      options: ["连接查询", "嵌套查询", "集合查询", "封锁查询"],
      answer: 3,
      exp: "SQL 查询分为单表（简单）查询、连接查询、嵌套查询和集合查询；封锁属于第 8 章并发控制概念。"
    },
    {
      id: "q-10",
      chapter: "第4章 P101",
      q: "若关系模式 R 已属于 2NF，且（ ）时，则 R 一定属于 3NF。",
      options: [
        "消除了非主属性对码的部分函数依赖",
        "消除了非主属性对码的传递函数依赖",
        "每个属性都是不可分的原子项",
        "消除了多值依赖"
      ],
      answer: 1,
      exp: "2NF → 3NF 的关键就是消除非主属性对码的传递函数依赖。"
    },
    {
      id: "q-11",
      chapter: "第4章 P101",
      q: "在关系模式 SC(Sno, Cno, Grade) 中，码为 (Sno, Cno)，非主属性只有 Grade 一个且完全依赖于码，则 SC 最高属于（ ）。",
      options: ["1NF", "2NF", "3NF 或 BCNF", "无法达到 2NF"],
      answer: 2,
      exp: "Grade 完全依赖复合码，满足 2NF；只有一个非主属性不可能存在非主属性间的传递依赖，故满足 3NF；且唯一非平凡依赖左部即为码，亦满足 BCNF。"
    },
    {
      id: "q-12",
      chapter: "第4章 小题",
      q: "如果一个关系模式的所有非平凡函数依赖 X → Y 的决定因素 X 都包含候选码，则该关系模式必属于（ ）。",
      options: ["仅 2NF", "仅 3NF", "BCNF", "4NF"],
      answer: 2,
      exp: "BCNF 的判定标准正是：每一个非平凡函数依赖的决定因素都包含码。"
    },
    {
      id: "q-13",
      chapter: "第4章 小题",
      q: "在关系规范化中，消除非平凡且非函数依赖的多值依赖后可达到（ ）。",
      options: ["3NF", "BCNF", "4NF", "5NF"],
      answer: 2,
      exp: "4NF 专门用于消除多值依赖，5NF 用于消除连接依赖。"
    },
    {
      id: "q-14",
      chapter: "第5章 P152",
      q: "将 E-R 图转换为关系模型时，对于两个实体之间的 m:n 联系，标准转换方法是（ ）。",
      options: [
        "合并到 m 端实体对应的关系模式中",
        "合并到 n 端实体对应的关系模式中",
        "必须单独转换为一个关系模式，其主码为两端实体主码的组合",
        "直接忽略不转换"
      ],
      answer: 2,
      exp: "m:n 联系无法通过单端加外码无损表示，必须独立成一个关系模式。"
    },
    {
      id: "q-15",
      chapter: "第5章 小题",
      q: "某 E-R 图中有 5 个实体，实体间有 1 个 1:1 联系、2 个 1:n 联系和 2 个 m:n 联系。将其转换为最简关系模型后，关系模式的个数是（ ）。",
      options: ["5 个", "7 个", "8 个", "10 个"],
      answer: 1,
      exp: "5 个实体 + 1:1(0) + 1:n(0) + 2 个 m:n(2) = 7 个关系模式。"
    },
    {
      id: "q-16",
      chapter: "第8章 P215",
      q: "甲、乙两个售票员同时查询剩余车票均为 16 张，各自售出 1 张后都把 15 写回数据库，最终只扣减了 1 张票。这种并发异常称为（ ）。",
      options: ["读“脏”数据", "不可重复读", "丢失修改", "死锁"],
      answer: 2,
      exp: "后写入的事务覆盖了先写入事务的修改结果，导致先提交的修改丢失，这是典型的丢失修改（Lost Update）。"
    },
    {
      id: "q-17",
      chapter: "第8章 P217",
      q: "若事务 T 对数据对象 A 加了共享锁（S 锁），则其他事务对 A（ ）。",
      options: [
        "可以加 S 锁，也可以加 X 锁",
        "只能加 S 锁，不能加 X 锁",
        "只能加 X 锁，不能加 S 锁",
        "既不能加 S 锁，也不能加 X 锁"
      ],
      answer: 1,
      exp: "S 锁与 S 锁相容（允许共享读），但 S 锁与 X 锁不相容（禁止其他事务修改）。"
    },
    {
      id: "q-18",
      chapter: "第8章 P217",
      q: "能够同时防止丢失修改、读“脏”数据和不可重复读三类并发异常的协议是（ ）。",
      options: ["一级封锁协议", "二级封锁协议", "三级封锁协议", "死锁超时协议"],
      answer: 2,
      exp: "三级封锁协议要求读加 S 锁且保持到事务结束才释放，写加 X 锁至结束释放，可彻底消除三类不一致性。"
    },
    {
      id: "q-19",
      chapter: "第8章 P220",
      q: "两个事务 T1 和 T2 各自封锁了一个数据对象，又都请求对对方已封锁的数据对象加锁而陷入无限互相等待，这种现象称为（ ）。",
      options: ["活锁", "死锁", "脏读", "幻读"],
      answer: 1,
      exp: "原声 08:54 核实 P220 考点：两个及以上事务互相等待对方释放锁导致的僵持状态称为死锁。"
    },
    {
      id: "q-20",
      chapter: "考试范围",
      q: "根据课堂期末划重点范围，本次数据库期末考试的章节范围是（ ）。",
      options: [
        "第 1 章至第 9 章全考",
        "仅考第 1 章至第 8 章，第 9 章不考",
        "仅考第 3、4、5、8 章",
        "第 1 章不考，考第 2 至第 9 章"
      ],
      answer: 1,
      exp: "双录音均明确指出：“第九章不考，只考第 1 到 8 章”。"
    }
  ],

  // 5 道期末大题模拟自测卷
  mockBigQuestions: [
    {
      id: "big-1",
      title: "大题 1：关系数据模型的三类完整性约束（第 2 章 P27）",
      score: "简答 / 大题",
      prompt: "请完整阐述关系数据模型中的三类完整性约束条件，并详细写出实体完整性与参照完整性必须满足的具体规则。",
      rubric: [
        "1. 列出三类名称：实体完整性、参照完整性、用户自定义完整性。",
        "2. 实体完整性规则（2 条）：若属性 A 是基本关系 R 的主属性，则 A 不能取空值（NULL），且主码值不能重复（唯一）。",
        "3. 参照完整性规则：设 F 是 R 的外码，参照 S 的主码 Ks，则 R 中每个元组在 F 上的值要么取空值（每个分量均为空），要么等于 S 中某个元组的主码值。",
        "4. 用户自定义完整性：针对具体应用领域的语义约束（如成绩 0~100、性别取值限定等）。"
      ]
    },
    {
      id: "big-2",
      title: "大题 2：SQL 综合编程题（第 3 章 P87，员工部门变式）",
      score: "30 分",
      prompt: "设有关系 Dept(Dno, Dname, Location) 和 Emp(Eno, Ename, Salary, Dno)。请写出以下 SQL 语句：\n(1) 创建 Emp 表（Eno 为主码，Ename 非空，Dno 为参照 Dept(Dno) 的外码）；\n(2) 向 Emp 插入一条员工编码 'E009'、姓名 '王强'、工资 9200、部门 'D01' 的记录；\n(3) 查询工资大于 6000 的员工编码、姓名和所在部门名称，按工资降序排列；\n(4) 在 Emp 表的 Ename 上建立唯一索引 idx_ename；\n(5) 创建部门 'D01' 员工的视图 V_D01_Emp(Eno, Ename, Salary)；\n(6) 将对 Emp 表的查询和插入权限授予用户 U2。",
      rubric: [
        "(1) CREATE TABLE Emp(Eno CHAR(8) PRIMARY KEY, Ename VARCHAR(20) NOT NULL, Salary NUMERIC(10,2), Dno CHAR(6), FOREIGN KEY(Dno) REFERENCES Dept(Dno));",
        "(2) INSERT INTO Emp(Eno, Ename, Salary, Dno) VALUES ('E009', '王强', 9200, 'D01');",
        "(3) SELECT Eno, Ename, Dname FROM Emp, Dept WHERE Emp.Dno = Dept.Dno AND Salary > 6000 ORDER BY Salary DESC;",
        "(4) CREATE UNIQUE INDEX idx_ename ON Emp(Ename);",
        "(5) CREATE VIEW V_D01_Emp(Eno, Ename, Salary) AS SELECT Eno, Ename, Salary FROM Emp WHERE Dno = 'D01';",
        "(6) GRANT SELECT, INSERT ON Emp TO U2;"
      ]
    },
    {
      id: "big-3",
      title: "大题 3：关系规范化与第三范式分析（第 4 章 P101–102）",
      score: "简答 / 大题",
      prompt: "设有关系模式 R(Sno, Sname, Dno, Dname, Cno, Grade)，其中学号 Sno 决定 Sname 和 Dno，部门/系号 Dno 决定 Dname，(Sno, Cno) 决定 Grade。\n(1) 写出 R 的候选码，并判断 R 最高属于第几范式及理由；\n(2) 将 R 规范化到第三范式（3NF），写出分解后的关系模式并标出主码。",
      rubric: [
        "(1) 候选码为 (Sno, Cno)。由于 Sno → Sname、Sno → Dno，非主属性 Sname、Dno 部分函数依赖于候选码，故 R 最高只属于 1NF（连 2NF 都不满足）。",
        "(2) 消除部分依赖分解为 2NF：SC(Sno, Cno, Grade) [主码: (Sno, Cno)]，和 SD(Sno, Sname, Dno, Dname) [主码: Sno]。",
        "(3) 在 SD 中存在传递依赖 Sno → Dno → Dname，进一步消除传递依赖分解为 3NF：",
        "    • S(Sno, Sname, Dno) [主码: Sno，外码: Dno]",
        "    • D(Dno, Dname) [主码: Dno]",
        "    • SC(Sno, Cno, Grade) [主码: (Sno, Cno)]"
      ]
    },
    {
      id: "big-4",
      title: "大题 4：E-R 图绘制与关系模型转换（第 5 章 P152 / P165）",
      score: "5 分",
      prompt: "某公司需管理“部门”、“员工”和“项目”：每个部门有部门号、部门名称、电话，每名员工有员工编码、姓名、职称，每个项目有项目号、项目名、预算。一个部门可有多名员工，每名员工只属于一个部门；一名员工可参与多个项目，一个项目可由多名员工参与，参与时需记录“工时”。\n要求：(1) 画出 E-R 图（提示：实体矩形、属性椭圆、联系菱形及 1:n / m:n）；(2) 转换为对应的关系模型，标出主码和外码。",
      rubric: [
        "【评分提醒】只画 E-R 图仅得 1 分，必须两步写全才得 5 分！",
        "第1步（E-R 图）：画出[部门]、[员工]、[项目] 3 个矩形，各自连出属性椭圆（主码下划线）；[部门]与[员工]之间为 1:n 联系“属于”；[员工]与[项目]之间为 m:n 联系“参与”（联系菱形上连出属性椭圆“工时”）。",
        "第2步（关系模型 + 主外码）：",
        "  • 部门(部门号, 部门名称, 电话)  —— 主码：部门号",
        "  • 员工(员工编码, 姓名, 职称, 部门号)  —— 主码：员工编码；外码：部门号（参照 部门）",
        "  • 项目(项目号, 项目名, 预算)  —— 主码：项目号",
        "  • 参与(员工编码, 项目号, 工时)  —— 主码：(员工编码, 项目号)；外码：员工编码（参照 员工）、项目号（参照 项目）"
      ]
    },
    {
      id: "big-5",
      title: "大题 5：并发控制案例分析与封锁机制（第 8 章 P214–217）",
      score: "简答 / 大题",
      prompt: "某火车站售票系统中，某车次剩余票数为 16 张。甲、乙两位售票员（事务 T1、T2）几乎同时售票：T1 读出余票 16 并减 1，在写回前 T2 也读出余票 16 并减 1；随后 T1 写回 15，T2 也写回 15。\n请问：(1) 该过程产生了什么并发异常？(2) 除此之外还有哪两类常见并发不一致性？(3) 应如何利用封锁机制解决上述问题？",
      rubric: [
        "(1) 产生了【丢失修改（Lost Update）】异常。原因：T2 写回的结果覆盖了 T1 已提交的修改，卖出两张票但余票只减少了 1 张。",
        "(2) 另外两类并发异常为：读“脏”数据（Dirty Read）和不可重复读（Non-Repeatable Read）。",
        "(3) 解决方法：采用封锁技术（P217）。使用排他锁（X 锁）和共享锁（S 锁）：仅解决丢失修改需采用一级封锁协议（写前加 X 锁至事务结束释放）；若要同时解决三类并发异常，应采用【三级封锁协议】（读前加 S 锁且保持到事务结束，写前加 X 锁且保持到事务结束）。"
      ]
    }
  ]
};
