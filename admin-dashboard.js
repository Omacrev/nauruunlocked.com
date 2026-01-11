// Admin Dashboard JavaScript - Nauru Unlocked
const Storage = {
    get: (key, defaultValue = []) => { try { const d = localStorage.getItem(`nu_admin_${key}`); return d ? JSON.parse(d) : defaultValue; } catch { return defaultValue; } },
    set: (key, value) => { localStorage.setItem(`nu_admin_${key}`, JSON.stringify(value)); }
};

function initDemoData() {
    if (!Storage.get('initialized', false)) {
        const pages = ['/', '/about.html', '/discover.html', '/history.html', '/plan-trip.html', '/gallery.html', '/blog.html'];
        const countries = ['United States', 'Australia', 'Japan', 'Germany', 'UK', 'France', 'Canada'];
        const devices = ['desktop', 'mobile', 'tablet'];
        const browsers = ['Chrome', 'Safari', 'Firefox', 'Edge'];
        const pageViews = [];
        const visitors = [];
        for (let i = 0; i < 500; i++) {
            const d = new Date(); d.setDate(d.getDate() - Math.floor(Math.random() * 30));
            pageViews.push({ id: i+1, page_url: pages[Math.floor(Math.random()*pages.length)], visitor_id: `v_${Math.floor(Math.random()*150)}`, country: countries[Math.floor(Math.random()*countries.length)], device_type: devices[Math.floor(Math.random()*3)], browser: browsers[Math.floor(Math.random()*4)], created_at: d.toISOString() });
        }
        for (let i = 0; i < 150; i++) {
            const d = new Date(); d.setDate(d.getDate() - Math.floor(Math.random() * 30));
            visitors.push({ id: i+1, visitor_id: `v_${i}`, country: countries[Math.floor(Math.random()*5)], device_type: devices[Math.floor(Math.random()*3)], total_visits: Math.floor(Math.random()*10)+1, first_visit: d.toISOString() });
        }
        Storage.set('pageViews', pageViews);
        Storage.set('visitors', visitors);
        Storage.set('content', [
            { id: 1, content_type: 'page', title: 'Homepage', slug: 'index', status: 'published', category: 'main', created_at: '2024-12-01' },
            { id: 2, content_type: 'page', title: 'About Nauru', slug: 'about', status: 'published', category: 'main', created_at: '2024-12-01' },
            { id: 3, content_type: 'page', title: 'Plan Your Trip', slug: 'plan-trip', status: 'published', category: 'travel', created_at: '2024-12-01' },
            { id: 4, content_type: 'blog', title: 'A Week in Nauru', slug: 'week-nauru', status: 'published', category: 'travel', created_at: '2024-12-15' },
            { id: 5, content_type: 'blog', title: 'Nauruan Culture', slug: 'culture', status: 'published', category: 'culture', created_at: '2024-12-10' },
            { id: 6, content_type: 'blog', title: 'Budget Travel Tips', slug: 'budget', status: 'draft', category: 'tips', created_at: '2024-12-18' }
        ]);
        Storage.set('media', [
            { id: 1, filename: 'slideshow1.jpg', original_name: 'Nauru Aerial View', file_type: 'image/jpeg', folder: 'slideshow' },
            { id: 2, filename: 'slideshow2.jpg', original_name: 'Nauru Landscape', file_type: 'image/jpeg', folder: 'slideshow' },
            { id: 3, filename: 'AMOC.jpeg', original_name: 'Company Logo', file_type: 'image/jpeg', folder: 'logos' },
            { id: 4, filename: 'Nauru.jpg', original_name: 'Nauru Main', file_type: 'image/jpeg', folder: 'general' }
        ]);
        const logs = [];
        const actions = ['Login', 'Content Updated', 'Media Uploaded', 'Settings Changed'];
        for (let i = 0; i < 50; i++) {
            const d = new Date(); d.setHours(d.getHours() - Math.floor(Math.random() * 168));
            logs.push({ id: i+1, action: actions[Math.floor(Math.random()*actions.length)], admin_email: 'admin@nauruunlocked.com', details: 'Operation completed', created_at: d.toISOString() });
        }
        Storage.set('logs', logs.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
        Storage.set('users', [
            { id: 1, email: 'admin@nauruunlocked.com', name: 'Admin User', role: 'admin', status: 'active', last_login: new Date().toISOString() },
            { id: 2, email: 'editor@nauruunlocked.com', name: 'Content Editor', role: 'editor', status: 'active', last_login: '2024-12-19T10:30:00Z' }
        ]);
        Storage.set('initialized', true);
    }
}

function checkAuth() { if (!localStorage.getItem('admin_user') && !window.location.pathname.includes('admin-login')) { window.location.href = 'admin-login.html'; return false; } return true; }
function logout() { localStorage.removeItem('admin_user'); localStorage.removeItem('admin_token'); addLog('Logout', 'Admin logged out'); window.location.href = 'admin-login.html'; }
function addLog(action, details) { const logs = Storage.get('logs', []); logs.unshift({ id: logs.length+1, action, details, admin_email: 'admin@nauruunlocked.com', created_at: new Date().toISOString() }); Storage.set('logs', logs.slice(0, 100)); }

function initTabs() {
    document.querySelectorAll('.menu-item a').forEach(link => {
        link.addEventListener('click', (e) => { e.preventDefault(); showTab(link.getAttribute('data-tab')); });
    });
}

function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.menu-item').forEach(i => i.classList.remove('active'));
    document.getElementById(tabId)?.classList.add('active');
    document.querySelector(`[data-tab="${tabId}"]`)?.closest('.menu-item').classList.add('active');
    const titles = { dashboard: 'Dashboard Overview', analytics: 'Analytics Dashboard', content: 'Content Management', media: 'Media Library', users: 'User Management', logs: 'System Logs', settings: 'Settings' };
    document.getElementById('pageTitle').textContent = titles[tabId] || 'Dashboard';
    if (tabId === 'dashboard') loadDashboard();
    if (tabId === 'analytics') loadAnalytics();
    if (tabId === 'content') loadContent();
    if (tabId === 'media') loadMedia();
    if (tabId === 'users') loadUsers();
    if (tabId === 'logs') loadLogs();
}

function loadDashboard() {
    const pv = Storage.get('pageViews', []), visitors = Storage.get('visitors', []), content = Storage.get('content', []);
    const today = new Date().toISOString().split('T')[0];
    const todayViews = pv.filter(v => v.created_at.startsWith(today)).length;
    document.getElementById('totalVisitors').textContent = visitors.length.toLocaleString();
    document.getElementById('totalPageViews').textContent = pv.length.toLocaleString();
    document.getElementById('todayViews').textContent = todayViews.toLocaleString();
    document.getElementById('totalContent').textContent = content.length;
    loadRecentActivity();
    loadTrafficChart();
}

function loadRecentActivity() {
    const logs = Storage.get('logs', []).slice(0, 5);
    const c = document.getElementById('recentActivity');
    if (!c) return;
    c.innerHTML = logs.map(l => `<div class="activity-item"><div class="activity-content"><strong>${l.action}</strong><p>${l.details}</p><small>${formatDate(l.created_at)}</small></div></div>`).join('') || '<p>No recent activity</p>';
}

function loadTrafficChart() {
    const pv = Storage.get('pageViews', []);
    const c = document.getElementById('trafficChart');
    if (!c) return;
    const byDate = {}, last7 = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); last7.push(d.toISOString().split('T')[0]); }
    last7.forEach(date => { byDate[date] = pv.filter(v => v.created_at.startsWith(date)).length; });
    const max = Math.max(...Object.values(byDate), 1);
    c.innerHTML = `<div class="chart-bars">${last7.map(date => {
        const count = byDate[date] || 0;
        const height = (count / max) * 100;
        const day = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
        return `<div class="chart-bar-container"><div class="chart-bar" style="height:${height}%"></div><span class="chart-label">${day}</span><span class="chart-value">${count}</span></div>`;
    }).join('')}</div>`;
}

function loadAnalytics() {
    const pv = Storage.get('pageViews', []), visitors = Storage.get('visitors', []);
    const pageStats = {}, countryStats = {}, deviceStats = {};
    pv.forEach(v => { pageStats[v.page_url] = (pageStats[v.page_url] || 0) + 1; });
    visitors.forEach(v => { countryStats[v.country] = (countryStats[v.country] || 0) + 1; deviceStats[v.device_type] = (deviceStats[v.device_type] || 0) + 1; });
    document.getElementById('topPages').innerHTML = Object.entries(pageStats).sort((a,b) => b[1]-a[1]).slice(0,5).map(([p,c]) => `<div class="stat-row"><span>${p}</span><strong>${c}</strong></div>`).join('') || '<p>No data</p>';
    document.getElementById('topCountries').innerHTML = Object.entries(countryStats).sort((a,b) => b[1]-a[1]).slice(0,5).map(([c,n]) => `<div class="stat-row"><span>${c}</span><strong>${n}</strong></div>`).join('') || '<p>No data</p>';
    document.getElementById('deviceStats').innerHTML = Object.entries(deviceStats).map(([d,c]) => `<div class="stat-row"><span>${d.charAt(0).toUpperCase()+d.slice(1)}</span><strong>${c}</strong></div>`).join('') || '<p>No data</p>';
}

function loadContent() {
    const content = Storage.get('content', []);
    document.getElementById('contentTableBody').innerHTML = content.map(i => `<tr><td><strong>${i.title}</strong></td><td>${i.content_type}</td><td>${i.category||'-'}</td><td><span class="status-badge status-${i.status}">${i.status}</span></td><td>${formatDate(i.created_at)}</td><td><div class="action-btns"><button class="btn btn-sm btn-secondary" onclick="editContent(${i.id})"><i class="fas fa-edit"></i></button><button class="btn btn-sm btn-danger" onclick="deleteContent(${i.id})"><i class="fas fa-trash"></i></button></div></td></tr>`).join('') || '<tr><td colspan="6">No content</td></tr>';
}

function showContentModal(id = null) {
    const modal = document.getElementById('contentModal'), form = document.getElementById('contentForm');
    form.reset(); form.dataset.editId = '';
    if (id) {
        const c = Storage.get('content', []).find(x => x.id === id);
        if (c) { document.getElementById('contentModalTitle').textContent = 'Edit Content'; form.dataset.editId = id; form.elements.title.value = c.title; form.elements.content_type.value = c.content_type; form.elements.category.value = c.category||''; form.elements.status.value = c.status; form.elements.content.value = c.content||''; }
    } else { document.getElementById('contentModalTitle').textContent = 'Add New Content'; }
    modal.classList.add('active');
}

function editContent(id) { showContentModal(id); }

function saveContent() {
    const form = document.getElementById('contentForm'), editId = form.dataset.editId, content = Storage.get('content', []);
    const data = { title: form.elements.title.value, content_type: form.elements.content_type.value, category: form.elements.category.value, status: form.elements.status.value, content: form.elements.content.value };
    if (editId) { const idx = content.findIndex(c => c.id == editId); if (idx >= 0) content[idx] = { ...content[idx], ...data }; addLog('Content Updated', `Updated: ${data.title}`); }
    else { data.id = content.length + 1; data.slug = data.title.toLowerCase().replace(/\s+/g, '-'); data.created_at = new Date().toISOString(); content.push(data); addLog('Content Created', `Created: ${data.title}`); }
    Storage.set('content', content); closeModal('contentModal'); loadContent(); showNotification('Content saved', 'success');
}

function deleteContent(id) {
    if (!confirm('Delete this content?')) return;
    let content = Storage.get('content', []);
    const item = content.find(c => c.id === id);
    content = content.filter(c => c.id !== id);
    Storage.set('content', content);
    addLog('Content Deleted', `Deleted: ${item?.title || 'Unknown'}`);
    loadContent(); showNotification('Content deleted', 'success');
}

function loadMedia() {
    const media = Storage.get('media', []);
    document.getElementById('mediaGrid').innerHTML = media.map(m => `<div class="media-item"><img src="${m.filename}" alt="${m.original_name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect fill=%22%23ddd%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2250%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23999%22>Image</text></svg>'"><div class="media-item-info"><p>${m.original_name}</p><span>${m.folder}</span></div></div>`).join('') || '<p>No media files</p>';
}

function handleMediaUpload(input) {
    const files = input.files; if (!files.length) return;
    const media = Storage.get('media', []);
    Array.from(files).forEach(f => { media.push({ id: media.length+1, filename: f.name, original_name: f.name.replace(/\.[^/.]+$/, ''), file_type: f.type, folder: 'uploads', created_at: new Date().toISOString() }); });
    Storage.set('media', media); addLog('Media Uploaded', `Uploaded ${files.length} file(s)`); loadMedia(); showNotification(`${files.length} file(s) uploaded`, 'success');
}

function loadUsers() {
    const users = Storage.get('users', []);
    document.getElementById('usersTableBody').innerHTML = users.map(u => `<tr><td><strong>${u.name}</strong></td><td>${u.email}</td><td><span class="status-badge">${u.role}</span></td><td><span class="status-badge status-${u.status}">${u.status}</span></td><td>${formatDate(u.last_login)}</td><td><div class="action-btns"><button class="btn btn-sm btn-secondary" onclick="editUser(${u.id})"><i class="fas fa-edit"></i></button>${u.id!==1?`<button class="btn btn-sm btn-danger" onclick="deleteUser(${u.id})"><i class="fas fa-trash"></i></button>`:''}</div></td></tr>`).join('') || '<tr><td colspan="6">No users</td></tr>';
}

function showUserModal(id = null) {
    const modal = document.getElementById('userModal'), form = document.getElementById('userForm');
    form.reset(); form.dataset.editId = '';
    if (id) {
        const u = Storage.get('users', []).find(x => x.id === id);
        if (u) { document.getElementById('userModalTitle').textContent = 'Edit User'; form.dataset.editId = id; form.elements.name.value = u.name; form.elements.email.value = u.email; form.elements.role.value = u.role; form.elements.status.value = u.status; }
    } else { document.getElementById('userModalTitle').textContent = 'Add New User'; }
    modal.classList.add('active');
}

function editUser(id) { showUserModal(id); }

function saveUser() {
    const form = document.getElementById('userForm'), editId = form.dataset.editId, users = Storage.get('users', []);
    const data = { name: form.elements.name.value, email: form.elements.email.value, role: form.elements.role.value, status: form.elements.status.value };
    if (editId) { const idx = users.findIndex(u => u.id == editId); if (idx >= 0) users[idx] = { ...users[idx], ...data }; addLog('User Updated', `Updated: ${data.email}`); }
    else { data.id = users.length + 1; data.last_login = null; users.push(data); addLog('User Created', `Created: ${data.email}`); }
    Storage.set('users', users); closeModal('userModal'); loadUsers(); showNotification('User saved', 'success');
}

function deleteUser(id) {
    if (!confirm('Delete this user?')) return;
    let users = Storage.get('users', []);
    const user = users.find(u => u.id === id);
    users = users.filter(u => u.id !== id);
    Storage.set('users', users);
    addLog('User Deleted', `Deleted: ${user?.email || 'Unknown'}`);
    loadUsers(); showNotification('User deleted', 'success');
}

function loadLogs() {
    const logs = Storage.get('logs', []);
    document.getElementById('logsContent').innerHTML = logs.map(l => `<div class="log-entry"><span class="log-time">${formatDateTime(l.created_at)}</span><span class="log-action">${l.action}</span><span class="log-details">${l.details}</span></div>`).join('') || '<p style="padding:24px">No logs</p>';
}

function downloadLogs() {
    const logs = Storage.get('logs', []);
    const content = logs.map(l => `[${formatDateTime(l.created_at)}] ${l.action}: ${l.details}`).join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `nauru-admin-logs-${new Date().toISOString().split('T')[0]}.txt`; a.click();
}

function clearLogs() { if (!confirm('Clear all logs?')) return; Storage.set('logs', []); loadLogs(); showNotification('Logs cleared', 'success'); }

function formatDate(d) { if (!d) return '-'; return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
function formatDateTime(d) { if (!d) return '-'; return new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); }
function closeModal(id) { document.getElementById(id)?.classList.remove('active'); }
function showNotification(msg, type = 'success') {
    const n = document.createElement('div'); n.className = `notification notification-${type}`;
    n.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i><span>${msg}</span>`;
    document.body.appendChild(n); setTimeout(() => n.classList.add('show'), 100);
    setTimeout(() => { n.classList.remove('show'); setTimeout(() => n.remove(), 300); }, 3000);
}
function toggleSidebar() { document.querySelector('.sidebar')?.classList.toggle('collapsed'); }

document.addEventListener('DOMContentLoaded', () => {
    if (!checkAuth()) return;
    initDemoData(); initTabs(); loadDashboard();
    const user = JSON.parse(localStorage.getItem('admin_user') || '{}');
    document.getElementById('adminName').textContent = user.first_name || 'Admin';
    addLog('Dashboard Accessed', 'Admin accessed dashboard');
});

window.logout = logout; window.showTab = showTab; window.toggleSidebar = toggleSidebar;
window.showContentModal = showContentModal; window.editContent = editContent; window.saveContent = saveContent; window.deleteContent = deleteContent;
window.showUserModal = showUserModal; window.editUser = editUser; window.saveUser = saveUser; window.deleteUser = deleteUser;
window.downloadLogs = downloadLogs; window.clearLogs = clearLogs; window.closeModal = closeModal; window.handleMediaUpload = handleMediaUpload;
