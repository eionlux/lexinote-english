/* ============================================================
   语法数据：按真实学习顺序编排的 10 个语法点
   字段：id / title / category / level / order / structure(结构说明)
        / analyses(例句分析) / tips(常见错误) / quiz(对应练习)
   ============================================================ */
const GRAMMAR = [
  {
    id: "g1", title: "名词与冠词", category: "词法基础", level: "基础", order: 1,
    structure: {
      name: "可数性决定冠词的选择",
      patterns: ["a / an + 单数可数名词（泛指、首次提及）", "the + 特指、独一无二或再次提及", "复数名词 / 不可数名词 → 零冠词（表泛指）"],
      note: "先判断名词可数还是不可数、是特指还是泛指，再决定用 a/an、the 还是零冠词。"
    },
    analyses: [
      { sentence: "She gave me useful advice.",
        breakdown: [{ p: "useful", l: "adj. 修饰不可数名词" }, { p: "advice", l: "不可数名词 → 零冠词" }],
        note: "advice 是不可数名词，不能说 an advice。类似的还有 information、furniture 等。" },
      { sentence: "The book on the desk is mine.",
        breakdown: [{ p: "The book", l: "特指桌上的那本书" }, { p: "on the desk", l: "介词短语作定语" }],
        note: "双方都知道的特定事物用 the；若此前已提到过某物，再次提及也用 the。" }
    ],
    tips: [
      "不可数名词（advice / information / furniture 等）前不加 a / an。",
      "首次提及用 a/an，再次提及或特指用 the。",
      "独一无二的事物（the sun / the moon / the world）前通常加 the。"
    ],
    quiz: [
      { q: "She gave me ___ useful advice on how to learn English.", options: ["a", "an", "不填", "the"], answer: "不填",
        explain: "advice 是不可数名词，前不加 a/an，此处泛指也无需 the。" },
      { q: "___ moon goes around the earth.", options: ["A", "An", "不填", "The"], answer: "The",
        explain: "moon 是独一无二的事物，前面要用 the。" },
      { q: "I had ___ apple and two eggs for breakfast.", options: ["a", "an", "the", "不填"], answer: "an",
        explain: "apple 以元音音素开头，用 an；首次提及用不定冠词表泛指。" },
      { q: "He has ___ honest face and everyone trusts him.", options: ["a", "an", "the", "不填"], answer: "an",
        explain: "honest 的 h 不发音，以元音音素 /ɒ/ 开头，所以用 an。" }
    ]
  },
  {
    id: "g2", title: "代词与主谓一致", category: "词法基础", level: "基础", order: 2,
    structure: {
      name: "主谓一致三原则",
      patterns: ["主格 / 宾格 / 物主代词 / 反身代词各司其职", "不定代词（each / everyone / either）作主语 → 谓语用单数", "either…or / neither…nor / not only…but also → 就近原则"],
      note: "写句子先找主语，判断单复数，再决定谓语动词的形式。"
    },
    analyses: [
      { sentence: "Each of the students has a dictionary.",
        breakdown: [{ p: "Each of the students", l: "单数主语" }, { p: "has", l: "第三人称单数谓语" }],
        note: "each of + 复数名词，谓语仍用单数（has）。" },
      { sentence: "Neither you nor he is wrong.",
        breakdown: [{ p: "Neither you nor he", l: "就近原则" }, { p: "is", l: "与最近的主语 he 一致" }],
        note: "neither…nor 连接主语时，谓语动词与离它最近的主语保持一致。" }
    ],
    tips: [
      "everyone / each / either 等不定代词作主语时，谓语用单数。",
      "either…or / neither…nor 连接的并列主语，谓语遵循就近原则。",
      "名词性物主代词（mine / yours / hers）后不再加名词。"
    ],
    quiz: [
      { q: "Everyone in the class ___ their homework on time.", options: ["do", "does", "did", "are"], answer: "does",
        explain: "everyone 作主语谓语用单数，一般现在时用 does。" },
      { q: "Neither you nor I ___ invited to the party.", options: ["am", "is", "are", "were"], answer: "am",
        explain: "neither…nor 就近原则，与最近的主语 I 一致，用 am。" },
      { q: "This notebook is not mine. It is ___ .", options: ["her", "hers", "she", "herself"], answer: "hers",
        explain: "此处缺表语，用名词性物主代词 hers，等于 her notebook。" },
      { q: "Each of the students ___ given a new dictionary yesterday.", options: ["was", "were", "are", "is"], answer: "was",
        explain: "each of + 复数名词作主语，谓语用单数；yesterday 表过去，用 was。" }
    ]
  },
  {
    id: "g3", title: "形容词与副词", category: "词法基础", level: "基础", order: 3,
    structure: {
      name: "比较级与最高级的构成",
      patterns: ["单音节：-er / -est（tall → taller → tallest）", "多音节：more / most（difficult → more difficult）", "不规则：good/well → better → best；bad → worse → worst", "同级比较：as + 原级 + as"],
      note: "比较级用于两者比较，最高级用于三者及以上，注意 more 不能与 -er 叠用。"
    },
    analyses: [
      { sentence: "He is as tall as his father.",
        breakdown: [{ p: "as tall as", l: "同级比较：和…一样高" }, { p: "his father", l: "比较对象" }],
        note: "同级比较用 as + 形容词/副词原级 + as。" },
      { sentence: "This is the most interesting movie I have ever seen.",
        breakdown: [{ p: "the most interesting", l: "多音节形容词最高级" }, { p: "I have ever seen", l: "定语从句限定范围" }],
        note: "多音节形容词最高级用 the most + 原级；最高级前通常加 the。" }
    ],
    tips: [
      "more 不与 -er 叠用：不能说 more easier。",
      "good 是形容词，well 是副词：He plays football well. He is a good player.",
      "最高级前通常加 the；副词最高级前可省略 the。"
    ],
    quiz: [
      { q: "This question is ___ than that one.", options: ["more difficult", "difficulter", "most difficult", "difficult"], answer: "more difficult",
        explain: "difficult 是多音节形容词，比较级用 more difficult。" },
      { q: "Of all the subjects, I like English ___ .", options: ["good", "well", "better", "best"], answer: "best",
        explain: "三者以上比较用最高级，like…best 表示“最喜欢”。" },
      { q: "He runs ___ in our class.", options: ["fast", "faster", "fastest", "most fast"], answer: "fastest",
        explain: "in our class 是三者以上的范围，副词 fast 最高级为 fastest。" },
      { q: "The movie is ___ interesting ___ I expected.", options: ["as…as", "more…as", "so…than", "as…than"], answer: "as…as",
        explain: "同级比较用 as…as，中间放形容词或副词原级。" }
    ]
  },
  {
    id: "g4", title: "一般时态：现在 / 过去 / 将来", category: "动词时态", level: "基础", order: 4,
    structure: {
      name: "时间标志词决定时态",
      patterns: ["一般现在时：V / V-s（习惯、真理、时刻表）", "一般过去时：V-ed（过去某时发生的动作）", "一般将来时：will + V / be going to + V（计划、预测）"],
      note: "先找句中的时间标志词（yesterday / every day / tomorrow），再套对应的时态结构。"
    },
    analyses: [
      { sentence: "The sun rises in the east.",
        breakdown: [{ p: "The sun rises", l: "一般现在时表客观真理" }, { p: "in the east", l: "方位状语" }],
        note: "客观真理、自然现象用一般现在时。" },
      { sentence: "We visited the museum last Sunday.",
        breakdown: [{ p: "visited", l: "一般过去时（visit 的过去式）" }, { p: "last Sunday", l: "过去时间标志词" }],
        note: "出现 last Sunday / yesterday / ago 等过去时间词时，用一般过去时。" }
    ],
    tips: [
      "时间标志词与时态对应：yesterday/ago→过去，tomorrow/next→将来，every day/usually→现在。",
      "第三人称单数主语，一般现在时谓语加 -s / -es。",
      "will 后接动词原形：will go，不能说 will goes。"
    ],
    quiz: [
      { q: "She ___ to school by bike every day.", options: ["go", "goes", "went", "will go"], answer: "goes",
        explain: "every day 表习惯，用一般现在时；主语 She 是第三人称单数，用 goes。" },
      { q: "I ___ a long letter to my friend yesterday.", options: ["write", "writes", "wrote", "will write"], answer: "wrote",
        explain: "yesterday 是过去时间标志词，用一般过去时 wrote。" },
      { q: "We ___ a meeting next Monday afternoon.", options: ["have", "had", "has", "will have"], answer: "will have",
        explain: "next Monday 表将来，用 will have。" },
      { q: "Look at the timetable: the train ___ at eight every morning.", options: ["leaves", "left", "will leave", "is leaving"], answer: "leaves",
        explain: "按时刻表发生的事用一般现在时表将来，主语 the train 三单，用 leaves。" }
    ]
  },
  {
    id: "g5", title: "进行时与现在完成时", category: "动词时态", level: "进阶", order: 5,
    structure: {
      name: "进行时看“正在”，完成时看“影响”",
      patterns: ["进行时：be（am/is/are/was/were）+ V-ing（正在发生）", "现在完成时：have/has + 过去分词（过去发生、影响现在或持续到现在）", "since + 时间点 / for + 时间段"],
      note: "since 后接时间点（since 2010），for 后接时间段（for ten years）。"
    },
    analyses: [
      { sentence: "She is reading in the library now.",
        breakdown: [{ p: "is reading", l: "现在进行时" }, { p: "now", l: "正在发生的标志词" }],
        note: "now / at the moment / Listen 等提示动作正在发生，用进行时。" },
      { sentence: "I have lived here for ten years.",
        breakdown: [{ p: "have lived", l: "现在完成时" }, { p: "for ten years", l: "持续到现在的时间段" }],
        note: "动作从过去持续到现在，用现在完成时；for 接时间段。" }
    ],
    tips: [
      "since 接时间点（since last year），for 接时间段（for two hours）。",
      "现在完成时不能与 yesterday 等明确的过去时间词连用。",
      "already / yet / just 常与现在完成时连用。"
    ],
    quiz: [
      { q: "Listen! Someone ___ the piano in the next room.", options: ["plays", "is playing", "played", "has played"], answer: "is playing",
        explain: "Listen! 提示动作正在发生，用现在进行时 is playing。" },
      { q: "I ___ my homework, so I can go out and play now.", options: ["finish", "finished", "have finished", "was finishing"], answer: "have finished",
        explain: "已完成并对现在有影响（现在可以出去玩），用现在完成时。" },
      { q: "He has lived in Shanghai ___ 2010.", options: ["for", "since", "in", "at"], answer: "since",
        explain: "2010 是时间点，since + 时间点。" },
      { q: "She ___ this novel twice already.", options: ["reads", "read", "has read", "is reading"], answer: "has read",
        explain: "already 常与现在完成时连用，表示“已经读完两遍”。" }
    ]
  },
  {
    id: "g6", title: "被动语态", category: "动词时态", level: "进阶", order: 6,
    structure: {
      name: "be + 过去分词（+ by）",
      patterns: ["一般现在时：am/is/are + done", "一般过去时：was/were + done", "情态动词：can/must + be + done", "现在进行时：am/is/are being + done"],
      note: "动作承受者作主语、执行者不明或不重要时用被动语态；时态体现在 be 动词上。"
    },
    analyses: [
      { sentence: "English is spoken all over the world.",
        breakdown: [{ p: "English", l: "动作承受者作主语" }, { p: "is spoken", l: "一般现在时被动" }],
        note: "人们都说英语，动作执行者泛指，用被动语态 is spoken。" },
      { sentence: "The bridge was built in 1998.",
        breakdown: [{ p: "The bridge", l: "承受者作主语" }, { p: "was built", l: "一般过去时被动" }, { p: "in 1998", l: "过去时间" }],
        note: "桥不能自己建造，执行者不重要，用 was built。" }
    ],
    tips: [
      "被动语态的时态体现在 be 动词上：is done / was done / will be done。",
      "情态动词的被动：can be done、must be done。",
      "不及物动词（happen / occur / appear）没有被动语态。"
    ],
    quiz: [
      { q: "English ___ by people all over the world.", options: ["speaks", "is spoken", "is speaking", "spoke"], answer: "is spoken",
        explain: "English 是承受者，一般现在时被动 is spoken。" },
      { q: "The bridge ___ in 1998.", options: ["built", "was built", "is built", "builds"], answer: "was built",
        explain: "过去时间 in 1998 + 承受者主语 → 一般过去时被动 was built。" },
      { q: "A new hospital ___ in our city at present.", options: ["builds", "is built", "is being built", "was built"], answer: "is being built",
        explain: "at present 提示正在进行，用现在进行时被动 is being built。" },
      { q: "The problem ___ at tomorrow's meeting.", options: ["discusses", "discussed", "will be discussed", "is discussing"], answer: "will be discussed",
        explain: "tomorrow 表将来 + 承受者主语 → 一般将来时被动 will be discussed。" }
    ]
  },
  {
    id: "g7", title: "非谓语动词：不定式与动名词", category: "动词非谓语", level: "进阶", order: 7,
    structure: {
      name: "to do 表目的与将来，doing 表习惯与已发生",
      patterns: ["want / decide / plan / hope + to do", "enjoy / finish / mind / avoid + doing", "stop to do = 停下来去做；stop doing = 停止做", "介词后动词用 doing（be good at doing）"],
      note: "记牢动词搭配：decide/want/plan 后接 to do，enjoy/finish/mind 后接 doing。"
    },
    analyses: [
      { sentence: "I decided to take a gap year.",
        breakdown: [{ p: "decided", l: "谓语动词" }, { p: "to take", l: "不定式作宾语" }],
        note: "decide 后接不定式 to do，表示决定去做某事。" },
      { sentence: "He enjoys listening to music.",
        breakdown: [{ p: "enjoys", l: "谓语动词" }, { p: "listening", l: "动名词作宾语" }],
        note: "enjoy 后接动名词 doing，表示喜欢做某事。" }
    ],
    tips: [
      "decide / want / plan / hope + to do；enjoy / finish / mind / avoid + doing。",
      "stop to do 表示“停下来去做另一件事”，stop doing 表示“停止正在做的事”。",
      "介词后面的动词用动名词：be good at doing、look forward to doing。"
    ],
    quiz: [
      { q: "I decided ___ abroad for further study.", options: ["go", "going", "to go", "went"], answer: "to go",
        explain: "decide 后接不定式 to go。" },
      { q: "Would you mind ___ the window? It's hot here.", options: ["open", "opening", "to open", "opened"], answer: "opening",
        explain: "mind 后接动名词 opening。" },
      { q: "He was tired, so he stopped ___ a rest.", options: ["having", "to have", "have", "had"], answer: "to have",
        explain: "stop to do 表示停下来去做另一件事，这里指停下来休息。" },
      { q: "I remember ___ the door before I left home.", options: ["locking", "to lock", "lock", "locked"], answer: "locking",
        explain: "remember doing 表示记得做过某事（已经锁了）。" }
    ]
  },
  {
    id: "g8", title: "三大从句：名词性 / 定语 / 状语", category: "复合句", level: "进阶", order: 8,
    structure: {
      name: "从句的核心：引导词 + 陈述语序",
      patterns: ["名词性从句：that / whether / 疑问词 引导，作主语、宾语、表语", "定语从句：先行词 + who / which / that / whose / where / when", "状语从句：when / while / if / unless / because / although 引导"],
      note: "名词性从句一律用陈述语序；定语从句看先行词是人还是物、在从句中作什么成分。"
    },
    analyses: [
      { sentence: "The man who is standing there is our teacher.",
        breakdown: [{ p: "The man", l: "先行词（人）" }, { p: "who is standing there", l: "定语从句，who 作主语" }],
        note: "先行词是人且在从句中作主语，用 who。" },
      { sentence: "I don't know whether he will come.",
        breakdown: [{ p: "I don't know", l: "主句" }, { p: "whether he will come", l: "宾语从句，陈述语序" }],
        note: "疑问句内容作宾语时不用倒装：whether he will come（不是 will he come）。" }
    ],
    tips: [
      "名词性从句一律用陈述语序，疑问词后主谓不倒装。",
      "非限制性定语从句不能用 that，只能用 which / who。",
      "介词后、主语从句中常用 whether，if 一般用于宾语从句。"
    ],
    quiz: [
      { q: "The man ___ spoke at the meeting is my uncle.", options: ["which", "who", "where", "what"], answer: "who",
        explain: "先行词 the man 是人，在从句中作主语，用 who。" },
      { q: "I don't know ___ she will come to the party.", options: ["if", "whether", "that", "what"], answer: "whether",
        explain: "whether 引导宾语从句表示“是否”；此处与选项对比，whether 最标准。" },
      { q: "___ it rains tomorrow, we will stay at home.", options: ["If", "Although", "Because", "So"], answer: "If",
        explain: "if 引导条件状语从句，表示“如果明天下雨”。" },
      { q: "This is the school ___ I studied three years ago.", options: ["that", "which", "where", "who"], answer: "where",
        explain: "先行词 the school 表地点，从句中作地点状语，用 where。" }
    ]
  },
  {
    id: "g9", title: "虚拟语气", category: "复合句", level: "高阶", order: 9,
    structure: {
      name: "与事实相反 → 时态往后退一格",
      patterns: ["与现在相反：If + S + were/did，S + would + do", "与过去相反：If + S + had done，S + would have done", "与将来相反：If + S + should/were to + do", "wish 从句：did / had done；建议类动词：that +(should)+ do"],
      note: "看到“与事实相反”就用虚拟语气；从句与主句的时态要配套（过去相反最常考）。"
    },
    analyses: [
      { sentence: "If I were you, I would accept the offer.",
        breakdown: [{ p: "If I were you", l: "与现在事实相反的假设" }, { p: "I would accept", l: "主句：would + 原形" }],
        note: "be 动词在虚拟条件句中一律用 were。" },
      { sentence: "If he had studied harder, he would have passed the exam.",
        breakdown: [{ p: "If he had studied", l: "与过去相反的从句：had done" }, { p: "he would have passed", l: "主句：would have done" }],
        note: "与过去事实相反：从句 had done，主句 would have done。" }
    ],
    tips: [
      "虚拟条件句中 be 动词用 were，不用 was。",
      "与过去相反：从句 had done，主句 would have done。",
      "suggest / insist / require 等建议、要求类动词后接 that 从句用 (should) + 动词原形。"
    ],
    quiz: [
      { q: "If I ___ you, I would study harder.", options: ["am", "was", "were", "be"], answer: "were",
        explain: "与现在事实相反的虚拟语气中，be 动词用 were。" },
      { q: "If he had come earlier, he ___ the train.", options: ["caught", "would catch", "would have caught", "catches"], answer: "would have caught",
        explain: "从句用 had done（与过去相反），主句用 would have done。" },
      { q: "I wish I ___ more time to read books.", options: ["have", "had", "will have", "having"], answer: "had",
        explain: "wish 后的从句表愿望，与现在事实相反用过去时 had。" },
      { q: "The teacher suggested that we ___ more English reading every week.", options: ["do", "did", "would do", "doing"], answer: "do",
        explain: "suggest 后接 that 从句用 (should) + 动词原形，should 可省略，故选 do。" }
    ]
  },
  {
    id: "g10", title: "强调与倒装", category: "特殊句式", level: "高阶", order: 10,
    structure: {
      name: "It is…that 强调句与否定副词倒装",
      patterns: ["强调句：It is/was + 被强调部分 + that/who + 其余", "否定副词句首 → 部分倒装：Never/Seldom/Not only + 助动词 + 主语", "only + 状语放句首 → 部分倒装", "So + 助动词 + 主语（“我也一样”）"],
      note: "强调句去掉 It is…that 后句子仍然完整；否定副词放句首时主谓要部分倒装。"
    },
    analyses: [
      { sentence: "It was in 2008 that the Olympics were held in Beijing.",
        breakdown: [{ p: "It was in 2008", l: "被强调的时间状语" }, { p: "that", l: "强调句固定连接词" }],
        note: "强调时间状语时，连接词用 that（不用 when）。" },
      { sentence: "Never have I seen such a wonderful view.",
        breakdown: [{ p: "Never", l: "否定副词放句首" }, { p: "have I seen", l: "部分倒装：助动词提前" }],
        note: "never 等否定副词放句首时，主句用部分倒装（助动词 + 主语）。" }
    ],
    tips: [
      "强调句型：It is/was + 被强调部分 + that/who + 其余部分。",
      "never / seldom / hardly / not only 等放句首时，主句要部分倒装。",
      "only + 状语（时间、地点、方式）放句首时，主句倒装；only + 主语不倒装。"
    ],
    quiz: [
      { q: "It was in 2008 ___ the Olympic Games were held in Beijing.", options: ["when", "that", "where", "which"], answer: "that",
        explain: "强调句中被强调的是时间状语 in 2008，连接词固定用 that。" },
      { q: "Never ___ such a beautiful place before.", options: ["I have seen", "have I seen", "I saw", "did I saw"], answer: "have I seen",
        explain: "never 放句首，主句部分倒装：have + 主语 I + seen。" },
      { q: "Only by working hard ___ succeed.", options: ["you can", "can you", "you will", "you do"], answer: "can you",
        explain: "only + 状语（by working hard）放句首，主句部分倒装：can you succeed。" },
      { q: "I like coffee very much. — So ___ I.", options: ["am", "do", "did", "have"], answer: "do",
        explain: "表示“我也一样”用 So + 助动词 + 主语，与上文一致用 do。" }
    ]
  }
];
