/* Symptom-first reference, not a medical-like diagnosis or pesticide prescription. */
let problemGroup='';
function renderProblems(){
 const groups=['','Болезни','Вредители','Условия выращивания'];
 $('problemFilters').innerHTML=groups.map(g=>'<button type="button" class="chip'+(problemGroup===g?' active':'')+'" data-problem-group="'+esc(g)+'" aria-pressed="'+(problemGroup===g)+'">'+esc(g||'Все проблемы')+'</button>').join('');
 const q=normalize($('problemSearch').value);const filtered=PROBLEMS.filter(p=>(!problemGroup||problemGroup===p.group)&&(!q||q.split(/\s+/).every(t=>normalize([p.title,p.group,p.hosts,p.symptoms,p.check,p.action,p.prevention].join(' ')).includes(t))));
 $('problemCount').textContent='Показано '+filtered.length+' из '+ofCount(PROBLEMS.length,'проблемы','проблем');
 $('problemGrid').innerHTML=filtered.map(p=>{
 const icon=p.group==='Вредители'?'pest':p.group==='Болезни'?'disease':'care';
 return '<article class="problem-card"><div class="problem-card-head"><span class="problem-symbol '+icon+'" aria-hidden="true">'+({pest:'✳',disease:'⊕',care:'☀'}[icon])+'</span><span class="problem-tag '+icon+'">'+esc(p.group)+'</span></div><h3>'+esc(p.title)+'</h3><p class="problem-hosts">'+esc(p.hosts)+'</p><p class="problem-signs"><strong>Признаки: </strong>'+esc(p.symptoms)+'</p><details class="problem-details"><summary>Что проверить и сделать</summary><h4>Как проверить</h4><p>'+esc(p.check)+'</p><h4>Первые действия</h4><p>'+esc(p.action)+'</p><h4>Профилактика</h4><p>'+esc(p.prevention)+'</p><a class="text-link" href="'+esc(p.source[1])+'" target="_blank" rel="noopener">'+esc(p.source[0])+'</a></details></article>'
 }).join('');$('problemEmpty').hidden=filtered.length>0;
}
$('problemSearch').addEventListener('input',renderProblems);
$('problemFilters').addEventListener('click',e=>{const b=e.target.closest('[data-problem-group]');if(!b)return;problemGroup=b.dataset.problemGroup;renderProblems()});
if(activeView==='problems')renderProblems();
