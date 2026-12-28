const CURSED_PROJECTS = [
  {
    id: 'templeos',
    name: 'TempleOS',
    category: 'stunt',
    categoryLabel: '硬核整活',
    madness: 100,
    genius: 99,
    tagline: '单人手搓十年的 64 位操作系统 + 自研 HolyC 语言',
    description: '由传奇程序员 Terry A. Davis 独自编写超过 10 万行代码完成：包含完整内核、编译器、3D 图形库、飞行模拟器和“上帝随机数神谕”，硬性规定分辨率锁定 640×480、16 色、永不联网。',
    verdict: '天才与疯子的终极纪念碑',
    tags: ['OS', 'HolyC', '640x480', '单人神作'],
    url: 'https://templeos.org/',
  },
  {
    id: 'doom-pdf',
    name: 'DoomPDF / 万物皆可 DOOM',
    category: 'stunt',
    categoryLabel: '硬核整活',
    madness: 96,
    genius: 95,
    tagline: '在 PDF 文件、验孕棒和大肠杆菌上运行 DOOM',
    description: '只要有屏幕（甚至没有屏幕），程序员就能在上面跑 1993 年的《毁灭战士》。DoomPDF 利用 PDF 内置的受限 JS 引擎与表单按钮，硬生生在一个文档里跑出了可玩的 3D 射击游戏。',
    verdict: '计算机界的宇宙常数',
    tags: ['DOOM', 'PDF', '移植狂魔', 'WASM'],
    url: 'https://github.com/ading2210/doompdf',
  },
  {
    id: 'suicide-linux',
    name: 'Suicide Linux',
    category: 'anti',
    categoryLabel: '反人类设计',
    madness: 98,
    genius: 72,
    tagline: '打错任意一条命令，系统立刻帮你执行 rm -rf /',
    description: '把 bash 的 command_not_found 钩子改成了删库跑路。每一次敲键盘都是一场俄罗斯轮盘赌，专治手滑党和盲打不看屏幕的自信工程师。',
    verdict: '史上最严厉的打字教练',
    tags: ['Linux', '俄罗斯轮盘', 'Shell', '高危'],
    url: 'https://qntm.org/suicide',
  },
  {
    id: 'malbolge',
    name: 'Malbolge',
    category: 'lang',
    categoryLabel: '奇葩语言',
    madness: 99,
    genius: 94,
    tagline: '故意设计成“几乎不可能被人类写出代码”的语言',
    description: '以但丁《神曲》第八层地狱命名。使用三进制虚拟机、自修改指令和反直觉加密表，发布整整两年后，人类才靠搜索算法勉强生成了第一个 Hello World。',
    verdict: '精神污染级图灵完备',
    tags: ['Esoteric', '三进制', '反人类', '地狱'],
    url: 'https://esolangs.org/wiki/Malbolge',
  },
  {
    id: 'whitespace',
    name: 'Whitespace',
    category: 'lang',
    categoryLabel: '奇葩语言',
    madness: 91,
    genius: 84,
    tagline: '只认空格、Tab 和换行符的编程语言',
    description: '所有你看得见的字母、数字和符号都会被编译器当成注释忽略。你可以把一段完整程序藏在另一门语言的源代码空白处，表面上是 Python，暗地里在跑别的逻辑。',
    verdict: '空气写代码，肉眼全瞎',
    tags: ['隐写术', '空白字符', 'Esoteric'],
    url: 'https://en.wikipedia.org/wiki/Whitespace_(programming_language)',
  },
  {
    id: 'arnoldc',
    name: 'ArnoldC',
    category: 'lang',
    categoryLabel: '奇葩语言',
    madness: 86,
    genius: 78,
    tagline: '所有关键字都是施瓦辛格电影台词的语言',
    description: '程序以 IT\'S SHOWTIME 开始，以 YOU HAVE BEEN TERMINATED 结束；打印输出叫 TALK TO THE HAND，布尔值 False 叫 I LIED。写代码像在片场吼台词。',
    verdict: '肌肉感最强的编译器',
    tags: ['施瓦辛格', '台词编程', 'JVM'],
    url: 'https://github.com/lhartikk/ArnoldC',
  },
  {
    id: 'piet',
    name: 'Piet',
    category: 'art',
    categoryLabel: '赛博行为艺术',
    madness: 90,
    genius: 92,
    tagline: '源代码长成蒙德里安抽象画的编程语言',
    description: '没有一行文本。解释器像画廊观众一样在像素色块之间游走，根据相邻色块的色相与明度差值来执行压栈、加减和跳转。你的程序既能运行，也能直接挂进美术馆。',
    verdict: '代码即当代艺术',
    tags: ['像素画', '蒙德里安', '视觉编程'],
    url: 'https://www.dangermouse.net/esoteric/piet.html',
  },
  {
    id: 'pointer-pointer',
    name: 'Pointer Pointer',
    category: 'art',
    categoryLabel: '赛博行为艺术',
    madness: 84,
    genius: 76,
    tagline: '无论你鼠标停在哪里，总有真人照片精准指着它',
    description: '把鼠标停在屏幕任意坐标，等待半秒，网站就会调出一张真实派对抓拍照片，里面恰好有人的手指精准戳在你的光标位置上。毫无用处，但让人停不下来。',
    verdict: '互联网最纯粹的快乐废品',
    tags: ['无用网站', '交互整活', 'Web'],
    url: 'https://pointerpointer.com/',
  },
  {
    id: 'is-thirteen',
    name: 'is-thirteen',
    category: 'art',
    categoryLabel: '赛博行为艺术',
    madness: 88,
    genius: 70,
    tagline: '极其认真地判断一个东西“是不是 13”的开源包',
    description: '讽刺现代依赖地狱的巅峰之作：不仅支持数字 13，还支持罗马数字 XIII、泰勒·斯威夫特幸运数、甚至“差不多是 13”，并配有完整单元测试与几百个离谱 PR。',
    verdict: '前端生态的黑色幽默',
    tags: ['npm', '讽刺艺术', '过度工程'],
    url: 'https://github.com/jezen/is-thirteen',
  },
  {
    id: 'bad-apple',
    name: 'Bad Apple!! on Anything',
    category: 'stunt',
    categoryLabel: '硬核整活',
    madness: 93,
    genius: 91,
    tagline: '在任务管理器、Excel、示波器和红石电路里放 MV',
    description: '如果说 DOOM 是图形硬件的试金石，那黑白剪影动画《Bad Apple!!》就是一切非显示设备的终极折磨：有人用上万个记事本窗口、甚至扫雷格子把整首歌播完了。',
    verdict: '极客浪漫主义的集体狂欢',
    tags: ['BadApple', '黑白渲染', '跨媒介'],
    url: 'https://github.com/topics/bad-apple',
  },
  {
    id: 'bad-ui-battles',
    name: 'r/badUIbattles 电话号码选择器',
    category: 'anti',
    categoryLabel: '反人类设计',
    madness: 94,
    genius: 82,
    tagline: '用重力弹珠、摩尔斯电码或随机掷骰子输入手机号',
    description: '聚集了全网最缺德的前端设计师：想调音量？先用抛物线大炮把滑块打到 50%；想选出生年份？请从公元 1 年开始一帧一帧慢慢滚。',
    verdict: '用户体验的逆向天花板',
    tags: ['UI', '交互整活', '前端恶搞'],
    url: 'https://www.reddit.com/r/badUIbattles/',
  },
  {
    id: 'css-turing',
    name: 'Pure CSS Rule 110',
    category: 'stunt',
    categoryLabel: '硬核整活',
    madness: 89,
    genius: 96,
    tagline: '零 JavaScript，仅靠 HTML + CSS 实现图灵完备',
    description: '谁说 CSS 不是编程语言？硬核玩家利用 checkbox 状态机与相邻兄弟选择器，纯样式表实现了 Rule 110 元胞自动机——理论上你能用 CSS 跑任何可计算程序。',
    verdict: '前端面试官看完沉默了',
    tags: ['CSS', '图灵完备', '无JS'],
    url: 'https://eli.fox-epste.in/rule110-full.html',
  },
];

const state = {
  query: '',
  category: 'all',
  sort: 'madness',
};

const cardsGrid = document.getElementById('cards-grid');
const emptyState = document.getElementById('empty-state');
const resultMeta = document.getElementById('result-meta');
const totalCount = document.getElementById('total-count');
const searchInput = document.getElementById('search-input');
const clearBtn = document.getElementById('clear-btn');
const categoryPills = document.getElementById('category-pills');
const sortSelect = document.getElementById('sort-select');
const emptyResetBtn = document.getElementById('empty-reset-btn');

const randomBtn = document.getElementById('random-btn');
const modal = document.getElementById('spotlight-modal');
const modalBody = document.getElementById('modal-body');
const modalLink = document.getElementById('modal-link');
const modalClose = document.getElementById('modal-close');
const modalReroll = document.getElementById('modal-reroll');

totalCount.textContent = String(CURSED_PROJECTS.length);

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getFilteredProjects() {
  const q = state.query.trim().toLowerCase();

  let list = CURSED_PROJECTS.filter((item) => {
    const matchCategory = state.category === 'all' || item.category === state.category;
    if (!matchCategory) return false;
    if (!q) return true;

    const haystack = [
      item.name,
      item.categoryLabel,
      item.tagline,
      item.description,
      item.verdict,
      ...item.tags,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  if (state.sort === 'madness') {
    list = [...list].sort((a, b) => b.madness - a.madness || b.genius - a.genius);
  } else if (state.sort === 'genius') {
    list = [...list].sort((a, b) => b.genius - a.genius || b.madness - a.madness);
  } else {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  }

  return list;
}

function renderCards() {
  const projects = getFilteredProjects();
  resultMeta.textContent = `显示 ${projects.length} / ${CURSED_PROJECTS.length} 个项目`;

  if (projects.length === 0) {
    cardsGrid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  cardsGrid.innerHTML = projects
    .map(
      (p) => `
      <article class="project-card">
        <div class="card-top">
          <span class="card-cat">${escapeHtml(p.categoryLabel)}</span>
          <span class="madness-badge">癫狂度 ${p.madness}%</span>
        </div>
        <h3 class="card-title">${escapeHtml(p.name)}</h3>
        <p class="card-tagline">${escapeHtml(p.tagline)}</p>
        <p class="card-desc">${escapeHtml(p.description)}</p>
        <div class="meter-row">
          <span>硬核 ${p.genius}</span>
          <div class="meter-bar" aria-hidden="true">
            <div class="meter-fill" style="width: ${p.madness}%"></div>
          </div>
          <span>离谱 ${p.madness}</span>
        </div>
        <div class="card-tags">
          ${p.tags.map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="card-footer">
          <span class="card-verdict">评语：${escapeHtml(p.verdict)}</span>
          <a class="card-link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">围观 ↗</a>
        </div>
      </article>
    `
    )
    .join('');
}

let lastRandomId = null;
function openRandomSpotlight() {
  const pool = CURSED_PROJECTS.filter((p) => p.id !== lastRandomId);
  const picked = pool[Math.floor(Math.random() * pool.length)] || CURSED_PROJECTS[0];
  lastRandomId = picked.id;

  modalBody.innerHTML = `
    <div class="card-top">
      <span class="card-cat">${escapeHtml(picked.categoryLabel)}</span>
      <span class="madness-badge">癫狂度 ${picked.madness}% · 硬核度 ${picked.genius}%</span>
    </div>
    <h3 class="card-title" style="font-size: 1.5rem; margin-top: 6px;">${escapeHtml(picked.name)}</h3>
    <p class="card-tagline">${escapeHtml(picked.tagline)}</p>
    <p class="card-desc" style="margin-bottom: 14px;">${escapeHtml(picked.description)}</p>
    <div class="card-tags">
      ${picked.tags.map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}
    </div>
    <p class="card-verdict" style="margin: 0;">档案评语：${escapeHtml(picked.verdict)}</p>
  `;
  modalLink.href = picked.url;

  if (!modal.open) {
    modal.showModal();
  }
}

searchInput.addEventListener('input', (e) => {
  state.query = e.target.value;
  clearBtn.hidden = !state.query;
  renderCards();
});

clearBtn.addEventListener('click', () => {
  state.query = '';
  searchInput.value = '';
  clearBtn.hidden = true;
  renderCards();
  searchInput.focus();
});

categoryPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  state.category = btn.dataset.category;
  categoryPills.querySelectorAll('.pill').forEach((el) => {
    el.classList.toggle('active', el === btn);
  });
  renderCards();
});

sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderCards();
});

emptyResetBtn.addEventListener('click', () => {
  state.query = '';
  state.category = 'all';
  searchInput.value = '';
  clearBtn.hidden = true;
  categoryPills.querySelectorAll('.pill').forEach((el) => {
    el.classList.toggle('active', el.dataset.category === 'all');
  });
  renderCards();
});

randomBtn.addEventListener('click', openRandomSpotlight);
modalReroll.addEventListener('click', openRandomSpotlight);
modalClose.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

renderCards();
