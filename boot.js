'use strict';
(function () {
  const $ = id => document.getElementById(id);
  const touch = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 820;
  if (touch) { $('pickPlayer').classList.add('primary'); $('playerTag').textContent = 'RECOMMENDED ON PHONES'; }
  else { $('pickHost').classList.add('primary'); }
  // room code: the QR carries ?room=CODE so phones open straight into the join screen
  const params = new URLSearchParams(location.search);
  const urlRoom = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  let hostCode = null; try { hostCode = sessionStorage.getItem('step-rlgl-code'); } catch {}
  if (!hostCode) { hostCode = STEPNet.newCode(); try { sessionStorage.setItem('step-rlgl-code', hostCode); } catch {} }
  window.ROOM_CODE = hostCode;
  window.JOIN_URL = location.origin + location.pathname + '?room=' + hostCode;
  window.PHONE_ROOM = urlRoom;

  // ---- which game: 'squid' (Red Light, Green Light) or 'pirate' (All Aboard!)
  const urlGame = params.get('game') === 'pirate' ? 'pirate' : '';
  window.setGameTheme = function (id) {
    id = id === 'pirate' ? 'pirate' : 'squid';
    const changed = window.GAME_THEME !== id;
    window.GAME_THEME = id;
    document.body.classList.toggle('pirate', id === 'pirate');
    document.title = id === 'pirate' ? 'STEP All Aboard!' : 'STEP Red Light, Green Light';
    try { sessionStorage.setItem('step-rlgl-game', id); } catch {}
    if (changed && window.PhoneArena && PhoneArena.retheme) PhoneArena.retheme();
  };
  window.GAME_THEME = 'squid';
  // the two picture cards on the game picker
  try {
    const a = $('artSquid').getContext('2d'); a.drawImage(PX.doll('front', false, 0), 0, 0);
    const b = $('artPirate').getContext('2d'); b.drawImage(PXP.captain('front', false, false), 0, 0);
  } catch {}
  const showModes = () => { $('games').hidden = true; $('modes').hidden = false; };
  $('pickSquid').onclick = () => { setGameTheme('squid'); showModes(); };
  $('pickPirate').onclick = () => { setGameTheme('pirate'); showModes(); };
  // Burnout 10K lives on its own page (burnout.html); the Host / Join choice here just opens it
  let burnout = false;
  $('pickBurnout').onclick = () => { burnout = true; document.body.classList.add('burnout'); document.title = 'STEP RUN 10K'; showModes(); };
  // STEP CHOMP also lives on its own page (chomp.html)
  let chomp = false;
  $('pickChomp').onclick = () => { chomp = true; burnout = false; document.body.classList.remove('burnout'); document.body.classList.add('chomp'); document.title = 'STEP MATA-MATAYA'; showModes(); };
  // STEP ICE-ICE WATER also lives on its own page (ice.html)
  let ice = false;
  $('pickIce').onclick = () => { ice = true; chomp = false; burnout = false; document.body.classList.remove('burnout', 'chomp'); document.body.classList.add('ice'); document.title = 'STEP ICE-ICE WATER'; showModes(); };
  $('changeGame').onclick = () => { burnout = false; chomp = false; ice = false; pbb = false; wa = false; document.body.classList.remove('burnout', 'chomp', 'ice', 'pbb', 'wattire'); $('modes').hidden = true; $('games').hidden = false; };
  // the picture on the ICE-ICE WATER card: a red taya, a runner frozen in a block of ice, and the bomb
  try {
    const x = $('artIce').getContext('2d');
    const person = (cx, top, u, shirt, dark, skin, hair) => { const R = (a, bb, w, h, c) => { x.fillStyle = c; x.fillRect(Math.round(cx + a * u), Math.round(top + bb * u), Math.ceil(w * u), Math.ceil(h * u)); };
      R(-3.2, 11, 2.6, 4, '#2d3a5c'); R(.6, 11, 2.6, 4, '#2d3a5c'); R(-3.4, 14.8, 3, 1.4, '#f4efe6'); R(.4, 14.8, 3, 1.4, '#f4efe6');
      R(-4, 6.2, 8, 5.4, shirt); R(-4, 10.2, 8, 1.4, dark); R(-6, 6.6, 2.2, 2.6, shirt); R(3.8, 6.6, 2.2, 2.6, shirt); R(-5.9, 9, 2, 1.8, skin); R(3.9, 9, 2, 1.8, skin);
      R(-3.6, .6, 7.2, 6.2, skin); R(-3.9, -.2, 7.8, 2.8, hair); R(-3.9, .6, 1.3, 3.6, hair); R(2.6, .6, 1.3, 3.6, hair);
      R(-2, 3.4, 1.2, 1.5, '#0a1424'); R(.8, 3.4, 1.2, 1.5, '#0a1424'); R(-.9, 5.3, 1.8, .7, '#7a2230'); };
    x.fillStyle = '#4b505c'; x.fillRect(0, 14, 130, 22); x.fillStyle = '#d9d3a8'; for (let i = 4; i < 130; i += 12) x.fillRect(i, 24, 6, 2);
    person(28, 3, 2.3, '#ff3d4f', '#a8101f', '#f2c9a0', '#3b2314');                    // the taya
    person(70, 9, 1.6, '#3b82ff', '#1b4db5', '#e0a878', '#1a1a1a');                    // a runner...
    x.fillStyle = 'rgba(140,225,255,.5)'; x.fillRect(58, 5, 24, 32);                   // ...in a block of ice
    x.fillStyle = '#e6faff'; x.fillRect(58, 5, 24, 1); x.fillRect(58, 36, 24, 1); x.fillRect(58, 5, 1, 32); x.fillRect(81, 5, 1, 32); x.fillRect(62, 9, 1, 9); x.fillRect(65, 8, 1, 4);
    x.fillStyle = '#1b1f2b'; x.beginPath(); x.arc(108, 27, 8, 0, 7); x.fill();          // the bomb
    x.fillStyle = '#454d63'; x.fillRect(106, 16, 5, 4); x.fillStyle = '#c9a36a'; x.fillRect(108, 13, 2, 3); x.fillRect(110, 11, 2, 2); x.fillRect(112, 10, 2, 2);
    x.fillStyle = '#ffd23f'; x.fillRect(113, 7, 3, 3); x.fillStyle = '#ff7a1f'; x.fillRect(116, 8, 1, 1); x.fillRect(114, 6, 1, 1); x.fillRect(112, 8, 1, 1);
    x.fillStyle = 'rgba(255,255,255,.3)'; x.fillRect(103, 22, 3, 3);
  } catch {}
  // the picture on the CHOMP card: a red taya chasing a runner
  try {
    const x = $('artChomp').getContext('2d');
    // two little people on a street: a big one chasing a small one
    const person = (cx, top, u, shirt, dark, skin, hair) => { const R = (a, bb, w, h, c) => { x.fillStyle = c; x.fillRect(Math.round(cx + a * u), Math.round(top + bb * u), Math.ceil(w * u), Math.ceil(h * u)); };
      R(-3.2, 11, 2.6, 4, '#2d3a5c'); R(.6, 11, 2.6, 4, '#2d3a5c'); R(-3.4, 14.8, 3, 1.4, '#f4efe6'); R(.4, 14.8, 3, 1.4, '#f4efe6');
      R(-4, 6.2, 8, 5.4, shirt); R(-4, 10.2, 8, 1.4, dark); R(-6, 6.6, 2.2, 2.6, shirt); R(3.8, 6.6, 2.2, 2.6, shirt); R(-5.9, 9, 2, 1.8, skin); R(3.9, 9, 2, 1.8, skin);
      R(-3.6, .6, 7.2, 6.2, skin); R(-3.9, -.2, 7.8, 2.8, hair); R(-3.9, .6, 1.3, 3.6, hair); R(2.6, .6, 1.3, 3.6, hair);
      R(-2, 3.4, 1.2, 1.5, '#0a1424'); R(.8, 3.4, 1.2, 1.5, '#0a1424'); R(-.9, 5.3, 1.8, .7, '#7a2230'); };
    x.fillStyle = '#4b505c'; x.fillRect(0, 14, 130, 22); x.fillStyle = '#d9d3a8'; for (let i = 4; i < 130; i += 12) x.fillRect(i, 24, 6, 2);
        person(80, 12, 1.5, '#ff8a1f', '#b55a06', '#e0a878', '#1a1a1a'); person(36, 3, 2.3, '#ff3d4f', '#a8101f', '#f2c9a0', '#3b2314');
  } catch {}

  let started = null;
  const remember = m => { try { sessionStorage.setItem('step-rlgl-mode', m); } catch {} };
  const openBurnout = mode => { try { sessionStorage.removeItem('step-rlgl-mode'); } catch {} location.href = 'burnout.html?mode=' + mode + '&t=' + Date.now(); };   // a fresh link every time, so the browser never shows an old copy
  $('pickPlayer').addEventListener('click', e => { if (burnout) { e.stopImmediatePropagation(); openBurnout('player'); } });
  $('pickHost').addEventListener('click', e => { if (burnout) { e.stopImmediatePropagation(); openBurnout('host'); } });
  const openChomp = mode => { try { sessionStorage.removeItem('step-rlgl-mode'); } catch {} location.href = 'chomp.html?mode=' + mode + '&t=' + Date.now(); };
  $('pickPlayer').addEventListener('click', e => { if (chomp) { e.stopImmediatePropagation(); openChomp('player'); } });
  $('pickHost').addEventListener('click', e => { if (chomp) { e.stopImmediatePropagation(); openChomp('host'); } });
  // PBB aiPO EDITION also lives on its own page (pbb.html)
  let pbb = false;
  $('pickPbb').onclick = () => { pbb = true; ice = false; chomp = false; burnout = false; document.body.classList.remove('burnout', 'chomp', 'ice'); document.body.classList.add('pbb'); document.title = 'PBB aiPO EDITION'; showModes(); };
  const openPbb = mode => { try { sessionStorage.removeItem('step-rlgl-mode'); } catch {} location.href = 'pbb.html?mode=' + mode + '&t=' + Date.now(); };
  $('pickPlayer').addEventListener('click', e => { if (pbb) { e.stopImmediatePropagation(); openPbb('player'); } });
  $('pickHost').addEventListener('click', e => { if (pbb) { e.stopImmediatePropagation(); openPbb('host'); } });
  // WRONG ATTIRE (best attire voting) lives on its own page (wrong.html)
  let wa = false;
  $('pickWa').onclick = () => { wa = true; pbb = false; ice = false; chomp = false; burnout = false; document.body.classList.remove('burnout', 'chomp', 'ice', 'pbb'); document.body.classList.add('wattire'); document.title = 'WRONG ATTIRE'; showModes(); };
  const openWa = mode => { try { sessionStorage.removeItem('step-rlgl-mode'); } catch {} location.href = 'wrong.html?mode=' + mode + '&t=' + Date.now(); };
  $('pickPlayer').addEventListener('click', e => { if (wa) { e.stopImmediatePropagation(); openWa('player'); } });
  $('pickHost').addEventListener('click', e => { if (wa) { e.stopImmediatePropagation(); openWa('host'); } });
  const openIce = mode => { try { sessionStorage.removeItem('step-rlgl-mode'); } catch {} location.href = 'ice.html?mode=' + mode + '&t=' + Date.now(); };
  $('pickPlayer').addEventListener('click', e => { if (ice) { e.stopImmediatePropagation(); openIce('player'); } });
  $('pickHost').addEventListener('click', e => { if (ice) { e.stopImmediatePropagation(); openIce('host'); } });
  $('pickPlayer').onclick = () => { if (started) return; started = 'player'; remember('player'); $('modes').hidden = true; $('games').hidden = true; window.startPhone(); };
  $('pickHost').onclick = () => { if (started) return; started = 'host'; remember('host'); $('modes').hidden = true; $('games').hidden = true; startHostMode(); };
  $('modeBtn').onclick = () => { try { sessionStorage.removeItem('step-rlgl-mode'); } catch {} location.href = location.pathname; };

  const CTRL = new RegExp('[' + String.fromCharCode(0) + '-' + String.fromCharCode(31) + String.fromCharCode(127) + '-' + String.fromCharCode(159) + String.fromCharCode(0x200b) + '-' + String.fromCharCode(0x200f) + String.fromCharCode(0x202a) + '-' + String.fromCharCode(0x202e) + String.fromCharCode(0x2060) + '-' + String.fromCharCode(0x206f) + ']', 'g');
  const clean = s => String(s || '').replace(CTRL, '').trim().slice(0, 24) || 'Player';
  const short6 = n => String(n || '').replace(/^Bot\s+/, '').replace(/\s+/g, ' ').trim().slice(0, 6);
  const CODE = { ready: 'r', waiting: 'w', alive: 'a', out: 'o', won: 'x' };

  // teams and groups players can pick (teams come from teams.json)
  window.STEPGroups = {
    teams: ['POSTE', 'SINAG', 'HATTS', 'Zeoskin', 'CAPPS', 'BRICKS', 'meSHM', 'SFRSCC', 'SPArC', 'LASER'],
    others: ['Facilitator', 'Mentor', 'DOST'],
    check(t) { t = String(t || ''); return [...this.teams, ...this.others].find(x => x.toLowerCase() === t.toLowerCase()) || ''; },
    fill(sel) {
      if (!sel || sel.options.length > 1) return;
      const add = (label, list) => { const g = document.createElement('optgroup'); g.label = label; list.forEach(x => { const o = document.createElement('option'); o.value = x; o.textContent = x; g.appendChild(o); }); sel.appendChild(g); };
      add('STEP teams', this.teams); add('Others', this.others);
    }
  };
  fetch('teams.json').then(r => r.json()).then(list => { STEPGroups.teams = list.map(x => x.team); }).catch(() => {});
  STEPGroups.fill($('teamSel')); STEPGroups.fill($('localTeam'));

  function startHostMode() {
    $('hostApp').hidden = false;
    // the QR code opens the phones straight into this game
    window.JOIN_URL = location.origin + location.pathname + '?room=' + hostCode + (window.GAME_THEME === 'pirate' ? '&game=pirate' : '');
    const engine = new STEPEngine(m => window.hostOnMsg(m));
    window.startHost(engine);

    // ---- play from this screen (keyboard / on-screen button)
    const LOCAL = 'local-screen';
    try { $('localName').value = localStorage.getItem('step-rlgl-local') || ''; } catch {}
    $('localBtn').onclick = () => {
      const n = clean($('localName').value || 'Host');
      try { localStorage.setItem('step-rlgl-local', n); } catch {}
      const lg = document.querySelector('input[name="lgender"]:checked');
      if (engine.addPlayer(LOCAL, n, { local: true, gender: lg ? lg.value : 'm', team: STEPGroups.check($('localTeam').value) })) { $('localRow').classList.add('done'); $('localRow').querySelector('label').textContent = 'YOU ARE PLAYING AS ' + n.toUpperCase(); }
      engine.out(engine.state());
    };
    let kDown = false, pDown = new Set();
    const setLocal = () => engine.press(LOCAL, kDown || pDown.size > 0);
    addEventListener('keydown', e => { if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); if (!kDown) { kDown = true; setLocal(); } } });
    addEventListener('keyup', e => { if (e.code === 'Space') { kDown = false; setLocal(); } });
    addEventListener('blur', () => { kDown = false; pDown.clear(); setLocal(); });
    const lf = $('localFwd');
    lf.addEventListener('pointerdown', e => { e.preventDefault(); try { lf.setPointerCapture(e.pointerId); } catch {} pDown.add(e.pointerId); setLocal(); });
    const up = e => { pDown.delete(e.pointerId); setLocal(); };
    lf.addEventListener('pointerup', up); lf.addEventListener('pointercancel', up); lf.addEventListener('lostpointercapture', up);
    setInterval(() => {
      const me = engine.players.get(LOCAL);
      const show = !!me && me.status === 'alive' && ['countdown', 'green', 'turning', 'red', 'turnback'].includes(engine.phase);
      lf.hidden = !show; lf.classList.toggle('down', !!(me && me.pressing));
    }, 60);

    // ---- phones through Supabase Realtime
    const net = new STEPNet.HostNet(hostCode, {
      onJoin(pid, name, g, t) {
        const team = STEPGroups.check(t);
        let pl = engine.players.get(pid);
        if (!pl) engine.addPlayer(pid, clean(name), { gender: g, team });
        else { pl.connected = true; if (engine.phase === 'lobby' || engine.phase === 'ended') engine.rename(pid, clean(name), g, team); }
        engine.out(engine.state());
      },
      onPress(pid, down) { engine.press(pid, down); },
      onLeave(pid) { engine.setConnected(pid, false); engine.out(engine.state()); },
      onBack(pid) { const pl = engine.players.get(pid); if (pl) { pl.connected = true; engine.out(engine.state()); } },
      onStatus(ok) {
        $('roomNote').textContent = ok ? 'Scan with your phone camera and tap Join. No login needed.' : 'Connecting to the game server… check the internet connection.';
      }
    });
    net.start();
    $('roomCode').textContent = hostCode;
    let lastSent = 0, lastCrit = '', lastPos = '';
    setInterval(() => {
      const pl = {};
      let crit = engine.phase + '|' + (engine.phase === 'green' ? engine.phaseStart : '') + '|', pos = '';
      for (const p of engine.players.values()) {
        const prog = Math.round(Math.min(1, p.pos / engine.cfg.fieldLength) * 1000);
        // everyone on the field, so each phone can draw a mini map with its own runner marked
        pl[p.id] = [p.num, CODE[p.status] || 'r', prog, p.rank, Math.round(p.lane * 100), short6(p.name), p.gender];
        crit += p.id + p.status + p.num + p.gender + short6(p.name) + ';'; pos += prog + ',';
      }
      const st = { ph: engine.phase, mx: engine.cfg.maxPlayers, pl };
      if (window.GAME_THEME === 'pirate') st.gm = 'p';
      if (engine.phase === 'green') { st.gl = Math.max(0, Math.round(engine.phaseEnd - Date.now())); st.ln = (engine.phaseExtra && engine.phaseExtra.line) || 'full'; st.gk = engine.phaseStart; }
      if (engine.phase === 'ended' && engine.lastResult) st.pod = engine.lastResult.podium.map(w => [w.num, w.name, w.rank, w.team || '']);
      const now = Date.now(), gap = now - lastSent;
      // status/phase changes go out at once; positions ~3 times a second; a keep-alive every 2 s
      // with more than 20 players, positions go out a little less often so the live connection stays inside the free plan
      const posGap = engine.players.size > 20 ? 420 : 330;
      if ((crit !== lastCrit && gap >= 120) || (pos !== lastPos && gap >= posGap) || gap >= 2000) {
        lastCrit = crit; lastPos = pos; lastSent = now;
        net.sendState(st);
      }
    }, 60);
  }

  // reopen in the mode chosen before (e.g. after an update reload)
  let prev = null, prevGame = null; try { prev = sessionStorage.getItem('step-rlgl-mode'); prevGame = sessionStorage.getItem('step-rlgl-game'); } catch {}
  if (urlRoom) { setGameTheme(urlGame || 'squid'); $('pickPlayer').click(); }
  else if (prev === 'host' || prev === 'player') { setGameTheme(prevGame || 'squid'); $(prev === 'host' ? 'pickHost' : 'pickPlayer').click(); }
})();
