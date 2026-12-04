const Api = (() => {
  const BASE_URL = 'http://localhost:8080/api/v1';

  async function request(method, path, body) {
    const url = BASE_URL + path;
    const opts = { method, headers: {} };
    if (body !== undefined) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
    let res;
    try {
      res = await fetch(url, opts);
    } catch (e) {
      throw new Error('No se pudo conectar con el servidor');
    }
    const text = await res.text();
    let data = null;
    if (text) {
      try { data = JSON.parse(text); } catch { data = text; }
    }
    if (!res.ok) {
      const msg = (data && (data.message || data.error)) || `Error HTTP ${res.status}`;
      throw new Error(msg);
    }
    return data;
  }

  return {
    users: {
      list: () => request('GET', '/users'),
    },
    places: {
      list: () => request('GET', '/places'),
    },
    genres: {
      list: () => request('GET', '/genres'),
    },
    contents: {
      list: (uid) => request('GET', `/contents${uid ? '?userId=' + uid : ''}`),
      detail: (id) => request('GET', `/contents/${id}`),
      createForUser: (uid, payload) => request('POST', `/users/${uid}/contents`, payload),
    },
    people: {
      list: () => request('GET', '/people'),
    },
    history: {
      list: (uid, filters = {}) => {
        const q = new URLSearchParams(Object.entries(filters).filter(([, v]) => v)).toString();
        return request('GET', `/users/${uid}/history${q ? '?' + q : ''}`);
      },
      create: (uid, payload) => request('POST', `/users/${uid}/history`, payload),
      remove: (uid, idSesion) => request('DELETE', `/users/${uid}/history/${idSesion}`),
      watchedSummary: (uid) => request('GET', `/users/${uid}/watched-summary`),
      watchTimeByYear: (uid) => request('GET', `/users/${uid}/stats/watch-time`),
    },
    watchlist: {
      list: (uid) => request('GET', `/users/${uid}/watchlist`),
      add: (uid, idContenido) => request('POST', `/users/${uid}/watchlist`, { idContenido }),
      remove: (uid, idContenido) => request('DELETE', `/users/${uid}/watchlist/${idContenido}`),
    },
    ratings: {
      list: (uid) => request('GET', `/users/${uid}/ratings`),
      upsert: (uid, idContenido, payload) => request('PUT', `/users/${uid}/ratings/${idContenido}`, payload),
      remove: (uid, idContenido) => request('DELETE', `/users/${uid}/ratings/${idContenido}`),
    },
    following: {
      list: (uid) => request('GET', `/users/${uid}/following`),
      follow: (uid, idPersona) => request('POST', `/users/${uid}/following/${idPersona}`),
      unfollow: (uid, idPersona) => request('DELETE', `/users/${uid}/following/${idPersona}`),
    },
  };
})();
