/* ============================================================
   陈文相 · 学期作品集  —  数据文件
   所有作品信息、分类、媒体路径集中在此，便于后续增改
   ============================================================ */

const M = 'media/';

const CATEGORIES = [
  { id: 'all',        name: '全部作品',   en: 'All Works',        color: '#c9a227' },
  { id: 'final',      name: '期末作业',   en: 'Final Project',    color: '#c9a227' },
  { id: 'aigc',       name: 'AIGC 作品',  en: 'AIGC Creation',    color: '#7d8ca3' },
  { id: 'practice',   name: '综合实践',   en: 'Practice',         color: '#a8743c' },
  { id: 'innovation', name: '创新创意',   en: 'Innovation',       color: '#5c8a6b' },
  { id: 'daily',      name: '平时作业',   en: 'Coursework',       color: '#8a6e9e' },
];

const WORKS = [
  /* ---------- 期末作业 ---------- */
  {
    id: 'jileng',
    title: '寂陵秋雨',
    subtitle: '西魏文皇后乙弗氏传 · 麦积山石窟往事',
    category: 'final',
    featured: true,
    year: '2026',
    type: 'AIGC 历史剧情短片 / 文旅 IP',
    duration: '6′55″',
    role: '导演 · 主要创作者',
    team: '潇湘街小组（与汪笑扬合作）',
    award: '第十六届甘肃文旅 IP 大赛校赛二等奖 · 华灿奖两岸新锐设计竞赛校赛二等奖',
    cover: M + 'covers/final_jileng.jpg',
    poster: M + 'images/final_jileng_poster.jpg',
    video: M + 'videos/final_jileng.mp4',
    tags: ['AIGC', '历史剧情', '文旅 IP', '麦积山', '九幕叙事'],
    summary: '以雨为唯一叙事标点，讲述西魏文皇后乙弗氏从册封、废后到赐死麦积山的一生。全片 71 个镜头、九幕结构，情绪曲线呈「暖→冷→暖」的起伏。',
    detail: [
      '选题源自甘肃天水麦积山石窟的真实历史遗存：第 43 窟是乙弗氏的寂陵，第 44 窟那尊被称作「东方蒙娜丽莎」的泥塑佛像，相传为其子依母亲容貌所塑。团队以《魏书》《北史》中约四百字记载为叙事种子，确立「一人一山一雨」的沉浸叙事方向。',
      '核心理念是——让石窟会讲故事，让秋雨成为记忆。全片提炼乙弗氏「节俭、慈悲、成全、守护」四重人格，首尾两镜以第 44 窟佛像形成同轴闭合，构成「望佛—回望」的结构回环。',
      '制作上自主设计「角色定妆→空景氛围图→5 秒试片→锁定模板→按幕批量生成→10 秒重场精修→补拍 B-roll→合成调色」八步流程，以三锚点固定角色一致性，三套影调 LUT 统一色温，确立「几乎不用配乐、雨声即配乐」的声音方案。同步完成同名文旅 IP 的一体化开发方案。'
    ],
    gallery: [M + 'images/final_jileng_poster.jpg'],
    docs: [
      { name: '作品设计说明', file: M + 'docs/final_jileng_design.pdf' },
      { name: '作品阐述', file: M + 'docs/final_jileng_statement.docx' },
      { name: '可灵视频提示词手册', file: M + 'docs/final_jileng_prompts.docx' },
      { name: '人工智能工具使用情况说明', file: M + 'docs/final_jileng_ai.docx' },
    ],
  },

  /* ---------- AIGC 作品 ---------- */
  {
    id: 'yunshen',
    title: '云深不知处',
    subtitle: '只在此山中，云深不知处',
    category: 'aigc',
    featured: true,
    year: '2026',
    type: 'AIGC 仙侠视觉短片',
    duration: '24.77″',
    role: '独立创作者（选题·分镜·生成·剪辑调色）',
    team: '「蚊香」制作组（创作者 × AIGC 工具协同）',
    award: '课程作品，保留「视频由 AI 生成」标识，符合学术诚信规范',
    cover: M + 'covers/aigc_yunshen.jpg',
    video: M + 'videos/aigc_yunshen.mp4',
    tags: ['AIGC', '仙侠东方美学', '七镜结构', '视觉诗', '云海仙宫'],
    summary: '取材唐代贾岛《寻隐者不遇》的千古意境，以云海仙宫为视觉母题，将凤纹浮雕、悬鼎光瀑、鎏金楼阁重组为一支 24 秒的东方影像诗。',
    detail: [
      '影片以一位身着朱红鎏金广袖汉服的古典女子为主角，从云台遥望仙宫起势，经凤浮雕立面推进、彩羽凤凰掠过、橙裙飞掠、凤翼舒展、悬鼎光瀑与神女转身，最终跃至凤纹高阁。全片无对白，以画面节奏与光影变化推进情绪。',
      '七镜结构借鉴传统绘画的「移步换景」：起（云台远望）—承（浮雕推进）—转（凤凰掠空 / 凤翼舒展 / 橙裙飞掠）—合（悬鼎光瀑 / 跃至高阁）。色彩以鎏金暖色为主体、云海青瓦作冷色对冲，让每一帧都具备壁纸级的构图完整性。',
      '制作链路：LibTV 文生 / 图生视频生成初稿，Lib Image 2.5 Pro 统一角色定妆与美术风格，剪映节点式素材管理，WorkBuddy 完成精细剪辑。转场点经 v1（14.5 秒）到定稿 v2（13.5 秒）迭代，以「红衣女子背影」对齐主体，配 1 秒叠化衔接自然。'
    ],
    gallery: [M + 'images/aigc_still1.jpg', M + 'images/aigc_still2.jpg', M + 'images/aigc_still3.jpg'],
    docs: [
      { name: '作品设计说明', file: M + 'docs/aigc_design.pdf' },
    ],
  },

  /* ---------- 综合实践 ---------- */
  {
    id: 'wanxiang',
    title: '苏州 · 万象',
    subtitle: '千年江南 · 万象苏州',
    category: 'practice',
    featured: true,
    year: '2026',
    type: '城市形象宣传片',
    duration: '2′01″',
    role: '独立创作（策划·剪辑·调色）',
    team: '陈文相',
    award: '综合实践作品 · 960×400 宽银幕 / 24fps',
    cover: M + 'covers/practice_wanxiang.jpg',
    video: M + 'videos/practice_wanxiang.mp4',
    tags: ['城市宣传片', '航拍延时', '宽银幕', '色彩叙事'],
    summary: '以「一天的流转」为叙事主线，从破晓到深夜依次铺陈四个段落，在两分钟内勾勒出一座既古老又年轻的江南名城。',
    detail: [
      '「万象」取「包罗万象、气象万千」之意，既指苏州千年积淀的万千气象，也指古典底蕴与现代活力交织的多元面貌。创作意图不在罗列地标，而在捕捉一种「气质」——晨光里的从容、园林中的雅致、戏曲里的婉转、高楼间的昂扬、夜色下的璀璨。',
      '结构分四段：序章·破晓（日出湖面、高空古城）、第一章·千年古韵（古塔、园林、摇橹、昆曲）、第二章·时代新声（跨湖大桥、现代建筑、天际线）、尾声·华灯万象（夜景航拍、题字收束）。',
      '以航拍与延时为主，圆窗门洞「框景」构图赋予园林式层次。色彩由暖金晨光→红枫青绿→清透冷调→绚烂霓虹，形成「暖→冷→绚」的情绪线索；剪辑遵循「舒缓—渐进—密集—收束」的节奏曲线。'
    ],
    gallery: [
      M + 'images/practice_still01.jpg', M + 'images/practice_still02.jpg', M + 'images/practice_still03.jpg',
      M + 'images/practice_still04.jpg', M + 'images/practice_still05.jpg', M + 'images/practice_still06.jpg',
      M + 'images/practice_still07.jpg', M + 'images/practice_still08.jpg', M + 'images/practice_still09.jpg',
      M + 'images/practice_still10.jpg',
    ],
    docs: [
      { name: '《万象》创作说明', file: M + 'docs/practice_notes.docx' },
      { name: '工作流文件包', file: M + 'docs/practice_workflow.zip' },
    ],
  },

  /* ---------- 创新创意 ---------- */
  {
    id: 'fulu',
    title: '福禄同源',
    subtitle: '兰州刻葫芦 IP 形象设计',
    category: 'innovation',
    featured: true,
    year: '2026',
    type: '非遗 IP 形象设计 / 竞赛作品',
    duration: '系列设计',
    role: '视觉呈现与展示物料（主视觉·三视图·周边·动态探索）',
    team: '必有我师小组（丁孝妍、张文杰、赵峥、陈文相）',
    award: '2026 两岸新锐设计竞赛 · 华灿奖 IP 形象设计方向参赛作品',
    cover: M + 'images/innov_char_01.jpg',
    video: null,
    tags: ['IP 设计', '非遗', '兰州刻葫芦', '一瓜两枝', '华灿奖'],
    summary: '以兰州刻葫芦非遗技艺为母题的双角色 IP 系统，采用「一瓜两枝」结构，设「中国台湾」与「兰州刻葫芦」两位对应角色，隐喻「福禄同源、两岸一家」。',
    detail: [
      '创作采用「文化考据先行、设计转译后置」策略：先以权威文献厘清兰州刻葫芦「溯源魏晋、兴于明清、盛于清末民初」的历史脉络与非遗身份（项目代码 Ⅷ-6，2006 年列入甘肃省首批省级非遗名录），再提炼可视觉化的设计要素。',
      '两位角色构成「未雕 × 已雕」的色彩互文：台湾角色以青绿团髻、双麻花辫呼应宝岛山林与青皮葫芦，绿白金配色；兰州角色以微雕葫芦帽呈现「方寸之间展现乾坤万物」，土黄赭石配色。所有角色手中的葫芦皆可互相拼接、合为一体。',
      '已延展出帆布袋、潮玩手办、钥匙扣、眼罩等周边品类，验证「福禄」IP 从形象到产品的转化路径。团队分工：丁孝妍（创意策划）、张文杰（视觉设计）、赵峥（调研文案）、陈文相（视觉呈现与展示物料）。'
    ],
    galleryGroups: [
      { label: '形象与动作', files: [M + 'images/innov_char_01.jpg', M + 'images/innov_char_02.jpg', M + 'images/innov_char_03.jpg', M + 'images/innov_char_04.jpg', M + 'images/innov_char_05.jpg', M + 'images/innov_char_06.jpg', M + 'images/innov_char_07.jpg', M + 'images/innov_char_08.jpg', M + 'images/innov_char_09.jpg', M + 'images/innov_char_10.jpg', M + 'images/innov_char_11.jpg', M + 'images/innov_char_12.jpg'] },
      { label: '三视图', files: [M + 'images/innov_3v_01.jpg', M + 'images/innov_3v_02.jpg', M + 'images/innov_3v_03.jpg', M + 'images/innov_3v_04.jpg', M + 'images/innov_3v_05.jpg', M + 'images/innov_3v_06.jpg', M + 'images/innov_3v_07.jpg'] },
      { label: '衍生周边', files: [M + 'images/innov_merch_01.jpg', M + 'images/innov_merch_02.jpg', M + 'images/innov_merch_03.jpg', M + 'images/innov_merch_04.jpg', M + 'images/innov_merch_05.jpg', M + 'images/innov_merch_06.jpg', M + 'images/innov_merch_07.jpg', M + 'images/innov_merch_08.jpg', M + 'images/innov_merch_09.jpg', M + 'images/innov_merch_10.jpg'] },
    ],
    gallery: [],
    docs: [
      { name: '作品说明书', file: M + 'docs/innov_book.docx' },
      { name: '调查报告', file: M + 'docs/innov_report.pdf' },
    ],
  },

  /* ---------- 平时作业 ---------- */
  {
    id: 'shuangxue', title: '霜雪千年', subtitle: '洛天依 × 乐正绫 · 完整成片',
    category: 'daily', year: '2026', type: 'MV / 剪辑调色', duration: '38″',
    role: '独立创作', team: '陈文相', award: '',
    cover: M + 'covers/daily_shuangxue.jpg', video: M + 'videos/daily_shuangxue.mp4',
    tags: ['MV', '同人', '调色', '1080P'],
    summary: '新海诚风格的《霜雪千年》同人 MV 完整成片，分段生成素材经剪辑调色合成。',
    detail: ['分镜脚本自主撰写，画面经 AI 分段生成后统一剪辑、调色与输出，探索动画 MV 的镜头节奏与情绪表达。'],
    gallery: [], docs: [],
  },
  {
    id: 'bookrec', title: '书籍荐读栏目', subtitle: '策划书 + 荐读成片',
    category: 'daily', year: '2026', type: '新媒体策划 / 栏目设计', duration: '栏目方案',
    role: '独立策划', team: '陈文相', award: '',
    cover: M + 'covers/daily_bookrec.jpg', video: M + 'videos/daily_bookrec.mp4',
    tags: ['新媒体', '内容策划', '栏目运营', '荐书'],
    summary: '从定位到落地的新媒体读书荐读栏目方案，主张「场景化荐书 + 深度解读」，含七大内容板块与完整运营 SOP。',
    detail: ['栏目定位「为处境荐书，而非为分类荐书」「一本书只讲一个点」「真实立场优先」。含受众画像、七大常设板块、每周四更排期、推文标准结构、视觉规范、生产流程、数据评估与三阶段发展规划，配套标题公式与发布前检查清单，可直接落地执行。'],
    gallery: [], docs: [{ name: '书籍荐读栏目策划书', file: M + 'docs/daily_bookrec_plan.docx' }],
  },
  {
    id: 'suzhou', title: '这里是苏州', subtitle: '城市人文短片',
    category: 'daily', year: '2026', type: '人文短片 / 剪辑', duration: '短片',
    role: '独立创作', team: '陈文相', award: '',
    cover: M + 'covers/daily_suzhou.jpg', video: M + 'videos/daily_suzhou.mp4',
    tags: ['城市人文', '剪辑', '江南'],
    summary: '以苏州为对象的人文短片练习，用镜头捕捉城市的古典气韵与生活质感。', detail: [], gallery: [], docs: [],
  },
  {
    id: 'guide', title: '节目导视系列', subtitle: '导视一 / 二 / 三 / 四',
    category: 'daily', year: '2026', type: '节目包装 / 导视设计', duration: '四则',
    role: '独立创作', team: '陈文相', award: '',
    cover: M + 'covers/daily_guide1.jpg',
    videos: [
      { label: '节目导视', file: M + 'videos/daily_guide1.mp4' },
      { label: '节目导视二', file: M + 'videos/daily_guide2.mp4' },
      { label: '节目导视三', file: M + 'videos/daily_guide3.mp4' },
      { label: '节目导视四', file: M + 'videos/daily_guide4.mp4' },
    ],
    tags: ['节目包装', '导视', '动态图形'],
    summary: '四则节目导视设计练习，训练信息层级、节奏与视觉风格的统一。', detail: [], gallery: [], docs: [],
  },
  {
    id: 'subtitle', title: '字幕条设计', subtitle: '字幕条 + 优质字幕条',
    category: 'daily', year: '2026', type: '栏目包装 / 动态图形', duration: '两则',
    role: '独立创作', team: '陈文相', award: '',
    cover: M + 'covers/daily_qualitysub.jpg',
    videos: [
      { label: '优质字幕条', file: M + 'videos/daily_qualitysub.mp4' },
      { label: '字幕条', file: M + 'videos/daily_subtitle.mp4' },
    ],
    tags: ['字幕条', '栏目包装', '动效'],
    summary: '书籍荐读栏目的字幕条与优质字幕条设计，训练信息动效与栏目视觉识别。',
    detail: [],
    gallery: [M + 'images/daily_qualitysub_cover.jpg', M + 'images/daily_cover.jpg'],
    docs: [],
  },
  {
    id: 'multiimg', title: '多图位移', subtitle: '多图层运动练习',
    category: 'daily', year: '2026', type: '特效练习 / 图层动画', duration: '练习',
    role: '独立创作', team: '陈文相', award: '',
    cover: M + 'covers/daily_multiimg.jpg', video: M + 'videos/daily_multiimg.mp4',
    tags: ['图层动画', '特效', '转场'],
    summary: '多图位移效果练习，探索图层叠化与空间纵深的运动表达。', detail: [],
    gallery: [M + 'images/daily_multiimg_cover.jpg'], docs: [],
  },
  {
    id: 'scroll', title: '画轴展开', subtitle: '画轴展开转场',
    category: 'daily', year: '2026', type: '特效练习 / 转场', duration: '练习',
    role: '独立创作', team: '陈文相', award: '',
    cover: M + 'covers/daily_scroll.jpg', video: M + 'videos/daily_scroll.mp4',
    tags: ['转场', '中国风', '特效'],
    summary: '画轴展开式转场练习，以传统画卷展开的意象完成画面衔接。', detail: [], gallery: [], docs: [],
  },
  {
    id: 'font', title: '字体与文案制作', subtitle: '字体设计 + 文案制作',
    category: 'daily', year: '2026', type: '字体动效 / 文案', duration: '两则',
    role: '独立创作', team: '陈文相', award: '',
    cover: M + 'covers/daily_font.jpg',
    videos: [
      { label: '字体', file: M + 'videos/daily_font.mp4' },
      { label: '文案制作', file: M + 'videos/daily_copywriting.mp4' },
    ],
    tags: ['字体动效', '文案', '排版'],
    summary: '字体动效与文案制作两项基础练习，训练文字的视觉表现与节奏。', detail: [],
    gallery: [M + 'images/daily_mubu.jpg'], docs: [],
  },
  {
    id: 'pianwei', title: '片头合集', subtitle: '田间书声 + 书记荐读',
    category: 'daily', year: '2026', type: '片头设计 / 栏目包装', duration: '两则',
    role: '独立创作', team: '陈文相', award: '',
    cover: M + 'covers/daily_field.jpg',
    videos: [
      { label: '田间书声 · 片头', file: M + 'videos/daily_field.mp4' },
      { label: '书记荐读 · 片头', file: M + 'videos/daily_secretary.mp4' },
    ],
    tags: ['片头', '栏目包装', '书香'],
    summary: '「田间书声」与「书记荐读」两个荐读类片头设计，建立栏目开场的视觉基调。', detail: [], gallery: [], docs: [],
  },
  {
    id: 'yuedu', title: '悦读荐书', subtitle: '《十月的阳光》',
    category: 'daily', year: '2026', type: '荐读短片 / 剪辑', duration: '短片',
    role: '独立创作', team: '陈文相', award: '',
    cover: M + 'covers/daily_yuedu.jpg', video: M + 'videos/daily_yuedu.mp4',
    tags: ['荐书', '剪辑', '有声'],
    summary: '《十月的阳光》荐读短片，以影像配合文字完成书籍推荐。', detail: [], gallery: [], docs: [],
  },
  {
    id: 'mix', title: '平时作业混剪', subtitle: '学期练习作品合集',
    category: 'daily', year: '2026', type: '混剪 / 学期回顾', duration: '合集',
    role: '独立创作', team: '陈文相', award: '',
    cover: M + 'covers/daily_mix.jpg', video: M + 'videos/daily_mix.mp4',
    tags: ['混剪', '作品合集', '回顾'],
    summary: '将本学期各项练习片段整合为一支混剪，呈现一学期的技能积累与创作轨迹。', detail: [], gallery: [], docs: [],
  },
];
