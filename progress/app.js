// Shared by the student page, the practice room and the teacher view.
const CFG=window.CFG||{API:''};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const clean=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,'-');
const today=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const TYPES=[['vf','Verb forms','19–24','var(--Grammar)','Grammar'],['wf','Word formation','25–29','#8b9cff','Grammar'],['wc','Word choice','30–36','var(--Writing)','Vocabulary'],
 ['ls','Listening','1–9','var(--Listening)','Listening'],['rd','Reading','10–18','var(--Reading)','Reading'],
 ['w37','Email','37','#c084fc'],['w38','Project report','38','var(--Revision)'],['sp','Speaking','1–4','var(--Speaking)']];
const NAME=Object.fromEntries(TYPES.map(t=>[t[0],t[1]]));
const MAX={w37:6,w38:14,sp1:1,sp2:4,sp3:5,sp4:10};
const newState=()=>({mem:{},day:null,log:{},writing:[],upd:0});
async function api(action,body){
  if(!CFG.API)return localApi(action,body);
  if(['login','save','submit','mywork'].includes(action)&&!body.password)body={...body,token:store.get('tok:'+body.login,'')};
  const r=await fetch(CFG.API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,...body})});
  if(!r.ok)throw new Error('server');return r.json();
}
// The same actions without a server: everything stays in this browser.
function idb(mode,fn){return new Promise((ok,no)=>{const o=indexedDB.open('ege',1);o.onupgradeneeded=()=>o.result.createObjectStore('audio');
  o.onerror=()=>no(o.error);o.onsuccess=()=>{const q=fn(o.result.transaction('audio',mode).objectStore('audio'));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}})}
async function localApi(action,b){
  const work=store.get('work',[]);
  if(action==='submit'){const {audio,...w}=b,id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    if(audio)await idb('readwrite',s=>s.put(audio,id));work.push({...w,id,d:today()});store.set('work',work);return {ok:1,id}}
  if(action==='mywork')return {work:work.filter(w=>w.login===b.login)};
  if(action==='work')return {work};
  if(action==='audio')return {audio:await idb('readonly',s=>s.get(b.id))};
  if(action==='review'){const w=work.find(x=>x.id===b.id);if(!w)return {error:'unknown'};Object.assign(w,{score:b.score,max:b.max,comment:b.comment,reviewed:today()});store.set('work',work);return {ok:1}}
  return {error:'action'};
}
const getJSON=f=>fetch(f,{cache:'no-store'}).then(r=>r.json());
// Without a server: the list of students and their pages live in this browser.
async function localStudent(login){
  const s=store.get('students',{})[login];
  if(!s&&login!=='student1')return null;
  const profile=s?.profile||await getJSON(login==='student1'?'data.json':'course.json');
  return {login,name:s?.name||'Student 1',profile,state:store.get('st:'+login,null)};
}
async function loadStudent(login,password){
  loadStudent.error='';
  if(!CFG.API)return localStudent(login);
  const cached=store.get('cache:'+login,null),mine=store.get('st:'+login,null);
  let s;
  try{s=await api('login',{login,password})}catch(e){if(cached)return {...cached,state:mine,offline:true};throw e}
  if(s.error){loadStudent.error=s.error;return null}
  if(s.token){store.set('tok:'+login,s.token);delete s.token}
  if(!s.profile)s.profile=await getJSON('course.json');
  store.set('cache:'+login,{login:s.login,name:s.name,profile:s.profile});
  if(mine&&(!s.state||mine.upd>s.state.upd)){s.state=mine;api('save',{login,state:mine}).catch(()=>{})}
  else if(s.state)store.set('st:'+login,s.state);
  return s;
}
function saveState(login,state){
  state.upd=Date.now();store.set('st:'+login,state);
  if(CFG.API)return api('save',{login,state}).then(r=>!r.error).catch(()=>false);
  return Promise.resolve(true);
}
// Practice results per task type: all time, last 14 days, 14 days before, and by week.
// A teacher's mark replaces the student's own score for the same piece of writing.
function hwStats(lessons){const due=lessons.filter(x=>x.hw&&x.s==='Completed'),missed=due.filter(x=>/^(Not|Started)/.test(x.hw));return {due:due.length,missed}}
function hwHTML(lessons,answered){const {due,missed}=hwStats(lessons);if(!due)return '';
  if(!missed.length)return `<div class="card debt ok-hw"><b>Homework: all ${due} done.</b> Keep it that way.</div>`;
  return `<div class="card debt"><div class="debt-n">${missed.length}</div><div><b>homework ${missed.length===1?'task is':'tasks are'} not done · ${due-missed.length} of ${due} handed in</b><p>Your exam score is built between lessons. Every homework you skip is practice you will not have in June. ${daysLeft()} days left.</p><div class="debt-list">${missed.map(x=>`<span>L${x.n} · ${esc(x.t)}${/^Started/.test(x.hw)?' (started)':''}</span>`).join('')}</div>${answered?'':'<p><b>Practice on this site: 0 tasks so far.</b></p>'}<p>Start with the latest one, on Edvibe, and send it for review.</p></div></div>`}
function practiceStats(state,work=[]){
  const st=state||newState(),now=new Date(),age=d=>Math.round((new Date(today(now))-new Date(d))/864e5);
  const out=Object.fromEntries(TYPES.map(([k])=>[k,{c:0,n:0,now:[0,0],before:[0,0],weeks:[...Array(6)].map(()=>[0,0]),times:0}]));
  const days=new Set(),spoken=[0,0];
  const add=(k,d,c,n)=>{const o=out[k],a=age(d);if(!o)return;days.add(d);o.c+=c;o.n+=n;o.times++;
    const t=a<14?o.now:a<28?o.before:null;if(t){t[0]+=c;t[1]+=n}
    if(a<42&&a>=0){const w=o.weeks[5-Math.floor(a/7)];w[0]+=c;w[1]+=n}};
  for(const [d,v] of Object.entries(st.log||{}))for(const [k,[c,n]] of Object.entries(v))add(k,d,c,n);
  const marked=work.filter(w=>w.reviewed),ids=new Set(marked.map(w=>w.id));
  for(const w of st.writing||[])if(!ids.has(w.id))add('w'+w.t,w.d,w.got,w.max);
  for(const w of marked){if(w.type==='sp'){spoken[0]+=+w.score;spoken[1]+=+w.max}else add(w.type,w.d,+w.score,+w.max)}
  let streak=0;const x=new Date(now);if(!days.has(today(x)))x.setDate(x.getDate()-1);
  while(days.has(today(x))){streak++;x.setDate(x.getDate()-1)}
  return {types:out,spoken,days:days.size,streak,last:[...days].sort().at(-1)||null,answered:['vf','wf','wc','ls','rd'].reduce((s,k)=>s+out[k].n,0)};
}
const pct=(c,n)=>n?Math.round(100*c/n):null;
function trendTag(t){const a=pct(...t.now),b=pct(...t.before);
  if(a===null)return ['No recent work','var(--mute)'];
  if(b===null||t.now[1]<5||t.before[1]<5)return ['Building data','var(--mute)'];
  const d=a-b;return d>=5?['▲ Growing +'+d,'var(--Test)']:d<=-5?['▼ Needs focus '+d,'var(--Writing)']:['● Steady '+(d>0?'+':'')+d,'var(--Listening)']}
const weakest=s=>TYPES.filter(([k])=>k!=='sp'&&s.types[k].n>=5).map(([k,n])=>[n,pct(s.types[k].c,s.types[k].n)]).sort((a,b)=>a[1]-b[1])[0]||null;

// ---- weekly assignment, weak spot, exam countdown
const monday=(d=new Date())=>{const x=new Date(d);x.setDate(x.getDate()-(x.getDay()+6)%7);return today(x)};
const weekNo=()=>Math.max(0,Math.round((new Date(monday())-new Date('2026-12-28'))/6048e5));
const daysLeft=()=>Math.max(0,Math.ceil((new Date(CFG.EXAM||'2027-06-15')-new Date(today()))/864e5));
// The grammar or vocabulary type that needs extra tasks, if any.
function focusType(profile,state,work){
  if(profile.task&&profile.task.week===monday()&&profile.task.focus)return profile.task.focus;
  const s=practiceStats(state,work);
  const w=['vf','wf','wc'].map(k=>[k,s.types[k]]).filter(([,t])=>t.n>=10&&t.c/t.n<.85).sort((a,b)=>a[1].c/a[1].n-b[1].c/b[1].n)[0];
  return w?w[0]:null;
}
const GOALS=[['all','Daily tasks answered'],['focus','Extra on the weak spot'],['ls','Listening task'],['rd','Reading task'],['w37','Email (task 37) sent'],['w38','Project report (task 38) sent'],['sp','Speaking attempt']];
function weekPlan(profile,state,work=[]){
  const own=profile.task&&profile.task.week===monday()?profile.task:null,focus=focusType(profile,state,work),odd=weekNo()%2;
  const need=own?own.goals:{all:25,focus:focus?10:0,ls:1,rd:1,w37:odd?0:1,w38:odd?1:0,sp:1};
  const st=state||newState(),from=monday(),done={all:0,focus:0,ls:0,rd:0,w37:0,w38:0,sp:0};
  for(const [d,v] of Object.entries(st.log||{}))if(d>=from)for(const [k,[,n]] of Object.entries(v)){
    if(['vf','wf','wc'].includes(k)){done.all+=n;if(k===focus)done.focus+=n}
    if(k==='ls'||k==='rd')done[k]+=1;
    if(k==='sp')done.sp+=n}
  for(const k of ['w37','w38'])done[k]=new Set([...(st.writing||[]).filter(w=>'w'+w.t===k&&w.d>=from).map(w=>w.id||w.d+w.words),...work.filter(w=>w.type===k&&w.d>=from).map(w=>w.id)]).size;
  const rows=GOALS.filter(([k])=>need[k]>0).map(([k,label])=>({k,label:k==='focus'&&focus?`Extra: ${NAME[focus].toLowerCase()}`:k==='sp'&&!own?`Speaking task ${weekNo()%4+1}`:label,need:need[k],done:Math.min(done[k],need[k])}));
  return {rows,note:own?own.note||'':'',own:!!own,focus,complete:rows.every(r=>r.done>=r.need)};
}
const weekHTML=p=>{const due=new Date(monday());due.setDate(due.getDate()+6);
  return `<div class="card week"><b>This week · until ${due.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</b>${p.complete?' <span class="tag" style="color:var(--Test)">✓ Done</span>':''}${p.note?`<p>${esc(p.note)}</p>`:''}<ul>${p.rows.map(r=>`<li><span>${r.done>=r.need?'✓':'○'} ${esc(r.label)}</span><span>${r.done} / ${r.need}</span><u><i style="width:${Math.round(100*r.done/r.need)}%"></i></u></li>`).join('')}</ul></div>`};

// Every password box gets a Show button, to catch typos.
for(const i of document.querySelectorAll('input[type=password]')){
  const b=document.createElement('button');b.type='button';b.className='eye';b.textContent='Show';b.setAttribute('aria-pressed','false');
  b.onclick=()=>{const show=i.type==='password';i.type=show?'text':'password';b.textContent=show?'Hide':'Show';b.setAttribute('aria-pressed',show);b.hidden=false};
  if(i.hidden)b.hidden=true;i.insertAdjacentElement('afterend',b);
  new MutationObserver(()=>b.hidden=i.hidden).observe(i,{attributes:true,attributeFilter:['hidden']});
}
