/* پارسی‌نگار — ویژگی‌ها: پروفایل، حالت شب، صدا، پارسی (ماسکوت)، بازی‌ها، واژگان، مرور، رتبه‌بندی */
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd=a=>a[Math.random()*a.length|0];
const pick=(a,n,ex)=>sh(a.filter(x=>x!==ex)).slice(0,n);
const root=document.documentElement;
function setTheme(t){root.dataset.theme=t;store("parsinagar:theme",t)}

/* ---- صدا (ملایم، با کلید خاموش/روشن) و پارسی ---- */
const snd={on:store("parsinagar:snd")!=="0"};let AC=null;
const SAY={ok:["آفرین!","درسته!","عالی بود!","همین‌طوره!"],bad:["اشکال نداره، توضیح رو بخون.","نزدیک بود!","دفعهٔ بعد درسته."],win:["تبریک! 🎉","چه نتیجه‌ای!"]};
function say(m,ms){const b=$("#bub");if(!b)return;b.textContent=m;b.classList.add("on");clearTimeout(say.t);say.t=setTimeout(()=>b.classList.remove("on"),ms||2600)}
function sfx(k){const m=SAY[k];if(m)say(rnd(m));if(!snd.on)return;
try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const n=AC.currentTime;
const S2={ok:[[659,0,.2],[880,.12,.3]],bad:[[311,0,.3]],win:[[523,0,.25],[659,.13,.25],[784,.26,.25],[1047,.4,.5]],tap:[[600,0,.08]]}[k];
S2.forEach(([f,t,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,n+t);g.gain.linearRampToValueAtTime(.05,n+t+.03);g.gain.exponentialRampToValueAtTime(.0001,n+t+d);o.connect(g);g.connect(AC.destination);o.start(n+t);o.stop(n+t+d+.05)})}catch(e){}}
function mascot(){const d=document.createElement("div");d.className="mascot";d.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="38" r="21" fill="#F0D99A" stroke="#D6B56D" stroke-width="3"/><path d="M7 25 32 12 57 25 32 35Z" fill="#0F6B4A"/><rect x="50" y="25" width="3" height="14" fill="#D6B56D"/><circle cx="25" cy="40" r="2.8" fill="#16302a"/><circle cx="39" cy="40" r="2.8" fill="#16302a"/><path d="M26 48Q32 54 38 48" stroke="#16302a" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg><div id="bub"></div>';document.body.appendChild(d)}

/* ---- نوار کنترل و پروفایل ---- */
function ctl(){const c=$("#ctl"),dk=root.dataset.theme==="dark";
c.innerHTML='<button class="ib" id="bp">👤 '+esc(PR.cur)+'</button><button class="ib" id="bt" aria-label="حالت شب">'+(dk?"☀️":"🌙")+'</button><button class="ib" id="bs" aria-label="صدا">'+(snd.on?"🔊":"🔇")+'</button>';
$("#bp").onclick=()=>profModal();$("#bt").onclick=()=>{setTheme(dk?"light":"dark");ctl()};$("#bs").onclick=()=>{snd.on=!snd.on;store("parsinagar:snd",snd.on?"1":"0");ctl();sfx("tap")}}
function profModal(first){const m=document.createElement("div");m.className="modal";
m.innerHTML='<div class="card"><h3>'+(first?"خوش آمدی! اسمت چیه؟":"پروفایل‌ها")+'</h3>'+PR.list.map(n=>'<button class="opt" data-n="'+esc(n)+'">'+(n===PR.cur?"✓ ":"")+esc(n)+'</button>').join("")+'<input type="search" id="pn" maxlength="20" placeholder="نام را بنویس..."><button class="btn" id="pa">پروفایل جدید</button><button class="btn alt" id="pr">تغییر نام پروفایل فعلی</button><button class="btn alt" id="pc">بستن</button></div>';
document.body.appendChild(m);const close=()=>m.remove(),nm=()=>$("#pn").value.trim().slice(0,20);
m.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{PR.cur=b.dataset.n;savePR();S=loadS();ctl();route();close()});
$("#pa").onclick=()=>{const n=nm();if(!n||PR.list.includes(n))return toast("نام خالی یا تکراری است");PR.list.push(n);PR.cur=n;savePR();S=loadS();ctl();route();close();toast("پروفایل ساخته شد")};
$("#pr").onclick=()=>{const n=nm();if(!n||PR.list.includes(n))return toast("نام خالی یا تکراری است");const o=store(skey(PR.cur));if(o)store(skey(n),o);try{localStorage.removeItem(skey(PR.cur))}catch(e){}PR.list=PR.list.map(x=>x===PR.cur?n:x);PR.cur=n;savePR();ctl();route();close()};
$("#pc").onclick=close}

/* ---- خواندن صوتی (صدای مرورگر؛ ممکن است فارسی در همهٔ دستگاه‌ها نباشد) ---- */
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="fa-IR";u.rate=.9;speechSynthesis.speak(u)}catch(e){toast("این مرورگر خواندن صوتی ندارد")}}
function speakLesson(id){speak(LD[id].meaning.join(". "))}

/* ---- مخزن بازی‌ها ---- */
const DEV=["تشبیه","استعاره","تشخیص","تلمیح","تضاد","مراعات نظیر","ایهام","کنایه","اضافهٔ تشبیهی"];
function pools(){const r={v:[],d:[],sp:[],se:[]};Object.values(LD).forEach(l=>{(l.vocab||[]).forEach(x=>r.v.push(x));(l.dev||[]).forEach(x=>r.d.push(x));(l.spell||[]).forEach(x=>r.sp.push(x));(l.sent||[]).forEach(x=>r.se.push(x))});return r}
const GEN={
hunt(){const v=pools().v,x=rnd(v);return{q:"معنی یا توضیحِ «"+x[0]+"» کدام است؟",a:x[1],o:pick(v.map(y=>y[1]),3,x[1]).concat(x[1]),e:"«"+x[0]+"»: "+x[1]}},
dev(){const d=pools().d,x=rnd(d);return{q:"آرایهٔ این عبارت کدام است؟<br><b>«"+x[0]+"»</b>",a:x[1],o:pick(DEV,3,x[1]).concat(x[1]),e:x[2]}},
spell(){const s=pools().sp,x=rnd(s);return{q:"املای درست کدام است؟",a:x[0],o:x[1].concat(x[0]),e:"شکل درست: «"+x[0]+"»"}}};
const GM={hunt:["🎯","شکار واژه","معنی درست واژه را پیدا کن."],dev:["🔎","آرایه‌شناس","آرایهٔ عبارت را تشخیص بده."],sb:["🧩","جمله‌ساز","کلمه‌ها را به ترتیب درست بچین."],spell:["✍️","چالش املا","املای درست را انتخاب کن."],mix:["⏱","مسابقهٔ دانایی","۶۰ ثانیه وقت داری؛ هرچه بیشتر جواب بده."]};
let G=null;
function gGo(k){k==="sb"?sbStart():gStart(k)}
function gStart(k){if(G&&G.timer)clearInterval(G.timer);G={kind:k,gens:k==="mix"?Object.values(GEN):[GEN[k]],i:0,s:0,n:10,t:60,done:false,lock:false};
if(k==="mix")G.timer=setInterval(()=>{G.t--;const e=$("#gt"),b=$("#tb");if(e)e.textContent=fa(G.t);if(b)b.style.width=G.t/60*100+"%";if(G.t<=0)gEnd()},1000);gShow()}
function gShow(){if(!$("#gm")||G.done)return;if(G.kind!=="mix"&&G.i>=G.n)return gEnd();const g=rnd(G.gens)();G.cur=g;G.o=sh(g.o);
$("#gm").innerHTML='<div class="card">'+(G.kind==="mix"?'<div class="timer"><i id="tb" style="width:'+G.t/60*100+'%"></i></div><small>⏱ <b id="gt">'+fa(G.t)+'</b> ثانیه</small> · ':'<small>سؤال '+fa(G.i+1)+' از '+fa(G.n)+'</small> · ')+'<small>پاسخ صحیح: '+fa(G.s)+'</small><h3>'+g.q+'</h3>'+G.o.map((o,k)=>'<button class="opt" onclick="gAns('+k+')">'+o+'</button>').join("")+'<div id="gx"></div></div>'}
function gAns(k){if(G.lock||G.done)return;G.lock=true;const g=G.cur,b=document.querySelectorAll("#gm .opt");b.forEach((e,j)=>{e.disabled=true;if(G.o[j]===g.a)e.classList.add("ok")});
if(G.o[k]===g.a){G.s++;S.ok++;S.points+=10;sfx("ok")}else{b[k].classList.add("bad");S.bad++;sfx("bad")}
save();$("#gx").innerHTML='<div class="note">'+g.e+'</div>';G.i++;setTimeout(()=>{G.lock=false;gShow()},G.kind==="mix"?1000:1600)}
function gEnd(){if(G.done||!$("#gm"))return;G.done=true;clearInterval(G.timer);const best=S.games[G.kind]||0;if(G.s>best)S.games[G.kind]=G.s;save();
$("#gm").innerHTML='<div class="card stat"><b>'+fa(G.s)+'</b>پاسخ صحیح'+(G.kind==="mix"?"":" از "+fa(G.n))+'<br>'+(G.s>best?"🏆 رکورد جدید!":"رکورد تو: "+fa(S.games[G.kind]))+'<br><button class="btn" onclick="gGo(\''+G.kind+'\')">بازی دوباره</button></div>';
if(G.s>=(G.kind==="mix"?5:7))confetti();else sfx("tap")}
/* جمله‌ساز */
function sbStart(){G={kind:"sb",r:0,s:0,n:5,q:sh(pools().se),done:false};sbShow()}
function sbShow(){G.sent=G.q[G.r%G.q.length];G.w=G.sent.split(" ");G.sh=sh(G.w.map((x,i)=>[x,i]));G.pick=[];sbDraw()}
function sbDraw(){if(!$("#gm"))return;$("#gm").innerHTML='<div class="card"><small>جملهٔ '+fa(G.r+1)+' از '+fa(G.n)+'</small><h3>کلمه‌ها را به ترتیب بچین</h3><div class="slot">'+G.pick.map(i=>'<span class="chip">'+G.w[i]+'</span>').join("")+'</div><div class="chips">'+G.sh.map(([x,i])=>'<button class="chip" '+(G.pick.includes(i)?"disabled":"")+' onclick="sbTap('+i+')">'+x+'</button>').join("")+'</div><button class="btn" onclick="sbCheck()">بررسی</button><button class="btn alt" onclick="G.pick=[];sbDraw()">پاک‌کردن</button><div id="gx"></div></div>'}
function sbTap(i){G.pick.push(i);sbDraw()}
function sbCheck(){if(G.lock)return;const ok=G.pick.length===G.w.length&&G.pick.map(i=>G.w[i]).join(" ")===G.sent;
if(ok){G.s++;S.ok++;S.points+=10;sfx("ok")}else{S.bad++;sfx("bad")}save();
$("#gx").innerHTML='<div class="note">'+(ok?"درست بود!":"ترتیب درست: "+G.sent)+'</div><button class="btn" onclick="sbNext()">'+(G.r+1<G.n?"جملهٔ بعد":"پایان")+'</button>'}
function sbNext(){G.r++;if(G.r<G.n)return sbShow();const best=S.games.sb||0;if(G.s>best)S.games.sb=G.s;save();
$("#gm").innerHTML='<div class="card stat"><b>'+fa(G.s)+'</b>جملهٔ درست از '+fa(G.n)+'<br>'+(G.s>best?"🏆 رکورد جدید!":"رکورد تو: "+fa(S.games.sb))+'<br><button class="btn" onclick="sbStart()">بازی دوباره</button></div>';if(G.s>=4)confetti();else sfx("tap")}

/* ---- صفحه‌ها ---- */
V.games=()=>'<h1>بازی‌های آموزشی</h1><div class="note">سؤال‌ها فقط از درس‌هایی ساخته می‌شوند که محتوای کامل و بررسی‌شده دارند (فعلاً: درس ۱۰). با افزودن درس‌های بیشتر، بازی‌ها هم بزرگ‌تر می‌شوند.</div><div class="grid">'+Object.keys(GM).map(k=>'<a class="card gcard" href="#game-'+k+'"><div class="ico">'+GM[k][0]+'</div><b>'+GM[k][1]+'</b><br><small>'+GM[k][2]+'</small>'+(S.games[k]?'<br><small>🏆 رکورد: '+fa(S.games[k])+'</small>':'')+'</a>').join("")+'<div class="card gcard off"><div class="ico">📐</div><b>دستوربان</b><br><small>در دست تکمیل: منتظر استخراج مباحث دستور از کتاب است.</small></div></div>';
V.game=k=>{const g=GM[k];if(!g)return V.games();return '<a href="#games">← بازی‌ها</a><h1>'+g[0]+' '+g[1]+'</h1><p>'+g[2]+'</p><button class="btn" onclick="gGo(\''+k+'\')">شروع</button><div id="gm"></div>'};
let VL=[];
V.vocab=()=>'<h1>واژگان و املا</h1><input type="search" id="vq" placeholder="جست‌وجوی واژه یا معنی..."><div id="vl"></div>';
function vocabInit(){VL=[];Object.keys(LD).forEach(id=>{const i=get(id);(LD[id].vocab||[]).forEach(v=>VL.push([v[0],v[1],v[2],id,i]))});
const draw=q=>{const f=VL.map((x,k)=>[x,k]).filter(([x])=>!q||(x[0]+" "+x[1]).includes(q));
$("#vl").innerHTML=f.length?'<div class="card">'+f.map(([x,k])=>'<div class="row"><span><b>'+x[0]+'</b> — '+x[1]+' <span class="tag">'+x[2]+'</span><br><small><a href="#lesson-'+x[3]+'">'+x[4][2]+': '+x[4][3]+' (ص '+fa(x[4][4])+')</a></small></span><button class="ib" onclick="speak(VL['+k+'][0])">🔊</button></div>').join("")+'</div>':'<p>نتیجه‌ای پیدا نشد.</p>'};
$("#vq").oninput=e=>draw(e.target.value.trim());draw("")}
V.review=()=>{const L=Object.keys(LD).map(get),bad=Object.keys(S.review);return '<h1>مرور شب امتحان</h1><div class="note">فعلاً فقط درس‌های با محتوای کامل در مرور هستند (الان: '+fa(L.length)+' درس).</div>'+L.map(i=>'<div class="card"><h3>'+i[2]+': '+i[3]+'</h3><ul>'+LD[i[0]].sum.map(x=>'<li>'+x+'</li>').join("")+'</ul><a class="btn alt" href="#lesson-'+i[0]+'">رفتن به درس</a></div>').join("")+'<div class="card"><h3>اشتباهات من</h3>'+(bad.length?bad.map(id=>get(id)?row(get(id)):"").join(""):"فعلاً اشتباهی ثبت نشده.")+'</div><div class="card"><h3>آزمون جامع درس‌های آماده</h3><button class="btn" onclick="reviewQuiz()">شروع</button><div id="lq"></div></div>'};
function reviewQuiz(){const all=[].concat(...Object.values(LD).map(l=>l.quiz));LQ={id:Object.keys(LD)[0],i:0,s:0,q:sh(all)};lqShow()}
function board(){const r=PR.list.map(n=>{let s={};try{s=JSON.parse(store(skey(n))||"{}")}catch(e){}return[n,s.points||0,Object.keys(s.read||{}).length]}).sort((a,b)=>b[1]-a[1]);
return '<div class="card"><h3>🏅 رتبه‌بندی پروفایل‌ها (در همین مرورگر)</h3>'+r.map((x,k)=>'<div class="row"><span>'+(["🥇","🥈","🥉"][k]||fa(k+1)+".")+' '+esc(x[0])+'</span><span>'+fa(x[1])+' امتیاز · '+fa(x[2])+' بخش</span></div>').join("")+'</div>'}
window.afterRoute=function(p,id){if(G&&G.timer){clearInterval(G.timer);G.timer=null}
if(p==="lesson"&&LD[id])app.insertAdjacentHTML("beforeend",'<div><button class="btn alt" onclick="speakLesson(\''+id+'\')">🔊 شنیدن مفهوم درس</button><button class="btn alt" onclick="window.print()">🖨 چاپ / ذخیره PDF</button></div>');
if(p==="progress")app.insertAdjacentHTML("beforeend",board());
if(p==="vocab")vocabInit();
if(p==="home")app.insertAdjacentHTML("beforeend",'<h3>دسترسی سریع</h3><div class="grid">'+[["📚","درس‌ها","lessons"],["🔤","واژگان","vocab"],["🎮","بازی‌ها","games"],["📝","آزمون","quiz"],["🌙","مرور شب امتحان","review"]].map(x=>'<a class="card gcard" href="#'+x[2]+'"><div class="ico">'+x[0]+'</div><b>'+x[1]+'</b></a>').join("")+'</div>')};

/* ---- راه‌اندازی ---- */
ctl();mascot();addEventListener("hashchange",route);route();
setTimeout(()=>{$("#load").classList.add("off");if(!PR.named){PR.named=true;savePR();profModal(true)}else say("سلام "+PR.cur+"! من پارسی‌ام 👋",3500)},1600);
