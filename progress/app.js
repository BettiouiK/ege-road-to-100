// Shared by the student page, the practice room and the teacher view.
const CFG=window.CFG||{API:''};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const clean=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,'-');
const today=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const TYPES=[['vf','Verb forms','19–24','var(--Grammar)','Grammar'],['wf','Word formation','25–29','var(--Listening)','Grammar'],['wc','Word choice','30–36','var(--Writing)','Vocabulary'],['w37','Email','37','var(--Reading)'],['w38','Project report','38','var(--Revision)'],['sp','Speaking','1–4','var(--Speaking)']];
const newState=()=>({mem:{},day:null,log:{},writing:[],upd:0});
async function api(action,body){
  const r=await fetch(CFG.API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,...body})});
  if(!r.ok)throw new Error('server');return r.json();
}
const getJSON=f=>fetch(f,{cache:'no-store'}).then(r=>r.json());
// Without a server: the list of students and their pages live in this browser.
async function localStudent(login){
  const s=store.get('students',{})[login];
  if(!s&&login!=='student1')return null;
  const profile=s?.profile||await getJSON(login==='student1'?'data.json':'course.json');
  return {login,name:s?.name||'Student 1',profile,state:store.get('st:'+login,null)};
}
async function loadStudent(login){
  if(!CFG.API)return localStudent(login);
  const cached=store.get('cache:'+login,null),mine=store.get('st:'+login,null);
  let s;
  try{s=await api('login',{login})}catch(e){if(cached)return {...cached,state:mine,offline:true};throw e}
  if(s.error)return null;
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
function practiceStats(state){
  const st=state||newState(),now=new Date(),age=d=>Math.round((new Date(today(now))-new Date(d))/864e5);
  const out=Object.fromEntries(TYPES.map(([k])=>[k,{c:0,n:0,now:[0,0],before:[0,0],weeks:[...Array(6)].map(()=>[0,0]),times:0}]));
  const days=new Set();
  const add=(k,d,c,n)=>{const o=out[k],a=age(d);if(!o)return;days.add(d);o.c+=c;o.n+=n;o.times++;
    const t=a<14?o.now:a<28?o.before:null;if(t){t[0]+=c;t[1]+=n}
    if(a<42&&a>=0){const w=o.weeks[5-Math.floor(a/7)];w[0]+=c;w[1]+=n}};
  for(const [d,v] of Object.entries(st.log||{}))for(const [k,[c,n]] of Object.entries(v))add(k,d,c,n);
  for(const w of st.writing||[])add('w'+w.t,w.d,w.got,w.max);
  let streak=0;const x=new Date(now);if(!days.has(today(x)))x.setDate(x.getDate()-1);
  while(days.has(today(x))){streak++;x.setDate(x.getDate()-1)}
  return {types:out,days:days.size,streak,last:[...days].sort().at(-1)||null,answered:['vf','wf','wc'].reduce((s,k)=>s+out[k].n,0)};
}
const pct=(c,n)=>n?Math.round(100*c/n):null;
function trendTag(t){const a=pct(...t.now),b=pct(...t.before);
  if(a===null)return ['No recent work','var(--mute)'];
  if(b===null||t.now[1]<5||t.before[1]<5)return ['Building data','var(--mute)'];
  const d=a-b;return d>=5?['▲ Growing +'+d,'var(--Test)']:d<=-5?['▼ Needs focus '+d,'var(--Writing)']:['● Steady '+(d>0?'+':'')+d,'var(--Listening)']}
const weakest=s=>TYPES.filter(([k])=>k!=='sp'&&s.types[k].n>=5).map(([k,n])=>[n,pct(s.types[k].c,s.types[k].n)]).sort((a,b)=>a[1]-b[1])[0]||null;
