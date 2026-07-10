let customers = JSON.parse(localStorage.getItem('mv_customers') || '[]');
let currentUser = null;

if (customers.length === 0) {
  customers = [
    { email: 'sarah.chen@atelier.com', name: 'Sarah Chen', provider: 'Microsoft', status: 'Active', lastActive: '2 min ago' },
    { email: 'marcus.d@fashion.io', name: 'Marcus Dubois', provider: 'Google', status: 'Active', lastActive: '15 min ago' },
    { email: 'yuki.tanaka@design.jp', name: 'Yuki Tanaka', provider: 'Magic Link', status: 'Pending', lastActive: '1 hr ago' },
    { email: 'elena.r@moda.es', name: 'Elena Rodriguez', provider: 'Microsoft', status: 'Active', lastActive: '3 hrs ago' },
    { email: 'james.okon@style.ng', name: 'James Okon', provider: 'Google', status: 'Active', lastActive: '5 hrs ago' }
  ];
  saveCustomers();
}

function saveCustomers() {
  localStorage.setItem('mv_customers', JSON.stringify(customers));
}

function showLogin() {
  document.getElementById('loginView').classList.remove('hidden');
  document.getElementById('dashboardView').classList.add('hidden');
}

function showDashboard() {
  document.getElementById('loginView').classList.add('hidden');
  document.getElementById('dashboardView').classList.remove('hidden');
  renderDashboard();
}

function openMSModal() {
  document.getElementById('msModal').classList.add('active');
}

function closeMSModal() {
  document.getElementById('msModal').classList.remove('active');
  document.getElementById('msEmail').value = '';
  document.getElementById('msName').value = '';
}

function setLoading(show) {
  document.getElementById('loadingOverlay').classList.toggle('active', show);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function completeMSLogin() {
  const email = document.getElementById('msEmail').value.trim();
  const name = document.getElementById('msName').value.trim() || email.split('@')[0];
  if (!email || !email.includes('@')) {
    showToast('Please enter a valid email');
    return;
  }
  closeMSModal();
  setLoading(true);
  setTimeout(() => {
    addCustomer(email, name, 'Microsoft');
    currentUser = { email, name };
    setLoading(false);
    showToast('Signed in with Microsoft');
    showDashboard();
  }, 1200);
}

function simulateGoogle() {
  setLoading(true);
  setTimeout(() => {
    const names = ['Alex Rivera', 'Jordan Lee', 'Taylor Kim', 'Morgan Blake'];
    const domains = ['gmail.com', 'googlemail.com', 'fashionbrand.com'];
    const name = names[Math.floor(Math.random() * names.length)];
    const email = name.toLowerCase().replace(' ', '.') + '@' + domains[Math.floor(Math.random() * domains.length)];
    addCustomer(email, name, 'Google');
    currentUser = { email, name };
    setLoading(false);
    showToast('Signed in with Google');
    showDashboard();
  }, 1500);
}

function sendMagicLink() {
  const email = document.getElementById('emailInput').value.trim();
  if (!email || !email.includes('@')) {
    showToast('Please enter a valid email');
    return;
  }
  setLoading(true);
  setTimeout(() => {
    const name = email.split('@')[0];
    addCustomer(email, name, 'Magic Link');
    currentUser = { email, name };
    setLoading(false);
    showToast('Magic link sent to ' + email);
    document.getElementById('emailInput').value = '';
    showDashboard();
  }, 1800);
}

function addCustomer(email, name, provider) {
  customers = customers.filter(c => c.email !== email);
  customers.unshift({
    email, name, provider,
    status: provider === 'Magic Link' ? 'Pending' : 'Active',
    lastActive: 'Just now'
  });
  saveCustomers();
}

function logout() {
  currentUser = null;
  showToast('Logged out successfully');
  showLogin();
}

function renderDashboard() {
  const ms = customers.filter(c => c.provider === 'Microsoft').length;
  const gg = customers.filter(c => c.provider === 'Google').length;
  const ml = customers.filter(c => c.provider === 'Magic Link').length;

  document.getElementById('statTotal').textContent = customers.length;
  document.getElementById('statMS').textContent = ms;
  document.getElementById('statGoogle').textContent = gg;
  document.getElementById('statMagic').textContent = ml;

  if (currentUser) {
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
  }

  const tbody = document.getElementById('customerTable');
  tbody.innerHTML = customers.map(c => `
    <tr>
      <td>
        <div class="email-cell">
          ${c.name}
          <span style="color:var(--text-muted); font-weight:400;">${c.email}</span>
        </div>
      </td>
      <td><span class="provider-tag">${c.provider}</span></td>
      <td>
        <span class="status-dot status-${c.status === 'Active' ? 'active' : 'pending'}"></span>
        ${c.status}
      </td>
      <td>${c.lastActive}</td>
    </tr>
  `).join('');
}

showLogin();
