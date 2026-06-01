const timeStages = [
  { trueTime: "7:30", publicTime: "7:30", label: "自由調查", note: "調查開始。車站仍維持日常秩序。" },
  { trueTime: "7:34", publicTime: "7:34", label: "採訪開始", note: "記者在大廳採訪旅客。" },
  { trueTime: "7:38", publicTime: "7:38", label: "工具箱入庫", note: "舊工具箱被送入寄存室 B-17。" },
  { trueTime: "7:42", publicTime: "7:41", label: "後場動線", note: "克羅短暫接近月台與維修通道；紀念鐘開始落後。" },
  { trueTime: "7:47", publicTime: "7:46", label: "巡邏記錄", note: "警員按大廳鐘記錄巡邏。" },
  { trueTime: "7:52", publicTime: "7:50", label: "煤氣味", note: "茶室有人抱怨煤氣味，紀念鐘落後變得更明顯。" },
  { trueTime: "7:58", publicTime: "7:55", label: "信號記錄", note: "信號箱記錄列車實際時間。" },
  { trueTime: "8:03", publicTime: "8:00", label: "自由走訪", note: "玩家仍有時間穿插詢問克羅或其他非主線人物。" },
  { trueTime: "8:05", publicTime: "8:02", label: "上級指令", note: "站長收到公司第二封指令。" },
  { trueTime: "8:09", publicTime: "8:05", label: "支線餘裕", note: "大廳仍未進入封鎖節奏，可補問支線證詞。" },
  { trueTime: "8:12", publicTime: "8:08", label: "滴答聲", note: "搬運工聽見 B-17 附近的細微聲響。" },
  { trueTime: "8:16", publicTime: "8:11", label: "人流增加", note: "旅客變多，但主角仍可完成關鍵追問。" },
  { trueTime: "8:18", publicTime: "8:13", label: "鐘匠休息", note: "鐘匠坐在大廳長椅旁休息。" },
  { trueTime: "8:24", publicTime: "8:18", label: "舊事故採訪", note: "記者追問十年前事故。" },
  { trueTime: "8:30", publicTime: "8:24", label: "收束提示", note: "大廳人流增加，儀式接近開始。" },
  { trueTime: "8:37", publicTime: "8:31", label: "最終窗口", note: "最後十分鐘開始；紀念鐘仍在繼續落後。" },
  { trueTime: "8:39", publicTime: "8:33", label: "信息鏈可串聯", note: "時間差、寄存室、舊事故線可以開始閉合。" },
  { trueTime: "8:42", publicTime: "8:35", label: "可進入寄存室", note: "有足夠認知時可以進入寄存室。" },
  { trueTime: "8:45", publicTime: "8:38", label: "最後進入點", note: "若未進入炸點交互，寄存室會被封鎖，最後操作窗口關閉。" },
  { trueTime: "8:46", publicTime: "8:39", label: "拆除判定", note: "已進入炸點者必須完成拆除。" },
  { trueTime: "8:47", publicTime: "8:40", label: "結果節點", note: "未拆除則爆炸。" },
];

const knowledgeCatalog = [
  ["K1", "儀式流程", "知道紀念儀式時間表與官方流程。"],
  ["K2", "公共鐘異常", "懷疑大廳紀念鐘與實際鐵路時間不同。"],
  ["K3", "末段七分鐘差值", "確認紀念鐘不是突然慢 7 分鐘，而是會在爆炸時正好慢 7 分鐘。"],
  ["K4", "口供校正", "能把依賴大廳鐘的證詞改回鐵路時間線。"],
  ["K5", "寄存室異常", "知道寄存室 B-17 與舊工具箱不正常。"],
  ["K6", "炸彈存在", "知道事件不是瓦斯事故，而是鐘錶機械炸彈。"],
  ["K7", "炸彈位置", "知道炸彈在 B-17 架位的舊工具箱內。"],
  ["K8", "進入權限", "能合法或半合法進入寄存室。"],
  ["K9", "拆除方法", "知道如何處理鐘錶延時裝置。"],
  ["K10", "舊事故真相", "知道十年前事故與公司掩蓋有關。"],
  ["K11", "克羅動機", "能把克羅、舊事故、工具箱偽名串起來。"],
  ["K12", "公司關聯猜想", "懷疑十年前事故可能與鐵路公司有關，但尚無硬證據。"],
  ["K13", "真實時間確認", "在確認炸彈存在後，從仍可交互的記者或信號員處確認當前鐵路時間。"],
];

const clueCatalog = {
  T1: ["紀念儀式流程表", "流程表提供比較口供時間的基準。"],
  T2: ["記者筆記中的採訪時間", "她主要看大廳鐘，時間可能被公共鐘影響。"],
  T3: ["警員巡邏時間", "巡邏記錄依賴大廳鐘，需要校正。"],
  T4: ["信號箱時鐘記錄", "列車調度時間正常。"],
  T5: ["電報校時記錄", "格林尼治校時正常，可排除校時源故障。"],
  T6: ["紀念鐘逐步走慢", "公共鐘不是突然慢 7 分鐘，而是被調成一路失準。"],
  T7: ["當前鐵路時間", "炸彈確認後，仍可交互的記者或信號員能提供真實時間。"],
  L1: ["B-17 架位原本應為空", "寄存室內有異常物件。"],
  L2: ["舊工具箱很沉", "普通工具箱不該有這樣的重量。"],
  L3: ["登記簿補寫痕跡", "有人事後補造寄存記錄。"],
  L4: ["登記姓名屬於十年前死者", "工具箱偽名與舊事故有關。"],
  L5: ["搬運工聽見滴答聲", "B-17 工具箱內有機械聲。"],
  L6: ["克羅靠近維修通道", "他有接近後場動線的機會。"],
  B1: ["茶室煤氣味", "真實存在的紅鯡魚。"],
  B2: ["鐘匠辨認滴答聲", "滴答聲像小型延時裝置。"],
  B3: ["調速痕跡不像鐘匠工具", "動手者可能使用鐵路維修鑰匙。"],
  B4: ["不能直接拉開主彈簧", "拆除時要先卡住擒縱機構，再解除觸發針。"],
  B5: ["舊工具箱夾層", "夾層藏有舊事故證據。"],
  O1: ["公司要求壓下舊事故爭議", "公司不希望舊事故被重新提起。"],
  O2: ["記者採訪舊事故家屬", "克羅與舊事故受害者有關。"],
  O3: ["克羅知道死者姓名", "他不是普通旁觀者。"],
  O4: ["電報房舊檔殘頁", "公司曾壓下信號故障報告。"],
  O5: ["工具箱夾層控訴信", "完整串聯克羅、本案與十年前事故。"],
  A1: ["站長掌握寄存室許可", "合法進入寄存室的主路。"],
  A2: ["警員有臨時鑰匙記錄", "進入寄存室的備援路。"],
  A3: ["搬運工熟悉服務門", "半合法進入寄存室的備援路。"],
  A4: ["8:45 封鎖通道", "未進入炸點交互則失去隱藏結局機會。"],
};

const knowledgeImplications = {
  K7: ["K6"],
  K9: ["K6"],
};

const areaCatalog = {
  hall: {
    name: "中央候車大廳",
    short: "大廳",
    x: 44,
    y: 46,
    description: "花圈、候車椅和人群都集中在這裡。大廳紀念鐘掛在最顯眼的位置。",
  },
  office: {
    name: "站長室",
    short: "站長室",
    x: 22,
    y: 22,
    description: "門內傳出紙張翻動聲，上級電文和儀式流程都在這裡被處理。",
  },
  telegraph: {
    name: "電報房",
    short: "電報房",
    x: 8,
    y: 22,
    description: "細密的電鍵聲從房內傳出，牆上的標準時鐘比大廳安靜得多。",
  },
  guard: {
    name: "警衛室",
    short: "警衛室",
    x: 24,
    y: 68,
    description: "巡邏簿和鑰匙板掛在牆邊，通往月台的視線很好。",
  },
  tea: {
    name: "茶室",
    short: "茶室",
    x: 66,
    y: 24,
    description: "茶水、煤氣味和旅客閒談混在一起，真假線索都可能藏在噪音裡。",
  },
  platform: {
    name: "月台",
    short: "月台",
    x: 72,
    y: 58,
    description: "列車時刻在這裡比大廳鐘更有分量，信號箱也能看見月台動靜。",
  },
  signal: {
    name: "信號箱",
    short: "信號箱",
    x: 90,
    y: 50,
    description: "信號員盯著線路和調度鐘，這裡的時間不為儀式服務。",
  },
  parcel: {
    name: "包裹房 / 裝卸區",
    short: "包裹房",
    x: 66,
    y: 78,
    description: "木箱、推車和登記簿都在這裡進出，通向寄存室的門也在附近。",
  },
  luggage: {
    name: "行李寄存室",
    short: "寄存室",
    x: 86,
    y: 80,
    description: "B-17 架位在最裡側。沒有理由或許可，靠近這裡只會被攔下。",
  },
  maintenance: {
    name: "維修通道",
    short: "維修道",
    x: 48,
    y: 86,
    description: "狹窄的後場通道連著包裹房、站長室和信號箱，平時不讓旅客走。",
  },
};

const areaRoutes = {
  hall: ["office", "guard", "tea", "platform"],
  office: ["hall", "telegraph", "maintenance"],
  telegraph: ["office"],
  guard: ["hall"],
  tea: ["hall"],
  platform: ["hall", "signal", "parcel"],
  signal: ["platform", "maintenance"],
  parcel: ["platform", "luggage", "maintenance"],
  luggage: ["parcel"],
  maintenance: ["parcel", "office", "signal"],
};

const areaObservations = {
  hall: {
    label: "觀察大廳紀念鐘",
    detail: "留意指針、報時與站務人員的反應。觀察會推進時間。",
    lines: [
      ["環境", "紀念鐘掛在花圈上方。分針還在走，秒針卻偶爾像被什麼拖住。"],
      ["主角", "它沒有停，但也未必一直準。"],
    ],
    effect: () => addKnowledge("K2"),
  },
  office: {
    label: "查看桌上的儀式流程",
    detail: "流程表能提供比較口供時間的基準。觀察會推進時間。",
    lines: [
      ["環境", "桌上壓著一張儀式流程。八點四十五後場清空，八點四十七前所有人回到大廳。"],
      ["主角", "兩分鐘的空檔，被特意寫得很清楚。"],
    ],
    effect: () => {
      addClue("T1");
      addKnowledge("K1");
    },
  },
  telegraph: {
    label: "查看校時記錄",
    detail: "牆上的標準時鐘與校時簿都沒有中斷痕跡。觀察會推進時間。",
    lines: [
      ["環境", "校時簿上七點一欄完整無缺，牆上的標準時鐘平穩地走著。"],
      ["主角", "若時間真的出了問題，問題不在電報房。"],
    ],
    effect: () => addClue("T5"),
  },
  guard: {
    label: "查看巡邏簿與鑰匙板",
    detail: "記錄依賴大廳鐘，鑰匙板則少了一段說明。觀察會推進時間。",
    lines: [
      ["環境", "巡邏簿上的時刻都寫得很整齊。旁邊的鑰匙板留著一個臨時借用欄。"],
      ["主角", "記錄很完整，但完整不等於準確。"],
    ],
    effect: () => {
      addClue("T3");
      addClue("A2");
    },
  },
  tea: {
    label: "檢查茶室的煤氣味",
    detail: "這裡確實有異味，但未必是爆炸來源。觀察會推進時間。",
    lines: [
      ["環境", "煤氣味從茶爐附近散出來。侍者擰緊旋鈕，味道仍沒有立刻消失。"],
      ["主角", "它是真的，但可能只是最容易被看見的答案。"],
    ],
    effect: () => addClue("B1"),
  },
  platform: {
    label: "查看月台列車牌",
    detail: "列車時刻與大廳紀念鐘並不完全一致。觀察會推進時間。",
    lines: [
      ["環境", "月台列車牌上的到站記錄由信號箱傳來。站務人員照它調度，沒有人等大廳鐘發令。"],
      ["主角", "鐵路有自己的時間。"],
    ],
    effect: () => {
      addClue("T4");
      addKnowledge("K2");
    },
  },
  signal: {
    label: "查看信號箱時鐘",
    detail: "調度時鐘為列車運行服務，不為儀式服務。觀察會推進時間。",
    lines: [
      ["環境", "信號箱時鐘旁壓著進站記錄。每一次扳桿動作都有對應時刻。"],
      ["主角", "這裡的時間不能跟著大廳鐘一起含糊。"],
    ],
    effect: () => {
      addClue("T4");
      addKnowledge("K2");
    },
  },
  parcel: {
    label: "查看包裹簿與 B-17 架位",
    detail: "空架位和補寫痕跡都值得記下。觀察會推進時間。",
    lines: [
      ["環境", "包裹簿上 B-17 的字跡比前後幾行新。角落還留著原先空置時的記號。"],
      ["主角", "有人想讓這件東西看起來一直都在。"],
    ],
    effect: () => {
      addClue("L1");
      addClue("L3");
    },
  },
  luggage: {
    label: "查看寄存架位",
    detail: "B-17 在最裡側，門外只能看到架位輪廓。觀察會推進時間。",
    lines: [
      ["環境", "最裡側架位被陰影遮住。B-17 的木牌有被重新掛過的痕跡。"],
      ["主角", "要知道裡面是什麼，還得真正打開它。"],
    ],
    effect: () => addClue("L1"),
  },
  maintenance: {
    label: "查看維修通道",
    detail: "後場小路能繞過正門，也留下了不該出現的足跡。觀察會推進時間。",
    lines: [
      ["環境", "通道狹窄，門鉸鏈卻磨得很亮。有人最近從這裡反覆進出。"],
      ["主角", "不走正門，也能靠近寄存室。"],
    ],
    effect: () => {
      addClue("A3");
      addClue("L6");
    },
  },
};

const locations = Object.entries(areaCatalog).map(([id, area]) => [id, area.name]);

const npcTemplates = {
  stationMaster: {
    name: "站長 亞瑟",
    role: "站長室",
    location: "office",
    fate: 3,
    description: "站長承受公司壓力，正在讀上級傳來的電報與儀式流程。",
  },
  telegraph: {
    name: "電報員 克拉拉",
    role: "電報房",
    location: "telegraph",
    fate: 2,
    description: "她保管校時記錄與公司電文，對舊檔案很謹慎。",
  },
  clockmaker: {
    name: "鐘匠 哈克",
    role: "大廳長椅",
    location: "hall",
    fate: 1,
    description: "老人鐘匠坐在候車椅旁休息。他只願意認真回答一次。",
  },
  porter: {
    name: "搬運工 里德",
    role: "裝卸區",
    location: "parcel",
    fate: 3,
    description: "他在包裹房與寄存室之間奔走，對 B-17 架位印象很深。",
  },
  reporter: {
    name: "記者 埃莉諾",
    role: "大廳採訪",
    location: "hall",
    fate: 2,
    description: "她在大廳採訪旅客，筆記很多，但時間來源不一定可靠。",
  },
  constable: {
    name: "警員 格里格斯",
    role: "巡邏",
    location: "guard",
    fate: 2,
    description: "他負責大廳和月台閘口安保，手上有巡邏與鑰匙記錄。",
  },
  signalman: {
    name: "信號員 艾弗里",
    role: "信號箱",
    location: "signal",
    fate: 2,
    description: "他在信號箱值班，能看見月台與進站方向。",
  },
  crowe: {
    name: "克羅",
    role: "哀悼者",
    location: "hall",
    fate: 2,
    description: "前信號員，表面上是來參加紀念儀式的老人。",
  },
};

const npcDialogues = {
  stationMaster: [
    [
      ["亞瑟", "請別堵在門口。今晚這裡不缺人，只缺安靜。"],
      ["主角", "誰排的？"],
      ["亞瑟", "每一分鐘都寫在這張紙上。上午送來，下午又補了一封。"],
      ["主角", "補了什麼？"],
      ["亞瑟", "花圈要準時，發言要簡短，舊事不要被人提起。"],
      ["亞瑟", "八點四十五後後場清空，八點四十七前所有人回大廳。紙上寫得很乾淨。"],
    ],
    [
      ["主角", "大廳鐘一路落後，和鐵路時間對不上。"],
      ["亞瑟", "我就知道那座鐘遲早會惹麻煩。有人動過調速，卻沒在簿子上留名。"],
      ["主角", "寄存室的登記也對不上。"],
      ["亞瑟", "寄存格不是誰都能塞東西的地方。空格、時刻、簽名，缺一個我都要寫報告。"],
    ],
    [
      ["主角", "改用鐵路時間重排，B-17 的入庫時間就不成立。"],
      ["亞瑟", "你要我開後面的門？"],
      ["主角", "我要你現在開門。再晚一分鐘，就不是報告能壓住的事了。"],
      ["亞瑟", "拿去。這張條子只能讓你進去一次。"],
    ],
  ],
  telegraph: [
    [
      ["克拉拉", "若是寄信，窗口在那邊。"],
      ["主角", "我想看今晚的校時。"],
      ["克拉拉", "查校時的人通常不會用「想」這個字。"],
      ["主角", "那就當我問一句：七點的信號準嗎？"],
      ["克拉拉", "準。格林尼治來的脈衝沒有斷，這裡的表也跟上了。"],
    ],
    [
      ["主角", "大廳鐘不是停，也不是被一次撥慢。"],
      ["克拉拉", "校時信號沒錯。錯的是那座紀念鐘自己的走法。"],
      ["主角", "它在一路丟時間？"],
      ["克拉拉", "對。照這個速度，到八點四十七會剛好差七分鐘。太乾淨了，不像故障。"],
    ],
    [
      ["主角", "這張舊電文少了一角。"],
      ["克拉拉", "不是我撕的。來的時候就被裁過。"],
      ["主角", "剩下這幾個詞：信號故障。"],
      ["克拉拉", "還有「不得外傳」。我沒抄進總簿。"],
    ],
  ],
  clockmaker: {
    early: [
      ["哈克", "慢了就找修鐘的，停了也找修鐘的。你們倒省事。"],
      ["主角", "大廳那座你碰過？"],
      ["哈克", "碰過。也修過。可現在那個走法，不是我的手調出來的。"],
      ["主角", "你能看出來？"],
      ["哈克", "聽得出來。好鐘不會自己一點一點丟分，還丟得這麼有數。"],
    ],
    prepared: [
      ["主角", "B-17 附近有人聽見滴答聲。"],
      ["哈克", "隔著木頭？還是敞著響？"],
      ["主角", "隔著木頭，悶的。"],
      ["哈克", "那不是懷錶。小簧片、慢擒縱，拖時間用的。"],
      ["主角", "怎麼停？"],
      ["哈克", "先壓住擒縱，再碰觸發針。別拉主彈簧，手快會害死人。"],
      ["哈克", "若它從八點三十七開始走，八點四十七前你只剩一次穩手的機會。"],
    ],
  },
  porter: [
    [
      ["里德", "我每天搬幾十件東西，不問主人，只看哪格還空著。"],
      ["主角", "B-17？"],
      ["里德", "早上還空。後來塞進一隻舊箱，角裂了，沉得不像衣箱。"],
      ["主角", "誰送來的？"],
      ["里德", "簽名我沒看清，只記得那箱子不像裝衣服。"],
    ],
    [
      ["主角", "你放進去時是幾點？"],
      ["里德", "鐘響後不久。可你們說鐘不準，我也不敢作準。"],
      ["主角", "還有別的異樣？"],
      ["里德", "有。貼近木板時能聽見一下一下的響。我當是誰把表塞進去了。"],
      ["里德", "四十五後那邊要清場，我可不會再往裡鑽。"],
    ],
    [
      ["主角", "前門進不去，還有別的路嗎？"],
      ["里德", "有，不過讓人知道了，我也得收拾鋪蓋。"],
      ["主角", "現在講該不該已經晚了。"],
      ["里德", "包裹房後門的鉸鏈壞了三個月。這話別說是我講的。"],
    ],
  ],
  reporter: [
    [
      ["埃莉諾", "我還在趕稿，問題請短一點。"],
      ["主角", "你給每句話都記了時候？"],
      ["埃莉諾", "鐘響、亞瑟露面、第一位家屬低頭，我都記了。"],
      ["主角", "用自己的表？"],
      ["埃莉諾", "起初是。後來人擠過來，我只能抬頭看大廳鐘。"],
    ],
    [
      ["主角", "你剛才問的是十年前那場事故？"],
      ["埃莉諾", "我本來被請來寫花圈、掌聲和幾句漂亮話。"],
      ["主角", "但你問了別的。"],
      ["埃莉諾", "因為有人特意叫我不要問。還有那位老人，他糾正死者名字時，比任何人都快。"],
    ],
    [
      ["埃莉諾", "等等。我的懷錶和大廳鐘差得越來越多。"],
      ["主角", "你為什麼沒劃掉？"],
      ["埃莉諾", "我不急著劃掉怪數字。採訪時，怪數字常常比漂亮話靠得住。"],
    ],
  ],
  constable: [
    [
      ["格里格斯", "你問話像報館的人，偏偏眼神不像。"],
      ["主角", "我只想知道誰能靠近後面。"],
      ["格里格斯", "靠近的人多。能碰鑰匙的人少。"],
      ["主角", "你記了時間？"],
      ["格里格斯", "每次過大廳都看鐘。規矩是這麼寫的。"],
    ],
    [
      ["主角", "巡邏簿按大廳鐘寫，改回鐵路時間後，你的空檔正好落在維修通道那段。"],
      ["格里格斯", "那時閘口有人叫我。"],
      ["主角", "有人趁你離開時進了後場。"],
      ["格里格斯", "我看見過那老人。他不是亂走，他知道哪條路沒人看。"],
    ],
    [
      ["主角", "我要進寄存室。"],
      ["格里格斯", "沒有命令，我不能開。"],
      ["主角", "B-17，七分鐘，還有一隻會響的箱子。"],
      ["格里格斯", "……你最好知道自己在說什麼。"],
      ["格里格斯", "八點四十五後那道門歸我管。到時候誰也別想再進去。"],
    ],
  ],
  signalman: [
    [
      ["艾弗里", "若是問車，今晚沒有誤點。"],
      ["主角", "我問的是鐘。"],
      ["艾弗里", "這裡每座鐘都有用處。有些安撫人，有些保命。"],
      ["主角", "大廳那座呢？"],
      ["艾弗里", "安撫人的。"],
    ],
    [
      ["主角", "大廳鐘不是準點鐘，它在一路丟時間。"],
      ["艾弗里", "那就對上了。"],
      ["主角", "什麼對上了？"],
      ["艾弗里", "我看見那位老人站在月台邊時，大廳那邊還沒報時。按鐵路時間算，他早到了，早得不該。"],
      ["主角", "他在看什麼？"],
      ["艾弗里", "信號箱。還有維修通道。不是花圈。"],
    ],
  ],
  crowe: [
    [
      ["克羅", "名字刻得很整齊。活著的人總喜歡把死者排整齊。"],
      ["主角", "你認識碑上的人？"],
      ["克羅", "有些名字不必認識。你聽過家屬哭一次，就記住了。"],
      ["主角", "你當時在場？"],
      ["克羅", "很多人都在場。後來他們學會了沉默。"],
    ],
    [
      ["主角", "死者的名字、信號故障、被壓下的電報。你全都知道。"],
      ["克羅", "知道又如何？知道不能讓人活過來。"],
      ["主角", "所以你選今晚？"],
      ["克羅", "今晚不是選出來的。是他們替我排好的。花圈、演說、掌聲。"],
      ["主角", "你想讓他們聽見什麼？"],
      ["克羅", "七分鐘。十年前，也差不多只差那麼一點。"],
    ],
  ],
};

const deductionDialogues = {
  "提交推理：紀念鐘被調慢": [
    ["主角", "把採訪筆記、校時信號和信號箱記錄疊在一起看。"],
    ["主角", "錯的不是人，是大廳那座紀念鐘。它不是突然慢了，而是被調成一路丟時間。"],
  ],
  "提交推理：B-17 舊工具箱異常": [
    ["主角", "空著的架位、過重的箱子、校正後的入庫時間，三件事終於扣上了。"],
    ["主角", "B-17 不是收錯行李。有人就是要它待在那裡。"],
  ],
  "判定：這不是瓦斯事故，而是炸彈": [
    ["主角", "滴答聲、哈克的判斷、8:37 的報時，全都指向同一隻舊工具箱。"],
    ["主角", "這不是瓦斯事故。危險被人鎖在 B-17 裡。"],
    ["主角", "若八點四十七是終點，八點四十五就是最後能進門的時間。還得先問到真實時間。"],
  ],
  "檢查寄存室 B-17": [
    ["主角", "舊工具箱被打開。木板內側有新刮痕，金屬機構嵌在暗格裡。"],
    ["主角", "夾層裡壓著一封沒有寄出的信。"],
  ],
  "拆除炸彈": [
    ["主角", "主彈簧不能碰。"],
    ["主角", "擒縱被壓住，觸發針停在最後一格前。"],
  ],
  "標記嫌疑：哈克": [["主角", "修過鐘不等於製造炸彈。這個判斷可能太早了。"]],
  "標記嫌疑：里德": [["主角", "搬過箱子不等於知道箱子裡有什麼。這個判斷可能太早了。"]],
  "標記嫌疑：克羅": [["主角", "克羅、舊事故、工具箱上的假名，終於能接在一起。"]],
  "命運牽連：讓記者離開大廳": [["主角", "她離開大廳去追那位公司先生，避開了爆炸中心。"]],
  "停下來觀察片刻": [["主角", "你暫時沒有追問任何人，只看著車站裡的人群和指針繼續移動。"]],
};

const initialDialogue = [
  ["環境", "7:30。阿爾德威克轉運站的紀念儀式還沒有開始。"],
  ["環境", "大廳裡已經擺上花圈，旅客在長椅間低聲交談，工作人員各自守在自己的位置。"],
  ["環境", "公告牌上寫著：後場八點四十五清場，八點四十七前所有人回到大廳。"],
  ["提示", "NPC 頭上的命運數字表示剩餘有效交互機會。這是給玩家看的 UI 信息，不屬於角色認知。"],
  ["提示", "數字歸零後，該 NPC 會從主角可交互範圍中消失。今天晚上，不能把每個問題都問完。"],
];

const npcStageSchedule = {
  "7:30": {
    stationMaster: { location: "office", status: "在桌邊讀上級電文" },
    telegraph: { location: "telegraph", status: "守著校時記錄" },
    clockmaker: { location: "hall", status: "坐在長椅旁聽鐘聲" },
    porter: { location: "parcel", status: "整理包裹和推車" },
    reporter: { location: "hall", status: "在大廳尋找採訪對象" },
    constable: { location: "hall", status: "沿候車椅巡邏" },
    signalman: { location: "signal", status: "值守信號箱" },
    crowe: { location: "hall", status: "站在紀念碑附近" },
  },
  "7:34": {
    reporter: { location: "hall", status: "攔住旅客做簡短採訪" },
    constable: { location: "hall", status: "按大廳鐘記下巡邏時間" },
  },
  "7:38": {
    porter: { location: "luggage", status: "把舊工具箱送進 B-17" },
  },
  "7:42": {
    porter: { location: "parcel", status: "從寄存室折回包裹房" },
    constable: { location: "platform", status: "走向月台閘口" },
    crowe: { location: "platform", status: "離開大廳，往月台邊走" },
  },
  "7:47": {
    constable: { location: "guard", status: "從月台折回警衛室" },
    crowe: { location: "maintenance", status: "在維修通道口附近停留" },
  },
  "7:52": {
    porter: { location: "parcel", status: "在寄存室外側核對架位" },
    reporter: { location: "tea", status: "在茶室邊追問煤氣味" },
    crowe: { location: "hall", status: "回到大廳邊緣" },
  },
  "7:58": {
    reporter: { location: "hall", status: "回到大廳翻看筆記" },
    constable: { location: "hall", status: "重新沿大廳巡邏" },
  },
  "8:05": {
    stationMaster: { location: "office", status: "收到第二封上級電文" },
    constable: { location: "guard", status: "回警衛室核對鑰匙板" },
  },
  "8:12": {
    porter: { location: "parcel", status: "在寄存室外聽見細微滴答聲" },
    constable: { location: "hall", status: "被旅客叫回大廳" },
  },
  "8:18": {
    stationMaster: { location: "hall", status: "到大廳邊確認儀式安排" },
    porter: { location: "parcel", status: "回到包裹房，避開詢問" },
    constable: { location: "platform", status: "巡到月台閘口" },
  },
  "8:24": {
    clockmaker: { location: "tea", status: "坐到茶室邊避開人群" },
    reporter: { location: "hall", status: "追著公司代表問舊事故" },
    constable: { location: "hall", status: "回大廳維持秩序" },
    crowe: { location: "hall", status: "停在紀念碑另一側" },
  },
  "8:30": {
    stationMaster: { location: "hall", status: "準備紀念儀式開場" },
    clockmaker: { location: "hall", status: "回到長椅旁，盯著紀念鐘" },
    reporter: { location: "hall", status: "站在人群外圈記筆記" },
    constable: { location: "hall", status: "在大廳人群邊巡視" },
    crowe: { location: "hall", status: "退到大廳邊緣" },
  },
  "8:37": {
    stationMaster: { location: "hall", status: "被錯誤報時打斷" },
    constable: { location: "hall", status: "開始收攏人群" },
    crowe: { location: "platform", status: "往月台邊退去" },
  },
  "8:45": {
    stationMaster: { location: "hall", status: "指揮站務人員封控" },
    constable: { location: "luggage", status: "封鎖寄存室入口" },
    reporter: { location: "hall", status: "被人群擠在大廳外圈" },
    crowe: { location: "maintenance", status: "消失在後場通道附近" },
  },
  "8:47": {
    constable: { location: "hall", status: "爆炸後返回大廳" },
    reporter: { location: "hall", status: "結局演出中" },
    crowe: { location: "maintenance", status: "結局演出中" },
  },
};

const playerMovementDurationMs = 1150;
const npcMovementDurationMs = 4200;
let movementTimers = [];

const initialState = () => ({
  stage: 0,
  selectedNpc: null,
  selectedArea: "hall",
  playerLocation: "hall",
  playerMoving: null,
  npcLocations: Object.fromEntries(Object.keys(npcTemplates).map((id) => [id, scheduledNpcState(id, 0).location])),
  npcMoving: {},
  npcStatuses: Object.fromEntries(Object.keys(npcTemplates).map((id) => [id, scheduledNpcState(id, 0).status])),
  clues: new Set(),
  knowledge: new Set(),
  observations: new Set(),
  interactions: Object.fromEntries(Object.keys(npcTemplates).map((id) => [id, 0])),
  fate: Object.fromEntries(Object.entries(npcTemplates).map(([id, npc]) => [id, npc.fate])),
  gone: new Set(),
  log: ["7:30 你進入阿爾德威克轉運站。所有 NPC 頭上顯示命運數字。"],
  enteredBombSite: false,
  defused: false,
  sealed: false,
  ending: null,
  accused: null,
  savedNpc: null,
  clockChecked: false,
  lastDialogue: initialDialogue.map(([speaker, text]) => ({ speaker, text })),
});

let state = initialState();

const $ = (selector) => document.querySelector(selector);

function scheduledNpcState(npcId, stageIndex = 0) {
  for (let i = stageIndex; i >= 0; i -= 1) {
    const time = timeStages[i]?.trueTime;
    const scheduled = npcStageSchedule[time]?.[npcId];
    if (scheduled) return scheduled;
  }
  return {
    location: npcTemplates[npcId]?.location || "hall",
    status: npcTemplates[npcId]?.description || "暫無狀態",
  };
}

function areaName(areaId) {
  return areaCatalog[areaId]?.name || areaId;
}

function areaShortName(areaId) {
  return areaCatalog[areaId]?.short || areaName(areaId);
}

function npcDisplayName(npcId) {
  const name = npcTemplates[npcId]?.name || npcId;
  return name.split(" ").at(-1) || name;
}

function clearMovementTimers() {
  movementTimers.forEach((timer) => window.clearTimeout(timer));
  movementTimers = [];
}

function queueMovementFinish(callback, delay = npcMovementDurationMs) {
  const timer = window.setTimeout(() => {
    movementTimers = movementTimers.filter((item) => item !== timer);
    callback();
  }, delay);
  movementTimers.push(timer);
}

function isNpcMoving(npcId) {
  return Boolean(state.npcMoving[npcId]);
}

function npcCurrentArea(npcId) {
  return state.npcMoving[npcId]?.from || state.npcLocations[npcId] || scheduledNpcState(npcId, state.stage).location;
}

function npcTargetArea(npcId) {
  return state.npcMoving[npcId]?.to || state.npcLocations[npcId] || scheduledNpcState(npcId, state.stage).location;
}

function isNpcInPlayerArea(npcId) {
  return !state.playerMoving && !isNpcMoving(npcId) && state.npcLocations[npcId] === state.playerLocation;
}

function areaAccessBlocker(areaId) {
  if (!areaCatalog[areaId]) return "這個區域還沒有開放。";
  if (state.ending) return "案件已結束。";
  if (areaId === "luggage") {
    if (state.sealed && !state.enteredBombSite) return "寄存室入口已被封鎖。";
    if (!hasKnowledge("K8")) return "你還沒有能進入寄存室的理由或許可。";
  }
  if (areaId === "maintenance" && !(hasClue("A3") || hasKnowledge("K8") || hasKnowledge("K11"))) {
    return "維修通道屬於後場，你還缺少足夠理由靠近。";
  }
  return "";
}

function findRoute(from, to, respectLocks = false) {
  if (from === to) return [from];
  const queue = [[from]];
  const visited = new Set([from]);
  while (queue.length > 0) {
    const path = queue.shift();
    const current = path.at(-1);
    for (const next of areaRoutes[current] || []) {
      if (visited.has(next)) continue;
      if (respectLocks && next !== to && areaAccessBlocker(next)) continue;
      const nextPath = [...path, next];
      if (next === to) return nextPath;
      visited.add(next);
      queue.push(nextPath);
    }
  }
  return null;
}

function selectArea(areaId) {
  state.selectedArea = areaId;
  state.selectedNpc = null;
}

function movePlayerTo(areaId) {
  if (state.playerMoving || state.ending) return;
  selectArea(areaId);
  if (areaId === state.playerLocation) {
    setDialogue([["環境", areaCatalog[areaId].description]]);
    render();
    return;
  }
  const blocker = areaAccessBlocker(areaId);
  if (blocker) {
    const current = areaShortName(state.playerLocation);
    setDialogue([
      ["環境", `你從${current}走到通往${areaShortName(areaId)}的門口。`],
      ["環境", blocker],
    ]);
    addLog(`嘗試前往${areaName(areaId)}被阻止：${blocker}`);
    render();
    return;
  }
  const path = findRoute(state.playerLocation, areaId, true);
  if (!path) {
    setDialogue([["環境", `從這裡暫時找不到通往${areaName(areaId)}的路。`]]);
    render();
    return;
  }
  state.playerMoving = { from: state.playerLocation, to: areaId, path };
  setDialogue([["環境", `你穿過${path.map(areaShortName).join("、")}，朝${areaShortName(areaId)}走去。`]]);
  addLog(`移動：${areaShortName(state.playerLocation)} → ${areaShortName(areaId)}。`);
  render();
  queueMovementFinish(() => {
    state.playerLocation = areaId;
    state.playerMoving = null;
    addLog(`到達${areaName(areaId)}。`);
    render();
  }, playerMovementDurationMs);
}

function syncNpcSchedule() {
  for (const npcId of Object.keys(npcTemplates)) {
    if (state.gone.has(npcId)) continue;
    const scheduled = scheduledNpcState(npcId, state.stage);
    state.npcStatuses[npcId] = scheduled.status;
    const current = state.npcLocations[npcId];
    if (current && current !== scheduled.location && !state.npcMoving[npcId]) {
      state.npcMoving[npcId] = {
        from: current,
        to: scheduled.location,
        status: scheduled.status,
      };
      addLog(`${npcTemplates[npcId].name} 正在移動：${areaShortName(current)} → ${areaShortName(scheduled.location)}。`);
      queueMovementFinish(() => {
        state.npcLocations[npcId] = scheduled.location;
        delete state.npcMoving[npcId];
        syncNpcSchedule();
        render();
      }, npcMovementDurationMs);
    } else if (!state.npcMoving[npcId]) {
      state.npcLocations[npcId] = scheduled.location;
    }
  }
}

function setDialogue(lines) {
  state.lastDialogue = (lines || []).map(([speaker, text]) => ({ speaker, text }));
}

function dialogueForNpcAction(npcId) {
  const i = state.interactions[npcId];
  if (npcId === "clockmaker" && i === 0) {
    return hasClue("L5") || hasKnowledge("K6") ? npcDialogues.clockmaker.prepared : npcDialogues.clockmaker.early;
  }
  return npcDialogues[npcId]?.[i] || [];
}

function dialogueForDeduction(action) {
  if (deductionDialogues[action.label]) return deductionDialogues[action.label];
  if (action.label.startsWith("標記嫌疑：")) {
    const name = action.label.replace("標記嫌疑：", "");
    return [["主角", `${name}被寫進嫌疑欄，但這還不是結論。先把可能性留下。`]];
  }
  return [];
}

function hasKnowledge(id) {
  return state.knowledge.has(id);
}

function hasClue(id) {
  return state.clues.has(id);
}

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function minutesUntil(targetTime) {
  return Math.max(0, timeToMinutes(targetTime) - timeToMinutes(timeStages[state.stage].trueTime));
}

function currentLogTime() {
  const stage = timeStages[state.stage] || timeStages.at(-1);
  return hasKnowledge("K13") || state.ending ? `鐵路時間 ${stage.trueTime}` : `紀念鐘 ${stage.publicTime}`;
}

function atOrAfter(time) {
  const index = timeStages.findIndex((stage) => stage.trueTime === time);
  return state.stage >= index;
}

function bombSiteBlockers() {
  const blockers = [];
  if (state.enteredBombSite) blockers.push("B-17 已檢查完成");
  if (state.playerMoving) blockers.push("主角正在移動");
  if (state.playerLocation !== "luggage") blockers.push("需要先移動到行李寄存室");
  if (!atOrAfter("8:37")) blockers.push("還未到 8:37 最終窗口");
  if (state.sealed) blockers.push("寄存室已被封鎖");
  if (!hasKnowledge("K7")) blockers.push("缺少 K7 炸彈位置");
  if (!hasKnowledge("K8")) blockers.push("缺少 K8 進入權限");
  return blockers;
}

function addClue(id) {
  if (!state.clues.has(id)) {
    state.clues.add(id);
    const [name] = clueCatalog[id] || [id];
    addLog(`獲得線索：${name}`);
  }
}

function addKnowledge(id) {
  if (!state.knowledge.has(id)) {
    state.knowledge.add(id);
    const row = knowledgeCatalog.find(([key]) => key === id);
    addLog(`解鎖認知：${id} ${row ? row[1] : ""}`);
  }
  const implied = knowledgeImplications[id] || [];
  implied.forEach((nextId) => {
    if (!state.knowledge.has(nextId)) {
      const source = knowledgeCatalog.find(([key]) => key === id);
      const target = knowledgeCatalog.find(([key]) => key === nextId);
      addLog(`認知補足：知道「${source ? source[1] : id}」後，默認成立「${target ? target[1] : nextId}」。`);
      addKnowledge(nextId);
    }
  });
}

function addLog(text) {
  state.log.unshift(`${currentLogTime()} ${text}`);
}

function areaObservationAction(areaId = state.playerLocation) {
  const observation = areaObservations[areaId];
  if (!observation) return null;
  const observed = state.observations.has(areaId);
  return {
    ...observation,
    disabled: observed || Boolean(state.ending) || Boolean(state.playerMoving),
    detail: observed ? "你已經記下這個區域值得注意的細節。" : observation.detail,
  };
}

function doAreaObservation(areaId = state.playerLocation) {
  const action = areaObservationAction(areaId);
  if (!action || action.disabled || areaId !== state.playerLocation) return;
  state.observations.add(areaId);
  setDialogue(action.lines);
  action.effect();
  addLog(`完成區域觀察：${areaName(areaId)}。`);
  advanceTime(`${areaName(areaId)}的觀察結束。`);
  render();
}

function consumeFate(npcId) {
  if (state.gone.has(npcId)) return false;
  const oldValue = state.fate[npcId];
  state.fate[npcId] -= 1;
  state.interactions[npcId] += 1;
  addLog(`${npcTemplates[npcId].name} 的命運數字 ${oldValue} → ${state.fate[npcId]}（-1，正式交互）。`);
  return true;
}

function settleFate(npcId) {
  if (!state.gone.has(npcId) && state.fate[npcId] <= 0) {
    state.gone.add(npcId);
    addLog(`${npcTemplates[npcId].name} 的命運數字歸 0，從主角可交互範圍中消失。`);
  }
}

function adjustFate(npcId, delta, reason) {
  const npc = npcTemplates[npcId];
  if (!npc || state.gone.has(npcId) || delta === 0) return;
  const oldValue = state.fate[npcId];
  const maxValue = npc.fate + 2;
  const nextValue = Math.max(0, Math.min(maxValue, oldValue + delta));
  state.fate[npcId] = nextValue;
  const sign = delta > 0 ? "+" : "";
  addLog(`${npc.name} 的命運數字 ${oldValue} → ${nextValue}（${sign}${delta}，${reason}）。`);
  if (nextValue <= 0) {
    state.gone.add(npcId);
    addLog(`${npc.name} 因命運牽連歸 0，從主角可交互範圍中消失。`);
  }
}

function markReporterSafe(reason) {
  if (state.savedNpc === "記者") return;
  state.savedNpc = "記者";
  if (reason) addLog(reason);
}

function advanceTime(reason) {
  if (state.ending) return;
  if (state.stage < timeStages.length - 1) {
    state.stage += 1;
    const stage = timeStages[state.stage];
    addLog(`時間推進：${stage.note}`);
    syncNpcSchedule();
    if (stage.trueTime === "8:37") {
      addClue("T6");
      addKnowledge("K2");
      setDialogue([
        ["環境", `大廳紀念鐘指向 ${stage.publicTime}，站務人員卻已按後場清場流程催促。`],
        ["環境", "它不像被人一次撥慢，更像一路拖著走。"],
        ["環境", "如果那隻箱子真是延時裝置，你需要找仍能信任時間的人。"],
      ]);
    }
    if (stage.trueTime === "8:45" && !state.enteredBombSite) {
      state.sealed = true;
      addClue("A4");
      addLog("突發事件：紀念儀式開始，寄存室與服務通道被封鎖。");
      setDialogue([
        ["環境", "格里格斯和站務人員穿過大廳，停在通往寄存室的路口。"],
        ["環境", "B-17 還在裡面，但現在已經不是一句請求能打開的門。最後操作窗口已經關上。"],
      ]);
    }
    if (stage.trueTime === "8:47" && !state.defused) {
      resolveEnding();
    }
  }
  if (reason) addLog(reason);
}

function doNpcAction(npcId, action) {
  if (state.ending || state.gone.has(npcId)) return;
  if (!isNpcInPlayerArea(npcId)) {
    const current = isNpcMoving(npcId)
      ? `${areaShortName(state.npcMoving[npcId].from)}前往${areaShortName(state.npcMoving[npcId].to)}的路上`
      : areaName(state.npcLocations[npcId]);
    setDialogue([
      [npcDisplayName(npcId), isNpcMoving(npcId) ? "現在不方便談。" : "等你走近了再說。"],
      ["環境", `${npcTemplates[npcId].name}目前在${current}。`],
    ]);
    render();
    return;
  }
  const dialogue = action.dialogue || dialogueForNpcAction(npcId);
  if (!action.noFateCost) {
    const ok = consumeFate(npcId);
    if (!ok) return;
  }
  setDialogue(dialogue);
  action.effect();
  if (!action.noFateCost) settleFate(npcId);
  if (!action.noTimeAdvance) advanceTime(action.after || `${npcTemplates[npcId].name} 的交互結束。`);
  render();
}

function movingNpcContext(npcId) {
  const time = timeStages[state.stage]?.trueTime;
  const moving = state.npcMoving[npcId];
  const from = moving?.from || state.npcLocations[npcId];
  const to = moving?.to || state.npcLocations[npcId];
  const base = {
    label: "邊走邊問",
    detail: `對方正從${areaShortName(from)}前往${areaShortName(to)}。移動中仍可交互，但問題必須更短。`,
    dialogue: [
      [npcDisplayName(npcId), "邊走邊說。"],
      ["主角", "只問一句。"],
    ],
    effect: () => {
      addLog(`${npcTemplates[npcId].name}在移動中被你短暫攔住。`);
    },
    after: "路上交互結束，車站時間繼續向前。",
  };

  const timeQuestion = trueTimeQuestionAction(npcId);
  if (timeQuestion) {
    return {
      ...base,
      ...timeQuestion,
      label: "邊走邊問真實時間",
      detail: `${npcTemplates[npcId].name}正從${areaShortName(from)}前往${areaShortName(to)}。這次只核對時間，不消耗命運。`,
    };
  }

  if (npcId === "porter" && (time === "7:38" || time === "7:42" || time === "8:12")) {
    return {
      ...base,
      label: time === "7:38" ? "邊走邊問：舊工具箱" : "邊走邊問：B-17 聲音",
      dialogue: hasKnowledge("K4")
        ? [
            ["里德", "別擋路，這箱子沉得很。"],
            ["主角", "你按哪個時間記的？"],
            ["里德", "大廳鐘響後不久。若那鐘慢了，我這記錄也得跟著往前推。"],
          ]
        : [
            ["里德", "讓一讓，這箱子不是擺給人看的。"],
            ["主角", "B-17？"],
            ["里德", "對。早上還空著，現在倒塞進一隻舊傢伙。"],
          ],
      effect: () => {
        addClue("L1");
        addClue("L2");
        addKnowledge("K5");
        if (hasKnowledge("K4") || time === "8:12") {
          addClue("L5");
          addKnowledge("K7");
        }
      },
    };
  }

  if (npcId === "crowe" && (time === "7:42" || time === "7:47" || time === "8:37")) {
    return {
      ...base,
      label: hasKnowledge("K10") || hasKnowledge("K12") ? "邊走邊問：十年前" : "邊走邊問：他為何離開大廳",
      dialogue: hasKnowledge("K10") || hasKnowledge("K12")
        ? [
            ["克羅", "你把舊紙片翻出來了？那就別只看字。"],
            ["主角", "還要看什麼？"],
            ["克羅", "看誰有權讓那張紙消失十年。"],
          ]
        : [
            ["克羅", "花圈看久了，人會忘記鐵軌在哪。"],
            ["主角", "你去月台做什麼？"],
            ["克羅", "找一個還知道準點是什麼意思的地方。"],
          ],
      effect: () => {
        addClue("L6");
        if (hasKnowledge("K10") || hasKnowledge("K12")) {
          addClue("O3");
          addKnowledge("K11");
        }
      },
    };
  }

  if (npcId === "constable" && (time === "7:42" || time === "7:47" || time === "8:45")) {
    return {
      ...base,
      label: time === "8:45" ? "封鎖途中攔住警員" : "巡邏途中核對時間",
      dialogue: hasKnowledge("K4")
        ? [
            ["格里格斯", "我沒工夫陪你猜。"],
            ["主角", "不是猜。你的巡邏簿按大廳鐘記，改回鐵路時間後，那段空檔提前了。"],
            ["格里格斯", "……那段時間後場確實沒人在門口。"],
          ]
        : [
            ["格里格斯", "要問就跟上。"],
            ["主角", "你每次巡邏都看大廳鐘？"],
            ["格里格斯", "規矩如此。鐘在那裡，就是給人看的。"],
          ],
      effect: () => {
        addClue("T3");
        addClue("A2");
        if (hasKnowledge("K4")) {
          addClue("L6");
          addKnowledge("K8");
        }
      },
    };
  }

  if (npcId === "reporter" && (time === "7:52" || time === "8:24" || time === "8:37")) {
    return {
      ...base,
      label: hasKnowledge("K6") ? "邊走邊提醒記者離開大廳" : "邊走邊看她的筆記",
      dialogue: hasKnowledge("K6")
        ? [
            ["埃莉諾", "你看起來不像要給我漂亮引語。"],
            ["主角", "離大廳遠一點。現在。"],
            ["埃莉諾", "那我去追那位公司先生。若你錯了，我會回來罵你。"],
          ]
        : [
            ["埃莉諾", "我邊走邊記，漏字別怪我。"],
            ["主角", "你看哪個時間？"],
            ["埃莉諾", "人擠過來後，只能抬頭看大廳鐘。"],
          ],
      effect: () => {
        addClue("T2");
        addKnowledge("K2");
        if (hasKnowledge("K6")) {
          markReporterSafe("你在移動中提醒記者離開大廳，她轉而追向公司代表。");
          adjustFate("reporter", +1, "你讓她避開爆炸中心，保留了後續報導機會");
        }
      },
    };
  }

  if (npcId === "stationMaster" && (time === "8:18" || time === "8:37" || time === "8:45")) {
    return {
      ...base,
      label: hasKnowledge("K5") || hasKnowledge("K6") ? "邊走邊索取通行理由" : "邊走邊問儀式流程",
      dialogue: hasKnowledge("K5") || hasKnowledge("K6")
        ? [
            ["亞瑟", "我現在要去大廳。"],
            ["主角", "B-17 出了問題。你要的是秩序，我要的是那扇門。"],
            ["亞瑟", "你只有一次機會。別讓我後悔。"],
          ]
        : [
            ["亞瑟", "流程在桌上，別讓它亂。"],
            ["主角", "公司第二封電文說了什麼？"],
            ["亞瑟", "說舊事不要被人提起。這句話本身就夠麻煩。"],
          ],
      effect: () => {
        addClue("T1");
        addClue("O1");
        addKnowledge("K1");
        addKnowledge("K12");
        if (hasKnowledge("K5") || hasKnowledge("K6")) {
          addKnowledge("K8");
        }
      },
    };
  }

  return base;
}

function doMovingNpcAction(npcId) {
  if (state.ending || state.gone.has(npcId) || !isNpcMoving(npcId)) return;
  const action = movingNpcContext(npcId);
  if (!action.noFateCost) {
    const ok = consumeFate(npcId);
    if (!ok) return;
  }
  setDialogue(action.dialogue);
  action.effect();
  if (!action.noFateCost) settleFate(npcId);
  if (!action.noTimeAdvance) advanceTime(action.after);
  render();
}

function interactedNpcIds() {
  return Object.keys(npcTemplates).filter((npcId) => state.interactions[npcId] > 0);
}

function interactedNpcCount() {
  return interactedNpcIds().length;
}

function canOpenAccusationList() {
  return interactedNpcCount() >= 3;
}

function accusationLockedDetail() {
  return `需要先與至少 3 名 NPC 正式交互，目前 ${interactedNpcCount()}/3。`;
}

function interactionButton(label, detail, disabled, onClick) {
  const button = document.createElement("button");
  button.className = "action-button";
  button.type = "button";
  button.disabled = Boolean(disabled);
  button.innerHTML = `${label}${detail ? `<small>${detail}</small>` : ""}`;
  button.addEventListener("click", onClick);
  return button;
}

function trueTimeQuestionAction(npcId) {
  if (!(npcId === "reporter" || npcId === "signalman")) return null;
  if (state.gone.has(npcId)) return null;
  if (!hasKnowledge("K6") || hasKnowledge("K13")) return null;
  const stage = timeStages[state.stage];
  const remaining = minutesUntil("8:47");
  const remainingLine =
    remaining > 0
      ? `如果裝置等到八點四十七，真正剩下的時間只有${remaining}分鐘；八點四十五後，後場門會先關。`
      : "如果裝置等到八點四十七，現在已經太晚。";
  const dialogue =
    npcId === "reporter"
      ? [
          ["主角", "別看大廳鐘。你的懷錶現在幾點？"],
          ["埃莉諾", `鐵路時間是 ${stage.trueTime}。大廳那座鐘還停在 ${stage.publicTime} 附近。`],
          ["埃莉諾", remainingLine],
        ]
      : [
          ["主角", "別看大廳鐘。信號箱現在幾點？"],
          ["艾弗里", `鐵路時間 ${stage.trueTime}。大廳紀念鐘 ${stage.publicTime}。`],
          ["艾弗里", "它不是突然慢七分鐘，是一路丟分；到八點四十七會正好差七分鐘。"],
          ["艾弗里", remainingLine],
        ];
  return {
    label: "詢問真實時間",
    detail: "不消耗命運。只有記者或信號員仍可交互時，才能在確認炸彈後問到。",
    noFateCost: true,
    noTimeAdvance: true,
    dialogue,
    effect: () => {
      addClue("T7");
      addKnowledge("K13");
      addLog(`${npcDisplayName(npcId)}提供了當前鐵路時間。`);
    },
  };
}

function npcActions(npcId) {
  const i = state.interactions[npcId];
  const actions = [];
  const timeQuestion = trueTimeQuestionAction(npcId);
  if (timeQuestion) actions.push(timeQuestion);

  if (npcId === "stationMaster") {
    if (i === 0) {
      actions.push({
        label: "詢問儀式流程與上級電報",
        detail: "獲得流程表、公司指令與寄存室權限線索。",
        effect: () => {
          addClue("T1");
          addClue("O1");
          addClue("A1");
          addKnowledge("K1");
          addKnowledge("K12");
        },
      });
    } else if (i === 1) {
      actions.push({
        label: "指出時間或寄存室有問題",
        detail: "需要公共鐘異常或寄存室異常。",
        disabled: !(hasKnowledge("K2") || hasKnowledge("K5")),
        effect: () => {
          addClue("B3");
          addLog("站長承認鐘匠維修過紀念鐘，也承認寄存室登記規則很嚴。");
        },
      });
    } else {
      actions.push({
        label: "申請檢查寄存室",
        detail: "需要口供校正與寄存室異常。",
        disabled: !(hasKnowledge("K4") && hasKnowledge("K5")),
        effect: () => {
          addKnowledge("K8");
          addLog("站長在壓力下給出寄存室檢查許可。");
          adjustFate("constable", -1, "站長要求警員處理封鎖與通行，警員可交互時間被壓縮");
        },
      });
    }
  }

  if (npcId === "telegraph") {
    if (i === 0) {
      actions.push({
        label: "詢問今晚的校時記錄",
        detail: "先得到可靠時間源的弱線索。",
        effect: () => {
          addClue("T5");
          addLog("克拉拉說 7:00 的格林尼治校時信號正常。");
        },
      });
    } else if (i === 1) {
      actions.push({
        label: "核對大廳鐘與鐵路時間",
        detail: "需要先懷疑公共鐘異常。",
        disabled: !hasKnowledge("K2"),
        effect: () => {
          addClue("T5");
          addKnowledge("K3");
          addKnowledge("K4");
        },
      });
    } else {
      actions.push({
        label: "追問十年前的舊電報",
        detail: "需要舊事故猜想或公司指令線索。",
        disabled: !(hasKnowledge("K12") || hasClue("O1")),
        effect: () => {
          addClue("O4");
          addKnowledge("K10");
        },
      });
    }
  }

  if (npcId === "clockmaker") {
    if (i === 0) {
      actions.push({
        label: "請鐘匠判斷鐘聲與滴答聲",
        detail: "只有一次機會。帶著滴答聲線索來，才能得到拆除方法。",
        effect: () => {
          addClue("B3");
          if (hasClue("L5") || hasKnowledge("K6")) {
            addClue("B2");
            addClue("B4");
            addKnowledge("K6");
            addKnowledge("K9");
            adjustFate("clockmaker", +1, "你帶著具體線索請教，鐘匠不再覺得自己被無端懷疑");
          } else {
            addLog("鐘匠只指出紀念鐘背面有異常痕跡，但你還沒問到真正關鍵。");
            adjustFate("clockmaker", -1, "你空泛追問讓鐘匠感到被懷疑");
          }
        },
      });
    } else {
      actions.push({
        label: "鐘匠已經給出判斷",
        detail: "他仍留在車站，但不再提供新的關鍵信息。",
        disabled: true,
        effect: () => {},
      });
    }
  }

  if (npcId === "porter") {
    if (i === 0) {
      actions.push({
        label: "詢問 B-17 架位與舊工具箱",
        detail: "得到寄存室異常的主線入口。",
        effect: () => {
          addClue("L1");
          addClue("L2");
          addKnowledge("K5");
        },
      });
    } else if (i === 1) {
      actions.push({
        label: "追問工具箱何時進來、是否有聲音",
        detail: "有時間校正時價值更高。",
        effect: () => {
          addClue("L5");
          addKnowledge("K7");
          if (hasKnowledge("K4")) {
            addKnowledge("K6");
            addLog("校正 7 分鐘後，工具箱進入寄存室的時間與登記時間對不上。");
          }
        },
      });
    } else {
      actions.push({
        label: "請他指出服務門路線",
        detail: "站長或警員路線失敗時的備援。",
        disabled: !(hasKnowledge("K6") || hasKnowledge("K5")),
        effect: () => {
          addClue("A3");
          addKnowledge("K8");
          adjustFate("constable", -1, "你繞開正式通行路線，警員對後場的控制被削弱");
        },
      });
    }
  }

  if (npcId === "reporter") {
    if (i === 0) {
      actions.push({
        label: "查看她的採訪筆記",
        detail: "得到大廳鐘時間誤差的早期弱線索。",
        effect: () => {
          addClue("T2");
          addKnowledge("K2");
        },
      });
    } else if (i === 1) {
      actions.push({
        label: "詢問十年前事故採訪",
        detail: "需要流程表或公司指令線索時更自然。",
        effect: () => {
          addClue("O2");
          addKnowledge("K12");
          addKnowledge("K11");
          if (hasClue("O1")) {
            adjustFate("reporter", +1, "你提供公司壓下舊事故的脈絡，記者的調查方向更穩");
          }
        },
      });
    } else {
      actions.push({
        label: "核對她的懷錶與筆記時間",
        detail: "可作為 7 分鐘差值的備援。",
        disabled: !(hasKnowledge("K2") || hasKnowledge("K3")),
        effect: () => {
          addKnowledge("K3");
          addKnowledge("K4");
        },
      });
    }
  }

  if (npcId === "constable") {
    if (i === 0) {
      actions.push({
        label: "詢問巡邏與鑰匙記錄",
        detail: "獲得巡邏時間和權限弱線索。",
        effect: () => {
          addClue("T3");
          addClue("A2");
        },
      });
    } else if (i === 1) {
      actions.push({
        label: "用校正時間指出巡邏矛盾",
        detail: "需要口供校正或克羅後場目擊。",
        disabled: !(hasKnowledge("K4") || hasClue("L6")),
        effect: () => {
          addClue("A2");
          addClue("L6");
          addKnowledge("K8");
          addKnowledge("K11");
          adjustFate("constable", +1, "你用校正後時間說明矛盾，警員降低了對你的懷疑");
        },
      });
    } else {
      actions.push({
        label: "要求協助進入寄存室",
        detail: "需要知道炸彈存在和炸彈位置。",
        disabled: !(hasKnowledge("K6") && hasKnowledge("K7")),
        effect: () => {
          addKnowledge("K8");
          addLog("警員同意短暫協助你接近寄存室。");
        },
      });
    }
  }

  if (npcId === "signalman") {
    if (i === 0) {
      actions.push({
        label: "詢問信號箱時鐘與列車時間",
        detail: "得到可靠鐵路時間線索。",
        effect: () => {
          addClue("T4");
          addKnowledge("K2");
        },
      });
    } else {
      actions.push({
        label: "比較大廳鐘與信號箱時間",
        detail: "確認時間差，並得到克羅後場目擊。",
        disabled: !hasKnowledge("K2"),
        effect: () => {
          addKnowledge("K3");
          addKnowledge("K4");
          addClue("L6");
          addKnowledge("K11");
        },
      });
    }
  }

  if (npcId === "crowe") {
    if (i === 0) {
      actions.push({
        label: "詢問十年前事故",
        detail: "他像普通哀悼者，但記得過多細節。",
        effect: () => {
          addClue("O3");
          addKnowledge("K11");
        },
      });
    } else {
      actions.push({
        label: "帶著證據追問克羅",
        detail: "需要舊事故真相或克羅動機。",
        disabled: !(hasKnowledge("K10") || hasKnowledge("K11")),
        effect: () => {
          addKnowledge("K11");
          addLog("克羅提到信號制度、死者姓名與公司責任時出現矛盾。");
          if (!hasKnowledge("K10")) {
            adjustFate("crowe", -1, "你過早逼問，克羅開始避開主角");
          }
        },
      });
    }
  }

  return actions;
}

function accusationActions(ended) {
  if (!canOpenAccusationList()) {
    return [
      {
        label: "標記嫌疑（尚未開放）",
        detail: `${accusationLockedDetail()}過早開放會讓調查指向太明顯。`,
        disabled: true,
        run: () => {},
      },
    ];
  }

  return interactedNpcIds().map((npcId) => {
    const isCroweWithMotive = npcId === "crowe" && hasKnowledge("K11");
    return {
      label: `標記嫌疑：${npcDisplayName(npcId)}`,
      detail: isCroweWithMotive
        ? "你已和克羅交互，且掌握能支撐指向他的動機鏈。"
        : "只能標記已正式交互過的 NPC。缺少證據時，這會影響後續判定。",
      disabled: ended,
      run: () => {
        state.accused = npcId;
        if (npcId === "crowe" && hasKnowledge("K11")) {
          adjustFate("constable", +1, "你把調查方向指向更合理的嫌疑人，警員願意配合");
          addLog("你把克羅標記為主要嫌疑，但還需要物證支撐。");
        } else if (npcId === "crowe") {
          adjustFate("crowe", -1, "你沒有足夠證據就把懷疑壓向克羅，他開始避開主角");
          addLog("你暫時把克羅列為主要嫌疑人，但這還只是猜測。");
        } else {
          adjustFate(npcId, -1, "錯誤嫌疑讓站方和旅客把注意力壓到無辜者身上");
          addLog(`你暫時把${npcDisplayName(npcId)}列為主要嫌疑人。`);
        }
        render();
      },
    };
  });
}

function deductionActions() {
  const ended = Boolean(state.ending);
  return [
    {
      label: "提交推理：紀念鐘被調慢",
      detail: "需要公共鐘異常，並有電報校時或信號箱+逐步走慢+記者筆記。",
      disabled:
        ended ||
        !(
          hasKnowledge("K2") &&
          (hasClue("T5") || (hasClue("T4") && hasClue("T6") && hasClue("T2")))
        ),
      run: () => {
        addKnowledge("K3");
        addKnowledge("K4");
        addLog("你確認錯的不是列車時刻，而是大廳紀念鐘的調速。");
        advanceTime("你開始用鐵路時間重排口供。");
      },
    },
    {
      label: "提交推理：B-17 舊工具箱異常",
      detail: "需要口供校正與 B-17 線索，或登記簿與滴答聲。",
      disabled: ended || !((hasKnowledge("K4") && hasClue("L1")) || (hasClue("L3") && hasClue("L5"))),
      run: () => {
        addKnowledge("K5");
        addKnowledge("K7");
        addLog("校正時間後，B-17 工具箱的登記與搬入時間不再吻合。");
        advanceTime("你把寄存室線索鎖定在 B-17。");
      },
    },
    {
      label: "判定：這不是瓦斯事故，而是炸彈",
      detail: "需要工具箱異常、滴答聲、鐘匠判斷與紀念鐘逐步走慢線索。",
      disabled:
        ended ||
        !(
          (hasKnowledge("K5") && hasClue("L5") && hasClue("B2")) ||
          (hasKnowledge("K5") && hasClue("B3") && hasClue("T6"))
        ),
      run: () => {
        addKnowledge("K6");
        addLog("瓦斯味只是誤導。真正危險在 B-17 的鐘錶機械裝置。8:47 是終點，8:45 是最後進入點。");
        advanceTime("炸彈存在被主角認知。");
      },
    },
    {
      label: state.enteredBombSite ? "已進入 B-17（已檢查）" : "檢查寄存室 B-17",
      detail: state.enteredBombSite
        ? "B-17 舊工具箱已被打開。下一步可以進行最後拆除。"
        : bombSiteBlockers().length
          ? `尚不能檢查：${bombSiteBlockers().join("、")}。`
          : "條件已滿足。點擊後會打開 B-17 舊工具箱。",
      disabled: ended || bombSiteBlockers().length > 0,
      run: () => {
        state.enteredBombSite = true;
        addClue("B5");
        addClue("O5");
        addKnowledge("K10");
        addKnowledge("K11");
        addLog("你打開 B-17 的舊工具箱，發現機械裝置與夾層文件。");
        addLog("下一步：在「推理與行動」中選擇「拆除炸彈」。");
        advanceTime("你已進入炸點交互，8:45 封鎖不再中斷此路線。");
      },
    },
    {
      label: "拆除炸彈",
      detail: "需要炸彈存在、位置、拆除方法、真實時間，且已進入 B-17。必須在 8:47 前完成。",
      disabled:
        ended ||
        !(
          state.enteredBombSite &&
          hasKnowledge("K6") &&
          hasKnowledge("K7") &&
          hasKnowledge("K9") &&
          hasKnowledge("K13") &&
          timeStages[state.stage].trueTime !== "8:47"
        ),
      run: () => {
        state.defused = true;
        markReporterSafe("隱藏結局達成：炸彈被拆除，記者默認安全。");
        state.ending = "S";
        addLog("你先卡住擒縱機構，再解除觸發針。炸彈停下了。");
        render();
      },
    },
    ...accusationActions(ended),
    {
      label: state.savedNpc
        ? state.defused
          ? "記者已安全"
          : "記者已離開大廳"
        : "命運牽連：讓記者離開大廳",
      detail: state.savedNpc
        ? state.defused
          ? "隱藏結局已達成，爆炸沒有發生；這條救人狀態已自動完成。"
          : "此命運牽連已完成。"
        : "爆炸未阻止時，可觸發救下一人結局分支。",
      disabled: Boolean(state.savedNpc) || Boolean(state.ending) || !hasKnowledge("K6"),
      run: () => {
        markReporterSafe();
        adjustFate("reporter", +1, "你讓她離開爆炸中心，保留了她的後續報導機會");
        addLog("你提醒記者離開大廳，她去追公司代表，避開了爆炸中心。");
        advanceTime("一條局部命運被改寫。");
      },
    },
    {
      label: "停下來觀察片刻",
      detail: "不追問任何人，讓車站時間繼續向前。",
      disabled: state.ending,
      run: () => {
        advanceTime("你選擇暫時不交互，時間繼續前進。");
        render();
      },
    },
  ];
}

function resolveEnding() {
  if (state.defused) {
    markReporterSafe();
    state.ending = "S";
    return;
  }
  if (!hasKnowledge("K6")) {
    state.ending = "A";
  } else if (state.accused && state.accused !== "crowe" && !hasKnowledge("K11")) {
    state.ending = "B";
  } else if (hasKnowledge("K6") && hasKnowledge("K7") && hasKnowledge("K10") && hasKnowledge("K11")) {
    state.ending = "E";
    addClue("O5");
  } else if (state.savedNpc) {
    state.ending = "D";
  } else if (hasKnowledge("K6") || hasKnowledge("K7")) {
    state.ending = "C";
  } else {
    state.ending = "A";
  }
  render();
}

function endingText() {
  const saved = state.savedNpc ? ` 另外，${state.savedNpc}因你的提醒避開了爆炸中心。` : "";
  const hiddenSaved = state.savedNpc === "記者" ? " 記者也因爆炸被阻止而默認安全。" : "";
  const endings = {
    A: ["普通結局 A：事故記錄", "你沒有確認炸彈存在。爆炸被記為瓦斯事故，舊事故真相仍被遮蔽。"],
    B: ["普通結局 B：錯誤嫌疑", "你知道爆炸有人為因素，但把真線索接到了錯誤嫌疑人身上。"],
    C: ["普通結局 C：知道炸彈但來不及", "你接近真相，但缺少權限或拆除方法，8:47 爆炸發生。"],
    D: ["普通結局 D：救下一人", "你未能阻止爆炸，但改寫了一名 NPC 的局部命運。"],
    E: ["真相結局 E：爆炸後的證據", `爆炸發生後，工具箱夾層在殘骸中被找到。你完整理解克羅、手法與十年前事故真相。${saved}`],
    S: ["隱藏結局 S：七分鐘前", `你在 8:47 前拆除炸彈，並提前發現舊事故證據。完整命運鏈被點亮。${hiddenSaved}`],
  };
  return endings[state.ending] || ["尚未結局", "尚未進入結局。8:45 是最後進入點，8:47 未拆除則爆炸。"];
}

function availableTimeProviders() {
  return ["reporter", "signalman"].filter((npcId) => !state.gone.has(npcId)).map(npcDisplayName);
}

function finalChecklistText() {
  const items = [
    ["炸彈存在", hasKnowledge("K6")],
    ["炸彈位置", hasKnowledge("K7")],
    ["進入權限", hasKnowledge("K8")],
    ["拆除方法", hasKnowledge("K9")],
    ["真實時間", hasKnowledge("K13")],
  ];
  return items.map(([label, ok]) => `${ok ? "已" : "缺"} ${label}`).join(" / ");
}

function nextObjectiveHint() {
  if (!hasKnowledge("K6")) return "先把 B-17 異常、滴答聲與鐘匠判斷串成炸彈判定。";
  if (!hasKnowledge("K13")) {
    const providers = availableTimeProviders();
    return providers.length > 0
      ? `找${providers.join("或")}核對真實時間。這次詢問不消耗命運。`
      : "記者與信號員都已不可交互，真實時間鏈斷裂。";
  }
  if (!hasKnowledge("K7")) return "回到 B-17 工具箱線索，確認炸彈位置。";
  if (!hasKnowledge("K9")) return "帶著滴答聲線索找鐘匠，取得拆除方法。";
  if (!hasKnowledge("K8")) return "向站長、警員或搬運工取得進入寄存室的理由。";
  if (!atOrAfter("8:37")) return "主線條件已接近完成，8:37 後才能進入最後檢查。";
  if (!state.enteredBombSite) {
    const blockers = bombSiteBlockers();
    return blockers.length > 0 ? `進入 B-17 前仍有阻礙：${blockers.join("、")}。` : "移動到行李寄存室，檢查 B-17。";
  }
  return "B-17 已檢查，下一步是拆除炸彈。";
}

function finalWindowText() {
  if (!atOrAfter("8:37")) {
    return "自由調查仍在進行。8:37 後，已串聯的線索會決定你能不能改寫結果。";
  }
  const stage = timeStages[state.stage];
  const entryMinutes = minutesUntil("8:45");
  const explosionMinutes = minutesUntil("8:47");
  const clockText = hasKnowledge("K13")
    ? `鐵路時間 ${stage.trueTime}，距離 8:47 還有 ${explosionMinutes} 分鐘。`
    : `紀念鐘 ${stage.publicTime}。鐵路時間未確認，倒計時只能靠線索推斷。`;
  if (state.enteredBombSite) return `${clockText} 已進入 B-17，8:45 封鎖不再中斷此路線。`;
  if (state.sealed) return `${clockText} 後場已封鎖，隱藏結局窗口關閉。`;
  return `${clockText} 8:45 封鎖前還有 ${entryMinutes} 分鐘。`;
}

function endingBreakdownCards() {
  if (!state.ending) {
    return [
      [atOrAfter("8:37") ? "最終窗口" : "調查節奏", finalWindowText()],
      ["關鍵鏈路", finalChecklistText()],
      ["下一步", nextObjectiveHint()],
    ];
  }

  const missing = [];
  if (!hasKnowledge("K6")) missing.push("炸彈存在");
  if (!hasKnowledge("K7")) missing.push("炸彈位置");
  if (!hasKnowledge("K8")) missing.push("進入權限");
  if (!hasKnowledge("K9")) missing.push("拆除方法");
  if (!hasKnowledge("K13")) missing.push("真實時間");

  const truthText = state.ending === "S" || state.ending === "E"
    ? "舊工具箱夾層中的控訴信、舊電文和維修記錄，把克羅、本案與十年前事故連在一起。"
    : missing.length > 0
      ? `缺失鏈路：${missing.join("、")}。`
      : "你接近完整真相，但沒有在爆炸前完成干預。";

  const fateReplay = Object.entries(npcTemplates)
    .map(([id, npc]) => {
      if (id === "reporter" && state.defused) return `${npcDisplayName(id)}：安全`;
      if (id === "reporter" && state.savedNpc) return `${npcDisplayName(id)}：避開爆炸中心`;
      if (state.gone.has(id)) return `${npcDisplayName(id)}：失去交互`;
      if (id === "crowe" && (state.ending === "S" || state.ending === "E")) return `${npcDisplayName(id)}：證據指向`;
      return `${npcDisplayName(id)}：命運 ${Math.max(state.fate[id], 0)}`;
    })
    .join(" / ");

  const eventResult = {
    A: "爆炸被記成瓦斯事故，公共紀念儀式吞掉了真正線索。",
    B: "錯誤嫌疑拖慢了調查，真正的動機線被錯過。",
    C: "你知道危險在哪裡，卻被權限或方法攔在最後一步。",
    D: "爆炸仍然發生，但至少有人因你的提醒避開中心。",
    E: "爆炸後，殘骸暴露了十年前被壓下的證據。",
    S: "炸彈停在最後一格前。大廳報時聲落下，爆炸沒有發生。",
  }[state.ending];

  return [
    ["事件結果", eventResult],
    ["真相揭示", truthText],
    ["命運回放", fateReplay],
  ];
}

function endingReplaySteps() {
  if (!state.ending) return [];
  if (state.ending === "S") {
    return [
      {
        time: "8:37",
        label: "命運之路收束",
        text: "錯位的紀念鐘、B-17 工具箱與滴答聲終於指向同一條路。",
        kind: "safe",
      },
      {
        time: timeStages[state.stage].trueTime,
        label: "B-17 內",
        text: "你壓住擒縱機構，再解除觸發針。最後一格沒有落下。",
        kind: "safe",
      },
      {
        time: "8:47",
        label: "未發生的爆炸",
        text: "紀念鐘走到 8:40。大廳裡只有儀式掌聲，沒有爆炸聲。",
        kind: "safe",
      },
      {
        time: "事後",
        label: "夾層文件",
        text: "沒有寄出的控訴信把克羅、本案與十年前被壓下的事故重新連在一起。",
        kind: "safe",
      },
    ];
  }

  const lockText = state.enteredBombSite
    ? "你已進入 B-17，但缺少完成拆除的最後條件。"
    : state.sealed
      ? "格里格斯和站務人員封鎖後場。B-17 留在門後。"
      : "後場清空流程開始，通往 B-17 的機會正在消失。";
  const aftermath = {
    A: "爆炸被當成瓦斯事故，舊事故再次沉入檔案。",
    B: "錯誤嫌疑拖慢調查，真正的動機線沒有被看見。",
    C: "你知道危險存在，卻缺少進門或拆除所需的最後一步。",
    D: "爆炸仍然發生，但至少有一人的局部命運被提前改寫。",
    E: "殘骸裡的夾層文件暴露了十年前被公司壓下的事故真相。",
  }[state.ending];

  return [
    {
      time: "8:45",
      label: "後場封鎖",
      text: lockText,
      kind: "danger",
    },
    {
      time: "8:47",
      label: "紀念鐘 8:40",
      text: "B-17 的鐘錶機構走到最後一格。寄存室方向傳來爆炸聲。",
      kind: "danger",
    },
    {
      time: "爆炸後",
      label: state.savedNpc ? "局部命運改寫" : "人群混亂",
      text: state.savedNpc ? `${state.savedNpc}因你的提醒避開爆炸中心。` : "大廳秩序崩解，線索散落在混亂之中。",
      kind: state.savedNpc ? "safe" : "danger",
    },
    {
      time: "結案",
      label: endingText()[0],
      text: aftermath || "事件結束，但仍有關鍵鏈路沒有閉合。",
      kind: state.ending === "E" ? "safe" : "danger",
    },
  ];
}

function renderMap() {
  const map = $("#map-grid");
  map.innerHTML = "";
  const routePairs = [];
  const seenRoutes = new Set();
  for (const [from, targets] of Object.entries(areaRoutes)) {
    targets.forEach((to) => {
      const key = [from, to].sort().join("-");
      if (seenRoutes.has(key)) return;
      seenRoutes.add(key);
      routePairs.push([from, to]);
    });
  }

  const routeSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  routeSvg.setAttribute("class", "map-lines");
  routeSvg.setAttribute("viewBox", "0 0 100 100");
  routeSvg.setAttribute("preserveAspectRatio", "none");
  routePairs.forEach(([from, to]) => {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", areaCatalog[from].x);
    line.setAttribute("y1", areaCatalog[from].y);
    line.setAttribute("x2", areaCatalog[to].x);
    line.setAttribute("y2", areaCatalog[to].y);
    routeSvg.appendChild(line);
  });
  map.appendChild(routeSvg);

  for (const [areaId, area] of Object.entries(areaCatalog)) {
    const blocker = areaId === state.playerLocation ? "" : areaAccessBlocker(areaId);
    const node = document.createElement("button");
    node.className = [
      "area-node",
      state.selectedArea === areaId ? "selected" : "",
      state.playerLocation === areaId ? "current" : "",
      blocker ? "locked" : "",
      atOrAfter("8:37") && areaId === "luggage" && !blocker ? "final-hotspot" : "",
    ]
      .filter(Boolean)
      .join(" ");
    node.type = "button";
    node.style.left = `${area.x}%`;
    node.style.top = `${area.y}%`;
    node.innerHTML = `<strong>${area.short}</strong><span>${blocker ? "受限" : "前往"}</span>`;
    node.title = blocker || area.description;
    node.addEventListener("click", () => movePlayerTo(areaId));
    map.appendChild(node);
  }

  const entityLayer = document.createElement("div");
  entityLayer.className = "entity-layer";
  const areaSlots = {};
  const nextSlot = (areaId) => {
    areaSlots[areaId] = (areaSlots[areaId] || 0) + 1;
    return areaSlots[areaId] - 1;
  };
  const tokenOffsets = [
    [0, 0],
    [-42, -28],
    [42, -28],
    [-42, 28],
    [42, 28],
    [0, -42],
    [0, 42],
    [-66, 0],
    [66, 0],
  ];
  const tokenStyle = (fromArea, toArea, slot, duration = npcMovementDurationMs) => {
    const from = areaCatalog[fromArea];
    const to = areaCatalog[toArea];
    const [dx, dy] = tokenOffsets[slot % tokenOffsets.length];
    return [
      `--from-x:${from.x}%`,
      `--from-y:${from.y}%`,
      `--to-x:${to.x}%`,
      `--to-y:${to.y}%`,
      `--dx:${dx}px`,
      `--dy:${dy}px`,
      `--move-ms:${duration}ms`,
      `left:${to.x}%`,
      `top:${to.y}%`,
    ].join(";");
  };

  const playerFrom = state.playerMoving?.from || state.playerLocation;
  const playerTo = state.playerMoving?.to || state.playerLocation;
  const playerToken = document.createElement("button");
  playerToken.className = `entity-token player ${state.playerMoving ? "moving" : ""}`;
  playerToken.type = "button";
  playerToken.style.cssText = tokenStyle(playerFrom, playerTo, nextSlot(playerTo), playerMovementDurationMs);
  playerToken.innerHTML = "<strong>主角</strong><span>你</span>";
  playerToken.title = state.playerMoving ? "移動中" : `目前在${areaName(state.playerLocation)}`;
  playerToken.addEventListener("click", () => {
    selectArea(state.playerLocation);
    setDialogue([["環境", areaCatalog[state.playerLocation].description]]);
    render();
  });
  entityLayer.appendChild(playerToken);

  for (const [npcId, npc] of Object.entries(npcTemplates)) {
    if (state.gone.has(npcId)) continue;
    const moving = state.npcMoving[npcId];
    const from = moving?.from || state.npcLocations[npcId];
    const to = moving?.to || state.npcLocations[npcId];
    const token = document.createElement("button");
    token.className = [
      "entity-token",
      "npc-token",
      state.selectedNpc === npcId ? "selected" : "",
      moving ? "moving" : "",
      isNpcInPlayerArea(npcId) ? "nearby" : "distant",
    ]
      .filter(Boolean)
      .join(" ");
    token.type = "button";
    token.style.cssText = tokenStyle(from, to, nextSlot(to), npcMovementDurationMs);
    token.innerHTML = `<strong>${npcDisplayName(npcId)}</strong><span>${Math.max(state.fate[npcId], 0)}</span>`;
    token.title = `${npc.name}：${moving ? "移動中，" : ""}${state.npcStatuses[npcId] || ""}`;
    token.addEventListener("click", () => {
      state.selectedNpc = npcId;
      state.selectedArea = to;
      if (moving) {
        setDialogue([
          ["環境", `${npc.name}正從${areaShortName(from)}前往${areaShortName(to)}。你可以邊走邊問，但對話會很短。`],
        ]);
      }
      render();
    });
    entityLayer.appendChild(token);
  }
  map.appendChild(entityLayer);

  const status = $("#map-status");
  if (status) {
    const current = state.playerMoving
      ? `移動中：${areaShortName(state.playerMoving.from)} → ${areaShortName(state.playerMoving.to)}`
      : `目前位置：${areaName(state.playerLocation)}`;
    const selected = state.selectedNpc
      ? `${npcTemplates[state.selectedNpc].name}：${state.npcStatuses[state.selectedNpc] || "暫無狀態"}`
      : areaCatalog[state.selectedArea]?.description || "";
    status.innerHTML = `<strong>${current}</strong><span>${selected}</span>`;
  }
}

function renderDialogue() {
  const npc = npcTemplates[state.selectedNpc];
  const selectedArea = areaCatalog[state.selectedArea] || areaCatalog[state.playerLocation];
  $("#selected-name").textContent = npc ? npc.name : selectedArea.name;
  $("#selected-fate").textContent = npc ? `命運 ${Math.max(state.fate[state.selectedNpc], 0)}` : "命運 -";
  $("#selected-description").textContent = npc
    ? `${state.npcStatuses[state.selectedNpc] || npc.description} 目前位置：${areaName(npcTargetArea(state.selectedNpc))}。`
    : selectedArea.description;
  const list = $("#action-list");
  list.innerHTML = "";
  if (state.ending) {
    list.appendChild(interactionButton("案件已結束", "可以在結局判定區選擇「重新調查」。", true, () => {}));
    renderDialogueScript();
    return;
  }
  if (!npc) {
    const observation = areaObservationAction(state.playerLocation);
    if (observation) {
      list.appendChild(
        interactionButton(observation.label, observation.detail, observation.disabled, () =>
          doAreaObservation(state.playerLocation),
        ),
      );
    }
    const sameAreaNpcs = Object.keys(npcTemplates).filter(
      (npcId) => !state.gone.has(npcId) && state.npcLocations[npcId] === state.playerLocation && !isNpcMoving(npcId),
    );
    if (sameAreaNpcs.length === 0 && !observation) {
      list.appendChild(interactionButton("暫無其他行動", "這裡沒有可正式交談的人。", true, () => {}));
    } else {
      sameAreaNpcs.forEach((npcId) => {
        list.appendChild(
          interactionButton(`轉向 ${npcTemplates[npcId].name}`, state.npcStatuses[npcId], false, () => {
            state.selectedNpc = npcId;
            state.selectedArea = state.npcLocations[npcId];
            render();
          }),
        );
      });
    }
    renderDialogueScript();
    return;
  }
  if (state.gone.has(state.selectedNpc)) {
    list.appendChild(interactionButton("無法交互", "此 NPC 已從主角可交互範圍中消失。", true, () => {}));
    renderDialogueScript();
    return;
  }
  if (isNpcMoving(state.selectedNpc)) {
    const moving = state.npcMoving[state.selectedNpc];
    const movingAction = movingNpcContext(state.selectedNpc);
    list.appendChild(
      interactionButton(
        movingAction.label,
        `${npc.name}正從${areaShortName(moving.from)}前往${areaShortName(moving.to)}。${movingAction.detail}`,
        false,
        () => doMovingNpcAction(state.selectedNpc),
      ),
    );
    renderDialogueScript();
    return;
  }
  if (!isNpcInPlayerArea(state.selectedNpc)) {
    list.appendChild(
      interactionButton(
        "需要走近後交談",
        `你在${areaName(state.playerLocation)}，對方在${areaName(state.npcLocations[state.selectedNpc])}。`,
        true,
        () => {},
      ),
    );
    renderDialogueScript();
    return;
  }
  const actions = npcActions(state.selectedNpc);
  actions.forEach((action) => {
    list.appendChild(
      interactionButton(action.label, action.detail, action.disabled, () => doNpcAction(state.selectedNpc, action)),
    );
  });
  renderDialogueScript();
}

function renderDialogueScript() {
  const script = $("#dialogue-script");
  script.innerHTML = "";
  if (state.lastDialogue.length === 0) {
    const empty = document.createElement("p");
    empty.className = "dialogue-empty";
    empty.textContent = "尚未交談。";
    script.appendChild(empty);
    return;
  }
  state.lastDialogue.forEach(({ speaker, text }) => {
    const row = document.createElement("div");
    row.className = "dialogue-line";
    const name = document.createElement("strong");
    name.className = "dialogue-name";
    name.textContent = speaker;
    const content = document.createElement("span");
    content.className = "dialogue-text";
    content.textContent = text;
    row.append(name, content);
    script.appendChild(row);
  });
}

function renderDeductions() {
  const list = $("#deduction-actions");
  list.innerHTML = "";
  deductionActions().forEach((action) => {
    list.appendChild(
      interactionButton(action.label, action.detail, action.disabled, () => {
        const dialogue = dialogueForDeduction(action);
        if (dialogue.length > 0) setDialogue(dialogue);
        action.run();
        render();
      }),
    );
  });
}

function renderNotebook() {
  const knowledge = $("#knowledge-view");
  knowledge.innerHTML = "";
  for (const [id, name, desc] of knowledgeCatalog) {
    const row = document.createElement("div");
    row.className = `knowledge-row ${hasKnowledge(id) ? "unlocked" : "locked"}`;
    row.innerHTML = `<strong>${id} ${name}</strong><span>${desc}</span>`;
    knowledge.appendChild(row);
  }

  const clues = $("#clues-view");
  clues.innerHTML = "";
  const clueEntries = Array.from(state.clues);
  if (clueEntries.length === 0) {
    clues.innerHTML = `<p class="muted">尚未獲得線索。</p>`;
  } else {
    clueEntries.forEach((id) => {
      const [name, desc] = clueCatalog[id] || [id, ""];
      const row = document.createElement("div");
      row.className = "clue-row";
      row.innerHTML = `<strong>${id} ${name}</strong><span>${desc}</span>`;
      clues.appendChild(row);
    });
  }

  const log = $("#log-view");
  log.innerHTML = "";
  state.log.forEach((entry) => {
    const row = document.createElement("div");
    row.className = "log-entry";
    row.textContent = entry;
    log.appendChild(row);
  });
}

function renderTopbar() {
  const stage = timeStages[state.stage];
  $("#true-time").textContent = hasKnowledge("K13") || state.ending ? stage.trueTime : "未確認";
  $("#public-time").textContent = stage.publicTime;
  const liveState =
    atOrAfter("8:37") && !state.ending
      ? hasKnowledge("K13")
        ? `${stage.label} · ${minutesUntil("8:47")}分`
        : `${stage.label} · 時間未確認`
      : stage.label;
  $("#case-state").textContent = state.ending ? "結局" : liveState;
}

function renderEnding() {
  const [title, text] = endingText();
  $("#ending-summary").textContent = `${title}。${text}`;
  const tags = $("#ending-tags");
  tags.innerHTML = "";
  const suspectLabel = state.accused
    ? suspectName(state.accused)
    : state.ending === "S" || state.ending === "E"
      ? "證據指向克羅"
      : "未標記";
  const tagData = [
    ["good", `認知 ${state.knowledge.size}/${knowledgeCatalog.length}`],
    ["good", `線索 ${state.clues.size}`],
    [state.sealed ? "bad" : "warn", state.sealed ? "寄存室已封鎖" : "寄存室未封鎖"],
    [state.enteredBombSite ? "good" : "warn", state.enteredBombSite ? "已進入 B-17" : "尚未進入 B-17"],
    [state.accused === "crowe" || state.ending === "S" || state.ending === "E" ? "good" : "warn", `嫌疑 ${suspectLabel}`],
  ];
  if (!state.ending && atOrAfter("8:37")) {
    tagData.push([
      hasKnowledge("K13") ? "bad" : "warn",
      hasKnowledge("K13") ? `距 8:47 ${minutesUntil("8:47")} 分` : "鐵路時間未確認",
    ]);
  }
  if (state.savedNpc) tagData.push(["good", state.defused ? `${state.savedNpc}已安全` : `已救下 ${state.savedNpc}`]);
  tagData.forEach(([kind, label]) => {
    const tag = document.createElement("span");
    tag.className = `tag ${kind}`;
    tag.textContent = label;
    tags.appendChild(tag);
  });

  const replay = $("#ending-replay");
  if (replay) {
    replay.innerHTML = "";
    const replaySteps = endingReplaySteps();
    replay.className = replaySteps.length > 0 ? "ending-replay visible" : "ending-replay";
    replaySteps.forEach(({ time, label, text, kind }) => {
      const step = document.createElement("div");
      step.className = `replay-step ${kind}`;
      step.innerHTML = `<strong class="replay-time">${time}</strong><span class="replay-label">${label}</span><span class="replay-text">${text}</span>`;
      replay.appendChild(step);
    });
  }

  const breakdown = $("#ending-breakdown");
  if (breakdown) {
    breakdown.innerHTML = "";
    endingBreakdownCards().forEach(([cardTitle, cardText]) => {
      const card = document.createElement("div");
      card.className = "ending-card";
      card.innerHTML = `<strong>${cardTitle}</strong><span>${cardText}</span>`;
      breakdown.appendChild(card);
    });
  }
}

function suspectName(id) {
  const names = {
    stationMaster: "亞瑟",
    telegraph: "克拉拉",
    clockmaker: "鐘匠",
    porter: "搬運工",
    reporter: "埃莉諾",
    constable: "格里格斯",
    signalman: "艾弗里",
    crowe: "克羅",
  };
  return names[id] || id;
}

function render() {
  const app = $("#app");
  app.className = [
    "app-shell",
    atOrAfter("8:37") && !state.ending ? "final-window" : "",
    state.ending ? "ending-state" : "",
  ]
    .filter(Boolean)
    .join(" ");
  renderTopbar();
  renderMap();
  renderDialogue();
  renderDeductions();
  renderNotebook();
  renderEnding();
  $("#restart-ending-button").hidden = !state.ending;
}

function setupTabs() {
  document.querySelectorAll(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
      document.querySelectorAll(".tab-view").forEach((view) => view.classList.remove("active"));
      button.classList.add("active");
      $(`#${button.dataset.tab}-view`).classList.add("active");
    });
  });
}

function resetGame() {
  clearMovementTimers();
  state = initialState();
  render();
}

$("#reset-button").addEventListener("click", resetGame);
$("#restart-ending-button").addEventListener("click", resetGame);
setupTabs();
render();
