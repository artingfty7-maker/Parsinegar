const $=s=>document.querySelector(s),app=$("#app");
const PK="parsinagar:profiles",DEF=()=>({read:{},review:{},quizzes:[],ok:0,bad:0,points:0,last:null,games:{}});
let PR=null;try{PR=JSON.parse(localStorage.getItem(PK)||"null")}catch(e){}
if(!PR||!PR.list||!PR.list.length){PR={cur:"دانش‌آموز",list:["دانش‌آموز"],named:false};try{const o=localStorage.getItem("parsinagar");if(o){localStorage.setItem("parsinagar:u:دانش‌آموز",o);PR.named=true}}catch(e){}}
const skey=n=>"parsinagar:u:"+n;
const savePR=()=>{try{localStorage.setItem(PK,JSON.stringify(PR))}catch(e){}};
function loadS(){let s=null;try{s=JSON.parse(localStorage.getItem(skey(PR.cur))||"null")}catch(e){}return Object.assign(DEF(),s||{})}
let S=loadS();
const save=()=>{try{localStorage.setItem(skey(PR.cur),JSON.stringify(S))}catch(e){toast("ذخیره‌سازی در این مرورگر ممکن نیست")}};
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";setTimeout(()=>t.style.display="none",2200)}
const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const get=id=>IT.find(i=>i[0]===id);
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const total=IT.length,nRead=()=>Object.keys(S.read).length;
function row(i){return `<div class="row"><a href="#lesson-${i[0]}"><span class="tag">${i[2]}</span> ${i[3]}</a>${LD[i[0]]?'<span class="tag">محتوای کامل</span>':''}<span>ص ${fa(i[4])} ${S.read[i[0]]?'<span class="done">✓</span>':''}</span></div>`}
const V={
home(){const p=Math.round(nRead()/total*100),l=S.last?get(S.last):null,q=S.quizzes.slice(-1)[0];
return `<h1>فارسی نهم، فراتر از یک کتاب درسی</h1><p>فهرست کامل درس‌های کتاب فارسی پایه نهم با شماره صفحه، ثبت پیشرفت و آزمون ساختار کتاب.</p>
<a class="btn" href="#lessons">شروع یادگیری</a><a class="btn alt" href="#lessons">مشاهده درس‌ها</a><a class="btn alt" href="#quiz">شرکت در آزمون</a>
<div class="grid"><div class="card stat"><b>${fa(IT.filter(i=>i[2].startsWith("درس")).length)}</b>درس کتاب</div><div class="card stat"><b>${fa(p)}٪</b>پیشرفت</div><div class="card stat"><b>${fa(S.points)}</b>امتیاز</div><div class="card stat"><b>${q?fa(q)+"٪":"—"}</b>آخرین آزمون</div></div>
<div class="card">آخرین بخش مطالعه‌شده: ${l?`<a href="#lesson-${l[0]}">${l[2]}: ${l[3]}</a>`:"هنوز چیزی ثبت نشده"}</div>
<div class="note">وضعیت این نسخه: فهرست، عنوان‌ها و شماره صفحه‌ها از PDF کتاب تطبیق داده شده‌اند. فعلاً فقط درس ۱۰ (آرشی دیگر) با محتوای کامل ساخته شده؛ بقیهٔ درس‌ها در دست تکمیل‌اند و در صفحهٔ خودشان صادقانه همین‌طور علامت خورده‌اند.</div>`},
lessons(){let h=`<h1>درس‌های کتاب</h1><input type="search" id="q" placeholder="جست‌وجو در عنوان درس‌ها...">`;
h+=`<div id="res"></div><div id="all">`+IT.filter(i=>i[1]<0&&i[4]<10).map(row).join("");
CH.forEach((c,k)=>{h+=`<h3>${c} <small>(ص ${fa(CHP[k])})</small></h3><div class="card">`+IT.filter(i=>i[1]===k).map(row).join("")+`</div>`});
h+=IT.filter(i=>i[1]<0&&i[4]>=10).map(row).join("")+`</div>`;return h},
lesson(id){const i=get(id);if(!i)return V.lessons();if(LD[id])return rich(i);const idx=IT.indexOf(i),nx=IT[idx+1];
return `<a href="#lessons">← همه درس‌ها</a><h1>${i[2]}: ${i[3]}</h1><div class="card">فصل: ${i[1]>=0?CH[i[1]]:"خارج از فصل‌ها"}<br>شماره صفحه در کتاب: ${fa(i[4])}</div>
<div class="note">محتوای تفصیلی این بخش (واژگان، مفهوم، قلمرو زبانی، ادبی و فکری، تمرین) هنوز از متن کتاب استخراج و بررسی نشده است؛ برای جلوگیری از اطلاعات نادرست، چیزی حدس زده نشده. صفحه ${fa(i[4])} کتاب را مطالعه کنید.</div>
<button class="btn" onclick="mark('${id}')">${S.read[id]?"✓ مطالعه شد":"درس را مطالعه کردم"}</button>
<button class="btn alt" onclick="rev('${id}')">${S.review[id]?"حذف از مرور":"افزودن به مرور"}</button>
${nx?`<a class="btn alt" href="#lesson-${nx[0]}">بخش بعدی</a>`:""}<a class="btn alt" href="#quiz">شروع آزمون</a>`},
quiz(){return `<h1>آزمون ساختار کتاب</h1><div class="note">سؤال‌ها فقط درباره فصل و صفحهٔ بخش‌های کتاب‌اند و مستقیم از فهرست رسمی ساخته شده‌اند.</div>
<button class="btn" onclick="startQ()">شروع آزمون ۱۰ سؤالی</button><div id="qa"></div>`},
progress(){const wrong=Object.keys(S.review);
return `<h1>پیشرفت من</h1><div class="grid"><div class="card stat"><b>${fa(nRead())}/${fa(total)}</b>بخش مطالعه‌شده</div><div class="card stat"><b>${fa(S.ok)}</b>پاسخ صحیح</div><div class="card stat"><b>${fa(S.bad)}</b>پاسخ غلط</div><div class="card stat"><b>${fa(S.points)}</b>امتیاز</div></div>
<div class="card"><h3>نتیجه آزمون‌ها</h3>${S.quizzes.length?S.quizzes.map((x,k)=>`آزمون ${fa(k+1)}: ${fa(x)}٪`).join("<br>"):"هنوز آزمونی انجام نشده"}</div>
<div class="card"><h3>فهرست مرور</h3>${wrong.length?wrong.map(id=>row(get(id))).join(""):"چیزی به مرور اضافه نشده"}</div>
<div class="card"><h3>نشان‌ها</h3>${nRead()>=1?"📖 اولین مطالعه ":""}${nRead()>=10?"🏅 ده بخش ":""}${S.quizzes.some(x=>x>=80)?"⭐ آزمون ۸۰٪+ ":""}${!nRead()&&!S.quizzes.length?"هنوز نشانی کسب نشده":""}</div>
<button class="btn alt" onclick="if(confirm('همه اطلاعات پاک شود؟')){localStorage.removeItem(skey(PR.cur));location.reload()}">پاک‌کردن اطلاعات</button>`},
about(){return `<h1>درباره پارسی‌نگار</h1><div class="card"><h2 style="margin:0">PARSiNAGAR | پارسی‌نگار</h2><p>پارسی‌نگار یک پروژه آموزشی با هدف ایجاد تجربه‌ای متفاوت، جذاب و عمیق‌تر از یادگیری درس فارسی پایه نهم است.</p><p>این وب‌سایت تلاش می‌کند آموزش مفاهیم کتاب، دستور زبان، آرایه‌های ادبی، واژگان و آمادگی برای امتحانات را در قالب محیطی تعاملی و دانش‌آموزمحور ارائه دهد.</p></div>
<h3>معرفی عوامل پروژه</h3><div class="grid">${PEOPLE.map(p=>`<div class="card stat"><div style="font-size:2rem;color:var(--gold)">✦</div><small>${p[0]}</small><h2 style="margin:0">${p[1]}</h2></div>`).join("")}</div>`}
};
const PEOPLE=[["ایده‌پرداز و طراح پروژه","آرتین"],["دبیر فارسی","آقای حافظی"]]; /* برای ویرایش اطلاعات، همین‌جا را تغییر دهید */
const T=t=>'<span class="tag">'+t+'</span>';
function rich(i){const d=LD[i[0]],id=i[0],nx=IT[IT.indexOf(i)+1];
const ul=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const sec=(t,b)=>'<details class="card" open><summary><b>'+t+'</b></summary>'+b+'</details>';
return '<a href="#lessons">← همه درس‌ها</a><h1>'+i[2]+': '+i[3]+'</h1><div class="card">فصل: '+CH[i[1]]+'<br>صفحه‌های کتاب: '+fa(d.pages)+'<br>موضوع اصلی: '+d.topic+'</div>'
+sec('معرفی درس','<p>'+d.intro+'</p>')
+sec('واژگان',d.vocab.map(v=>'<div class="row"><b>'+v[0]+'</b><span>'+v[1]+' '+T(v[2])+'</span></div>').join(''))
+sec('مفهوم و معنی',ul(d.meaning))+sec('قلمرو زبانی',ul(d.lang))+sec('قلمرو ادبی',ul(d.lit))+sec('قلمرو فکری و پرسش‌های درس',ul(d.think))
+sec('نویسنده و شاعر',ul(d.authors))+sec('تمرین‌های کتاب با پاسخ',ul(d.ex))+sec('جمع‌بندی امتحانی',ul(d.sum))
+'<div class="note">برچسب‌ها: «بر پایهٔ کتاب / واژه‌نامه / اعلام» یعنی از متن کتاب؛ «توضیح تکمیلی» و «تألیفی» یعنی نوشتهٔ پارسی‌نگار.</div>'
+'<h3>آزمون درس</h3><button class="btn" onclick="lqStart(\''+id+'\')">شروع آزمون ۱۰ سؤالی</button><div id="lq"></div>'
+'<button class="btn" onclick="mark(\''+id+'\')">'+(S.read[id]?'✓ مطالعه شد':'درس را مطالعه کردم')+'</button><button class="btn alt" onclick="rev(\''+id+'\')">'+(S.review[id]?'حذف از مرور':'افزودن به مرور')+'</button>'+(nx?'<a class="btn alt" href="#lesson-'+nx[0]+'">بخش بعدی</a>':'')}
let LQ=null;
function lqStart(id){LQ={id:id,i:0,s:0,q:sh(LD[id].quiz)};lqShow()}
function lqShow(){const x=LQ.q[LQ.i];LQ.cur=sh(x.o);$('#lq').innerHTML='<div class="card"><small>سؤال '+fa(LQ.i+1)+' از '+fa(LQ.q.length)+'</small> '+T(x.t)+'<h3>'+x.q+'</h3>'+LQ.cur.map((o,k)=>'<button class="opt" onclick="lqAns('+k+')">'+o+'</button>').join('')+'<div id="ex"></div></div>'}
function lqAns(k){const x=LQ.q[LQ.i],b=document.querySelectorAll('.opt');b.forEach((e,j)=>{e.disabled=true;if(LQ.cur[j]===x.a)e.classList.add('ok')});
if(LQ.cur[k]===x.a){LQ.s++;S.ok++;S.points+=10;sfx('ok')}else{b[k].classList.add('bad');S.bad++;sfx('bad');S.review[LQ.id]=1}
$('#ex').innerHTML='<div class="note">'+x.e+'</div><button class="btn" onclick="lqNext()">'+(LQ.i+1<LQ.q.length?'سؤال بعد':'نتیجه')+'</button>';save()}
function lqNext(){LQ.i++;if(LQ.i<LQ.q.length)return lqShow();const p=Math.round(LQ.s/LQ.q.length*100);S.quizzes.push(p);save();if(p>=60)confetti();$('#lq').innerHTML='<div class="card stat"><b>'+fa(p)+'٪</b>'+fa(LQ.s)+' پاسخ صحیح از '+fa(LQ.q.length)+'<br><button class="btn" onclick="lqStart(\''+LQ.id+'\')">تکرار آزمون</button></div>'}
function mark(id){S.read[id]=1;S.last=id;save();toast("ثبت شد");route()}
function rev(id){S.review[id]?delete S.review[id]:S.review[id]=1;save();route()}
let Q=[],qi=0,sc=0;
function startQ(){const pool=IT.filter(i=>i[1]>=0&&!i[3].startsWith("("));Q=sh(pool).slice(0,10).map(i=>{const t=Math.random()<.5;
if(t){const ans=CH[i[1]];return{q:`«${i[3]}» (${i[2]}) در کدام فصل است؟`,o:sh(CH.slice(0,4).filter(c=>c!==ans).slice(0,3).concat(ans).concat(CH.filter(c=>c!==ans).slice(4,5))).slice(0,4).includes(ans)?null:null,a:ans,id:i[0],pool:CH}}
return{q:`«${i[3]}» از چه صفحه‌ای شروع می‌شود؟`,a:fa(i[4]),id:i[0],pool:IT.map(x=>fa(x[4]))}});
Q.forEach(x=>{const d=[...new Set(x.pool)].filter(v=>v!==x.a);x.o=sh(sh(d).slice(0,3).concat(x.a))});qi=0;sc=0;showQ()}
function showQ(){const x=Q[qi];$("#qa").innerHTML=`<div class="card"><small>سؤال ${fa(qi+1)} از ${fa(Q.length)}</small><h3>${x.q}</h3>`+x.o.map((o,k)=>`<button class="opt" onclick="ans(${k})">${o}</button>`).join("")+`</div>`}
function ans(k){const x=Q[qi],b=document.querySelectorAll(".opt");b.forEach((e,j)=>{e.disabled=true;if(x.o[j]===x.a)e.classList.add("ok")});
if(x.o[k]===x.a){sc++;S.ok++;S.points+=10;sfx("ok")}else{b[k].classList.add("bad");S.bad++;sfx("bad");S.review[x.id]=1}
save();setTimeout(()=>{qi++;if(qi<Q.length)showQ();else{const p=Math.round(sc/Q.length*100);S.quizzes.push(p);save();if(p>=60)confetti();$("#qa").innerHTML=`<div class="card stat"><b>${fa(p)}٪</b>${fa(sc)} پاسخ صحیح از ${fa(Q.length)}<br>بخش‌های اشتباه به فهرست مرور اضافه شد.<br><button class="btn" onclick="startQ()">تکرار آزمون</button></div>`}},900)}
function route(){const h=location.hash.slice(1)||"home",[p,...r]=h.split("-");const id=r.join("-");
let page=V[p]?p:"home";app.innerHTML=page==="lesson"?V.lesson(id):V[page]();
if(page==="lesson"&&get(id)){S.last=S.last} 
document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.dataset.p===(page==="lesson"?"lessons":page==="game"?"games":page)));
const q=$("#q");if(q)q.oninput=()=>{const v=q.value.trim(),r=$("#res"),a=$("#all");if(!v){r.innerHTML="";a.style.display="";return}
a.style.display="none";const f=IT.filter(i=>(i[3]+" "+i[2]+" "+(i[1]>=0?CH[i[1]]:"")).includes(v));r.innerHTML=f.length?f.map(row).join(""):'<p>نتیجه‌ای پیدا نشد.</p>'};
[...app.children].forEach((e,k)=>e.style.animationDelay=Math.min(k,10)*70+"ms");window.afterRoute&&afterRoute(page,id);window.scrollTo(0,0)}
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.id='fx';document.body.prepend(c);const x=c.getContext('2d');let W,H;const P=[];function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);for(let k=0;k<(innerWidth<600?26:50);k++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.4+.7,v:Math.random()*.4+.15,d:Math.random()*6.28});function f(){x.clearRect(0,0,W,H);P.forEach(p=>{p.y-=p.v;p.x+=Math.sin(p.d+=.01)*.3;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fillStyle='rgba(214,181,109,'+(.3+p.r/6)+')';x.fill()});if(document.hidden)setTimeout(f,500);else requestAnimationFrame(f)}f()})();
function confetti(){sfx('win');if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:70';c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext('2d'),cl=['#D6B56D','#1F9D6E','#F0D99A','#0F6B4A','#ffffff'],P=Array.from({length:140},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,w:6+Math.random()*6,h:8+Math.random()*8,vx:Math.random()*4-2,vy:2+Math.random()*4,a:Math.random()*6,c:cl[Math.random()*5|0]}));let t=0;(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.a+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});if(++t<170)requestAnimationFrame(f);else c.remove()})()}


