/* ══ LOGIN JS ══ */

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';

let passVisible = false;

function togglePass() {
  const inp = document.getElementById('login-pass');
  passVisible = !passVisible;
  inp.type = passVisible ? 'text' : 'password';
}

function doLogin() {
  const user    = document.getElementById('login-user').value.trim();
  const pass    = document.getElementById('login-pass').value;
  const alertEl = document.getElementById('login-alert');
  const btn     = document.getElementById('login-btn');

  alertEl.classList.remove('show');

  if (!user || !pass) {
    alertEl.textContent = '❌ Please enter your username and password.';
    alertEl.classList.add('show');
    return;
  }

  if (user !== ADMIN_USER || pass !== ADMIN_PASS) {
    alertEl.textContent = '❌ Incorrect username or password.';
    alertEl.classList.add('show');
    return;
  }

  localStorage.setItem('dc_loggedin', '1');

  btn.textContent = '✓ Signing in...';
  btn.style.background = '#16a34a';
  btn.disabled = true;

  setTimeout(() => { window.location.href = 'dashboard.html'; }, 600);
}

document.addEventListener('DOMContentLoaded', () => {
  ['login-user', 'login-pass'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
  });
});
