// Nauru Unlocked - Analytics Tracking & Admin Access
(function() {
    const Storage = {
        get: (key, defaultValue = []) => { try { const d = localStorage.getItem(`nu_admin_${key}`); return d ? JSON.parse(d) : defaultValue; } catch { return defaultValue; } },
        set: (key, value) => { localStorage.setItem(`nu_admin_${key}`, JSON.stringify(value)); }
    };

    function getVisitorId() {
        let id = localStorage.getItem('nu_visitor_id');
        if (!id) {
            id = 'visitor_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('nu_visitor_id', id);
            const visitors = Storage.get('visitors', []);
            visitors.push({ id: visitors.length + 1, visitor_id: id, country: 'Unknown', device_type: getDeviceType(), total_visits: 1, first_visit: new Date().toISOString() });
            Storage.set('visitors', visitors);
        }
        return id;
    }

    function getDeviceType() {
        const ua = navigator.userAgent;
        if (/tablet|ipad|playbook|silk/i.test(ua)) return 'tablet';
        if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) return 'mobile';
        return 'desktop';
    }

    function getBrowser() {
        const ua = navigator.userAgent;
        if (ua.includes('Chrome')) return 'Chrome';
        if (ua.includes('Safari')) return 'Safari';
        if (ua.includes('Firefox')) return 'Firefox';
        if (ua.includes('Edge')) return 'Edge';
        return 'Other';
    }

    function trackPageView() {
        const pageViews = Storage.get('pageViews', []);
        pageViews.push({
            id: pageViews.length + 1,
            page_url: window.location.pathname,
            visitor_id: getVisitorId(),
            device_type: getDeviceType(),
            browser: getBrowser(),
            referrer: document.referrer || 'direct',
            created_at: new Date().toISOString()
        });
        Storage.set('pageViews', pageViews);
    }

    function createAdminButton() {
        if (document.querySelector('.nu-admin-btn')) return;
        
        const btn = document.createElement('a');
        btn.className = 'nu-admin-btn';
        btn.href = 'admin-login.html';
        btn.title = 'Admin Dashboard';
        btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
        
        const style = document.createElement('style');
        style.textContent = `.nu-admin-btn{position:fixed;left:20px;bottom:20px;width:50px;height:50px;background:#1a1f2e;color:#fff;border:none;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.3);z-index:9999;transition:all 0.3s;text-decoration:none}.nu-admin-btn:hover{transform:scale(1.1);background:#1E6B8C}`;
        document.head.appendChild(style);
        document.body.appendChild(btn);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { trackPageView(); createAdminButton(); });
    } else {
        trackPageView();
        createAdminButton();
    }
})();
