/* ============================================================
   翻译数据：3 个级别 × 4 句，中译英
   检查维度：
   - keys       词汇要点（terms 命中任一即通过）
   - grammar    语法要点（patterns 命中任一即通过）
   - structure  句式结构（require 必须命中；also 额外要求；forbid 禁止命中）
   - relGrammar 关联语法点（用于复习建议跳转）
   ============================================================ */
const TRANSLATION = [
  {
    id: "t1", level: "basic", original: "他昨天在图书馆学习到很晚。",
    reference: "He studied in the library until late last night.",
    keys: [
      { name: "study 的过去式", terms: ["studied", "was studying", "studies"], note: "“学习”用 study；过去发生用过去式 studied 或过去进行时 was studying。" },
      { name: "library", terms: ["library"], note: "“图书馆”用 library，注意介词搭配 in the library。" },
      { name: "until / till 或 late", terms: ["until", "till", "late"], note: "“到很晚”可用 until late 或 till late。" }
    ],
    grammar: { name: "一般过去时", patterns: [/studied/i, /was\s+studying/i, /did/i], note: "“昨天”表过去，主句用一般过去时（参考表达 studied / was studying）。" },
    structure: null,
    relGrammar: "g4",
    hints: ["“在图书馆”用 in the library。", "“到很晚”用 until late 或 till late。", "注意“昨天”提示用一般过去时。"]
  },
  {
    id: "t2", level: "basic", original: "这家餐厅的食物既便宜又好吃。",
    reference: "The food in this restaurant is both cheap and delicious.",
    keys: [
      { name: "restaurant", terms: ["restaurant", "café", "cafe", "diner"], note: "“餐厅”用 restaurant。" },
      { name: "delicious / tasty", terms: ["delicious", "tasty", "yummy"], note: "“好吃”用 delicious 或 tasty。" },
      { name: "cheap / inexpensive", terms: ["cheap", "inexpensive", "low-priced"], note: "“便宜”用 cheap 或 inexpensive。" }
    ],
    grammar: { name: "系动词 is + 形容词表语", patterns: [/\bis\b/i, /\bare\b/i], note: "“既…又…”可用系动词 is + 形容词并列作表语。" },
    structure: { name: "both…and 并列结构", require: /\bboth\b[\s\S]{0,60}\band\b/i, also: null, forbid: null, note: "参考表达用 both…and… 连接两个对等的形容词（both cheap and delicious）。" },
    relGrammar: "g3",
    hints: ["“既…又…”可用 both…and… 连接两个形容词。", "“餐厅的食物”用 the food in this restaurant。"]
  },
  {
    id: "t3", level: "basic", original: "你能告诉我最近的地铁站在哪里吗？",
    reference: "Could you tell me where the nearest subway station is?",
    keys: [
      { name: "nearest / closest", terms: ["nearest", "closest"], note: "“最近的”用形容词最高级 nearest / closest。" },
      { name: "subway / metro / underground", terms: ["subway", "metro", "underground"], note: "“地铁”用 subway（美）或 metro / underground（英）。" },
      { name: "station", terms: ["station"], note: "“车站”用 station。" }
    ],
    grammar: { name: "宾语从句用陈述语序", patterns: [/\bwhere\b/i, /\bis\b/i], note: "where 引导的宾语从句须用陈述语序：where the nearest subway station is，疑问词后主谓不倒装。" },
    structure: { name: "从句语序", require: /\bwhere\b/i, also: null, forbid: /where\s+(is|are|will|can)\b/i, note: "注意宾语从句不倒装：参考表达为 …where the nearest subway station is，不是 where is the station。" },
    relGrammar: "g8",
    hints: ["委婉请求用 Could you tell me…。", "宾语从句保持陈述语序：…where the nearest subway station is。"]
  },
  {
    id: "t4", level: "basic", original: "她每天早上花半小时读英语。",
    reference: "She spends half an hour reading English every morning.",
    keys: [
      { name: "spend 花时间", terms: ["spends", "spent", "spend"], note: "“花时间”用 spend（此处三单 spends）。" },
      { name: "half an hour", terms: ["half an hour", "30 minutes", "thirty minutes"], note: "“半小时”用 half an hour。" },
      { name: "reading / read", terms: ["reading", "read"], note: "“读英语”用 read English。" }
    ],
    grammar: { name: "spend…(in) doing 结构", mode: "all", patterns: [/\bspend\w*\b/i, /\breading\b/i], note: "spend + 时间 + (in) doing，in 可省略，后接动名词。" },
    structure: null,
    relGrammar: "g7",
    hints: ["“花时间做某事”用 spend + 时间 + (in) doing。", "“每天早上”放句尾或句首：every morning。"]
  },
  {
    id: "t5", level: "intermediate", original: "虽然天气很冷，他还是坚持晨跑。",
    reference: "Although it was cold, he still insisted on jogging in the morning.",
    keys: [
      { name: "although / though", terms: ["although", "though", "despite", "in spite of"], note: "“虽然”用 although / though（或 despite + 名词）。" },
      { name: "insist on", terms: ["insisted on", "insist on", "kept on", "persisted in"], note: "“坚持做”用 insist on doing 或 keep on doing。" },
      { name: "jogging / jog", terms: ["jogging", "jog", "running", "ran"], note: "“晨跑”用 jog / go jogging。" }
    ],
    grammar: null,
    structure: { name: "although 让步结构", require: /\b(although|though|despite|in\s+spite\s+of)\b/i, also: null, forbid: /\bbut\b/i, note: "although / though 引导让步状语从句时，主句不能再加 but（参考：Although it was cold, he still insisted…）。" },
    relGrammar: "g8",
    hints: ["“虽然…还是…”用 although / though，主句不加 but。", "“坚持做某事”用 insist on doing。"]
  },
  {
    id: "t6", level: "intermediate", original: "直到他回来，我们才开始开会。",
    reference: "We didn't start the meeting until he came back.",
    keys: [
      { name: "until / till", terms: ["until", "till"], note: "“直到…才…”用 not…until / not…till。" },
      { name: "start / begin", terms: ["started", "start", "began", "begin"], note: "“开始”用 start / begin。" },
      { name: "came back / returned", terms: ["came back", "returned", "got back", "came"], note: "“回来”用 come back / return。" }
    ],
    grammar: null,
    structure: { name: "not…until 结构", require: /\buntil\b/i, also: /\b(didn't|did\s+not|hadn't|had\s+not|not)\b/i, forbid: null, note: "“直到…才…”用 not…until，主句用否定：didn't start…until he came back。" },
    relGrammar: "g10",
    hints: ["“直到…才…”是 not…until 结构，注意主句要用否定形式。", "主句用一般过去时 didn't start。"]
  },
  {
    id: "t7", level: "intermediate", original: "他不仅英语好，法语也不错。",
    reference: "He is not only good at English but also good at French.",
    keys: [
      { name: "good at", terms: ["good at", "proficient in", "excellent at"], note: "“擅长…”用 be good at。" },
      { name: "French", terms: ["french"], note: "“法语”用 French。" }
    ],
    grammar: null,
    structure: { name: "not only…but also 并列结构", require: /not\s+only[\s\S]{0,80}but\s+also/i, also: null, forbid: null, note: "“不仅…而且…”用 not only…but also…连接两个对等成分（两个 be good at 短语）。" },
    relGrammar: "g10",
    hints: ["“不仅…而且…”用 not only…but also…。", "“擅长”用 be good at + 学科。"]
  },
  {
    id: "t8", level: "intermediate", original: "我们还没有决定这个周末去哪里。",
    reference: "We haven't decided where to go this weekend.",
    keys: [
      { name: "decide", terms: ["decided", "decide"], note: "“决定”用 decide。" },
      { name: "where", terms: ["where"], note: "“去哪里”用 where to go 或 where we will go。" }
    ],
    grammar: { name: "现在完成时（还没有…）", patterns: [/haven't|have\s+not|haven\s+not/i], note: "“还没有”表示动作持续到现在尚未完成，用现在完成时 haven't decided。" },
    structure: null,
    relGrammar: "g5",
    hints: ["“还没有”提示用现在完成时 haven't decided。", "“去哪里”可用疑问词 + 不定式：where to go。"]
  },
  {
    id: "t9", level: "advanced", original: "无论遇到什么困难，他从不放弃。",
    reference: "No matter what difficulties he meets, he never gives up.",
    keys: [
      { name: "no matter what / whatever", terms: ["no matter what", "whatever"], note: "“无论什么”用 no matter what / whatever 引导让步状语从句。" },
      { name: "never", terms: ["never"], note: "“从不”用 never。" },
      { name: "give up", terms: ["gives up", "give up", "gave up"], note: "“放弃”用 give up。" }
    ],
    grammar: null,
    structure: { name: "让步状语从句（无论…）", require: /\b(no\s+matter\s+what|whatever)\b/i, also: null, forbid: /\bbut\b/i, note: "no matter what / whatever 引导让步状语从句，主句不再加 but。" },
    relGrammar: "g8",
    hints: ["“无论…”用 no matter what / whatever 引导从句。", "“放弃”用 give up（主语三单用 gives up）。"]
  },
  {
    id: "t10", level: "advanced", original: "只有当人们意识到保护环境的重要性时，他们才会改变行为。",
    reference: "Only when people realize the importance of protecting the environment will they change their behavior.",
    keys: [
      { name: "realize / realise", terms: ["realize", "realise", "realized", "realised"], note: "“意识到”用 realize / realise。" },
      { name: "importance", terms: ["importance", "important"], note: "“重要性”用 importance（名词）。" },
      { name: "protect / protection", terms: ["protecting", "protect", "protection"], note: "“保护环境”用 protect the environment。" }
    ],
    grammar: { name: "only + 状语从句 → 主句部分倒装", patterns: [/\bwill\s+(they|people|we|you)\b/i], note: "only 位于句首修饰状语从句时，主句用部分倒装：…will they change…（will 提到主语前）。" },
    structure: { name: "only + 状语从句放句首", require: /only\s+when/i, also: null, forbid: null, note: "“只有当…才…”用 Only when… 引导状语从句并置于句首，主句随之部分倒装。" },
    relGrammar: "g10",
    hints: ["only 放句首时，主句要部分倒装：…will they change…。", "“意识到…的重要性”用 realize the importance of…。"]
  },
  {
    id: "t11", level: "advanced", original: "要是昨天没有下雨，我们就去爬山了。",
    reference: "If it hadn't rained yesterday, we would have gone hiking.",
    keys: [
      { name: "rain 的过去完成", terms: ["hadn't rained", "had not rained", "didn't rain"], note: "“下雨”用 rain；与过去相反，从句用 hadn't rained。" },
      { name: "would have gone", terms: ["would have gone", "would have climbed", "would have gone hiking"], note: "主句用 would have + 过去分词。" },
      { name: "hiking / climbing", terms: ["hiking", "climbing", "mountain"], note: "“爬山”用 go hiking / go climbing。" }
    ],
    grammar: { name: "与过去事实相反的虚拟语气", mode: "all", patterns: [/hadn't\s+rained|had\s+not\s+rained/i, /\bwould\s+have\s+(gone|climbed|hiked)\b/i], note: "与过去事实相反：If + had done，主句 would have done（参考：If it hadn't rained, we would have gone hiking）。" },
    structure: null,
    relGrammar: "g9",
    hints: ["“要是昨天没有…”是与过去相反的虚拟语气：从句 had done，主句 would have done。", "“爬山”用 go hiking / go climbing。"]
  },
  {
    id: "t12", level: "advanced", original: "他坚持认为这个计划值得一试。",
    reference: "He insisted that the plan (should) be given a try.",
    keys: [
      { name: "insist", terms: ["insisted", "insist"], note: "“坚持认为”用 insist。" },
      { name: "worth / a try", terms: ["worth", "a try", "try"], note: "“值得一试”用 be worth a try 或 be worth trying。" }
    ],
    grammar: { name: "insist that 从句用 (should) + 动词原形", patterns: [/\binsist\w*\b/i, /\bworth\b/i], note: "insist 后接 that 从句用 (should) + 动词原形：insisted that the plan (should) be given a try；也可表达为 be worth a try。" },
    structure: null,
    relGrammar: "g9",
    hints: ["insist that 从句用 (should) + 动词原形。", "“值得一试”用 be worth a try。"]
  }
];
