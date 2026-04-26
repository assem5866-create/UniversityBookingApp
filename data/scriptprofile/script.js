window.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!user.studentId) { window.location.href = '../index.html'; return; }

    const sid = user.studentId;
    document.getElementById('navAvatar').textContent = sid.slice(-2);
    document.getElementById('bigAvatar').textContent = sid.slice(-2);
    document.getElementById('avatarSid').textContent = 'رقم الطالب: ' + sid;
    document.getElementById('valSid').textContent    = sid;
  });

  function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '../index.html';
  }
 