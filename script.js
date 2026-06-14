/**
 * GreenSteps — script.js
 * Handles navigation, data injection, animations, and interactivity
 */

/* ── STATE ──────────────────────────────────────────── */
const state = {
  currentPage: 'landing',
  darkMode: false,
  likedPosts: new Set(),
};

/* ── SAMPLE DATA ────────────────────────────────────── */
const FEED_POSTS = [
  {
    id: 1,
    user: 'Priya Sharma', handle: '@priya_eco', avatar: 'https://i.pravatar.cc/42?img=5',
    activity: '🌊 River Cleanup', location: 'Ulhas River, Mumbai',
    caption: 'Cleaned 2km stretch of the Ulhas River with 30 volunteers. Collected over 80kg of plastic and industrial waste. Small actions, huge ripple effects! 🌊♻️ #RiverClean #EcoWarrior',
    beforeBg: 'linear-gradient(135deg,#6D4C41,#795548)', afterBg: 'linear-gradient(135deg,#2196F3,#0288D1)',
    pts: '+80 pts', likes: 142, comments: 23, time: '2h ago',
  },
  {
    id: 2,
    user: 'Rahul Mehta', handle: '@rahul_green', avatar: 'https://i.pravatar.cc/42?img=1',
    activity: '🌳 Tree Plantation', location: 'Sanjay Gandhi Park, Mumbai',
    caption: 'Planted 15 native saplings in the national park today with EcoWarriors Mumbai chapter. Each tree absorbs ~22kg CO₂/year. Together we\'re breathing life back into our city! 🌿 #PlantATree',
    beforeBg: 'linear-gradient(135deg,#8D6E63,#A1887F)', afterBg: 'linear-gradient(135deg,#4CAF50,#2E7D32)',
    pts: '+60 pts', likes: 98, comments: 14, time: '5h ago',
  },
  {
    id: 3,
    user: 'Meera Joshi', handle: '@meera_acts', avatar: 'https://i.pravatar.cc/42?img=3',
    activity: '🗑️ Garbage Cleanup', location: 'Juhu Beach, Mumbai',
    caption: 'Sunday morning beach cleanup with my family! We collected 12 bags of waste in just 2 hours. The beach is cleaner, and so is my conscience 😄 Every piece of trash off the beach is a sea turtle saved! 🐢',
    beforeBg: 'linear-gradient(135deg,#616161,#757575)', afterBg: 'linear-gradient(135deg,#FF9800,#F9A825)',
    pts: '+50 pts', likes: 210, comments: 31, time: '1d ago',
  },
  {
    id: 4,
    user: 'Arjun Patel', handle: '@arjun_eco', avatar: 'https://i.pravatar.cc/42?img=9',
    activity: '💧 Water Conservation', location: 'Pune, Maharashtra',
    caption: 'Installed rainwater harvesting system at our community centre. Estimated 50,000 litres saved per year! This is what community action looks like 💪 #WaterConservation #GreenIndia',
    beforeBg: 'linear-gradient(135deg,#455A64,#546E7A)', afterBg: 'linear-gradient(135deg,#00BCD4,#0097A7)',
    pts: '+90 pts', likes: 167, comments: 19, time: '2d ago',
  },
];

const LEADERBOARD = [
  { rank:1,  name:'Rahul Mehta',   avatar:'https://i.pravatar.cc/32?img=1',  pts:24580, score:98, acts:142 },
  { rank:2,  name:'Priya Sharma',  avatar:'https://i.pravatar.cc/32?img=5',  pts:18240, score:95, acts:107 },
  { rank:3,  name:'Arjun Patel',   avatar:'https://i.pravatar.cc/32?img=9',  pts:15920, score:93, acts:96  },
  { rank:4,  name:'Meera Joshi',   avatar:'https://i.pravatar.cc/32?img=3',  pts:13450, score:91, acts:83  },
  { rank:5,  name:'Ayaan Khan',    avatar:'https://i.pravatar.cc/32?img=11', pts:12340, score:90, acts:78  },
  { rank:6,  name:'Sneha Reddy',   avatar:'https://i.pravatar.cc/32?img=6',  pts:11870, score:88, acts:72  },
  { rank:7,  name:'Karan Singh',   avatar:'https://i.pravatar.cc/32?img=8',  pts:10620, score:85, acts:65  },
  { rank:8,  name:'Divya Nair',    avatar:'https://i.pravatar.cc/32?img=7',  pts: 9840, score:83, acts:60  },
  { rank:9,  name:'Rohit Gupta',   avatar:'https://i.pravatar.cc/32?img=12', pts: 8730, score:80, acts:55  },
  { rank:10, name:'Anita Desai',   avatar:'https://i.pravatar.cc/32?img=4',  pts: 7910, score:78, acts:49  },
];

const ORGANIZATIONS = [
  { logo:'🌿', name:'EcoWarriors India',    desc:'Grassroots movement for river and beach cleanups across India.', members:4200, impact:'128K kg waste', type:'NGO' },
  { logo:'🌳', name:'TreeMission Mumbai',   desc:'Urban reforestation — planting 100K trees in Greater Mumbai by 2026.', members:1850, impact:'42K trees', type:'NPO' },
  { logo:'💧', name:'WaterSavers Pune',     desc:'Community-led water conservation and rainwater harvesting initiative.', members:960, impact:'2.4M litres', type:'NGO' },
  { logo:'🌊', name:'Ocean Guardians',      desc:'Marine debris cleanup and coral restoration along India\'s coastline.', members:3100, impact:'84K kg waste', type:'Foundation' },
  { logo:'☀️', name:'SolarFuture Trust',    desc:'Empowering rural communities with clean solar energy solutions.', members:720, impact:'1.2M kWh', type:'Trust' },
  { logo:'♻️', name:'ZeroWaste Collective', desc:'Circular economy advocates promoting waste reduction in urban centres.', members:2450, impact:'56K kg diverted', type:'Collective' },
];

const COUPONS = [
  { icon:'🌿', title:'10% Off Eco Products',           desc:'Valid at 200+ sustainable stores across India.', cost:'500 pts',  code:'ECO10'   },
  { icon:'🛍️', title:'20% Off Sustainable Fashion',    desc:'Partner offer from EcoWear and GreenThreads.', cost:'800 pts',  code:'FASHION20'},
  { icon:'🌳', title:'Free Tree Plantation Certificate',desc:'Plant a tree in your name — legally certified.', cost:'300 pts',  code:'TREE1'   },
  { icon:'☀️', title:'₹200 Solar Gadgets Voucher',      desc:'Redeem at SolarStore partner outlets.',           cost:'1000 pts', code:'SOLAR200' },
  { icon:'🚲', title:'Free Cycle Rental — 1 Day',       desc:'Valid at GreenBike stations in Mumbai & Pune.',   cost:'600 pts',  code:'BIKE1D'  },
  { icon:'💧', title:'15% Off Water Purifiers',         desc:'Eco-certified home water filtration systems.',    cost:'700 pts',  code:'WATER15' },
];

const PRODUCTS = [
  { emoji:'🧴', name:'BambooSip Bottle 750ml',  ecoscore:'A+', price:'₹899',  cat:'bottles'  },
  { emoji:'🌿', name:'Recycled Tote Bag',        ecoscore:'A',  price:'₹299',  cat:'recycled' },
  { emoji:'🎋', name:'Bamboo Toothbrush Set',    ecoscore:'A+', price:'₹199',  cat:'bamboo'   },
  { emoji:'☀️', name:'Solar Phone Charger 10W',  ecoscore:'A',  price:'₹1,299',cat:'solar'    },
  { emoji:'🫙', name:'Glass Food Storage Set',   ecoscore:'A',  price:'₹649',  cat:'recycled' },
  { emoji:'🌱', name:'Organic Cotton Notebook',  ecoscore:'B+', price:'₹349',  cat:'organic'  },
  { emoji:'💡', name:'Solar Garden Lights 4pk',  ecoscore:'A+', price:'₹999',  cat:'solar'    },
  { emoji:'🎍', name:'Bamboo Kitchen Utensils',  ecoscore:'A+', price:'₹449',  cat:'bamboo'   },
  { emoji:'🍃', name:'Organic Herbal Tea Pack',  ecoscore:'A',  price:'₹279',  cat:'organic'  },
  { emoji:'🔋', name:'Recycled Plastic Planter', ecoscore:'B+', price:'₹189',  cat:'recycled' },
  { emoji:'💧', name:'Steel Water Bottle 1L',    ecoscore:'A',  price:'₹599',  cat:'bottles'  },
  { emoji:'🌻', name:'Organic Seed Starter Kit', ecoscore:'A+', price:'₹399',  cat:'organic'  },
];

/* ── LOADING SCREEN ─────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loadingScreen');
    if (loader) loader.classList.add('hidden');
    initApp();
  }, 2000);
});

/* ── APP INIT ───────────────────────────────────────── */
function initApp() {
  setupSidebar();
  setupDarkMode();
  setupTypeToggle();
  injectFeed();
  injectLeaderboard();
  injectOrganizations();
  injectCoupons();
  injectProducts();
  drawChart();
  navigate('landing');
}

/* ── NAVIGATION ─────────────────────────────────────── */
function navigate(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById(`page-${page}`);
  if (target) {
    target.classList.add('active');
    target.scrollIntoView ? target.scrollTop = 0 : null;
    state.currentPage = page;
  }

  // Update nav active states
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.page === page);
  });

  // Show/hide topbar on landing
  const topbar = document.getElementById('topbar');
  const isAuth = ['login','register'].includes(page);
  topbar.style.display = (page === 'landing' || isAuth) ? 'none' : 'flex';

  // Close sidebar on mobile
  if (window.innerWidth < 768) closeSidebar();

  // Scroll top
  document.getElementById('mainContent').scrollTop = 0;
  window.scrollTo(0, 0);

  // Trigger animations for landing
  if (page === 'landing') {
    triggerStatCounters();
  }
}

/* ── SIDEBAR ────────────────────────────────────────── */
function setupSidebar() {
  const menuBtn  = document.getElementById('menuBtn');
  const sidebarClose = document.getElementById('sidebarClose');
  const topbar   = document.getElementById('topbar');

  if (menuBtn)  menuBtn.addEventListener('click', openSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);

  // Hide topbar initially (landing page)
  if (topbar) topbar.style.display = 'none';
}

function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('show');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');
}

/* ── DARK MODE ──────────────────────────────────────── */
function setupDarkMode() {
  const btn = document.getElementById('darkToggle');
  if (btn) btn.addEventListener('click', toggleDark);
}

function toggleDark() {
  state.darkMode = !state.darkMode;
  document.body.classList.toggle('dark-mode', state.darkMode);

  const icon  = document.querySelector('#darkToggle .toggle-icon');
  const label = document.querySelector('#darkToggle .toggle-label');
  const setting = document.getElementById('darkToggleSetting');

  if (icon)  icon.textContent  = state.darkMode ? '☀️' : '🌙';
  if (label) label.textContent = state.darkMode ? 'Light Mode' : 'Dark Mode';
  if (setting) setting.checked = state.darkMode;

  // Redraw chart on mode switch
  drawChart();
}

/* ── NOTIFICATIONS ──────────────────────────────────── */
function toggleNotifications() {
  const panel = document.getElementById('notifPanel');
  panel.classList.toggle('show');

  // Close on outside click
  const close = (e) => {
    if (!panel.contains(e.target) && !e.target.closest('.notif-btn')) {
      panel.classList.remove('show');
      document.removeEventListener('click', close);
    }
  };
  if (panel.classList.contains('show')) {
    setTimeout(() => document.addEventListener('click', close), 100);
  }
}

/* ── ACCOUNT TYPE TOGGLE (register) ─────────────────── */
function setupTypeToggle() {
  document.querySelectorAll('.type-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

/* ── PASSWORD TOGGLE ────────────────────────────────── */
function togglePass(id) {
  const input = document.getElementById(id);
  if (input) input.type = input.type === 'password' ? 'text' : 'password';
}

/* ── FILE PREVIEW ───────────────────────────────────── */
function previewFile(input, previewId) {
  const file = input.files[0];
  if (!file) return;
  const preview = document.getElementById(previewId);
  if (!preview) return;
  const url = URL.createObjectURL(file);
  preview.innerHTML = `<img src="${url}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;" alt="Preview" />`;
}

/* ── SUBMIT TOAST ───────────────────────────────────── */
function showSubmitSuccess() {
  const toast = document.getElementById('submitToast');
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
  // Navigate to dashboard after short delay
  setTimeout(() => navigate('dashboard'), 1500);
}

/* ── STAT COUNTERS ──────────────────────────────────── */
function triggerStatCounters() {
  const nums = document.querySelectorAll('.stat-num[data-target]');
  nums.forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current = Math.min(current + step, target);
      el.textContent = formatNumber(Math.floor(current));
      if (current < target) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  });
}

function formatNumber(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(n >= 10000 ? 0 : 1) + 'K';
  return n.toString();
}

/* ── COMMUNITY FEED ─────────────────────────────────── */
function injectFeed() {
  const container = document.getElementById('feedMain');
  if (!container) return;

  container.innerHTML = FEED_POSTS.map(post => `
    <article class="feed-post glass-card" data-id="${post.id}">
      <div class="fp-header">
        <img src="${post.avatar}" alt="${post.user}" />
        <div class="fp-header-info">
          <b>${post.user}</b>
          <small>${post.handle} · ${post.time} · 📍 ${post.location}</small>
        </div>
        <span class="activity-tag">${post.activity}</span>
      </div>
      <div class="fp-images">
        <div class="feed-img-placeholder" style="background:${post.beforeBg}">
          <span class="fp-img-label">BEFORE</span>
        </div>
        <div class="feed-img-placeholder" style="background:${post.afterBg}">
          <span class="fp-img-label">AFTER</span>
        </div>
      </div>
      <div class="fp-body">
        <p class="fp-caption">${post.caption}</p>
        <p class="fp-pts">🌿 Verified · ${post.pts}</p>
      </div>
      <div class="fp-actions">
        <button class="fp-action-btn like-btn" data-id="${post.id}" onclick="toggleLike(this,${post.id},${post.likes})">
          ❤️ <span class="like-count">${post.likes}</span>
        </button>
        <button class="fp-action-btn" onclick="focusComment(this)">
          💬 ${post.comments}
        </button>
        <button class="fp-action-btn" onclick="sharePost(${post.id})">
          🔗 Share
        </button>
      </div>
    </article>
  `).join('');
}

function toggleLike(btn, id, originalCount) {
  const liked = state.likedPosts.has(id);
  const countEl = btn.querySelector('.like-count');

  if (liked) {
    state.likedPosts.delete(id);
    btn.classList.remove('liked');
    countEl.textContent = originalCount;
  } else {
    state.likedPosts.add(id);
    btn.classList.add('liked');
    countEl.textContent = originalCount + 1;
  }
}

function focusComment(btn) {
  // Simple UX: show a comment prompt
  const article = btn.closest('article');
  if (article.querySelector('.comment-box')) return;
  const box = document.createElement('div');
  box.className = 'comment-box';
  box.style.cssText = 'padding:0 20px 16px;display:flex;gap:10px;';
  box.innerHTML = `
    <input type="text" placeholder="Write a comment…" 
      style="flex:1;padding:8px 14px;border-radius:50px;border:1.5px solid var(--green-light);background:var(--green-xpale);color:var(--text);font-family:var(--font-main);font-size:.84rem;outline:none;"
      onkeydown="if(event.key==='Enter')this.value=''" />
    <button class="btn-primary" style="border-radius:50px;padding:8px 16px;font-size:.8rem;" onclick="this.parentElement.remove()">Post</button>
  `;
  article.appendChild(box);
  box.querySelector('input').focus();
}

function sharePost(id) {
  const toast = document.createElement('div');
  toast.textContent = '🔗 Link copied to clipboard!';
  toast.style.cssText = `
    position:fixed;bottom:32px;left:50%;transform:translateX(-50%);
    background:var(--text);color:var(--bg);
    padding:12px 24px;border-radius:50px;font-size:.85rem;font-weight:600;z-index:999;
    animation:fadeInUp .3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

/* ── LEADERBOARD ────────────────────────────────────── */
function injectLeaderboard() {
  const tbody = document.getElementById('lbTbody');
  if (!tbody) return;

  tbody.innerHTML = LEADERBOARD.slice(3).map(user => `
    <tr>
      <td><span class="lb-rank">#${user.rank}</span></td>
      <td>
        <div class="lb-user">
          <img src="${user.avatar}" alt="${user.name}" />
          ${user.name}
        </div>
      </td>
      <td><span class="lb-score">${user.pts.toLocaleString()}</span></td>
      <td>${user.score}</td>
      <td>${user.acts}</td>
    </tr>
  `).join('');
}

/* ── ORGANIZATIONS ──────────────────────────────────── */
function injectOrganizations() {
  const grid = document.getElementById('orgGrid');
  if (!grid) return;

  grid.innerHTML = ORGANIZATIONS.map(org => `
    <div class="org-card glass-card">
      <span class="org-logo">${org.logo}</span>
      <h3>${org.name}</h3>
      <p class="org-desc">${org.desc}</p>
      <div class="org-meta">
        <span><b>${org.members.toLocaleString()}</b> Members</span>
        <span><b>${org.impact}</b> Impact</span>
      </div>
      <span class="activity-tag" style="display:inline-block;margin-bottom:16px">${org.type}</span>
      <div class="org-btns">
        <button class="btn-primary" onclick="joinOrg(this)">Join</button>
        <button class="btn-ghost">Activities</button>
      </div>
    </div>
  `).join('');
}

function joinOrg(btn) {
  btn.textContent = '✅ Joined!';
  btn.disabled = true;
  btn.style.opacity = '.7';
}

/* ── COUPONS ────────────────────────────────────────── */
function injectCoupons() {
  const grid = document.getElementById('couponsGrid');
  if (!grid) return;

  grid.innerHTML = COUPONS.map(c => `
    <div class="coupon-card">
      <span class="coupon-icon">${c.icon}</span>
      <div class="coupon-title">${c.title}</div>
      <div class="coupon-desc">${c.desc}</div>
      <div class="coupon-cost">⭐ ${c.cost}</div>
      <button class="btn-primary" style="width:100%;border-radius:8px" onclick="redeemCoupon(this,'${c.code}')">Redeem</button>
    </div>
  `).join('');
}

function redeemCoupon(btn, code) {
  btn.textContent = `✅ Redeemed: ${code}`;
  btn.disabled = true;
  btn.style.background = 'var(--green-pale)';
  btn.style.color = 'var(--green)';

  const toast = document.createElement('div');
  toast.textContent = `🎉 Coupon ${code} activated! Check your email.`;
  toast.style.cssText = `
    position:fixed;bottom:32px;left:50%;transform:translateX(-50%);
    background:linear-gradient(135deg,var(--green),var(--green-mid));color:#fff;
    padding:14px 28px;border-radius:50px;font-size:.9rem;font-weight:700;z-index:999;
    box-shadow:0 8px 32px rgba(46,125,50,.35);white-space:nowrap;
    animation:fadeInUp .3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

/* ── MARKETPLACE ────────────────────────────────────── */
function injectProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card glass-card">
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        <div class="product-name">${p.name}</div>
        <div class="product-meta">
          <span class="eco-badge">🌿 ${p.ecoscore}</span>
          <span class="product-price">${p.price}</span>
        </div>
        <button class="btn-primary full" style="border-radius:8px;padding:10px" onclick="viewProduct(this)">View Product</button>
      </div>
    </div>
  `).join('');

  // Setup category buttons
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const catMap = {
        'Reusable Bottles':'bottles','Bamboo Products':'bamboo','Solar Gadgets':'solar',
        'Recycled Products':'recycled','Organic Products':'organic'
      };
      const cat = catMap[btn.textContent] || btn.dataset.cat || 'all';
      injectProducts(cat);
    });
  });
}

function viewProduct(btn) {
  const name = btn.closest('.product-card').querySelector('.product-name').textContent;
  const toast = document.createElement('div');
  toast.textContent = `🛍️ Opening ${name}…`;
  toast.style.cssText = `
    position:fixed;bottom:32px;left:50%;transform:translateX(-50%);
    background:var(--text);color:var(--bg);
    padding:12px 24px;border-radius:50px;font-size:.85rem;font-weight:600;z-index:999;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 1800);
}

/* ── IMPACT CHART ───────────────────────────────────── */
function drawChart() {
  const canvas = document.getElementById('impactChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const dark = state.darkMode;
  const gridColor = dark ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.06)';
  const textColor = dark ? '#A5D6A7' : '#3D5E3F';
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul'];
  const pts    = [120, 180, 145, 240, 200, 310, 280];
  const trees  = [3, 5, 4, 8, 6, 10, 9];

  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const pad = { top:20, right:20, bottom:36, left:44 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top  - pad.bottom;
  const maxPts = 360;

  // Grid lines
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  [0,.25,.5,.75,1].forEach(f => {
    const y = pad.top + chartH * (1 - f);
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + chartW, y);
    ctx.stroke();
    ctx.fillStyle = textColor;
    ctx.font = '10px Plus Jakarta Sans';
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(f * maxPts), pad.left - 6, y + 4);
  });

  // X labels
  ctx.textAlign = 'center';
  months.forEach((m, i) => {
    const x = pad.left + (i / (months.length - 1)) * chartW;
    ctx.fillStyle = textColor;
    ctx.font = '10px Plus Jakarta Sans';
    ctx.fillText(m, x, pad.top + chartH + 20);
  });

  // Area fill for points
  ctx.beginPath();
  months.forEach((_, i) => {
    const x = pad.left + (i / (months.length - 1)) * chartW;
    const y = pad.top + chartH * (1 - pts[i] / maxPts);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.lineTo(pad.left + chartW, pad.top + chartH);
  ctx.lineTo(pad.left, pad.top + chartH);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartH);
  grad.addColorStop(0, dark ? 'rgba(102,187,106,.45)' : 'rgba(46,125,50,.30)');
  grad.addColorStop(1, 'rgba(46,125,50,0)');
  ctx.fillStyle = grad;
  ctx.fill();

  // Line for points
  ctx.beginPath();
  months.forEach((_, i) => {
    const x = pad.left + (i / (months.length - 1)) * chartW;
    const y = pad.top + chartH * (1 - pts[i] / maxPts);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.strokeStyle = dark ? '#81C784' : '#2E7D32';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Dots
  months.forEach((_, i) => {
    const x = pad.left + (i / (months.length - 1)) * chartW;
    const y = pad.top + chartH * (1 - pts[i] / maxPts);
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = dark ? '#A5D6A7' : '#2E7D32';
    ctx.fill();
    ctx.strokeStyle = dark ? '#0D1A0D' : '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Legend
  ctx.fillStyle = dark ? '#81C784' : '#2E7D32';
  ctx.fillRect(pad.left, 4, 14, 4);
  ctx.fillStyle = textColor;
  ctx.font = '10px Plus Jakarta Sans';
  ctx.textAlign = 'left';
  ctx.fillText('Points earned', pad.left + 18, 9);
}

/* ── INTERSECTION OBSERVER for scroll animations ──── */
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('animate-in');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.glass-card, .pillar, .feature-card, .stat-block').forEach(el => {
    observer.observe(el);
  });
}

/* ── MARKETPLACE CATEGORY BUTTONS ───────────────────── */
// (initialized inside injectProducts)

/* ── RESIZE HANDLER ─────────────────────────────────── */
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) closeSidebar();
  drawChart();
});

/* ── INIT ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Scroll animation setup (after DOM ready)
  setTimeout(setupScrollAnimations, 100);

  // Cat btn data-cat attribute fix
  document.querySelectorAll('.cat-btn').forEach(btn => {
    const catMap = {
      'Reusable Bottles':'bottles','Bamboo Products':'bamboo','Solar Gadgets':'solar',
      'Recycled Products':'recycled','Organic Products':'organic', 'All':'all'
    };
    if (!btn.dataset.cat) {
      btn.dataset.cat = catMap[btn.textContent] || 'all';
    }
  });
});