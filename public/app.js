import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';

const CATEGORY_LABELS = {
  lang: '奇葩语言',
  stunt: '硬核整活',
  anti: '反人类设计',
  art: '赛博行为艺术',
};

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

const state = {
  projects: [],
  votesByProject: new Map(),
  myVotes: new Set(),
  user: null,
  query: '',
  category: 'all',
  sort: 'madness',
  loaded: false,
};

let auth = null;
let db = null;

// DOM elements
const cardsGrid = document.getElementById('cards-grid');
const emptyState = document.getElementById('empty-state');
const resultMeta = document.getElementById('result-meta');
const totalCount = document.getElementById('total-count');
const searchInput = document.getElementById('search-input');
const clearBtn = document.getElementById('clear-btn');
const categoryPills = document.getElementById('category-pills');
const sortSelect = document.getElementById('sort-select');
const emptyResetBtn = document.getElementById('empty-reset-btn');
const authBar = document.getElementById('auth-bar');
const statusBanner = document.getElementById('status-banner');
const statusBannerContent = document.getElementById('status-banner-content');

const randomBtn = document.getElementById('random-btn');
const modal = document.getElementById('spotlight-modal');
const modalBody = document.getElementById('modal-body');
const modalLink = document.getElementById('modal-link');
const modalClose = document.getElementById('modal-close');
const modalReroll = document.getElementById('modal-reroll');

const openSubmitBtn = document.getElementById('open-submit-btn');
const submitModal = document.getElementById('submit-modal');
const submitForm = document.getElementById('submit-form');
const submitClose = document.getElementById('submit-close');
const submitCancelBtn = document.getElementById('submit-cancel-btn');
const submitSaveBtn = document.getElementById('submit-save-btn');
const submitError = document.getElementById('submit-error');
const fMadness = document.getElementById('f-madness');
const fMadnessVal = document.getElementById('f-madness-val');
const fGenius = document.getElementById('f-genius');
const fGeniusVal = document.getElementById('f-genius-val');

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showBanner(htmlMessage) {
  statusBannerContent.innerHTML = htmlMessage;
  statusBanner.hidden = false;
}

function hideBanner() {
  statusBanner.hidden = true;
}

function handleFirestoreError(error, operationType, path) {
  const u = auth?.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid ?? null,
      email: u?.email ?? null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId ?? null,
      providerInfo:
        u?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  showBanner(`<span>数据操作失败：${escapeHtml(errInfo.error)}</span>`);
  throw new Error(JSON.stringify(errInfo));
}

async function ensureSignedIn() {
  if (!auth) throw new Error('认证服务尚未就绪');
  if (auth.currentUser) return auth.currentUser;

  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return null;
  }

  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    hideBanner();
    return result.user;
  } catch (err) {
    const code = err?.code || '';
    if (
      window.self !== window.top ||
      code === 'auth/popup-blocked' ||
      code === 'auth/popup-closed-by-user' ||
      code === 'auth/cancelled-popup-request' ||
      code === 'auth/unauthorized-domain'
    ) {
      showBanner(
        `<span>无法在当前窗口完成 Google 登录（${escapeHtml(code || 'popup blocked')}）。</span>
         <a href="${escapeHtml(standaloneUrl.toString())}" target="_blank" rel="noopener noreferrer">Open in Browser to Sign In</a>`
      );
    } else {
      showBanner(`<span>登录失败：${escapeHtml(err?.message || String(err))}</span>`);
    }
    return null;
  }
}

function renderAuthBar() {
  if (state.user) {
    const displayName = escapeHtml(state.user.displayName || state.user.email || '访客');
    const avatarHtml = state.user.photoURL
      ? `<img class="user-avatar" src="${escapeHtml(state.user.photoURL)}" alt="" referrerpolicy="no-referrer" />`
      : '';
    authBar.innerHTML = `
      <span class="user-chip">
        ${avatarHtml}
        <span>${displayName}</span>
      </span>
      <button id="signout-btn" class="btn-outline btn-sm" type="button">退出</button>
    `;
    document.getElementById('signout-btn').addEventListener('click', async () => {
      await signOut(auth);
    });
  } else {
    authBar.innerHTML = `<button id="signin-btn" class="btn-outline btn-sm" type="button">Sign in with Google</button>`;
    document.getElementById('signin-btn').addEventListener('click', () => {
      ensureSignedIn();
    });
  }
}

function getFilteredProjects() {
  const q = state.query.trim().toLowerCase();

  let list = state.projects.filter((item) => {
    const matchCategory = state.category === 'all' || item.category === state.category;
    if (!matchCategory) return false;
    if (!q) return true;

    const haystack = [
      item.name,
      item.categoryLabel,
      item.tagline,
      item.description,
      item.verdict,
      item.ownerName,
      ...(Array.isArray(item.tags) ? item.tags : []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  if (state.sort === 'madness') {
    list = [...list].sort((a, b) => b.madness - a.madness || b.genius - a.genius);
  } else if (state.sort === 'genius') {
    list = [...list].sort((a, b) => b.genius - a.genius || b.madness - a.madness);
  } else if (state.sort === 'votes') {
    list = [...list].sort(
      (a, b) =>
        (state.votesByProject.get(b.id) || 0) - (state.votesByProject.get(a.id) || 0) ||
        b.madness - a.madness
    );
  } else {
    list = [...list].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }

  return list;
}

function renderCards() {
  totalCount.textContent = String(state.projects.length);

  if (!state.loaded) {
    resultMeta.textContent = '正在同步档案库...';
    return;
  }

  const projects = getFilteredProjects();
  resultMeta.textContent = `显示 ${projects.length} / ${state.projects.length} 个项目`;

  if (projects.length === 0) {
    cardsGrid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  cardsGrid.innerHTML = projects
    .map((p) => {
      const voteCount = state.votesByProject.get(p.id) || 0;
      const voted = state.myVotes.has(p.id);
      const isOwner = Boolean(state.user && p.ownerId === state.user.uid);
      const tags = Array.isArray(p.tags) ? p.tags : [];

      return `
      <article class="project-card" data-id="${escapeHtml(p.id)}">
        <div class="card-top">
          <span class="card-cat">${escapeHtml(p.categoryLabel)}</span>
          <span class="madness-badge">癫狂度 ${Number(p.madness) || 0}%</span>
        </div>
        <h3 class="card-title">${escapeHtml(p.name)}</h3>
        <p class="card-tagline">${escapeHtml(p.tagline)}</p>
        <p class="card-desc">${escapeHtml(p.description)}</p>
        <div class="meter-row">
          <span>硬核 ${Number(p.genius) || 0}</span>
          <div class="meter-bar" aria-hidden="true">
            <div class="meter-fill" style="width: ${Math.min(100, Math.max(0, Number(p.madness) || 0))}%"></div>
          </div>
          <span>离谱 ${Number(p.madness) || 0}</span>
        </div>
        <div class="card-tags">
          ${tags.map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="card-meta-author">收录者：${escapeHtml(p.ownerName || '匿名极客')} · 评语：${escapeHtml(p.verdict)}</div>
        <div class="card-footer">
          <div class="card-footer-actions">
            <button class="vote-btn ${voted ? 'voted' : ''}" data-action="vote" data-id="${escapeHtml(p.id)}" type="button">
              🔥 ${voted ? '已点赞' : '够癫'} · ${voteCount}
            </button>
            ${
              isOwner
                ? `<button class="btn-danger-ghost" data-action="delete" data-id="${escapeHtml(p.id)}" type="button">删除</button>`
                : ''
            }
          </div>
          <a class="card-link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">围观 ↗</a>
        </div>
      </article>
    `;
    })
    .join('');
}

async function handleToggleVote(projectId) {
  const user = await ensureSignedIn();
  if (!user) return;

  const voteId = `${user.uid}_${projectId}`;
  const voteRef = doc(db, 'votes', voteId);

  try {
    if (state.myVotes.has(projectId)) {
      await deleteDoc(voteRef);
    } else {
      await setDoc(voteRef, {
        ownerId: user.uid,
        projectId,
        createdAt: Date.now(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `votes/${voteId}`);
  }
}

async function handleDeleteProject(projectId) {
  const user = await ensureSignedIn();
  if (!user) return;
  if (!window.confirm('确定删除你投稿的这个项目吗？')) return;

  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `projects/${projectId}`);
  }
}

let lastRandomId = null;
function openRandomSpotlight() {
  if (state.projects.length === 0) return;
  const pool = state.projects.filter((p) => p.id !== lastRandomId);
  const picked = pool[Math.floor(Math.random() * pool.length)] || state.projects[0];
  lastRandomId = picked.id;
  const tags = Array.isArray(picked.tags) ? picked.tags : [];

  modalBody.innerHTML = `
    <div class="card-top">
      <span class="card-cat">${escapeHtml(picked.categoryLabel)}</span>
      <span class="madness-badge">癫狂度 ${Number(picked.madness) || 0}% · 硬核度 ${Number(picked.genius) || 0}%</span>
    </div>
    <h3 class="card-title" style="font-size: 1.5rem; margin-top: 6px;">${escapeHtml(picked.name)}</h3>
    <p class="card-tagline">${escapeHtml(picked.tagline)}</p>
    <p class="card-desc" style="margin-bottom: 14px;">${escapeHtml(picked.description)}</p>
    <div class="card-tags">
      ${tags.map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}
    </div>
    <p class="card-verdict" style="margin: 0;">档案评语：${escapeHtml(picked.verdict)}</p>
  `;
  modalLink.href = picked.url;

  if (!modal.open) {
    modal.showModal();
  }
}

function bindEvents() {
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

  cardsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id = btn.dataset.id;
    if (action === 'vote') {
      handleToggleVote(id);
    } else if (action === 'delete') {
      handleDeleteProject(id);
    }
  });

  randomBtn.addEventListener('click', openRandomSpotlight);
  modalReroll.addEventListener('click', openRandomSpotlight);
  modalClose.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });

  fMadness.addEventListener('input', () => {
    fMadnessVal.textContent = fMadness.value;
  });
  fGenius.addEventListener('input', () => {
    fGeniusVal.textContent = fGenius.value;
  });

  openSubmitBtn.addEventListener('click', () => {
    submitError.hidden = true;
    submitModal.showModal();
  });
  submitClose.addEventListener('click', () => submitModal.close());
  submitCancelBtn.addEventListener('click', () => submitModal.close());
  submitModal.addEventListener('click', (e) => {
    if (e.target === submitModal) submitModal.close();
  });

  submitForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitError.hidden = true;

    const user = await ensureSignedIn();
    if (!user) return;

    const formData = new FormData(submitForm);
    const name = String(formData.get('name') || '').trim();
    const category = String(formData.get('category') || 'stunt').trim();
    const tagline = String(formData.get('tagline') || '').trim();
    const description = String(formData.get('description') || '').trim();
    const url = String(formData.get('url') || '').trim();
    const verdict = String(formData.get('verdict') || '').trim();
    const rawTags = String(formData.get('tags') || '');
    const tags = rawTags
      .split(/[,，\s]+/)
      .map((t) => t.trim().slice(0, 30))
      .filter(Boolean)
      .slice(0, 8);
    const madness = Math.min(100, Math.max(1, parseInt(String(formData.get('madness')), 10) || 90));
    const genius = Math.min(100, Math.max(1, parseInt(String(formData.get('genius')), 10) || 85));

    if (!/^https?:\/\/.+/i.test(url)) {
      submitError.textContent = '链接必须以 http:// 或 https:// 开头。';
      submitError.hidden = false;
      return;
    }

    submitSaveBtn.disabled = true;
    submitSaveBtn.textContent = '提交中...';

    try {
      await addDoc(collection(db, 'projects'), {
        name,
        category,
        categoryLabel: CATEGORY_LABELS[category] || '硬核整活',
        tagline,
        description,
        verdict,
        url,
        tags,
        madness,
        genius,
        ownerId: user.uid,
        ownerName: (user.displayName || '匿名极客').slice(0, 80),
        createdAt: Date.now(),
      });
      submitForm.reset();
      fMadnessVal.textContent = '90';
      fGeniusVal.textContent = '85';
      submitModal.close();
    } catch (err) {
      submitError.textContent = '提交失败，请检查输入或稍后重试。';
      submitError.hidden = false;
      handleFirestoreError(err, OperationType.CREATE, 'projects');
    } finally {
      submitSaveBtn.disabled = false;
      submitSaveBtn.textContent = '🚀 提交入馆';
    }
  });
}

async function bootstrap() {
  bindEvents();

  if (window.location.hostname === '127.0.0.1') {
    const normalized = new URL(window.location.href);
    normalized.hostname = 'localhost';
    window.location.replace(normalized.toString());
    return;
  }

  let firebaseConfig;
  try {
    const res = await fetch('/firebase-config.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    firebaseConfig = await res.json();
  } catch (err) {
    showBanner(`<span>无法加载应用配置：${escapeHtml(err.message)}</span>`);
    return;
  }

  const app = initializeApp(firebaseConfig);
  db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
  auth = getAuth(app);

  onAuthStateChanged(auth, (user) => {
    state.user = user;
    renderAuthBar();
    rebuildMyVotes();
    renderCards();
  });

  onSnapshot(
    query(collection(db, 'projects'), orderBy('createdAt', 'desc')),
    (snap) => {
      state.projects = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      state.loaded = true;
      renderCards();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'projects')
  );

  onSnapshot(
    collection(db, 'votes'),
    (snap) => {
      const counts = new Map();
      const allVoteDocs = [];
      snap.forEach((d) => {
        const data = d.data();
        allVoteDocs.push(data);
        if (data.projectId) {
          counts.set(data.projectId, (counts.get(data.projectId) || 0) + 1);
        }
      });
      state.votesByProject = counts;
      state._voteDocs = allVoteDocs;
      rebuildMyVotes();
      renderCards();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'votes')
  );
}

function rebuildMyVotes() {
  const mine = new Set();
  if (state.user && Array.isArray(state._voteDocs)) {
    for (const v of state._voteDocs) {
      if (v.ownerId === state.user.uid && v.projectId) {
        mine.add(v.projectId);
      }
    }
  }
  state.myVotes = mine;
}

bootstrap();
