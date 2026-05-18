// ============================================================
// VOTESECURE - SECURE ONLINE ELECTION MANAGEMENT SYSTEM
// Complete Frontend Demo (React-like vanilla JS architecture)
// ============================================================

// ===== MOCK DATA =====
const mockData = {
  users: [
    { id: 1, name: 'Admin User', email: 'admin@votesecure.com', role: 'super_admin', verified: true },
    { id: 2, name: 'Dr. Ahmad Raza', email: 'ahmad@university.edu', role: 'election_creator', verified: true, org: 'National University' },
    { id: 3, name: 'Fatima Khan', email: 'fatima@voter.com', role: 'voter', verified: true },
    { id: 4, name: 'Bilal Hussain', email: 'bilal@corp.com', role: 'election_creator', verified: true, org: 'Tech Corp', status: 'pending' },
  ],

  elections: [
    {
      id: 1, title: 'Student Union Election 2025', category: 'Academic', org: 'National University',
      status: 'active', startDate: '2025-01-10', endDate: '2025-01-15',
      regDeadline: '2025-01-08', maxVoters: 500, registeredVoters: 438,
      description: 'Annual student union election to select president, vice president and secretary for 2025-26 term.',
      creatorId: 2, locked: false,
      candidates: [
        { id: 1, name: 'Ali Hassan', designation: 'Presidential Candidate', votes: 187, manifesto: 'Better labs, better future' },
        { id: 2, name: 'Sara Malik', designation: 'Presidential Candidate', votes: 153, manifesto: 'Inclusive campus for all' },
        { id: 3, name: 'Zaid Ahmed', designation: 'Presidential Candidate', votes: 98, manifesto: 'Innovation & excellence' },
      ]
    },
    {
      id: 2, title: 'Board of Directors 2025', category: 'Corporate', org: 'Tech Corp',
      status: 'upcoming', startDate: '2025-02-01', endDate: '2025-02-03',
      regDeadline: '2025-01-25', maxVoters: 200, registeredVoters: 67,
      description: 'Annual board election to elect 5 members for the board of directors.',
      creatorId: 4, locked: false,
      candidates: [
        { id: 4, name: 'Mariam Tariq', designation: 'Director Candidate', votes: 0, manifesto: 'Growth through technology' },
        { id: 5, name: 'Usman Ghani', designation: 'Director Candidate', votes: 0, manifesto: 'Sustainable operations' },
      ]
    },
    {
      id: 3, title: 'Faculty Senate Election 2024', category: 'Academic', org: 'City College',
      status: 'completed', startDate: '2024-11-01', endDate: '2024-11-05',
      regDeadline: '2024-10-25', maxVoters: 300, registeredVoters: 300,
      description: 'Faculty senate election for academic year 2024-25.',
      creatorId: 2, locked: true,
      candidates: [
        { id: 6, name: 'Prof. Nadia Shah', designation: 'Senate Candidate', votes: 145, manifesto: 'Research first' },
        { id: 7, name: 'Dr. Kamran Mir', designation: 'Senate Candidate', votes: 112, manifesto: 'Faculty welfare' },
        { id: 8, name: 'Asst. Prof. Hira', designation: 'Senate Candidate', votes: 43, manifesto: 'Digital education' },
      ]
    },
  ],

  approvalRequests: [
    {
      id: 1, name: 'Dr. Ahmad Raza', email: 'ahmad@univ.edu', phone: '+92-300-1234567',
      org: 'National University', purpose: 'Student Union Elections 2025', status: 'pending',
      submittedAt: '2025-01-05 09:30'
    },
    {
      id: 2, name: 'Bilal Hussain', email: 'bilal@corp.com', phone: '+92-321-9876543',
      org: 'Tech Corp Ltd', purpose: 'Annual Board Election', status: 'pending',
      submittedAt: '2025-01-06 14:15'
    },
    {
      id: 3, name: 'Sara Qureshi', email: 'sara@ngo.org', phone: '+92-333-5551234',
      org: 'Community NGO', purpose: 'Leadership Election', status: 'approved',
      submittedAt: '2024-12-20 11:00'
    },
  ],

  auditLogs: [
    { id: 1, action: 'Vote Cast', user: 'Voter #0087', detail: 'Student Union Election 2025', type: 'info', time: '2 min ago' },
    { id: 2, action: 'Election Started', user: 'Dr. Ahmad Raza', detail: 'Student Union Election 2025', type: 'success', time: '2 hours ago' },
    { id: 3, action: 'Voter List Locked', user: 'System', detail: 'Max voters reached – 500/500', type: 'warning', time: '3 hours ago' },
    { id: 4, action: 'Secret IDs Sent', user: 'System', detail: '500 emails dispatched', type: 'info', time: '3 hours ago' },
    { id: 5, action: 'Admin Override', user: 'Admin User', detail: 'Added 3 voters manually', type: 'danger', time: '5 hours ago' },
    { id: 6, action: 'Election Approved', user: 'Admin User', detail: 'Board of Directors 2025', type: 'success', time: '1 day ago' },
    { id: 7, action: 'User Registered', user: 'Fatima Khan', detail: 'New voter account', type: 'info', time: '2 days ago' },
  ]
};

// ===== APP STATE =====
let state = {
  currentPage: 'landing',
  currentUser: null,
  currentRole: null,
  modalOpen: null,
  selectedElection: null,
  votedElections: [],
  secretId: null,
  adminTab: 'overview',
  creatorTab: 'my-elections',
  voterTab: 'browse',
  registeredPolls: [1],
  searchQuery: '',
  electionFilter: 'all',
  showSecretIdModal: false,
  voteSelection: null,
  showVoteConfirm: false,
  secretIdInput: '',
  secretIdVerified: false,
  liveVotes: { 1: 0, 2: 0, 3: 0 },
  toasts: [],
  loginForm: { email: '', password: '', role: 'voter' },
  registerForm: { name: '', email: '', phone: '', password: '', org: '', purpose: '' },
  authToken: null,
  newElection: { title: '', description: '', category: '', startDate: '', endDate: '', regDeadline: '', maxVoters: 1000 },
  newCandidate: { name: '', designation: '', manifesto: '' },
  chartInstances: {},
  creatingElection: false,
  addingCandidate: false,
};

// ===== HELPERS =====
function showToast(msg, type = 'success') {
  const id = Date.now();
  state.toasts.push({ id, msg, type });
  renderToasts();
  setTimeout(() => {
    state.toasts = state.toasts.filter(t => t.id !== id);
    renderToasts();
  }, 3500);
}

function renderToasts() {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  container.innerHTML = state.toasts.map(t => `
    <div class="toast ${t.type}">
      <span>${t.type === 'success' ? '✓' : t.type === 'danger' ? '✕' : 'ℹ'}</span>
      ${t.msg}
    </div>
  `).join('');
}

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getStatusBadge(status) {
  const map = {
    active: `<span class="badge badge-active"><span class="badge-dot"></span> Live</span>`,
    upcoming: `<span class="badge badge-upcoming"><span class="badge-dot"></span> Upcoming</span>`,
    completed: `<span class="badge badge-completed"><span class="badge-dot"></span> Completed</span>`,
    pending: `<span class="badge badge-pending"><span class="badge-dot"></span> Pending</span>`,
    approved: `<span class="badge badge-active"><span class="badge-dot"></span> Approved</span>`,
    rejected: `<span class="badge badge-rejected"><span class="badge-dot"></span> Rejected</span>`,
    locked: `<span class="badge badge-locked"><span class="badge-dot"></span> Locked</span>`,
  };
  return map[status] || `<span class="badge">${status}</span>`;
}

function getTotalVotes(election) {
  return election.candidates.reduce((s, c) => s + c.votes, 0);
}

function getWinner(election) {
  return [...election.candidates].sort((a, b) => b.votes - a.votes)[0];
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function navigate(page, data = {}) {
  Object.assign(state, data);
  state.currentPage = page;
  render();
  window.scrollTo(0, 0);
}

// ===== MAIN RENDER =====
function render() {
  const app = document.getElementById('app');
  if (!app) return;

  const page = state.currentPage;

  if (page === 'landing') {
    app.innerHTML = renderLanding();
    attachLandingEvents();
  } else if (page === 'login') {
    app.innerHTML = renderLogin();
    attachAuthEvents();
  } else if (page === 'register') {
    app.innerHTML = renderRegister();
    attachRegisterEvents();
  } else if (page === 'register-creator') {
    app.innerHTML = renderRegisterCreator();
    attachCreatorRegEvents();
  } else if (page === 'admin') {
    app.innerHTML = renderDashboard('admin', renderAdminContent());
    attachDashboardEvents();
  } else if (page === 'creator') {
    app.innerHTML = renderDashboard('creator', renderCreatorContent());
    attachDashboardEvents();
  } else if (page === 'voter') {
    app.innerHTML = renderDashboard('voter', renderVoterContent());
    attachDashboardEvents();
  } else if (page === 'election-detail') {
    app.innerHTML = renderDashboard(state.currentRole || 'voter', renderElectionDetail());
    attachDashboardEvents();
    attachElectionDetailEvents();
  } else if (page === 'vote') {
    app.innerHTML = renderVotingPage();
    attachVotingEvents();
  }

  renderToasts();

  // Draw charts after render
  setTimeout(() => {
    if (page === 'admin' || page === 'creator') drawCharts();
    if (page === 'election-detail') drawResultsChart();
  }, 100);
}

// ===== LANDING PAGE =====
function renderLanding() {
  const elections = mockData.elections;
  const filtered = state.electionFilter === 'all' ? elections :
    elections.filter(e => e.status === state.electionFilter);

  return `
  <div class="landing">
    <nav class="landing-nav">
      <div class="logo-mark" style="display:flex;align-items:center;gap:10px;font-family:var(--font-display);font-size:20px;font-weight:700;">
        <div class="logo-icon">🗳️</div> VoteSecure
      </div>
      <div style="display:flex;gap:10px;">
        <button class="btn btn-outline btn-sm" onclick="navigate('login')">Sign In</button>
        <button class="btn btn-primary btn-sm" onclick="navigate('register')">Get Started</button>
      </div>
    </nav>

    <!-- HERO -->
    <section class="landing-hero">
      <div class="hero-tag">🔐 Secure • Transparent • Trusted</div>
      <h1 class="hero-title">Democracy in the<br><span>Digital Age</span></h1>
      <p class="hero-sub">Run secure, transparent online elections for your organization. From student unions to corporate boards.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-primary btn-lg" onclick="navigate('register')">Start Free Election</button>
        <button class="btn btn-outline btn-lg" style="color:white;border-color:rgba(255,255,255,0.3);" onclick="demoLogin('voter')">Try as Voter →</button>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><div class="hero-stat-value">1,247</div><div class="hero-stat-label">Elections Held</div></div>
        <div class="hero-stat"><div class="hero-stat-value">84K</div><div class="hero-stat-label">Votes Cast</div></div>
        <div class="hero-stat"><div class="hero-stat-value">99.9%</div><div class="hero-stat-label">Uptime</div></div>
        <div class="hero-stat"><div class="hero-stat-value">100%</div><div class="hero-stat-label">Secure</div></div>
      </div>
    </section>

    <!-- ELECTIONS -->
    <section class="landing-section">
      <div class="section-header">
        <div>
          <h2 class="landing-section-title">Active & Upcoming Elections</h2>
          <p class="landing-section-sub">Browse all elections happening on VoteSecure</p>
        </div>
      </div>

      <!-- FILTER TABS -->
      <div class="tabs" style="max-width:380px;">
        <div class="tab ${state.electionFilter==='all'?'active':''}" onclick="setFilter('all')">All</div>
        <div class="tab ${state.electionFilter==='active'?'active':''}" onclick="setFilter('active')">🔴 Live</div>
        <div class="tab ${state.electionFilter==='upcoming'?'active':''}" onclick="setFilter('upcoming')">🔵 Upcoming</div>
        <div class="tab ${state.electionFilter==='completed'?'active':''}" onclick="setFilter('completed')">✅ Completed</div>
      </div>

      <div class="elections-grid">
        ${filtered.map(e => renderElectionCard(e, 'landing')).join('')}
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="landing-section" style="background:var(--bg3);">
      <h2 class="landing-section-title" style="text-align:center;">How VoteSecure Works</h2>
      <p class="landing-section-sub" style="text-align:center;">Three simple roles, one powerful platform</p>
      <div class="grid-3" style="margin-top:32px;">
        ${[
          { icon:'👑', title:'Super Admin', steps:['Receives creator requests','Reviews organization details','Approves or rejects with reason','Monitors all elections & audit logs'] },
          { icon:'🏛️', title:'Election Creator', steps:['Register & get approved','Create elections & add candidates','Set voter limits & deadlines','Start election & view results'] },
          { icon:'🗳️', title:'Voter', steps:['Register on platform','Click "I Want to Participate"','Receive unique Secret ID by email','Cast anonymous vote during window'] },
        ].map(r => `
          <div class="card" style="text-align:center;">
            <div style="font-size:40px;margin-bottom:12px;">${r.icon}</div>
            <h3 class="font-display" style="font-size:17px;margin-bottom:16px;">${r.title}</h3>
            <div style="text-align:left;">
              ${r.steps.map((s,i) => `
                <div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:10px;">
                  <span style="background:var(--accent);color:white;width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;flex-shrink:0;margin-top:1px;">${i+1}</span>
                  <span style="font-size:13px;color:var(--text2);">${s}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- SECURITY FEATURES -->
    <section class="landing-section">
      <h2 class="landing-section-title" style="text-align:center;">Enterprise-Grade Security</h2>
      <p class="landing-section-sub" style="text-align:center;">Built on Supabase with row-level security & encryption</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-top:32px;">
        ${[
          { icon:'🔐', title:'Anonymous Voting', desc:'Secret IDs ensure votes cannot be traced back to voters' },
          { icon:'🛡️', title:'Row Level Security', desc:'Supabase RLS prevents unauthorized data access' },
          { icon:'📧', title:'Email Verification', desc:'All accounts require verified email addresses' },
          { icon:'🔑', title:'Secret Voter IDs', desc:'Unique codes like POLL-A-0001 sent per election' },
          { icon:'🚫', title:'Duplicate Prevention', desc:'One account, one vote per election, enforced by system' },
          { icon:'📋', title:'Full Audit Trail', desc:'Every action logged with timestamp for transparency' },
        ].map(f => `
          <div class="card card-sm" style="display:flex;gap:14px;align-items:flex-start;">
            <span style="font-size:24px;">${f.icon}</span>
            <div>
              <div style="font-weight:600;font-size:14px;margin-bottom:4px;">${f.title}</div>
              <div style="font-size:12px;color:var(--text3);line-height:1.5;">${f.desc}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- CTA -->
    <section class="landing-section" style="background:var(--primary);text-align:center;">
      <h2 style="font-family:var(--font-display);font-size:32px;font-weight:700;color:white;margin-bottom:12px;">Ready to Run Your Election?</h2>
      <p style="color:rgba(255,255,255,0.6);margin-bottom:28px;font-size:16px;">Join 500+ organizations using VoteSecure for transparent, secure elections.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-primary btn-lg" onclick="navigate('register-creator')">Apply as Election Creator</button>
        <button class="btn btn-outline btn-lg" style="color:white;border-color:rgba(255,255,255,0.3);" onclick="navigate('register')">Register as Voter</button>
      </div>
    </section>

    <!-- DEMO ACCESS -->
    <section class="landing-section" style="background:var(--bg3);">
      <h2 class="landing-section-title" style="text-align:center;">Quick Demo Access</h2>
      <p class="landing-section-sub" style="text-align:center;">Explore all features without registering</p>
      <div class="grid-3" style="max-width:600px;margin:24px auto 0;">
        <div class="card" style="text-align:center;cursor:pointer;" onclick="demoLogin('admin')">
          <div style="font-size:32px;margin-bottom:10px;">👑</div>
          <div style="font-family:var(--font-display);font-weight:600;margin-bottom:6px;">Super Admin</div>
          <div style="font-size:12px;color:var(--text3);">Full platform control</div>
          <button class="btn btn-dark btn-sm" style="margin-top:14px;width:100%;">Enter as Admin</button>
        </div>
        <div class="card" style="text-align:center;cursor:pointer;" onclick="demoLogin('creator')">
          <div style="font-size:32px;margin-bottom:10px;">🏛️</div>
          <div style="font-family:var(--font-display);font-weight:600;margin-bottom:6px;">Election Creator</div>
          <div style="font-size:12px;color:var(--text3);">Create & manage elections</div>
          <button class="btn btn-primary btn-sm" style="margin-top:14px;width:100%;">Enter as Creator</button>
        </div>
        <div class="card" style="text-align:center;cursor:pointer;" onclick="demoLogin('voter')">
          <div style="font-size:32px;margin-bottom:10px;">🗳️</div>
          <div style="font-family:var(--font-display);font-weight:600;margin-bottom:6px;">Voter</div>
          <div style="font-size:12px;color:var(--text3);">Browse & vote in elections</div>
          <button class="btn btn-outline btn-sm" style="margin-top:14px;width:100%;">Enter as Voter</button>
        </div>
      </div>
    </section>

    <footer style="background:var(--primary);color:rgba(255,255,255,0.5);text-align:center;padding:24px;font-size:13px;">
      © 2025 VoteSecure — Secure Online Election Management System &nbsp;|&nbsp; Built with React + Supabase
    </footer>
  </div>
  `;
}

function renderElectionCard(e, context) {
  const totalVotes = getTotalVotes(e);
  const voterPct = Math.round((e.registeredVoters / e.maxVoters) * 100);
  const winner = e.status === 'completed' ? getWinner(e) : null;

  return `
  <div class="election-card" onclick="openElection(${e.id})">
    <div class="election-card-header">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        ${getStatusBadge(e.status)}
        <span style="font-size:11px;color:rgba(255,255,255,0.5);">${e.category}</span>
      </div>
      <div class="election-card-title" style="margin-top:12px;">${e.title}</div>
      <div class="election-card-org">🏛️ ${e.org}</div>
    </div>
    <div class="election-card-body">
      <div class="election-meta">
        <div class="election-meta-item">📅 ${formatDate(e.startDate)}</div>
        <div class="election-meta-item">👥 ${e.candidates.length} candidates</div>
      </div>
      <div class="voter-progress">
        <div class="voter-progress-label">
          <span>Voter Registration</span>
          <span>${e.registeredVoters}/${e.maxVoters}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill ${voterPct >= 90 ? 'warning' : ''}" style="width:${voterPct}%"></div>
        </div>
      </div>
      ${e.status === 'active' ? `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">
          <div style="font-size:13px;color:var(--text3);">Total votes: <strong style="color:var(--text);">${totalVotes}</strong></div>
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();openElection(${e.id})">View Live →</button>
        </div>
      ` : e.status === 'upcoming' ? `
        <button class="btn btn-outline btn-sm w-full" style="margin-top:12px;" onclick="event.stopPropagation();joinElection(${e.id})">I Want to Participate</button>
      ` : winner ? `
        <div style="display:flex;align-items:center;gap:8px;margin-top:12px;padding:10px;background:var(--bg3);border-radius:8px;">
          <span>🏆</span>
          <div>
            <div style="font-size:12px;color:var(--text3);">Winner</div>
            <div style="font-size:13px;font-weight:600;">${winner.name}</div>
          </div>
          <div style="margin-left:auto;font-size:12px;color:var(--text3);">${winner.votes} votes</div>
        </div>
      ` : ''}
    </div>
  </div>`;
}

function attachLandingEvents() {}

function setFilter(f) {
  state.electionFilter = f;
  render();
}

function openElection(id) {
  state.selectedElection = id;
  if (state.currentUser) {
    navigate('election-detail', { currentPage: 'election-detail' });
  } else {
    navigate('election-detail', { currentPage: 'election-detail' });
  }
}

function joinElection(id) {
  if (!state.currentUser) {
    showToast('Please sign in to join elections', 'warning');
    navigate('login');
    return;
  }
  if (!state.registeredPolls.includes(id)) {
    state.registeredPolls.push(id);
    showToast('✓ Successfully registered! You will receive your Secret ID when voting opens.', 'success');
    render();
  } else {
    showToast('You are already registered for this election.', 'warning');
  }
}

// ===== LOGIN PAGE =====
function renderLogin() {
  return `
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-logo">
        <div class="auth-logo-mark">
          <div class="logo-icon" style="background:var(--accent);border-radius:10px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:18px;">🗳️</div>
          VoteSecure
        </div>
      </div>
      <h2 class="auth-title">Welcome Back</h2>
      <p class="auth-subtitle">Sign in to your account to continue</p>

      <!-- ROLE SELECT -->
      <div style="margin-bottom:20px;">
        <div class="form-label">Sign in as</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${['voter','election_creator','super_admin'].map((r,i) => {
            const labels = ['Voter','Creator','Admin'];
            const icons = ['🗳️','🏛️','👑'];
            return `
            <div onclick="setLoginRole('${r}')" style="border:2px solid ${state.loginForm.role===r?'var(--accent)':'var(--border)'};border-radius:10px;padding:12px 8px;text-align:center;cursor:pointer;transition:all 0.2s;background:${state.loginForm.role===r?'rgba(233,69,96,0.05)':'transparent'}">
              <div style="font-size:20px;">${icons[i]}</div>
              <div style="font-size:12px;font-weight:500;margin-top:4px;color:${state.loginForm.role===r?'var(--accent)':'var(--text2)'};">${labels[i]}</div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Email Address</label>
        <input class="form-control" type="email" id="login-email" placeholder="your@email.com" value="${state.loginForm.email}">
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <input class="form-control" type="password" id="login-password" placeholder="••••••••">
      </div>

      <div style="display:flex;justify-content:flex-end;margin:-8px 0 16px;">
        <a style="font-size:13px;color:var(--accent);cursor:pointer;">Forgot Password?</a>
      </div>

      <!-- CAPTCHA mock -->
      <div class="captcha-box">
        <input type="checkbox" id="captcha-cb" style="width:18px;height:18px;">
        <label for="captcha-cb" style="font-size:13px;color:var(--text2);">I'm not a robot</label>
        <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" style="width:24px;height:24px;margin-left:auto;opacity:0.5;" alt="">
      </div>

      <button class="btn btn-primary w-full" id="login-btn">Sign In →</button>

      <div style="margin-top:20px;">
        <div style="text-align:center;font-size:13px;color:var(--text3);margin-bottom:14px;">Quick demo access</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          <button class="btn btn-outline btn-sm" onclick="demoLogin('admin')">👑 Admin</button>
          <button class="btn btn-outline btn-sm" onclick="demoLogin('creator')">🏛️ Creator</button>
          <button class="btn btn-outline btn-sm" onclick="demoLogin('voter')">🗳️ Voter</button>
        </div>
      </div>

      <div class="auth-switch">
        Don't have an account? <a onclick="navigate('register')">Register here</a>
      </div>
      <div style="text-align:center;margin-top:10px;">
        <a onclick="navigate('landing')" style="font-size:13px;color:var(--text3);cursor:pointer;">← Back to Home</a>
      </div>
    </div>
  </div>`;
}

function setLoginRole(role) {
  state.loginForm.role = role;
  render();
}

function getApiBase() {
  // allow override via window.API_BASE_URL; default relative so Vercel works
  return window.API_BASE_URL || '';
}

async function apiPost(path, body) {
  const res = await fetch(`${getApiBase()}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error || `Request failed with status ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

function attachAuthEvents() {
  document.getElementById('login-btn')?.addEventListener('click', async () => {
    const email = document.getElementById('login-email')?.value;
    const password = document.getElementById('login-password')?.value;
    if (!email || !password) { showToast('Please enter email and password', 'danger'); return; }

    try {
      const role = state.loginForm.role;
      const resp = await apiPost('/api/auth/login', { email, password });
      state.authToken = resp?.token || null;

      // keep existing role-driven UI (until backend returns role)
      const roleMap = { voter: 'voter', election_creator: 'creator', super_admin: 'admin' };
      state.currentRole = roleMap[role];

      // best-effort user mapping for UI
      state.currentUser = mockData.users.find(u => u.role === (role === 'super_admin' ? 'super_admin' : role === 'election_creator' ? 'election_creator' : 'voter')) || null;

      showToast('Signed in successfully', 'success');
      navigate(state.currentRole);
    } catch (err) {
      showToast(err.message || 'Login failed', 'danger');
    }
  });
}


function demoLogin(role) {
  const userMap = {
    admin: { user: mockData.users[0], role: 'admin' },
    creator: { user: mockData.users[1], role: 'creator' },
    voter: { user: mockData.users[2], role: 'voter' },
  };
  const { user, role: r } = userMap[role];
  state.currentUser = user;
  state.currentRole = r;
  showToast(`Logged in as ${user.name}`, 'success');
  navigate(r);
}

// ===== REGISTER =====
function renderRegister() {
  return `
  <div class="auth-page">
    <div class="auth-card" style="max-width:500px;">
      <div class="auth-logo">
        <div class="auth-logo-mark">
          <div class="logo-icon" style="background:var(--accent);border-radius:10px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:18px;">🗳️</div>
          VoteSecure
        </div>
      </div>
      <h2 class="auth-title">Create Account</h2>
      <p class="auth-subtitle">Register as a voter to participate in elections</p>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Full Name *</label>
          <input class="form-control" type="text" id="reg-name" placeholder="Your full name">
        </div>
        <div class="form-group">
          <label class="form-label">Phone Number *</label>
          <input class="form-control" type="tel" id="reg-phone" placeholder="+92-XXX-XXXXXXX">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Email Address *</label>
        <input class="form-control" type="email" id="reg-email" placeholder="your@email.com">
      </div>
      <div class="form-group">
        <label class="form-label">Password *</label>
        <input class="form-control" type="password" id="reg-password" placeholder="Min. 8 characters" oninput="checkPasswordStrength(this.value)">
        <div class="password-strength" style="margin-top:6px;">
          <div class="password-strength-fill" id="pw-strength" style="width:0%;background:var(--danger);"></div>
        </div>
        <div id="pw-strength-label" style="font-size:11px;color:var(--text3);margin-top:3px;"></div>
      </div>
      <div class="form-group">
        <label class="form-label">Confirm Password *</label>
        <input class="form-control" type="password" id="reg-confirm" placeholder="Repeat password">
      </div>

      <div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:20px;padding:14px;background:var(--bg);border-radius:10px;border:1px solid var(--border);">
        <input type="checkbox" id="terms-cb" style="width:16px;height:16px;flex-shrink:0;margin-top:2px;">
        <label for="terms-cb" style="font-size:13px;color:var(--text2);line-height:1.5;cursor:pointer;">I agree to the <a style="color:var(--accent);">Terms of Service</a> and <a style="color:var(--accent);">Privacy Policy</a>. I consent to receiving election-related emails.</label>
      </div>

      <button class="btn btn-primary w-full" id="register-btn">Create Account & Verify Email →</button>

      <div class="auth-switch">
        Already have an account? <a onclick="navigate('login')">Sign In</a>
      </div>
      <div style="text-align:center;margin-top:10px;">
        <a onclick="navigate('register-creator')" style="font-size:13px;color:var(--info);cursor:pointer;">Want to create elections? Apply as Election Creator →</a>
      </div>
      <div style="text-align:center;margin-top:8px;">
        <a onclick="navigate('landing')" style="font-size:13px;color:var(--text3);cursor:pointer;">← Back to Home</a>
      </div>
    </div>
  </div>`;
}

function checkPasswordStrength(pw) {
  const fill = document.getElementById('pw-strength');
  const label = document.getElementById('pw-strength-label');
  if (!fill) return;
  let strength = 0;
  if (pw.length >= 8) strength++;
  if (/[A-Z]/.test(pw)) strength++;
  if (/[0-9]/.test(pw)) strength++;
  if (/[^A-Za-z0-9]/.test(pw)) strength++;
  const pcts = ['0%','30%','55%','80%','100%'];
  const colors = ['var(--danger)','var(--danger)','var(--warning)','var(--warning)','var(--success)'];
  const labels = ['','Weak','Fair','Good','Strong'];
  fill.style.width = pcts[strength];
  fill.style.background = colors[strength];
  label.textContent = labels[strength];
}

function attachRegisterEvents() {
  document.getElementById('register-btn')?.addEventListener('click', () => {
    const name = document.getElementById('reg-name')?.value;
    if (!name) { showToast('Please fill all required fields', 'danger'); return; }
    showToast('✉️ Verification email sent! Please check your inbox.', 'success');
    setTimeout(() => {
      state.currentUser = { id: 99, name, role: 'voter', verified: false };
      state.currentRole = 'voter';
      navigate('voter');
    }, 1000);
  });
}

function renderRegisterCreator() {
  return `
  <div class="auth-page">
    <div class="auth-card" style="max-width:500px;">
      <div class="auth-logo">
        <div class="auth-logo-mark">
          <div class="logo-icon" style="background:var(--accent);border-radius:10px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:18px;">🗳️</div>
          VoteSecure
        </div>
      </div>
      <h2 class="auth-title">Apply as Election Creator</h2>
      <p class="auth-subtitle">Submit your details for admin approval</p>

      <div style="background:rgba(41,128,185,0.08);border:1px solid rgba(41,128,185,0.25);border-radius:10px;padding:14px;margin-bottom:20px;font-size:13px;color:var(--info);">
        ℹ️ Your application will be reviewed by our admin team within 24 hours.
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Full Name *</label>
          <input class="form-control" type="text" placeholder="Your name">
        </div>
        <div class="form-group">
          <label class="form-label">Phone Number *</label>
          <input class="form-control" type="tel" placeholder="+92-XXX-XXXXXXX">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Email Address *</label>
        <input class="form-control" type="email" placeholder="official@organization.com">
      </div>
      <div class="form-group">
        <label class="form-label">Organization Name *</label>
        <input class="form-control" type="text" placeholder="University / Company / NGO">
      </div>
      <div class="form-group">
        <label class="form-label">Election Purpose *</label>
        <textarea class="form-control" placeholder="Describe what election you want to conduct and why..."></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Password *</label>
        <input class="form-control" type="password" placeholder="••••••••">
      </div>

      <button class="btn btn-primary w-full" id="creator-reg-btn">Submit Application →</button>

      <div class="auth-switch">
        Just want to vote? <a onclick="navigate('register')">Register as Voter</a>
      </div>
      <div style="text-align:center;margin-top:8px;">
        <a onclick="navigate('landing')" style="font-size:13px;color:var(--text3);cursor:pointer;">← Back to Home</a>
      </div>
    </div>
  </div>`;
}

function attachCreatorRegEvents() {
  document.getElementById('creator-reg-btn')?.addEventListener('click', () => {
    showToast('✓ Application submitted! Admin will review within 24hrs.', 'success');
    setTimeout(() => navigate('landing'), 1500);
  });
}

// ===== DASHBOARD SHELL =====
function renderDashboard(role, content) {
  const navItems = {
    admin: [
      { icon:'📊', label:'Overview', id:'overview' },
      { icon:'✅', label:'Approval Requests', id:'approvals' },
      { icon:'🗳️', label:'All Elections', id:'elections' },
      { icon:'👥', label:'Users', id:'users' },
      { icon:'📋', label:'Audit Logs', id:'audit' },
      { icon:'📊', label:'Analytics', id:'analytics' },
    ],
    creator: [
      { icon:'📊', label:'Dashboard', id:'overview' },
      { icon:'🗳️', label:'My Elections', id:'my-elections' },
      { icon:'➕', label:'Create Election', id:'create' },
      { icon:'📋', label:'Audit Logs', id:'audit' },
    ],
    voter: [
      { icon:'🏠', label:'Browse Elections', id:'browse' },
      { icon:'🎫', label:'My Registrations', id:'my-polls' },
      { icon:'📊', label:'My Votes', id:'my-votes' },
    ],
  };

  const roleLabels = { admin:'Super Admin', creator:'Election Creator', voter:'Voter' };
  const roleIcons = { admin:'👑', creator:'🏛️', voter:'🗳️' };

  const tabKey = role === 'admin' ? 'adminTab' : role === 'creator' ? 'creatorTab' : 'voterTab';
  const activeTab = state[tabKey];

  return `
  <div class="app-shell">
    <aside class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-mark" onclick="navigate('landing')" style="cursor:pointer;">
          <div class="logo-icon">🗳️</div> VoteSecure
        </div>
      </div>

      <div class="role-switcher">
        <button class="role-btn ${role==='voter'?'active':''}" onclick="demoLogin('voter')">Voter</button>
        <button class="role-btn ${role==='creator'?'active':''}" onclick="demoLogin('creator')">Creator</button>
        <button class="role-btn ${role==='admin'?'active':''}" onclick="demoLogin('admin')">Admin</button>
      </div>

      <div class="sidebar-role">${roleLabels[role]}</div>
      <nav class="sidebar-nav">
        ${navItems[role].map(item => `
          <div class="nav-item ${activeTab===item.id?'active':''}" onclick="setTab('${tabKey}','${item.id}')">
            <span class="nav-icon">${item.icon}</span>
            ${item.label}
          </div>
        `).join('')}
        <hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:12px 0;">
        <div class="nav-item" onclick="navigate('landing')">
          <span class="nav-icon">🌐</span> Public Site
        </div>
      </nav>
      <div class="sidebar-footer">
        <div class="user-card">
          <div class="user-avatar">${getInitials(state.currentUser?.name || 'U')}</div>
          <div class="user-info">
            <div class="user-name">${state.currentUser?.name || 'User'}</div>
            <div class="user-role-badge">${roleIcons[role]} ${roleLabels[role]}</div>
          </div>
          <span style="cursor:pointer;color:rgba(255,255,255,0.4);font-size:14px;" onclick="logout()" title="Logout">⏻</span>
        </div>
      </div>
    </aside>

    <div class="main-content">
      <div class="topbar">
        <div class="topbar-title" id="topbar-title">${getTabTitle(role, activeTab)}</div>
        <div class="topbar-actions">
          ${role === 'creator' ? `<button class="btn btn-primary btn-sm" onclick="setTab('creatorTab','create')">+ New Election</button>` : ''}
          <div style="position:relative;">
            <button class="btn btn-outline btn-sm" onclick="showNotifications()">🔔</button>
          </div>
          <div class="user-avatar" style="width:36px;height:36px;font-size:13px;background:var(--accent2);">${getInitials(state.currentUser?.name || 'U')}</div>
        </div>
      </div>
      <div class="page-content" id="page-content">
        ${content}
      </div>
    </div>
  </div>`;
}

function getTabTitle(role, tab) {
  const titles = {
    overview: 'Overview',
    approvals: 'Approval Requests',
    elections: 'All Elections',
    users: 'User Management',
    audit: 'Audit Logs',
    analytics: 'Analytics',
    'my-elections': 'My Elections',
    create: 'Create Election',
    browse: 'Browse Elections',
    'my-polls': 'My Registrations',
    'my-votes': 'My Votes',
  };
  return titles[tab] || 'Dashboard';
}

function setTab(key, value) {
  state[key] = value;
  render();
}

function logout() {
  state.currentUser = null;
  state.currentRole = null;
  navigate('landing');
  showToast('Signed out successfully', 'success');
}

function showNotifications() {
  showToast('📬 3 new notifications', 'info');
}

function attachDashboardEvents() {}

// ===== ADMIN CONTENT =====
function renderAdminContent() {
  switch (state.adminTab) {
    case 'overview': return renderAdminOverview();
    case 'approvals': return renderAdminApprovals();
    case 'elections': return renderAdminElections();
    case 'users': return renderAdminUsers();
    case 'audit': return renderAuditLogs();
    case 'analytics': return renderAnalytics();
    default: return renderAdminOverview();
  }
}

function renderAdminOverview() {
  const elections = mockData.elections;
  return `
  <div class="stats-grid">
    ${[
      { label:'Total Elections', value:'12', icon:'🗳️', bg:'rgba(233,69,96,0.1)', change:'+3 this month' },
      { label:'Active Elections', value:'3', icon:'🔴', bg:'rgba(13,159,110,0.1)', change:'2 ending soon' },
      { label:'Total Users', value:'1,247', icon:'👥', bg:'rgba(15,52,96,0.1)', change:'+48 this week' },
      { label:'Pending Requests', value:'${mockData.approvalRequests.filter(r=>r.status==="pending").length}', icon:'⏳', bg:'rgba(243,156,18,0.1)', change:'Review required' },
      { label:'Votes Cast Today', value:'438', icon:'✅', bg:'rgba(41,128,185,0.1)', change:'87.6% turnout' },
      { label:'Platform Uptime', value:'99.9%', icon:'⚡', bg:'rgba(26,26,46,0.1)', change:'All systems go' },
    ].map(s => `
      <div class="stat-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <div class="stat-label">${s.label}</div>
            <div class="stat-value">${s.value}</div>
            <div class="stat-change">↑ ${s.change}</div>
          </div>
          <div class="stat-icon" style="background:${s.bg};">${s.icon}</div>
        </div>
      </div>
    `).join('')}
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="section-header">
        <div class="section-title">Election Activity</div>
      </div>
      <div class="chart-container">
        <canvas id="activity-chart"></canvas>
      </div>
    </div>
    <div class="card">
      <div class="section-header">
        <div class="section-title">Pending Approvals</div>
        <button class="btn btn-outline btn-sm" onclick="setTab('adminTab','approvals')">View All</button>
      </div>
      ${mockData.approvalRequests.filter(r => r.status === 'pending').map(r => `
        <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border);">
          <div class="user-avatar" style="background:var(--accent2);">${getInitials(r.name)}</div>
          <div style="flex:1;">
            <div style="font-size:14px;font-weight:500;">${r.name}</div>
            <div style="font-size:12px;color:var(--text3);">${r.org} · ${r.submittedAt}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-success btn-sm" onclick="approveRequest(${r.id})">✓</button>
            <button class="btn btn-danger btn-sm" onclick="rejectRequest(${r.id})">✕</button>
          </div>
        </div>
      `).join('')}
    </div>
  </div>

  <div class="card" style="margin-top:20px;">
    <div class="section-header">
      <div class="section-title">Recent Activity</div>
      <button class="btn btn-outline btn-sm" onclick="setTab('adminTab','audit')">Full Logs</button>
    </div>
    <div class="audit-log">
      ${mockData.auditLogs.slice(0,5).map(l => renderLogEntry(l)).join('')}
    </div>
  </div>`;
}

function renderAdminApprovals() {
  return `
  <div class="card">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Applicant</th>
            <th>Organization</th>
            <th>Purpose</th>
            <th>Submitted</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${mockData.approvalRequests.map(r => `
            <tr>
              <td>
                <div style="display:flex;align-items:center;gap:10px;">
                  <div class="user-avatar" style="width:32px;height:32px;font-size:12px;background:var(--accent2);">${getInitials(r.name)}</div>
                  <div>
                    <div style="font-weight:500;">${r.name}</div>
                    <div style="font-size:12px;color:var(--text3);">${r.email}</div>
                  </div>
                </div>
              </td>
              <td>${r.org}</td>
              <td style="max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.purpose}</td>
              <td style="font-size:12px;color:var(--text3);">${r.submittedAt}</td>
              <td>${getStatusBadge(r.status)}</td>
              <td>
                ${r.status === 'pending' ? `
                  <div style="display:flex;gap:6px;">
                    <button class="btn btn-success btn-sm" onclick="approveRequest(${r.id})">✓ Approve</button>
                    <button class="btn btn-danger btn-sm" onclick="rejectRequest(${r.id})">✕ Reject</button>
                  </div>
                ` : r.status === 'approved' ? `<span style="font-size:12px;color:var(--success);">✓ Approved</span>` : `<span style="font-size:12px;color:var(--danger);">✕ Rejected</span>`}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function approveRequest(id) {
  const req = mockData.approvalRequests.find(r => r.id === id);
  if (req) {
    req.status = 'approved';
    showToast(`✓ ${req.name}'s request approved. Notification email sent.`, 'success');
    render();
  }
}

function rejectRequest(id) {
  const req = mockData.approvalRequests.find(r => r.id === id);
  if (req) {
    req.status = 'rejected';
    showToast(`Request from ${req.name} rejected.`, 'warning');
    render();
  }
}

function renderAdminElections() {
  return `
  <div class="card">
    <div class="search-bar" style="margin-bottom:16px;">
      <span>🔍</span>
      <input type="text" placeholder="Search elections..." oninput="state.searchQuery=this.value;updateElectionList()">
    </div>
    <div class="table-wrapper">
      <table id="admin-elections-table">
        <thead>
          <tr>
            <th>Election</th>
            <th>Category</th>
            <th>Status</th>
            <th>Voters</th>
            <th>Votes Cast</th>
            <th>Creator</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${mockData.elections.map(e => `
            <tr>
              <td>
                <div style="font-weight:500;">${e.title}</div>
                <div style="font-size:12px;color:var(--text3);">${e.org}</div>
              </td>
              <td><span class="badge badge-upcoming">${e.category}</span></td>
              <td>${getStatusBadge(e.status)}</td>
              <td>${e.registeredVoters}/${e.maxVoters}</td>
              <td>${getTotalVotes(e)}</td>
              <td style="font-size:13px;">${mockData.users.find(u=>u.id===e.creatorId)?.name || 'Unknown'}</td>
              <td>
                <div style="display:flex;gap:6px;">
                  <button class="btn btn-outline btn-sm" onclick="openElection(${e.id})">View</button>
                  ${e.status === 'active' ? `<button class="btn btn-danger btn-sm" onclick="stopElection(${e.id})">Stop</button>` : ''}
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function renderAdminUsers() {
  return `
  <div class="card">
    <div class="section-header" style="margin-bottom:16px;">
      <div class="section-title">Registered Users (${mockData.users.length})</div>
    </div>
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Role</th>
            <th>Email Verified</th>
            <th>Organization</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${mockData.users.map(u => `
            <tr>
              <td>
                <div style="display:flex;align-items:center;gap:10px;">
                  <div class="user-avatar" style="width:32px;height:32px;font-size:12px;background:var(--accent2);">${getInitials(u.name)}</div>
                  <div>
                    <div style="font-weight:500;">${u.name}</div>
                    <div style="font-size:12px;color:var(--text3);">${u.email}</div>
                  </div>
                </div>
              </td>
              <td>${getStatusBadge(u.role === 'super_admin' ? 'approved' : u.role === 'election_creator' ? 'upcoming' : 'completed')}<span style="font-size:12px;margin-left:6px;">${u.role.replace('_',' ')}</span></td>
              <td>${u.verified ? '<span style="color:var(--success);">✓ Verified</span>' : '<span style="color:var(--danger);">✕ Unverified</span>'}</td>
              <td style="font-size:13px;">${u.org || '—'}</td>
              <td>
                <button class="btn btn-outline btn-sm">View</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function renderAuditLogs() {
  return `
  <div class="card">
    <div class="section-header">
      <div class="section-title">Audit Trail</div>
      <button class="btn btn-outline btn-sm" onclick="showToast('Logs downloaded as CSV','success')">📥 Download CSV</button>
    </div>
    <div style="display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap;">
      ${['All','Login','Vote','Approval','Edit','Override'].map(f => `
        <button class="btn btn-outline btn-sm" onclick="showToast('Filtered: ${f}','info')">${f}</button>
      `).join('')}
    </div>
    <div class="audit-log">
      ${mockData.auditLogs.map(l => renderLogEntry(l)).join('')}
    </div>
  </div>`;
}

function renderLogEntry(l) {
  const dotClass = { success:'', danger:'danger', warning:'warning', info:'info' }[l.type] || '';
  return `
  <div class="log-entry">
    <div class="log-dot ${dotClass}"></div>
    <div>
      <div class="log-action">${l.action}</div>
      <div class="log-meta">${l.user} • ${l.detail} • ${l.time}</div>
    </div>
  </div>`;
}

function renderAnalytics() {
  return `
  <div class="grid-2">
    <div class="card">
      <div class="section-title" style="margin-bottom:16px;">Voter Turnout by Election</div>
      <div class="chart-container">
        <canvas id="turnout-chart"></canvas>
      </div>
    </div>
    <div class="card">
      <div class="section-title" style="margin-bottom:16px;">Elections by Category</div>
      <div class="chart-container">
        <canvas id="category-chart"></canvas>
      </div>
    </div>
  </div>
  <div class="card" style="margin-top:20px;">
    <div class="section-title" style="margin-bottom:16px;">Monthly Elections Trend</div>
    <div class="chart-container">
      <canvas id="trend-chart"></canvas>
    </div>
  </div>`;
}

// ===== CREATOR CONTENT =====
function renderCreatorContent() {
  switch (state.creatorTab) {
    case 'overview': return renderCreatorOverview();
    case 'my-elections': return renderMyElections();
    case 'create': return renderCreateElection();
    case 'audit': return renderAuditLogs();
    default: return renderCreatorOverview();
  }
}

function renderCreatorOverview() {
  const myElections = mockData.elections.filter(e => e.creatorId === 2);
  return `
  <div class="stats-grid">
    ${[
      { label:'My Elections', value:myElections.length, icon:'🗳️' },
      { label:'Total Voters', value:myElections.reduce((s,e)=>s+e.registeredVoters,0), icon:'👥' },
      { label:'Votes Cast', value:myElections.reduce((s,e)=>s+getTotalVotes(e),0), icon:'✅' },
      { label:'Completed', value:myElections.filter(e=>e.status==='completed').length, icon:'🏆' },
    ].map(s => `
      <div class="stat-card">
        <div class="stat-label">${s.label}</div>
        <div class="stat-value">${s.value}</div>
        <div class="stat-icon" style="background:rgba(233,69,96,0.1);float:right;margin-top:-40px;">${s.icon}</div>
      </div>
    `).join('')}
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="section-title" style="margin-bottom:16px;">My Elections</div>
      ${myElections.map(e => `
        <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border);">
          <div style="flex:1;">
            <div style="font-weight:500;font-size:14px;">${e.title}</div>
            <div style="font-size:12px;color:var(--text3);">${formatDate(e.startDate)}</div>
          </div>
          ${getStatusBadge(e.status)}
          <button class="btn btn-outline btn-sm" onclick="openElection(${e.id})">Manage</button>
        </div>
      `).join('')}
    </div>
    <div class="card">
      <div class="section-title" style="margin-bottom:16px;">Results Summary</div>
      <div class="chart-container">
        <canvas id="creator-results-chart"></canvas>
      </div>
    </div>
  </div>`;
}

function renderMyElections() {
  const myElections = mockData.elections.filter(e => e.creatorId === 2);
  return `
  <div class="section-header">
    <div class="section-title">My Elections (${myElections.length})</div>
    <button class="btn btn-primary btn-sm" onclick="setTab('creatorTab','create')">+ New Election</button>
  </div>
  <div class="elections-grid">
    ${myElections.map(e => `
      <div class="election-card">
        <div class="election-card-header">
          <div style="display:flex;justify-content:space-between;">
            ${getStatusBadge(e.status)}
            ${e.status === 'active' ? `<button class="btn btn-danger btn-sm" onclick="stopElection(${e.id})">⏹ Stop</button>` :
              e.status === 'upcoming' ? `<button class="btn btn-success btn-sm" onclick="startElection(${e.id})">▶ Start</button>` : ''}
          </div>
          <div class="election-card-title" style="margin-top:12px;">${e.title}</div>
          <div class="election-card-org">👥 ${e.registeredVoters}/${e.maxVoters} voters</div>
        </div>
        <div class="election-card-body">
          <div class="voter-progress">
            <div class="voter-progress-label">
              <span>Registration</span>
              <span>${Math.round(e.registeredVoters/e.maxVoters*100)}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" style="width:${Math.round(e.registeredVoters/e.maxVoters*100)}%;"></div>
            </div>
          </div>
          <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="openElection(${e.id})">📊 Results</button>
            <button class="btn btn-outline btn-sm" onclick="showToast('Secret IDs sent to all ${e.registeredVoters} voters!','success')">📧 Send IDs</button>
            ${e.locked ? `<span class="badge badge-locked">🔒 Locked</span>` : `<button class="btn btn-outline btn-sm" onclick="lockVoterList(${e.id})">🔒 Lock List</button>`}
          </div>
        </div>
      </div>
    `).join('')}
  </div>`;
}

function renderCreateElection() {
  return `
  <div class="card" style="max-width:700px;">
    <div class="section-title" style="margin-bottom:6px;">Create New Election</div>
    <p style="font-size:13px;color:var(--text3);margin-bottom:24px;">Fill in the details to set up your election</p>

    <!-- STEPPER -->
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:28px;">
      ${['Election Details','Candidates','Settings','Review'].map((s,i) => `
        <div style="display:flex;align-items:center;gap:8px;flex:1;">
          <div style="display:flex;align-items:center;gap:8px;">
            <div style="width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;${i===0?'background:var(--accent);color:white;':'background:var(--bg3);color:var(--text3);'}">${i+1}</div>
            <span style="font-size:12px;font-weight:${i===0?'500':'400'};color:${i===0?'var(--text)':'var(--text3)'};">${s}</span>
          </div>
          ${i<3?`<div style="flex:1;height:1px;background:var(--border);"></div>`:''}
        </div>
      `).join('')}
    </div>

    <div class="form-group">
      <label class="form-label">Election Title *</label>
      <input class="form-control" type="text" id="el-title" placeholder="e.g. Student Union Election 2025" value="${state.newElection.title}">
    </div>
    <div class="form-group">
      <label class="form-label">Election Description *</label>
      <textarea class="form-control" id="el-desc" placeholder="Describe the purpose and process of this election...">${state.newElection.description}</textarea>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Category *</label>
        <select class="form-control" id="el-category">
          <option value="">Select category</option>
          <option>Academic</option>
          <option>Corporate</option>
          <option>Government</option>
          <option>NGO / Non-profit</option>
          <option>Community</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Maximum Voters *</label>
        <input class="form-control" type="number" id="el-maxvoters" placeholder="e.g. 1000" value="${state.newElection.maxVoters}" min="10">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Start Date & Time *</label>
        <input class="form-control" type="datetime-local" id="el-start">
      </div>
      <div class="form-group">
        <label class="form-label">End Date & Time *</label>
        <input class="form-control" type="datetime-local" id="el-end">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Registration Deadline *</label>
      <input class="form-control" type="datetime-local" id="el-deadline">
    </div>

    <hr class="divider">
    <div class="section-title" style="margin-bottom:16px;">Add Candidates</div>

    <!-- Existing candidates preview -->
    <div id="candidates-preview" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin-bottom:16px;">
      <div class="candidate-card" style="cursor:default;">
        <div class="candidate-photo">AH</div>
        <div class="candidate-name">Ali Hassan</div>
        <div class="candidate-designation">Sample Candidate</div>
        <button class="btn btn-danger btn-sm" style="width:100%;margin-top:8px;">Remove</button>
      </div>
    </div>

    <div class="card card-sm" style="background:var(--bg3);">
      <div style="font-size:13px;font-weight:500;margin-bottom:12px;">+ Add New Candidate</div>
      <div class="form-row">
        <div class="form-group" style="margin-bottom:0;">
          <input class="form-control" type="text" id="cand-name" placeholder="Candidate Name">
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <input class="form-control" type="text" id="cand-designation" placeholder="Designation/Title">
        </div>
      </div>
      <textarea class="form-control" style="margin-top:10px;" id="cand-manifesto" placeholder="Candidate manifesto/description..." rows="2"></textarea>
      <button class="btn btn-outline btn-sm" style="margin-top:10px;" onclick="addCandidate()">+ Add Candidate</button>
    </div>

    <hr class="divider">
    <div style="display:flex;gap:12px;justify-content:flex-end;">
      <button class="btn btn-outline" onclick="setTab('creatorTab','my-elections')">Cancel</button>
      <button class="btn btn-primary" onclick="saveElection()">Save as Draft</button>
      <button class="btn btn-success" onclick="publishElection()">✓ Publish Election</button>
    </div>
  </div>`;
}

function addCandidate() {
  const name = document.getElementById('cand-name')?.value;
  if (!name) { showToast('Please enter candidate name', 'danger'); return; }
  showToast(`✓ Candidate "${name}" added`, 'success');
  if (document.getElementById('cand-name')) document.getElementById('cand-name').value = '';
}

function saveElection() {
  const title = document.getElementById('el-title')?.value;
  if (!title) { showToast('Please enter election title', 'danger'); return; }
  showToast('Draft saved successfully', 'success');
}

function publishElection() {
  const title = document.getElementById('el-title')?.value || 'New Election';
  showToast(`🎉 Election "${title}" published! Voters can now register.`, 'success');
  setTimeout(() => setTab('creatorTab', 'my-elections'), 1000);
}

function startElection(id) {
  const e = mockData.elections.find(el => el.id === id);
  if (e) { e.status = 'active'; showToast(`▶ "${e.title}" started! Secret IDs sent to all voters.`, 'success'); render(); }
}

function stopElection(id) {
  const e = mockData.elections.find(el => el.id === id);
  if (e) { e.status = 'completed'; showToast(`⏹ "${e.title}" stopped. Final results locked.`, 'warning'); render(); }
}

function lockVoterList(id) {
  const e = mockData.elections.find(el => el.id === id);
  if (e) { e.locked = true; showToast(`🔒 Voter list for "${e.title}" locked. No new registrations.`, 'success'); render(); }
}

// ===== VOTER CONTENT =====
function renderVoterContent() {
  switch (state.voterTab) {
    case 'browse': return renderBrowseElections();
    case 'my-polls': return renderMyRegistrations();
    case 'my-votes': return renderMyVotes();
    default: return renderBrowseElections();
  }
}

function renderBrowseElections() {
  return `
  <div class="search-bar">
    <span>🔍</span>
    <input type="text" placeholder="Search elections by name, organization..." oninput="state.searchQuery=this.value;">
    <select style="border:none;background:none;font-size:13px;color:var(--text3);outline:none;">
      <option>All Categories</option>
      <option>Academic</option>
      <option>Corporate</option>
    </select>
  </div>

  <div class="tabs">
    <div class="tab ${state.electionFilter==='all'?'active':''}" onclick="setFilter('all')">All Elections</div>
    <div class="tab ${state.electionFilter==='active'?'active':''}" onclick="setFilter('active')">🔴 Live Now</div>
    <div class="tab ${state.electionFilter==='upcoming'?'active':''}" onclick="setFilter('upcoming')">🔵 Upcoming</div>
    <div class="tab ${state.electionFilter==='completed'?'active':''}" onclick="setFilter('completed')">✅ Completed</div>
  </div>

  <div class="elections-grid">
    ${mockData.elections
      .filter(e => state.electionFilter === 'all' || e.status === state.electionFilter)
      .map(e => renderElectionCard(e, 'voter')).join('')}
  </div>`;
}

function renderMyRegistrations() {
  const myElections = mockData.elections.filter(e => state.registeredPolls.includes(e.id));
  return `
  <div class="section-header">
    <div class="section-title">My Registered Elections (${myElections.length})</div>
  </div>
  ${myElections.length === 0 ? `
    <div class="empty-state">
      <div class="empty-state-icon">🗳️</div>
      <div class="empty-state-title">No registrations yet</div>
      <div class="empty-state-sub">Browse elections and click "I Want to Participate"</div>
      <button class="btn btn-primary" style="margin-top:16px;" onclick="setTab('voterTab','browse')">Browse Elections</button>
    </div>
  ` : myElections.map(e => `
    <div class="card" style="margin-bottom:16px;">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
        <div style="flex:1;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
            <div style="font-family:var(--font-display);font-size:17px;font-weight:600;">${e.title}</div>
            ${getStatusBadge(e.status)}
          </div>
          <div style="font-size:13px;color:var(--text3);">🏛️ ${e.org} &nbsp;•&nbsp; 📅 ${formatDate(e.startDate)} – ${formatDate(e.endDate)}</div>
        </div>
        <div>
          ${e.status === 'active' && !state.votedElections.includes(e.id) ? `
            <button class="btn btn-primary" onclick="goVote(${e.id})">🗳️ Cast Vote</button>
          ` : e.status === 'active' ? `
            <span class="badge badge-active">✓ Vote Cast</span>
          ` : e.status === 'upcoming' ? `
            <div class="secret-id-box" style="padding:12px;min-width:200px;">
              <div style="font-size:11px;color:rgba(255,255,255,0.5);">Your Secret ID</div>
              <div class="secret-id-value" style="font-size:16px;">****${Math.floor(1000+Math.random()*9000)}</div>
              <div style="font-size:10px;color:rgba(255,255,255,0.4);">Sent to your email</div>
            </div>
          ` : `<button class="btn btn-outline btn-sm" onclick="openElection(${e.id})">View Results</button>`}
        </div>
      </div>
    </div>
  `).join('')}`;
}

function renderMyVotes() {
  const votedElections = mockData.elections.filter(e => state.votedElections.includes(e.id));
  return `
  <div class="section-title" style="margin-bottom:20px;">My Voting History</div>
  ${votedElections.length === 0 ? `
    <div class="empty-state">
      <div class="empty-state-icon">🗳️</div>
      <div class="empty-state-title">No votes cast yet</div>
      <div class="empty-state-sub">Your anonymous votes will appear here after voting</div>
    </div>
  ` : votedElections.map(e => `
    <div class="card" style="margin-bottom:16px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-weight:600;">${e.title}</div>
          <div style="font-size:12px;color:var(--text3);">Voted on ${formatDate(e.startDate)}</div>
        </div>
        <span class="badge badge-active">✓ Vote Recorded</span>
      </div>
      <div style="margin-top:12px;padding:12px;background:var(--bg);border-radius:8px;font-size:13px;color:var(--text3);">
        🔐 Your vote is anonymous and cannot be traced back to you.
      </div>
    </div>
  `).join('')}`;
}

function goVote(id) {
  state.selectedElection = id;
  state.voteSelection = null;
  state.secretIdVerified = false;
  state.secretIdInput = '';
  navigate('vote');
}

// ===== ELECTION DETAIL =====
function renderElectionDetail() {
  const e = mockData.elections.find(el => el.id === state.selectedElection);
  if (!e) return '<div>Election not found</div>';
  const totalVotes = getTotalVotes(e);
  const winner = getWinner(e);
  const isRegistered = state.registeredPolls.includes(e.id);
  const hasVoted = state.votedElections.includes(e.id);

  return `
  <div style="max-width:900px;">
    <!-- BACK -->
    <button class="btn btn-outline btn-sm" style="margin-bottom:20px;" onclick="goBack()">← Back</button>

    <!-- HEADER -->
    <div class="card" style="background:linear-gradient(135deg,var(--primary),var(--accent2));color:white;margin-bottom:20px;">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
        <div>
          <div style="font-size:12px;color:rgba(255,255,255,0.5);margin-bottom:6px;">${e.category} · ${e.org}</div>
          <h1 style="font-family:var(--font-display);font-size:24px;font-weight:700;color:white;margin-bottom:8px;">${e.title}</h1>
          <p style="font-size:14px;color:rgba(255,255,255,0.7);max-width:500px;">${e.description}</p>
        </div>
        <div style="text-align:right;">
          ${getStatusBadge(e.status)}
          ${e.status === 'active' ? `
            <div class="countdown-grid" style="justify-content:flex-end;margin-top:12px;">
              <div class="countdown-unit"><div class="countdown-value" id="cd-h">02</div><div class="countdown-label">Hrs</div></div>
              <div class="countdown-unit"><div class="countdown-value" id="cd-m">47</div><div class="countdown-label">Min</div></div>
              <div class="countdown-unit"><div class="countdown-value" id="cd-s">32</div><div class="countdown-label">Sec</div></div>
            </div>
          ` : ''}
        </div>
      </div>

      <div style="display:flex;gap:24px;margin-top:20px;flex-wrap:wrap;">
        <div><div style="font-size:11px;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:1px;">Start</div><div style="color:white;font-size:13px;margin-top:3px;">${formatDate(e.startDate)}</div></div>
        <div><div style="font-size:11px;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:1px;">End</div><div style="color:white;font-size:13px;margin-top:3px;">${formatDate(e.endDate)}</div></div>
        <div><div style="font-size:11px;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:1px;">Reg. Deadline</div><div style="color:white;font-size:13px;margin-top:3px;">${formatDate(e.regDeadline)}</div></div>
        <div><div style="font-size:11px;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:1px;">Max Voters</div><div style="color:white;font-size:13px;margin-top:3px;">${e.maxVoters.toLocaleString()}</div></div>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:20px;">
      <!-- LEFT: STATS + ACTION -->
      <div>
        <div class="card" style="margin-bottom:16px;">
          <div class="section-title" style="margin-bottom:14px;">Election Stats</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            ${[
              { label:'Registered Voters', value:e.registeredVoters },
              { label:'Votes Cast', value:totalVotes },
              { label:'Turnout', value: totalVotes > 0 ? Math.round(totalVotes/e.registeredVoters*100)+'%' : '0%' },
              { label:'Candidates', value:e.candidates.length },
            ].map(s => `
              <div style="background:var(--bg);border-radius:10px;padding:14px;">
                <div style="font-size:11px;color:var(--text3);margin-bottom:4px;">${s.label}</div>
                <div style="font-family:var(--font-display);font-size:20px;font-weight:700;">${s.value}</div>
              </div>
            `).join('')}
          </div>

          <div class="voter-progress" style="margin-top:16px;">
            <div class="voter-progress-label">
              <span>Voter Capacity</span>
              <span>${e.registeredVoters}/${e.maxVoters}</span>
            </div>
            <div class="progress-bar" style="height:8px;">
              <div class="progress-fill" style="width:${Math.round(e.registeredVoters/e.maxVoters*100)}%;"></div>
            </div>
          </div>
        </div>

        ${e.status === 'active' && state.currentRole === 'voter' && isRegistered && !hasVoted ? `
          <div class="card" style="border:2px solid var(--accent);">
            <div style="font-size:13px;color:var(--text3);margin-bottom:12px;">✅ You are registered. The election is now open!</div>
            <button class="btn btn-primary w-full btn-lg" onclick="goVote(${e.id})">🗳️ Cast My Vote</button>
          </div>
        ` : e.status === 'upcoming' && state.currentRole === 'voter' && !isRegistered ? `
          <div class="card" style="border:2px solid var(--info);">
            <div style="font-weight:600;margin-bottom:8px;">Want to participate?</div>
            <div style="font-size:13px;color:var(--text3);margin-bottom:14px;">Registration closes on ${formatDate(e.regDeadline)}</div>
            <button class="btn btn-primary w-full" onclick="joinElection(${e.id})">I Want to Participate 🙋</button>
          </div>
        ` : e.status === 'upcoming' && state.currentRole === 'voter' && isRegistered ? `
          <div class="card" style="background:var(--bg);border:1px solid var(--success);">
            <div style="color:var(--success);font-weight:600;margin-bottom:8px;">✓ You're Registered!</div>
            <div style="font-size:13px;color:var(--text3);">You'll receive your Secret ID when the election starts.</div>
          </div>
        ` : hasVoted ? `
          <div class="card" style="background:var(--bg);text-align:center;padding:24px;">
            <div style="font-size:32px;margin-bottom:8px;">✅</div>
            <div style="font-weight:600;margin-bottom:4px;">Vote Recorded</div>
            <div style="font-size:13px;color:var(--text3);">Your anonymous vote has been counted.</div>
          </div>
        ` : ''}
      </div>

      <!-- RIGHT: LIVE RESULTS -->
      <div class="card">
        <div class="section-header">
          <div class="section-title">${e.status === 'completed' ? '🏆 Final Results' : '📊 Live Vote Count'}</div>
          ${e.status === 'active' ? `<span class="badge badge-active"><span class="badge-dot"></span> Live</span>` : ''}
        </div>

        ${e.status === 'completed' ? `
          <div class="winner-banner">
            <div class="winner-crown">🏆</div>
            <div class="winner-name">${winner.name}</div>
            <div class="winner-votes">${winner.votes} votes · ${totalVotes > 0 ? Math.round(winner.votes/totalVotes*100) : 0}% of total</div>
          </div>
        ` : ''}

        <div>
          ${[...e.candidates].sort((a,b) => b.votes - a.votes).map((c, i) => {
            const pct = totalVotes > 0 ? Math.round((c.votes / totalVotes) * 100) : 0;
            return `
            <div style="margin-bottom:16px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                ${i === 0 && e.status === 'completed' ? `<span style="font-size:16px;">🥇</span>` :
                  i === 1 ? `<span style="font-size:16px;">🥈</span>` :
                  i === 2 ? `<span style="font-size:16px;">🥉</span>` : `<span style="font-size:16px;opacity:0.3;">#${i+1}</span>`}
                <div class="candidate-photo" style="width:36px;height:36px;font-size:14px;flex-shrink:0;">${getInitials(c.name)}</div>
                <div style="flex:1;">
                  <div style="font-weight:500;font-size:14px;">${c.name}</div>
                  <div style="font-size:12px;color:var(--text3);">${c.designation}</div>
                </div>
                <div style="text-align:right;">
                  <div style="font-family:var(--font-display);font-weight:700;font-size:16px;">${pct}%</div>
                  <div style="font-size:11px;color:var(--text3);">${c.votes} votes</div>
                </div>
              </div>
              <div class="progress-bar" style="height:8px;">
                <div class="progress-fill ${i===0?'success':''}" style="width:${pct}%;transition:width 1s ease;"></div>
              </div>
            </div>`;
          }).join('')}
        </div>

        <div class="chart-container" style="height:200px;margin-top:16px;">
          <canvas id="results-chart"></canvas>
        </div>
      </div>
    </div>

    <!-- CANDIDATES -->
    <div class="card">
      <div class="section-title" style="margin-bottom:16px;">Candidates (${e.candidates.length})</div>
      <div class="candidates-grid">
        ${e.candidates.map(c => {
          const pct = totalVotes > 0 ? Math.round((c.votes / totalVotes) * 100) : 0;
          return `
          <div class="candidate-card">
            <div class="candidate-photo">${getInitials(c.name)}</div>
            <div class="candidate-name">${c.name}</div>
            <div class="candidate-designation">${c.designation}</div>
            <div style="font-size:12px;color:var(--text3);text-align:left;margin-top:8px;line-height:1.5;">${c.manifesto}</div>
            ${e.status !== 'upcoming' ? `
              <div class="vote-count-bar">
                <div class="vote-pct">${pct}%</div>
                <div class="progress-bar" style="margin-top:4px;">
                  <div class="progress-fill" style="width:${pct}%;"></div>
                </div>
                <div style="font-size:11px;color:var(--text3);margin-top:3px;">${c.votes} votes</div>
              </div>
            ` : ''}
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

function attachElectionDetailEvents() {
  if (state.selectedElection) {
    const e = mockData.elections.find(el => el.id === state.selectedElection);
    if (e?.status === 'active') startCountdown();
  }
}

function startCountdown() {
  let seconds = 2 * 3600 + 47 * 60 + 32;
  const tick = setInterval(() => {
    if (seconds <= 0) { clearInterval(tick); return; }
    seconds--;
    const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    const hEl = document.getElementById('cd-h');
    const mEl = document.getElementById('cd-m');
    const sEl = document.getElementById('cd-s');
    if (hEl) hEl.textContent = h;
    if (mEl) mEl.textContent = m;
    if (sEl) sEl.textContent = s;
  }, 1000);
}

function goBack() {
  const role = state.currentRole;
  if (role) navigate(role);
  else navigate('landing');
}

// ===== VOTING PAGE =====
function renderVotingPage() {
  const e = mockData.elections.find(el => el.id === state.selectedElection);
  if (!e) return '<div>Election not found</div>';

  if (!state.secretIdVerified) {
    return `
    <div class="auth-page" style="background:var(--bg3);">
      <div class="auth-card" style="max-width:480px;">
        <div style="text-align:center;margin-bottom:24px;">
          <div style="font-size:40px;margin-bottom:10px;">🔐</div>
          <h2 class="auth-title">Verify Your Identity</h2>
          <p class="auth-subtitle">Enter your Secret Voter ID to proceed</p>
        </div>

        <div style="background:var(--primary);border-radius:12px;padding:20px;margin-bottom:24px;text-align:center;">
          <div style="font-size:12px;color:rgba(255,255,255,0.5);margin-bottom:4px;">Election</div>
          <div style="font-family:var(--font-display);color:white;font-weight:600;">${e.title}</div>
        </div>

        <div class="form-group">
          <label class="form-label">Your Secret Voter ID</label>
          <input class="form-control" type="text" id="secret-id-input" placeholder="e.g. POLL-A-0001"
            style="font-family:var(--font-display);letter-spacing:2px;text-align:center;font-size:18px;"
            oninput="state.secretIdInput=this.value">
          <div style="font-size:12px;color:var(--text3);margin-top:6px;">Check your email for the unique Secret ID sent to you</div>
        </div>

        <div style="background:rgba(233,69,96,0.06);border:1px solid rgba(233,69,96,0.2);border-radius:10px;padding:14px;margin-bottom:20px;font-size:13px;color:var(--text2);">
          ⚠️ This Secret ID is unique to you and this election. Your vote will remain anonymous. Do not share your ID.
        </div>

        <button class="btn btn-primary w-full" id="verify-id-btn">Verify & Proceed to Vote →</button>
        <button class="btn btn-outline w-full" style="margin-top:10px;" onclick="goBack()">← Go Back</button>

        <div style="text-align:center;margin-top:16px;">
          <div style="font-size:12px;color:var(--text3);">Demo: Enter any value like <strong>POLL-A-0001</strong></div>
        </div>
      </div>
    </div>`;
  }

  // VOTING FORM
  return `
  <div class="auth-page" style="background:var(--bg3);">
    <div class="auth-card" style="max-width:560px;">
      <div style="text-align:center;margin-bottom:24px;">
        <div style="font-size:40px;margin-bottom:10px;">🗳️</div>
        <h2 class="auth-title">Cast Your Vote</h2>
        <p class="auth-subtitle">${e.title}</p>
      </div>

      <div style="background:rgba(13,159,110,0.08);border:1px solid rgba(13,159,110,0.25);border-radius:10px;padding:12px 16px;margin-bottom:20px;display:flex;align-items:center;gap:10px;">
        <span style="color:var(--success);font-size:16px;">✓</span>
        <div>
          <div style="font-size:13px;font-weight:500;color:var(--success);">Identity Verified</div>
          <div style="font-size:12px;color:var(--text3);">Secret ID: ${state.secretIdInput} · Your vote will be anonymous</div>
        </div>
      </div>

      <div style="font-size:14px;font-weight:500;margin-bottom:14px;">Select one candidate:</div>

      ${e.candidates.map(c => `
        <div class="vote-option ${state.voteSelection === c.id ? 'selected' : ''}" onclick="selectVote(this, ${c.id})">
          <div class="vote-radio"></div>
          <div class="candidate-photo" style="width:44px;height:44px;font-size:16px;flex-shrink:0;">${getInitials(c.name)}</div>
          <div style="flex:1;">
            <div style="font-weight:600;font-size:15px;">${c.name}</div>
            <div style="font-size:13px;color:var(--text3);">${c.designation}</div>
            <div style="font-size:12px;color:var(--text3);margin-top:4px;">${c.manifesto}</div>
          </div>
        </div>
      `).join('')}

      ${state.voteSelection ? `
        <div style="background:rgba(233,69,96,0.06);border:1px solid rgba(233,69,96,0.2);border-radius:10px;padding:14px;margin-top:14px;font-size:13px;">
          ⚠️ <strong>Important:</strong> Once submitted, your vote cannot be changed. Make sure you have selected the right candidate.
        </div>
        <button class="btn btn-primary w-full btn-lg" style="margin-top:16px;" id="submit-vote-btn">
          Confirm & Submit Vote →
        </button>
      ` : `
        <div style="text-align:center;padding:16px;color:var(--text3);font-size:13px;">
          Please select a candidate above to continue
        </div>
      `}

      <button class="btn btn-outline w-full" style="margin-top:10px;" onclick="goBack()">← Go Back</button>
    </div>
  </div>`;
}

function attachVotingEvents() {
  document.getElementById('verify-id-btn')?.addEventListener('click', () => {
    const input = document.getElementById('secret-id-input')?.value;
    if (!input || input.trim().length < 4) {
      showToast('Please enter a valid Secret ID', 'danger');
      return;
    }
    state.secretIdInput = input;
    state.secretIdVerified = true;
    showToast('✓ Secret ID verified!', 'success');
    render();
  });

  document.getElementById('submit-vote-btn')?.addEventListener('click', () => {
    if (!state.voteSelection) return;
    const e = mockData.elections.find(el => el.id === state.selectedElection);
    const candidate = e?.candidates.find(c => c.id === state.voteSelection);
    if (candidate) {
      candidate.votes += 1;
      state.votedElections.push(state.selectedElection);
      showToast(`✅ Vote cast for ${candidate.name}! Your vote is anonymous and secure.`, 'success');
      navigate('election-detail');
    }
  });
}

function selectVote(el, candidateId) {
  state.voteSelection = candidateId;
  // Re-render just the vote options without full page reload
  document.querySelectorAll('.vote-option').forEach(node => node.classList.remove('selected'));
  try { el.classList.add('selected'); } catch (e) {}

  // Show submit button
  const e = mockData.elections.find(item => item.id === state.selectedElection);
  const c = e?.candidates.find(cd => cd.id === candidateId);
  
  // Re-render voting page
  render();
}

// ===== CHARTS =====
function drawCharts() {
  destroyChart('activity-chart');
  destroyChart('turnout-chart');
  destroyChart('category-chart');
  destroyChart('trend-chart');
  destroyChart('creator-results-chart');

  const actCtx = document.getElementById('activity-chart');
  if (actCtx) {
    state.chartInstances['activity-chart'] = new Chart(actCtx, {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun'],
        datasets: [{
          label: 'Votes Cast',
          data: [320, 480, 210, 650, 430, 580],
          backgroundColor: 'rgba(233,69,96,0.7)',
          borderRadius: 6,
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
  }

  const ccCtx = document.getElementById('creator-results-chart');
  if (ccCtx) {
    state.chartInstances['creator-results-chart'] = new Chart(ccCtx, {
      type: 'doughnut',
      data: {
        labels: ['Election 1', 'Election 2', 'Election 3'],
        datasets: [{ data: [438, 67, 300], backgroundColor: ['#e94560','#0f3460','#f0a500'] }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    });
  }

  const ttCtx = document.getElementById('turnout-chart');
  if (ttCtx) {
    state.chartInstances['turnout-chart'] = new Chart(ttCtx, {
      type: 'bar',
      data: {
        labels: mockData.elections.map(e => e.title.slice(0,20)+'...'),
        datasets: [{
          label: 'Turnout %',
          data: mockData.elections.map(e => Math.round(getTotalVotes(e) / e.registeredVoters * 100) || 0),
          backgroundColor: ['#e94560','#0f3460','#f0a500'],
          borderRadius: 6,
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
  }

  const catCtx = document.getElementById('category-chart');
  if (catCtx) {
    state.chartInstances['category-chart'] = new Chart(catCtx, {
      type: 'pie',
      data: {
        labels: ['Academic','Corporate','Government'],
        datasets: [{ data: [5, 4, 3], backgroundColor: ['#e94560','#0f3460','#f0a500'] }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    });
  }

  const trendCtx = document.getElementById('trend-chart');
  if (trendCtx) {
    state.chartInstances['trend-chart'] = new Chart(trendCtx, {
      type: 'line',
      data: {
        labels: ['Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb'],
        datasets: [{
          label: 'Elections',
          data: [3, 5, 4, 8, 6, 9, 7, 12],
          borderColor: '#e94560',
          backgroundColor: 'rgba(233,69,96,0.08)',
          fill: true,
          tension: 0.4,
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
  }
}

function drawResultsChart() {
  destroyChart('results-chart');
  const e = mockData.elections.find(el => el.id === state.selectedElection);
  if (!e) return;
  const ctx = document.getElementById('results-chart');
  if (!ctx) return;

  state.chartInstances['results-chart'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: e.candidates.map(c => c.name),
      datasets: [{
        label: 'Votes',
        data: e.candidates.map(c => c.votes),
        backgroundColor: e.candidates.map((_, i) => i === 0 ? '#e94560' : i === 1 ? '#0f3460' : '#f0a500'),
        borderRadius: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

function destroyChart(id) {
  if (state.chartInstances[id]) {
    state.chartInstances[id].destroy();
    delete state.chartInstances[id];
  }
}

// ===== LIVE VOTE SIMULATION =====
setInterval(() => {
  const activeElection = mockData.elections.find(e => e.status === 'active');
  if (activeElection && Math.random() > 0.7) {
    const randomCandidate = activeElection.candidates[Math.floor(Math.random() * activeElection.candidates.length)];
    randomCandidate.votes += 1;
    if (state.currentPage === 'election-detail' && state.selectedElection === activeElection.id) {
      drawResultsChart();
    }
  }
}, 3000);

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  render();
});

// Make functions global
Object.assign(window, {
  navigate, render, setFilter, openElection, joinElection,
  demoLogin, setTab, logout, approveRequest, rejectRequest,
  startElection, stopElection, lockVoterList, goVote, goBack,
  saveElection, publishElection, addCandidate, showNotifications,
  setLoginRole, checkPasswordStrength, selectVote,
});