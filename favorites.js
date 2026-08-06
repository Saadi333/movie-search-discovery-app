// =============================================================
// FAVORITES MODULE — manages the bookmarked-movies list.
//
// Uses sessionStorage (not localStorage) on purpose: the task
// requires favorites to be "saved for the browser session" —
// i.e. they should survive navigating between the Home, Detail
// and Favorites pages, but are expected to clear once the tab
// or browser is closed. If you want favorites to persist across
// browser restarts instead, swap sessionStorage -> localStorage.
// =============================================================
const FavoritesStore = (() => {
  const STORAGE_KEY = 'movieapp_favorites';

  function getAll() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.error('Could not read favorites from sessionStorage', err);
      return [];
    }
  }

  function saveAll(list) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (err) {
      console.error('Could not save favorites to sessionStorage', err);
    }
  }

  function isFavorite(imdbID) {
    return getAll().some((movie) => movie.imdbID === imdbID);
  }

  function add(movie) {
    const list = getAll();
    if (!list.some((m) => m.imdbID === movie.imdbID)) {
      list.push(movie);
      saveAll(list);
    }
    notify();
  }

  function remove(imdbID) {
    saveAll(getAll().filter((m) => m.imdbID !== imdbID));
    notify();
  }

  function toggle(movie) {
    isFavorite(movie.imdbID) ? remove(movie.imdbID) : add(movie);
  }

  function count() {
    return getAll().length;
  }

  // --- tiny pub/sub so the navbar badge can react live ---
  const listeners = [];
  function onChange(fn) {
    listeners.push(fn);
  }
  function notify() {
    listeners.forEach((fn) => fn());
  }

  return { getAll, isFavorite, add, remove, toggle, count, onChange };
})();
