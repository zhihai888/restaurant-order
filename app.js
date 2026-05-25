/* ============================================
   深夜食堂 · 手机点单 — 交互逻辑
   数据层 + 渲染层 + 动画层
   ============================================ */

// ==================== 数据层 ====================

/* 分类列表 */
const categories = [
  { id: 'tuijian',  name: '🔥 推荐',   icon: '' },
  { id: 'qiancai',  name: '前菜',      icon: '' },
  { id: 'cishen',   name: '刺身',      icon: '' },
  { id: 'shousi',   name: '寿司',      icon: '' },
  { id: 'kaowu',    name: '烤物',      icon: '' },
  { id: 'yinpin',   name: '饮品酒水',  icon: '' },
];

/* 菜品数据 */
const menuData = [

  // ========== 推荐 ==========
  { id: 1,  cat: 'tuijian', emoji: '🍣', name: '三文鱼刺身',   desc: '鲜切挪威三文鱼，厚切五片',     price: 68,  star:4.9, sales:2831, tags:['hot','sign'], specs: ['fenliang'] },
  { id: 2,  cat: 'tuijian', emoji: '🍜', name: '豚骨拉面',     desc: '浓郁豚骨汤底，手工拉面',         price: 42,  star:4.8, sales:3120, tags:['hot'],       specs: ['kouwei','jiamian'] },
  { id: 3,  cat: 'tuijian', emoji: '🍢', name: '烤鸡串',       desc: '鸡肉大葱串，炭火直烤',           price: 18,  star:4.7, sales:1987, tags:['hot'],       specs: ['tiaowei'] },
  { id: 4,  cat: 'tuijian', emoji: '🍱', name: '鳗鱼饭',       desc: '蒲烧鳗鱼配米饭，酱汁浓郁',       price: 88,  star:4.9, sales:1650, tags:['hot','sign'], specs: [] },
  { id: 5,  cat: 'tuijian', emoji: '🥟', name: '煎饺',         desc: '手工煎饺，猪肉白菜馅，六只',     price: 22,  star:4.6, sales:1420, tags:[],            specs: [] },
  { id: 6,  cat: 'tuijian', emoji: '🍤', name: '天妇罗拼盘',   desc: '炸虾+蔬菜，外酥里嫩',             price: 38,  star:4.7, sales:1320, tags:[],            specs: [] },
  { id: 7,  cat: 'tuijian', emoji: '🐟', name: '盐烤青花鱼',   desc: '北海道青花鱼，外焦里嫩',         price: 32,  star:4.8, sales:1890, tags:['sign'],      specs: ['tiaowei'] },
  { id: 8,  cat: 'tuijian', emoji: '🍵', name: '抹茶布丁',     desc: '京都宇治抹茶，手工制作',           price: 28,  star:4.8, sales:980,  tags:[],            specs: [] },
  { id: 9,  cat: 'tuijian', emoji: '🥩', name: '烤牛舌',       desc: '厚切牛舌，炭火慢烤',               price: 42,  star:4.9, sales:760,  tags:['hot','sign'], specs: ['tiaowei'] },

  // ========== 前菜 ==========
  { id: 10, cat: 'qiancai', emoji: '🫘', name: '枝豆',         desc: '盐味水煮毛豆，下酒经典',         price: 12,  star:4.5, sales:2100, tags:[],            specs: [] },
  { id: 11, cat: 'qiancai', emoji: '🐙', name: '芥末章鱼',     desc: '鲜嫩章鱼配芥末酱',               price: 18,  star:4.6, sales:1780, tags:['sign'],      specs: [] },
  { id: 12, cat: 'qiancai', emoji: '🥗', name: '和风沙拉',     desc: '新鲜时蔬，芝麻酱汁',               price: 22,  star:4.4, sales:890,  tags:[],            specs: [] },
  { id: 13, cat: 'qiancai', emoji: '🧊', name: '冷奴豆腐',     desc: '冰镇嫩豆腐，姜末葱花',           price: 15,  star:4.5, sales:1120, tags:['veggie'],    specs: [] },
  { id: 14, cat: 'qiancai', emoji: '🥬', name: '芝麻菠菜',     desc: '焙煎芝麻酱拌菠菜',               price: 14,  star:4.3, sales:650,  tags:['veggie'],    specs: [] },
  { id: 15, cat: 'qiancai', emoji: '🥒', name: '醋拌海藻',     desc: '酸甜可口，开胃解腻',               price: 16,  star:4.5, sales:720,  tags:[],            specs: [] },
  { id: 16, cat: 'qiancai', emoji: '🧅', name: '明太子山药',   desc: '明太子酱配山药泥',               price: 20,  star:4.6, sales:540,  tags:['sign'],      specs: [] },
  { id: 17, cat: 'qiancai', emoji: '🥜', name: '纳豆',         desc: '日本传统发酵大豆',               price: 10,  star:3.8, sales:120,  tags:[],            specs: [] },
  { id: 18, cat: 'qiancai', emoji: '🐟', name: '味付章鱼',     desc: '甜酱腌制的弹牙章鱼',             price: 18,  star:4.7, sales:890,  tags:['sign'],      specs: [] },

  // ========== 刺身 ==========
  { id: 19, cat: 'cishen',  emoji: '🍣', name: '三文鱼刺身',   desc: '鲜切挪威三文鱼，厚切五片',       price: 68,  star:4.9, sales:2831, tags:['hot','sign'], specs: ['fenliang'] },
  { id: 20, cat: 'cishen',  emoji: '🐟', name: '金枪鱼刺身',   desc: '日本近海蓝鳍金枪鱼',             price: 88,  star:4.8, sales:1750, tags:['sign'],      specs: ['fenliang'] },
  { id: 21, cat: 'cishen',  emoji: '🦐', name: '甜虾刺身',     desc: '北海道甜虾，鲜甜弹牙',           price: 58,  star:4.9, sales:890,  tags:[],            specs: ['fenliang'] },
  { id: 22, cat: 'cishen',  emoji: '🐚', name: '北极贝刺身',   desc: '加拿大北极贝，爽脆鲜美',         price: 48,  star:4.7, sales:670,  tags:[],            specs: ['fenliang'] },
  { id: 23, cat: 'cishen',  emoji: '🐟', name: '鲷鱼刺身',     desc: '鲜甜弹牙的天然鲷鱼',             price: 55,  star:4.6, sales:540,  tags:[],            specs: ['fenliang'] },
  { id: 24, cat: 'cishen',  emoji: '🦑', name: '墨鱼刺身',     desc: '晶莹剔透，口感糯滑',               price: 42,  star:4.5, sales:430,  tags:[],            specs: ['fenliang'] },
  { id: 25, cat: 'cishen',  emoji: '🍱', name: '综合刺身拼盘', desc: '四种鲜鱼组合，含牡丹虾',         price: 168, star:4.9, sales:1320, tags:['hot','sign'], specs: ['fenliang'] },
  { id: 26, cat: 'cishen',  emoji: '🔴', name: '海胆刺身',     desc: '北海道马粪海胆，每日限量',       price: 128, star:4.9, sales:890,  tags:['hot','sign'], specs: [] },
  { id: 27, cat: 'cishen',  emoji: '🐟', name: '三文鱼腩刺身', desc: '油脂丰腴的鱼腩部位',             price: 78,  star:4.9, sales:980,  tags:['hot'],       specs: ['fenliang'] },

  // ========== 寿司 ==========
  { id: 28, cat: 'shousi',  emoji: '🍣', name: '三文鱼握寿司', desc: '醋饭配鲜切三文鱼',               price: 18,  star:4.8, sales:2310, tags:[],            specs: ['jiemo'] },
  { id: 29, cat: 'shousi',  emoji: '🐟', name: '金枪鱼握寿司', desc: '赤身金枪鱼握寿司',               price: 22,  star:4.7, sales:1870, tags:[],            specs: ['jiemo'] },
  { id: 30, cat: 'shousi',  emoji: '🦐', name: '甜虾握寿司',   desc: '北海道甜虾配醋饭',               price: 16,  star:4.8, sales:1560, tags:[],            specs: ['jiemo'] },
  { id: 31, cat: 'shousi',  emoji: '🐟', name: '鳗鱼握寿司',   desc: '蒲烧鳗鱼配甜酱汁',               price: 25,  star:4.9, sales:1980, tags:['sign'],      specs: ['jiemo'] },
  { id: 32, cat: 'shousi',  emoji: '🥚', name: '玉子寿司',     desc: '甜味厚蛋烧握寿司',               price: 10,  star:4.4, sales:3200, tags:['veggie'],    specs: [] },
  { id: 33, cat: 'shousi',  emoji: '🍣', name: '三文鱼卷',     desc: '三文鱼卷配牛油果',               price: 28,  star:4.6, sales:1230, tags:[],            specs: [] },
  { id: 34, cat: 'shousi',  emoji: '🥑', name: '加州卷',       desc: '蟹棒牛油果加州卷',               price: 32,  star:4.7, sales:1450, tags:[],            specs: [] },
  { id: 35, cat: 'shousi',  emoji: '🌯', name: '手卷',         desc: '海苔手卷，自选口味',               price: 22,  star:4.5, sales:870,  tags:[],            specs: [] },
  { id: 36, cat: 'shousi',  emoji: '🍱', name: '综合寿司拼盘', desc: '10贯不同口味寿司',                price: 128, star:4.9, sales:1650, tags:['hot','sign'], specs: [] },

  // ========== 烤物 ==========
  { id: 37, cat: 'kaowu',   emoji: '🍢', name: '烤鸡串',       desc: '鸡肉大葱串，炭火直烤',           price: 18,  star:4.7, sales:1987, tags:['hot'],       specs: ['tiaowei'] },
  { id: 38, cat: 'kaowu',   emoji: '🐟', name: '盐烤青花鱼',   desc: '北海道青花鱼，外焦里嫩',         price: 32,  star:4.8, sales:1890, tags:['sign'],      specs: ['tiaowei'] },
  { id: 39, cat: 'kaowu',   emoji: '🥩', name: '烤牛舌',       desc: '厚切牛舌，炭火慢烤',               price: 42,  star:4.9, sales:760,  tags:['hot','sign'], specs: ['tiaowei'] },
  { id: 40, cat: 'kaowu',   emoji: '🦐', name: '烤大虾',       desc: '盐烤大虾，原汁原味',               price: 38,  star:4.7, sales:670,  tags:[],            specs: ['tiaowei'] },
  { id: 41, cat: 'kaowu',   emoji: '🍄', name: '烤香菇',       desc: '黄油烤香菇，菌香四溢',             price: 12,  star:4.6, sales:980,  tags:['veggie'],    specs: ['tiaowei'] },
  { id: 42, cat: 'kaowu',   emoji: '🍗', name: '照烧鸡腿',     desc: '照烧酱烤鸡腿肉',                 price: 28,  star:4.8, sales:1340, tags:['hot'],       specs: [] },
  { id: 43, cat: 'kaowu',   emoji: '🍆', name: '烤茄子',       desc: '味噌烤茄子配芝麻',               price: 15,  star:4.5, sales:560,  tags:['veggie'],    specs: ['tiaowei'] },
  { id: 44, cat: 'kaowu',   emoji: '🦑', name: '烤鱿鱼',       desc: '整只鱿鱼炭烤配姜丝',             price: 35,  star:4.7, sales:890,  tags:['sign'],      specs: ['tiaowei'] },
  { id: 45, cat: 'kaowu',   emoji: '🐟', name: '烤鳗鱼',       desc: '蒲烧鳗鱼，入口即化',               price: 48,  star:4.9, sales:1560, tags:['hot','sign'], specs: [] },

  // ========== 饮品酒水 ==========
  { id: 46, cat: 'yinpin',  emoji: '🍺', name: '朝日生啤',     desc: 'Asahi 生啤酒，冰爽口感',         price: 25,  star:4.8, sales:3210, tags:['hot'],       specs: ['bingliang'] },
  { id: 47, cat: 'yinpin',  emoji: '🍶', name: '清酒',         desc: '大关纯米清酒，温热或冰镇',       price: 38,  star:4.6, sales:1230, tags:[],            specs: ['wenbing'] },
  { id: 48, cat: 'yinpin',  emoji: '🍵', name: '抹茶',         desc: '宇治抹茶，手工打制',               price: 22,  star:4.5, sales:780,  tags:[],            specs: ['bingliang'] },
  { id: 49, cat: 'yinpin',  emoji: '🥤', name: '可尔必思',     desc: '日本乳酸饮料，清爽解腻',         price: 15,  star:4.6, sales:2340, tags:[],            specs: ['bingliang'] },
  { id: 50, cat: 'yinpin',  emoji: '🍋', name: '柠檬沙瓦',     desc: '鲜榨柠檬配烧酒苏打',             price: 28,  star:4.7, sales:1560, tags:['sign'],      specs: ['bingliang'] },
  { id: 51, cat: 'yinpin',  emoji: '🍑', name: '白桃气泡',     desc: '白桃味气泡水，少女心之选',       price: 22,  star:4.5, sales:890,  tags:[],            specs: ['bingliang'] },
  { id: 52, cat: 'yinpin',  emoji: '🫐', name: '梅酒',         desc: '纪州南高梅酒，加冰或纯饮',       price: 35,  star:4.8, sales:1780, tags:['sign'],      specs: ['jiabing'] },
  { id: 53, cat: 'yinpin',  emoji: '🍺', name: '黑生啤',       desc: 'Kirin 黑生啤，醇厚口感',         price: 28,  star:4.6, sales:980,  tags:[],            specs: ['bingliang'] },
  { id: 54, cat: 'yinpin',  emoji: '🍵', name: '焙茶',         desc: '焙煎绿茶，温润回甘',               price: 18,  star:4.4, sales:450,  tags:[],            specs: ['bingliang'] },
];

/* 规格定义 */
const specDefs = {
  fenliang: {
    label: '份量',
    options: [
      { name: '半份',  priceMul: 0.6 },
      { name: '标准',  priceMul: 1.0, default: true },
      { name: '大份',  priceMul: 1.4 },
    ]
  },
  kouwei: {
    label: '口味',
    options: [
      { name: '味噌', default: true },
      { name: '酱油' },
      { name: '盐味' },
    ]
  },
  jiamian: {
    label: '加面',
    options: [
      { name: '不加', default: true },
      { name: '加一份', priceAdd: 8 },
    ]
  },
  tiaowei: {
    label: '调味',
    options: [
      { name: '盐烤' },
      { name: '酱烤', default: true },
    ]
  },
  jiemo: {
    label: '芥末',
    options: [
      { name: '要芥末', default: true },
      { name: '不要芥末' },
    ]
  },
  bingliang: {
    label: '冰量',
    options: [
      { name: '去冰' },
      { name: '少冰' },
      { name: '正常', default: true },
    ]
  },
  wenbing: {
    label: '温度',
    options: [
      { name: '冰镇' },
      { name: '温热', default: true },
    ]
  },
  jiabing: {
    label: '冰量',
    options: [
      { name: '纯饮' },
      { name: '加冰', default: true },
    ]
  },
};

// ==================== 状态层 ====================

/* 购物车：Map<key, { dish, specs, qty }>
   key 格式：dishId_spec1_spec2（同一道菜不同规格算两条） */
const cart = new Map();

/* 当前打开的分类 */
let activeCategory = 'tuijian';

/* 当前正在查看详情的菜品 */
let currentDetailDish = null;
/* 当前详情中选中的规格 */
let currentDetailSpecs = {};

// ==================== DOM 缓存 ====================

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const domCategoryBar  = $('#categoryBar');
const domMenuList     = $('#menuList');
const domCartBadge    = $('#cartBadge');
const domCartTotal    = $('#cartTotal');
const domCheckoutBtn  = $('#checkoutBtn');
const domCartBarLeft  = $('#cartBarLeft');
const domOverlay      = $('#overlay');
const domDetailPanel  = $('#detailPanel');
const domDetailContent= $('#detailContent');
const domCartPanel    = $('#cartPanel');
const domCartPanelList= $('#cartPanelList');
const domCartClearBtn = $('#cartClearBtn');
const domCartPanelTotal = $('#cartPanelTotal');
const domCartPanelCheckout = $('#cartPanelCheckout');
const domConfirmModal  = $('#confirmModal');
const domConfirmList   = $('#confirmList');
const domConfirmTotal  = $('#confirmTotal');
const domConfirmCancel = $('#confirmCancelBtn');
const domConfirmSubmit = $('#confirmSubmitBtn');
const domFlyDot      = $('#flyDot');
const domToast        = $('#toast');

// ==================== 渲染层 ====================

/* 渲染分类标签 */
function renderCategories() {
  domCategoryBar.innerHTML = categories.map(c => `
    <span class="cat-tag${c.id === activeCategory ? ' active' : ''}"
          data-cat="${c.id}">${c.name}</span>
  `).join('');

  // 绑定点击
  domCategoryBar.querySelectorAll('.cat-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      activeCategory = tag.dataset.cat;
      renderCategories();
      scrollToCategory(activeCategory);
    });
  });
}

/* 滚动到列表中的对应分类 */
function scrollToCategory(catId) {
  const section = document.getElementById('section-' + catId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* 渲染菜品列表（按分类分组） */
function renderMenuList() {
  let html = '';
  categories.forEach(cat => {
    const dishes = menuData.filter(d => d.cat === cat.id);
    if (dishes.length === 0) return;
    // 去掉分类名中的 emoji 前缀（只保留中文）
    const sectionName = cat.name.replace(/^[^一-鿿]+/, '').trim();
    html += `<div class="section-title" id="section-${cat.id}">${sectionName}</div>`;
    dishes.forEach(dish => {
      html += renderDishCard(dish);
    });
  });
  domMenuList.innerHTML = html;

  // 绑定每道菜的点击事件
  domMenuList.querySelectorAll('.dish-card').forEach(card => {
    const dishId = parseInt(card.dataset.id);
    const dish = menuData.find(d => d.id === dishId);
    if (!dish) return;

    // 点击卡片 → 打开详情
    card.addEventListener('click', (e) => {
      // 如果点的是按钮，不打开详情
      if (e.target.closest('.add-btn') || e.target.closest('.qty-btn')) return;
      openDetail(dish);
    });
  });

  // 绑定加购按钮
  domMenuList.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const dishId = parseInt(btn.dataset.id);
      const dish = menuData.find(d => d.id === dishId);
      if (!dish) return;
      // 没有规格的菜，直接加入购物车
      if (dish.specs.length === 0) {
        const cartKey = dish.id + '_default';
        cart.set(cartKey, { dish, specs: {}, qty: (cart.get(cartKey)?.qty || 0) + 1 });
        triggerFlyAnimation(btn);
        refreshAll();
      } else {
        // 有规格的打开详情弹窗
        openDetail(dish);
      }
    });
  });

  // 绑定数量控制器的增减按钮
  domMenuList.querySelectorAll('.qty-ctrl').forEach(ctrl => {
    const dishId = parseInt(ctrl.dataset.id);
    const cartKey = ctrl.dataset.key;
    const dish = menuData.find(d => d.id === dishId);
    // 减号按钮
    const minusBtn = ctrl.querySelector('.qty-minus');
    if (minusBtn) {
      minusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (cartKey) changeQty(cartKey, -1);
      });
    }
    // 加号按钮：有 cartKey 直接加购，否则打开详情选规格
    const plusBtn = ctrl.querySelector('.qty-plus');
    if (plusBtn) {
      plusBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (cartKey) {
          changeQty(cartKey, 1);
        } else if (dish) {
          openDetail(dish);
        }
      });
    }
  });
}

/* 渲染单道菜品卡片 */
function renderDishCard(dish) {
  // 找该菜品在购物车中的记录
  const cartEntries = [...cart.entries()].filter(([key, val]) => val.dish.id === dish.id);

  let rightHtml = '';
  if (dish.specs.length === 0 && cartEntries.length > 0) {
    // 无规格菜品，直接显示数量控制器
    const cartKey = dish.id + '_default';
    const qty = cartEntries[0][1].qty;
    rightHtml = `
      <span class="dish-price"><span class="dish-price-symbol">¥</span>${dish.price}</span>
      <div class="qty-ctrl" data-id="${dish.id}" data-key="${cartKey}">
        <button class="qty-btn qty-minus">−</button>
        <span class="qty-num">${qty}</span>
        <button class="qty-btn qty-plus">+</button>
      </div>`;
  } else if (dish.specs.length > 0 && cartEntries.length > 0) {
    // 有规格菜品，显示总数量和+按钮
    const totalQty = cartEntries.reduce((sum, [, v]) => sum + v.qty, 0);
    rightHtml = `
      <span class="dish-price"><span class="dish-price-symbol">¥</span>${dish.price}</span>
      <div class="qty-ctrl" data-id="${dish.id}">
        <span class="qty-num" style="font-size:12px;color:var(--text-light)">已选${totalQty}</span>
        <button class="qty-btn qty-plus">+</button>
      </div>`;
  } else {
    rightHtml = `
      <span class="dish-price"><span class="dish-price-symbol">¥</span>${dish.price}</span>
      <button class="add-btn" data-id="${dish.id}">+</button>`;
  }

  // 标签
  let tagsHtml = '';
  if (dish.tags.length > 0) {
    tagsHtml = '<div class="dish-tags">' + dish.tags.map(t => {
      if (t === 'hot')    return '<span class="dish-tag hot">🔥热销</span>';
      if (t === 'sign')   return '<span class="dish-tag sign">⭐招牌</span>';
      if (t === 'veggie') return '<span class="dish-tag veggie">🌿素</span>';
      return '';
    }).join('') + '</div>';
  }

  return `
    <div class="dish-card" data-id="${dish.id}">
      <div class="dish-emoji">${dish.emoji}</div>
      <div class="dish-info">
        <span class="dish-name">${dish.name}</span>
        <span class="dish-desc">${dish.desc}</span>
        <div class="dish-meta">
          <span class="star">⭐</span><span>${dish.star}</span>
          <span>月售${dish.sales}</span>
          ${tagsHtml}
        </div>
      </div>
      <div class="dish-right">${rightHtml}</div>
    </div>`;
}

/* 获取购物车总金额 */
function getCartTotal() {
  let total = 0;
  cart.forEach(({ dish, specs }) => {
    let price = dish.price;
    // 计算规格影响的价格
    Object.entries(specs).forEach(([specId, optName]) => {
      const def = specDefs[specId];
      if (!def) return;
      const opt = def.options.find(o => o.name === optName);
      if (opt) {
        if (opt.priceMul) price *= opt.priceMul;
        if (opt.priceAdd) price += opt.priceAdd;
      }
    });
    total += price;
  });
  return total;
}

/* 刷新底部购物车栏 */
function refreshCartBar() {
  const count = cart.size;
  const total = getCartTotal();

  domCartBadge.textContent = count;
  domCartTotal.textContent = '¥' + total;

  if (count > 0) {
    domCheckoutBtn.textContent = '去结算';
    domCheckoutBtn.classList.remove('disabled');
    domCheckoutBtn.disabled = false;
  } else {
    domCheckoutBtn.textContent = '去结算';
    domCheckoutBtn.classList.add('disabled');
    domCheckoutBtn.disabled = true;
  }
}

/* 刷新所有 UI */
function refreshAll() {
  renderMenuList();
  refreshCartBar();
}

// ==================== 交互层 ====================

/* 飞入动画：小球从按钮位置飞到购物车图标 */
function triggerFlyAnimation(fromEl) {
  const fromRect = fromEl.getBoundingClientRect();
  const cartIcon = domCartBarLeft.querySelector('.cart-icon-wrap');
  const toRect = cartIcon.getBoundingClientRect();

  // 起点：按钮中心
  const sx = fromRect.left + fromRect.width / 2;
  const sy = fromRect.top + fromRect.height / 2;
  // 终点：购物车图标中心
  const ex = toRect.left + toRect.width / 2;
  const ey = toRect.top + toRect.height / 2;

  domFlyDot.style.left = sx - 6 + 'px';
  domFlyDot.style.top  = sy - 6 + 'px';
  domFlyDot.style.transform = 'scale(1)';
  domFlyDot.classList.add('flying');

  // 抛物线：通过设置中间点的 translate 实现
  // 用 CSS 变量没法动态算，这里用 requestAnimationFrame 手动做
  requestAnimationFrame(() => {
    domFlyDot.style.left = ex - 6 + 'px';
    domFlyDot.style.top  = ey - 6 + 'px';
    domFlyDot.style.transform = 'scale(0.3)';
  });

  // 动画结束后隐藏
  setTimeout(() => {
    domFlyDot.classList.remove('flying');
    domFlyDot.style.transform = 'scale(1)';
    // 角标弹跳
    domCartBadge.classList.add('bounce');
    setTimeout(() => domCartBadge.classList.remove('bounce'), 300);
  }, 480);
}

/* 打开菜品详情弹窗 */
function openDetail(dish) {
  currentDetailDish = dish;
  // 初始化默认规格
  currentDetailSpecs = {};
  dish.specs.forEach(specId => {
    const def = specDefs[specId];
    if (def) {
      const defaultOpt = def.options.find(o => o.default);
      currentDetailSpecs[specId] = defaultOpt ? defaultOpt.name : def.options[0].name;
    }
  });

  renderDetail(dish);
  domDetailPanel.classList.add('show');
  domOverlay.classList.add('show');
}

/* 渲染详情弹窗内容 */
function renderDetail(dish) {
  // 计算规格后的实际价格
  let realPrice = dish.price;
  Object.entries(currentDetailSpecs).forEach(([specId, optName]) => {
    const def = specDefs[specId];
    if (!def) return;
    const opt = def.options.find(o => o.name === optName);
    if (opt) {
      if (opt.priceMul) realPrice = Math.round(dish.price * opt.priceMul);
      if (opt.priceAdd) realPrice += opt.priceAdd;
    }
  });

  let specsHtml = '';
  dish.specs.forEach(specId => {
    const def = specDefs[specId];
    if (!def) return;
    specsHtml += `
      <div class="spec-group">
        <span class="spec-label">${def.label}</span>
        <div class="spec-options" data-spec="${specId}">
          ${def.options.map(opt => {
            const sel = currentDetailSpecs[specId] === opt.name ? ' selected' : '';
            let extra = '';
            if (opt.priceMul && opt.priceMul !== 1) {
              extra = opt.priceMul < 1 ? ` (${Math.round((1-opt.priceMul)*100)}%off)` : ` (+${Math.round((opt.priceMul-1)*100)}%)`;
            }
            if (opt.priceAdd) extra = ` (+¥${opt.priceAdd})`;
            return `<span class="spec-opt${sel}" data-spec="${specId}" data-opt="${opt.name}">${opt.name}${extra}</span>`;
          }).join('')}
        </div>
      </div>`;
  });

  domDetailContent.innerHTML = `
    <div class="detail-emoji-big">${dish.emoji}</div>
    <div class="detail-name">${dish.name}</div>
    <div class="detail-desc">${dish.desc}</div>
    <div class="detail-price-row">
      <span class="detail-price">¥${realPrice}</span>
    </div>
    ${specsHtml}
    <button class="detail-add-btn" id="detailAddBtn">
      加入购物车 · ¥${realPrice}
    </button>
  `;

  // 绑定规格点击
  domDetailContent.querySelectorAll('.spec-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const specId = opt.dataset.spec;
      const optName = opt.dataset.opt;
      currentDetailSpecs[specId] = optName;
      renderDetail(dish);
    });
  });

  // 绑定加入购物车
  domDetailContent.querySelector('#detailAddBtn').addEventListener('click', () => {
    const specKey = dish.specs.map(s => currentDetailSpecs[s]).join('_') || 'default';
    const cartKey = dish.id + '_' + specKey;
    const existing = cart.get(cartKey);
    cart.set(cartKey, {
      dish,
      specs: { ...currentDetailSpecs },
      qty: (existing?.qty || 0) + 1
    });
    closeDetail();
    refreshAll();
  });
}

/* 关闭详情弹窗 */
function closeDetail() {
  domDetailPanel.classList.remove('show');
  domOverlay.classList.remove('show');
  currentDetailDish = null;
  currentDetailSpecs = {};
}

/* 改变购物车中某项的数量 */
function changeQty(cartKey, delta) {
  const entry = cart.get(cartKey);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    cart.delete(cartKey);
  }
  refreshAll();
  // 如果购物车面板开着也刷新
  if (domCartPanel.classList.contains('show')) {
    renderCartPanel();
  }
}

/* 打开购物车面板 */
function openCartPanel() {
  renderCartPanel();
  domCartPanel.classList.add('show');
  domOverlay.classList.add('show');
}

/* 关闭购物车面板 */
function closeCartPanel() {
  domCartPanel.classList.remove('show');
  domOverlay.classList.remove('show');
}

/* 渲染购物车面板内容 */
function renderCartPanel() {
  if (cart.size === 0) {
    domCartPanelList.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty-icon">🛒</span>
        <p>购物车还是空的</p>
        <p style="font-size:12px;margin-top:4px;">快去选几道美味吧~</p>
      </div>`;
    domCartPanelTotal.textContent = '合计：¥0';
    domCartPanelCheckout.disabled = true;
    domCartPanelCheckout.style.opacity = '0.4';
  } else {
    domCartPanelList.innerHTML = [...cart.entries()].map(([key, { dish, specs, qty }]) => {
      // 构建规格文字
      const specText = Object.values(specs).join('·');
      // 计算单价
      let unitPrice = dish.price;
      Object.entries(specs).forEach(([specId, optName]) => {
        const def = specDefs[specId];
        if (!def) return;
        const opt = def.options.find(o => o.name === optName);
        if (opt) {
          if (opt.priceMul) unitPrice = Math.round(dish.price * opt.priceMul);
          if (opt.priceAdd) unitPrice += opt.priceAdd;
        }
      });
      const subtotal = unitPrice * qty;
      return `
        <div class="cart-item">
          <span style="font-size:28px;flex-shrink:0;">${dish.emoji}</span>
          <div class="cart-item-info">
            <span class="cart-item-name">${dish.name}</span>
            ${specText ? `<span class="cart-item-spec">${specText}</span>` : ''}
          </div>
          <span class="cart-item-price">¥${subtotal}</span>
          <div class="cart-item-qty">
            <button class="qty-btn qty-minus" data-key="${key}">−</button>
            <span class="qty-num">${qty}</span>
            <button class="qty-btn qty-plus" data-key="${key}">+</button>
          </div>
        </div>`;
    }).join('');
    domCartPanelTotal.textContent = '合计：¥' + getCartTotal();
    domCartPanelCheckout.disabled = false;
    domCartPanelCheckout.style.opacity = '1';

    // 绑定增减按钮
    domCartPanelList.querySelectorAll('.qty-minus').forEach(b => {
      b.addEventListener('click', () => changeQty(b.dataset.key, -1));
    });
    domCartPanelList.querySelectorAll('.qty-plus').forEach(b => {
      b.addEventListener('click', () => changeQty(b.dataset.key, 1));
    });
  }
}

/* 打开下单确认弹窗 */
function openConfirm() {
  if (cart.size === 0) return;
  renderConfirm();
  domConfirmModal.classList.add('show');
  domOverlay.classList.add('show');
  // 关闭购物车面板
  closeCartPanel();
}

/* 关闭下单确认 */
function closeConfirm() {
  domConfirmModal.classList.remove('show');
  domOverlay.classList.remove('show');
}

/* 渲染确认订单 */
function renderConfirm() {
  domConfirmList.innerHTML = [...cart.entries()].map(([key, { dish, specs, qty }]) => {
    const specText = Object.values(specs).join('·');
    let unitPrice = dish.price;
    Object.entries(specs).forEach(([specId, optName]) => {
      const def = specDefs[specId];
      if (!def) return;
      const opt = def.options.find(o => o.name === optName);
      if (opt) {
        if (opt.priceMul) unitPrice = Math.round(dish.price * opt.priceMul);
        if (opt.priceAdd) unitPrice += opt.priceAdd;
      }
    });
    const subtotal = unitPrice * qty;
    return `
      <div class="confirm-item">
        <div class="confirm-item-left">
          <span>${dish.emoji}</span>
          <span class="confirm-item-name">${dish.name}</span>
          ${specText ? `<span class="confirm-item-spec">${specText}</span>` : ''}
        </div>
        <div class="confirm-item-right">
          <span class="confirm-item-qty">×${qty}</span>
          <span class="confirm-item-sub">¥${subtotal}</span>
        </div>
      </div>`;
  }).join('');
  domConfirmTotal.textContent = '合计：¥' + getCartTotal();
}

/* 提交订单 */
function submitOrder() {
  closeConfirm();
  domOverlay.classList.remove('show');
  // 清空购物车
  cart.clear();
  refreshAll();
  // 显示成功提示
  domToast.classList.add('show');
  setTimeout(() => {
    domToast.classList.remove('show');
  }, 2000);
}

// ==================== 事件绑定 ====================

/* 遮罩点击关闭 */
domOverlay.addEventListener('click', () => {
  closeDetail();
  closeCartPanel();
  closeConfirm();
});

/* 底部购物车栏：点击左侧打开购物车面板 */
domCartBarLeft.addEventListener('click', openCartPanel);

/* 底部去结算按钮 → 打开确认弹窗 */
domCheckoutBtn.addEventListener('click', () => {
  if (cart.size === 0) return;
  openConfirm();
});

/* 购物车面板中清空 */
domCartClearBtn.addEventListener('click', () => {
  cart.clear();
  refreshAll();
  renderCartPanel();
});

/* 购物车面板中结算 */
domCartPanelCheckout.addEventListener('click', openConfirm);

/* 确认弹窗：取消 */
domConfirmCancel.addEventListener('click', closeConfirm);

/* 确认弹窗：提交 */
domConfirmSubmit.addEventListener('click', submitOrder);

/* 滚动联动：列表滚动时自动高亮分类标签 */
domMenuList.addEventListener('scroll', () => {
  const sections = domMenuList.querySelectorAll('.section-title');
  let currentCat = activeCategory;

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    const menuRect = domMenuList.getBoundingClientRect();
    // 当分类标题滚动到列表顶部附近时切换
    if (rect.top <= menuRect.top + 80) {
      currentCat = section.id.replace('section-', '');
    }
  });

  if (currentCat !== activeCategory) {
    activeCategory = currentCat;
    renderCategories();
  }
});

// ==================== 初始化 ====================
function init() {
  renderCategories();
  renderMenuList();
  refreshCartBar();
}
init();
