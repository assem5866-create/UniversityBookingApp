 const DEPT_DOCTORS = {
    'chem': [
      { id:1, name:'د. أحمد مصطفى', subject:'كيمياء عضوية', color:'#378ADD', rating:4.8, reviews:120 },
      { id:2, name:'د. سارة خليل', subject:'كيمياء تحليلية', color:'#6366f1', rating:4.7, reviews:95 },
      { id:3, name:'د. عمر حسن', subject:'كيمياء غير عضوية', color:'#0891b2', rating:4.9, reviews:200 },
      { id:4, name:'أ.د. نادية يوسف', subject:'كيمياء فيزيائية', color:'#be185d', rating:4.6, reviews:88 },
      { id:5, name:'د. طارق محمود', subject:'الكيمياء العامة', color:'#059669', rating:4.5, reviews:67 },
    ],
    'phys': [
      { id:6, name:'أ.د. محمد ناصر', subject:'ميكانيكا كلاسيكية', color:'#d97706', rating:4.7, reviews:156 },
      { id:7, name:'د. رانيا عادل', subject:'ميكانيكا كمية', color:'#4f46e5', rating:4.8, reviews:134 },
      { id:8, name:'د. باسم وجدي', subject:'فيزياء الحالة الصلبة', color:'#0284c7', rating:4.7, reviews:108 },
      { id:9, name:'د. هناء سالم', subject:'الفيزياء العامة', color:'#059669', rating:4.9, reviews:97 },
    ],
    'math': [
      { id:10, name:'أ.د. يوسف علي', subject:'جبر خطي', color:'#0d9488', rating:4.5, reviews:72 },
      { id:11, name:'د. أميرة فتحي', subject:'حساب التفاضل والتكامل', color:'#ea580c', rating:4.5, reviews:67 },
      { id:12, name:'د. هناء سالم', subject:'إحصاء وبحوث عمليات', color:'#7c3aed', rating:4.6, reviews:85 },
      { id:13, name:'أ.د. خالد إبراهيم', subject:'التحليل الرياضي', color:'#dc2626', rating:4.8, reviews:143 },
      { id:14, name:'د. سمر الشريف', subject:'معادلات تفاضلية', color:'#0891b2', rating:4.4, reviews:60 },
      { id:15, name:'أ.د. وليد منصور', subject:'الرياضيات التطبيقية', color:'#be185d', rating:4.9, reviews:190 },
    ],
    'bio': [
      { id:16, name:'د. نور الدين أحمد', subject:'أحياء دقيقة', color:'#059669', rating:4.6, reviews:80 },
      { id:17, name:'د. إيمان صالح', subject:'علم الخلية', color:'#6366f1', rating:4.7, reviews:95 },
      { id:18, name:'أ.د. محمود العربي', subject:'علم الوراثة', color:'#d97706', rating:4.8, reviews:120 },
    ],
    'geo': [
      { id:29, name:'د. كريم السيد', subject:'الجيولوجيا الحيوية', color:'#78716c', rating:4.5, reviews:55 },
      { id:30, name:'أ.د. سهير عبد الله', subject:'المعادن والصخور', color:'#854d0e', rating:4.7, reviews:73 },
    ],
    'cs': [
      { id:19, name:'د. إسلام فوزي', subject:'خوارزميات وبيانات', color:'#378ADD', rating:4.8, reviews:124 },
      { id:20, name:'د. مريم حبيب', subject:'قواعد بيانات', color:'#6366f1', rating:4.7, reviews:89 },
      { id:21, name:'أ.د. تامر حسين', subject:'أنظمة تشغيل', color:'#0891b2', rating:4.9, reviews:201 },
      { id:22, name:'د. لمياء كمال', subject:'رسومات حاسوب', color:'#be185d', rating:4.5, reviews:67 },
    ],
    'biochem': [
      { id:23, name:'أ.د. ريم الجوهري', subject:'كيمياء البروتينات', color:'#dc2626', rating:4.8, reviews:112 },
      { id:24, name:'د. مصطفى البدوي', subject:'كيمياء الإنزيمات', color:'#7c3aed', rating:4.6, reviews:78 },
      { id:25, name:'د. أسماء الجمل', subject:'التمثيل الغذائي', color:'#059669', rating:4.7, reviews:93 },
    ],
    'biophys': [
      { id:26, name:'أ.د. عادل عزيز', subject:'فيزياء الإشعاع الحيوي', color:'#0891b2', rating:4.9, reviews:150 },
      { id:27, name:'د. داليا عمر', subject:'فيزياء الأغشية', color:'#4f46e5', rating:4.5, reviews:65 },
      { id:28, name:'د. حسام رشاد', subject:'تصوير حيوي وفيزياء طبية', color:'#d97706', rating:4.7, reviews:88 },
    ],
  };

  const DEPT_ICONS = { chem:'⚗️', phys:'⚡', math:'📐', bio:'🧬', geo:'🪨', cs:'💻', biochem:'🔬', biophys:'🧪' };

  let currentUser = {};
  let selectedDept = {};
  let bookedSlots = {};
  let pendingDoc = null;
  let selectedDuration = null;
  let selectedPurpose = '';
  let selectedSlot = '';

  function getBookingsKey() {
    return 'myBookings_' + (currentUser.userKey || currentUser.studentId || 'guest');
  }

  window.addEventListener('DOMContentLoaded', () => {
    currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    selectedDept = JSON.parse(localStorage.getItem('selectedDept') || '{}');
    if (!currentUser.studentId) { window.location.href = '../index.html'; return; }

    const sid = currentUser.studentId;
    document.getElementById('navAvatar').textContent = sid.slice(-2);
    document.getElementById('navName').textContent = 'طالب #' + sid;

    const deptId = selectedDept.id || 'chem';
    const deptName = selectedDept.name || 'الكيمياء';
    document.getElementById('deptNameTitle').textContent = 'قسم ' + deptName;
    document.getElementById('deptIconBig').textContent = DEPT_ICONS[deptId] || '🔬';

    const docs = DEPT_DOCTORS[deptId] || [];
    document.getElementById('deptCountPill').textContent = docs.length + ' دكاترة متاحون';

    const myBookings = JSON.parse(localStorage.getItem(getBookingsKey()) || '[]');
    myBookings.forEach(b => {
      if (!bookedSlots[b.doctorId]) bookedSlots[b.doctorId] = {};
      const dur = parseInt(b.durationMins) || 15;
      if (!bookedSlots[b.doctorId][dur]) bookedSlots[b.doctorId][dur] = [];
      if (!bookedSlots[b.doctorId][dur].includes(b.slot))
        bookedSlots[b.doctorId][dur].push(b.slot);
    });

    renderDoctors(docs);
  });

  function generateSlots(durationMins) {
    const slots = [];
    let total = 9 * 60;
    const end = 13 * 60;
    while (total + durationMins <= end) {
      const h = Math.floor(total / 60), m = total % 60;
      const endT = total + durationMins;
      const eH = Math.floor(endT / 60), eM = endT % 60;
      slots.push({ start: `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`, end: `${String(eH).padStart(2,'0')}:${String(eM).padStart(2,'0')}` });
      total += durationMins;
    }
    return slots;
  }

  function renderDoctors(list) {
    const grid = document.getElementById('doctorsGrid');
    const priorities = ['priority-1','priority-2','priority-3'];
    const priorityLabels = ['أولوية عالية','أولوية متوسطة','أولوية عادية'];
    grid.innerHTML = '';
    list.forEach((doc, i) => {
      const card = document.createElement('div');
      card.className = 'doc-card';
      card.style.animationDelay = (i * 0.07) + 's';
      const stars = '★'.repeat(Math.floor(doc.rating)) + (doc.rating % 1 >= 0.5 ? '½' : '');
      const initials = doc.name.replace(/أ\.د\. |د\. /g,'').split(' ').slice(0,2).map(n=>n[0]).join('');
      const priIdx = Math.min(Math.floor(i / Math.ceil(list.length / 3)), 2);
      card.innerHTML = `
        <div class="doc-top">
          <div class="doc-av" style="background:${doc.color}">${initials}</div>
          <div style="flex:1">
            <div class="doc-name">${doc.name}</div>
            <div class="doc-sub">${doc.subject}</div>
            <div class="doc-stars">${stars} <span>${doc.rating} (${doc.reviews} تقييم)</span></div>
          </div>
        </div>
        <div class="availability-row">
          <div class="avail-dot" style="background:#22c55e"></div>
          <div class="avail-text">متاح للحجز اليوم</div>
          <span class="priority-badge ${priorities[priIdx]}">${priorityLabels[priIdx]}</span>
        </div>
        <div class="book-panel">
          <button class="book-btn" onclick="openBookModal(${doc.id})">احجز موعداً مع ${doc.name.split(' ').slice(0,2).join(' ')}</button>
        </div>`;
      grid.appendChild(card);
    });
  }

  function openBookModal(docId) {
    const all = Object.values(DEPT_DOCTORS).flat();
    pendingDoc = all.find(d => d.id === docId);
    if (!pendingDoc) return;
    selectedDuration = null; selectedPurpose = ''; selectedSlot = '';
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
    document.getElementById('confirmBtn').disabled = true;
    document.getElementById('slotsWrap').innerHTML = '<div class="slots-placeholder">اختر مدة الموعد أولاً لتظهر المواعيد المتاحة</div>';
    const initials = pendingDoc.name.replace(/أ\.د\. |د\. /g,'').split(' ').slice(0,2).map(n=>n[0]).join('');
    document.getElementById('mAvatar').textContent = initials;
    document.getElementById('mAvatar').style.background = pendingDoc.color;
    document.getElementById('mDocName').textContent = pendingDoc.name;
    document.getElementById('mDocSub').textContent = pendingDoc.subject;
    document.getElementById('bookModal').classList.add('open');
  }

  function selectDuration(mins, el) {
    selectedDuration = mins; selectedSlot = '';
    document.querySelectorAll('#durationChips .chip').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    renderSlots(mins); checkConfirmReady();
  }

  function renderSlots(durationMins) {
    if (!pendingDoc) return;
    const slots = generateSlots(durationMins);
    const docBooked = (bookedSlots[pendingDoc.id]?.[durationMins]) || [];
    const wrap = document.getElementById('slotsWrap');
    if (!slots.length) { wrap.innerHTML = '<div class="slots-placeholder">لا توجد مواعيد بهذه المدة</div>'; return; }
    wrap.innerHTML = '<div class="slots-grid">' +
      slots.map(s => {
        const isBooked = docBooked.includes(s.start);
        return `<div class="slot-block ${isBooked?'booked':''}" onclick="${isBooked?'':` selectSlot('${s.start}','${s.end}',this)`}">
          <div class="slot-time">${s.start}</div>
          <div class="slot-end">${isBooked ? 'محجوز' : '← ' + s.end}</div>
        </div>`;
      }).join('') + '</div>';
  }

  function selectPurpose(p, el) {
    selectedPurpose = p;
    document.querySelectorAll('#purposeChips .chip').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected'); checkConfirmReady();
  }

  function selectSlot(start, end, el) {
    selectedSlot = start;
    document.querySelectorAll('.slot-block:not(.booked)').forEach(s => s.classList.remove('selected'));
    el.classList.add('selected'); checkConfirmReady();
  }

  function checkConfirmReady() {
    document.getElementById('confirmBtn').disabled = !(selectedDuration && selectedPurpose && selectedSlot);
  }

  function confirmBooking() {
    if (!pendingDoc || !selectedDuration || !selectedPurpose || !selectedSlot) return;
    if (!bookedSlots[pendingDoc.id]) bookedSlots[pendingDoc.id] = {};
    if (!bookedSlots[pendingDoc.id][selectedDuration]) bookedSlots[pendingDoc.id][selectedDuration] = [];
    bookedSlots[pendingDoc.id][selectedDuration].push(selectedSlot);

    const key = getBookingsKey();
    const myBookings = JSON.parse(localStorage.getItem(key) || '[]');
    myBookings.push({
      doctorId: pendingDoc.id, doctorName: pendingDoc.name,
      dept: selectedDept.name || 'القسم', slot: selectedSlot,
      durationMins: selectedDuration, duration: selectedDuration + ' دقيقة',
      purpose: selectedPurpose, date: new Date().toLocaleDateString('ar-EG')
    });
    localStorage.setItem(key, JSON.stringify(myBookings));
    closeModal();

    const [h, m] = selectedSlot.split(':').map(Number);
    const endTotal = h * 60 + m + selectedDuration;
    const endStr = `${String(Math.floor(endTotal/60)).padStart(2,'0')}:${String(endTotal%60).padStart(2,'0')}`;

    document.getElementById('successSubText').textContent = `تم تأكيد موعدك مع ${pendingDoc.name} — احرص على الحضور في الوقت المحدد.`;
    document.getElementById('successInfo').innerHTML = `
      <div class="info-row"><span class="info-key">الدكتور</span><span class="info-val">${pendingDoc.name}</span></div>
      <div class="info-row"><span class="info-key">القسم</span><span class="info-val">كلية العلوم · ${selectedDept.name||''}</span></div>
      <div class="info-row"><span class="info-key">الغرض</span><span class="info-val">${selectedPurpose}</span></div>
      <div class="info-row"><span class="info-key">من الساعة</span><span class="info-val">${selectedSlot}</span></div>
      <div class="info-row"><span class="info-key">حتى الساعة</span><span class="info-val">${endStr}</span></div>
      <div class="info-row"><span class="info-key">المدة</span><span class="info-val">${selectedDuration} دقيقة</span></div>
      <div class="info-row"><span class="info-key">الطالب</span><span class="info-val">طالب #${currentUser.studentId||''}</span></div>
    `;
    document.getElementById('successModal').classList.add('open');
    showToast('✅ تم الحجز مع ' + pendingDoc.name + ' الساعة ' + selectedSlot);
  }

  function closeModal() { document.getElementById('bookModal').classList.remove('open'); }
  function closeSuccess() { document.getElementById('successModal').classList.remove('open'); }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3200);
  }

  function goBack() { window.location.href = 'departments.html'; }
  function logout() { localStorage.removeItem('currentUser'); window.location.href = '../index.html'; }
 