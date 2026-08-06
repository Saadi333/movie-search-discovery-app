// =============================================================
// APP ENTRY POINT
// Registers all routes and starts the router. Also keeps the
// navbar's favorites counter badge in sync.
// =============================================================

Router.register('/', HomePage.render);
Router.register('/movie/:id', DetailPage.render);
Router.register('/favorites', FavoritesPage.render);

Router.init();

function updateFavCount() {
  const el = document.getElementById('favCount');
  if (el) el.textContent = FavoritesStore.count();
}

FavoritesStore.onChange(updateFavCount);
document.addEventListener('DOMContentLoaded', updateFavCount);
updateFavCount(); // in case DOMContentLoaded already fired
