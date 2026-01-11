// Nauru Unlocked - Integrated Admin Dashboard with Three Access Modes
// Supports: Slide-out Panel, Footer Expansion, and Modal Popup

(function() {
    'use strict';
    
    // Configuration
    const ADMIN_EMAIL = 'admin@nauruunlocked.com';
    const ADMIN_PASSWORD = 'admin123';
    
    // State Management
    const state = {
        isAuthenticated: false,
        currentMode: null, // 'panel', 'footer', 'modal'
        panelOpen: false,
        footerExpanded: false,
        modalOpen: false
    };
    
    // Storage utilities
    const Storage = {
        get: (key, defaultValue = []) => {
            try { const d = localStorage.getItem(`nu_admin_${key}`); return d ? JSON.parse(d) : defaultValue; }
            catch { return defaultValue; }
        },
        set: (key, value) => { localStorage.setItem(`nu_admin_${key}`, JSON.stringify(value)); }
    };
    
    // Check authentication
    function isLoggedIn() {
        return localStorage.getItem('admin_user') !== null;
    }
    
    // Initialize demo data
    function initDemoData() {
        if (!Storage.get('initialized', false)) {
            const pages = ['/', '/about.html', '/discover.html', '/history.html', '/plan-trip.html', '/gallery.html'];
            const countries = ['United States', 'Australia', 'Japan', 'Germany', 'UK', 'France'];
            const devices = ['desktop', 'mobile', 'tablet'];
            const pageViews = [], visitors = [];
            
            for (let i = 0; i < 500; i++) {
                const d = new Date(); d.setDate(d.getDate() - Math.floor(Math.random() * 30));
                pageViews.push({ id: i+1, page_url: pages[Math.floor(Math.random()*pages.length)], visitor_id: `v_${Math.floor(Math.random()*150)}`, country: countries[Math.floor(Math.random()*countries.length)], device_type: devices[Math.floor(Math.random()*3)], created_at: d.toISOString() });
            }
            for (let i = 0; i < 150; i++) {
                const d = new Date(); d.setDate(d.getDate() - Math.floor(Math.random() * 30));
                visitors.push({ id: i+1, visitor_id: `v_${i}`, country: countries[Math.floor(Math.random()*5)], device_type: devices[Math.floor(Math.random()*3)], total_visits: Math.floor(Math.random()*10)+1, first_visit: d.toISOString() });
            }
            Storage.set('pageViews', pageViews);
            Storage.set('visitors', visitors);
            Storage.set('content', [
                { id: 1, content_type: 'page', title: 'Homepage', status: 'published', category: 'main' },
                { id: 2, content_type: 'page', title: 'About Nauru', status: 'published', category: 'main' },
                { id: 3, content_type: 'blog', title: 'A Week in Nauru', status: 'published', category: 'travel' },
                { id: 4, content_type: 'blog', title: 'Nauruan Culture', status: 'draft', category: 'culture' }
            ]);
            Storage.set('logs', []);
            Storage.set('initialized', true);
        }
    }
    
    // Get analytics data
    function getAnalytics() {
        const pv = Storage.get('pageViews', []);
        const visitors = Storage.get('visitors', []);
        const today = new Date().toISOString().split('T')[0];
        const todayViews = pv.filter(v => v.created_at.startsWith(today)).length;
        
        // Get traffic by day for last 7 days
        const traffic = {};
        for (let i = 6; i >= 0; i--) {
            const d = new Date(); d.setDate(d.getDate() - i);
            const key = d.toISOString().split('T')[0];
            traffic[key] = pv.filter(v => v.created_at.startsWith(key)).length;
        }
        
        return {
            totalVisitors: visitors.length,
            totalPageViews: pv.length,
            todayViews,
            traffic
        };
    }
    
    // Create admin styles
    function injectStyles() {
        if (document.getElementById('admin-integrated-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'admin-integrated-styles';
        style.textContent = `
            /* Admin Variables */
            :root {
                --admin-primary: #1E6B8C;
                --admin-primary-dark: #155a75;
                --admin-secondary: #2E8B57;
                --admin-accent: #20B2AA;
                --admin-bg: #f5f7fa;
                --admin-sidebar: #1a1f2e;
                --admin-card: #ffffff;
                --admin-border: #e2e8f0;
                --admin-text: #334155;
                --admin-text-light: #64748b;
                --admin-success: #10b981;
                --admin-warning: #f59e0b;
                --admin-error: #ef4444;
            }
            
            /* Admin Button - Left Footer */
            .admin-trigger-btn {
                position: fixed;
                left: 20px;
                bottom: 20px;
                width: 56px;
                height: 56px;
                background: var(--admin-sidebar);
                color: white;
                border: none;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 4px 20px rgba(0,0,0,0.3);
                z-index: 9999;
                transition: all 0.3s ease;
            }
            .admin-trigger-btn:hover {
                transform: scale(1.1);
                background: var(--admin-primary);
            }
            .admin-trigger-btn svg {
                width: 24px;
                height: 24px;
            }
            
            /* Admin Menu Dropdown */
            .admin-menu-dropdown {
                position: fixed;
                left: 20px;
                bottom: 90px;
                background: white;
                border-radius: 12px;
                box-shadow: 0 10px 40px rgba(0,0,0,0.2);
                padding: 8px;
                z-index: 9998;
                display: none;
                min-width: 200px;
            }
            .admin-menu-dropdown.active {
                display: block;
                animation: slideUp 0.3s ease;
            }
            @keyframes slideUp {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .admin-menu-item {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 12px 16px;
                border-radius: 8px;
                cursor: pointer;
                transition: background 0.2s;
                color: var(--admin-text);
                text-decoration: none;
            }
            .admin-menu-item:hover {
                background: var(--admin-bg);
            }
            .admin-menu-item svg {
                width: 20px;
                height: 20px;
                stroke: var(--admin-primary);
            }
            .admin-menu-divider {
                height: 1px;
                background: var(--admin-border);
                margin: 8px 0;
            }
            
            /* Slide-out Panel */
            .admin-panel {
                position: fixed;
                left: 0;
                top: 0;
                width: 380px;
                height: 100vh;
                background: white;
                box-shadow: 4px 0 30px rgba(0,0,0,0.15);
                z-index: 10000;
                transform: translateX(-100%);
                transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                display: flex;
                flex-direction: column;
            }
            .admin-panel.open {
                transform: translateX(0);
            }
            .admin-panel-header {
                background: var(--admin-sidebar);
                color: white;
                padding: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .admin-panel-header h2 {
                font-size: 1.25rem;
                color: var(--admin-accent);
            }
            .admin-panel-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                opacity: 0.7;
                transition: opacity 0.2s;
            }
            .admin-panel-close:hover { opacity: 1; }
            .admin-panel-content {
                flex: 1;
                overflow-y: auto;
                padding: 20px;
            }
            .admin-panel-nav {
                display: flex;
                flex-direction: column;
                gap: 8px;
                margin-bottom: 24px;
            }
            .admin-panel-nav-item {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 12px 16px;
                background: var(--admin-bg);
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.2s;
                border: 2px solid transparent;
            }
            .admin-panel-nav-item:hover {
                background: rgba(30, 107, 140, 0.1);
            }
            .admin-panel-nav-item.active {
                border-color: var(--admin-primary);
                background: rgba(30, 107, 140, 0.1);
            }
            .admin-panel-nav-item svg {
                width: 20px;
                height: 20px;
                stroke: var(--admin-primary);
            }
            
            /* Panel Stats Grid */
            .panel-stats-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 12px;
                margin-bottom: 24px;
            }
            .panel-stat-card {
                background: var(--admin-bg);
                padding: 16px;
                border-radius: 12px;
                text-align: center;
            }
            .panel-stat-card h4 {
                font-size: 1.5rem;
                color: var(--admin-primary);
                margin-bottom: 4px;
            }
            .panel-stat-card p {
                font-size: 0.8rem;
                color: var(--admin-text-light);
            }
            
            /* Footer Expansion */
            .admin-footer-section {
                background: var(--admin-sidebar);
                color: white;
                overflow: hidden;
                max-height: 0;
                transition: max-height 0.4s ease, padding 0.4s ease;
            }
            .admin-footer-section.expanded {
                max-height: 400px;
                padding: 24px 0;
            }
            .admin-footer-container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 0 20px;
            }
            .admin-footer-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }
            .admin-footer-header h3 {
                color: var(--admin-accent);
            }
            .admin-footer-close {
                background: none;
                border: none;
                color: rgba(255,255,255,0.7);
                font-size: 1.25rem;
                cursor: pointer;
            }
            .admin-footer-grid {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 20px;
            }
            .admin-footer-stat {
                background: rgba(255,255,255,0.1);
                padding: 16px;
                border-radius: 8px;
                text-align: center;
            }
            .admin-footer-stat h4 {
                font-size: 1.75rem;
                color: white;
            }
            .admin-footer-stat p {
                font-size: 0.8rem;
                opacity: 0.7;
            }
            .admin-footer-actions {
                display: flex;
                gap: 12px;
                margin-top: 20px;
            }
            .admin-footer-btn {
                padding: 10px 20px;
                background: var(--admin-primary);
                color: white;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-size: 0.9rem;
                transition: background 0.2s;
            }
            .admin-footer-btn:hover {
                background: var(--admin-primary-dark);
            }
            
            /* Modal Dashboard */
            .admin-modal-overlay {
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.6);
                z-index: 10001;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 20px;
                backdrop-filter: blur(4px);
            }
            .admin-modal-overlay.active {
                display: flex;
                animation: fadeIn 0.3s ease;
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            .admin-modal {
                background: white;
                border-radius: 16px;
                width: 100%;
                max-width: 1000px;
                max-height: 90vh;
                overflow: hidden;
                display: flex;
                flex-direction: column;
                animation: modalSlide 0.4s ease;
            }
            @keyframes modalSlide {
                from { opacity: 0; transform: scale(0.95) translateY(20px); }
                to { opacity: 1; transform: scale(1) translateY(0); }
            }
            .admin-modal-header {
                background: var(--admin-sidebar);
                color: white;
                padding: 20px 24px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .admin-modal-header h2 {
                color: var(--admin-accent);
            }
            .admin-modal-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.75rem;
                cursor: pointer;
                opacity: 0.7;
                transition: opacity 0.2s;
            }
            .admin-modal-close:hover { opacity: 1; }
            .admin-modal-body {
                flex: 1;
                overflow-y: auto;
                padding: 24px;
            }
            .admin-modal-tabs {
                display: flex;
                gap: 8px;
                margin-bottom: 24px;
                border-bottom: 2px solid var(--admin-border);
                padding-bottom: 12px;
            }
            .admin-modal-tab {
                padding: 10px 20px;
                background: none;
                border: none;
                cursor: pointer;
                font-size: 0.9rem;
                color: var(--admin-text-light);
                border-radius: 6px;
                transition: all 0.2s;
            }
            .admin-modal-tab:hover {
                background: var(--admin-bg);
            }
            .admin-modal-tab.active {
                background: var(--admin-primary);
                color: white;
            }
            
            /* Modal Stats */
            .modal-stats-grid {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 16px;
                margin-bottom: 24px;
            }
            .modal-stat-card {
                background: var(--admin-bg);
                padding: 20px;
                border-radius: 12px;
                text-align: center;
            }
            .modal-stat-card h3 {
                font-size: 2rem;
                color: var(--admin-primary);
                margin-bottom: 4px;
            }
            .modal-stat-card p {
                font-size: 0.85rem;
                color: var(--admin-text-light);
            }
            
            /* Chart */
            .admin-chart {
                background: var(--admin-bg);
                border-radius: 12px;
                padding: 20px;
                margin-bottom: 24px;
            }
            .admin-chart h4 {
                margin-bottom: 16px;
                color: var(--admin-text);
            }
            .chart-bars {
                display: flex;
                align-items: flex-end;
                gap: 12px;
                height: 150px;
            }
            .chart-bar-wrapper {
                flex: 1;
                display: flex;
                flex-direction: column;
                align-items: center;
            }
            .chart-bar {
                width: 100%;
                background: linear-gradient(180deg, var(--admin-primary) 0%, var(--admin-accent) 100%);
                border-radius: 4px 4px 0 0;
                min-height: 4px;
                transition: height 0.3s;
            }
            .chart-label {
                font-size: 0.7rem;
                color: var(--admin-text-light);
                margin-top: 8px;
            }
            .chart-value {
                font-size: 0.75rem;
                font-weight: 600;
                color: var(--admin-text);
            }
            
            /* Content List */
            .admin-content-list {
                background: var(--admin-bg);
                border-radius: 12px;
                overflow: hidden;
            }
            .admin-content-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 16px 20px;
                border-bottom: 1px solid var(--admin-border);
            }
            .admin-content-item:last-child {
                border-bottom: none;
            }
            .content-info h5 {
                margin-bottom: 4px;
                color: var(--admin-text);
            }
            .content-info span {
                font-size: 0.8rem;
                color: var(--admin-text-light);
            }
            .content-status {
                padding: 4px 12px;
                border-radius: 20px;
                font-size: 0.75rem;
                font-weight: 600;
            }
            .status-published {
                background: rgba(16, 185, 129, 0.1);
                color: var(--admin-success);
            }
            .status-draft {
                background: rgba(245, 158, 11, 0.1);
                color: var(--admin-warning);
            }
            
            /* Login Modal */
            .admin-login-overlay {
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.6);
                z-index: 10002;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 20px;
                backdrop-filter: blur(4px);
            }
            .admin-login-overlay.active {
                display: flex;
            }
            .admin-login-modal {
                background: white;
                border-radius: 16px;
                padding: 40px;
                width: 100%;
                max-width: 400px;
                text-align: center;
            }
            .admin-login-modal h2 {
                color: var(--admin-primary);
                margin-bottom: 8px;
            }
            .admin-login-modal p {
                color: var(--admin-text-light);
                margin-bottom: 24px;
            }
            .admin-login-form .form-group {
                margin-bottom: 16px;
                text-align: left;
            }
            .admin-login-form label {
                display: block;
                margin-bottom: 6px;
                font-weight: 500;
                color: var(--admin-text);
            }
            .admin-login-form input {
                width: 100%;
                padding: 12px 16px;
                border: 2px solid var(--admin-border);
                border-radius: 8px;
                font-size: 1rem;
            }
            .admin-login-form input:focus {
                outline: none;
                border-color: var(--admin-primary);
            }
            .admin-login-btn {
                width: 100%;
                padding: 14px;
                background: var(--admin-primary);
                color: white;
                border: none;
                border-radius: 8px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                margin-top: 8px;
            }
            .admin-login-btn:hover {
                background: var(--admin-primary-dark);
            }
            .admin-login-error {
                color: var(--admin-error);
                font-size: 0.9rem;
                margin-top: 12px;
                display: none;
            }
            .admin-login-cancel {
                background: none;
                border: none;
                color: var(--admin-text-light);
                margin-top: 16px;
                cursor: pointer;
            }
            
            /* Notification */
            .admin-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 16px 24px;
                border-radius: 8px;
                color: white;
                z-index: 10003;
                transform: translateX(120%);
                transition: transform 0.3s ease;
            }
            .admin-notification.show {
                transform: translateX(0);
            }
            .admin-notification.success {
                background: var(--admin-success);
            }
            .admin-notification.error {
                background: var(--admin-error);
            }
            
            /* Responsive */
            @media (max-width: 768px) {
                .admin-panel { width: 100%; }
                .admin-footer-grid { grid-template-columns: 1fr 1fr; }
                .modal-stats-grid { grid-template-columns: 1fr 1fr; }
                .admin-modal { max-width: 100%; margin: 10px; }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Create admin trigger button
    function createTriggerButton() {
        if (document.getElementById('admin-trigger')) return;
        
        const btn = document.createElement('button');
        btn.id = 'admin-trigger';
        btn.className = 'admin-trigger-btn';
        btn.title = 'Admin Dashboard';
        btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
        btn.onclick = toggleAdminMenu;
        document.body.appendChild(btn);
    }
    
    // Create admin menu dropdown
    function createAdminMenu() {
        if (document.getElementById('admin-menu')) return;
        
        const menu = document.createElement('div');
        menu.id = 'admin-menu';
        menu.className = 'admin-menu-dropdown';
        menu.innerHTML = `
            <div class="admin-menu-item" onclick="AdminDashboard.openPanel()">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><rect x="3" y="3" width="7" height="18" rx="1"/><rect x="14" y="3" width="7" height="8" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                <span>Slide-out Panel</span>
            </div>
            <div class="admin-menu-item" onclick="AdminDashboard.expandFooter()">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><rect x="2" y="17" width="20" height="5" rx="1"/><path d="M8 12l4-4 4 4"/></svg>
                <span>Footer Dashboard</span>
            </div>
            <div class="admin-menu-item" onclick="AdminDashboard.openModal()">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
                <span>Full Dashboard Modal</span>
            </div>
            <div class="admin-menu-divider"></div>
            <div class="admin-menu-item" onclick="AdminDashboard.goToFullDashboard()">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                <span>Full Dashboard Page</span>
            </div>
        `;
        document.body.appendChild(menu);
    }
    
    // Create slide-out panel
    function createPanel() {
        if (document.getElementById('admin-panel')) return;
        
        const panel = document.createElement('div');
        panel.id = 'admin-panel';
        panel.className = 'admin-panel';
        panel.innerHTML = `
            <div class="admin-panel-header">
                <div>
                    <h2>Admin Panel</h2>
                    <small style="opacity:0.7">Nauru Unlocked</small>
                </div>
                <button class="admin-panel-close" onclick="AdminDashboard.closePanel()">&times;</button>
            </div>
            <div class="admin-panel-content">
                <div class="admin-panel-nav">
                    <div class="admin-panel-nav-item active" data-section="overview">
                        <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                        <span>Overview</span>
                    </div>
                    <div class="admin-panel-nav-item" data-section="content">
                        <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>
                        <span>Content</span>
                    </div>
                    <div class="admin-panel-nav-item" data-section="analytics">
                        <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                        <span>Analytics</span>
                    </div>
                </div>
                <div id="panel-section-content"></div>
            </div>
        `;
        document.body.appendChild(panel);
        
        // Add nav click handlers
        panel.querySelectorAll('.admin-panel-nav-item').forEach(item => {
            item.onclick = () => {
                panel.querySelectorAll('.admin-panel-nav-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                renderPanelSection(item.dataset.section);
            };
        });
        
        renderPanelSection('overview');
    }
    
    // Render panel section
    function renderPanelSection(section) {
        const container = document.getElementById('panel-section-content');
        const analytics = getAnalytics();
        
        if (section === 'overview') {
            container.innerHTML = `
                <div class="panel-stats-grid">
                    <div class="panel-stat-card">
                        <h4>${analytics.totalVisitors}</h4>
                        <p>Visitors</p>
                    </div>
                    <div class="panel-stat-card">
                        <h4>${analytics.totalPageViews}</h4>
                        <p>Page Views</p>
                    </div>
                    <div class="panel-stat-card">
                        <h4>${analytics.todayViews}</h4>
                        <p>Today</p>
                    </div>
                    <div class="panel-stat-card">
                        <h4>${Storage.get('content', []).length}</h4>
                        <p>Content</p>
                    </div>
                </div>
                <div class="admin-chart">
                    <h4>7-Day Traffic</h4>
                    ${renderChart(analytics.traffic)}
                </div>
            `;
        } else if (section === 'content') {
            const content = Storage.get('content', []);
            container.innerHTML = `
                <div class="admin-content-list">
                    ${content.map(c => `
                        <div class="admin-content-item">
                            <div class="content-info">
                                <h5>${c.title}</h5>
                                <span>${c.content_type} / ${c.category}</span>
                            </div>
                            <span class="content-status status-${c.status}">${c.status}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (section === 'analytics') {
            container.innerHTML = `
                <div class="admin-chart">
                    <h4>Weekly Traffic</h4>
                    ${renderChart(analytics.traffic)}
                </div>
                <div class="panel-stats-grid" style="margin-top:16px;">
                    <div class="panel-stat-card">
                        <h4>${analytics.totalVisitors}</h4>
                        <p>Total Visitors</p>
                    </div>
                    <div class="panel-stat-card">
                        <h4>${Math.round(analytics.totalPageViews/Math.max(1,analytics.totalVisitors)*10)/10}</h4>
                        <p>Avg Pages/Visit</p>
                    </div>
                </div>
            `;
        }
    }
    
    // Render chart
    function renderChart(traffic) {
        const values = Object.values(traffic);
        const max = Math.max(...values, 1);
        const days = Object.keys(traffic);
        
        return `
            <div class="chart-bars">
                ${days.map((day, i) => {
                    const val = values[i];
                    const height = (val / max) * 100;
                    const dayName = new Date(day).toLocaleDateString('en-US', { weekday: 'short' });
                    return `
                        <div class="chart-bar-wrapper">
                            <div class="chart-bar" style="height:${height}%"></div>
                            <span class="chart-label">${dayName}</span>
                            <span class="chart-value">${val}</span>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    // Create footer section
    function createFooterSection() {
        if (document.getElementById('admin-footer-section')) return;
        
        const footer = document.querySelector('footer.footer') || document.querySelector('footer');
        if (!footer) return;
        
        const section = document.createElement('div');
        section.id = 'admin-footer-section';
        section.className = 'admin-footer-section';
        section.innerHTML = `
            <div class="admin-footer-container">
                <div class="admin-footer-header">
                    <h3>Admin Quick View</h3>
                    <button class="admin-footer-close" onclick="AdminDashboard.collapseFooter()">&times;</button>
                </div>
                <div id="admin-footer-content"></div>
            </div>
        `;
        footer.parentNode.insertBefore(section, footer);
    }
    
    // Render footer content
    function renderFooterContent() {
        const container = document.getElementById('admin-footer-content');
        if (!container) return;
        
        const analytics = getAnalytics();
        container.innerHTML = `
            <div class="admin-footer-grid">
                <div class="admin-footer-stat">
                    <h4>${analytics.totalVisitors}</h4>
                    <p>Total Visitors</p>
                </div>
                <div class="admin-footer-stat">
                    <h4>${analytics.totalPageViews}</h4>
                    <p>Page Views</p>
                </div>
                <div class="admin-footer-stat">
                    <h4>${analytics.todayViews}</h4>
                    <p>Today's Views</p>
                </div>
                <div class="admin-footer-stat">
                    <h4>${Storage.get('content', []).length}</h4>
                    <p>Content Items</p>
                </div>
            </div>
            <div class="admin-footer-actions">
                <button class="admin-footer-btn" onclick="AdminDashboard.openModal()">Open Full Dashboard</button>
                <button class="admin-footer-btn" onclick="AdminDashboard.goToFullDashboard()">Go to Dashboard Page</button>
            </div>
        `;
    }
    
    // Create modal
    function createModal() {
        if (document.getElementById('admin-modal-overlay')) return;
        
        const overlay = document.createElement('div');
        overlay.id = 'admin-modal-overlay';
        overlay.className = 'admin-modal-overlay';
        overlay.onclick = (e) => { if (e.target === overlay) closeModal(); };
        overlay.innerHTML = `
            <div class="admin-modal">
                <div class="admin-modal-header">
                    <h2>Admin Dashboard</h2>
                    <button class="admin-modal-close" onclick="AdminDashboard.closeModal()">&times;</button>
                </div>
                <div class="admin-modal-body">
                    <div class="admin-modal-tabs">
                        <button class="admin-modal-tab active" data-tab="overview">Overview</button>
                        <button class="admin-modal-tab" data-tab="content">Content</button>
                        <button class="admin-modal-tab" data-tab="analytics">Analytics</button>
                        <button class="admin-modal-tab" data-tab="settings">Settings</button>
                    </div>
                    <div id="modal-tab-content"></div>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        
        // Tab handlers
        overlay.querySelectorAll('.admin-modal-tab').forEach(tab => {
            tab.onclick = () => {
                overlay.querySelectorAll('.admin-modal-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                renderModalTab(tab.dataset.tab);
            };
        });
    }
    
    // Render modal tab
    function renderModalTab(tab) {
        const container = document.getElementById('modal-tab-content');
        const analytics = getAnalytics();
        
        if (tab === 'overview') {
            container.innerHTML = `
                <div class="modal-stats-grid">
                    <div class="modal-stat-card">
                        <h3>${analytics.totalVisitors}</h3>
                        <p>Total Visitors</p>
                    </div>
                    <div class="modal-stat-card">
                        <h3>${analytics.totalPageViews}</h3>
                        <p>Page Views</p>
                    </div>
                    <div class="modal-stat-card">
                        <h3>${analytics.todayViews}</h3>
                        <p>Today's Views</p>
                    </div>
                    <div class="modal-stat-card">
                        <h3>${Storage.get('content', []).length}</h3>
                        <p>Content Items</p>
                    </div>
                </div>
                <div class="admin-chart">
                    <h4>Traffic - Last 7 Days</h4>
                    ${renderChart(analytics.traffic)}
                </div>
            `;
        } else if (tab === 'content') {
            const content = Storage.get('content', []);
            container.innerHTML = `
                <div class="admin-content-list">
                    ${content.map(c => `
                        <div class="admin-content-item">
                            <div class="content-info">
                                <h5>${c.title}</h5>
                                <span>${c.content_type} / ${c.category}</span>
                            </div>
                            <span class="content-status status-${c.status}">${c.status}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (tab === 'analytics') {
            container.innerHTML = `
                <div class="modal-stats-grid">
                    <div class="modal-stat-card">
                        <h3>${analytics.totalVisitors}</h3>
                        <p>Unique Visitors</p>
                    </div>
                    <div class="modal-stat-card">
                        <h3>${Math.round(analytics.totalPageViews/Math.max(1,analytics.totalVisitors)*10)/10}</h3>
                        <p>Pages/Visit</p>
                    </div>
                    <div class="modal-stat-card">
                        <h3>${analytics.todayViews}</h3>
                        <p>Today</p>
                    </div>
                    <div class="modal-stat-card">
                        <h3>${Math.round(analytics.totalPageViews/7)}</h3>
                        <p>Daily Average</p>
                    </div>
                </div>
                <div class="admin-chart">
                    <h4>Weekly Traffic Trend</h4>
                    ${renderChart(analytics.traffic)}
                </div>
            `;
        } else if (tab === 'settings') {
            container.innerHTML = `
                <div style="background:var(--admin-bg);padding:24px;border-radius:12px;">
                    <h4 style="margin-bottom:16px;">Site Settings</h4>
                    <div style="margin-bottom:16px;">
                        <label style="display:block;margin-bottom:6px;font-weight:500;">Site Title</label>
                        <input type="text" value="Nauru Unlocked" style="width:100%;padding:10px;border:1px solid var(--admin-border);border-radius:6px;">
                    </div>
                    <div style="margin-bottom:16px;">
                        <label style="display:block;margin-bottom:6px;font-weight:500;">Admin Email</label>
                        <input type="email" value="admin@nauruunlocked.com" readonly style="width:100%;padding:10px;border:1px solid var(--admin-border);border-radius:6px;background:#f0f0f0;">
                    </div>
                    <button class="admin-footer-btn" onclick="AdminDashboard.showNotification('Settings saved!','success')">Save Settings</button>
                </div>
            `;
        }
    }
    
    // Create login modal
    function createLoginModal() {
        if (document.getElementById('admin-login-overlay')) return;
        
        const overlay = document.createElement('div');
        overlay.id = 'admin-login-overlay';
        overlay.className = 'admin-login-overlay';
        overlay.innerHTML = `
            <div class="admin-login-modal">
                <h2>Admin Login</h2>
                <p>Enter your credentials to access the dashboard</p>
                <form class="admin-login-form" onsubmit="return AdminDashboard.handleLogin(event)">
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="admin-email" required placeholder="admin@nauruunlocked.com">
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" id="admin-password" required placeholder="Enter password">
                    </div>
                    <button type="submit" class="admin-login-btn">Sign In</button>
                    <div class="admin-login-error" id="login-error">Invalid credentials</div>
                </form>
                <button class="admin-login-cancel" onclick="AdminDashboard.closeLogin()">Cancel</button>
            </div>
        `;
        document.body.appendChild(overlay);
    }
    
    // Toggle admin menu
    function toggleAdminMenu() {
        const menu = document.getElementById('admin-menu');
        if (menu) {
            menu.classList.toggle('active');
        }
    }
    
    // Close admin menu
    function closeAdminMenu() {
        const menu = document.getElementById('admin-menu');
        if (menu) menu.classList.remove('active');
    }
    
    // Open panel
    function openPanel() {
        closeAdminMenu();
        if (!isLoggedIn()) {
            showLogin(() => openPanel());
            return;
        }
        const panel = document.getElementById('admin-panel');
        if (panel) {
            panel.classList.add('open');
            state.panelOpen = true;
            renderPanelSection('overview');
        }
    }
    
    // Close panel
    function closePanel() {
        const panel = document.getElementById('admin-panel');
        if (panel) {
            panel.classList.remove('open');
            state.panelOpen = false;
        }
    }
    
    // Expand footer
    function expandFooter() {
        closeAdminMenu();
        if (!isLoggedIn()) {
            showLogin(() => expandFooter());
            return;
        }
        const section = document.getElementById('admin-footer-section');
        if (section) {
            section.classList.add('expanded');
            state.footerExpanded = true;
            renderFooterContent();
        }
    }
    
    // Collapse footer
    function collapseFooter() {
        const section = document.getElementById('admin-footer-section');
        if (section) {
            section.classList.remove('expanded');
            state.footerExpanded = false;
        }
    }
    
    // Open modal
    function openModal() {
        closeAdminMenu();
        if (!isLoggedIn()) {
            showLogin(() => openModal());
            return;
        }
        const overlay = document.getElementById('admin-modal-overlay');
        if (overlay) {
            overlay.classList.add('active');
            state.modalOpen = true;
            renderModalTab('overview');
        }
    }
    
    // Close modal
    function closeModal() {
        const overlay = document.getElementById('admin-modal-overlay');
        if (overlay) {
            overlay.classList.remove('active');
            state.modalOpen = false;
        }
    }
    
    // Show login
    let loginCallback = null;
    function showLogin(callback) {
        loginCallback = callback;
        const overlay = document.getElementById('admin-login-overlay');
        if (overlay) {
            overlay.classList.add('active');
        }
    }
    
    // Close login
    function closeLogin() {
        const overlay = document.getElementById('admin-login-overlay');
        if (overlay) {
            overlay.classList.remove('active');
        }
        loginCallback = null;
    }
    
    // Handle login
    function handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('admin-email').value;
        const password = document.getElementById('admin-password').value;
        const error = document.getElementById('login-error');
        
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            localStorage.setItem('admin_user', JSON.stringify({ email, name: 'Admin' }));
            closeLogin();
            showNotification('Login successful!', 'success');
            if (loginCallback) {
                loginCallback();
                loginCallback = null;
            }
        } else {
            error.style.display = 'block';
            setTimeout(() => { error.style.display = 'none'; }, 3000);
        }
        return false;
    }
    
    // Go to full dashboard
    function goToFullDashboard() {
        closeAdminMenu();
        window.location.href = 'admin-dashboard.html';
    }
    
    // Show notification
    function showNotification(message, type = 'success') {
        let notif = document.getElementById('admin-notification');
        if (!notif) {
            notif = document.createElement('div');
            notif.id = 'admin-notification';
            notif.className = 'admin-notification';
            document.body.appendChild(notif);
        }
        notif.textContent = message;
        notif.className = `admin-notification ${type}`;
        setTimeout(() => notif.classList.add('show'), 10);
        setTimeout(() => notif.classList.remove('show'), 3000);
    }
    
    // Track page view
    function trackPageView() {
        const pageViews = Storage.get('pageViews', []);
        pageViews.push({
            id: pageViews.length + 1,
            page_url: window.location.pathname,
            visitor_id: getVisitorId(),
            created_at: new Date().toISOString()
        });
        Storage.set('pageViews', pageViews);
    }
    
    function getVisitorId() {
        let id = localStorage.getItem('nu_visitor_id');
        if (!id) {
            id = 'v_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('nu_visitor_id', id);
        }
        return id;
    }
    
    // Initialize
    function init() {
        injectStyles();
        initDemoData();
        createTriggerButton();
        createAdminMenu();
        createPanel();
        createFooterSection();
        createModal();
        createLoginModal();
        trackPageView();
        
        // Close menu on outside click
        document.addEventListener('click', (e) => {
            const menu = document.getElementById('admin-menu');
            const trigger = document.getElementById('admin-trigger');
            if (menu && !menu.contains(e.target) && !trigger.contains(e.target)) {
                closeAdminMenu();
            }
        });
    }
    
    // Start when DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Expose API
    window.AdminDashboard = {
        openPanel,
        closePanel,
        expandFooter,
        collapseFooter,
        openModal,
        closeModal,
        showLogin,
        closeLogin,
        handleLogin,
        goToFullDashboard,
        showNotification
    };
})();