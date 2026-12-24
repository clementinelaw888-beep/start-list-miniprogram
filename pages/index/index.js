// Start List · 原来我做了这么多（v2）
// 由 Google AI Studio 导出的单文件 HTML (ai_studio_code.html) 移植为微信小程序页面
const svgAssets = require('../../assets/svg-assets.js');

const STORAGE_KEY = 'start_list_journal_v2';

// 首次打开内置的 5 条真实感示例纸条（展示两大类及行动双状态）
const INITIAL_EXAMPLES = [
  {
    id: 'ex-1',
    type: 'action',
    actionState: 'started',
    text: '把拖了三天的 PPT 文件新建并命名好了，虽然第一页还是空的，但终于打开了它。',
    timeLabel: '今天 09:40',
    isExample: true
  },
  {
    id: 'ex-2',
    type: 'moment',
    text: '看到了一处很舒服的天气或光影：十点半的太阳斜斜照在桌角的水杯上，晃出了一圈小彩虹。',
    timeLabel: '今天 10:35',
    isExample: true
  },
  {
    id: 'ex-3',
    type: 'action',
    actionState: 'done',
    text: '回复完那条让我一直心里发毛的工作消息，顺手去倒了一杯温水喝完。',
    timeLabel: '今天 14:15',
    isExample: true
  },
  {
    id: 'ex-4',
    type: 'action',
    actionState: 'started',
    text: '换上了运动鞋走到楼下散步，没有定一定要走多少步，先吹吹风再说。',
    timeLabel: '今天 16:20',
    isExample: true
  },
  {
    id: 'ex-5',
    type: 'moment',
    text: '吃到/喝到了很棒的东西：点了一杯半糖去冰的桂花乌龙，第一口很香。',
    timeLabel: '今天 17:50',
    isExample: true
  }
];

// 内置 10 条陌生人明信片
const STRANGER_POSTCARDS = [
  { text: '下班路上看到一朵长得很像小狗的云，在斑马线多看了三秒。', region: '成都', nickname: '某只慢吞吞', wish: '希望你今天也有抬头看看天呀。' },
  { text: '楼下便利店的关东煮刚出锅，萝卜吸饱了汤汁，捧在手里暖乎乎的。', region: '杭州', nickname: '熬夜的小土豆', wish: '天气微凉，记得吃点热乎的照顾自己。' },
  { text: '耳机里随机到了高中最爱的那首歌，风吹过来的时候突然没那么焦虑了。', region: '广州', nickname: '散步爱好者', wish: '允许自己慢半拍也没关系的，祝你今晚好眠。' },
  { text: '外卖小哥把热汤的盖子多缠了一圈保鲜膜，还用圆珠笔画了个小笑脸。', region: '上海', nickname: '一位路人', wish: '愿你今天也能撞见一点意料之外的小善意。' },
  { text: '把堆在椅子上的衣服叠好放进衣柜，房间一下亮堂了好多。', region: '青岛', nickname: '海边吹风的猫', wish: '哪怕只整理好一个角落，也是很棒的开始呀！' },
  { text: '本来以为弄丢的地铁卡，在换季外套口袋里安静地躺着。', region: '南京', nickname: '梧桐树下', wish: '没关系，很多你以为丢掉的勇气也在等你找回来。' },
  { text: '下午四点阳光刚好的时候，趴在窗台发了五分钟的呆，什么都没想。', region: '厦门', nickname: '橘子汽水', wish: '发呆不是浪费时间，是在给大脑放假呀。' },
  { text: '小区花坛里那只总躲着人的三花猫，今天主动过来蹭了蹭我的鞋尖。', region: '武汉', nickname: '不赶时间的人', wish: '祝你今天也有一只毛茸茸的好运靠近你。' },
  { text: '泡了一杯陈皮普洱，看着茶叶在热水里慢慢舒展开，心情也跟着松了一点。', region: '昆明', nickname: '晒太阳的蕨类', wish: '慢一点泡开，没必要一口气做好所有事。' },
  { text: '去超市刚好赶上刚出炉的菠萝包，外皮酥酥脆脆的。', region: '深圳', nickname: '加班后逛超市', wish: '辛苦啦，今天也值得一块香喷喷的小面包。' }
];

// 5 个贴纸灵感标签的前缀
const PREFIXES = [
  '吃到/喝到了很棒的东西：',
  '看到了一处很舒服的天气或光影：',
  '遇到一只可爱的小动物或植物：',
  '被一个小小的善意暖到了：',
  '听到了一段很喜欢的歌或声音：'
];

const CHIPS = [
  { emoji: '☕', label: '好吃的', prefix: PREFIXES[0] },
  { emoji: '🌤️', label: '天气光影', prefix: PREFIXES[1] },
  { emoji: '🐾', label: '动植物', prefix: PREFIXES[2] },
  { emoji: '💛', label: '被善待', prefix: PREFIXES[3] },
  { emoji: '🎵', label: '歌与声音', prefix: PREFIXES[4] }
];

const PLACEHOLDER_ACTION_STARTED = '哪怕只是打开了文档、换好了鞋，终于迈出第一步……';
const PLACEHOLDER_ACTION_DONE = '做完了一件具体的事，哪怕只是倒了杯水、发了条消息……';
const PLACEHOLDER_MOMENT = '点上方贴纸找找灵感，或直接写下今天接住的小美好……';
const WHISPER_DEFAULT = '写几个字就好，哪怕只是迈出了很小的一步～';

// SVG 以 base64 data URI 背景图呈现（小程序 WXML 不能写内联 <svg>）
function bgStyle(b64) {
  return 'background-image:url(data:image/svg+xml;base64,' + b64 + ');background-size:contain;background-repeat:no-repeat;background-position:center;';
}

function animalStyle(archetype, variant) {
  const v = ((variant || 0) % 3 + 3) % 3;
  const b64 = svgAssets[archetype + '_' + v] || svgAssets.cat_0;
  return bgStyle(b64);
}

// 纸条卡片左上角的小贴纸与文案
function stickerOf(item) {
  if (item.type === 'action') {
    return item.actionState === 'done' ? '✅' : '🌱';
  }
  const t = item.text || '';
  if (t.indexOf('吃') >= 0 || t.indexOf('喝') >= 0 || t.indexOf('茶') >= 0 || t.indexOf('咖啡') >= 0) return '☕';
  if (t.indexOf('天气') >= 0 || t.indexOf('光') >= 0 || t.indexOf('太阳') >= 0 || t.indexOf('云') >= 0) return '🌤️';
  if (t.indexOf('动物') >= 0 || t.indexOf('植物') >= 0 || t.indexOf('猫') >= 0 || t.indexOf('叶') >= 0) return '🐾';
  if (t.indexOf('善意') >= 0 || t.indexOf('暖') >= 0) return '💛';
  if (t.indexOf('歌') >= 0 || t.indexOf('声音') >= 0) return '🎵';
  return '✨';
}

function typeLabelOf(item) {
  if (item.type === 'action') {
    return item.actionState === 'done' ? '做完啦' : '动起来了';
  }
  return '美好的小瞬间';
}

function extractKeyword(text) {
  let cleaned = (text || '').trim();
  for (let i = 0; i < PREFIXES.length; i++) {
    const p = PREFIXES[i];
    if (cleaned.indexOf(p) === 0) {
      cleaned = cleaned.slice(p.length).trim();
      break;
    }
  }
  cleaned = cleaned.replace(/^[，。！？：:,.!?\s]+|[，。！？：:,.!?\s]+$/g, '');
  if (!cleaned) return '这件小事';
  return cleaned.length > 14 ? cleaned.slice(0, 14) + '…' : cleaned;
}

function formatTimeNow() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return '今天 ' + hh + ':' + mm;
}

/**
 * MBTI 式孵蛋结算规则（v2）：
 * 只按 unsettledFeed（上次破壳后的未结算记录）计算；
 * 类型标签优先级 > 关键词（不把“打开窗帘”之类误判成工作）。
 */
function computeMbtiHatch(state, items) {
  const actionItems = items.filter(i => i.type === 'action');
  const momentItems = items.filter(i => i.type === 'moment');
  const startedCnt = actionItems.filter(i => i.actionState === 'started').length;
  const doneCnt = actionItems.filter(i => i.actionState === 'done').length;
  const exchangeCnt = items.filter(i => i.exchanged).length;
  const combinedText = items.map(i => i.text).join(' ');

  const snippet = extractKeyword((items[items.length - 1] || {}).text || '这件小事');

  // 维度 3：X（愿意交换）/ I（独自收藏）
  if (exchangeCnt > 0) {
    const repeatCount = state.creatures.filter(c => c.archetype === 'duck').length;
    const comments = [
      '我捧着书和信封从云朵里醒来啦～看到你记下「' + snippet + '」还愿意把小美好寄给陌生人，温柔总是会悄悄回流到你身边的。',
      '我又乘着云朵飞回来啦！你第 ' + (repeatCount + 1) + ' 次选择把「' + snippet + '」的暖意分享出去，真是个让人安心的温柔生活家。',
      '云朵上的信箱又满啦～谢谢你一直在把「' + snippet + '」这样的小善意递到远方，我今天在云上给你留了朵小花。'
    ];
    return {
      code: 'SLCX',
      archetype: 'duck',
      name: '送信云朵鸭',
      trait: '温柔生活家 · 热爱交换善意',
      variant: repeatCount,
      repeatCount: repeatCount + 1,
      comment: comments[repeatCount % comments.length]
    };
  }

  // 维度 1：S（行动）/ M（美好）—— 类型标签严格优先
  let domain = 'M';
  if (actionItems.length > momentItems.length) {
    domain = 'S';
  } else if (momentItems.length > actionItems.length) {
    domain = 'M';
  } else {
    // 仅在平票时，用严谨的工作/学习名词辅助判断（不含“打开”等模糊动词）
    const strictWorkNouns = /文档|PPT|代码|表格|邮件|工作|学习|项目|简历|会议|作业|报告|方案|复习/;
    domain = strictWorkNouns.test(combinedText) ? 'S' : 'M';
  }

  // 维度 4：C（慢热松弛）/ E（破冰元气）—— 看「动起来了」vs「做完啦」
  if (domain === 'S') {
    if (doneCnt > startedCnt) {
      // SWCE · 踏实小棕熊
      const repeatCount = state.creatures.filter(c => c.archetype === 'bear').length;
      const comments = [
        '系好小围裙来报道啦！看到你把「' + snippet + '」稳稳落地，哪怕是很小的完成，也是在认真照顾自己的节奏。',
        '哒哒～第 ' + (repeatCount + 1) + ' 次和你见面！今天戴上了新眼镜来帮你记住「' + snippet + '」，每一件小事的落地都算数。',
        '小棕熊又来给你鼓掌啦！把「' + snippet + '」一件件安放妥当的你，其实比想象中还要可靠得多。'
      ];
      return {
        code: 'SWCE',
        archetype: 'bear',
        name: '踏实小棕熊',
        trait: '落地行动派 · 把小事稳稳接住',
        variant: repeatCount,
        repeatCount: repeatCount + 1,
        comment: comments[repeatCount % comments.length]
      };
    }
    // SWCI · 破冰小刺猬
    const repeatCount = state.creatures.filter(c => c.archetype === 'hedgehog').length;
    const comments = [
      '哪怕心里还有点犹豫，你也悄悄迈出了「' + snippet + '」这一步！披着围巾慢吞吞破冰的你，已经胜过无数停在原地的时刻。',
      '端着热茶又来陪你啦～你第 ' + (repeatCount + 1) + ' 次靠「' + snippet + '」这样勇敢的起步唤醒了我，不着急，只要动起来就超棒！',
      '小刺猬把围巾上的小花送给你！看到你又在「' + snippet + '」里轻轻往前挪了一步，我就知道你一直很有力量。'
    ];
    return {
      code: 'SWCI',
      archetype: 'hedgehog',
      name: '破冰小刺猬',
      trait: '慢吞吞行动派 · 独自浪漫',
      variant: repeatCount,
      repeatCount: repeatCount + 1,
      comment: comments[repeatCount % comments.length]
    };
  }

  // MLCE · 晒太阳猫猫（美好瞬间为主 + 独自收藏）
  const repeatCount = state.creatures.filter(c => c.archetype === 'cat').length;
  const comments = [
    '呼噜呼噜～谢谢你用「' + snippet + '」这样暖洋洋的瞬间把我孵出来。今天不用急着成为谁，像小猫一样先晒会儿太阳吧。',
    '小蝴蝶也跟着我来晒太阳啦！谢谢你第 ' + (repeatCount + 1) + ' 次把「' + snippet + '」妥帖收进心底，有你在的日子总是很松弛。',
    '摇着小铃铛回窝咯～能接住「' + snippet + '」这样的微光，说明你一直好好护着自己心里那块柔软的自留地。'
  ];
  return {
    code: 'MLCE',
    archetype: 'cat',
    name: '晒太阳猫猫',
    trait: '松弛治愈派 · 随时回血',
    variant: repeatCount,
    repeatCount: repeatCount + 1,
    comment: comments[repeatCount % comments.length]
  };
}

Page({
  data: {
    count: 0,
    hasExamples: false,
    notes: [],
    chips: CHIPS,
    activeChip: -1,

    toastShow: false,
    toastMsg: '',

    recordOpen: false,
    activeType: 'action',
    actionState: 'started',
    placeholder: PLACEHOLDER_ACTION_STARTED,
    text: '',
    whisperShow: false,
    whisperText: WHISPER_DEFAULT,
    shake: false,
    exchangeOn: false,
    optRegion: '',
    optNickname: '',
    optWish: '',
    wishBadge: '选填 · 0/50',

    postcardOpen: false,
    postcardFolded: true,
    foldedDesc: '池子里刚好飘来一张陌生人的明信片，要拆开看看吗？',
    pcFrom: '',
    pcText: '',
    pcWish: '',

    hatchOpen: false,
    hatchBanner: '✨ 悄悄孕育的小生命醒来啦 ✨',
    hatchCode: '',
    hatchName: '',
    hatchTrait: '',
    hatchComment: '',
    hatchStyle: '',

    collectionOpen: false,
    collectionMode: 'dex',
    collectionTitle: '🐾 我的图鉴',
    canKnock: false,
    knockText: '🥚 轻轻敲敲蛋壳 · 看看这次会醒来谁',
    collectionCreatures: [],
    collectionPostcards: [],

    eggStyle: bgStyle(svgAssets.egg)
  },

  onLoad() {
    this.state = this.loadState();
    this._pendingAnimal = null;
    this._pendingHatchTrigger = false;
    this._toastTimer = null;
    this._shakeTimer = null;
    this.renderWall();
  },

  onUnload() {
    if (this._toastTimer) clearTimeout(this._toastTimer);
    if (this._shakeTimer) clearTimeout(this._shakeTimer);
  },

  noop() {},

  // ---------- 数据读取与保存 ----------
  loadState() {
    try {
      const raw = wx.getStorageSync(STORAGE_KEY);
      if (raw) {
        const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
        return {
          notes: Array.isArray(parsed.notes) ? parsed.notes : [],
          unsettledFeed: Array.isArray(parsed.unsettledFeed) ? parsed.unsettledFeed : [],
          creatures: Array.isArray(parsed.creatures) ? parsed.creatures : [],
          postcards: Array.isArray(parsed.postcards) ? parsed.postcards : [],
          usedPostcardIndices: Array.isArray(parsed.usedPostcardIndices) ? parsed.usedPostcardIndices : []
        };
      }
    } catch (e) {
      console.warn('读取本地存储失败');
    }
    return {
      notes: INITIAL_EXAMPLES.slice(),
      unsettledFeed: [], // 严格只放“上次破壳后的未结算新记录”
      creatures: [],
      postcards: [],
      usedPostcardIndices: []
    };
  },

  saveState() {
    try {
      wx.setStorageSync(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('保存本地存储失败');
    }
  },

  // ---------- 首页纸条墙 ----------
  renderWall() {
    const st = this.state;
    const notes = st.notes.map(n => {
      let tag = '';
      if (n.exchanged) {
        const sender = n.senderNick
          ? '来自' + (n.senderRegion ? n.senderRegion + '的' : '') + '「' + n.senderNick + '」'
          : '匿名明信片';
        tag = '✉️ ' + sender + '已漂流';
      } else if (n.isExample) {
        tag = '手账示例';
      }
      return {
        id: n.id,
        type: n.type,
        text: n.text,
        timeLabel: n.timeLabel || '刚刚',
        sticker: stickerOf(n),
        typeLabel: typeLabelOf(n),
        tag: tag
      };
    });
    this.setData({
      notes: notes,
      count: st.notes.length,
      hasExamples: st.notes.some(n => n.isExample)
    });
  },

  onClearExamples() {
    this.state.notes = this.state.notes.filter(n => !n.isExample);
    this.saveState();
    this.renderWall();
    this.showToast('已清空示例纸条，纸墙留给你啦');
  },

  // ---------- 记录抽屉 ----------
  onOpenRecord() {
    this.setData({
      recordOpen: true,
      activeType: 'action',
      actionState: 'started',
      placeholder: PLACEHOLDER_ACTION_STARTED,
      text: '',
      whisperShow: false,
      whisperText: WHISPER_DEFAULT,
      activeChip: -1,
      exchangeOn: false,
      optRegion: '',
      optNickname: '',
      optWish: '',
      wishBadge: '选填 · 0/50',
      shake: false
    });
  },

  onCloseRecord() {
    if (this.data.recordOpen) this.setData({ recordOpen: false });
  },

  onSwitchType(e) {
    const type = e.currentTarget.dataset.type;
    let placeholder = PLACEHOLDER_MOMENT;
    if (type === 'action') {
      placeholder = this.data.actionState === 'started' ? PLACEHOLDER_ACTION_STARTED : PLACEHOLDER_ACTION_DONE;
    }
    this.setData({ activeType: type, placeholder: placeholder });
  },

  onPickState(e) {
    const state = e.currentTarget.dataset.state;
    const patch = { actionState: state };
    if (this.data.activeType === 'action') {
      patch.placeholder = state === 'started' ? PLACEHOLDER_ACTION_STARTED : PLACEHOLDER_ACTION_DONE;
    }
    this.setData(patch);
  },

  onChipTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const prefix = CHIPS[index].prefix;
    const current = this.data.text || '';
    let next = '';
    if (!current.trim()) {
      next = prefix;
    } else {
      const oldMatched = PREFIXES.find(p => current.indexOf(p) === 0);
      if (oldMatched) next = prefix + current.slice(oldMatched.length);
      else next = prefix + current;
    }
    this.setData({ text: next, activeChip: index, whisperShow: false });
  },

  onTextInput(e) {
    const val = e.detail.value;
    const patch = { text: val };
    if (val.trim() && this.data.whisperShow) patch.whisperShow = false;
    this.setData(patch);
  },

  onToggleExchange() {
    this.setData({ exchangeOn: !this.data.exchangeOn });
  },

  onRegionInput(e) {
    this.setData({ optRegion: e.detail.value });
  },

  onNicknameInput(e) {
    this.setData({ optNickname: e.detail.value });
  },

  onWishInput(e) {
    const val = e.detail.value;
    this.setData({ optWish: val, wishBadge: '选填 · ' + val.length + '/50' });
  },

  onSubmit() {
    const text = (this.data.text || '').trim();
    const isOnlyPrefix = PREFIXES.some(p => p.trim() === text);

    if (!text || isOnlyPrefix) {
      this.setData({
        shake: true,
        whisperShow: true,
        whisperText: isOnlyPrefix ? '冒号后面再写短短几个字就好啦～' : '写几个字就好，哪怕只是迈出了很小的一步～'
      });
      if (this._shakeTimer) clearTimeout(this._shakeTimer);
      this._shakeTimer = setTimeout(() => this.setData({ shake: false }), 420);
      return;
    }

    const type = this.data.activeType;
    const useExchange = type === 'moment' && this.data.exchangeOn;
    const senderRegion = useExchange ? (this.data.optRegion || '').trim() : '';
    const senderNick = useExchange ? ((this.data.optNickname || '').trim() || '一位路人') : '';

    const newNote = {
      id: 'n-' + Date.now().toString(36),
      type: type,
      actionState: type === 'action' ? this.data.actionState : null,
      text: text,
      timeLabel: formatTimeNow(),
      exchanged: useExchange,
      senderRegion: senderRegion,
      senderNick: senderNick,
      isExample: false
    };

    // 直接贴到首页纸条墙顶部
    this.state.notes.unshift(newNote);
    // 写入“上次破壳后的未结算记录”
    this.state.unsettledFeed.push({
      type: newNote.type,
      actionState: newNote.actionState,
      text: newNote.text,
      exchanged: newNote.exchanged
    });

    this._pendingHatchTrigger = this.state.unsettledFeed.length >= 3;

    this.saveState();
    this.renderWall();
    this.setData({ recordOpen: false });

    if (useExchange) {
      const fromHint = senderRegion ? '来自 ' + senderRegion + ' 的' : '';
      this.setData({
        postcardOpen: true,
        postcardFolded: true,
        foldedDesc: fromHint + '「' + senderNick + '」的小美好已漂流进池子，刚好换回一张陌生人的手账明信片，要拆开看看吗？'
      });
    } else {
      this.showToast('已为你妥帖收好 🌿');
      if (this._pendingHatchTrigger) {
        setTimeout(() => this.triggerMbtiHatch(), 680);
      }
    }
  },

  // ---------- 匿名明信片 ----------
  onUnfoldPostcard() {
    const st = this.state;
    if (st.usedPostcardIndices.length >= STRANGER_POSTCARDS.length) {
      st.usedPostcardIndices = [];
    }
    const avail = STRANGER_POSTCARDS
      .map((_, idx) => idx)
      .filter(i => st.usedPostcardIndices.indexOf(i) === -1);
    const pickedIdx = avail[Math.floor(Math.random() * avail.length)];
    st.usedPostcardIndices.push(pickedIdx);

    const card = STRANGER_POSTCARDS[pickedIdx];

    // 自动存入「纸条收藏」
    if (!st.postcards.some(p => p.text === card.text)) {
      st.postcards.unshift(Object.assign({}, card, { receivedAt: formatTimeNow() }));
    }
    this.saveState();

    this.setData({
      postcardFolded: false,
      pcFrom: '来自 ' + card.region + ' · ' + card.nickname,
      pcText: '“' + card.text + '”',
      pcWish: card.wish
    });
  },

  onClosePostcard() {
    this.setData({ postcardOpen: false });
    if (this._pendingHatchTrigger) {
      setTimeout(() => this.triggerMbtiHatch(), 260);
    }
  },

  // ---------- MBTI 破壳 ----------
  triggerMbtiHatch() {
    if (this.state.unsettledFeed.length === 0) {
      this.showToast('新蛋刚刚落窝，先记下 1 件小事再来敲敲它吧 🌱');
      return;
    }

    const result = computeMbtiHatch(this.state, this.state.unsettledFeed);
    this._pendingHatchTrigger = false;
    this._pendingAnimal = result;

    this.setData({
      hatchOpen: true,
      hatchBanner: result.repeatCount > 1
        ? '✨ 老朋友换了新打扮来看你啦（第 ' + result.repeatCount + ' 次孵化）✨'
        : '✨ 悄悄孕育的小生命醒来啦 ✨',
      hatchCode: result.code,
      hatchName: result.name,
      hatchTrait: result.trait,
      hatchComment: result.comment,
      hatchStyle: animalStyle(result.archetype, result.variant)
    });
  },

  onCollectAnimal() {
    const animal = this._pendingAnimal;
    if (animal && animal.name) {
      this.state.creatures.unshift(Object.assign({}, animal, {
        id: 'c-' + Date.now().toString(36),
        hatchedAt: formatTimeNow()
      }));
    }
    // 结算完毕立即清空未结算记录，避免下次重复结算
    this.state.unsettledFeed = [];
    this.saveState();
    this.setData({ hatchOpen: false });
    this.showToast('小动物已住进「我的图鉴」🐾');
  },

  // ---------- 图鉴 / 纸条收藏 ----------
  onEggTap() {
    this.openCollection('dex');
  },

  onOpenDex() {
    this.openCollection('dex');
  },

  onOpenPostcards() {
    this.openCollection('postcards');
  },

  onCloseCollection() {
    if (this.data.collectionOpen) this.setData({ collectionOpen: false });
  },

  onKnockEgg() {
    if (!this.state.unsettledFeed.length) {
      this.showToast('蛋蛋还在睡香香，先去记 1 件新小事投喂它吧 🌱');
      return;
    }
    this.setData({ collectionOpen: false });
    setTimeout(() => this.triggerMbtiHatch(), 180);
  },

  openCollection(mode) {
    const st = this.state;
    if (mode === 'dex') {
      const canKnock = st.unsettledFeed.length > 0;
      const creatures = st.creatures.map(c => Object.assign({}, c, {
        thumbStyle: animalStyle(c.archetype, c.variant || 0)
      }));
      this.setData({
        collectionOpen: true,
        collectionMode: 'dex',
        collectionTitle: '🐾 我的图鉴（已陪伴 ' + st.creatures.length + ' 次）',
        canKnock: canKnock,
        knockText: canKnock
          ? '🥚 轻轻敲敲蛋壳 · 看看这次会醒来谁'
          : '🥚 轻轻敲敲蛋壳（记 1 件新小事后就能敲醒它）',
        collectionCreatures: creatures
      });
    } else {
      const postcards = st.postcards.map((p, i) => Object.assign({}, p, { _k: i }));
      this.setData({
        collectionOpen: true,
        collectionMode: 'postcards',
        collectionTitle: '✉️ 纸条收藏（' + st.postcards.length + ' 张明信片）',
        collectionPostcards: postcards
      });
    }
  },

  // ---------- 轻提示 ----------
  showToast(msg) {
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this.setData({ toastMsg: msg, toastShow: true });
    this._toastTimer = setTimeout(() => {
      this.setData({ toastShow: false });
    }, 2500);
  }
});
