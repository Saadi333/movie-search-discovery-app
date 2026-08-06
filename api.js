// =============================================================
// API MODULE — every network request to OMDb lives here.
// Wrapped in an IIFE to avoid polluting the global scope;
// exposes only the functions other files need.
// =============================================================
const MovieAPI = (() => {

  // Builds a full OMDb URL from a params object, e.g. { s: 'batman' }
  function buildUrl(params) {
    const url = new URL(CONFIG.OMDB_BASE_URL);
    url.searchParams.set('apikey', CONFIG.OMDB_API_KEY);
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
    return url.toString();
  }

  function assertKeyConfigured() {
    if (!CONFIG.OMDB_API_KEY || CONFIG.OMDB_API_KEY === 'YOUR_API_KEY_HERE') {
      throw new Error(
        'Missing OMDb API key. Open js/config.js and add your free key.'
      );
    }
  }

  // Search movies by title (used on the Home page)
  async function searchMovies(query, page = 1) {
    assertKeyConfigured();

    let response;
    try {
      response = await fetch(buildUrl({ s: query, page }));
    } catch (networkErr) {
      // fetch() itself throws on DNS failure / offline / CORS block
      throw new Error('Network error — please check your internet connection.');
    }

    if (!response.ok) {
      throw new Error(`OMDb server returned an error (status ${response.status}).`);
    }

    const data = await response.json();

    // OMDb always returns HTTP 200, even for "no results" —
    // the real error signal is Response: "False"
    if (data.Response === 'False') {
      throw new Error(data.Error || 'No movies found for that search.');
    }

    return {
      results: data.Search,
      totalResults: Number(data.totalResults)
    };
  }

  // Fetch full details for a single movie by its IMDb ID
  async function getMovieById(imdbID) {
    assertKeyConfigured();

    let response;
    try {
      response = await fetch(buildUrl({ i: imdbID, plot: 'full' }));
    } catch (networkErr) {
      throw new Error('Network error — please check your internet connection.');
    }

    if (!response.ok) {
      throw new Error(`OMDb server returned an error (status ${response.status}).`);
    }

    const data = await response.json();

    if (data.Response === 'False') {
      throw new Error(data.Error || 'Movie details could not be found.');
    }

    return data;
  }

  return { searchMovies, getMovieById };
})();
