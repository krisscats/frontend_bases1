(() => {
  const $ = (id) => document.getElementById(id);
  const SESSION_KEY = 'mibdp.user';

  let currentUser = null;
  let users = [];
  let genres = [];
  let contents = [];
  let places = [];
  let people = [];
  let historyRows = [];
  let watchedSummary = [];
  let watchStats = [];
  let watchlist = [];
  let ratings = [];
  let followedIds = new Set();
  let activeDetail = null;

  // ---------- Utilidades DOM ----------
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (k === 'class') node.className = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    });
    children.flat().forEach((c) => {
      if (c !== null && c !== undefined) node.append(c);
    });
    return node;
  }

  function toast(msg, isError = false) {
    const t = $('toast');
    t.textContent = msg;
    t.className = 'toast' + (isError ? ' error' : '');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.add('hidden'), 3500);
  }

  async function guard(fn) {
    try { return await fn(); } catch (e) { toast(e.message, true); }
  }

  const fmtDateTime = (iso) => (iso ? iso.replace('T', ' ').slice(0, 16) : '-');
  const fmtMinutes = (mins) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h > 0 ? `${h} h ${m} min` : `${m} min`;
  };
  const nowLocalInput = () => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  };
  const fmtGenres = (c) => (c.generos && c.generos.length ? c.generos.join(', ') : 'Sin género');

  // ---------- Consola API ----------
  $('api-base-label').textContent = Api.getBaseUrl();
  Api.onLog((e) => {
    const status = e.error
      ? el('span', { class: 'err' }, 'ERROR ' + e.error)
      : el('span', { class: e.status < 400 ? 'ok' : 'err' }, String(e.status));
    const lines = [`${e.method} ${e.url}`];
    if (e.body !== undefined) lines.push('→ ' + JSON.stringify(e.body));
    if (e.response !== undefined && e.response !== null) lines.push('← ' + JSON.stringify(e.response));
    $('log').prepend(el('div', { class: 'log-entry' }, new Date().toLocaleTimeString() + ' ', status, '\n' + lines.join('\n')));
  });
  $('log-clear').onclick = () => { $('log').textContent = ''; };

  // ---------- Modo Demo vs Backend ----------
  function syncModeUI() {
    const mock = Api.isMockMode();
    $('login-mock-toggle').checked = mock;
    $('login-api-hint').textContent = mock
      ? 'Conectando a datos locales (Modo Demo). Desmarca para usar Spring Boot en http://localhost:8080/api/v1.'
      : 'Conectando al BackEnd REST en http://localhost:8080/api/v1.';
    const pill = $('mode-pill');
    pill.textContent = mock ? 'Modo Demo' : 'Backend REST';
    pill.className = 'pill ' + (mock ? 'mock' : 'live');
  }

  $('login-mock-toggle').onchange = (e) => {
    Api.setMockMode(e.target.checked);
    syncModeUI();
    guard(loadUsersForLogin);
  };

  $('mode-pill').onclick = () => {
    Api.setMockMode(!Api.isMockMode());
    syncModeUI();
    toast(Api.isMockMode() ? 'Cambiado a Modo Demo (local)' : 'Cambiado a Backend REST (:8080)');
    if (currentUser) guard(loadAllUserData);
  };

  // ---------- Login / Selector de Usuario ----------
  async function loadUsersForLogin() {
    users = await Api.users.list();
    const sel = $('login-user-select');
    sel.textContent = '';
    sel.append(el('option', { value: '' }, '-- Seleccionar usuario --'));
    users.forEach((u) => sel.append(el('option', { value: u.nombre }, `${u.nombre} (${u.correo})`)));
  }

  $('login-user-select').onchange = (e) => {
    if (e.target.value) $('login-username').value = e.target.value;
  };

  $('login-form').onsubmit = (e) => {
    e.preventDefault();
    guard(async () => {
      if (!users.length) await loadUsersForLogin();
      const typed = $('login-username').value.trim().toLowerCase();
      const found = users.find((u) => u.nombre.toLowerCase() === typed);
      if (!found) throw new Error('Usuario no encontrado');
      await startSession(found);
    });
  };

  async function startSession(user) {
    currentUser = user;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    $('login-view').classList.add('hidden');
    $('app-view').classList.remove('hidden');
    $('session-label').textContent = user.nombre;
    showTab('catalog');
    await guard(loadAllUserData);
  }

  $('logout').onclick = () => {
    sessionStorage.removeItem(SESSION_KEY);
    currentUser = null;
    $('app-view').classList.add('hidden');
    $('login-view').classList.remove('hidden');
    guard(loadUsersForLogin);
  };

  // ---------- Carga global de datos ----------
  async function loadAllUserData() {
    const uid = currentUser.idUsuario;
    const [g, c, p, ppl, h, ws, st, wl, rt, fl] = await Promise.all([
      Api.genres.list(),
      Api.contents.list(uid),
      Api.places.list(),
      Api.people.list(),
      Api.history.list(uid),
      Api.history.watchedSummary(uid),
      Api.history.watchTimeByYear(uid),
      Api.watchlist.list(uid),
      Api.ratings.list(uid),
      Api.following.list(uid),
    ]);
    genres = g;
    contents = c;
    places = p;
    people = ppl;
    historyRows = h;
    watchedSummary = ws;
    watchStats = st;
    watchlist = wl;
    ratings = rt;
    followedIds = new Set(fl);

    populateCatalogFilters();
    populateHistoryFilters();
    populateWatchlistAddSelect();
    renderCatalog();
    renderStats();
    renderHistory();
    renderWatchlist();
    renderRatings();
    renderPeople();
  }

  // ---------- Tabs ----------
  function showTab(name) {
    document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== 'tab-' + name));
  }
  document.querySelectorAll('.tab').forEach((b) => { b.onclick = () => showTab(b.dataset.tab); });

  // ---------- TAB 1: Catálogo ----------
  function populateCatalogFilters() {
    const sel = $('catalog-genre');
    const prev = sel.value;
    sel.textContent = '';
    sel.append(el('option', { value: '' }, 'Todos los géneros'));
    genres.forEach((g) => sel.append(el('option', { value: g.descr }, g.descr)));
    sel.value = prev;
  }

  function renderCatalog() {
    const q = $('catalog-search').value.trim().toLowerCase();
    const typeFilter = $('catalog-type').value;
    const genreFilter = $('catalog-genre').value;

    const filtered = contents.filter((c) => {
      if (typeFilter && c.tipo !== typeFilter) return false;
      if (genreFilter && !(c.generos || []).includes(genreFilter)) return false;
      if (q) {
        const castMatch = people.some((p) =>
          `${p.nombre} ${p.apellido}`.toLowerCase().includes(q) &&
          p.titulos.some((t) => t.idContenido === c.idContenido)
        );
        const genMatch = fmtGenres(c).toLowerCase().includes(q);
        const textMatch = c.titulo.toLowerCase().includes(q) || genMatch;
        if (!textMatch && !castMatch) return false;
      }
      return true;
    });

    const list = $('catalog-list');
    list.textContent = '';
    if (!filtered.length) {
      list.append(el('div', { class: 'empty' }, 'No se encontraron títulos con esos filtros.'));
      return;
    }

    filtered.forEach((c) => {
      const sum = watchedSummary.find((w) => w.idContenido === c.idContenido);
      const rat = ratings.find((r) => r.idContenido === c.idContenido);
      const inWatchlist = watchlist.some((w) => w.idContenido === c.idContenido);
      const metaText = c.tipo === 'Película'
        ? `${c.anioLanzamiento} · ${fmtGenres(c)} · ${c.duracionMinutos} min`
        : `${c.anioLanzamiento} · ${fmtGenres(c)} · ${c.cantidadTemporadas} temp.`;

      list.append(el('article', { class: 'card item-card ' + (c.tipo === 'Serie' ? 'serie' : '') },
        el('div', { class: 'row' },
          el('span', { class: 'badge ' + (c.tipo === 'Serie' ? 'serie' : '') }, c.tipo),
          c.idUsuarioCreador ? el('span', { class: 'badge personal' }, 'Personal') : null,
          sum ? el('span', { class: 'badge ' + sum.estado.toLowerCase() }, sum.estado) : null,
          rat ? el('span', { class: 'badge score' }, `★ ${rat.puntuacion}/10`) : null),
        el('h3', {}, c.titulo),
        el('div', { class: 'muted small' }, metaText),
        el('p', { class: 'synopsis-short' }, c.sinopsis || ''),
        el('div', { class: 'row' },
          el('button', { class: 'btn primary small', onclick: () => openDetail(c.idContenido) }, 'Ver detalle'),
          el('button', { class: 'btn secondary small', onclick: () => openWatchDialog(c.idContenido) }, '+ Sesión'),
          el('button', {
            class: 'btn ghost small',
            onclick: () => toggleWatchlist(c.idContenido, inWatchlist),
          }, inWatchlist ? '✓ Pendiente' : '+ Pendiente'))));
    });
  }

  $('catalog-search').oninput = renderCatalog;
  $('catalog-type').onchange = renderCatalog;
  $('catalog-genre').onchange = renderCatalog;
  $('catalog-log-btn').onclick = () => openWatchDialog();
  $('catalog-new-btn').onclick = () => openContentDialog();

  // ---------- Crear título propio en la cuenta ----------
  function openContentDialog() {
    $('cf-title').value = '';
    $('cf-type').value = 'Película';
    $('cf-year').value = new Date().getFullYear();
    $('cf-duration').value = 120;
    $('cf-seasons').value = 1;
    $('cf-episodes').value = 8;
    $('cf-synopsis').value = '';
    $('cf-movie-fields').classList.remove('hidden');
    $('cf-series-fields').classList.add('hidden');

    const gBox = $('cf-genres');
    gBox.textContent = '';
    genres.forEach((g) => {
      gBox.append(el('label', {},
        el('input', { type: 'checkbox', name: 'cf-genre', value: String(g.idGenero) }),
        g.descr));
    });
    $('content-dialog').showModal();
  }

  $('cf-type').onchange = (e) => {
    const isSeries = e.target.value === 'Serie';
    $('cf-movie-fields').classList.toggle('hidden', isSeries);
    $('cf-series-fields').classList.toggle('hidden', !isSeries);
  };

  $('content-form').onsubmit = (e) => {
    e.preventDefault();
    guard(async () => {
      const selectedGenres = [...document.querySelectorAll('input[name="cf-genre"]:checked')].map((i) => Number(i.value));
      if (!selectedGenres.length) throw new Error('Selecciona al menos un género');
      const tipo = $('cf-type').value;
      const payload = {
        titulo: $('cf-title').value.trim(),
        tipo,
        anioLanzamiento: Number($('cf-year').value),
        sinopsis: $('cf-synopsis').value.trim(),
        generoIds: selectedGenres,
      };
      if (tipo === 'Película') payload.duracionMinutos = Number($('cf-duration').value);
      else {
        payload.cantidadTemporadas = Number($('cf-seasons').value);
        payload.cantidadCapitulos = Number($('cf-episodes').value);
      }
      await Api.contents.createForUser(currentUser.idUsuario, payload);
      $('content-dialog').close();
      toast('Título agregado a tu cuenta');
      await loadAllUserData();
    });
  };

  async function toggleWatchlist(idContenido, alreadyIn) {
    await guard(async () => {
      if (alreadyIn) {
        await Api.watchlist.remove(currentUser.idUsuario, idContenido);
        toast('Quitado de pendientes');
      } else {
        await Api.watchlist.add(currentUser.idUsuario, idContenido);
        toast('Agregado a pendientes');
      }
      await loadAllUserData();
      if (activeDetail && activeDetail.idContenido === idContenido) openDetail(idContenido);
    });
  }

  // ---------- Detalle de Título (Película o Serie) ----------
  async function openDetail(idContenido) {
    await guard(async () => {
      const detail = await Api.contents.detail(idContenido);
      activeDetail = detail;

      const sum = watchedSummary.find((w) => w.idContenido === idContenido);
      const rat = ratings.find((r) => r.idContenido === idContenido);
      const inWatchlist = watchlist.some((w) => w.idContenido === idContenido);

      const badges = $('det-badges');
      badges.textContent = '';
      badges.append(el('span', { class: 'badge ' + (detail.tipo === 'Serie' ? 'serie' : '') }, detail.tipo));
      if (detail.idUsuarioCreador) badges.append(' ', el('span', { class: 'badge personal' }, 'Personal'));
      if (sum) badges.append(' ', el('span', { class: 'badge ' + sum.estado.toLowerCase() }, sum.estado));
      if (rat) badges.append(' ', el('span', { class: 'badge score' }, `★ ${rat.puntuacion}/10`));

      $('det-title').textContent = detail.titulo;
      $('det-subtitle').textContent = detail.tipo === 'Película'
        ? `${detail.anioLanzamiento} · ${fmtGenres(detail)} · ${detail.duracionMinutos} minutos`
        : `${detail.anioLanzamiento} · ${fmtGenres(detail)} · ${detail.cantidadTemporadas} temporada(s)`;
      $('det-synopsis').textContent = detail.sinopsis || 'Sin sinopsis.';

      const actions = $('det-actions');
      actions.textContent = '';
      actions.append(
        el('button', { class: 'btn primary small', onclick: () => openWatchDialog(idContenido) }, '+ Registrar sesión'),
        el('button', { class: 'btn secondary small', onclick: () => openRatingDialog(idContenido, rat) }, rat ? 'Editar calificación' : 'Calificar'),
        el('button', { class: 'btn ghost small', onclick: () => toggleWatchlist(idContenido, inWatchlist) }, inWatchlist ? 'Quitar de pendientes' : 'Agregar a pendientes')
      );

      const castBox = $('det-cast');
      castBox.textContent = '';
      if (!detail.reparto.length) {
        castBox.append(el('p', { class: 'muted small' }, 'Sin reparto registrado.'));
      } else {
        detail.reparto.forEach((r) => {
          const isFol = followedIds.has(r.idPersona);
          castBox.append(el('div', { class: 'cast-row' },
            el('div', {},
              el('strong', {}, `${r.nombre} ${r.apellido}`),
              el('div', { class: 'muted small' }, r.rol + (r.personaje ? ` · ${r.personaje}` : ''))),
            el('button', {
              class: isFol ? 'btn secondary small' : 'btn ghost small',
              onclick: () => toggleFollow(r.idPersona, isFol, true),
            }, isFol ? 'Siguiendo' : 'Seguir')));
        });
      }

      const histBox = $('det-history');
      histBox.textContent = '';
      const sessions = historyRows.filter((h) => h.idContenido === idContenido);
      if (!sessions.length) {
        histBox.append(el('p', { class: 'muted small' }, 'Aún no has registrado sesiones en este título.'));
      } else {
        const first = sessions[sessions.length - 1];
        histBox.append(el('p', { class: 'small' },
          el('strong', {}, 'Primera vez: '), fmtDateTime(first.fechaVisualizacion),
          el('br'),
          el('strong', {}, 'Total de sesiones: '), String(sessions.length)));
        sessions.slice(0, 8).forEach((s) => {
          const epTag = s.numeroCapitulo ? `T${s.numeroTemporada}E${s.numeroCapitulo} · ` : '';
          histBox.append(el('div', { class: 'hist-row' },
            el('span', {}, `${epTag}${fmtDateTime(s.fechaVisualizacion)}${s.completa ? '' : ' (Incompleta)'}`),
            el('span', { class: 'badge' }, `${s.lugarPlataforma} (${s.tipoLugar})`)));
        });
      }

      const seriesBox = $('det-series-box');
      if (detail.tipo === 'Serie' && detail.temporadas.length) {
        seriesBox.classList.remove('hidden');
        const sel = $('det-season-select');
        sel.textContent = '';
        detail.temporadas.forEach((t) => sel.append(el('option', { value: t.idTemporada }, `Temporada ${t.numeroTemporada} (${t.cantidadCapitulos} cap.)`)));
        sel.onchange = () => renderDetailEpisodes(detail, Number(sel.value));
        renderDetailEpisodes(detail, detail.temporadas[0].idTemporada);
      } else {
        seriesBox.classList.add('hidden');
      }

      if (!$('detail-dialog').open) $('detail-dialog').showModal();
    });
  }

  function renderDetailEpisodes(detail, idTemporada) {
    const season = detail.temporadas.find((t) => t.idTemporada === idTemporada);
    const sessions = historyRows.filter((h) => h.idContenido === detail.idContenido && h.completa);
    const watchedCapIds = new Set(sessions.map((s) => s.idCapitulo));

    const lastWatched = sessions[0];
    $('det-series-summary').textContent = lastWatched
      ? `Último capítulo completado: T${lastWatched.numeroTemporada}E${lastWatched.numeroCapitulo} (${fmtDateTime(lastWatched.fechaVisualizacion)})`
      : 'Sin capítulos completados aún.';

    const box = $('det-episodes');
    box.textContent = '';
    season.capitulos.forEach((cap) => {
      const capSessions = sessions.filter((s) => s.idCapitulo === cap.idCapitulo);
      const isWatched = watchedCapIds.has(cap.idCapitulo);
      box.append(el('div', { class: 'ep-row' },
        el('div', {},
          el('strong', {}, `Ep. ${cap.numeroCapitulo}: ${cap.tituloCapitulo}`),
          el('div', { class: 'muted small' },
            `${cap.duracionMinutos} min` + (isWatched ? ` · Visto (${fmtDateTime(capSessions[0].fechaVisualizacion)})` : ' · Pendiente'))),
        el('button', {
          class: isWatched ? 'btn secondary small' : 'btn primary small',
          onclick: () => openWatchDialog(detail.idContenido, cap.idCapitulo),
        }, isWatched ? 'Volver a ver' : 'Marcar visto')));
    });
  }

  // ---------- Registrar sesión de visualización ----------
  async function openWatchDialog(preselectedContentId = null, preselectedCapId = null) {
    const sel = $('wf-content');
    sel.textContent = '';
    contents.forEach((c) => sel.append(el('option', { value: c.idContenido }, `${c.titulo} (${c.tipo})`)));
    if (preselectedContentId) sel.value = String(preselectedContentId);

    const pSel = $('wf-place');
    pSel.textContent = '';
    places.forEach((p) => pSel.append(el('option', { value: p.idLugar }, `${p.nombre} (${p.tipoLugar})`)));

    $('wf-date').value = nowLocalInput();
    $('wf-complete').checked = true;

    async function syncEpisodeSelectors() {
      const cid = Number(sel.value);
      const item = contents.find((c) => c.idContenido === cid);
      const wrap = $('wf-episode-wrap');
      if (item && item.tipo === 'Serie') {
        wrap.classList.remove('hidden');
        const detail = await Api.contents.detail(cid);
        const sSel = $('wf-season');
        const eSel = $('wf-episode');
        sSel.textContent = '';
        detail.temporadas.forEach((t) => sSel.append(el('option', { value: t.idTemporada }, `Temporada ${t.numeroTemporada}`)));

        const fillEpisodes = () => {
          const temp = detail.temporadas.find((t) => t.idTemporada === Number(sSel.value));
          eSel.textContent = '';
          (temp?.capitulos || []).forEach((c) => eSel.append(el('option', { value: c.idCapitulo }, `Ep. ${c.numeroCapitulo} — ${c.tituloCapitulo}`)));
        };
        sSel.onchange = fillEpisodes;

        if (preselectedCapId) {
          const ownerSeason = detail.temporadas.find((t) => t.capitulos.some((c) => c.idCapitulo === preselectedCapId));
          if (ownerSeason) sSel.value = String(ownerSeason.idTemporada);
        }
        fillEpisodes();
        if (preselectedCapId) eSel.value = String(preselectedCapId);
      } else {
        wrap.classList.add('hidden');
      }
    }

    sel.onchange = () => guard(syncEpisodeSelectors);
    await syncEpisodeSelectors();
    $('watch-dialog').showModal();
  }

  $('watch-form').onsubmit = (e) => {
    e.preventDefault();
    guard(async () => {
      const cid = Number($('wf-content').value);
      const item = contents.find((c) => c.idContenido === cid);
      const payload = {
        idLugar: Number($('wf-place').value),
        fechaVisualizacion: $('wf-date').value + ':00',
        completa: $('wf-complete').checked,
      };
      if (item.tipo === 'Película') payload.idPelicula = cid;
      else payload.idCapitulo = Number($('wf-episode').value);

      await Api.history.create(currentUser.idUsuario, payload);
      $('watch-dialog').close();
      toast('Sesión registrada');
      await loadAllUserData();
      if (activeDetail && activeDetail.idContenido === cid && $('detail-dialog').open) {
        await openDetail(cid);
      }
    });
  };

  // ---------- TAB 2: Historial y Estadísticas ----------
  function populateHistoryFilters() {
    const pSel = $('history-place');
    const prevP = pSel.value;
    pSel.textContent = '';
    pSel.append(el('option', { value: '' }, 'Todos los lugares/plataformas'));
    places.forEach((p) => pSel.append(el('option', { value: p.idLugar }, `${p.nombre} (${p.tipoLugar})`)));
    pSel.value = prevP;

    const years = [...new Set(historyRows.map((h) => h.anioVisualizacion))].sort((a, b) => b - a);
    const ySel = $('history-year');
    const prevY = ySel.value;
    ySel.textContent = '';
    ySel.append(el('option', { value: '' }, 'Todos los años'));
    years.forEach((y) => ySel.append(el('option', { value: y }, String(y))));
    ySel.value = prevY;
  }

  function renderStats() {
    const box = $('stats-years');
    box.textContent = '';
    if (!watchStats.length) {
      box.append(el('div', { class: 'empty' }, 'Sin sesiones completadas registradas.'));
      return;
    }
    watchStats.forEach((s) => {
      box.append(el('div', { class: 'card stat-card' },
        el('div', { class: 'stat-year' }, `Año ${s.anio}`),
        el('div', { class: 'stat-value' }, fmtMinutes(s.totalMinutos)),
        el('div', { class: 'muted small' }, `${s.sesiones} sesiones · Películas: ${fmtMinutes(s.minutosPeliculas)} · Series: ${fmtMinutes(s.minutosSeries)}`)));
    });
  }

  function renderHistory() {
    const pType = $('history-place-type').value;
    const placeId = $('history-place').value;
    const year = $('history-year').value;
    const cType = $('history-type').value;

    const filtered = historyRows.filter((h) => {
      if (pType && h.tipoLugar !== pType) return false;
      if (placeId && h.idLugar !== Number(placeId)) return false;
      if (year && h.anioVisualizacion !== Number(year)) return false;
      if (cType && h.tipo !== cType) return false;
      return true;
    });

    const tbody = $('history-rows');
    tbody.textContent = '';
    if (!filtered.length) {
      tbody.append(el('tr', {}, el('td', { colspan: '8', class: 'muted' }, 'No hay sesiones con esos filtros.')));
      return;
    }
    filtered.forEach((h) => {
      const det = h.tipo === 'Serie' ? `T${h.numeroTemporada} · Ep. ${h.numeroCapitulo}` : 'Película';
      tbody.append(el('tr', {},
        el('td', {}, fmtDateTime(h.fechaVisualizacion)),
        el('td', {}, el('strong', {}, h.titulo)),
        el('td', {}, det),
        el('td', {}, `${h.duracionMinutos} min`),
        el('td', {}, h.lugarPlataforma),
        el('td', {}, el('span', { class: 'badge' }, h.tipoLugar)),
        el('td', {}, el('span', { class: 'badge ' + (h.completa ? 'visto' : 'incompleta') }, h.completa ? 'Completa' : 'Incompleta')),
        el('td', { class: 'actions-cell' },
          el('button', { class: 'btn danger small', onclick: () => deleteHistoryRow(h.idSesion) }, 'Eliminar'))));
    });
  }

  ['history-place-type', 'history-place', 'history-year', 'history-type'].forEach((id) => {
    $(id).onchange = renderHistory;
  });
  $('history-log-btn').onclick = () => openWatchDialog();

  async function deleteHistoryRow(idSesion) {
    if (!confirm('¿Eliminar esta sesión del historial?')) return;
    await guard(async () => {
      await Api.history.remove(currentUser.idUsuario, idSesion);
      toast('Sesión eliminada');
      await loadAllUserData();
    });
  }

  // ---------- TAB 3: Lista de Pendientes ----------
  function populateWatchlistAddSelect() {
    const inIds = new Set(watchlist.map((w) => w.idContenido));
    const sel = $('watchlist-add-select');
    sel.textContent = '';
    sel.append(el('option', { value: '' }, 'Seleccionar título para agregar...'));
    contents.filter((c) => !inIds.has(c.idContenido)).forEach((c) => {
      sel.append(el('option', { value: c.idContenido }, `${c.titulo} (${c.tipo})`));
    });
  }

  function renderWatchlist() {
    const box = $('watchlist-grid');
    box.textContent = '';
    if (!watchlist.length) {
      box.append(el('div', { class: 'empty' }, 'Tu lista de pendientes está vacía.'));
      return;
    }
    watchlist.forEach((w) => {
      box.append(el('article', { class: 'card item-card ' + (w.tipo === 'Serie' ? 'serie' : '') },
        el('div', { class: 'row' },
          el('span', { class: 'badge ' + (w.tipo === 'Serie' ? 'serie' : '') }, w.tipo),
          el('span', { class: 'muted small' }, `Agregado: ${w.fechaAgregado}`)),
        el('h3', {}, w.titulo),
        el('div', { class: 'muted small' }, `${w.anioLanzamiento} · ${fmtGenres(w)}`),
        el('div', { class: 'row' },
          el('button', { class: 'btn primary small', onclick: () => openDetail(w.idContenido) }, 'Ver detalle'),
          el('button', { class: 'btn secondary small', onclick: () => openWatchDialog(w.idContenido) }, '+ Sesión'),
          el('button', { class: 'btn danger small', onclick: () => toggleWatchlist(w.idContenido, true) }, 'Quitar'))));
    });
  }

  $('watchlist-add-btn').onclick = () => {
    const id = Number($('watchlist-add-select').value);
    if (!id) { toast('Selecciona un título primero', true); return; }
    toggleWatchlist(id, false);
  };

  // ---------- TAB 4: Calificaciones ----------
  function renderRatings() {
    const box = $('ratings-grid');
    box.textContent = '';
    if (!ratings.length) {
      box.append(el('div', { class: 'empty' }, 'Aún no has calificado ningún título.'));
      return;
    }
    ratings.forEach((r) => {
      box.append(el('article', { class: 'card item-card ' + (r.tipo === 'Serie' ? 'serie' : '') },
        el('div', { class: 'row' },
          el('span', { class: 'badge score' }, `★ ${r.puntuacion}/10`),
          el('span', { class: 'badge' }, r.tipo),
          el('span', { class: 'muted small' }, r.fechaCalificacion)),
        el('h3', {}, r.titulo),
        el('p', {}, r.comentario || 'Sin comentario.'),
        el('div', { class: 'row' },
          el('button', { class: 'btn ghost small', onclick: () => openRatingDialog(r.idContenido, r) }, 'Editar'),
          el('button', { class: 'btn danger small', onclick: () => deleteRating(r.idContenido) }, 'Eliminar'))));
    });
  }

  function openRatingDialog(idContenido = null, existing = null) {
    const sel = $('rf-content');
    sel.textContent = '';
    contents.forEach((c) => sel.append(el('option', { value: c.idContenido }, `${c.titulo} (${c.tipo})`)));
    if (idContenido) sel.value = String(idContenido);
    sel.disabled = !!idContenido;

    $('rating-dialog-title').textContent = existing ? 'Editar calificación' : 'Nueva calificación';
    $('rf-score').value = existing ? existing.puntuacion : 8;
    $('rf-comment').value = existing?.comentario || '';
    $('rating-dialog').showModal();
  }

  $('rating-new-btn').onclick = () => openRatingDialog(null, null);

  $('rating-form').onsubmit = (e) => {
    e.preventDefault();
    guard(async () => {
      const cid = Number($('rf-content').value);
      await Api.ratings.upsert(currentUser.idUsuario, cid, {
        puntuacion: Number($('rf-score').value),
        comentario: $('rf-comment').value.trim(),
      });
      $('rating-dialog').close();
      toast('Calificación guardada');
      await loadAllUserData();
      if (activeDetail && activeDetail.idContenido === cid && $('detail-dialog').open) {
        await openDetail(cid);
      }
    });
  };

  async function deleteRating(idContenido) {
    if (!confirm('¿Eliminar esta calificación?')) return;
    await guard(async () => {
      await Api.ratings.remove(currentUser.idUsuario, idContenido);
      toast('Calificación eliminada');
      await loadAllUserData();
    });
  }

  // ---------- TAB 5: Personas y Seguimiento ----------
  function renderPeople() {
    const q = $('people-search').value.trim().toLowerCase();
    const filter = $('people-filter').value;

    const filtered = people.filter((p) => {
      const isFol = followedIds.has(p.idPersona);
      const hasBoth = p.roles.includes('Actor') && p.roles.includes('Director');
      if (filter === 'followed' && !isFol) return false;
      if (filter === 'both-followed' && !(isFol && hasBoth)) return false;
      if (filter === 'both-all' && !hasBoth) return false;
      if (q) {
        const text = `${p.nombre} ${p.apellido} ${p.nacionalidad || ''}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });

    const box = $('people-grid');
    box.textContent = '';
    if (!filtered.length) {
      box.append(el('div', { class: 'empty' }, 'No hay personas que coincidan con el filtro.'));
      return;
    }

    filtered.forEach((p) => {
      const isFol = followedIds.has(p.idPersona);
      box.append(el('article', { class: 'card item-card' },
        el('div', { class: 'row' },
          p.roles.map((r) => el('span', { class: 'badge ' + (r === 'Director' ? 'serie' : '') }, r)),
          isFol ? el('span', { class: 'badge visto' }, 'Siguiendo') : null),
        el('h3', {}, `${p.nombre} ${p.apellido}`),
        el('div', { class: 'muted small' }, `${p.nacionalidad || 'Nacionalidad N/D'}${p.fechaNacimiento ? ' · Nac. ' + p.fechaNacimiento : ''}`),
        el('p', { class: 'small muted' }, p.titulos.map((t) => `${t.titulo} (${t.rol})`).join(' · ') || 'Sin títulos'),
        el('div', { class: 'row' },
          el('button', {
            class: isFol ? 'btn secondary small' : 'btn primary small',
            onclick: () => toggleFollow(p.idPersona, isFol),
          }, isFol ? 'Dejar de seguir' : 'Seguir'))));
    });
  }

  $('people-search').oninput = renderPeople;
  $('people-filter').onchange = renderPeople;

  async function toggleFollow(idPersona, currentlyFollowed, refreshDetail = false) {
    await guard(async () => {
      if (currentlyFollowed) {
        await Api.following.unfollow(currentUser.idUsuario, idPersona);
        toast('Dejaste de seguir a esta persona');
      } else {
        await Api.following.follow(currentUser.idUsuario, idPersona);
        toast('Ahora sigues a esta persona');
      }
      await loadAllUserData();
      if (refreshDetail && activeDetail) await openDetail(activeDetail.idContenido);
    });
  }

  document.querySelectorAll('[data-close]').forEach((b) => {
    b.onclick = () => b.closest('dialog').close();
  });

  // ---------- Inicialización ----------
  syncModeUI();
  guard(loadUsersForLogin);
  const saved = sessionStorage.getItem(SESSION_KEY);
  if (saved) {
    try { startSession(JSON.parse(saved)); } catch { /* sesión inválida */ }
  }
})();
