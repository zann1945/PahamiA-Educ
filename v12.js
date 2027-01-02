
// PahamiA+ v12: local-first study tools. No remote data or dependencies.
const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const detail=()=>read('detail12',[]);
function recordDetail(id,q,ans,times={}) {
 let s=subjects.find(x=>x.id===id);if(!s)return;
 let rows=q.map((x,i)=>({correct:ans[i]===x[2],answered:ans[i]!=null,seconds:Number(times[i])||0,topic:x[4]||s.name}));
 let h=detail();h.unshift({id,date:new Date().toISOString(),rows});save('detail12',h.slice(0,500));
 let r=read('reward12',{xp:0,days:[],sessions:0});r.xp+=10+rows.filter(x=>x.correct).length*5;r.sessions++;r.days=[...new Set([...r.days,dayKey()])];save('reward12',r);
}
function recordTO(done){done.forEach((d,i)=>recordDetail(subjects[i].id,subjects[i].q,d.answers,d.times||{}))}
const plans=()=>read('plans12',[]);
function planner(){
 let p=plans(),today=dayKey(), goal=read('goal12',{daily:3,weekly:15});
 main.innerHTML=`<section class="v12"><h1>Study Planner</h1><p>Atur jadwal dan pantau target belajar di perangkat ini.</p>
 <div class="v12-grid"><article class="v12-card"><h2>Target belajar</h2><form id="goals"><label>Target harian (materi)<input type="number" id="daily" min="1" max="100" required value="${goal.daily}"></label><label>Target mingguan (materi)<input type="number" id="weekly" min="1" max="700" required value="${goal.weekly}"></label><button>Simpan target</button></form></article>
 <article class="v12-card"><h2>Tambah jadwal</h2><form id="addplan"><label>Materi<input id="topic" required maxlength="100" placeholder="Contoh: Penalaran Matematika"></label><label>Tanggal<input id="pdate" type="date" required value="${today}"></label><label>Jam<input id="ptime" type="time" value="19:00"></label><button>Tambah jadwal</button></form><button class="secondary" id="auto">Buat jadwal 7 hari</button></article></div>
 <div id="planprogress"></div><article class="v12-card"><h2>Kalender belajar</h2><label>Filter tanggal<input type="date" id="filter"></label><div id="planlist"></div></article>
 <article class="v12-card"><h2>Pomodoro</h2><p>25 menit fokus, 5 menit istirahat.</p><p id="pomtime" class="v12-number">25:00</p><div class="actions"><button id="pomstart">Mulai</button><button class="secondary" id="pompause">Jeda</button><button class="secondary" id="pomreset">Reset</button><button class="secondary" id="pombreak">Istirahat</button></div></article>
 <p class="muted">Pengingat ditampilkan saat situs dibuka. Jadwal tidak mengirim notifikasi saat situs ditutup.</p></section>`;
 const draw=()=>{let list=plans(),filter=$('filter').value;let start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()-((start.getDay()+6)%7));let end=new Date(start);end.setDate(end.getDate()+7);
 let d=list.filter(x=>x.done&&x.date===today).length,w=list.filter(x=>x.done&&x.date>=dayKey(start)&&x.date<dayKey(end)).length;
 $('planprogress').innerHTML=`<article class="v12-card"><h2>Progres target</h2>${[['Harian',d,goal.daily],['Mingguan',w,goal.weekly]].map(([n,v,g])=>`<p>${n}: ${v}/${g}</p><div class="bar"><i style="width:${Math.min(100,100*v/g)}%"></i></div>`).join('')}</article>`;
 $('planlist').innerHTML=list.map((x,i)=>({...x,i})).filter(x=>!filter||x.date===filter).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).map(x=>`<div class="v12-task"><label><input type="checkbox" data-check="${x.i}" ${x.done?'checked':''}> ${esc(x.topic)}</label><small>${esc(x.date)} ${esc(x.time)} ${!x.done&&x.date===today?'· Hari ini':''}</small><button class="secondary" data-del="${x.i}">Hapus</button></div>`).join('')||'<p>Belum ada jadwal.</p>';
 $('planlist').querySelectorAll('[data-check]').forEach(b=>b.onchange=()=>{let a=plans();a[+b.dataset.check].done=b.checked;save('plans12',a);draw()});
 $('planlist').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{let a=plans();a.splice(+b.dataset.del,1);save('plans12',a);draw()});
 };
 $('goals').onsubmit=e=>{e.preventDefault();goal={daily:+$('daily').value,weekly:+$('weekly').value};save('goal12',goal);draw()};
 $('addplan').onsubmit=e=>{e.preventDefault();let a=plans();a.push({topic:$('topic').value.trim(),date:$('pdate').value,time:$('ptime').value,done:false});save('plans12',a);$('topic').value='';draw()};
 $('auto').onclick=()=>{let a=plans(),weak=ability().sort((x,y)=>x.rate-y.rate), pool=weak.length?weak.map(x=>x.name):subjects.map(x=>x.name);for(let i=0;i<7;i++){let d=new Date();d.setDate(d.getDate()+i);for(let j=0;j<Math.min(goal.daily,10);j++)a.push({topic:pool[(i+j)%pool.length],date:dayKey(d),time:'19:00',done:false})}save('plans12',a);draw()};
 $('filter').onchange=draw;draw();let remaining=1500,until=0,interval=null;
 const show=()=>{$('pomtime').textContent=`${Math.floor(remaining/60)}:${String(remaining%60).padStart(2,'0')}`};
 const pause=()=>{clearInterval(interval);interval=null};
 $('pomstart').onclick=()=>{if(interval)return;until=Date.now()+remaining*1000;interval=setInterval(()=>{if(!$('pomtime')){pause();return}remaining=Math.max(0,Math.ceil((until-Date.now())/1000));show();if(!remaining){pause();$('pomtime').textContent='Selesai'}},250)};
 $('pompause').onclick=pause;$('pomreset').onclick=()=>{pause();remaining=1500;show()};$('pombreak').onclick=()=>{pause();remaining=300;show()};
}
function ability(){let h=detail();return subjects.map(s=>{let rows=h.filter(x=>x.id===s.id).flatMap(x=>x.rows);let c=rows.filter(x=>x.correct).length;return {id:s.id,name:s.name,n:rows.length,rate:rows.length?100*c/rows.length:0,rows}}).filter(x=>x.n)}
function analytics(){
 let h=detail().slice().reverse(),a=ability(),all=h.flatMap(x=>x.rows),n=all.length,c=all.filter(x=>x.correct).length,answered=all.filter(x=>x.answered).length,times=all.filter(x=>x.answered&&x.seconds>0),avg=times.length?times.reduce((s,x)=>s+x.seconds,0)/times.length:0;
 let ranked=a.slice().sort((x,y)=>y.rate-x.rate);
 let recent=h.slice(-12).map(x=>Math.round(100*x.rows.filter(r=>r.correct).length/x.rows.length));
 const line=recent.length?`<svg viewBox="0 0 340 130" role="img" aria-label="Grafik nilai sesi terakhir"><path d="M20 10V110H330" fill="none" stroke="#aab6c8"/><polyline points="${recent.map((v,i)=>`${20+i*310/Math.max(1,recent.length-1)},${110-v}`).join(' ')}" fill="none" stroke="#10439a" stroke-width="3"/>${recent.map((v,i)=>`<circle cx="${20+i*310/Math.max(1,recent.length-1)}" cy="${110-v}" r="4" fill="#10439a"><title>${v}</title></circle>`).join('')}</svg><small>Skor persentase benar, maksimal 12 sesi terakhir.</small>`:'<p>Belum ada sesi selesai.</p>';
 let radar='';if(a.length){let vals=subjects.map(s=>a.find(x=>x.id===s.id)?.rate||0),pt=(i,r)=>[150+95*r*Math.sin(i*2*Math.PI/7),125-95*r*Math.cos(i*2*Math.PI/7)];let poly=r=>vals.map((_,i)=>pt(i,r).join(',')).join(' ');radar=`<svg viewBox="0 0 300 255" role="img" aria-label="Radar kemampuan tujuh subtes"><polygon points="${poly(1)}" fill="none" stroke="#b6c3d5"/><polygon points="${poly(.5)}" fill="none" stroke="#b6c3d5"/>${vals.map((v,i)=>{let [x,y]=pt(i,1),[tx,ty]=pt(i,1.22);return `<path d="M150 125L${x} ${y}" stroke="#b6c3d5"/><text x="${tx}" y="${ty}" text-anchor="middle" font-size="11" fill="#102958">${subjects[i].id.toUpperCase()}</text>`}).join('')}<polygon points="${vals.map((v,i)=>pt(i,v/100).join(',')).join(' ')}" fill="#10439a33" stroke="#10439a" stroke-width="2"/></svg>`}
 let delta=recent.length>=4?recent.slice(-2).reduce((a,b)=>a+b,0)/2-recent.slice(-4,-2).reduce((a,b)=>a+b,0)/2:null;
 main.innerHTML=`<section class="v12"><h1>Analitik belajar</h1><p>Ringkasan hasil latihan dan tryout yang selesai di browser ini.</p><div class="v12-grid">
 <article class="v12-card"><small>Akurasi keseluruhan</small><p class="v12-number">${n?Math.round(100*c/n)+'%':'—'}</p></article><article class="v12-card"><small>Rata-rata waktu jawaban tercatat</small><p class="v12-number">${times.length?avg.toFixed(1)+' dtk':'—'}</p></article><article class="v12-card"><small>Soal terjawab</small><p class="v12-number">${answered}/${n}</p></article></div>
 <article class="v12-card"><h2>Perkembangan nilai</h2>${line}</article><article class="v12-card"><h2>Perbandingan subtes</h2>${subjects.map(s=>{let x=a.find(y=>y.id===s.id);return `<p>${esc(s.name)} · ${x?Math.round(x.rate)+'%':'Belum ada data'}</p><div class="bar"><i style="width:${x?x.rate:0}%"></i></div>`}).join('')}</article>
 <article class="v12-card"><h2>Radar kemampuan</h2>${radar||'<p>Belum ada data.</p>'}<small>Subtes tanpa data ditampilkan sebagai 0 pada radar.</small></article>
 <article class="v12-card"><h2>Materi prioritas</h2><p>Terkuat: ${ranked.length?esc(ranked[0].name):'—'}</p><p>Perlu latihan: ${ranked.length?esc(ranked[ranked.length-1].name):'—'}</p><p>${delta===null?'Butuh minimal 4 sesi untuk melihat tren.':`Perubahan rata-rata dua sesi terakhir dibanding dua sebelumnya: ${delta>0?'+':''}${delta.toFixed(1)} poin.`}</p><small>Tren sederhana, bukan prediksi skor UTBK resmi.</small></article></section>`;
}
function rewardData(){return read('reward12',{xp:0,days:[],sessions:0})}
function rewardStreak(r){let d=new Date(),n=0,days=new Set(r.days);if(!days.has(dayKey(d)))d.setDate(d.getDate()-1);while(days.has(dayKey(d))){n++;d.setDate(d.getDate()-1)}return n}
function rewards(){
 let r=rewardData(),st=rewardStreak(r),level=1+Math.floor(r.xp/100),today=dayKey(),done=r.days.includes(today),start=new Date();start.setDate(start.getDate()-((start.getDay()+6)%7));let week=r.days.filter(d=>d>=dayKey(start)).length;
 let badges=[['Langkah pertama',r.sessions>=1],['Konsisten 3 hari',st>=3],['Belajar 7 hari',r.days.length>=7],['100 XP',r.xp>=100],['10 sesi',r.sessions>=10]];
 main.innerHTML=`<section class="v12"><h1>Pencapaian</h1><div class="v12-grid"><article class="v12-card"><small>Level</small><p class="v12-number">${level}</p></article><article class="v12-card"><small>Total XP</small><p class="v12-number">${r.xp}</p></article><article class="v12-card"><small>Daily streak</small><p class="v12-number">${st} hari</p></article></div>
 <article class="v12-card"><h2>Progres level</h2><div class="bar"><i style="width:${r.xp%100}%"></i></div><p>${r.xp%100}/100 XP menuju level berikutnya.</p></article>
 <article class="v12-card"><h2>Daily challenge</h2><p>Selesaikan satu sesi belajar hari ini. ${done?'Selesai':'Belum selesai'}</p><h2>Weekly challenge</h2><p>Belajar pada 5 hari berbeda minggu ini: ${week}/5.</p><a class="btn" href="#bank">Mulai latihan</a></article>
 <article class="v12-card"><h2>Badge & achievement</h2>${badges.map(([n,ok])=>`<p>${ok?'✓':'○'} ${esc(n)} · ${ok?'Tercapai':'Terkunci'}</p>`).join('')}</article>
 <article class="v12-card"><h2>Sertifikat pencapaian</h2><p>Sertifikat internal PahamiA+, bukan sertifikat resmi UTBK.</p><button id="cert" ${r.sessions?'':'disabled'}>Cetak sertifikat</button></article>
 <article class="v12-card"><h2>Leaderboard nasional</h2><p>Belum aktif. Peringkat lintas pengguna memerlukan layanan penyimpanan dan autentikasi eksternal; data lokal tidak dapat menjadi peringkat nasional.</p></article></section>`;
 $('cert').onclick=()=>{let p=read('profile',{});let el=document.createElement('section');el.id='printcert';el.innerHTML=`<h1>PahamiA+ Education</h1><h2>Sertifikat Pencapaian</h2><p>Diberikan kepada</p><h1>${esc(p.name||'Peserta PahamiA+')}</h1><p>Atas penyelesaian ${r.sessions} sesi belajar dan pencapaian Level ${level}.</p><p>${esc(today)}</p>`;document.body.append(el);window.print();el.remove()};
}
