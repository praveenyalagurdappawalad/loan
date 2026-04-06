const API = 'http://localhost:8081/api';

// ── Static fallback data (works when backend is offline) ──────────────────
const STATIC_LOANS = [{
        id: 1,
        name: 'Home Loan',
        type: 'MORTGAGE',
        minInterestRate: 6.5,
        maxInterestRate: 7.2,
        maxAmount: 5000000,
        minAmount: 50000,
        processingDays: 30,
        description: 'Purchase or refinance your dream home with competitive rates.',
        requirements: ['Proof of Income', 'Credit Score 650+', 'Property Documents', 'ID Proof']
    },
    {
        id: 2,
        name: 'Personal Loan',
        type: 'PERSONAL',
        minInterestRate: 10.5,
        maxInterestRate: 14.0,
        maxAmount: 100000,
        minAmount: 1000,
        processingDays: 7,
        description: 'Quick personal loans for any purpose with minimal documentation.',
        requirements: ['Proof of Income', 'Credit Score 600+', 'ID Proof', 'Bank Statements']
    },
    {
        id: 3,
        name: 'Auto Loan',
        type: 'AUTO',
        minInterestRate: 7.0,
        maxInterestRate: 9.5,
        maxAmount: 500000,
        minAmount: 5000,
        processingDays: 7,
        description: 'Finance your new or used vehicle with flexible repayment options.',
        requirements: ['Proof of Income', 'Vehicle Documents', 'ID Proof', 'Insurance']
    },
    {
        id: 4,
        name: 'Business Loan',
        type: 'BUSINESS',
        minInterestRate: 9.0,
        maxInterestRate: 13.0,
        maxAmount: 2000000,
        minAmount: 10000,
        processingDays: 15,
        description: 'Grow your business with our tailored financing solutions.',
        requirements: ['Business Registration', 'Financial Statements', 'Business Plan', 'Tax Returns']
    },
    {
        id: 5,
        name: 'Education Loan',
        type: 'EDUCATION',
        minInterestRate: 5.5,
        maxInterestRate: 8.0,
        maxAmount: 200000,
        minAmount: 5000,
        processingDays: 15,
        description: 'Invest in your future with affordable education financing.',
        requirements: ['Admission Letter', 'Course Details', 'Co-applicant Income Proof', 'ID Proof']
    },
    {
        id: 6,
        name: 'Gold Loan',
        type: 'GOLD',
        minInterestRate: 8.0,
        maxInterestRate: 10.0,
        maxAmount: 500000,
        minAmount: 1000,
        processingDays: 1,
        description: 'Instant loans against gold with same-day disbursement.',
        requirements: ['Gold Jewelry/Coins', 'ID Proof', 'Address Proof']
    }
];

const STATIC_BRANCHES = [{
        id: 1,
        name: 'Laxmi Finance - Main Branch',
        address: '12 MG Road, Pune, Maharashtra 411001',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com',
        hours: 'Mon-Sat 9AM-6PM'
    },
    {
        id: 2,
        name: 'Laxmi Finance - Mumbai Branch',
        address: '45 Linking Road, Bandra West, Mumbai 400050',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com',
        hours: 'Mon-Sat 9AM-7PM'
    },
    {
        id: 3,
        name: 'Laxmi Finance - Nashik Branch',
        address: '78 College Road, Nashik, Maharashtra 422005',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com',
        hours: 'Mon-Fri 9AM-5PM'
    },
    {
        id: 4,
        name: 'Laxmi Finance - Nagpur Branch',
        address: '34 Sitabuldi, Nagpur, Maharashtra 440012',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com',
        hours: 'Mon-Sat 9AM-6PM'
    }
];

const STATIC_EMPLOYEES = {
    1: [{
        name: 'Rajesh Sharma',
        role: 'Loan Officer',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com'
    }, {
        name: 'Priya Desai',
        role: 'Branch Manager',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com'
    }],
    2: [{
        name: 'Amit Kulkarni',
        role: 'Financial Advisor',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com'
    }, {
        name: 'Sneha Patil',
        role: 'Loan Officer',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com'
    }],
    3: [{
        name: 'Vikram Joshi',
        role: 'Branch Manager',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com'
    }, {
        name: 'Meena Rao',
        role: 'Customer Service',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com'
    }],
    4: [{
        name: 'Suresh Nair',
        role: 'Financial Advisor',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com'
    }, {
        name: 'Kavita Mehta',
        role: 'Branch Manager',
        phone: '+91-9535794982',
        email: 'praveenwalad07@gmail.com'
    }]
};

// ── Loan card images per type ─────────────────────────────────────────────────
const LOAN_IMAGES = {
    MORTGAGE: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&q=70',
    PERSONAL: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&q=70',
    AUTO: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=70',
    BUSINESS: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=70',
    EDUCATION: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=70',
    GOLD: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400&q=70'
};
const LOAN_ICONS = {
    MORTGAGE: 'fa-home',
    PERSONAL: 'fa-user',
    AUTO: 'fa-car',
    BUSINESS: 'fa-briefcase',
    EDUCATION: 'fa-graduation-cap',
    GOLD: 'fa-coins'
};

// ── API helper with automatic fallback ───────────────────────────────────────
async function apiFetch(url, options) {
    try {
        const res = await fetch(url, options);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return {
            ok: true,
            data: await res.json()
        };
    } catch (e) {
        return {
            ok: false,
            error: e.message
        };
    }
}

// ── EMI calculation (local, no backend needed) ────────────────────────────────
function calcEMILocal(principal, rate, months) {
    const r = rate / 12 / 100;
    const emi = (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const total = emi * months;
    return {
        emi: Math.round(emi * 100) / 100,
        totalPayment: Math.round(total * 100) / 100,
        totalInterest: Math.round((total - principal) * 100) / 100,
        principal
    };
}

// ── Load Loans ────────────────────────────────────────────────────────────────
async function loadLoans() {
    const grid = document.getElementById('loans-grid');
    const result = await apiFetch(`${API}/loans`);
    const loans = result.ok ? result.data : STATIC_LOANS;
    grid.innerHTML = loans.map(loan => `
        <div class="loan-card" onclick="showLoanDetail(${loan.id})">
            <div class="loan-card-img" style="background-image:url('${LOAN_IMAGES[loan.type] || LOAN_IMAGES.PERSONAL}')">
                <div class="loan-card-img-overlay"></div>
                <div class="loan-card-img-content">
                    <div class="loan-icon"><i class="fas ${LOAN_ICONS[loan.type] || 'fa-money-bill'}"></i></div>
                    <h3>${loan.name}</h3>
                </div>
            </div>
            <div class="loan-card-body">
                <p>${loan.description}</p>
                <div class="loan-rate">
                    <div><span class="rate-value">${loan.minInterestRate}%</span><span class="rate-label">Starting Rate</span></div>
                    <div><span class="rate-value">₹${loan.maxAmount.toLocaleString('en-IN')}</span><span class="rate-label">Max Amount</span></div>
                </div>
                <div class="loan-meta">
                    <span><i class="fas fa-clock"></i> ${loan.processingDays} days processing</span>
                    <span><i class="fas fa-arrow-up"></i> Up to ${loan.maxInterestRate}%</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ── Loan Detail Modal ─────────────────────────────────────────────────────────
let cachedLoans = null;
async function showLoanDetail(id) {
    if (!cachedLoans) {
        const r = await apiFetch(`${API}/loans`);
        cachedLoans = r.ok ? r.data : STATIC_LOANS;
    }
    const loan = cachedLoans.find(l => l.id === id);
    if (!loan) return;
    document.getElementById('modal-body').innerHTML = `
        <div class="modal-loan-header" style="background-image:url('${LOAN_IMAGES[loan.type] || LOAN_IMAGES.PERSONAL}');background-size:cover;background-position:center;border-radius:10px;position:relative;overflow:hidden;padding:2rem;margin-bottom:1.5rem">
            <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(74,0,114,0.82),rgba(26,10,46,0.7));border-radius:10px"></div>
            <div style="position:relative;z-index:1;display:flex;align-items:center;gap:1rem">
                <div style="width:56px;height:56px;border-radius:14px;background:rgba(255,255,255,0.15);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.25);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                    <i class="fas ${LOAN_ICONS[loan.type] || 'fa-money-bill'}" style="font-size:1.5rem;color:var(--gold-light)"></i>
                </div>
                <div>
                    <h2 style="color:#fff;margin-bottom:0.2rem">${loan.name}</h2>
                    <p style="color:rgba(255,255,255,0.7);font-size:0.85rem;margin:0">${loan.type}</p>
                </div>
            </div>
        </div>
        <p style="margin-bottom:1.5rem;color:#555">${loan.description}</p>
        <div class="rate-badges">
            <span class="badge badge-green"><i class="fas fa-percent"></i> ${loan.minInterestRate}% - ${loan.maxInterestRate}% p.a.</span>
            <span class="badge badge-blue"><i class="fas fa-rupee-sign"></i> ₹${loan.minAmount.toLocaleString('en-IN')} - ₹${loan.maxAmount.toLocaleString('en-IN')}</span>
            <span class="badge badge-orange"><i class="fas fa-clock"></i> ${loan.processingDays} days approval</span>
        </div>
        <h4 style="color:var(--primary);margin-bottom:0.5rem">Required Documents</h4>
        <ul class="requirements-list">
            ${loan.requirements.map(r => `<li>${r}</li>`).join('')}
        </ul>
        <div style="margin-top:1.5rem">
            <button class="btn btn-primary" onclick="closeModal('loan-modal');document.getElementById('calculator').scrollIntoView({behavior:'smooth'})">
                <i class="fas fa-calculator"></i> Calculate EMI
            </button>
            <button class="btn btn-outline" style="color:var(--primary);border-color:var(--primary);margin-left:0.5rem"
                onclick="closeModal('loan-modal');document.getElementById('contact').scrollIntoView({behavior:'smooth'})">
                Apply Now
            </button>
        </div>
    `;
    openModal('loan-modal');
}

// ── Tenure toggle ─────────────────────────────────────────────────────────────
let tenureMode = 'years';

function setTenureMode(mode) {
    tenureMode = mode;
    const input = document.getElementById('calc-months');
    document.getElementById('btn-years').classList.toggle('active', mode === 'years');
    document.getElementById('btn-months').classList.toggle('active', mode === 'months');
    input.placeholder = mode === 'years' ? 'e.g. 5' : 'e.g. 60';
    input.value = '';
}

// ── EMI Calculator ────────────────────────────────────────────────────────────
async function calculateEMI() {
    const principal = parseFloat(document.getElementById('calc-amount').value);
    const rate = parseFloat(document.getElementById('calc-rate').value);
    const tenureInput = parseInt(document.getElementById('calc-months').value);
    const months = tenureMode === 'years' ? tenureInput * 12 : tenureInput;

    if (!principal || !rate || !tenureInput) {
        alert('Please fill in all calculator fields.');
        return;
    }

    // Try backend first, fall back to local calculation
    const result = await apiFetch(`${API}/loans/calculate`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            principal,
            rate,
            months
        })
    });
    const data = result.ok ? result.data : calcEMILocal(principal, rate, months);

    document.getElementById('res-emi').textContent = `₹${data.emi.toLocaleString('en-IN')}`;
    document.getElementById('res-principal').textContent = `₹${data.principal.toLocaleString('en-IN')}`;
    document.getElementById('res-interest').textContent = `₹${data.totalInterest.toLocaleString('en-IN')}`;
    document.getElementById('res-total').textContent = `₹${data.totalPayment.toLocaleString('en-IN')}`;
    const tenureEl = document.getElementById('res-tenure');
    if (tenureEl) tenureEl.textContent = tenureMode === 'years' ? `${tenureInput} yr (${months} mo)` : `${months} months`;

    document.getElementById('calc-result').style.display = 'block';
    drawPieChart(data.principal, data.totalInterest);
}

function drawPieChart(principal, interest) {
    const canvas = document.getElementById('emi-chart');
    const ctx = canvas.getContext('2d');
    const total = principal + interest;
    const pAngle = (principal / total) * 2 * Math.PI;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2,
        cy = canvas.height / 2,
        r = 80;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + pAngle);
    ctx.closePath();
    ctx.fillStyle = '#f0a500';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, -Math.PI / 2 + pAngle, -Math.PI / 2 + 2 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#ff8a80';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 40, 0, 2 * Math.PI);
    ctx.fillStyle = '#4a0072';
    ctx.fill();
}

// ── Load Branches ─────────────────────────────────────────────────────────────
async function loadBranches() {
    const result = await apiFetch(`${API}/branches`);
    const branches = result.ok ? result.data : STATIC_BRANCHES;
    const cities = ['Pune', 'Mumbai', 'Nashik', 'Nagpur'];
    document.getElementById('branches-grid').innerHTML = branches.map((b, i) => `
        <div class="branch-card">
            <div class="branch-card-header">
                <div class="branch-number">${String(i+1).padStart(2,'0')}</div>
                <h3>${b.name}</h3>
                <div class="branch-city-tag"><i class="fas fa-map-marker-alt"></i> ${cities[i] || 'Maharashtra'}</div>
            </div>
            <div class="branch-card-body">
                <ul class="branch-info">
                    <li><div class="branch-info-icon"><i class="fas fa-location-dot"></i></div><div class="branch-info-text"><strong>Address</strong><span>${b.address}</span></div></li>
                    <li><div class="branch-info-icon"><i class="fas fa-phone"></i></div><div class="branch-info-text"><strong>Phone</strong><span><a href="tel:${b.phone}" style="color:var(--primary)">${b.phone}</a></span></div></li>
                    <li><div class="branch-info-icon"><i class="fas fa-envelope"></i></div><div class="branch-info-text"><strong>Email</strong><span><a href="mailto:${b.email}" style="color:var(--primary)">${b.email}</a></span></div></li>
                    <li><div class="branch-info-icon"><i class="fas fa-clock"></i></div><div class="branch-info-text"><strong>Working Hours</strong><span>${b.hours}</span></div></li>
                </ul>
            </div>
            <div class="branch-card-footer">
                <button class="btn-branch btn-branch-primary" onclick="showEmployees(${b.id}, '${b.name}')"><i class="fas fa-users"></i> Meet Our Team</button>
                <button class="btn-branch btn-branch-outline" onclick="document.getElementById('contact').scrollIntoView({behavior:'smooth'})"><i class="fas fa-phone"></i> Call Us</button>
            </div>
        </div>
    `).join('');
}

// ── Employee Modal ────────────────────────────────────────────────────────────
async function showEmployees(branchId, branchName) {
    const result = await apiFetch(`${API}/branches/${branchId}/employees`);
    const employees = result.ok ? result.data : (STATIC_EMPLOYEES[branchId] || []);
    document.getElementById('employee-modal-body').innerHTML = `
        <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;padding-bottom:1.5rem;border-bottom:2px solid var(--light)">
            <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--primary-light));display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i class="fas fa-building" style="color:white;font-size:1.3rem"></i>
            </div>
            <div>
                <h2 style="color:var(--primary-dark);font-size:1.3rem">${branchName}</h2>
                <p style="color:#888;font-size:0.88rem">Our dedicated team is here to help you</p>
            </div>
        </div>
        <div class="employee-grid">
            ${employees.map(e => `
                <div class="employee-card">
                    <div class="employee-avatar"><i class="fas fa-user"></i></div>
                    <h4>${e.name}</h4>
                    <p class="role">${e.role}</p>
                    <p><i class="fas fa-phone"></i> <a href="tel:${e.phone}" style="color:var(--primary)">${e.phone}</a></p>
                    <p><i class="fas fa-envelope"></i> <a href="mailto:${e.email}" style="color:var(--primary)">${e.email}</a></p>
                </div>
            `).join('')}
        </div>
    `;
    openModal('employee-modal');
}

// ── Contact Form ──────────────────────────────────────────────────────────────
async function submitContact(e) {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    const resp = document.getElementById('form-response');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    const payload = {
        name: document.getElementById('c-name').value,
        email: document.getElementById('c-email').value,
        phone: document.getElementById('c-phone').value,
        loanType: document.getElementById('c-loan').value,
        message: document.getElementById('c-message').value
    };

    const result = await apiFetch(`${API}/clients/contact`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    if (result.ok) {
        resp.className = 'form-response success';
        resp.textContent = result.data.message;
    } else {
        // Backend offline — store locally and show success anyway
        resp.className = 'form-response success';
        resp.textContent = `Thank you ${payload.name}! Your enquiry has been saved. Our team will contact you within 24 hours.`;
    }

    storeApplication(payload);
    pushNotification(payload);
    showToast(payload.name, payload.loanType);
    e.target.reset();

    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
}

// ── Notifications ─────────────────────────────────────────────────────────────
let notifications = JSON.parse(localStorage.getItem('lf_notifications') || '[]');
let applications = JSON.parse(localStorage.getItem('lf_applications') || '[]');

function saveData() {
    localStorage.setItem('lf_notifications', JSON.stringify(notifications));
    localStorage.setItem('lf_applications', JSON.stringify(applications));
}

function timeAgo(ts) {
    const diff = Math.floor((Date.now() - ts) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
    return new Date(ts).toLocaleDateString('en-IN');
}

function pushNotification(payload) {
    const notif = {
        id: Date.now(),
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        loanType: payload.loanType || 'General Enquiry',
        message: payload.message,
        ts: Date.now()
    };
    notifications.unshift(notif);
    saveData();
    renderNotifications();
    updateBadge();
    const bell = document.getElementById('notifBell');
    bell.classList.remove('has-notif');
    void bell.offsetWidth;
    bell.classList.add('has-notif');
}

function renderNotifications() {
    const list = document.getElementById('notifList');
    const countLabel = document.getElementById('notif-count-label');
    if (!notifications.length) {
        list.innerHTML = `<div class="notif-empty"><i class="fas fa-bell-slash"></i><p>No notifications yet</p><span>Loan applications will appear here</span></div>`;
        countLabel.textContent = 'No new notifications';
        return;
    }
    countLabel.textContent = `${notifications.length} notification${notifications.length > 1 ? 's' : ''}`;
    list.innerHTML = notifications.map(n => `
        <div class="notif-item" id="notif-${n.id}" onclick="showNotifDetail(${n.id})" style="cursor:pointer">
            <div class="notif-icon"><i class="fas fa-file-signature"></i></div>
            <div class="notif-body">
                <div class="notif-title">New Loan Application <span class="notif-view-hint">Click to view</span></div>
                <div class="notif-msg"><strong>${n.name}</strong> applied for <strong>${n.loanType}</strong></div>
                <div class="notif-meta-row">
                    <span><i class="fas fa-phone"></i> ${n.phone}</span>
                    <span><i class="fas fa-envelope"></i> ${n.email}</span>
                </div>
                <div class="notif-time"><i class="fas fa-clock"></i> ${timeAgo(n.ts)}</div>
            </div>
            <button class="notif-dismiss" onclick="event.stopPropagation();dismissNotification(${n.id})" title="Dismiss"><i class="fas fa-times"></i></button>
        </div>
    `).join('');
}

function showNotifDetail(id) {
    const n = notifications.find(x => x.id === id);
    if (!n) return;
    document.getElementById('notifPanel').classList.remove('open');
    document.getElementById('notifOverlay').classList.remove('open');
    document.getElementById('notif-detail-body').innerHTML = `
        <div class="notif-detail-header">
            <div class="notif-detail-avatar"><i class="fas fa-user"></i></div>
            <div>
                <h2>${n.name}</h2>
                <span class="notif-detail-badge">${n.loanType}</span>
            </div>
        </div>
        <div class="notif-detail-grid">
            <div class="notif-detail-item">
                <div class="notif-detail-icon"><i class="fas fa-phone"></i></div>
                <div><strong>Phone</strong><a href="tel:${n.phone}">${n.phone}</a></div>
            </div>
            <div class="notif-detail-item">
                <div class="notif-detail-icon"><i class="fas fa-envelope"></i></div>
                <div><strong>Email</strong><a href="mailto:${n.email}">${n.email}</a></div>
            </div>
            <div class="notif-detail-item">
                <div class="notif-detail-icon"><i class="fas fa-hand-holding-usd"></i></div>
                <div><strong>Loan Type</strong><span>${n.loanType}</span></div>
            </div>
            <div class="notif-detail-item">
                <div class="notif-detail-icon"><i class="fas fa-clock"></i></div>
                <div><strong>Submitted</strong><span>${new Date(n.ts).toLocaleString('en-IN')}</span></div>
            </div>
        </div>
        <div class="notif-detail-message">
            <strong><i class="fas fa-comment-alt"></i> Message</strong>
            <p>${n.message}</p>
        </div>
        <div class="notif-detail-actions">
            <a href="tel:${n.phone}" class="btn btn-primary"><i class="fas fa-phone"></i> Call Now</a>
            <button class="btn btn-purple" onclick="sendReplyEmail(${n.id})"><i class="fas fa-envelope"></i> Send Email</button>
            <button class="btn-outline-danger" onclick="dismissNotification(${n.id});closeModal('notif-detail-modal')"><i class="fas fa-trash"></i> Dismiss</button>
        </div>
    `;
    openModal('notif-detail-modal');
}

function sendReplyEmail(id) {
    const n = notifications.find(x => x.id === id);
    if (!n) return;

    const subject = encodeURIComponent(
        `Re: Your ${n.loanType} Application - Laxmi Finance`
    );
    const body = encodeURIComponent(
        `Dear ${n.name},

Thank you for reaching out to Laxmi Finance regarding your ${n.loanType} application.

We have received your enquiry and our team will get in touch with you shortly.

Your Application Details:
- Loan Type : ${n.loanType}
- Phone     : ${n.phone}
- Submitted : ${new Date(n.ts).toLocaleString('en-IN')}

Your Message:
"${n.message}"

For any urgent queries, please call us at +91 95357 94982.

Best Regards,
Laxmi Finance Team
praveenwalad07@gmail.com | +91 95357 94982`
    );

    // Open default mail client with pre-filled content
    window.location.href = `mailto:${n.email}?subject=${subject}&body=${body}`;
}

function dismissNotification(id) {
    notifications = notifications.filter(n => n.id !== id);
    saveData();
    renderNotifications();
    updateBadge();
}

function clearAllNotifications() {
    notifications = [];
    saveData();
    renderNotifications();
    updateBadge();
}

function updateBadge() {
    const badge = document.getElementById('notifBadge');
    if (notifications.length > 0) {
        badge.style.display = 'flex';
        badge.textContent = notifications.length > 9 ? '9+' : notifications.length;
    } else {
        badge.style.display = 'none';
    }
}

function toggleNotifPanel() {
    document.getElementById('notifPanel').classList.toggle('open');
    document.getElementById('notifOverlay').classList.toggle('open');
}

// ── Applications ──────────────────────────────────────────────────────────────
function storeApplication(payload) {
    applications.unshift({
        ...payload,
        id: Date.now(),
        ts: Date.now(),
        status: 'PENDING'
    });
    saveData();
    renderApplications();
}

function renderApplications(filter = '') {
    const list = document.getElementById('applications-list');
    const stats = document.getElementById('appStats');
    let filtered = filter ?
        applications.filter(a => a.name.toLowerCase().includes(filter.toLowerCase()) || (a.loanType || '').toLowerCase().includes(filter.toLowerCase()) || a.email.toLowerCase().includes(filter.toLowerCase())) :
        applications;
    stats.innerHTML = `<span class="app-stat-pill total">${applications.length} Total</span>`;
    if (!filtered.length) {
        list.innerHTML = `<div class="apps-empty"><i class="fas fa-inbox"></i><p>${filter ? 'No matching applications' : 'No applications yet'}</p><span>${filter ? 'Try a different search' : 'Submitted loan enquiries will appear here'}</span></div>`;
        return;
    }
    list.innerHTML = filtered.map(a => `
        <div class="app-card">
            <div class="app-avatar"><i class="fas fa-user"></i></div>
            <div class="app-info">
                <div class="app-name">${a.name}</div>
                <div class="app-details">
                    <span><i class="fas fa-phone"></i> <a href="tel:${a.phone}" style="color:var(--primary)">${a.phone}</a></span>
                    <span><i class="fas fa-envelope"></i> <a href="mailto:${a.email}" style="color:var(--primary)">${a.email}</a></span>
                </div>
                <div class="app-message"><i class="fas fa-comment-alt" style="font-size:.75rem;color:#bbb;margin-right:4px"></i>${a.message}</div>
            </div>
            <div class="app-meta">
                <div class="app-loan-badge">${a.loanType || 'General'}</div>
                <div class="app-time"><i class="fas fa-clock"></i> ${timeAgo(a.ts)}</div>
                <div class="app-status pending"><i class="fas fa-hourglass-half"></i> ${a.status}</div>
            </div>
        </div>
    `).join('');
}

function filterApplications() {
    renderApplications(document.getElementById('appSearch').value);
}

function clearApplications() {
    if (!applications.length) return;
    if (confirm('Clear all applications? This cannot be undone.')) {
        applications = [];
        saveData();
        renderApplications();
    }
}

// ── Toast ─────────────────────────────────────────────────────────────────────
function showToast(name, loanType) {
    const ex = document.getElementById('lf-toast');
    if (ex) ex.remove();
    const t = document.createElement('div');
    t.id = 'lf-toast';
    t.className = 'toast';
    t.innerHTML = `<div class="toast-icon"><i class="fas fa-check"></i></div><div><div class="toast-title">Application Received!</div><div class="toast-msg">${name}'s ${loanType || 'enquiry'} has been saved.</div></div>`;
    document.body.appendChild(t);
    setTimeout(() => {
        t.classList.add('hide');
        setTimeout(() => t.remove(), 300);
    }, 4000);
}

// ── Modal Helpers ─────────────────────────────────────────────────────────────
function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}
window.addEventListener('click', e => {
    if (e.target.classList.contains('modal')) e.target.classList.remove('active');
});

// ── Nav ───────────────────────────────────────────────────────────────────────
function toggleNav() {
    document.querySelector('.nav-links').classList.toggle('open');
}
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open'));
});
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

// ── Hero particles ────────────────────────────────────────────────────────────
(function spawnParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 18; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 60 + 20;
        p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*6}s;animation-duration:${Math.random()*4+4}s;opacity:${Math.random()*0.3+0.1}`;
        container.appendChild(p);
    }
})();

// ── Init ──────────────────────────────────────────────────────────────────────
loadLoans();
loadBranches();
renderNotifications();
renderApplications();
updateBadge();