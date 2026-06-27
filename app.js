'use strict';

const COURSE_DAYS = [
  {
    day: 1,
    week: 1,
    title: '确认环境',
    goal: '确认电脑能跑 Python',
    outcome: '知道终端、Python、pip 都能用',
    tags: ['环境', 'python', 'pip'],
    steps: [
      '打开终端，运行 `python -V` 和 `pip -V`。',
      '新建 `day01.py`，写一行 `print("ok")`。',
      '运行脚本，看到 `ok` 就停。',
    ],
    errors: [
      '找不到 `python` 时先试 `python3`。',
      '`pip` 不存在时先重开终端，再检查安装。',
    ],
  },
  {
    day: 2,
    week: 1,
    title: '安装工具箱',
    goal: '把抓取需要的包装好',
    outcome: '安装 `requests`、`beautifulsoup4`、`lxml`、`pandas`、`openpyxl`',
    tags: ['安装', 'requests', 'pandas'],
    steps: [
      '运行 `pip install requests beautifulsoup4 lxml pandas openpyxl`。',
      '记下成功安装的包名。',
      '先别学原理，只要能装上。',
    ],
    errors: [
      '权限报错时试 `python -m pip install ...`。',
      '安装失败先保住 `requests` 和 `beautifulsoup4`。',
    ],
  },
  {
    day: 3,
    week: 1,
    title: '抓到网页源码',
    goal: '用 requests 拿到第一份 HTML',
    outcome: '你能看到网页源码的一部分',
    tags: ['requests', '网页', '源码'],
    steps: [
      '写 `requests.get("https://quotes.toscrape.com")`。',
      '打印 `status_code` 和前 200 个字符。',
      '确认返回值不是空的。',
    ],
    errors: [
      '超时先确认浏览器能打开这个网页。',
      '状态码不是 200 时先记下来，不要急着改代码。',
    ],
  },
  {
    day: 4,
    week: 1,
    title: '看懂编码',
    goal: '处理中文乱码和编码问题',
    outcome: '你知道 encoding 是什么',
    tags: ['编码', '乱码', 'encoding'],
    steps: [
      '打印 `response.encoding` 和 `response.apparent_encoding`。',
      '试着把 `response.encoding` 改成更合适的值。',
      '重新打印文本看有没有变清楚。',
    ],
    errors: [
      '中文变问号通常是编码没对上。',
      '先只改编码，不要同时改很多行。',
    ],
  },
  {
    day: 5,
    week: 1,
    title: '找到标题和链接',
    goal: '开始从源码里提取内容',
    outcome: '会用 BeautifulSoup 找到标题',
    tags: ['soup', 'title', '链接'],
    steps: [
      '导入 `BeautifulSoup`，把 HTML 交给它。',
      '打印 `soup.title.text`。',
      '试着找出一个链接的 `href`。',
    ],
    errors: [
      '如果标题是 `None`，先确认页面真的有 `<title>`。',
      '`lxml` 报错时先重新安装它。',
    ],
  },
  {
    day: 6,
    week: 1,
    title: '导出 CSV',
    goal: '把抓到的数据保存到文件',
    outcome: '数据不再只停在屏幕上',
    tags: ['csv', '保存', '文件'],
    steps: [
      '先准备 3 条假数据。',
      '用 `csv.DictWriter` 写入 `result.csv`。',
      '打开文件确认内容没乱。',
    ],
    errors: [
      '文件空了，多半是忘了写入每一行。',
      '中文乱码时确认文件用 UTF-8 打开。',
    ],
  },
  {
    day: 7,
    week: 1,
    title: '抓一页列表',
    goal: '完成第一版小爬虫',
    outcome: '你能抓到一页列表的数据',
    tags: ['列表页', '卡片', '抓取'],
    steps: [
      '选一个公开练习站。',
      '抓到所有列表卡片。',
      '只提取标题和链接两个字段。',
    ],
    errors: [
      '抓不到元素时先换 `soup.select()`。',
      '结果太多时先只打印前 3 条。',
    ],
  },
  {
    day: 8,
    week: 2,
    title: '识别分页',
    goal: '知道下一页在哪里',
    outcome: '能从列表页找到分页入口',
    tags: ['分页', 'next', 'urljoin'],
    steps: [
      '找到“下一页”按钮。',
      '打印它的链接地址。',
      '确认相对路径能拼成完整网址。',
    ],
    errors: [
      '相对路径用 `urljoin` 拼接。',
      '分页看不懂就先只做前 2 页。',
    ],
  },
  {
    day: 9,
    week: 2,
    title: '抓详情页',
    goal: '从列表页跳进详情页',
    outcome: '你不再只会抓列表',
    tags: ['详情页', '二次请求', '详情'],
    steps: [
      '从列表页拿出一个详情页链接。',
      '对这个链接再发一次请求。',
      '提取补充字段。',
    ],
    errors: [
      '详情页打不开先看链接拼接是否正确。',
      '列表页和详情页字段不同很正常，别硬套同一套规则。',
    ],
  },
  {
    day: 10,
    week: 2,
    title: '处理空值',
    goal: '让程序不会被缺字段绊倒',
    outcome: '你会保护可能缺失的数据',
    tags: ['空值', 'None', '防报错'],
    steps: [
      '找到一个可能为空的字段。',
      '用 `get()` 或条件判断保护它。',
      '让程序继续跑下去。',
    ],
    errors: [
      '`AttributeError` 常常是空值没处理。',
      '看到 `None` 不要怕，先让程序跑完。',
    ],
  },
  {
    day: 11,
    week: 2,
    title: '加请求头',
    goal: '让请求更像正常浏览器',
    outcome: '你知道 `User-Agent` 是做什么的',
    tags: ['headers', 'User-Agent', '请求头'],
    steps: [
      '给 `requests.get()` 加一个 `headers`。',
      '只加 `User-Agent` 这一项。',
      '别乱塞一堆伪装参数。',
    ],
    errors: [
      '站点不返回数据时先确认它本来是否允许公开抓取。',
      '加请求头不是绕过权限。',
    ],
  },
  {
    day: 12,
    week: 2,
    title: '传查询参数',
    goal: '学会拼搜索页的参数',
    outcome: '能稳定生成带参数的 URL',
    tags: ['params', '查询', '搜索'],
    steps: [
      '用 `params={"q": "python"}` 发请求。',
      '打印完整 URL。',
      '和浏览器里的地址对一下。',
    ],
    errors: [
      '参数没生效通常是键名写错。',
      '中文查询词要注意 URL 编码。',
    ],
  },
  {
    day: 13,
    week: 2,
    title: '认识 session',
    goal: '让连续请求更像同一个人',
    outcome: '知道 session 的用途',
    tags: ['session', '会话', '连续请求'],
    steps: [
      '创建 `requests.Session()`。',
      '连续发两次请求。',
      '观察状态是否能复用。',
    ],
    errors: [
      '不要一开始就追求复杂登录流程。',
      '先把 session 当成“同一个人连续访问”。',
    ],
  },
  {
    day: 14,
    week: 2,
    title: '给请求加超时',
    goal: '避免脚本卡死',
    outcome: '你知道 timeout 是保护机制',
    tags: ['timeout', '重试', '保护'],
    steps: [
      '在请求里加 `timeout=10`。',
      '观察超时后会发生什么。',
      '记住超时不是坏事。',
    ],
    errors: [
      '不加 timeout 才容易把程序卡住。',
      '超时后先重试一次，不要无限循环。',
    ],
  },
  {
    day: 15,
    week: 3,
    title: '拆成函数',
    goal: '把重复代码变短',
    outcome: '脚本开始像样了',
    tags: ['函数', '重构', '结构'],
    steps: [
      '把“发请求”单独写成函数。',
      '把“解析网页”单独写成函数。',
      '让主程序只负责调用。',
    ],
    errors: [
      '拆完更乱就先合并回去，别和自己较劲。',
    ],
  },
  {
    day: 16,
    week: 3,
    title: '处理 JSON',
    goal: '直接抓接口数据',
    outcome: '你会读接口返回值了',
    tags: ['JSON', '接口', 'response.json'],
    steps: [
      '找一个公开 JSON 接口。',
      '用 `response.json()`。',
      '打印一个字段。',
    ],
    errors: [
      '`json()` 报错时先看 `response.text`。',
      '接口返回的不一定真的是 JSON。',
    ],
  },
  {
    day: 17,
    week: 3,
    title: '用 pandas 看表格',
    goal: '把字典列表变成表格',
    outcome: '你会快速查看结果',
    tags: ['pandas', 'DataFrame', '表格'],
    steps: [
      '把字典列表变成 `DataFrame`。',
      '打印前 5 行。',
      '确认列名没有乱。',
    ],
    errors: [
      '列名乱了，多半是字典键不统一。',
    ],
  },
  {
    day: 18,
    week: 3,
    title: '去重补空',
    goal: '把脏数据整理干净',
    outcome: '表格更像可交付结果',
    tags: ['去重', '补空', '清洗'],
    steps: [
      '运行 `drop_duplicates()`。',
      '用 `fillna("")`。',
      '再看一次结果。',
    ],
    errors: [
      '先保证数据不重复、不缺列，再谈美化。',
    ],
  },
  {
    day: 19,
    week: 3,
    title: '整理输出目录',
    goal: '让文件位置固定下来',
    outcome: '结果更容易找',
    tags: ['目录', 'output', 'data'],
    steps: [
      '建 `data/` 文件夹。',
      '建 `output/` 文件夹。',
      '结果固定写到这两个地方。',
    ],
    errors: [
      '文件找不到时先检查路径写法。',
    ],
  },
  {
    day: 20,
    week: 3,
    title: '加日志',
    goal: '知道程序跑到哪一步',
    outcome: '出错时能看出位置',
    tags: ['logging', '日志', '排查'],
    steps: [
      '用 `logging.info()` 记录开始和结束。',
      '记录当前页码。',
      '记录报错位置。',
    ],
    errors: [
      '只靠 `print()` 也能学，但日志更适合长期排查。',
    ],
  },
  {
    day: 21,
    week: 3,
    title: '加最简单重试',
    goal: '让偶发失败不致命',
    outcome: '临时网络问题不会立刻把你打倒',
    tags: ['retry', '重试', '失败恢复'],
    steps: [
      '请求失败时再试 1 次。',
      '每次重试前等 1 秒。',
      '不要无限重试。',
    ],
    errors: [
      '重试不是制造流量，是处理偶发失败。',
    ],
  },
  {
    day: 22,
    week: 4,
    title: '让脚本收参数',
    goal: '不改代码也能换目标',
    outcome: '脚本开始可复用',
    tags: ['argparse', '参数', '命令行'],
    steps: [
      '用 `argparse` 读一个 URL。',
      '让脚本不用改代码就能换站点。',
      '运行一次看看。',
    ],
    errors: [
      '参数名越少越好，先只做 1 个输入。',
    ],
  },
  {
    day: 23,
    week: 4,
    title: '配置文件',
    goal: '把目标站点单独存起来',
    outcome: '换站点更方便',
    tags: ['config', 'JSON', '配置'],
    steps: [
      '新建 `config.json`。',
      '把目标网址放进去。',
      '让脚本读取它。',
    ],
    errors: [
      '配置文件比写死在代码里更好改。',
    ],
  },
  {
    day: 24,
    week: 4,
    title: '识别动态页面',
    goal: '判断什么时候 requests 不够',
    outcome: '你会先看页面是否动态加载',
    tags: ['动态页面', '开发者工具', '接口'],
    steps: [
      '打开浏览器开发者工具。',
      '看网页是不是先出壳、后加载数据。',
      '先判断 `requests` 是否够用。',
    ],
    errors: [
      '页面空空的不一定是你错了，可能是数据还没加载出来。',
    ],
  },
  {
    day: 25,
    week: 4,
    title: '找真正的数据来源',
    goal: '优先抓接口，不硬扒页面',
    outcome: '你知道去网络请求里找答案',
    tags: ['network', '接口', 'JSON'],
    steps: [
      '看网络请求。',
      '找返回 JSON 的接口。',
      '优先抓接口。',
    ],
    errors: [
      '先看公开接口，再决定要不要换工具。',
    ],
  },
  {
    day: 26,
    week: 4,
    title: '选毕业项目',
    goal: '收口到一个最小项目',
    outcome: '课程开始进入成品阶段',
    tags: ['项目', '选题', '收口'],
    steps: [
      '选一个公开站点。',
      '列出你要抓的 3 个字段。',
      '别贪多。',
    ],
    errors: [
      '项目越小越容易毕业。',
    ],
  },
  {
    day: 27,
    week: 4,
    title: '写主抓取脚本',
    goal: '把核心流程串起来',
    outcome: '项目有主功能了',
    tags: ['主程序', '流程', '抓取'],
    steps: [
      '抓列表页。',
      '拿详情页链接。',
      '汇总成字典列表。',
    ],
    errors: [
      '先让脚本跑通，再优化结构。',
    ],
  },
  {
    day: 28,
    week: 4,
    title: '清洗和导出',
    goal: '把数据整理成可交付版本',
    outcome: '能导出 CSV 或 Excel',
    tags: ['导出', 'Excel', '清洗'],
    steps: [
      '用 pandas 清洗数据。',
      '导出成 CSV 或 Excel。',
      '打开文件确认内容。',
    ],
    errors: [
      '导出失败先检查 `openpyxl` 是否安装。',
    ],
  },
  {
    day: 29,
    week: 4,
    title: '修补边界条件',
    goal: '让脚本更不脆',
    outcome: '你开始会自查问题',
    tags: ['边界条件', '测试', '健壮性'],
    steps: [
      '故意删掉一个字段试试。',
      '看脚本会不会报错。',
      '给它补上保护逻辑。',
    ],
    errors: [
      '能提前让自己出一次错，就更容易知道怎么补。',
    ],
  },
  {
    day: 30,
    week: 4,
    title: '写 README 并演示',
    goal: '把成果讲清楚',
    outcome: '你能从零跑出一个可交付的小爬虫',
    tags: ['README', '演示', '毕业'],
    steps: [
      '运行脚本一次。',
      '看输出文件。',
      '写 5 句话 README。',
    ],
    errors: [
      '如果你能从零跑到出结果，基本就算学会了。',
    ],
  },
];

const ERROR_ATLAS = [
  {
    key: 'python',
    title: '找不到 python',
    cause: '系统里没有正确配置 Python 命令。',
    fix: '先试 `python3`，再检查安装是否完整。',
    tags: ['环境', 'python', '终端'],
  },
  {
    key: 'pip',
    title: 'pip 安装失败',
    cause: '权限或环境路径不对。',
    fix: '试 `python -m pip install ...`，再重开终端。',
    tags: ['安装', 'pip', '权限'],
  },
  {
    key: 'encoding',
    title: '中文乱码',
    cause: '网页编码和 Python 读取编码不一致。',
    fix: '先看 `response.encoding`，必要时手动改成合适编码。',
    tags: ['乱码', '编码', 'text'],
  },
  {
    key: 'selector',
    title: '元素抓不到',
    cause: '选择器写错，或者页面结构不是你以为的那样。',
    fix: '先打印部分 HTML，再换 `select()` 或更具体的路径。',
    tags: ['选择器', 'soup', 'HTML'],
  },
  {
    key: 'pagination',
    title: '分页只抓到第一页',
    cause: '下一页链接没有正确拼接。',
    fix: '把相对路径交给 `urljoin`。',
    tags: ['分页', 'urljoin', '列表'],
  },
  {
    key: 'detail',
    title: '详情页打不开',
    cause: '详情链接拼错，或者链接本身就是相对路径。',
    fix: '先打印最终 URL，确认它能在浏览器里打开。',
    tags: ['详情页', '链接', '跳转'],
  },
  {
    key: 'none',
    title: 'NoneType 报错',
    cause: '某个字段缺失，你直接去取它的属性了。',
    fix: '先做空值判断，再决定要不要继续取字段。',
    tags: ['空值', 'None', '报错'],
  },
  {
    key: 'timeout',
    title: '请求卡住',
    cause: '网络慢或站点响应慢。',
    fix: '给请求加 `timeout`，超时后再重试一次。',
    tags: ['timeout', '网络', '重试'],
  },
  {
    key: 'json',
    title: 'JSON 解析失败',
    cause: '接口返回的不是 JSON，而是 HTML 或报错页。',
    fix: '先打印 `response.text`，确认真实内容。',
    tags: ['JSON', '接口', 'response.json'],
  },
  {
    key: 'csv',
    title: 'CSV 是空的',
    cause: '写入逻辑没执行，或者文件路径不对。',
    fix: '检查有没有真的写行，再确认输出路径。',
    tags: ['CSV', '保存', '输出'],
  },
  {
    key: 'excel',
    title: 'Excel 导出失败',
    cause: '缺少 Excel 依赖包。',
    fix: '补装 `openpyxl`。',
    tags: ['Excel', '导出', 'openpyxl'],
  },
  {
    key: 'dynamic',
    title: '页面空白',
    cause: '数据是动态加载的，`requests` 抓到的只是壳。',
    fix: '去开发者工具里看网络请求，优先找接口。',
    tags: ['动态页面', 'network', '接口'],
  },
];

const CHECKLIST = [
  {
    title: '环境可运行',
    sub: '`python your_script.py` 可以执行。',
    proof: '能从终端跑起脚本。',
  },
  {
    title: '能抓网页',
    sub: '至少拿到 1 页有效数据。',
    proof: '不是空输出。',
  },
  {
    title: '能解析字段',
    sub: '至少抓到 2 个核心字段。',
    proof: '标题、链接、价格、时间里至少命中两个。',
  },
  {
    title: '能翻页',
    sub: '不只停留在第一页。',
    proof: '能继续抓下一页。',
  },
  {
    title: '能处理空值',
    sub: '缺字段时不会直接崩。',
    proof: '程序能继续往下走。',
  },
  {
    title: '能保存文件',
    sub: '输出 CSV 或 Excel 成功生成。',
    proof: '文件落盘成功。',
  },
  {
    title: '能重复运行',
    sub: '第二次运行仍然正常。',
    proof: '不是一次性脚本。',
  },
  {
    title: '有基本日志',
    sub: '出错时知道卡在哪一步。',
    proof: '能看见步骤提示。',
  },
  {
    title: '有配置入口',
    sub: '网址或参数不必硬编码死。',
    proof: '能通过参数切换目标。',
  },
  {
    title: '有说明文档',
    sub: '别人能按 README 跑起来。',
    proof: 'README 可执行。',
  },
];

const QUIZ = [
  '我现在抓的是网页还是接口？',
  '我为什么能翻页？',
  '我怎么处理空字段？',
  '我怎么知道自己抓对了？',
  '如果网页变了，我先看哪里？',
];

const STORAGE_KEYS = {
  activeDay: 'scrape-course-active-day',
  activeTab: 'scrape-course-active-tab',
  stepState: 'scrape-course-step-state',
  checklistState: 'scrape-course-checklist-state',
  notes: 'scrape-course-notes',
};

const state = {
  activeDay: clampInt(Number(localStorage.getItem(STORAGE_KEYS.activeDay) || 1), 1, COURSE_DAYS.length),
  activeTab: localStorage.getItem(STORAGE_KEYS.activeTab) || 'calendar',
  query: '',
  stepState: readJson(STORAGE_KEYS.stepState, {}),
  checklistState: readJson(STORAGE_KEYS.checklistState, Array(CHECKLIST.length).fill(false)),
  notes: readJson(STORAGE_KEYS.notes, {}),
};

const refs = {
  heroStats: document.getElementById('heroStats'),
  miniStats: document.getElementById('miniStats'),
  sidebarStatus: document.getElementById('sidebarStatus'),
  searchInput: document.getElementById('searchInput'),
  matchCount: document.getElementById('matchCount'),
  dayRail: document.getElementById('dayRail'),
  spotlight: document.getElementById('spotlight'),
  tabs: Array.from(document.querySelectorAll('.tab')),
  panels: {
    calendar: document.getElementById('panel-calendar'),
    guide: document.getElementById('panel-guide'),
    verify: document.getElementById('panel-verify'),
  },
  calendarTitle: document.getElementById('calendarTitle'),
  calendarBadge: document.getElementById('calendarBadge'),
  calendarCopy: document.getElementById('calendarCopy'),
  weekStrip: document.getElementById('weekStrip'),
  calendarMatrix: document.getElementById('calendarMatrix'),
  guideTitle: document.getElementById('guideTitle'),
  guideCopy: document.getElementById('guideCopy'),
  stepList: document.getElementById('stepList'),
  stepCount: document.getElementById('stepCount'),
  guideErrors: document.getElementById('guideErrors'),
  noteInput: document.getElementById('noteInput'),
  checklist: document.getElementById('checklist'),
  verifyBadge: document.getElementById('verifyBadge'),
  quizList: document.getElementById('quizList'),
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.activeDay, String(state.activeDay));
  localStorage.setItem(STORAGE_KEYS.activeTab, state.activeTab);
  localStorage.setItem(STORAGE_KEYS.stepState, JSON.stringify(state.stepState));
  localStorage.setItem(STORAGE_KEYS.checklistState, JSON.stringify(state.checklistState));
  localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(state.notes));
}

function clampInt(value, min, max) {
  if (Number.isNaN(value)) return min;
  return Math.max(min, Math.min(max, value));
}

function getDay(day) {
  return COURSE_DAYS[day - 1];
}

function getStepState(day) {
  const lesson = getDay(day);
  const current = state.stepState[day] || [];
  return lesson.steps.map((_, index) => Boolean(current[index]));
}

function setStepState(day, index, value) {
  const lesson = getDay(day);
  const next = lesson.steps.map((_, idx) => Boolean((state.stepState[day] || [])[idx]));
  next[index] = value;
  state.stepState[day] = next;
  saveState();
  renderAll();
}

function isDayDone(day) {
  const lesson = getDay(day);
  const steps = getStepState(day);
  return lesson.steps.length > 0 && steps.every(Boolean);
}

function matchesQuery(day, query) {
  if (!query) return true;
  const errorSet = ERROR_ATLAS.filter((item) => {
    const haystack = [item.key, item.title, item.cause, item.fix, ...item.tags].join(' ').toLowerCase();
    return haystack.includes(query);
  });

  const haystack = [
    day.title,
    day.goal,
    day.outcome,
    ...day.tags,
    ...day.steps,
    ...day.errors,
  ].join(' ').toLowerCase();
  return haystack.includes(query) || errorSet.length > 0;
}

function renderHeroStats() {
  const completedDays = COURSE_DAYS.filter((day) => isDayDone(day.day)).length;
  const checklistDone = state.checklistState.filter(Boolean).length;
  const currentWeek = getDay(state.activeDay).week;
  const totalCheckedSteps = COURSE_DAYS.reduce((sum, day) => sum + getStepState(day.day).filter(Boolean).length, 0);

  const stats = [
    { value: '30', label: '天课程' },
    { value: '5 分钟', label: '每天主线' },
    { value: `${completedDays}/30`, label: '已完成天数' },
    { value: `${checklistDone}/10`, label: '毕业条目' },
  ];

  refs.heroStats.innerHTML = stats.map((item) => `
    <div class="metric">
      <span class="value">${item.value}</span>
      <span class="label">${item.label}</span>
    </div>
  `).join('');

  refs.miniStats.innerHTML = [
    { value: `W${currentWeek}`, label: '当前阶段' },
    { value: `${totalCheckedSteps}`, label: '已勾步骤' },
    { value: `${COURSE_DAYS.filter((day) => matchesQuery(day, state.query)).length}`, label: '筛中天数' },
  ].map((item) => `
    <div class="mini">
      <span class="value">${item.value}</span>
      <span class="label">${item.label}</span>
    </div>
  `).join('');
}

function renderRail() {
  const filteredDays = COURSE_DAYS.filter((day) => matchesQuery(day, state.query));
  refs.matchCount.textContent = `${filteredDays.length} / 30`;

  refs.dayRail.innerHTML = filteredDays.map((day) => {
    const done = isDayDone(day.day);
    const active = day.day === state.activeDay;
    const match = matchesQuery(day, state.query);
    return `
      <button
        type="button"
        class="day-btn ${done ? 'done' : ''} ${active ? 'active' : ''} ${match ? 'match' : ''}"
        data-day="${day.day}"
        aria-pressed="${active ? 'true' : 'false'}"
      >
        <span class="num">D${String(day.day).padStart(2, '0')}</span>
        <span class="title">${day.title}</span>
      </button>
    `;
  }).join('');
}

function renderSpotlight() {
  const day = getDay(state.activeDay);
  const steps = getStepState(day.day);
  const doneCount = steps.filter(Boolean).length;
  const total = day.steps.length;
  const percent = total ? Math.round((doneCount / total) * 100) : 0;
  const note = state.notes[day.day] || '';

  refs.sidebarStatus.textContent = `DAY ${String(day.day).padStart(2, '0')}`;
  refs.spotlight.innerHTML = `
    <div class="spotlight-grid">
      <div>
        <p class="eyebrow">D${String(day.day).padStart(2, '0')} · 第 ${day.week} 周</p>
        <h2>${day.title}</h2>
        <p>${day.goal}</p>
        <div class="chip-row" style="margin-top: 12px;">
          <span class="chip good">${day.outcome}</span>
          <span class="chip">${doneCount}/${total} 步完成</span>
          <span class="chip warn">${percent}%</span>
        </div>
      </div>
      <div class="spotlight-meta">
        <div class="progress-bar">
          <div class="progress-line" aria-hidden="true"><span style="width:${percent}%"></span></div>
          <div class="progress-meta">
            <span>当日进度</span>
            <span>${doneCount}/${total}</span>
          </div>
        </div>
        <div class="chip-row">
          ${day.tags.map((tag) => `<span class="chip">${tag}</span>`).join('')}
          ${isDayDone(day.day) ? '<span class="chip good">已完成</span>' : '<span class="chip warn">待完成</span>'}
        </div>
        <div class="ghost-row">
          <button class="ghost-btn" type="button" data-action="prev-day">← 上一天</button>
          <button class="ghost-btn" type="button" data-action="next-day">下一天 →</button>
        </div>
        <div class="empty" style="margin-top: 4px;">
          <strong>笔记预览：</strong>${note ? note : '还没有写笔记，今天做完后补一句最容易卡住的地方。'}
        </div>
      </div>
    </div>
  `;
}

function renderCalendarPanel() {
  const day = getDay(state.activeDay);
  const weekDays = COURSE_DAYS.filter((item) => item.week === day.week);

  refs.calendarTitle.textContent = `第 ${day.day} 天 · ${day.title}`;
  refs.calendarBadge.textContent = `第 ${day.week} 周`;
  refs.calendarCopy.textContent = `${day.goal}。今天只做 5 分钟，把动作拆到最小，然后让程序真的跑起来。`;

  refs.weekStrip.innerHTML = weekDays.map((item) => `
    <div class="week-card">
      <strong>D${String(item.day).padStart(2, '0')}</strong>
      <p>${item.title}</p>
    </div>
  `).join('');

  refs.calendarMatrix.innerHTML = COURSE_DAYS.map((item) => {
    const done = isDayDone(item.day);
    const active = item.day === state.activeDay;
    const match = matchesQuery(item, state.query);
    return `
      <button
        type="button"
        class="day-btn ${done ? 'done' : ''} ${active ? 'active' : ''} ${match ? 'match' : ''}"
        data-day="${item.day}"
        aria-pressed="${active ? 'true' : 'false'}"
      >
        <span class="num">D${String(item.day).padStart(2, '0')}</span>
        <span class="title">${item.title}</span>
      </button>
    `;
  }).join('');
}

function renderGuidePanel() {
  const day = getDay(state.activeDay);
  const steps = getStepState(day.day);
  const doneCount = steps.filter(Boolean).length;

  refs.guideTitle.textContent = `第 ${day.day} 天的极简教案`;
  refs.guideCopy.textContent = `${day.goal}。把这一天当成一个 5 分钟任务，而不是一节长课。`;
  refs.stepCount.textContent = `${doneCount} / ${day.steps.length}`;

  refs.stepList.innerHTML = day.steps.map((step, index) => `
    <div class="step-item">
      <input
        type="checkbox"
        id="step-${day.day}-${index}"
        ${steps[index] ? 'checked' : ''}
        data-step-index="${index}"
      >
      <label for="step-${day.day}-${index}">
        <span class="title">步骤 ${index + 1}</span>
        <span class="sub">${step}</span>
      </label>
    </div>
  `).join('');

  const matchingErrors = ERROR_ATLAS.filter((item) => {
    const haystack = [item.key, item.title, item.cause, item.fix, ...item.tags].join(' ').toLowerCase();
    return !state.query || haystack.includes(state.query);
  });

  const errorCards = matchingErrors.length > 0 ? matchingErrors : day.errors.map((error, index) => ({
    key: `day-${day.day}-${index}`,
    title: error,
    cause: '这是当天最可能撞上的翻车点。',
    fix: '先按最小动作排查。',
    tags: ['当天排查'],
  }));

  refs.guideErrors.innerHTML = errorCards.map((item) => `
    <div class="error-card">
      <h5>${item.title}</h5>
      <p>${item.cause}</p>
      <div class="tag-row">
        ${item.tags.map((tag) => `<span class="pill">${tag}</span>`).join('')}
      </div>
      <p style="margin-top: 10px;">${item.fix}</p>
    </div>
  `).join('');

  refs.noteInput.value = state.notes[day.day] || '';
}

function renderVerifyPanel() {
  const doneCount = state.checklistState.filter(Boolean).length;
  refs.verifyBadge.textContent = `${doneCount} / ${CHECKLIST.length}`;

  refs.checklist.innerHTML = CHECKLIST.map((item, index) => `
    <div class="check-card">
      <div class="step-item" style="padding: 0; border: 0; background: transparent;">
        <input
          type="checkbox"
          id="check-${index}"
          ${state.checklistState[index] ? 'checked' : ''}
          data-check-index="${index}"
        >
        <label for="check-${index}">
          <span class="title">${item.title}</span>
          <span class="sub">${item.sub}</span>
          <span class="pill">${item.proof}</span>
        </label>
      </div>
    </div>
  `).join('');

  refs.quizList.innerHTML = QUIZ.map((question, index) => `
    <div class="quiz-item">
      <input type="checkbox" id="quiz-${index}" disabled ${state.checklistState[index] ? 'checked' : ''}>
      <label for="quiz-${index}">
        <span class="title">${question}</span>
        <span class="sub">能回答出来，说明你不只是看过，而是真的会用了。</span>
      </label>
    </div>
  `).join('');
}

function renderTabs() {
  refs.tabs.forEach((tab) => {
    const active = tab.dataset.tab === state.activeTab;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  Object.entries(refs.panels).forEach(([name, panel]) => {
    const active = name === state.activeTab;
    panel.classList.toggle('active', active);
    panel.hidden = !active;
  });
}

function renderAll() {
  renderHeroStats();
  renderRail();
  renderSpotlight();
  renderCalendarPanel();
  renderGuidePanel();
  renderVerifyPanel();
  renderTabs();
  saveState();
}

function setActiveDay(day) {
  state.activeDay = clampInt(day, 1, COURSE_DAYS.length);
  saveState();
  renderAll();
}

function setActiveTab(tab) {
  state.activeTab = tab;
  saveState();
  renderAll();
}

function toggleCurrentDay() {
  const lesson = getDay(state.activeDay);
  const current = getStepState(lesson.day);
  const next = current.every(Boolean) ? current.map(() => false) : current.map(() => true);
  state.stepState[lesson.day] = next;
  saveState();
  renderAll();
}

function resetState() {
  const ok = confirm('要清空本地学习进度吗？这会重置已完成步骤、笔记和验收勾选。');
  if (!ok) return;
  localStorage.removeItem(STORAGE_KEYS.activeDay);
  localStorage.removeItem(STORAGE_KEYS.activeTab);
  localStorage.removeItem(STORAGE_KEYS.stepState);
  localStorage.removeItem(STORAGE_KEYS.checklistState);
  localStorage.removeItem(STORAGE_KEYS.notes);
  state.activeDay = 1;
  state.activeTab = 'calendar';
  state.query = '';
  state.stepState = {};
  state.checklistState = Array(CHECKLIST.length).fill(false);
  state.notes = {};
  refs.searchInput.value = '';
  renderAll();
}

function resumeLast() {
  const lastDay = clampInt(Number(localStorage.getItem(STORAGE_KEYS.activeDay) || state.activeDay), 1, COURSE_DAYS.length);
  const lastTab = localStorage.getItem(STORAGE_KEYS.activeTab) || state.activeTab;
  state.activeDay = lastDay;
  state.activeTab = lastTab;
  renderAll();
}

function updateQuery(value) {
  state.query = value.trim().toLowerCase();
  renderAll();
}

function bindEvents() {
  document.addEventListener('click', (event) => {
    const dayButton = event.target.closest('[data-day]');
    if (dayButton) {
      setActiveDay(Number(dayButton.dataset.day));
      return;
    }

    const tabButton = event.target.closest('[data-tab]');
    if (tabButton) {
      setActiveTab(tabButton.dataset.tab);
      return;
    }

    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'resume') {
      resumeLast();
      return;
    }
    if (action === 'reset') {
      resetState();
      return;
    }
    if (action === 'toggle-day') {
      toggleCurrentDay();
      return;
    }
    if (action === 'prev-day') {
      setActiveDay(Math.max(1, state.activeDay - 1));
      return;
    }
    if (action === 'next-day') {
      setActiveDay(Math.min(COURSE_DAYS.length, state.activeDay + 1));
    }
  });

  document.addEventListener('change', (event) => {
    const stepIndex = event.target.dataset.stepIndex;
    const checkIndex = event.target.dataset.checkIndex;

    if (stepIndex !== undefined) {
      setStepState(state.activeDay, Number(stepIndex), event.target.checked);
      return;
    }

    if (checkIndex !== undefined) {
      state.checklistState[Number(checkIndex)] = event.target.checked;
      saveState();
      renderAll();
    }
  });

  refs.searchInput.addEventListener('input', (event) => {
    updateQuery(event.target.value);
  });

  refs.noteInput.addEventListener('input', (event) => {
    state.notes[state.activeDay] = event.target.value;
    saveState();
    renderSpotlight();
  });

  document.addEventListener('keydown', (event) => {
    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
    if (event.key === 'ArrowLeft') {
      setActiveDay(Math.max(1, state.activeDay - 1));
    }
    if (event.key === 'ArrowRight') {
      setActiveDay(Math.min(COURSE_DAYS.length, state.activeDay + 1));
    }
  });

  window.addEventListener('hashchange', () => {
    const hash = location.hash.replace('#', '');
    if (/^d(\d{1,2})$/.test(hash)) {
      const day = Number(hash.slice(1));
      setActiveDay(clampInt(day, 1, COURSE_DAYS.length));
    }
    if (hash === 'guide' || hash === 'verify' || hash === 'calendar') {
      setActiveTab(hash);
    }
  });
}

function syncFromHash() {
  const hash = location.hash.replace('#', '');
  if (/^d(\d{1,2})$/.test(hash)) {
    state.activeDay = clampInt(Number(hash.slice(1)), 1, COURSE_DAYS.length);
  } else if (hash === 'guide' || hash === 'verify' || hash === 'calendar') {
    state.activeTab = hash;
  }
}

function updateHash() {
  const hash = state.activeTab === 'calendar'
    ? `#d${state.activeDay}`
    : `#d${state.activeDay}-${state.activeTab}`;
  if (location.hash !== hash) {
    history.replaceState(null, '', hash);
  }
}

syncFromHash();
bindEvents();
renderAll();
updateHash();
