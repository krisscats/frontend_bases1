const Api = (() => {
  const listeners = [];
  const onLog = (fn) => listeners.push(fn);

  let useMock = true;
  const BASE_URL = 'http://localhost:8080/api/v1';

  const db = JSON.parse(JSON.stringify(INITIAL_MOCK_DATA));

  function setMockMode(flag) { useMock = !!flag; }
  function isMockMode() { return useMock; }
  function getBaseUrl() { return BASE_URL; }

  function emitLog(entry) {
    listeners.forEach((fn) => fn(entry));
  }

  async function request(method, path, body) {
    if (useMock) {
      return mockRequest(method, path, body);
    }

    const url = BASE_URL + path;
    const opts = { method, headers: {} };
    if (body !== undefined) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
    const entry = { method, url, body };
    let res;
    try {
      res = await fetch(url, opts);
    } catch (e) {
      entry.error = e.message;
      emitLog(entry);
      throw new Error('No se pudo conectar con el BackEnd (verifica Spring Boot en :8080 y CORS)');
    }
    const text = await res.text();
    let data = null;
    if (text) {
      try { data = JSON.parse(text); } catch { data = text; }
    }
    entry.status = res.status;
    entry.response = data;
    emitLog(entry);
    if (!res.ok) {
      const msg = (data && (data.message || data.error)) || `Error HTTP ${res.status}`;
      throw new Error(msg);
    }
    return data;
  }

  // ---------- Simulador REST en memoria (Modo Demo) ----------
  function mockRequest(method, path, body) {
    const [cleanPath, queryStr] = path.split('?');
    const params = new URLSearchParams(queryStr || '');
    let status = 200;
    let data = null;

    const matchUser = cleanPath.match(/^\/users\/(\d+)(.*)$/);

    if (cleanPath === '/users' && method === 'GET') {
      data = db.usuarios;
    } else if (cleanPath === '/places' && method === 'GET') {
      data = db.lugares;
    } else if (cleanPath === '/genres' && method === 'GET') {
      data = db.generos;
    } else if (cleanPath === '/contents' && method === 'GET') {
      const uid = params.get('userId') ? Number(params.get('userId')) : null;
      data = db.contenidos
        .filter((c) => c.estado === 'APROBADO' || (uid && c.idUsuarioCreador === uid))
        .map((c) => ({ ...c }));
    } else if (/^\/contents\/(\d+)$/.test(cleanPath) && method === 'GET') {
      const id = Number(cleanPath.split('/')[2]);
      const item = db.contenidos.find((c) => c.idContenido === id);
      if (!item) { status = 404; }
      else {
        const cast = db.reparto
          .filter((r) => r.idContenido === id)
          .map((r) => {
            const p = db.personas.find((x) => x.idPersona === r.idPersona);
            return { ...r, nombre: p.nombre, apellido: p.apellido };
          });
        const seasons = item.tipo === 'Serie'
          ? db.temporadas
              .filter((t) => t.idSerie === id)
              .map((t) => ({
                ...t,
                capitulos: db.capitulos.filter((cap) => cap.idTemporada === t.idTemporada),
              }))
          : [];
        data = { ...item, reparto: cast, temporadas: seasons };
      }
    } else if (cleanPath === '/people' && method === 'GET') {
      data = db.personas.map((p) => {
        const roles = [...new Set(db.reparto.filter((r) => r.idPersona === p.idPersona).map((r) => r.rol))];
        const titulos = db.reparto
          .filter((r) => r.idPersona === p.idPersona)
          .map((r) => {
            const c = db.contenidos.find((x) => x.idContenido === r.idContenido);
            return { idContenido: c.idContenido, titulo: c.titulo, rol: r.rol, personaje: r.personaje };
          });
        return { ...p, roles, titulos };
      });
    } else if (matchUser) {
      const uid = Number(matchUser[1]);
      const sub = matchUser[2];

      if (sub === '/contents' && method === 'POST') {
        const nextId = db.contenidos.reduce((m, c) => Math.max(m, c.idContenido), 0) + 1;
        const genreNames = (body.generoIds || []).map((gid) => db.generos.find((g) => g.idGenero === Number(gid))?.descr).filter(Boolean);
        const nuevo = {
          idContenido: nextId,
          titulo: body.titulo,
          sinopsis: body.sinopsis || null,
          tipo: body.tipo,
          anioLanzamiento: Number(body.anioLanzamiento),
          estado: 'PENDIENTE',
          idUsuarioCreador: uid,
          generos: genreNames,
        };
        if (body.tipo === 'Película') {
          nuevo.duracionMinutos = Number(body.duracionMinutos || 90);
        } else {
          const temps = Number(body.cantidadTemporadas || 1);
          const eps = Number(body.cantidadCapitulos || 8);
          nuevo.cantidadTemporadas = temps;
          const nextTempId = db.temporadas.reduce((m, t) => Math.max(m, t.idTemporada), 0) + 1;
          db.temporadas.push({ idTemporada: nextTempId, idSerie: nextId, numeroTemporada: 1, cantidadCapitulos: eps });
          let nextCapId = db.capitulos.reduce((m, c) => Math.max(m, c.idCapitulo), 0) + 1;
          for (let i = 1; i <= eps; i++) {
            db.capitulos.push({ idCapitulo: nextCapId++, idTemporada: nextTempId, numeroCapitulo: i, tituloCapitulo: `Episodio ${i}`, duracionMinutos: 40 });
          }
        }
        db.contenidos.push(nuevo);
        status = 201;
        data = nuevo;
      } else if (sub === '/history' && method === 'GET') {
        data = buildUserHistory(uid, params);
      } else if (sub === '/history' && method === 'POST') {
        const nextId = db.sesiones.reduce((m, h) => Math.max(m, h.idSesion), 0) + 1;
        const nuevo = {
          idSesion: nextId,
          idUsuario: uid,
          idLugar: Number(body.idLugar),
          idPelicula: body.idPelicula ? Number(body.idPelicula) : null,
          idCapitulo: body.idCapitulo ? Number(body.idCapitulo) : null,
          fechaVisualizacion: body.fechaVisualizacion,
          completa: body.completa !== undefined ? !!body.completa : true,
        };
        db.sesiones.push(nuevo);
        status = 201;
        data = nuevo;
      } else if (/^\/history\/(\d+)$/.test(sub) && method === 'DELETE') {
        const idSesion = Number(sub.split('/')[2]);
        db.sesiones = db.sesiones.filter((h) => !(h.idUsuario === uid && h.idSesion === idSesion));
        status = 204;
      } else if (sub === '/watched-summary' && method === 'GET') {
        data = buildWatchedSummary(uid);
      } else if (sub === '/stats/watch-time' && method === 'GET') {
        data = buildWatchTimeStats(uid);
      } else if (sub === '/watchlist' && method === 'GET') {
        data = db.pendientes
          .filter((p) => p.idUsuario === uid)
          .map((p) => ({ ...p, ...db.contenidos.find((c) => c.idContenido === p.idContenido) }));
      } else if (sub === '/watchlist' && method === 'POST') {
        const cid = Number(body.idContenido);
        if (!db.pendientes.some((p) => p.idUsuario === uid && p.idContenido === cid)) {
          const item = { idUsuario: uid, idContenido: cid, fechaAgregado: new Date().toISOString().slice(0, 10) };
          db.pendientes.push(item);
          status = 201;
          data = item;
        }
      } else if (/^\/watchlist\/(\d+)$/.test(sub) && method === 'DELETE') {
        const cid = Number(sub.split('/')[2]);
        db.pendientes = db.pendientes.filter((p) => !(p.idUsuario === uid && p.idContenido === cid));
        status = 204;
      } else if (sub === '/ratings' && method === 'GET') {
        data = db.calificaciones
          .filter((r) => r.idUsuario === uid)
          .map((r) => ({ ...r, ...db.contenidos.find((c) => c.idContenido === r.idContenido) }));
      } else if (/^\/ratings\/(\d+)$/.test(sub) && method === 'PUT') {
        const cid = Number(sub.split('/')[2]);
        const idx = db.calificaciones.findIndex((r) => r.idUsuario === uid && r.idContenido === cid);
        const entry = {
          idUsuario: uid,
          idContenido: cid,
          puntuacion: Number(body.puntuacion),
          comentario: body.comentario || null,
          fechaCalificacion: new Date().toISOString().slice(0, 10),
        };
        if (idx >= 0) db.calificaciones[idx] = entry;
        else db.calificaciones.push(entry);
        data = entry;
      } else if (/^\/ratings\/(\d+)$/.test(sub) && method === 'DELETE') {
        const cid = Number(sub.split('/')[2]);
        db.calificaciones = db.calificaciones.filter((r) => !(r.idUsuario === uid && r.idContenido === cid));
        status = 204;
      } else if (sub === '/following' && method === 'GET') {
        data = db.seguimientos
          .filter((s) => s.idUsuario === uid)
          .map((s) => s.idPersona);
      } else if (/^\/following\/(\d+)$/.test(sub) && method === 'POST') {
        const pid = Number(sub.split('/')[2]);
        if (!db.seguimientos.some((s) => s.idUsuario === uid && s.idPersona === pid)) {
          db.seguimientos.push({ idUsuario: uid, idPersona: pid });
        }
        status = 201;
        data = { idUsuario: uid, idPersona: pid };
      } else if (/^\/following\/(\d+)$/.test(sub) && method === 'DELETE') {
        const pid = Number(sub.split('/')[2]);
        db.seguimientos = db.seguimientos.filter((s) => !(s.idUsuario === uid && s.idPersona === pid));
        status = 204;
      }
    }

    emitLog({ method, url: `[MOCK] ${BASE_URL}${path}`, body, status, response: data });
    return Promise.resolve(data);
  }

  function resolveSessionRow(h) {
    const lugar = db.lugares.find((l) => l.idLugar === h.idLugar);
    let content, duracion, numTemp = null, numCap = null, tituloCap = null;
    if (h.idPelicula) {
      content = db.contenidos.find((c) => c.idContenido === h.idPelicula);
      duracion = content.duracionMinutos;
    } else {
      const cap = db.capitulos.find((c) => c.idCapitulo === h.idCapitulo);
      const temp = db.temporadas.find((t) => t.idTemporada === cap.idTemporada);
      content = db.contenidos.find((c) => c.idContenido === temp.idSerie);
      duracion = cap.duracionMinutos;
      numTemp = temp.numeroTemporada;
      numCap = cap.numeroCapitulo;
      tituloCap = cap.tituloCapitulo;
    }
    return {
      idSesion: h.idSesion,
      idUsuario: h.idUsuario,
      idContenido: content.idContenido,
      titulo: content.titulo,
      tipo: content.tipo,
      idCapitulo: h.idCapitulo,
      numeroTemporada: numTemp,
      numeroCapitulo: numCap,
      tituloCapitulo: tituloCap,
      duracionMinutos: duracion,
      idLugar: lugar.idLugar,
      lugarPlataforma: lugar.nombre,
      tipoLugar: lugar.tipoLugar,
      fechaVisualizacion: h.fechaVisualizacion,
      completa: h.completa,
      anioVisualizacion: Number(h.fechaVisualizacion.slice(0, 4)),
    };
  }

  function buildUserHistory(uid, params) {
    let rows = db.sesiones.filter((h) => h.idUsuario === uid).map(resolveSessionRow);
    if (params.get('idLugar')) rows = rows.filter((r) => r.idLugar === Number(params.get('idLugar')));
    if (params.get('tipoLugar')) rows = rows.filter((r) => r.tipoLugar === params.get('tipoLugar'));
    if (params.get('anio')) rows = rows.filter((r) => r.anioVisualizacion === Number(params.get('anio')));
    return rows.sort((a, b) => b.fechaVisualizacion.localeCompare(a.fechaVisualizacion));
  }

  function buildWatchedSummary(uid) {
    const rows = db.sesiones.filter((h) => h.idUsuario === uid && h.completa).map(resolveSessionRow);
    const byContent = {};
    rows.forEach((r) => {
      if (!byContent[r.idContenido]) {
        byContent[r.idContenido] = {
          idContenido: r.idContenido,
          titulo: r.titulo,
          tipo: r.tipo,
          sesiones: [],
          caps: new Set(),
        };
      }
      byContent[r.idContenido].sesiones.push(r.fechaVisualizacion);
      if (r.idCapitulo) byContent[r.idContenido].caps.add(r.idCapitulo);
    });
    return Object.values(byContent).map((g) => {
      g.sesiones.sort();
      let estado = 'Visto';
      let vecesVisto = g.sesiones.length;
      if (g.tipo === 'Serie') {
        const temps = db.temporadas.filter((t) => t.idSerie === g.idContenido).map((t) => t.idTemporada);
        const totalCaps = db.capitulos.filter((c) => temps.includes(c.idTemporada)).length;
        estado = g.caps.size >= totalCaps ? 'Visto' : 'Viendo';
        vecesVisto = estado === 'Visto' ? 1 : 0;
      }
      return {
        idContenido: g.idContenido,
        titulo: g.titulo,
        tipo: g.tipo,
        estado,
        vecesVisto,
        primeraVez: g.sesiones[0],
        ultimaVez: g.sesiones[g.sesiones.length - 1],
      };
    });
  }

  function buildWatchTimeStats(uid) {
    const rows = db.sesiones.filter((h) => h.idUsuario === uid && h.completa).map(resolveSessionRow);
    const byYear = {};
    rows.forEach((r) => {
      if (!byYear[r.anioVisualizacion]) {
        byYear[r.anioVisualizacion] = { anio: r.anioVisualizacion, totalMinutos: 0, sesiones: 0, minutosPeliculas: 0, minutosSeries: 0 };
      }
      byYear[r.anioVisualizacion].totalMinutos += r.duracionMinutos;
      byYear[r.anioVisualizacion].sesiones += 1;
      if (r.tipo === 'Película') byYear[r.anioVisualizacion].minutosPeliculas += r.duracionMinutos;
      else byYear[r.anioVisualizacion].minutosSeries += r.duracionMinutos;
    });
    return Object.values(byYear).sort((a, b) => b.anio - a.anio);
  }

  return {
    onLog,
    setMockMode,
    isMockMode,
    getBaseUrl,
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
