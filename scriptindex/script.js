 const FIELDS = {
    sid:      { validate: v => /^\d{6,10}$/.test(v.trim()) },
    password: { validate: v => v.length >= 4 }
  };
  let rememberChecked = false;
  const KEYS = Object.keys(FIELDS);

  function el(id) { return document.getElementById(id); }

  KEYS.forEach(k => {
    el(k).addEventListener('input', () => onInput(k));
    el(k).addEventListener('focus', () => el('f-' + k).classList.add('focused'));
    el(k).addEventListener('blur', () => {
      el('f-' + k).classList.remove('focused');
      if (el(k).value.length > 0) validateField(k, true);
    });
  });

  function onInput(k) {
    const val = el(k).value;
    const wrap = el('f-' + k);
    wrap.classList.remove('has-error');
    if (FIELDS[k].validate(val)) wrap.classList.add('is-valid');
    else wrap.classList.remove('is-valid');
    updateProgress();
    updateBtn();
  }

  function validateField(k, showError) {
    const val = el(k).value;
    const ok = FIELDS[k].validate(val);
    const wrap = el('f-' + k);
    wrap.classList.remove('is-valid', 'has-error');
    if (ok) wrap.classList.add('is-valid');
    else if (showError) wrap.classList.add('has-error');
    return ok;
  }

  function updateProgress() {
    const total = KEYS.length + 1;
    const done  = KEYS.filter(k => FIELDS[k].validate(el(k).value)).length + (rememberChecked ? 1 : 0);
    const pct   = Math.round((done / total) * 100);
    el('progressFill').style.width = pct + '%';
    el('progressPct').textContent  = pct + '%';
  }

  function toggleRemember() {
    rememberChecked = !rememberChecked;
    el('customCheck').classList.toggle('checked', rememberChecked);
    updateProgress();
  }

  function updateBtn() {
    el('submitBtn').disabled = !KEYS.every(k => FIELDS[k].validate(el(k).value));
  }

  function handleLogin() {
    if (!KEYS.every(k => validateField(k, true))) return;

    const btn = el('submitBtn');
    btn.classList.add('loading');
    btn.disabled = true;

    setTimeout(() => {
      const userData = {
        studentId: el('sid').value.trim(),
        faculty: 'علوم',
        userKey: el('sid').value.trim()
      };
      localStorage.setItem('currentUser', JSON.stringify(userData));

      el('progressFill').style.width = '100%';
      el('progressPct').textContent  = '100%';
      el('welcomeTitle').textContent = 'تم تسجيل الدخول!';
      el('formView').style.display   = 'none';
      el('successView').classList.add('visible');
    }, 900);
  }

  function goToDepts() {
    window.location.href = 'data/departments.html';
  }