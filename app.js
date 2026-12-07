/* ============ sidebar ============ */
const ICON = {
  home:'<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
  studies:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  course:'<path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2z"/><path d="M8 8h6"/>',
  brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',
  map:'<circle cx="6" cy="6" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="9" cy="18" r="2"/><path d="M8 6.5l8 1.2M7 8l1.6 8M10.8 17l5.6-7.6"/>',
  compounds:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/>',
  stack:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  calories:'<path d="M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-3 0-5 0-7z"/>',
  log:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/>',
  community:'<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M14 20c0-2 1.5-4 4-4s3 1.5 3 4"/>',
  posts:'<path d="M4 5h16v11H8l-4 4z"/>',
  notebook:'<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6z"/><path d="M6 3v18M10 8h5"/>',
  shop:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  coaching:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  suggest:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>'
};
// live: true = built and clickable. Everything else is shown but does nothing yet.
const NAV = [
  {group:null, items:[["home","Home",true]]},
  {group:"Study", items:[["studies","Studies"],["course","Course",true],["brain","Brain map"]]},
  {group:"Tools", items:[["compounds","Compounds",true],["stack","Stack",true],["calories","Calories"],["log","Protocol log"]]},
  {group:"Community", items:[["community","Community"],["posts","Posts"],["notebook","Notebook"]]},
  {group:"Services", items:[["shop","Shop",true],["coaching","Coaching"]]},
  {group:"Feedback", items:[["suggest","Suggest"]]}
];
const sideNav=document.getElementById("sideNav");
sideNav.innerHTML=NAV.map(g=>`<div class="group">${g.group?`<h6>${g.group}</h6>`:""}${
  g.items.map(([id,label,live])=>`<button type="button" class="item ${live?"":"off"}" ${live?`data-go="${id}"`:`aria-disabled="true" tabindex="-1"`} data-id="${id}">
    <svg viewBox="0 0 24 24">${ICON[id]}</svg><span>${label}</span></button>`).join("")
}</div>`).join("");

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-go]");
  if(!b) return;
  go(b.dataset.go);
  closeMenu();
});

/* mobile menu */
const side=document.getElementById("side"), menuBtn=document.getElementById("menuBtn");
function closeMenu(){side.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");}
menuBtn.addEventListener("click",e=>{e.stopPropagation();const o=side.classList.toggle("open");menuBtn.setAttribute("aria-expanded",String(o));});
document.addEventListener("click",e=>{if(side.classList.contains("open")&&!side.contains(e.target)&&e.target!==menuBtn)closeMenu();});

/* ============ state ============ */
let done=new Set(), canSave=true;
const KEY="pharmora.progress.v1";
try{const raw=localStorage.getItem(KEY);if(raw)done=new Set(JSON.parse(raw));}catch(e){canSave=false;}
function save(){if(!canSave)return;try{localStorage.setItem(KEY,JSON.stringify([...done]));}catch(e){canSave=false;}}

/* ============ routing ============ */
const SECTIONS=["home","course","lesson","compounds","compound","stack","shop","product"];
const NAV_OF={lesson:"course",compound:"compounds",product:"shop"};
const content=document.getElementById("content");
function go(id,push=true){
  SECTIONS.forEach(s=>document.getElementById(s).hidden=(s!==id));
  const navId = NAV_OF[id] || id;
  sideNav.querySelectorAll(".item").forEach(b=>b.classList.toggle("active",b.dataset.id===navId));
  if(push && !NAV_OF[id]) location.hash=id;
  if(id==="home") renderHome();
  if(id==="course") renderCourse();
  if(id==="compounds") renderCompounds();
  if(id==="stack") renderStack();
  if(id==="shop") renderShop();
  content.scrollTop=0;
}

/* ============ home ============ */
function nextLesson(){return LESSONS.find(l=>!done.has(l.id))||null;}
function renderHome(){
  document.getElementById("lessonCount").innerHTML=
    `${LESSONS.length}<span>lessons</span> &nbsp; ${COMPOUNDS.length}<span>compounds</span>`;
  const next=nextLesson();
  const ct=document.getElementById("contTitle"), cs=document.getElementById("contSub"), cb=document.getElementById("contBtn");
  if(next){
    ct.textContent=`Lesson ${lessonNo(next)}: ${next.title}`;
    cs.textContent=done.size?"Continue where you left off":"Start here";
    cb.textContent=done.size?"Continue":"Start";
    cb.onclick=()=>openLesson(next.id);
  }else{
    ct.textContent="All written lessons finished";
    cs.textContent="More lessons are on the way";
    cb.textContent="Review";
    cb.onclick=()=>go("course");
  }
  const fdone=LESSONS.filter(l=>l.unit&&done.has(l.id)).length;
  const pct=Math.round(fdone/TOTAL_PLANNED*100);
  document.getElementById("homeBar").style.width=pct+"%";
  document.getElementById("homeBarLabel").textContent=fdone?`${fdone} of ${TOTAL_PLANNED} Foundations lessons finished`:"No lessons finished yet";
  document.getElementById("unitMini").innerHTML=UNITS.map(u=>{
    const ls=LESSONS.filter(l=>l.unit===u.n);
    const on=ls.length&&ls.every(l=>done.has(l.id));
    return `<div class="${on?"on":""}"><b>Unit ${u.n}</b>${u.title}</div>`;
  }).join("");
}

/* search over lessons + glossary */
const sInput=document.getElementById("searchInput"), sRes=document.getElementById("searchResults");
sInput.addEventListener("input",()=>{
  const q=sInput.value.trim().toLowerCase();
  if(q.length<2){sRes.innerHTML="";return;}
  const strip=h=>h.replace(/<[^>]+>/g," ");
  const cs=COMPOUNDS.filter(c=>compoundMatches(c,q)).slice(0,5);
  const ls=LESSONS.filter(l=>l.title.toLowerCase().includes(q)||strip(l.body).toLowerCase().includes(q)).slice(0,5);
  const terms=Object.keys(GLOSSARY).filter(t=>t.toLowerCase().includes(q)).slice(0,4);
  let html=cs.map(c=>`<button type="button" data-copen="${c.id}"><b>${c.name}</b><br><small>${catName(c.cat)} · ${c.summary}</small></button>`).join("");
  html+=ls.map(l=>{const pl=placeOf(l);return `<button type="button" data-open="${l.id}">Lesson ${lessonNo(l)}: ${l.title}<br><small>${pl?`${pl.course.title} · ${pl.branch.title}`:""}</small></button>`;}).join("");
  html+=terms.map(t=>{
    const first=LESSONS.find(l=>l.body.includes(`data-t="${t}"`));
    return `<button type="button" ${first?`data-open="${first.id}"`:""}><b>${t}</b><br><small>${GLOSSARY[t]}</small></button>`;
  }).join("");
  sRes.innerHTML=html||`<p class="bar-label" style="text-align:center">Nothing matches "${sInput.value.replace(/</g,"&lt;")}" yet.</p>`;
  sRes.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openLesson(+b.dataset.open)));
  sRes.querySelectorAll("[data-copen]").forEach(b=>b.addEventListener("click",()=>openCompound(b.dataset.copen)));
});

/* ============ course ============ */
/* One tab per course, a numbered branch list, and the selected branch's
   lessons. Foundations is a finished course; the others are listed with the
   branches we know of so the roadmap is visible. */
let curCourse="foundations", curBranch=null;

const branchLessons = br =>
  br.units   ? LESSONS.filter(l=>br.units.includes(l.unit)) :
  br.lessons ? br.lessons.map(id=>LESSONS.find(l=>l.id===id)).filter(Boolean) : [];
const courseLessons = c => c.branches.reduce((n,br)=>n+branchLessons(br).length,0);
// Lessons are numbered from 1 within their own course. The id stays unique
// across the site; only the number shown to the reader restarts.
const LESSON_NO = (()=>{ const m={};
  COURSES.forEach(c=>{ let i=0; c.branches.forEach(br=>branchLessons(br).forEach(l=>{m[l.id]=++i;})); });
  return m; })();
const lessonNo = l => LESSON_NO[l.id] || l.id;
const courseDone = c => c.branches.reduce((n,br)=>n+branchLessons(br).filter(l=>done.has(l.id)).length,0);

function renderCourse(){
  const tabs=document.getElementById("courseTabs");
  tabs.innerHTML=COURSES.map(c=>{
    const n=courseLessons(c);
    const fin=courseDone(c);
    return `<button type="button" class="ctab ${c.id===curCourse?"on":""} ${n?"":"empty"}" data-course="${c.id}">
      <b>${c.title}</b><small>${n?`${fin} / ${n} lessons`:"In writing"}</small></button>`;
  }).join("");
  tabs.querySelectorAll("[data-course]").forEach(b=>b.addEventListener("click",()=>{
    curCourse=b.dataset.course; curBranch=null; renderCourse();
  }));

  const c=COURSES.find(x=>x.id===curCourse)||COURSES[0];
  document.getElementById("courseHead").innerHTML=`<h2>${c.title}</h2><p>${c.blurb}</p>`;
  if(!curBranch||!c.branches.some(br=>br.id===curBranch)){
    const f=c.branches.find(br=>branchLessons(br).some(l=>!done.has(l.id)))
         || c.branches.find(br=>branchLessons(br).length)
         || c.branches[0];
    curBranch=f?f.id:null;
  }

  const list=document.getElementById("branchList");
  list.innerHTML=c.branches.map(br=>{
    const ls=branchLessons(br);
    const fin=ls.filter(l=>done.has(l.id)).length;
    const written=ls.length>0;
    const pct=written?Math.round(fin/ls.length*100):0;
    return `<button type="button" class="branch ${br.id===curBranch?"on":""} ${written?"":"off"}"
      ${written?`data-branch="${br.id}"`:'aria-disabled="true" tabindex="-1"'}>
      <span class="bnum">${String(br.n).padStart(2,"0")}</span>
      <span class="bmain">
        <span class="btitle">${br.title}</span>
        <span class="bmeta">${written?`${fin} / ${ls.length} complete`:`${br.planned} lessons · being written`}</span>
        <span class="bbar"><i style="width:${pct}%"></i></span>
      </span>
    </button>`;
  }).join("")
   + (c.moreBranches?`<p class="bmore">${c.moreBranches} further branches to come.</p>`:"")
   + (c.branches.length?"":`<p class="bmore">The branch list for this course has not been written yet.</p>`);
  list.querySelectorAll("[data-branch]").forEach(b=>b.addEventListener("click",()=>{
    curBranch=b.dataset.branch; renderCourse();
  }));

  renderBranch(c);
}

function renderBranch(c){
  const body=document.getElementById("branchBody");
  const br=c.branches.find(x=>x.id===curBranch);
  if(!br){
    body.innerHTML=`<p class="unwritten">Nothing is written for ${c.title} yet. Foundations is the finished course.</p>`;
    return;
  }
  const ls=branchLessons(br);
  if(!ls.length){
    body.innerHTML=`<div class="bhead"><h3>${br.title}</h3><span>${br.planned} lessons planned</span></div>
      <p class="unwritten">This branch is being written.</p>`;
    return;
  }
  const fin=ls.filter(l=>done.has(l.id)).length;
  const grid=l=>`<button class="lesson-btn" type="button" data-lesson="${l.id}">
      <span class="n">${lessonNo(l)}</span>
      <span><span class="t">${l.title}</span>${done.has(l.id)?'<span class="done">Finished</span>':""}</span>
    </button>`;
  // A branch that is one unit shows its lessons directly; only a branch
  // spanning several units needs them grouped.
  const single=!br.units || br.units.length===1;
  body.innerHTML=`
    <div class="bhead"><h3>${br.title}</h3><span>${fin} of ${ls.length} complete</span></div>
    ${single ? `<div class="lessons">${ls.map(grid).join("")}</div>`
      : br.units.map(n=>{
          const u=UNITS.find(x=>x.n===n), list=LESSONS.filter(l=>l.unit===n);
          const uf=list.filter(l=>done.has(l.id)).length;
          return `<details class="unitbox"${list.some(l=>!done.has(l.id))?" open":""}>
            <summary><span class="unum">Unit ${n}</span><span class="utitle">${u.title}</span>
              <span class="umeta">${uf===list.length?"Finished":`${uf} / ${list.length}`}</span></summary>
            <div class="lessons">${list.map(grid).join("")}</div>
          </details>`;
        }).join("")}`;
  body.querySelectorAll("[data-lesson]").forEach(b=>b.addEventListener("click",()=>openLesson(+b.dataset.lesson)));
}

// Which course and branch hold this lesson.
function placeOf(l){
  if(!l) return null;
  for(const c of COURSES){
    for(const br of c.branches){
      if(br.units && br.units.includes(l.unit)) return {course:c, branch:br};
      if(br.lessons && br.lessons.includes(l.id)) return {course:c, branch:br};
    }
  }
  return null;
}

/* ============ reader ============ */
// Answer options are shuffled each time a lesson opens, so position never gives the answer away.
function shuffled(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
let current=null, answered=false, place=null, siblings=[];
function openLesson(id){
  const l=LESSONS.find(x=>x.id===id); if(!l) return;
  current=l; answered=done.has(id);
  place=placeOf(l);
  siblings=place?branchLessons(place.branch):[l];
  const el=document.getElementById("readerBody");
  el.innerHTML=`
    <button class="crumb" type="button" id="backBtn">${place?`${place.course.title} / ${place.branch.title}`:"Course"}</button>
    <h2>${l.title}</h2>
    <p class="meta">Lesson ${siblings.indexOf(l)+1} of ${siblings.length}${place&&place.branch.units?` · ${UNITS.find(u=>u.n===l.unit).title}`:""}</p>
    ${l.body}
    <div id="defSlot"></div>
    <div class="takeaway"><b>Key takeaway</b>${l.key}</div>
    <div class="quiz">
      <h4>${l.q.q}</h4>
      <div>${shuffled(l.q.opts.map((_,i)=>i)).map(i=>`<button class="opt" type="button" data-i="${i}">${l.q.opts[i]}</button>`).join("")}</div>
      <p class="feedback" id="fb"></p>
    </div>
    <div class="reader-foot" id="foot"></div>`;
  el.querySelector("#backBtn").addEventListener("click",()=>backToTrack());
  el.querySelectorAll(".term").forEach(t=>t.addEventListener("click",()=>showDef(t.dataset.t)));
  el.querySelectorAll(".opt").forEach(b=>b.addEventListener("click",()=>answer(+b.dataset.i)));
  renderFoot();
  go("lesson");
}
// Returns to the branch that owns the open lesson, so the unit is still in view.
function backToTrack(){
  if(place){ curCourse=place.course.id; curBranch=place.branch.id; }
  go("course");
}
function showDef(word){
  const def=GLOSSARY[word], slot=document.getElementById("defSlot");
  slot.innerHTML=def?`<div class="defbox"><b>${word}</b>${def}</div>`:"";
  if(def) slot.scrollIntoView({block:"nearest",behavior:"smooth"});
}
function answer(i){
  if(document.querySelector(".opt:disabled")) return;
  answered=true;
  const q=current.q;
  document.querySelectorAll(".opt").forEach(b=>{
    const k=+b.dataset.i;
    b.disabled=true;
    if(k===q.a)b.classList.add("right");else if(k===i)b.classList.add("wrong");
  });
  document.getElementById("fb").textContent=(i===q.a?"Correct. ":"Not quite. ")+q.why;
  renderFoot();
}
function renderFoot(){
  const foot=document.getElementById("foot");
  const isDone=done.has(current.id);
  const i=siblings.indexOf(current);
  const prev=i>0?siblings[i-1]:null;
  const next=i>=0&&i<siblings.length-1?siblings[i+1]:null;
  foot.innerHTML=`
    ${prev?`<button class="btn ghost" type="button" id="prevBtn">Previous</button>`:""}
    <span class="spacer"></span>
    ${isDone?`<span class="bar-label" style="margin:0;color:var(--good)">Finished</span>`
            :`<button class="btn ghost" type="button" id="completeBtn" ${answered?"":"disabled"} title="${answered?"":"Answer the check first"}">Complete lesson</button>`}
    ${next?`<button class="btn" type="button" id="nextBtn">Next lesson</button>`:`<button class="btn" type="button" id="courseBtn">Finish branch</button>`}`;
  const on=(id,f)=>{const x=foot.querySelector(id);if(x)x.addEventListener("click",f);};
  on("#prevBtn",()=>openLesson(prev.id));
  on("#nextBtn",()=>openLesson(next.id));
  on("#courseBtn",()=>backToTrack());
  on("#completeBtn",()=>{done.add(current.id);save();renderFoot();});
}

/* ============ compounds ============ */
let cFilter="all", cQuery="";
const catName=k=>(CATEGORIES.find(c=>c.key===k)||{}).name||k;

function compoundMatches(c,q){
  if(!q) return true;
  const hay=[c.name,...(c.aliases||[]),c.cls,c.summary,catName(c.cat)].join(" ").toLowerCase();
  return hay.includes(q);
}
function renderCompounds(){
  const chips=document.getElementById("cChips");
  if(!chips.dataset.ready){
    chips.innerHTML=`<button type="button" class="chip" data-cat="all">All</button>`+
      CATEGORIES.map(c=>`<button type="button" class="chip" data-cat="${c.key}">${c.name}</button>`).join("");
    chips.addEventListener("click",e=>{
      const b=e.target.closest("[data-cat]"); if(!b) return;
      cFilter=b.dataset.cat; renderCompounds();
    });
    const inp=document.getElementById("cSearch");
    inp.addEventListener("input",()=>{cQuery=inp.value.trim().toLowerCase();renderCompounds();});
    chips.dataset.ready="1";
  }
  chips.querySelectorAll(".chip").forEach(b=>b.classList.toggle("on",b.dataset.cat===cFilter));

  const list=COMPOUNDS.filter(c=>(cFilter==="all"||c.cat===cFilter)&&compoundMatches(c,cQuery));
  const grid=document.getElementById("cGrid");
  document.getElementById("cCount").textContent =
    `${list.length} compound${list.length===1?"":"s"}${cFilter==="all"?"":" in "+catName(cFilter)}`;

  if(!list.length){
    grid.innerHTML=`<p class="unwritten">Nothing matches that yet. Try another name, or use Suggest to request it.</p>`;
    return;
  }
  list.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
  const blurb=cFilter==="all"?"":`<p class="cblurb">${(CATEGORIES.find(c=>c.key===cFilter)||{}).blurb||""}</p>`;
  grid.innerHTML=blurb+`<div class="lessons">${list.map(c=>`
    <button class="lesson-btn ccard" type="button" data-c="${c.id}">
      <span>
        <span class="t">${c.name}</span>
        <span class="ccat">${catName(c.cat)}</span>
        <span class="csum">${c.summary}</span>
        <span class="ev ev-${c.evidence}">${EVIDENCE[c.evidence].label}</span>
      </span>
    </button>`).join("")}</div>`;
  grid.querySelectorAll("[data-c]").forEach(b=>b.addEventListener("click",()=>openCompound(b.dataset.c)));
}

function openCompound(id){
  const c=COMPOUNDS.find(x=>x.id===id); if(!c) return;
  const sec=(title,items)=>items&&items.length?`<h3>${title}</h3><ul class="clist">${items.map(i=>`<li>${i}</li>`).join("")}</ul>`:"";
  const lessonLinks=(c.lessons||[]).map(n=>{
    const l=LESSONS.find(x=>x.id===n);
    return l?`<button type="button" class="lesson-link" data-l="${n}">Lesson ${lessonNo(l)}: ${l.title}</button>`:"";
  }).join("");
  const el=document.getElementById("compoundBody");
  el.innerHTML=`
    <button class="crumb" type="button" id="cBack">Compounds / ${catName(c.cat)}</button>
    <h2>${c.name}</h2>
    <p class="meta">${c.cls}${c.aliases&&c.aliases.length?` · Also called ${c.aliases.join(", ")}`:""}</p>
    <p class="csummary">${c.summary}</p>
    <div class="evbox ev-${c.evidence}">
      <b>${EVIDENCE[c.evidence].label}</b>
      <span>${c.evNote}</span>
    </div>
    ${sec("How it works",c.mech)}
    ${c.targets&&c.targets.length?`<h3>Acts on</h3><p class="tags">${c.targets.map(t=>`<span class="tag">${t}</span>`).join("")}</p>`:""}
    ${sec("What research reports",c.effects)}
    ${sec("Risks and side effects",c.risks)}
    ${sec("Interactions",c.inter)}
    <h3>Legal status</h3><p class="legal">${c.legal}</p>
    ${lessonLinks?`<h3>Learn the mechanism</h3><div class="lesson-links">${lessonLinks}</div>`:""}
    <p class="cdisclaim">No dosing information is given anywhere on Pharmora. Amounts depend on the person, and this page is a reference, not medical advice.</p>
    <div class="reader-foot"><button class="btn ghost" type="button" id="cBack2">All compounds</button></div>`;
  el.querySelector("#cBack").addEventListener("click",()=>go("compounds"));
  el.querySelector("#cBack2").addEventListener("click",()=>go("compounds"));
  el.querySelectorAll("[data-l]").forEach(b=>b.addEventListener("click",()=>openLesson(+b.dataset.l)));
  go("compound");
}

/* ============ stack ============ */
/* A reference lookup. It reports documented interactions between the selected
   compounds and the mechanism behind each, and deliberately does not judge a
   combination: no score, no verdict, no suggested additions, nothing saved. */
let picked=[];

// Does this compound carry the named property? Two are read from the compound
// data so they cannot drift out of step with it.
function hasProp(c,p){
  if(p==="any") return true;
  if(p==="aas") return c.cat==="aas";
  if(p==="preclinical") return c.evidence==="preclinical";
  return (PROPS[p]||[]).includes(c.id);
}
function matchRule(rule,sel){
  const involved=new Set();
  if(rule.need.ids){
    for(const id of rule.need.ids){
      if(!sel.some(c=>c.id===id)) return null;
      involved.add(id);
    }
  }
  for(const [prop,n] of (rule.need.props||[])){
    const hits=sel.filter(c=>hasProp(c,prop));
    if(hits.length<n) return null;
    hits.forEach(c=>involved.add(c.id));
  }
  return [...involved];
}
function findings(){
  const sel=picked.map(id=>COMPOUNDS.find(c=>c.id===id)).filter(Boolean);
  if(sel.length<2) return [];
  const out=[];
  for(const r of STACK_RULES){
    const inv=matchRule(r,sel);
    if(inv) out.push({rule:r, ids:inv});
  }
  return out.sort((a,b)=>SEV[a.rule.sev].rank-SEV[b.rule.sev].rank);
}

function renderStack(){
  const sug=document.getElementById("sSuggest"), inp=document.getElementById("sSearch");
  if(!sug.dataset.ready){
    inp.addEventListener("input",()=>stackSuggest());
    sug.addEventListener("click",e=>{
      const b=e.target.closest("[data-add]"); if(!b) return;
      if(!picked.includes(b.dataset.add)) picked.push(b.dataset.add);
      inp.value=""; stackSuggest(); renderStack();
    });
    document.getElementById("sPicked").addEventListener("click",e=>{
      const b=e.target.closest("[data-drop]"); if(!b) return;
      picked=picked.filter(x=>x!==b.dataset.drop); renderStack();
    });
    sug.dataset.ready="1";
  }

  const chosen=picked.map(id=>COMPOUNDS.find(c=>c.id===id)).filter(Boolean);
  document.getElementById("sPicked").innerHTML = chosen.length
    ? `<div class="chips">${chosen.map(c=>`<button class="chip on" type="button" data-drop="${c.id}">${c.name}<span class="x">×</span></button>`).join("")}</div>
       <p class="bar-label">${chosen.length} selected${chosen.length>1?"":" · add one more to check for interactions"}</p>`
    : `<p class="bar-label">Nothing selected yet.</p>`;

  const box=document.getElementById("sFindings");
  if(chosen.length<2){
    box.innerHTML=`<p class="unwritten">Add at least two compounds.</p>`;
    return;
  }
  const fs=findings();
  const counts=["high","watch","note","info"].map(s=>fs.filter(f=>f.rule.sev===s).length);
  box.innerHTML=`
    <div class="s-summary">
      <b>${fs.length} ${fs.length===1?"entry":"entries"} for this selection</b>
      <span>${counts[0]} serious · ${counts[1]} caution · ${counts[2]+counts[3]} other</span>
    </div>
    ${fs.length?fs.map(f=>{
      const r=f.rule;
      const names=f.ids.map(id=>(COMPOUNDS.find(c=>c.id===id)||{}).name).filter(Boolean);
      const links=(r.lessons||[]).map(n=>{
        const l=LESSONS.find(x=>x.id===n);
        return l?`<button type="button" class="lesson-link" data-sl="${n}">Lesson ${lessonNo(l)}: ${l.title}</button>`:"";
      }).join("");
      return `<div class="finding sev-${r.sev}">
        <div class="fhead">
          <span class="fsev">${SEV[r.sev].label}</span>
          <h3>${r.title}</h3>
        </div>
        <p class="fwho">${names.join(" + ")}</p>
        <p class="fwhat">${r.what}</p>
        <div class="fwhy"><b>Why</b><p>${r.why}</p></div>
        ${links?`<div class="lesson-links">${links}</div>`:""}
      </div>`;
    }).join(""):`<p class="unwritten">No interaction is listed here for this selection. That means nothing is recorded in Pharmora's rules, not that there is no interaction.</p>`}
    <p class="cdisclaim">This page reports documented interactions and their mechanisms. It is not a safety check, it gives no dosing, and an absence of findings is not a result. Interaction data is incomplete for most of these compounds and absent for the ones with preclinical evidence only.</p>`;
  box.querySelectorAll("[data-sl]").forEach(b=>b.addEventListener("click",()=>openLesson(+b.dataset.sl)));
}

function stackSuggest(){
  const inp=document.getElementById("sSearch"), sug=document.getElementById("sSuggest");
  const q=inp.value.trim().toLowerCase();
  if(q.length<2){sug.innerHTML="";return;}
  const hits=COMPOUNDS.filter(c=>!picked.includes(c.id)&&compoundMatches(c,q)).slice(0,6);
  sug.innerHTML=hits.length
    ? hits.map(c=>`<button type="button" data-add="${c.id}"><b>${c.name}</b><br><small>${catName(c.cat)} · ${c.cls}</small></button>`).join("")
    : `<p class="bar-label" style="text-align:center">No compound matches that.</p>`;
}

/* ============ shop ============ */
// Placeholder illustrations, so the layout reads correctly before real photography exists.
const ART={
  jar:`<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="34" y="20" width="52" height="12" rx="3"/><path d="M30 34h60v52a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8z"/><path d="M42 58c6-5 12-5 18 0s12 5 18 0" class="ln"/><path d="M42 72c6-5 12-5 18 0s12 5 18 0" class="ln"/></svg>`,
  tube:`<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="50" y="14" width="20" height="14" rx="3"/><path d="M44 30h32v62a6 6 0 0 1-6 6H50a6 6 0 0 1-6-6z"/><path d="M44 98l-6 10h44l-6-10" class="ln"/><path d="M53 48h14M53 60h14" class="ln"/></svg>`
};
function renderShop(){
  const grid=document.getElementById("shopGrid");
  grid.innerHTML=PRODUCTS.map(p=>`
    <button class="pcard" type="button" data-p="${p.id}">
      <span class="part">${ART[p.art]||""}</span>
      <span class="pbody">
        <span class="ptop">
          <span class="pname">${p.name}</span>
          <span class="pprice">${p.price}</span>
        </span>
        <span class="psize">${p.size}</span>
        ${p.tag?`<span class="ptag">${p.tag}</span>`:""}
        <span class="pblurb">${p.blurb}</span>
        <span class="pstatus">${p.status==="live"?"View product":"Coming soon"}</span>
      </span>
    </button>`).join("");
  grid.querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>openProduct(b.dataset.p)));
}
function openProduct(id){
  const p=PRODUCTS.find(x=>x.id===id); if(!p) return;
  const el=document.getElementById("productBody");
  el.innerHTML=`
    <button class="crumb" type="button" id="pBack">Shop</button>
    <div class="phead">
      <div class="part big">${ART[p.art]||""}</div>
      <div>
        <h2>${p.name}</h2>
        <p class="meta">${p.size}${p.tag?` · ${p.tag}`:""}</p>
        <p class="pbig">${p.price}</p>
        <button class="btn" type="button" ${p.status==="live"?"":"disabled"}>${p.status==="live"?"Add to cart":"Not yet available"}</button>
        <p class="bar-label">${p.status==="live"?"Checkout is not connected yet in this preview.":"This product is not on sale."}</p>
      </div>
    </div>
    ${p.about.map(t=>`<p class="pabout">${t}</p>`).join("")}
    <h3>Details</h3>
    <table class="spec">${p.specs.map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join("")}</table>
    <h3>Ingredients</h3><p class="legal">${p.ingredients}</p>
    ${p.note?`<h3>Before you buy</h3><p class="pnote">${p.note}</p>`:""}
    <div class="reader-foot"><button class="btn ghost" type="button" id="pBack2">All products</button></div>`;
  el.querySelector("#pBack").addEventListener("click",()=>go("shop"));
  el.querySelector("#pBack2").addEventListener("click",()=>go("shop"));
  go("product");
}

/* ============ theme ============ */
const themeBtn=document.getElementById("themeBtn");
const root=document.documentElement;
function isDark(){const t=root.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;}
try{const t=localStorage.getItem("pharmora.theme");if(t)root.setAttribute("data-theme",t);else root.setAttribute("data-theme","dark");}catch(e){root.setAttribute("data-theme","dark");}
function syncTheme(){themeBtn.textContent=isDark()?"Light":"Dark";}
themeBtn.addEventListener("click",()=>{const n=isDark()?"light":"dark";root.setAttribute("data-theme",n);try{localStorage.setItem("pharmora.theme",n);}catch(e){}syncTheme();});
syncTheme();

/* ============ boot ============ */
function fromHash(){const h=(location.hash||"").slice(1);go(["home","course","compounds","stack","shop"].includes(h)?h:"home",false);}
addEventListener("hashchange",fromHash);
fromHash();
