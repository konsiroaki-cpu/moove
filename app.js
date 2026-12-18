'use strict';
const $ = s => document.querySelector(s);
const view = $('#view'), sheet = $('#sheet');
const glyphs = {
 bell:'M5 11a7 7 0 1 1 14 0v2c0 1.5 1 2.5 2 4H3c1-1.5 2-2.5 2-4zM10 20q2 3 4 0M12 2v2',
 chat:'M5 4h14q2 0 2 2v9q0 2-2 2H9l-5 4v-4q-1.5-.4-1.5-2V6Q2.5 4 5 4ZM7 9h10M7 12.5h6',
 float:'M19 9V5a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h4M12 12h9v8h-9z',
 lock:'M6 10h12q2 0 2 2v8q0 2-2 2H6q-2 0-2-2v-8q0-2 2-2ZM7 10V7a5 5 0 0 1 10 0v3m-5 5v2',
 home:'M3 10 12 2.8 21 10v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7.5 3v4m9-4v4M3 10h18m-13 5h.3m3.7 0h.3m3.7 0h.3M8 18h.3m3.7 0h.3',
 tasks:'M20.5 12v6q0 3-3 3h-12q-3 0-3-3V6q0-3 3-3H15M7 11.5l4.1 4L21 5',
 focus:'M8 3H5Q3 3 3 5v3m13-5h3q2 0 2 2v3M3 16v3q0 2 2 2h3m8 0h3q2 0 2-2v-3M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
 stats:'M3 13h4v8H3zM10 8h4v13h-4zM17 3h4v18h-4z',
 settings:'M10 2h4l.7 2.7 2 .9 2.5-1.1 2.1 3.7-2.1 1.9.2 2.2 1.9 1.9-2.1 3.7-2.7-.8-1.9 1.2L14 21h-4l-.7-2.7-2-1.2-2.6.8-2.1-3.7 2-1.9.1-2.2-2.1-1.9 2.1-3.7 2.6 1.1 2-.9ZM15.4 11.6a3.4 3.4 0 1 0-6.8 0 3.4 3.4 0 1 0 6.8 0Z',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 plus:'M5 12h14M12 5v14', close:'M5 5l14 14M5 19 19 5', check:'M4 12.5 9.4 18 20 6.5',
 left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7', down:'m5 9 7 7 7-7',
 filter:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2.5',
 event:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM8 3v4m8-4v4M3 10h18m-12 5 2 2 4-4',
 work:'M4 7h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM8 7V5q0-2 2-2h4q2 0 2 2v2M2 11q10 4 20 0M12 12v3',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 heart:'M20.7 5.4Q16.5 1 12 6 7.5 1 3.3 5.4q-3.6 4 1.4 9L12 21l7.3-6.6q5-5 1.4-9ZM2 11h5l2-2 3 6 2-4h3',
 yoga:'M12 19C8 14 8 9 12 3c4 6 4 11 0 16ZM9 10 4 7q-1 8 8 13 9-5 8-13l-5 3M4 13l-3-1q0 8 11 8 11 0 11-8l-3 1',
 pen:'M14.5 5.5 19 10M4 15 16 3c2-2 7 3 5 5L9 20l-6 1z',
 people:'M14 7.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-1q0-5 6-5h4q6 0 6 5v1m-1-17q5 3 0 7m2 4q3 1 3 5',
 flag:'M5 21V4q4-2 7 0t8 0v10q-4 2-8 0t-7 0',
 cloud:'M6 18a5 5 0 0 1-.5-10 7 7 0 0 1 13.4 2A4 4 0 0 1 18 18M8 15l3 3 5-6',
 repeat:'M20 9V8q0-3-3-3H5l3-3M4 15v1q0 3 3 3h12l-3 3M5 5l3 3m11 11-3-3',
 trash:'M3 6h18M9 6V3h6v3M5.5 6l1 15h11l1-15M10 10v7m4-7v7',
 play:'M7 4v16l13-8Z',pause:'M8 5v14m8-14v14',reset:'M4 10a8.3 8.3 0 1 1 1.3 7M4 4v6h6',
 download:'M12 3v12l5-5m-5 5-5-5m-4 6v5h18v-5',upload:'M12 15V3l5 5m-5-5-5 5m-4 8v5h18v-5',
 timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 6V2m-3 0h6m-3 12 3-4m3-2 2-2',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4'
};
const icon=(k,n=21)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[k]}"/></svg>`;
const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(action,label,key,cl='',data='')=>`<button type="button" data-act="${action}" aria-label="${esc(label)}" title="${esc(label)}" class="icon ${cl}" ${data}>${icon(key)}</button>`;
const cats={Work:['work','#9dacf9'],Personal:['yoga','#deb0fa'],Health:['heart','#6bd5bb'],Learning:['book','#89caff'],Creative:['pen','#f3c57d'],Social:['people','#f6a0ac']};
const filters=['All','Pending','Completed','High priority','Events','Tasks'];
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,10);
const pad=n=>('0'+n).slice(-2);
const keyOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const day=d=>new Date(d+'T12:00:00');
const plus=(d,n)=>{let t=day(d);t.setDate(t.getDate()+n);return keyOf(t)};
const fmt=(d,opts)=>day(d).toLocaleDateString('en-US',opts);
const short=d=>fmt(d,{month:'short',day:'numeric'});
const nice=d=>fmt(d,{weekday:'long',month:'long',day:'numeric'});
const localDay=()=>keyOf(new Date());
const week=d=>plus(d,-((day(d).getDay()-db.first+7)%7));
const days=(d,n)=>Array.from({length:n},(_,i)=>plus(d,i));
const hours=m=>m>=60?Math.floor(m/60)+'h'+(m%60?' '+m%60+'m':''):m+'m';
const timeOf=t=>{if(!t)return 'Anytime';let h=+t.slice(0,2);return db.military?t:((h%12)||12)+t.slice(2)+(h<12?' AM':' PM')};
const mins=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
const hhmm=m=>pad(Math.floor(m/60)%24)+':'+pad(m%60);
const sum=arr=>arr.reduce((n,a)=>n+a.duration,0);
const count=arr=>arr.filter(a=>a.done).length;
const percent=arr=>arr.length?Math.round(count(arr)*100/arr.length):0;
let today=localDay(), selected=today, page='home', filter='All', query='', quote=0, editor, undo, toastHandle, deferredInstall;
let ready=location.protocol==='file:'?'File saved offline':'Preparing offline…', storageOK=true;
// Keep projects in separate planner stores even if the domain is shared.
const STORE='moove.local.1:'+(location.pathname||'/').replace(/[^/]*$/, '');
const blankTimer=(minutes=25,task='')=>({minutes,remaining:minutes*60,end:0,task});
function initial(){
 const items=[];
 function add(delta,title,category,time,duration,priority='Medium',type='Task',done=false){
  const date=plus(today,delta);
  items.push({id:uid(),date,title,category,time,duration,type,priority,notes:'',repeat:'None',until:'',skip:[],checked:done?[date]:[],sample:true});
 }
 add(0,'Morning stretch','Health','07:00',20,'Low','Task',true);
 add(0,'Read a chapter','Learning','08:00',30,'Low','Task',true);
 add(0,'Design review','Work','10:00',60,'High','Event');
 add(0,'Sketch character concepts','Creative','14:00',90);
 add(0,'Evening meditation','Personal','19:30',15,'Low');
 for(const i of [-3,-2,-1,1,2,4]){
  add(i,i<0?'Morning walk':'Morning run','Health','07:00',30,'Low','Task',i<0);
  if(i!==2&&i!==-2)add(i,i<0?'Study Japanese':'Language practice','Learning','17:00',45,'Medium','Task',i<0);
  if(i===1||i===-2||i===-1)add(i,'Team check-in','Work','09:00',30,'High','Event',i<0);
  if(i===-2||i===2)add(i,'Coffee with friends','Social','16:00',60,'Medium','Event',i<0);
 }
 return {items,first:1,military:false,name:'',capacity:40,timer:blankTimer(),sessions:[]};
}
let db;
try {db=JSON.parse(localStorage.getItem(STORE))}catch{storageOK=false}
db ||= initial();
if(db.timer.end||db.timer.remaining!==db.timer.minutes*60)page='focus';
function save(){
 if(!storageOK)return;
 try {localStorage.setItem(STORE,JSON.stringify(db))}catch{storageOK=false;warnStorage()}
}
function warnStorage(){
 if(!storageOK&&!$('#storage-warning')){
 const warn=document.createElement('div');warn.id='storage-warning';warn.textContent='Storage unavailable. Export a backup in Settings before closing.';document.body.prepend(warn);
 }
}
function occurs(a,d){
 if(d<a.date||a.until&&d>a.until||a.skip.includes(d))return false;
 if(a.date===d)return true;
 switch(a.repeat){
 case 'Daily': return true;
 case 'Weekdays':return day(d).getDay()%6!==0;
 case 'Weekly':return day(d).getDay()===day(a.date).getDay();
 case 'Monthly':return d.slice(-2)===a.date.slice(-2);
 default:return false;
 }
}
const compare=(a,b)=>(a.time||'24').localeCompare(b.time||'24')||a.title.localeCompare(b.title);
const occurrence=(a,d)=>({...a,on:d,done:a.checked.includes(d)});
const onDay=d=>db.items.filter(a=>occurs(a,d)).map(a=>occurrence(a,d)).sort(compare);
const thisWeek=()=>days(week(selected),7);
function rangeLabel(arr){
 const a=arr[0],b=arr.at(-1);
 return short(a)+' – '+(a.slice(0,7)===b.slice(0,7)?day(b).getDate():short(b))+(b.slice(0,4)!==today.slice(0,4)?', '+b.slice(0,4):'')
}
function matches(a){
 return [true,!a.done,a.done,a.priority==='High',a.type==='Event',a.type==='Task'][filters.indexOf(filter)];
}
function notice(message,restore=null){
 const t=$('#toast');clearTimeout(toastHandle);undo=restore;
 t.className='';t.innerHTML=esc(message)+(restore?'<button data-act="undo">Undo</button>':'');t.hidden=false;
 toastHandle=setTimeout(()=>{t.hidden=true;undo=null},4500);
}
const logo='<button data-act="home" class="brand" aria-label="moove home"><img src="mark.svg" width="39" height="39" alt="">moove</button>';
const links=[['home','Home'],['calendar','Calendar'],['tasks','Tasks'],['focus','Focus'],['stats','Insights']];
const primary=(label='Add task')=>`<button class="gold" data-act="add">${icon('plus',20)}${label}</button>`;
function navigation(){
 $('#top').innerHTML=logo+'<div>'+btn('search','Search plans','search')+btn('settings','Settings','settings')+'</div>';
 $('#nav').innerHTML=logo+'<div class="links">'+links.map(([k,a])=>`<button data-act="${k}" ${k===page?'aria-current="page"':''}>${icon(k,22)}<span>${a}</span>${k==='focus'?'<small id="mini"></small>':''}</button>`).join('')+'</div><div class="tools"><button data-act="search">'+icon('search')+'Search</button><button data-act="settings">'+icon('settings')+'Settings</button><button class="offline" data-act="settings">'+icon('cloud',18)+'<span class="status">'+ready+'</span></button></div>';
}
// Rank is derived from checked task dates so each occurrence can pay only once.
// When a plan is deleted, archive its count so tidying up preserves earned XP.
const XP_PER_TASK=10;
const ranks=[
 {name:'Pawn',xp:0},
 {name:'Knight',xp:50},
 {name:'Bishop',xp:150},
 {name:'Rook',xp:300},
 {name:'Queen',xp:600},
 {name:'King',xp:1000}
];
const eligible=a=>!a.sample&&a.type==='Task';
function taskCredits(items){
 let n=0;
 for(const a of items){
  if(eligible(a))n+=new Set(a.checked.filter(d=>occurs(a,d))).size;
 }
 return n;
}
function rankState(total=((db.archivedTasks||0)+taskCredits(db.items))*XP_PER_TASK){
 let tier=0;
 while(tier+1<ranks.length&&total>=ranks[tier+1].xp)tier++;
 const rank=ranks[tier],next=ranks[tier+1];
 const remaining=next?next.xp-total:0;
 const percent=next?(total-rank.xp)*100/(next.xp-rank.xp):100;
 return {total,tier,rank,next,remaining,percent};
}
const xpNumber=n=>n.toLocaleString('en-US');
const chessArt=[
 '<circle cx="24" cy="13" r="8"/><path d="M15 22h18v4H15zM19 27h10q0 9 8 12H11q8-3 8-12"/>',
 '<path d="M10 39q0-6 8-12l4-5-11 6-5-4 9-13 4-2 1-7 6 5q16 2 14 32zm6-24-3 4 4-1 1-3zm10-4q8 8 8 25h3q0-18-11-25z"/>',
 '<circle cx="24" cy="5" r="3"/><path d="M24 9c-9 6-15 14-7 20h14q7-6 0-14l-7 9-2-2 7-10zM16 30h16v3H16zM19 34h10l7 5H12z"/>',
 '<path d="M9 6h7v6h5V6h6v6h5V6h7v12l-6 4H15l-6-4zm7 17h16l1 11 4 5H11l4-5z"/>',
 '<circle cx="6" cy="13" r="3"/><circle cx="15" cy="8" r="3"/><circle cx="24" cy="5" r="3"/><circle cx="33" cy="8" r="3"/><circle cx="42" cy="13" r="3"/><path d="M6 16l11 10-2-15 7 13 2-16 2 16 7-13-2 15 11-10-8 16H14zM15 34h18l3 5H12z"/>',
 '<path d="M22 2h4v4h5v4h-5v6h-4v-6h-5V6h5zM13 32C-3 12 15 10 23 21l1 7 1-7c8-11 26-9 10 11zm1 2h20l2 5H12z"/>'
];
function piece(tier,size=30,metal=true){
 const fill=metal?'url(#rankGold)':'currentColor';
 return `<svg aria-hidden="true" class="piece" width="${size}" height="${size}" fill="${fill}" fill-rule="evenodd" viewBox="0 0 48 48">${chessArt[tier]}<path d="M10 41h28l2 5H8z"/></svg>`;
}
function badge(tier){
 return `<span class="medallion" aria-hidden="true"><svg viewBox="0 0 60 64"><path d="M30 1 56 15v31L30 62 4 46V15z" stroke="url(#rankGold)" fill="#201e18" stroke-width="1.4"/><path d="M30 5 52.5 17v27L30 58 7.5 44V17z" fill="url(#rankPlate)" stroke="#e8bc61" stroke-opacity=".47"/></svg>${piece(tier,32)}</span>`;
}
function rankMeter(s){
 const label=s.next?xpNumber(s.remaining)+' XP to '+s.next.name:'Highest rank reached';
 return `<span class="xp-summary">${badge(s.tier)}<span class="xp-block">
 <span class="xp-header"><strong>${s.rank.name}</strong><span class="xp-level">Lv. ${s.tier+1}</span><b>${xpNumber(s.total)} XP</b></span>
 <span class="xp-line"><span style="width:${s.percent}%"></span></span>
 <span class="xp-hint">${label}</span></span></span>`;
}
function rankButton(expanded=false){
 const s=rankState();
 const ladder=expanded?'<span class="rank-ladder">'+ranks.map((r,i)=>`<span class="${i<=s.tier?'unlocked':''} ${i===s.tier?'current':''}">${piece(i,29,i<=s.tier)}<span>${r.name}</span></span>`).join('')+'</span>':'';
 return `<button class="xp-card ${expanded?'expanded':''}" data-act="ranks" aria-haspopup="dialog" aria-label="View ranks, ${s.rank.name}, level ${s.tier+1}, ${s.total} XP"><span class="xp-main">${rankMeter(s)}${icon('right',16)}</span>${ladder}</button>`;
}
function showRanks(){
 const s=rankState();
 const rows=ranks.map((r,i)=>{
 const state=i===s.tier?'current':i<s.tier?'earned':'locked';
 return `<li class="${state}">${piece(i,28,i<=s.tier)}<span>Lv. ${i+1}</span><strong>${r.name}</strong><span>${xpNumber(r.xp)} XP</span>${i===s.tier?'<b>Current</b>':i<s.tier?icon('check',18):icon('lock',15)}</li>`;
 }).join('');
 modal('Rank progress',`<div class="xp-detail">${rankMeter(s)}
 <p class="xp-tip">${s.next?'Complete '+xpNumber(s.remaining/XP_PER_TASK)+' more '+(s.remaining===XP_PER_TASK?'task':'tasks')+' to reach '+s.next.name+'.':'You’ve reached King. Each new task still adds to your total.'}</p>
 <ol class="rank-list">${rows}</ol>
 <h3>How to earn XP</h3>
 <p>Earn <strong>10 XP</strong> for each task you complete. Each date of a repeating task counts once. Events and sample plans don’t earn XP.</p>
 <p>Unchecking a task reverses its XP. Deleting a completed task keeps its XP. Your rank carries over from week to week.</p></div>`);
}
function markPlan(a,date){
 const before=rankState();
 const wasDone=a.checked.includes(date);
 if(wasDone)a.checked=a.checked.filter(d=>d!==date);
 else a.checked.push(date);
 const after=rankState();
 save();render();
 const el=[...view.querySelectorAll('.check')].find(el=>el.dataset.id===a.id&&el.dataset.date===date);
 el?.focus({preventScroll:true});
 if(a.sample){if(!wasDone)notice('Sample complete · No XP');return}
 if(!eligible(a))return;
 const diff=after.total-before.total;
 if(!diff)return;
 const climbed=after.tier>before.tier;
 const description=climbed?'Rank up! '+after.rank.name:after.rank.name+' · '+xpNumber(after.total)+' XP';
 const points=(diff>0?'+':'−')+Math.abs(diff)+' XP';
 const toast=$('#toast');
 clearTimeout(toastHandle);undo=null;
 toast.className='xp-flash'+(climbed?' promoted':'');
 toast.innerHTML=`<button data-act="ranks" aria-label="${description}. ${points}. View ranks">${badge(after.tier)}<span><strong>${description}</strong><span>${points}${climbed?' · Level '+(after.tier+1):''}</span></span>${icon('right',16)}</button>`;
 toast.hidden=false;
 toastHandle=setTimeout(()=>{toast.hidden=true},climbed?5000:2400);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  toast.querySelector('.medallion').animate?.([{transform:'scale(.72)'},{transform:'scale(1.14)'},{transform:'scale(1)'}],{duration:climbed?560:320});
  const bar=$('.xp-line>span');
  if(bar)bar.animate?.([{width:(before.tier===after.tier?before.percent:diff<0?100:0)+'%'},{width:after.percent+'%'}],{duration:460,easing:'ease-out'});
 }
}

// Ignore the old placeholder only on profiles that predate the editable greeting.
const NAME_LIMIT=40;
function displayName(data=db){
 const name=(data.name||'').trim();
 return name==='Traveler'&&!data.nameChosen?'':name;
}
function setDisplayName(value){
 db.name=value.trim().replace(/\s+/g,' ');
 db.nameChosen=!!db.name;
}
function nameField(quick=false){
 return `<label>Display name<input name="name" value="${esc(displayName())}" maxlength="${NAME_LIMIT}" placeholder="Enter your name" autocomplete="nickname" autocapitalize="words" enterkeyhint="done" spellcheck="false" dir="auto" ${quick?'required autofocus':''}></label>`;
}
function editName(){
 const existing=displayName();
 modal(existing?'Edit your name':'Add your name',`<form id="name-form">
 ${nameField(true)}
 <div class="form-end"><button class="gold" type="submit">Save name</button></div>
 ${existing?'<button type="button" class="link" data-act="clear-name">Remove name</button>':''}
 </form>`);
 const input=$('#name-form input');
 input.focus();input.select();
}
function applyName(name){
 setDisplayName(name);
 save();sheet.close();render();
 $('.name-action')?.focus({preventScroll:true});
 if(storageOK)notice(db.name?'Name saved':'Name removed');
}
function hero(){
 const h=new Date().getHours(),greet=h<12?'morning':h<18?'afternoon':'evening';
 const name=displayName();
 const personal=name?
  `<button type="button" class="name-action named" data-act="edit-name" aria-haspopup="dialog" title="Edit your name" aria-label="Edit your name, ${esc(name)}"><bdi style="--letters:${Math.max(9,[...name].length)}">${esc(name)}${/[.!?…]$/.test(name)?'':'.'}</bdi>${icon('pen',17)}</button>`:
  `<button type="button" data-act="edit-name" aria-haspopup="dialog" class="name-action add-name">${icon('pen',17)}Add your name</button>`;
 return `<section class="hero ${greet}"><div class="hero-copy"><div class="dateline">${icon('calendar',17)}<span>${nice(today)}</span></div>
 <h1 aria-label="Good ${greet}${name?', '+esc(name):'!'}">Good ${greet}${name?',':'!'}${personal}</h1>
 <div class="actions">${primary()}${btn('event','New event','calendar','event-btn')}</div></div></section>`;
}
function picker(what,label){
 return `<div class="pager">${btn(what+'-prev','Previous '+what,'left')}<button class="date-range" data-act="today" title="Return to today">${label}</button>${btn(what+'-next','Next '+what,'right')}</div>`
}
function weekStrip(){
 const arr=thisWeek();
 return `<section class="week"><div class="section-title"><h2>${arr.includes(today)?'This week':'Week view'}</h2>${picker('week',rangeLabel(arr))}</div>
 <div class="days">${arr.map(d=>{
 let list=onDay(d);
 return `<button data-act="day" data-date="${d}" aria-pressed="${d===selected}" aria-label="${nice(d)}, ${list.length} plans" class="day ${d===today?'now':''}"><span>${fmt(d,{weekday:'short'})}</span><b>${day(d).getDate()}</b><i class="dots">${list.slice(0,3).map(a=>'<i style="--dot:'+cats[a.category][1]+'"></i>').join('')}</i></button>`
 }).join('')}</div></section>`
}
function ring(p,label='',size=104){
 return `<div class="ring" style="--diam:${size}px"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle class="fill" cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="${p} 100" opacity="${p?1:0}"/></svg><div>${label||p+'%'}</div></div>`;
}
function progress(arr){
 const n=count(arr),left=arr.length-n;
 return `<section class="progress"><div class="section-title"><h2>Daily progress</h2>${btn('stats','Open insights','stats')}</div><div class="panel tally">${ring(percent(arr))}<div class="tally-text"><strong class="phone">Daily progress</strong><strong class="desktop">${n} of ${arr.length} complete</strong><span class="phone">${n} of ${arr.length} complete</span><span class="desktop">${left?left+' remaining':arr.length?'All done for the day':'No plans yet'}</span></div><div class="planned">${icon('time',17)}${hours(sum(arr))}<span> planned</span></div></div></section>`
}
function activity(arr){
 let all=arr.flatMap(onDay),max=Math.max(1,...arr.map(d=>onDay(d).length));
 return `<section class="activity panel"><div class="section-title"><h3>Weekly activity</h3><span class="gold-text">${count(all)} / ${all.length} done</span></div><div class="bars">${arr.map(d=>{
 let a=onDay(d);return `<button data-act="chart" data-date="${d}" class="${d===selected?'marked':''}" aria-label="${nice(d)}, ${count(a)} of ${a.length} complete" title="${count(a)} of ${a.length} complete"><span><i style="height:${Math.max(4,a.length/max*100)}%"><b style="height:${percent(a)}%"></b></i></span>${fmt(d,{weekday:'short'})}</button>`
 }).join('')}</div></section>`
}
function quoteCard(){
 const quotes=['One move at a time,|one day at a time.','Quiet focus,|steady progress.','Think ahead.|Choose your move.'];
 return `<section class="quote"><div class="quotation">“</div><p>${quotes[quote].split('|').join('<br>')}</p><div class="q-dots">${quotes.map((_,i)=>`<button data-act="quote" data-i="${i}" aria-label="Quote ${i+1}" aria-pressed="${i===quote}"></button>`).join('')}</div></section>`;
}
function row(a,withDate=false){
 const [glyph,color]=cats[a.category], when=a.time?timeOf(a.time)+(a.type==='Event'?' – '+timeOf(hhmm(mins(a.time)+a.duration)):''):a.type==='Event'?'All day':'Anytime';
 const data='data-id="'+a.id+'" data-date="'+a.on+'"';
 return `<article class="item ${a.done?'finished':''}" style="--tint:${color}">
 <button class="item-body" data-act="edit" ${data} aria-label="Edit ${esc(a.title)}" aria-description="${a.sample?'Sample ':''}${a.type}, ${esc(when)}, ${a.priority} priority"><span class="tile">${icon(glyph,23)}</span><span class="item-label">
 <span class="row-title">${esc(a.title)}${a.repeat!=='None'?icon('repeat',15):''}</span>
 <span class="meta">${withDate?short(a.on)+(a.on.slice(0,4)!==today.slice(0,4)?' '+a.on.slice(0,4):'')+' · ':''}${icon(a.type==='Event'?'calendar':'time',14)}${when}<i></i><span>${a.category}</span>${a.sample?'<small>Sample</small>':''}</span></span>
 <span class="prio ${a.priority}" title="${a.priority} priority">${icon('flag',16)}<span>${a.priority}</span></span></button>
 <button data-act="check" ${data} role="checkbox" aria-checked="${a.done}" class="check" aria-label="${esc(a.title)}"><span>${a.done?icon('check',17):''}</span></button></article>`;
}
function empty(active=false){
 return `<div class="empty panel">${icon(active?'search':'calendar',30)}<h3>${active?'No matching plans':'Your schedule is clear'}</h3>${active?'<button data-act="clear" class="link">Clear filters</button>':primary('Add a plan')}</div>`;
}
function filterControl(){
 return `<button class="filter ${filter!=='All'?'gold-text':''}" data-act="filter">${icon('filter',17)}${filter==='All'?'Filter':filter}</button>`;
}
function sampleBar(){
 return db.items.some(a=>a.sample)?'<div class="samples"><span>Includes sample plans</span><button class="link" data-act="clean">Remove samples</button></div>':'';
}
function schedule(arr){
 const label=selected===today?'Today’s schedule':fmt(selected,{weekday:'short',day:'numeric',month:'short'});
 const list=arr.filter(matches).sort((a,b)=>Number(a.done)-Number(b.done));
 return `<section class="schedule"><div class="section-title"><h2>${label}</h2><div class="actions">${filterControl()}${btn('add','Add a plan','plus','list-plus')}</div></div>
 ${arr.some(a=>a.sample)?'<div class="sample-note"><span>Sample plans</span><button data-act="clean">Remove samples</button></div>':''}
 <div class="items">${list.length?list.map(a=>row(a)).join(''):empty(filter!=='All')}</div>${arr.some(a=>a.sample)?sampleBar():''}</section>`;
}
function home(){
 const arr=onDay(selected);
 return hero()+'<div class="dashboard">'+weekStrip()+progress(arr)+schedule(arr)+'<div class="extra">'+rankButton()+activity(thisWeek())+quoteCard()+'</div></div>';
}
const heading=(title,action=primary())=>`<div class="page-head"><h1>${title}</h1>${action}</div>`;
function calendar(){
 const m=selected.slice(0,7),first=m+'-01',start=week(first);
 const data=days(start,42),arr=data[35].slice(0,7)===m?data:data.slice(0,35);
 return `<div class="inner">${heading('Calendar')}<div class="columns"><div><div class="month panel">
 <div class="section-title">${picker('month',fmt(selected,{month:'long',year:'numeric'}))}<button class="link" data-act="today">Today</button></div>
 <div class="dates">${data.slice(0,7).map(d=>'<span>'+fmt(d,{weekday:'short'})+'</span>').join('')}${arr.map(d=>{
 const plans=onDay(d);
 return `<button data-act="day" data-date="${d}" class="${d===today?'now ':''}${d.slice(0,7)!==m?'dim':''}" aria-pressed="${selected===d}" aria-label="${nice(d)}, ${plans.length} plans">${day(d).getDate()}<i class="dots">${plans.slice(0,3).map(a=>'<i style="--dot:'+cats[a.category][1]+'"></i>').join('')}</i></button>`;
 }).join('')}</div></div></div>${schedule(onDay(selected))}</div></div>`;
}
function findNext(a){
 if(a.repeat==='None')return occurrence(a,a.date);
 let d=a.date>today?a.date:today;
 const last=a.until||plus(d,370+(a.skip.length+a.checked.length)*62);
 while(d<=last){
 if(occurs(a,d)&&!a.checked.includes(d))return occurrence(a,d);
 d=plus(d,1);
 }
 // An expired or edited series can have no remaining occurrences.
 let fallback=null;
 for(let cursor=a.until;cursor&&cursor>=a.date;cursor=plus(cursor,-1)){
  if(!occurs(a,cursor))continue;
  const plan=occurrence(a,cursor);
  if(!plan.done)return plan;
  fallback||=plan;
 }
 return fallback;
}
function results(){
 const term=query.toLowerCase().trim();
 let list=db.items.map(findNext).filter(Boolean).filter(a=>matches(a)&&(a.title+' '+a.category+' '+a.notes+' '+a.type).toLowerCase().includes(term));
 if(filter==='Completed')list=db.items.flatMap(a=>a.checked.map(d=>occurrence(a,d))).filter(a=>(a.title+' '+a.category+' '+a.notes+' '+a.type).toLowerCase().includes(term));
 list.sort((a,b)=>a.on.localeCompare(b.on)||compare(a,b));
 const groups=[['Overdue',a=>!a.done&&a.on<today],['Today',a=>!a.done&&a.on===today],['Upcoming',a=>!a.done&&a.on>today],['Completed',a=>a.done]];
 return list.length?groups.map(([title,fn])=>{
 let a=list.filter(fn);if(!a.length)return '';
 if(title==='Completed')a.reverse();
 return '<section><h2>'+title+' <small>'+a.length+'</small></h2><div class="items">'+a.map(t=>row(t,true)).join('')+'</div></section>';
 }).join(''):empty(!!term||filter!=='All');
}
function tasks(){
 return `<div class="inner narrow">${heading('Tasks')}<div class="search-line"><div>${icon('search')}<input type="search" id="query" aria-label="Search tasks and events" autocomplete="off" value="${esc(query)}" placeholder="Search tasks and events"></div>${filterControl()}</div><div id="results">${results()}</div>${sampleBar()}</div>`;
}
function stats(){
 const arr=thisWeek(),plans=arr.flatMap(onDay),total=sum(plans),cap=db.capacity*60,excess=total-cap;
 const focused=db.sessions.filter(a=>arr.includes(a.date)).reduce((n,a)=>n+a.min,0);
 return `<div class="inner narrow">${heading('Insights',picker('week',rangeLabel(arr)))}
 ${rankButton(true)}
 <div class="stat-row"><div class="panel">${icon('tasks')}<strong>${count(plans)} / ${plans.length}</strong>Completed</div><div class="panel">${icon('timer')}<strong>${hours(total)}</strong>Planned</div><div class="panel">${icon('focus')}<strong>${hours(focused)}</strong>Focused</div></div>
 ${activity(arr)}
 <section class="panel load ${excess>0?'over':''}"><div class="section-title"><h3>Weekly capacity</h3>${btn('settings','Edit capacity','settings')}</div><div class="track"><div style="width:${Math.min(100,total*100/cap)}%"></div></div><div class="section-title"><span>${hours(total)} of ${db.capacity}h</span><b>${hours(Math.abs(excess))} ${excess>0?'over capacity':'available'}</b></div></section>
 <section class="panel breakdown"><h3>Time by category</h3>${Object.entries(cats).map(([name,[k,color]])=>{
 const subset=plans.filter(p=>p.category===name);if(!subset.length)return '';
 return `<div><span style="color:${color}">${icon(k)}${name}</span><span>${hours(sum(subset))}</span></div>`
 }).join('')||'<p>No plans this week</p>'}</section>${sampleBar()}</div>`;
}
const validMinutes=m=>Number.isInteger(m)&&m>=1&&m<=1440;
const remaining=()=>db.timer.end?Math.min(db.timer.minutes*60,Math.max(0,Math.ceil((db.timer.end-Date.now())/1000))):db.timer.remaining;
const clockText=s=>(s>=3600?Math.floor(s/3600)+':':'')+pad(Math.floor(s/60)%60)+':'+pad(s%60);
const presets=[15,25,50];
const timerBusy=()=>!!db.timer.end||db.timer.remaining!==db.timer.minutes*60;
const timerLabel=()=>db.timer.end?'Focusing':timerBusy()?'Paused':'Ready';
const endLabel=()=>{const d=new Date(db.timer.end);return 'Ends '+timeOf(pad(d.getHours())+':'+pad(d.getMinutes()))};
const companionApps=[
 {key:'discord',name:'Discord',url:'https://discord.com/channels/@me',
  path:'M8.5 3.6c-1.9.3-3.7 1-5 1.8A21 21 0 0 0 1 17.3c1.5 1.3 3.2 2.2 5.2 2.8l1.2-1.9-1.8-1 .6-.5c3.7 1.7 7.9 1.7 11.6 0l.7.5-1.9 1 1.2 1.9c2-.6 3.7-1.5 5.2-2.8.1-4-1-8-3.2-11.9a15 15 0 0 0-4.5-1.8l-.6 1.3a15 15 0 0 0-5.5 0ZM6.4 12.3a1.95 2.25 0 1 1 3.9 0 1.95 2.25 0 1 1-3.9 0Zm7.2 0a1.95 2.25 0 1 1 3.9 0 1.95 2.25 0 1 1-3.9 0Z'},
 {key:'messenger',name:'Messenger',url:'https://www.facebook.com/messages/',
  path:'M12 1C5.7 1 1 5.6 1 11.6c0 3.1 1.3 5.8 3.5 7.7l.2 3.1c.1.6.6.8 1.2.6l3.2-1.5a13 13 0 0 0 2.9.4c6.3 0 11-4.5 11-10.3S18.3 1 12 1Zm-6 13.6 3.8-6.1q.7-1 1.8-.3l2.9 2.2 4.1-3q.6-.4.4.3l-3.9 6.1q-.7 1-1.8.3l-2.9-2.2-4 3q-.7.5-.4-.3Z'}
];
const chatIcon=a=>`<svg class="chat-symbol ${a.key}" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${a.path}"/></svg>`;
const showChat=a=>!Array.isArray(db.chatApps)||db.chatApps.includes(a.key);
const roomKey=STORE+'.discord-channel';
let currentRoom='';
function parseRoom(value){
 const matched=String(value||'').trim().match(/^https:\/\/(?:(?:(?:www|ptb|canary)\.)?discord\.com|e\.widgetbot\.io)\/channels\/([1-9]\d{14,19})\/([1-9]\d{14,19})(?:\/\d{15,20})?\/?(?:[?#][^\s]*)?$/i);
 return matched?matched[1]+'/'+matched[2]:'';
}
function rememberedRoom(){
 try{return parseRoom(localStorage.getItem(roomKey))}catch{return ''}
}
function chatDock(){
 const apps=companionApps.filter(showChat);
 if(!apps.length)return '';
 return `<div class="chat-dock" role="group" aria-label="Chat apps">${apps.map(a=>`<button type="button" data-act="${a.key}" aria-label="Open ${a.name}" title="Open ${a.name}">${chatIcon(a)}<span>${a.name}</span></button>`).join('')}</div>`;
}
function chatSettings(failed=false){
 modal('Chat beside the timer',`${failed?'<p role="alert">This browser couldn’t open a floating timer. You can use split screen on supported devices.</p>':''}
 <button class="room-pick" data-act="discord">${chatIcon(companionApps[0])}<span><b>Discord channel</b><small>Chat here with WidgetBot</small></span>${icon('chat',22)}</button>
 <button class="room-pick" data-act="messenger">${chatIcon(companionApps[1])}<span><b>Messenger &amp; Discord DMs</b><small>Use split screen or a floating timer</small></span>${icon('float',21)}</button>
 <h3 class="pick-heading">Show beside the timer</h3>
 <div class="chat-picks">${companionApps.map(a=>`<label>${chatIcon(a)}${a.name}<input type="checkbox" role="switch" data-chat="${a.key}" ${showChat(a)?'checked':''}></label>`).join('')}</div>
 <button class="gold chat-done" data-act="close">Done</button>`);
}
function personalChats(){
 modal('Personal chats',`<p>Private inboxes open in their own app or website. Your focus session keeps running.</p>
 <div class="chat-guide"><h3>Use split screen on Android</h3>
 <p>On supported phones, open recent apps, tap the moove icon and choose <b>Split screen</b>. Pick Messenger or Discord for the other half.</p>
 ${canFloat()?`<button class="secondary" data-act="personal-float">${icon('float',18)}${floating?'Close floating timer':'Float timer over chat'}</button>`:''}</div>
 <div class="outside-chats">${[...companionApps].reverse().map(a=>`<a target="_blank" rel="noopener noreferrer" href="${a.url}">${chatIcon(a)}Open ${a.key==='discord'?'Discord DMs':a.name} separately</a>`).join('')}</div>
 <button class="link channel-link" data-act="discord">Chat in a Discord channel here</button>`);
}
function setChatHeight(){
 if(!$('#focus-chat'))return;
 const v=window.visualViewport;
 if(v){
  view.style.setProperty('--chat-h',v.height+'px');
  view.style.setProperty('--chat-y',v.offsetTop+'px');
  $('.focus-view').classList.toggle('typing',v.height<310&&window.innerHeight-v.height>70);
 }
}
window.visualViewport?.addEventListener('resize',setChatHeight);
window.visualViewport?.addEventListener('scroll',setChatHeight);
function roomSetup(){
 const old=rememberedRoom();
 return `<div class="room-body"><form id="room-form" autocomplete="off" novalidate>
 <h3>Chat in a Discord channel</h3>
 <p>Use a server where an admin has enabled <a href="https://docs.widgetbot.io/tutorial/" target="_blank" rel="noopener noreferrer">WidgetBot</a>. In Discord, copy the text channel’s link.</p>
 <label>Discord channel link<input name="channel" inputmode="url" spellcheck="false" autocapitalize="none" type="url" required maxlength="480" placeholder="https://discord.com/channels/…" value="${old?'https://discord.com/channels/'+old:''}"></label>
 <div id="channel-error" role="alert"></div>
 <button type="submit" class="gold">Open chat in Focus</button>
 <p class="room-privacy">Opening chat shares the channel IDs with WidgetBot. moove saves the link on this device. Tap <b>Join chat</b> when connected. Server permissions control who can post.</p>
 ${old?'<button type="button" class="link forget-room" data-act="forget-room">Forget saved channel</button>':''}
 <button type="button" class="link channel-link" data-act="messenger">Personal DMs and Messenger</button>
 </form></div>`;
}
// WidgetBot embed-api. Only the chat iframe receives these events.
const widgetOrigin='https://e.widgetbot.io';
function roomCommand(event,data){
 const frame=$('#focus-chat iframe');
 if(!frame?.contentWindow)return;
 frame.contentWindow.postMessage(JSON.stringify({widgetbot:true,id:frame.dataset.api,event,data}),widgetOrigin);
}
window.addEventListener('message',ev=>{
 if(ev.origin!==widgetOrigin||typeof ev.data!=='string')return;
 const frame=$('#focus-chat iframe');
 if(!frame||ev.source!==frame.contentWindow)return;
 let cmd;
 try{cmd=JSON.parse(ev.data)}catch{return}
 if(!cmd?.widgetbot||cmd.id!==frame.dataset.api)return;
 const join=$('[data-act="join-room"]');
 if(!join)return;
 if(['signIn','alreadySignedIn','signOut'].includes(cmd.event)){
  const signedIn=cmd.event!=='signOut';
  join.dataset.signed=signedIn?'yes':'no';
  join.textContent=signedIn?'Sign out':'Join chat';
 }
 if(cmd.event==='ready'){
  join.disabled=false;
  roomCommand('setChatVisible',true);
 }
});
function openRoom(edit=false,selected=''){
 if(sheet.open)sheet.close();
 if(page!=='focus')return;
 const section=$('.focus-view');
 let panel=$('#focus-chat');
 if(!panel){
  panel=document.createElement('aside');panel.id='focus-chat';
  panel.setAttribute('aria-label','Discord chat');
  section.append(panel);
 }
 currentRoom=edit?'':(selected||rememberedRoom());
 const active=!!currentRoom, offline=navigator.onLine===false;
 section.classList.add('with-chat');window.scrollTo(0,0);
 setChatHeight();
 panel.innerHTML=`<div class="room-head">${chatIcon(companionApps[0])}<h2>Discord</h2>
 ${active?`<button data-act="room-edit">Change</button>`:''}
 ${btn('close-room','Close chat','close')}</div>
 ${active?`<div class="room-feed">${offline?`<div class="room-offline"><h3>Chat needs internet</h3><p>Your focus timer and music still work offline.</p></div>`:''}</div>
 <div class="room-foot">${offline?'<span>Via WidgetBot</span>':'<button data-act="join-room" disabled>Join chat</button>'}<button data-act="reload-room">Retry</button><a href="https://discord.com/channels/${currentRoom}" target="_blank" rel="noopener noreferrer">Open separately</a></div>`:roomSetup()}`;
 if(active&&!offline){
  const frame=document.createElement('iframe');
  frame.title='Discord server chat via WidgetBot';
  frame.setAttribute('referrerpolicy','strict-origin');
  frame.setAttribute('allow','clipboard-write; fullscreen');
  frame.dataset.api=crypto.randomUUID?.()||String(Date.now());
  frame.src=widgetOrigin+'/channels/'+currentRoom+'?api='+frame.dataset.api;
  panel.querySelector('.room-feed').append(frame);
 }
 panel.querySelector('[data-act="close-room"]').focus({preventScroll:true});
}
function connectRoom(form){
 const room=parseRoom(form.elements.namedItem('channel').value);
 if(!room){
  $('#channel-error').textContent='Paste a Discord server channel link. Invite links and private messages can’t open here.';
  return;
 }
 try{localStorage.setItem(roomKey,'https://discord.com/channels/'+room)}catch{notice('Channel link could not be saved')}
 openRoom(false,room);
}
function closeRoom(){
 currentRoom='';
 $('#focus-chat')?.remove();
 $('.focus-view')?.classList.remove('with-chat','typing');
 ($('[data-act="discord"]')||$('[data-act="chats"]'))?.focus({preventScroll:true});
}

// Each melody is generated offline and scheduled on the audio clock when the user starts the timer.
const scores=[
 {name:'Sunrise bells',step:.41,low:[50,47,43,45],notes:[74,78,81,85,83,81,78,74,79,83,86,90,88,85,81,86]},
 {name:'Moonlit keys',step:.53,low:[45,41,48,43],notes:[69,72,76,79,77,72,69,65,67,72,76,79,74,71,67,72]},
 {name:'Pixel bloom',step:.31,low:[48,45,41,43],notes:[72,79,84,79,81,84,88,84,89,88,84,81,79,83,86,84]}
];
function alarmPrefs(){
 const p=db.alarm||{};
 return {tone:Number.isInteger(p.tone)&&scores[p.tone]?p.tone:0,
  volume:Number.isInteger(p.volume)&&p.volume>=0&&p.volume<=100?p.volume:65};
}
function melody(index){
 const {step,notes,low}=scores[index],rate=24000;
 const samples=new Float32Array(Math.ceil((step*16+1.9)*rate));
 function note(key,at,level,decay,bass=false){
  const offset=Math.round(at*rate),freq=440*2**((key-69)/12);
  const length=Math.min(samples.length-offset,Math.ceil(5.8*decay*rate));
  for(let i=0;i<length;i++){
   const t=i/rate,x=t*freq*2*Math.PI;
   let wave=Math.sin(x);
   if(!bass){
    if(index===0)wave+=.34*Math.sin(2.005*x)+.12*Math.sin(3.009*x);
    if(index===1)wave+=.23*Math.sin(2*x)+.15*Math.sin(3*x)+.1*Math.sin(x*.5);
    if(index===2)wave+=.28*Math.sin(3*x)+.14*Math.sin(5*x);
   }
   const env=Math.min(1,t/(bass ? .04 : .012))*Math.exp(-t/decay)*Math.min(1,(length-i)/480);
   samples[offset+i]+=wave*level*env;
  }
 }
 low.forEach((key,i)=>{note(key,step*i*4,.21,step*1.8,true);note(key+7,step*(i*4+1),.14,step*1.4,true)});
 notes.forEach((key,i)=>{note(key,i*step,.43,i===15 ? .5 : step*.77);note(key,i*step+step*.72,.082,step*.67)});
 let peak=.01;
 for(const v of samples)peak=Math.max(peak,Math.abs(v));
 for(let i=0;i<samples.length;i++)samples[i]*=.90/peak;
 return {samples,rate};
}
let soundContext=null,alarmSound=null,audition=null,ringDialog=null,armedUntil=0;
const musicBuffers=new Map();
function enableSound(){
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return false;
  if(!soundContext||soundContext.state==='closed')soundContext=new Audio();
  if(soundContext.state!=='running')soundContext.resume().catch(()=>soundIssue());
  return true;
 }catch{return false}
}
function soundIssue(){
 const error=$('#music-error');
 if(error)error.textContent='Sound is unavailable. Check media volume and browser audio permissions.';
 else if(page==='focus')notice('Tap Alarm and preview a melody to enable sound.');
}
function stopVoice(voice){
 if(!voice)return;
 voice.src.onended=null;
 try{voice.src.stop()}catch{}
 voice.src.disconnect();voice.gain.disconnect();
}
function stopPreview(){
 stopVoice(audition);audition=null;
 const b=$('[data-act="listen"]');
 if(b)b.innerHTML=icon('play',17)+'Preview';
}
function disarm(){
 stopVoice(alarmSound);alarmSound=null;armedUntil=0;
}
function soundVoice(prefs,deadline,playCount){
 const ctx=soundContext;
 if(!musicBuffers.has(prefs.tone)){
  const {samples,rate}=melody(prefs.tone);
  const buffer=ctx.createBuffer(1,samples.length,rate);
  buffer.getChannelData(0).set(samples);musicBuffers.set(prefs.tone,buffer);
 }
 const src=ctx.createBufferSource(),gain=ctx.createGain();
 src.buffer=musicBuffers.get(prefs.tone);
 gain.gain.value=prefs.volume/100;
 src.loop=playCount>1;src.connect(gain);gain.connect(ctx.destination);
 const start=ctx.currentTime+Math.max(.015,(deadline-Date.now())/1000);
 src.start(start,0,src.buffer.duration*playCount);
 return {src,gain,start};
}
function armAlarm(){
 disarm();
 const prefs=alarmPrefs();
 if(!db.timer.end||!prefs.volume)return;
 if(!enableSound()){if(document.createElement)soundIssue();return}
 try{
  alarmSound=soundVoice(prefs,db.timer.end,2);armedUntil=db.timer.end;
 }catch{soundIssue()}
}
function alarmCaption(){
 if(!alarmPrefs().volume)return 'Muted';
 if(db.timer.end&&!armedUntil)return 'Enable sound';
 return 'Alarm';
}
function soundMenu(){
 stopPreview();
 const prefs=alarmPrefs();
 modal('Focus alarm',`<form id="music-form">
 <label>Alarm music<span class="select"><select name="tone" id="tone">${scores.map((s,i)=>`<option value="${i}" ${i===prefs.tone?'selected':''}>${s.name}</option>`).join('')}</select>${icon('down',16)}</span></label>
 <label for="volume"><span class="volume-row">Volume<output id="loudness">${prefs.volume?prefs.volume+'%':'Muted'}</output></span>
 <input name="volume" aria-label="Alarm volume" id="volume" type="range" min="0" max="100" value="${prefs.volume}"></label>
 <p>Keep moove open and your media volume up. Your phone may silence the alarm when it locks or puts the app to sleep.</p>
 <div id="music-error" role="alert"></div>
 <div class="pair"><button type="button" class="secondary" data-act="listen" ${prefs.volume?'':'disabled'}>${icon('play',17)}Preview</button><button class="gold" type="submit">Save alarm</button></div>
 </form>`);
}
function musicChoice(){return {tone:Number($('#tone').value),volume:Number($('#volume').value)}}
function previewMusic(){
 if(audition){stopPreview();return}
 if(!enableSound()){soundIssue();return}
 try{
  const prefs=musicChoice();
  if(!prefs.volume)return;
  $('#music-error').textContent='';
  audition=soundVoice(prefs,0,1);
  audition.src.onended=stopPreview;
  $('[data-act="listen"]').innerHTML=icon('pause',17)+'Stop';
 }catch{soundIssue()}
}
function finishAlarm(timer){
 if(!document.createElement){disarm();return}
 stopPreview();
 if(Date.now()-timer.end>90000){disarm();notice('Focus session complete');return}
 const prefs=alarmPrefs();
 if(prefs.volume&&soundContext){
  if(soundContext.state!=='running')soundContext.resume().catch(()=>{});
  if(armedUntil!==timer.end||!alarmSound||alarmSound.start>soundContext.currentTime+.35){
   disarm();
   try{alarmSound=soundVoice(prefs,0,2)}catch{}
  }
 }
 if(ringDialog?.open)return;
 const d=document.createElement('dialog');d.id='finished-music';d.setAttribute('aria-labelledby','finished-title');
 d.innerHTML=`<div class="finish-icon">${icon('bell',34)}</div><h2 id="finished-title">Focus complete</h2><p>${hours(timer.minutes)} added to Insights</p>
 <button class="gold" type="button" autofocus>${prefs.volume&&alarmSound?'Stop alarm':'Done'}</button>`;
 d.querySelector('button').onclick=()=>d.close();
 d.addEventListener('close',()=>{disarm();d.remove();ringDialog=null},{once:true});
 document.body.append(d);ringDialog=d;d.showModal();
}

function durationDialog(){
 if(timerBusy())return;
 const m=db.timer.minutes;
 modal('Custom duration',`<form id="duration-form" novalidate>
 <div class="pair"><label>Hours<input type="number" name="hours" min="0" max="24" step="1" inputmode="numeric" placeholder="0" value="${Math.floor(m/60)||''}"></label>
 <label>Minutes<input type="number" name="minutes" min="0" max="1440" step="1" inputmode="numeric" placeholder="0" value="${m%60||''}"></label></div>
 <p id="duration-summary" aria-live="polite"></p>
 <button class="gold" type="submit">Set duration</button></form>`);
 durationValue();
 const field=$('#duration-form input[name="minutes"]');
 field.focus();field.select();
}
function durationValue(){
 const f=$('#duration-form');
 const h=f.elements.namedItem('hours'),m=f.elements.namedItem('minutes');
 const total=Number(h.value)*60+Number(m.value);
 const ok=validMinutes(total)&&[h,m].every(n=>!n.validity.badInput&&/^\d*$/.test(n.value));
 const out=$('#duration-summary');
 out.textContent=ok?hours(total)+' total · '+clockText(total*60):'Use whole numbers from 1 minute to 24 hours in total.';
 out.classList.toggle('invalid',!ok);
 return ok?total:0;
}
function setDuration(m){
 if(timerBusy()||!validMinutes(m))return;
 db.timer=blankTimer(m,db.timer.task);
 save();render();
}
function toggleTimer(){
 const t=db.timer;
 if(t.end){
  const s=remaining();
  if(!s){tick();return}
  t.remaining=s;t.end=0;
 }else t.end=Date.now()+t.remaining*1000;
 armAlarm();save();render();
}
function dial(t,s){
 const pct=s*100/(t.minutes*60);
 const label=t.end?endLabel():timerBusy()?hours(t.minutes)+' session':'Tap to edit';
 return `<div class="orb${t.end?' running':''}">
 <svg class="orbit" viewBox="0 0 240 240" aria-hidden="true">
 <defs><linearGradient id="orbit-ink" x1="0" y1="0" x2="1" y2=".92"><stop stop-color="#ffedb9"/><stop offset=".5" stop-color="#efab49"/><stop offset=".86" stop-color="#ffe192"/><stop offset="1" stop-color="#fff9d5"/></linearGradient></defs>
 <circle class="ticks" cx="120" cy="120" r="116" pathLength="360" stroke-dasharray=".8 5.2"/>
 <circle class="scale" cx="120" cy="120" r="116" pathLength="360" stroke-dasharray="1 29"/>
 <circle class="track" cx="120" cy="120" r="106"/>
 <circle class="fill" cx="120" cy="120" r="106" pathLength="100" transform="rotate(-90 120 120)" stroke-dasharray="${pct} 100"/>
 <circle class="spark" cx="120" cy="14" r="4" transform="rotate(${pct*3.6} 120 120)"/>
 </svg>
 <div class="digits"><span class="phase">${timerLabel()}</span>
 <span id="time" role="timer" class="${t.minutes>=60?'long':''}">${clockText(s)}</span>
 <span class="timer-hint">${label}</span></div>
 ${timerBusy()?'':'<button type="button" class="dial-edit" data-act="custom" aria-label="Edit timer duration"></button>'}
 </div>`;
}
function focus(){
 const t=db.timer,s=remaining(),ongoing=timerBusy(),other=!presets.includes(t.minutes);
 const opts=db.items.map(findNext).filter(Boolean).filter(a=>!a.done||a.id===t.task);
 const todayTime=hours(db.sessions.filter(a=>a.date===today).reduce((n,a)=>n+a.min,0));
 return `<section class="focus-view">
 <div class="page-head"><button class="short-home" aria-label="Back to home" data-act="home">${icon('home',21)}</button><h1>Focus</h1><span class="focus-log">${icon('timer',18)}${todayTime} today</span>
 <button data-act="chats" class="chat-config">${icon('chat',18)}Chat apps</button></div>
 <div class="focus-panel panel">
 <div class="focus-art" aria-hidden="true"></div>
 <div class="focus-stage">${dial(t,s)}${chatDock()}</div>
 <div class="focus-controls">
 <div class="timer-choices" role="group" aria-label="Session length">${presets.map(m=>`<button data-act="length" data-i="${m}" aria-pressed="${t.minutes===m}" ${ongoing?'disabled':''}>${m} min</button>`).join('')}<button data-act="custom" aria-label="Custom duration" aria-pressed="${other}" ${ongoing?'disabled':''}>${other?hours(t.minutes):'Custom'}${icon('pen',15)}</button></div>
 <div class="select timer-select"><select aria-label="Focus task" id="focus-task" ${ongoing?'disabled':''}><option value="">Open focus session</option>${opts.map(a=>`<option value="${esc(a.id)}" ${a.id===t.task?'selected':''}>${esc(a.title)}</option>`).join('')}</select>${icon('down',16)}</div>
 <div class="actions"><button class="gold" data-act="timer">${icon(t.end?'pause':'play',19)}${t.end?'Pause':ongoing?'Resume':'Start focus'}</button>${btn('reset','Reset timer','reset','event-btn')}</div>
 <div class="focus-tools"><button type="button" class="alarm-action" data-act="music" title="Focus alarm" aria-label="Focus alarm">${icon('bell',18)}<span>${alarmCaption()}</span></button>
 <button class="float-action"  data-act="${canFloat()?'float':'chats'}">${icon('float',19)}<span>${floating?'Close floating timer':canFloat()?'Float timer':'Split screen help'}</span></button></div>
 </div></div></section>`;
}
// Paint only the clock into a local video stream. No chat content, camera or microphone is used.
let floating=null;
function canFloat(){
 if(typeof HTMLCanvasElement==='undefined'||!HTMLCanvasElement.prototype.captureStream||typeof HTMLVideoElement==='undefined')return false;
 const video=HTMLVideoElement.prototype;
 return !!((document.pictureInPictureEnabled&&video.requestPictureInPicture)||video.webkitSetPresentationMode);
}
function drawFloat(){
 if(!floating)return;
 if(db.timer.end)floating.completed=false;
 const {ctx,track}=floating;
 const t=db.timer,seconds=remaining();
 ctx.fillStyle='#09141d';ctx.fillRect(0,0,576,304);
 const light=ctx.createRadialGradient(288,152,16,288,152,302);
 light.addColorStop(0,'#e4a75624');light.addColorStop(1,'#e4a75600');
 ctx.fillStyle=light;ctx.fillRect(0,0,576,304);
 ctx.textAlign='center';ctx.fillStyle='#efc679';ctx.font='bold 31px DM, sans-serif';
 ctx.fillText('moove  ·  '+(floating.completed?'Complete':timerLabel()),288,63);
 ctx.font='bold '+(t.minutes>=60?106:136)+'px DM, sans-serif';
 ctx.fillStyle='#fff6dd';ctx.shadowColor='#ffbb67a8';ctx.shadowBlur=22;
 ctx.fillText(clockText(floating.completed?0:seconds),288,201,542);ctx.shadowBlur=0;
 ctx.font='31px DM, sans-serif';ctx.fillStyle='#e3d9c3';
 ctx.fillText(t.end?endLabel():hours(t.minutes)+(floating.completed?' focused':' session'),288,262);
 ctx.fillStyle='#36414a';ctx.fillRect(0,293,576,11);ctx.fillStyle='#f6c76b';ctx.fillRect(0,293,576*seconds/(t.minutes*60),11);
 track.requestFrame?.();
}
function syncFloat(){
 const el=$('[data-act="float"] span');
 if(el)el.textContent=floating?'Close floating timer':'Float timer';
}
function releaseFloat(player){
 if(!floating||floating.player!==player)return;
 const {track}=floating;
 floating=null;
 track.stop();player.pause();player.srcObject=null;player.remove();syncFloat();
}
async function toggleFloat(){
 if(floating){
  const player=floating.player;
  try{
   if(document.pictureInPictureElement===player)await document.exitPictureInPicture();
   else if(player.webkitPresentationMode==='picture-in-picture')player.webkitSetPresentationMode('inline');
  }catch{}
  releaseFloat(player);return;
 }
 const player=document.createElement('video');
 try{
  const canvas=document.createElement('canvas');canvas.width=576;canvas.height=304;
  const ctx=canvas.getContext('2d',{alpha:false});
  const stream=canvas.captureStream(2);
  const track=stream.getVideoTracks()[0];
  floating={player,ctx,track};
  player.muted=true;player.playsInline=true;player.className='float-source';
  player.setAttribute('aria-hidden','true');player.srcObject=stream;
  document.body.append(player);
  player.addEventListener('leavepictureinpicture',()=>releaseFloat(player),{once:true});
  player.addEventListener('webkitpresentationmodechanged',()=>{if(player.webkitPresentationMode==='inline')releaseFloat(player)});
  track.addEventListener('ended',()=>releaseFloat(player));
  drawFloat();
  await player.play();
  if(floating?.player!==player)return;
  if(document.pictureInPictureEnabled&&player.requestPictureInPicture)await player.requestPictureInPicture();
  else if(player.webkitSupportsPresentationMode?.('picture-in-picture'))player.webkitSetPresentationMode('picture-in-picture');
  else throw Error('Picture in Picture unavailable');
  syncFloat();
 }catch{releaseFloat(player);if(page==='focus')chatSettings(true)}
}
function tick(){
 const t=db.timer,s=remaining();
 if(t.end&&s===0){
  if(floating)floating.completed=true;
  db.sessions.push({date:keyOf(new Date(t.end)),min:t.minutes});
  db.timer=blankTimer(t.minutes,t.task);save();
  if(page==='focus'||page==='stats')render();else tick();
  finishAlarm(t);return;
 }
 if($('#time')){
  const pct=100*s/(t.minutes*60);
  $('#time').textContent=clockText(s);
  $('.orbit .fill').setAttribute('stroke-dasharray',pct+' 100');
  $('.orbit .spark').setAttribute('transform','rotate('+pct*3.6+' 120 120)');
 }
 if($('#mini'))$('#mini').textContent=t.end&&page!=='focus'?clockText(s):'';
 drawFloat();
}

function render(){
 navigation();
 // Keep the chat frame and any unsent draft attached while the timer changes.
 if(page==='focus' && view.querySelector('#focus-chat')){
  const next=document.createElement('template');next.innerHTML=focus();
  for(const cls of ['.page-head','.focus-panel'])view.querySelector(cls).replaceWith(next.content.querySelector(cls));
 }else{
  view.innerHTML=({home,calendar,tasks,stats,focus})[page]();
  if(page!=='focus')currentRoom='';
 }
 tick();
}
function route(p){
 if(p==='home')selected=today;
 page=p;filter='All';query='';render();window.scrollTo(0,0);
}
function modal(title,body){
 sheet.innerHTML='<div class="modal-title"><h2 id="dialog-title">'+esc(title)+'</h2>'+btn('close','Close','close')+'</div>'+body;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;
}
function options(arr,val){
 return arr.map(o=>'<option '+(o===val?'selected':'')+'>'+esc(o)+'</option>').join('');
}
function select(name,title,opts,v){
 return `<label>${title}<span class="select"><select name="${name}">${options(opts,v)}</select>${icon('down',16)}</span></label>`;
}
function edit(type,a=null,d=selected){
 if(!a&&page==='tasks')d=today;
 editor={a,d,type};
 const item=a||{date:d,priority:'Medium',category:type==='Task'?'Personal':'Work',duration:type==='Task'?30:60,time:type==='Event'?'09:00':'',repeat:'None'};
 const series=a&&a.repeat!=='None';
 modal((a?'Edit ':'New ')+type.toLowerCase(),`<form id="plan-form">
 <div class="seg">${['Task','Event'].map(k=>`<button type="button" data-act="type" aria-pressed="${k===type}" data-k="${k}">${k}</button>`).join('')}</div>
 <label>Title<input name="title" required autocomplete="off" maxlength="120" placeholder="What’s on your schedule?" value="${esc(item.title)}" ${a?'':'autofocus'}></label>
 <div class="pair"><label>Date<input name="date" type="date" min="1900-01-01" max="9999-12-31" required value="${d}"></label><label>Start time<input name="time" type="time" value="${item.time}"></label></div>
 <div class="pair"><label>Duration (min)<input name="duration" type="number" min="1" max="1440" inputmode="numeric" required value="${item.duration}"></label>${select('priority','Priority',['Low','Medium','High'],item.priority)}</div>
 <div class="pair">${select('category','Category',Object.keys(cats),item.category)}${series?select('scope','Apply to',['This occurrence','This and future'],'This occurrence'):select('repeat','Repeat',['None','Daily','Weekdays','Weekly','Monthly'],item.repeat)}</div>
 ${series?'<div id="series-options" hidden>'+select('repeat','Repeat',['None','Daily','Weekdays','Weekly','Monthly'],item.repeat)+'</div>':''}
 <label id="until-wrap" hidden>Repeat until (optional)<input type="date" name="until" value="${item.until||''}"></label>
 <label>Notes<textarea rows="2" name="notes" maxlength="3000" placeholder="Details or location">${esc(item.notes)}</textarea></label>
 <div id="form-error" role="alert"></div>
 <div class="form-end">${a?btn('remove','Delete '+type.toLowerCase(),'trash','danger'):''}<button class="gold" type="submit">${a?'Save changes':'Add '+type.toLowerCase()}</button></div></form>`);
 updateForm();
}
function updateForm(){
 const form=$('#plan-form');if(!form)return;
 const f=form.elements,one=f.scope&&f.scope.value==='This occurrence';
 if(f.scope)$('#series-options').hidden=one;
 $('#until-wrap').hidden=one||f.repeat.value==='None';
 f.until.disabled=$('#until-wrap').hidden;
 f.until.min=f.date.value;
}
function exclude(a,d,future){
 if(a.repeat==='None'||future&&a.date===d)db.items=db.items.filter(i=>i!==a);
 else if(future){
 a.until=plus(d,-1);a.checked=a.checked.filter(s=>s<d);a.skip=a.skip.filter(s=>s<d);
 }else{a.skip.push(d);a.checked=a.checked.filter(s=>s!==d)}
}
function submitPlan(form){
 const {a,d,type}=editor,f=Object.fromEntries(new FormData(form)), title=f.title.trim();
 if(!title){$('#form-error').textContent='Enter a title.';return}
 if(type==='Event'&&f.time&&mins(f.time)+Number(f.duration)>1440){$('#form-error').textContent='Please end this event by midnight.';return}
 const one=f.scope==='This occurrence',series=a&&a.repeat!=='None',done=a?.checked.includes(d);
 if(!one&&f.repeat==='Weekdays'&&day(f.date).getDay()%6===0){$('#form-error').textContent='Choose a weekday for the first date.';return}
 const repeat=one?'None':f.repeat,until=repeat==='None'?'':f.until||'';
 const item={id:a&&(!series||(!one&&d===a.date))?a.id:uid(),title,date:f.date,time:f.time,duration:Number(f.duration),type,category:f.category,priority:f.priority,repeat,until,notes:f.notes.trim(),skip:[],checked:done?[f.date]:[],sample:false};
 if(series&&!one&&repeat!=='None'){
 item.skip=a.skip.filter(s=>s>d&&s>f.date&&(!until||s<=until));
 item.checked.push(...a.checked.filter(s=>s>d&&s>f.date&&occurs(item,s)));
 }
 if(a)exclude(a,d,!one);
 db.items.push(item);selected=item.date;filter='All';query='';save();sheet.close();render();notice(a?'Changes saved':type+' added');
}

function settings(){
 const file=location.protocol==='file:';
 modal('Settings',`<form id="prefs">
 ${nameField()}
 <div class="pair">${select('first','Week starts on',['Monday','Sunday'],db.first?'Monday':'Sunday')}${select('format','Time format',['12-hour','24-hour'],db.military?'24-hour':'12-hour')}</div>
 <label>Weekly capacity (hours)<input type="number" step="0.5" min="0.5" max="168" name="capacity" value="${db.capacity}" required></label>
 <button class="gold">Save settings</button></form>
 <section class="data"><h3>${icon('cloud')}<span class="status">${ready}</span></h3>
 ${!file&&!window.matchMedia('(display-mode: standalone)').matches&&!navigator.standalone?`<p>For offline use, add moove to your home screen from the browser menu or the Share menu. Open the installed app once online and wait for “Ready offline”.</p>${deferredInstall?'<button data-act="install" class="secondary">Install moove</button>':''}`:''}
 <p>Plans stay in this browser on this device. Export a backup before clearing browser data or changing devices.</p>
 <div class="pair"><button data-act="export" class="secondary">${icon('download',17)}Export</button><button class="secondary" data-act="import">${icon('upload',17)}Restore</button></div><input type="file" id="restore" accept=".json,application/json" hidden>
 <p id="import-error" role="alert"></p>${sampleBar()}</section>`);
}
let pendingRestore;
function exportData(){
 const link=document.createElement('a');
 link.download='moove-'+today+'.json';
 link.href=URL.createObjectURL(new Blob([JSON.stringify({app:'moove',version:1,data:db})],{type:'application/json'}));
 sheet.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
const validDate=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&s>='1900-01-01'&&keyOf(day(s))===s;
function validData(data){
 if(data.archivedTasks!==undefined&&(!Number.isSafeInteger(data.archivedTasks)||data.archivedTasks<0||data.archivedTasks>1e9))return false;
 const ids=new Set();
 return typeof data.name==='string'&&data.name.length<=NAME_LIMIT&&[0,1].includes(data.first)&&typeof data.military==='boolean'&&typeof data.capacity==='number'&&data.capacity>=.5&&data.capacity<=168&&
 Array.isArray(data.sessions)&&data.sessions.every(t=>validDate(t.date)&&validMinutes(t.min))&&Array.isArray(data.items)&&data.items.every(a=>{
 if(typeof a.id!=='string'||!/^[a-z0-9]{1,80}$/.test(a.id)||ids.has(a.id))return false;
 ids.add(a.id);
 return typeof a.title==='string'&&a.title.length<=120&&typeof a.notes==='string'&&a.notes.length<=3000&&validDate(a.date)&&
 (a.until===''||validDate(a.until)&&a.until>=a.date)&&['Low','Medium','High'].includes(a.priority)&&['Task','Event'].includes(a.type)&&Object.hasOwn(cats,a.category)&&['None','Weekly','Daily','Weekdays','Monthly'].includes(a.repeat)&&
 typeof a.time==='string'&&(!a.time||/^([01]\d|2[0-3]):[0-5]\d$/.test(a.time))&&Number.isInteger(a.duration)&&a.duration>0&&a.duration<=1440&&Array.isArray(a.skip)&&a.skip.every(validDate)&&Array.isArray(a.checked)&&a.checked.every(validDate)&&typeof a.sample==='boolean';
 });
}
async function restoreFile(file){
 if(!file)return;
 try{
 const b=JSON.parse(await file.text());
 if(!['moove','Zoltraak','Tsuki'].includes(b.app)||b.version!==1||!validData(b.data))throw Error();
 pendingRestore={...b.data,timer:blankTimer(validMinutes(b.data.timer?.minutes)?b.data.timer.minutes:25)};
 modal('Restore backup?',`<p>Replace this device’s plans, rank and settings with the backup containing ${b.data.items.length} plans? The current timer will reset.</p><div class="pair"><button data-act="settings" class="secondary">Cancel</button><button data-act="confirm-restore" class="gold">Restore</button></div>`);
 }catch{if($('#import-error'))$('#import-error').textContent='Could not read this file. Choose a valid moove backup.'}
}
function removeItems(fn,message){
 const before=JSON.parse(JSON.stringify(db.items));fn();
 const banked=taskCredits(before)-taskCredits(db.items);
 db.archivedTasks=(db.archivedTasks||0)+banked;
 const removed=before.filter(item=>!db.items.some(a=>a.id===item.id));
 const changed=before.filter(item=>!removed.includes(item)&&JSON.stringify(item)!==JSON.stringify(db.items.find(a=>a.id===item.id)));
 save();sheet.close();render();
 notice(message,()=>{
  db.archivedTasks-=banked;
  db.items.push(...removed);
  for(const item of changed){
   const current=db.items.find(a=>a.id===item.id);
   if(!current)continue;
   current.until=item.until;
   current.checked=[...new Set([...item.checked,...current.checked])];current.skip=item.skip;
  }
  save();render()
 });
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');
 if(!b)return;
 const {act,id,date,i,k}=b.dataset;
 const a=id&&db.items.find(o=>o.id===id);
 if(id&&!a)return;
 if(links.some(([t])=>t===act)){route(act);return}
 switch(act){
 case 'today':selected=today;break;
 case 'week-prev':case 'week-next':selected=plus(selected,act==='week-next'?7:-7);break;
 case 'month-prev':case 'month-next':{
 let t=day(selected),n=t.getDate();t.setDate(1);t.setMonth(t.getMonth()+(act==='month-next'?1:-1));t.setDate(Math.min(n,new Date(t.getFullYear(),t.getMonth()+1,0).getDate()));selected=keyOf(t);break}
 case 'day':selected=date;break;
 case 'chart':selected=date;page='home';filter='All';render();$('.week').scrollIntoView({block:'start'});return;
 case 'quote':quote=Number(i);$('.quote').outerHTML=quoteCard();return;
 case 'search':route('tasks');$('#query').focus();return;
 case 'settings':return settings();
 case 'edit-name':return editName();
 case 'clear-name':return applyName('');
 case 'add':case 'event':return edit(act==='event'?'Event':'Task');
 case 'edit':return edit(a.type,a,date);
 case 'type':{
 editor.type=k;$('#dialog-title').textContent=(editor.a?'Edit ':'New ')+k.toLowerCase();
 sheet.querySelectorAll('[data-act="type"]').forEach(el=>el.setAttribute('aria-pressed',el===b));
 if(!editor.a)$('#plan-form .gold').textContent='Add '+k.toLowerCase();return}
 case 'check':return markPlan(a,date);
 case 'ranks':$('#toast').hidden=true;return showRanks();
 case 'filter':modal('Show plans','<div class="choices">'+filters.map((f,i)=>`<button data-act="choose" data-i="${i}" aria-pressed="${f===filter}">${f}${f===filter?icon('check'):''}</button>`).join('')+'</div>');return;
 case 'choose':filter=filters[i];sheet.close();break;
 case 'clear':filter='All';query='';break;
 case 'remove':{
 const series=editor.a.repeat!=='None';
 modal('Delete '+editor.type.toLowerCase()+'?',`<p>${esc(editor.a.title)}</p><div class="choices">${series?'<button class="danger" data-act="once">Delete this occurrence</button><button class="danger" data-act="future">Delete this and future</button>':''}<button class="danger" data-act="delete">${series?'Delete entire series':'Delete'}</button><button data-act="close">Cancel</button></div>`);return}
 case 'delete':case 'once':case 'future':return removeItems(()=>{if(act==='delete')db.items=db.items.filter(o=>o.id!==editor.a.id);else exclude(editor.a,editor.d,act==='future')},'Plan deleted');
 case 'clean':modal('Remove samples?',`<p>All sample plans will be removed. Plans you added or edited will stay.</p><div class="pair"><button class="secondary" data-act="close">Cancel</button><button class="gold" data-act="confirm-clean">Remove</button></div>`);return;
 case 'confirm-clean':return removeItems(()=>{db.items=db.items.filter(a=>!a.sample)},'Samples removed');
 case 'undo':if(undo)undo();undo=null;$('#toast').hidden=true;return;
 case 'close':sheet.close();return;
 case 'custom':return durationDialog();
 case 'length':return setDuration(Number(i));
 case 'reset':disarm();db.timer=blankTimer(db.timer.minutes,db.timer.task);save();break;
 case 'timer':return toggleTimer();
 case 'chats':return chatSettings();
 case 'discord':return openRoom();
 case 'join-room':return roomCommand(b.dataset.signed==='yes'?'logout':'login');
 case 'room-edit':return openRoom(true);
 case 'reload-room':return openRoom(false,currentRoom);
 case 'close-room':return closeRoom();
 case 'forget-room':try{localStorage.removeItem(roomKey)}catch{}return openRoom(true);
 case 'messenger':return personalChats();
 case 'personal-float':sheet.close();return toggleFloat();
 case 'music':if(db.timer.end&&!armedUntil&&alarmPrefs().volume){armAlarm();render()}return soundMenu();
 case 'listen':return previewMusic();
 case 'float':return toggleFloat();
 case 'export':exportData();return;
 case 'import':$('#restore').click();return;
 case 'confirm-restore':if(pendingRestore){disarm();db=pendingRestore;pendingRestore=null;save();sheet.close();route('home');notice('Backup restored')}return;
 case 'install':deferredInstall?.prompt();deferredInstall=null;sheet.close();return;
 default:return;
 }
 render();
});
document.addEventListener('input',e=>{
 if(e.target.closest('#duration-form'))durationValue();
 if(e.target.id==='volume'){
  const v=+e.target.value;
  $('#loudness').textContent=v?v+'%':'Muted';
  if(audition)audition.gain.gain.value=v/100;
  if(!v)stopPreview();
  $('[data-act="listen"]').disabled=!v;
 }
 if(e.target.closest('#room-form'))$('#channel-error').textContent='';
 if(e.target.closest('#name-form'))e.target.setCustomValidity('');
 if(e.target.id==='query'){query=e.target.value;$('#results').innerHTML=results()}
 if(e.target.closest('#plan-form'))updateForm();
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='tone')stopPreview();
 if(t.dataset.chat){
  db.chatApps=Array.from(sheet.querySelectorAll('input[data-chat]:checked'),n=>n.dataset.chat);
  save();render();return;
 }
 if(t.id==='focus-task'){db.timer.task=t.value;save()}
 if(t.id==='restore'){restoreFile(t.files[0]);t.value=''}
});
document.addEventListener('submit',e=>{
 e.preventDefault();
 if(e.target.id==='room-form')return connectRoom(e.target);
 if(e.target.id==='music-form'){
  stopPreview();db.alarm=musicChoice();save();sheet.close();armAlarm();render();return;
 }
 if(e.target.id==='duration-form'){
  const m=durationValue();
  if(m){sheet.close();setDuration(m)}
  return;
 }
 if(e.target.id==='plan-form')return submitPlan(e.target);
 if(e.target.id==='name-form'){
 const input=e.target.elements.namedItem('name');
 if(!input.value.trim()){
 input.setCustomValidity('Please enter your name.');input.reportValidity();return;
 }
 return applyName(input.value);
 }
 if(e.target.id==='prefs'){
 const f=Object.fromEntries(new FormData(e.target));
 setDisplayName(f.name);db.first=f.first==='Monday'?1:0;db.military=f.format==='24-hour';db.capacity=+f.capacity;
 save();sheet.close();render();notice('Settings saved');
 }
});
sheet.addEventListener('close',stopPreview);
sheet.addEventListener('click',e=>{
 if(e.target!==sheet)return;
 const r=sheet.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close();
});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e});
window.addEventListener('appinstalled',()=>{deferredInstall=null;notice('moove installed')});
window.addEventListener('storage',e=>{
 if(e.key===STORE&&e.newValue){
 const updated=JSON.parse(e.newValue);
 if(armedUntil&&updated.timer.end!==armedUntil&&!ringDialog){
  const ended=armedUntil===db.timer.end&&!updated.timer.end&&Date.now()>=armedUntil&&updated.sessions.length>db.sessions.length;
  if(ended)finishAlarm(db.timer);else disarm();
 }
 const changed=JSON.stringify(db.alarm)!==JSON.stringify(updated.alarm);
 db=updated;
 if(changed&&db.timer.end&&soundContext)armAlarm();
 if(undo){undo=null;$('#toast').hidden=true;}if(sheet.open){sheet.close();notice('Plans changed in another tab')}render()}
});
function refresh(){
 const d=localDay();if(d!==today){if(selected===today)selected=d;today=d;render()}
 tick();
}
window.addEventListener('pageshow',refresh);
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden){
  refresh();
  if(db.timer.end&&armedUntil&&soundContext&&Math.abs((alarmSound.start-soundContext.currentTime)-(armedUntil-Date.now())/1000)>.6)armAlarm();
 }
});
setInterval(refresh,1000);
function statusText(msg){ready=msg;document.querySelectorAll('.status').forEach(el=>el.textContent=msg)}
async function offline(){
 if(location.protocol==='file:')return;
 if(!('serviceWorker' in navigator))return statusText('Offline setup unavailable');
 const timeout=setTimeout(()=>statusText('Offline setup incomplete'),25000);
 try{
 const root=new URL('./',location.href).href;
 const previous=await navigator.serviceWorker.getRegistration(root);
 const existing=previous?.scope===root?previous:null;
 const setup=navigator.serviceWorker.register('./planner-sw.js',{updateViaCache:'none'});
 const reg=existing?.active?existing:await setup;
 if(existing?.active)setup.catch(()=>{});
 const check=async()=>{
 const worker=reg.active;
 if(!worker||worker.state!=='activated')return;
 const channel=new MessageChannel();
 channel.port1.onmessage=e=>{clearTimeout(timeout);statusText(e.data?'Ready offline':'Offline setup incomplete');channel.port1.close()};
 worker.postMessage('check',[channel.port2]);
 };
 navigator.serviceWorker.addEventListener('controllerchange',check);
 const pending=reg.installing||reg.waiting||reg.active;
 if(pending&&pending.state!=='activated')pending.addEventListener('statechange',check);
 await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(reject,18000))]);
 await check();
 }catch{clearTimeout(timeout);statusText('Offline setup unavailable')}
}
save();warnStorage();render();offline();

