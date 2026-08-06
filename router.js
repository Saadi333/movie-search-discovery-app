// =============================================================
// ROUTER MODULE — minimal hash-based client-side router.
//
// This is what turns three separate "pages" (Home, Detail,
// Favorites) into a single index.html with NO full browser
// reload on navigation, satisfying the SPA requirement while
// still being deployable as a plain static site (GitHub Pages,
// Netlify, Vercel, etc. — no server-side routing config needed).
// =============================================================
const Router = (() => {
  const routes = [];

  function appEl() {
    return document.getElementById('app');
  }

  // Register a route, e.g. register('/movie/:id', DetailPage.render)
  function register(path, handler) {
    const paramNames = [];
    const regexSource = path.replace(/:([^/]+)/g, (_, name) => {
      paramNames.push(name);
      return '([^/]+)';
    });
    const pattern = new RegExp(`^${regexSource}$`);
    routes.push({ pattern, paramNames, handler });
  }

  // Match the current hash against registered routes and render it
  function resolve() {
    const hash = window.location.hash.slice(1) || '/';
    const path = hash.split('?')[0];

    for (const route of routes) {
      const match = path.match(route.pattern);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, i) => {
          params[name] = decodeURIComponent(match[i + 1]);
        });

        appEl().innerHTML = '';
        window.scrollTo(0, 0);
        route.handler(params);
        updateActiveNav(path);
        return;
      }
    }

    // No route matched -> fall back to home
    window.location.hash = '#/';
  }

  function updateActiveNav(path) {
    document.querySelectorAll('.nav-link').forEach((link) => {
      const route = link.dataset.route;
      const isActive =
        (route === 'home' && path === '/') ||
        (route === 'favorites' && path.startsWith('/favorites'));
      link.classList.toggle('active', isActive);
    });
  }

  function init() {
    window.addEventListener('hashchange', resolve);
    window.addEventListener('load', resolve);
  }

  function navigate(path) {
    window.location.hash = path;
  }

  return { register, init, navigate };
})();
