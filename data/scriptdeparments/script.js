 const SCIENCE_DEPTS = {
    general: [
      { id:'chem', name:'الكيمياء', icon:'⚗️', doctors: 5 },
      { id:'phys', name:'الفيزياء', icon:'⚡', doctors: 4 },
      { id:'math', name:'الرياضيات', icon:'📐', doctors: 6 },
      { id:'bio',  name:'الأحياء', icon:'🧬', doctors: 3 },
      { id:'geo',  name:'الجيولوجيا', icon:'🪨', doctors: 2 },
    ],
    special: [
      { id:'cs',      name:'علوم الحاسب', icon:'💻', doctors: 4 },
      { id:'biochem', name:'الكيمياء الحيوية', icon:'🔬', doctors: 3 },
      { id:'biophys', name:'الفيزياء الحيوية', icon:'🧪', doctors: 3 },
    ]
  };

  let currentUser = {};
  let cancelIndex = -1;

  window.addEventListener('DOMContentLoaded', () => {
    currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser.studentId) { window.location.href = '../index.html'; return; }

    const sid = currentUser.studentId;
    document.getElementById('navAvatar').textContent = sid.slice(-2);
    document.getElementById('navName').textContent = 'طالب #' + sid;

    renderDepts('general', SCIENCE_DEPTS.general);
    renderDepts('special', SCIENCE_DEPTS.special);
  });

  function renderDepts(type, list) {
    const container = document.getElementById(type + 'Depts');
    const badge = type === 'general' ? 'badge-general' : 'badge-special';
    const badgeText = type === 'general' ? 'عام' : 'خاص';
    container.innerHTML = `<div class="dept-grid">` +
      list.map((d, i) => `
        <div class="dept-card" style="animation-delay:${i*0.07}s" onclick="goToDept('${d.id}', '${d.name}')">
          <span class="dept-badge ${badge}">${badgeText}</span>
          <div class="dept-icon">${d.icon}</div>
          <div class="dept-name">${d.name}</div>
          <div class="dept-count">${d.doctors} دكاترة متاحون</div>
          <div class="dept-arrow">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M8 6H4M6 4l-2 2 2 2" stroke="#888" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>`).join('') +
    `</div>`;
  }

  function showDeptTab(tab) {
    document.getElementById('tabGeneral').classList.toggle('active', tab === 'general');
    document.getElementById('tabSpecial').classList.toggle('active', tab === 'special');
    document.getElementById('generalDepts').style.display = tab === 'general' ? '' : 'none';
    document.getElementById('specialDepts').style.display = tab === 'special' ? '' : 'none';
  }

  function showView(view) {
    document.getElementById('deptView').style.display = view === 'dept' ? '' : 'none';
    document.getElementById('bookingsView').style.display = view === 'bookings' ? '' : 'none';
    document.getElementById('navDepts').classList.toggle('active', view === 'dept');
    document.getElementById('navBookings').classList.toggle('active', view === 'bookings');
    if (view === 'bookings') renderBookings();
  }

  function getBookingsKey() {
    return 'myBookings_' + (currentUser.userKey || currentUser.studentId || 'guest');
  }

  function renderBookings() {
    const bookings = JSON.parse(localStorage.getItem(getBookingsKey()) || '[]');
    document.getElementById('statsBar').innerHTML = `
      <div class="stat-card"><div class="stat-num">${bookings.length}</div><div class="stat-label">إجمالي الحجوزات</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#22c55e">${bookings.length}</div><div class="stat-label">مواعيد مؤكدة</div></div>
    `;
    const listEl = document.getElementById('bookingsList');
    if (!bookings.length) {
      listEl.innerHTML = `<div class="bookings-empty"><div style="font-size:40px;margin-bottom:12px">📅</div><div style="font-size:15px;font-weight:600;color:#888">لا توجد حجوزات بعد</div><div style="font-size:13px;margin-top:6px">اختر قسماً وابدأ في الحجز</div></div>`;
      return;
    }
    listEl.innerHTML = bookings.map((b, i) => `
      <div class="booking-item">
        <div class="booking-dot"></div>
        <div class="booking-info">
          <div class="booking-title">${b.doctorName}</div>
          <div class="booking-meta">${b.dept} · ${b.slot} · ${b.purpose} · ${b.duration}</div>
        </div>
        <div class="booking-badge">مؤكد</div>
        <button class="cancel-btn" onclick="openCancelModal(${i}, '${b.doctorName}', '${b.slot}')">إلغاء</button>
      </div>`).join('');
  }

  function openCancelModal(index, doctorName, slot) {
    cancelIndex = index;
    document.getElementById('cancelSubText').textContent = `هل تريد إلغاء موعدك مع ${doctorName} الساعة ${slot}؟`;
    document.getElementById('cancelOverlay').classList.add('open');
  }
  function closeCancelModal() { document.getElementById('cancelOverlay').classList.remove('open'); cancelIndex = -1; }
  function confirmCancel() {
    if (cancelIndex < 0) return;
    const key = getBookingsKey();
    const bookings = JSON.parse(localStorage.getItem(key) || '[]');
    bookings.splice(cancelIndex, 1);
    localStorage.setItem(key, JSON.stringify(bookings));
    closeCancelModal(); renderBookings();
  }

  function goToDept(deptId, deptName) {
    localStorage.setItem('selectedDept', JSON.stringify({ id: deptId, name: deptName, faculty: 'علوم' }));
    window.location.href = 'booking.html';
  }

  function goToProfile() { window.location.href = 'profile.html'; }
  function logout() { localStorage.removeItem('currentUser'); window.location.href = '../index.html'; }
 