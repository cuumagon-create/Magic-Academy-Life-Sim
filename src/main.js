import './style.css';

const app = document.querySelector('#app');
const state = {
  day: 1, hour: 8, minute: 0, coins: 120, gems: 3, energy: 86, mana: 42,
  selected: 'campus', speed: 1, paused: false, notices: ['Selamat datang di Akademi Arcanum!'],
  student: { name: 'Astra', element: 'Api', grade: 1, power: 18, knowledge: 12, level: 1 },
  npcs: [
    { name: 'Leon', x: 0.22, y: 0, color: '#e58c54', goal: 0.78, mood: 'Berlatih', element: 'Api' },
    { name: 'Elena', x: 0.58, y: 1, color: '#78b8d9', goal: 0.18, mood: 'Belajar', element: 'Air' },
    { name: 'Darius', x: 0.36, y: 2, color: '#a58acb', goal: 0.82, mood: 'Bersantai', element: 'Bayangan' },
    { name: 'Mira', x: 0.76, y: 3, color: '#8fc5a1', goal: 0.24, mood: 'Mengobrol', element: 'Angin' }
  ]
};

const rooms = [
  { title: 'Aula Utama', sub: 'Resepsionis & ruang berkumpul', icon: '✦', color: '#b99a67', kind: 'lobby' },
  { title: 'Kelas Api', sub: 'Latihan sihir elemen api', icon: '♨', color: '#d97757', kind: 'fire' },
  { title: 'Perpustakaan', sub: 'Buku & pengetahuan sihir', icon: '▤', color: '#7f9bba', kind: 'library' },
  { title: 'Asrama', sub: 'Istirahat dan memulihkan energi', icon: '⌂', color: '#9b8bb7', kind: 'dorm' },
  { title: 'Arena Duel', sub: 'Latihan dan pertandingan', icon: '⚔', color: '#bd9661', kind: 'arena' },
  { title: 'Klinik', sub: 'Perawatan siswa', icon: '✚', color: '#83a995', kind: 'clinic' }
];

function timeLabel() {
  const h = String(state.hour).padStart(2, '0');
  const m = String(state.minute).padStart(2, '0');
  return `${h}:${m}`;
}
function addNotice(message) {
  state.notices.unshift(message);
  state.notices = state.notices.slice(0, 3);
  render();
}
function advanceTime(minutes = 30) {
  state.minute += minutes;
  while (state.minute >= 60) { state.minute -= 60; state.hour++; }
  if (state.hour >= 24) { state.hour = 0; state.day++; }
  if (state.hour >= 22 || state.hour < 6) state.energy = Math.max(10, state.energy - 1);
}
function action(type) {
  if (type === 'train') {
    if (state.energy < 12) return addNotice('Energi terlalu rendah. Istirahatlah di asrama.');
    state.student.power += 2; state.student.level += 1; state.energy -= 12; state.mana = Math.max(0, state.mana - 8);
    advanceTime(60); addNotice('Latihan berhasil! Kekuatan sihirmu meningkat +2.');
  } else if (type === 'study') {
    state.student.knowledge += 2; state.energy = Math.max(0, state.energy - 6); advanceTime(45);
    addNotice('Kamu mempelajari mantra baru. Pengetahuan +2.');
  } else if (type === 'rest') {
    state.energy = Math.min(100, state.energy + 30); state.mana = Math.min(100, state.mana + 25); advanceTime(90);
    addNotice('Istirahat yang nyaman. Energi dan mana pulih.');
  } else if (type === 'duel') {
    if (state.student.power < 20) return addNotice('Kekuatan sihir minimal 20 untuk mengikuti duel latihan.');
    state.coins += 25; advanceTime(45); addNotice('Kamu memenangkan duel latihan dan mendapat 25 koin!');
  }
}
function drawAcademy() {
  const canvas = document.querySelector('#academy');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
  const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
  const w = rect.width, h = rect.height;
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#263b48'); grad.addColorStop(1, '#17252e');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
  // distant magical sky and towers
  ctx.fillStyle = '#344d59';
  for (let i=0;i<8;i++) { const x=i*w/7; ctx.fillRect(x-9, 34+(i%3)*15, 18, h*.25); ctx.beginPath(); ctx.moveTo(x-15,34+(i%3)*15); ctx.lineTo(x,12+(i%3)*15); ctx.lineTo(x+15,34+(i%3)*15); ctx.fill(); }
  ctx.fillStyle = 'rgba(238,207,144,.15)';
  for(let i=0;i<28;i++){ctx.beginPath();ctx.arc((i*73)%w,(i*41)%h,1.1,0,Math.PI*2);ctx.fill();}
  const pad = 15, buildingW = w-30, floorH = Math.min(86, (h-92)/4), top = 58;
  // building outline
  ctx.fillStyle = '#78634e'; ctx.fillRect(pad-5, top-8, buildingW+10, floorH*4+16);
  ctx.fillStyle = '#d6c19a'; ctx.fillRect(pad, top, buildingW, floorH*4);
  const palette = ['#e8d9b8','#d6c7ab','#e5d5b5','#d9c8a9'];
  const names = ['AULA UTAMA','KELAS API','PERPUSTAKAAN','ASRAMA SISWA'];
  for(let i=0;i<4;i++){
    const y=top+i*floorH;
    ctx.fillStyle=palette[i];ctx.fillRect(pad+3,y+3,buildingW-6,floorH-6);
    ctx.fillStyle='#6b5542';ctx.fillRect(pad+buildingW*.48,y+floorH*.2,buildingW*.035,floorH*.8);
    ctx.fillStyle='#8c7557';ctx.fillRect(pad+buildingW*.08,y+floorH*.24,buildingW*.24,floorH*.48);
    ctx.fillStyle='#a9c5c8';ctx.fillRect(pad+buildingW*.1,y+floorH*.28,buildingW*.2,floorH*.36);
    ctx.fillStyle='#a17d53';ctx.fillRect(pad+buildingW*.69,y+floorH*.25,buildingW*.21,floorH*.62);
    ctx.fillStyle='#4d3e32';ctx.font='700 9px system-ui';ctx.fillText(names[i],pad+10,y+13);
    // floor trim
    ctx.fillStyle='#a98a60';ctx.fillRect(pad,y+floorH-5,buildingW,5);
  }
  // roof
  ctx.fillStyle='#51483e';ctx.beginPath();ctx.moveTo(pad-10,top);ctx.lineTo(w/2,top-42);ctx.lineTo(pad+buildingW+10,top);ctx.closePath();ctx.fill();
  ctx.fillStyle='#d7b77c';ctx.fillRect(w/2-3,top-48,6,23);
  // students
  state.npcs.forEach((npc,i)=>{
    const x=pad+12+(buildingW-24)*npc.x, y=top+floorH*(npc.y+.73);
    ctx.fillStyle='rgba(28,34,38,.22)';ctx.beginPath();ctx.ellipse(x,y+7,8,3,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=npc.color;ctx.beginPath();ctx.arc(x,y-8,5.5,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#eee2ca';ctx.fillRect(x-4,y-3,8,12);
    ctx.fillStyle='#443b38';ctx.fillRect(x-4,y+8,3,7);ctx.fillRect(x+1,y+8,3,7);
    ctx.fillStyle='#f6ead5';ctx.font='10px system-ui';ctx.textAlign='center';ctx.fillText(npc.name,x,y+24);
  });
  ctx.textAlign='left';
  ctx.fillStyle='rgba(12,22,29,.72)';ctx.fillRect(9,h-33,w-18,24);
  ctx.fillStyle='#f0d9a8';ctx.font='600 10px system-ui';ctx.fillText('AKADEMI ARCANUM  •  KAMPUS PUSAT',18,h-17);
}
function render() {
  app.innerHTML = `
    <div class="game-shell">
      <header class="topbar">
        <div class="brand"><div class="crest">✧</div><div><strong>ARCANUM</strong><small>MAGIC ACADEMY LIFE</small></div></div>
        <div class="daybox"><b>Hari ${state.day}</b><span>☀ ${timeLabel()}</span></div>
      </header>
      <section class="status-row">
        <div class="stat"><span>✦ Koin</span><b>${state.coins}</b></div>
        <div class="stat"><span>◇ Kristal</span><b>${state.gems}</b></div>
        <div class="meter"><div class="meter-label"><span>Energi</span><b>${state.energy}/100</b></div><i><em style="width:${state.energy}%"></em></i></div>
        <div class="meter mana"><div class="meter-label"><span>Mana</span><b>${state.mana}/100</b></div><i><em style="width:${state.mana}%"></em></i></div>
      </section>
      <main>
        <div class="section-head"><div><small>KEHIDUPAN SEKOLAH</small><h1>${state.selected==='campus'?'Kampus Akademi':state.selected==='student'?'Profil Siswa':'Fasilitas Akademi'}</h1></div><span class="weather">☀ Cerah</span></div>
        ${state.selected==='campus' ? `
          <div class="campus-frame"><canvas id="academy" aria-label="Ilustrasi kampus akademi sihir"></canvas><div class="canvas-tag"><span class="live-dot"></span> SIMULASI BERJALAN</div></div>
          <div class="quick-actions">
            <button data-action="train"><span>✧</span><b>Latihan</b><small>+ Kekuatan</small></button>
            <button data-action="study"><span>▤</span><b>Belajar</b><small>+ Pengetahuan</small></button>
            <button data-action="rest"><span>☾</span><b>Istirahat</b><small>+ Energi</small></button>
            <button data-action="duel"><span>⚔</span><b>Duel</b><small>+ Koin</small></button>
          </div>
          <div class="section-head compact"><div><small>AREA AKADEMI</small><h2>Jelajahi Kampus</h2></div><span class="muted">6 lokasi</span></div>
          <div class="room-list">${rooms.map((r,i)=>`<button class="room" data-room="${i}"><span class="room-icon" style="--room:${r.color}">${r.icon}</span><span class="room-copy"><b>${r.title}</b><small>${r.sub}</small></span><span class="chevron">›</span></button>`).join('')}</div>
        ` : state.selected==='student' ? `
          <div class="profile-card"><div class="avatar">✧</div><div><small>SISWA TAHUN PERTAMA</small><h2>${state.student.name}</h2><p>Elemen ${state.student.element} · Kelas ${state.student.grade}</p></div></div>
          <div class="profile-grid"><div><small>Kekuatan sihir</small><b>${state.student.power}</b></div><div><small>Pengetahuan</small><b>${state.student.knowledge}</b></div><div><small>Level</small><b>${state.student.level}</b></div><div><small>Energi</small><b>${state.energy}</b></div></div>
          <div class="panel"><h3>Aktivitas hari ini</h3><p>Latih elemenmu, pelajari mantra di perpustakaan, dan bangun hubungan dengan siswa lain.</p></div>
        ` : `
          <div class="facility-detail"><div class="facility-art">✦</div><h2>${state.selected}</h2><p>Fasilitas kampus ini akan menjadi bagian dari kehidupan harian siswa. Pilih aktivitas dari halaman kampus untuk mulai bermain.</p><button class="primary" data-back>Kembali ke kampus</button></div>
        `}
        <div class="notice"><small>CATATAN AKADEMI</small>${state.notices.map(n=>`<p>✧ ${n}</p>`).join('')}</div>
      </main>
      <nav class="bottom-nav">
        <button class="${state.selected==='campus'?'active':''}" data-tab="campus"><span>⌂</span><small>Kampus</small></button>
        <button class="${state.selected==='student'?'active':''}" data-tab="student"><span>♙</span><small>Siswa</small></button>
        <button data-tab="facilities"><span>▦</span><small>Menu</small></button>
      </nav>
    </div>`;
  if(state.selected==='campus') drawAcademy();
  app.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.action)));
  app.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.tab==='facilities'){state.selected='facilities';} else state.selected=b.dataset.tab;
    render();
  }));
  app.querySelectorAll('[data-room]').forEach(b=>b.addEventListener('click',()=>{
    state.selected=rooms[Number(b.dataset.room)].title; render();
  }));
  app.querySelector('[data-back]')?.addEventListener('click',()=>{state.selected='campus';render();});
}
render();
setInterval(()=>{
  if(state.paused)return;
  advanceTime(5);
  state.npcs.forEach(n=>{n.x += (n.goal-n.x)*.035;if(Math.abs(n.goal-n.x)<.025)n.goal=n.goal<.5?.82:.18;});
  const clock=document.querySelector('.daybox span');
  if(clock)clock.textContent='☀ '+timeLabel();
  const canvas=document.querySelector('#academy');if(canvas)drawAcademy();
},5000);
window.addEventListener('resize',()=>{if(state.selected==='campus')drawAcademy();});