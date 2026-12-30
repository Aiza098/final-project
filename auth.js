/* Shared client-side authentication and navigation for Smart Education. */
(function () {
  'use strict';
  const AUTH_KEY = 'smartEducationAuthUser';
  const PROTECTED_PAGES = new Set(['dashboard.html', 'courses.html', 'materials.html', 'progress.html']);

  function getUser() {
    try {
      const user = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null');
      return user && user.loggedIn === true ? user : null;
    } catch (error) {
      return null;
    }
  }

  const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const user = getUser();
  if (PROTECTED_PAGES.has(page) && !user) {
    const next = encodeURIComponent(page + window.location.search + window.location.hash);
    window.location.replace('login.html?next=' + next);
    return;
  }

  document.querySelectorAll('.nav-auth-btn, a[href="logout.html"]').forEach(function (link) {
    if (!user) {
      link.textContent = 'Login';
      link.setAttribute('href', 'login.html');
      link.removeAttribute('aria-label');
    } else {
      link.textContent = 'Logout';
      link.setAttribute('href', 'logout.html');
      link.addEventListener('click', function (event) {
        event.preventDefault();
        localStorage.removeItem(AUTH_KEY);
        window.location.href = 'home.html';
      }, { once: true });
    }
  });
})();
