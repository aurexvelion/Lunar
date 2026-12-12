(() => {
  'use strict';
  const KEY = 'lunar_resin_calendar_v1';
  const start = new Date(2026, 11, 13);
  const end = new Date(2027, 1, 1);
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const dateKey = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const labelDate = d => d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (_) { state = {}; }
  if (!state.done || typeof state.done !== 'object') state.done = {};

  function tasksFor(d) {
    switch (d.getDay()) {
      case 1: return [
        ['Weekly bosses','All-Devouring Narwhal'],
        ['Weekly bosses','Lord of Eroded Primal Fire'],
        ['Weekly bosses','Il Dottore'],
        ['World boss','Millennial Pearl Seahorse, if Chevreuse still needs drops']
      ];
      case 2: return [['Artifacts','Nicole · Celestial Gift'],['Talent books','Nicole · Lightless Capital · Elysium']];
      case 3: return [['Talent books','Varesa · Blazing Ruins · Conflict'],['Talent books','Durin · Forsaken Rift · Ballad'],['Talent books','Chevreuse · Pale Forgotten Glory · Order']];
      case 4: return [['Artifacts',"Varesa · Long Night's Oath"]];
      case 5: return [['Artifacts','Chevreuse · Songs of Days Past'],['Talent books','Nicole · Lightless Capital · Elysium']];
      case 6: return [['Talent books','Varesa · Blazing Ruins · Conflict'],['Talent books','Durin · Forsaken Rift · Ballad'],['Talent books','Chevreuse · Pale Forgotten Glory · Order']];
      default: return [['Strongbox',"Durin · Noblesse Oblige"],['Catch-up','Use remaining resin on an unfinished talent or weapon-material target']];
    }
  }
  function save(){ localStorage.setItem(KEY,JSON.stringify(state)); }
  function render(){
    const root=document.getElementById('resinPlanView');
    if(!root)return;
    const entries=[];
    for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1)){
      const date=new Date(d), key=dateKey(date), tasks=tasksFor(date);
      entries.push(`<article class="card resinDay"><div class="resinDayHead"><div><div class="label">${days[date.getDay()]} · ${labelDate(date)}</div><b>${date.getTime()===new Date(2027,1,1).getTime()?'Final review':'Farming plan'}</b></div><span class="resinProgress">${tasks.filter((_,i)=>state.done[key+'_'+i]).length}/${tasks.length}</span></div>${tasks.map(([kind,detail],i)=>{const id=key+'_'+i;return `<label class="resinTask ${state.done[id]?'isDone':''}"><input type="checkbox" data-task="${esc(id)}" ${state.done[id]?'checked':''}><span><small>${esc(kind)}</small><b>${esc(detail)}</b></span></label>`;}).join('')}</article>`);
    }
    root.innerHTML=`<section class="card resinIntro"><div class="label">RESIN PLAN · 13 DEC 2026 – 1 FEB 2027</div><h2>Character farming calendar</h2><p>Separate artifact targets by character. Talent domains follow their weekday availability. Checkboxes are saved locally on this device.</p><div class="resinLegend"><span>Tue · Nicole artifacts + books</span><span>Wed/Sat · Varesa, Durin, Chevreuse books</span><span>Thu · Varesa artifacts</span><span>Fri · Chevreuse artifacts + Nicole books</span><span>Sun · Durin Noblesse Strongbox + catch-up</span><span>Mon · Weekly bosses, no artifacts</span></div></section>${entries.join('')}`;
    root.querySelectorAll('[data-task]').forEach(input=>input.addEventListener('change',()=>{state.done[input.dataset.task]=input.checked;save();render();}));
  }
  document.getElementById('tabResinPlan').addEventListener('click',()=>setTab('resin'));
  const originalSetTab = window.LunarSetTab;
  function setTab(tab){
    const primos=tab==='primos', materials=tab==='materials', resin=tab==='resin';
    document.getElementById('primosView').hidden=!primos;
    document.getElementById('materialsView').hidden=!materials;
    document.getElementById('resinPlanView').hidden=!resin;
    [['tabPrimos',primos],['tabMaterials',materials],['tabResinPlan',resin]].forEach(([id,on])=>{
      const b=document.getElementById(id);b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));
    });
    try{localStorage.setItem('lunar_active_tab_v1',tab);}catch(_){}
    if(resin)render();
  }
  window.LunarSetTab=setTab;
  document.getElementById('tabPrimos').addEventListener('click',()=>setTab('primos'));
  document.getElementById('tabMaterials').addEventListener('click',()=>setTab('materials'));
  let initial='primos';try{initial=localStorage.getItem('lunar_active_tab_v1')||'primos';}catch(_){}
  if(!['primos','materials','resin'].includes(initial))initial='primos';
  setTab(initial);
})();