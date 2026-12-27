/* Personal, offline-first planting records. No registration or transmission. */
const PLANTING_KEY='green-season-plantings-v1';
const PLANTING_TYPES={observation:'Наблюдение',care:'Уход',harvest:'Урожай',transplant:'Пересадка'};
const plantingId=()=>globalThis.crypto?.randomUUID?.()||'p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12);
function localToday(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function validDate(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+'T00:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===v}
const showDate=v=>validDate(v)?v.split('-').reverse().join('.'):v;
let plantings=[],editingPlanting=null,plantingReady=false;
function validString(v,max){return typeof v==='string'&&v.length<=max}
function validatePlanting(p){
 if(!p||!validString(p.id,100)||!p.id||!validString(p.name,160)||!p.name.trim()||!validString(p.variety,100)||!validString(p.location,120)||!validDate(p.date)||!Array.isArray(p.events)||p.events.length>500)return null;
 const events=p.events.filter(x=>x&&validString(x.id,100)&&x.id&&validDate(x.date)&&PLANTING_TYPES[x.type]&&validString(x.text,4000)&&x.text.trim()).map(x=>({id:x.id,date:x.date,type:x.type,text:x.text.trim()}));
 if(events.length!==p.events.length)return null;
 return {id:p.id,plantId:p.plantId===445?83:Number.isInteger(p.plantId)&&PLANTS.some(x=>x.id===p.plantId)?p.plantId:null,name:p.name.trim(),variety:p.variety.trim(),location:p.location.trim(),date:p.date,events:[...new Map(events.map(x=>[x.id,x])).values()]};
}
try{const arr=JSON.parse(localStorage.getItem(PLANTING_KEY)||'[]');if(Array.isArray(arr))plantings=arr.map(validatePlanting).filter(Boolean)}catch{}
function plantingStatus(msg){$('plantingStatus').textContent=msg}
function persistPlantings(){try{localStorage.setItem(PLANTING_KEY,JSON.stringify(plantings));return true}catch{plantingStatus('Не удалось сохранить в браузере. Скачайте резервную копию, чтобы не потерять текущие записи.');return false}}
function resetPlantingForm(open=false){
 editingPlanting=null;$('plantingForm').reset();$('plantingDate').value=localToday();$('plantingSubmit').textContent='Сохранить посадку';$('plantingCancel').hidden=true;$('plantingInitial').closest('label').hidden=false;
 $('plantingAddPanel').open=open;
}
function renderPlantings(){
 if(!plantingReady){
  $('plantingNames').innerHTML=PLANTS.map(p=>'<option value="'+esc(p.name)+'"></option>').join('');
  $('plantingDate').value=localToday();plantingReady=true;
 }
 const currentYear=$('plantingYear').value;
 const years=[...new Set(plantings.map(p=>p.date.slice(0,4)))].sort((a,b)=>b.localeCompare(a));
 $('plantingYear').innerHTML='<option value="">Все годы</option>'+years.map(y=>'<option>'+esc(y)+'</option>').join('');
 $('plantingYear').value=years.includes(currentYear)?currentYear:'';
 const query=normalize($('plantingSearch').value),yr=$('plantingYear').value;
 const filtered=plantings.filter(p=>(!yr||p.date.slice(0,4)===yr)&&(!query||normalize(p.name+' '+p.variety+' '+p.location).includes(query))).sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
 $('plantingCount').textContent=plantings.length?'Показано '+filtered.length+' из '+ofCount(plantings.length,'посадки','посадок'):'Пока нет записей. Добавьте первую посадку, чтобы начать историю сада.';
 $('plantingList').innerHTML=filtered.length?filtered.map(plantingCard).join(''):'';
 if(plantings.length&&!filtered.length)$('plantingList').innerHTML='<p class="empty planting-empty">По этим фильтрам ничего не найдено.</p>';
}
function plantingCard(p){
 const plant=PLANTS.find(x=>x.id===p.plantId),cat=plant?CAT_DATA[plant.category]:null;
 const sorted=[...p.events].sort((a,b)=>b.date.localeCompare(a.date));
 return '<article class="planting-card" data-planting-id="'+esc(p.id)+'"><div class="planting-card-top"><span class="planting-mini-art" style="background:'+(cat?.color||'#e4edda')+'">'+iconSVG(cat?.type||'leaf')+'</span><div><h3>'+esc(p.name)+'</h3>'+(p.variety?'<p class="planting-variety">'+esc(p.variety)+'</p>':'')+'<p class="planting-meta">Посадка '+esc(showDate(p.date))+(p.location?' · '+esc(p.location):'')+'</p></div></div><div class="planting-card-actions">'+(plant?'<button class="reset-button" type="button" data-open-plant="'+plant.id+'">Справочник</button>':'')+'<button class="reset-button" type="button" data-planting-edit="'+esc(p.id)+'">Изменить</button><button class="planting-delete" type="button" data-planting-delete="'+esc(p.id)+'">Удалить</button></div><div class="planting-events"><h4>История ухода и урожая <span>'+sorted.length+'</span></h4>'+(sorted.length?sorted.map(e=>'<div class="planting-event"><span class="event-label">'+esc(PLANTING_TYPES[e.type])+'</span><time datetime="'+esc(e.date)+'">'+esc(showDate(e.date))+'</time><p>'+esc(e.text)+'</p><div class="event-actions"><button type="button" data-event-edit="'+esc(e.id)+'">Изменить</button><button type="button" data-event-delete="'+esc(e.id)+'">Удалить</button></div></div>').join(''):'<p class="small-note">Пока без наблюдений. Добавьте первое событие.</p>')+'</div><details class="planting-event-add"><summary>Добавить запись</summary><form class="event-form"><input name="eventId" type="hidden" value=""><label>Тип записи<select name="eventType">'+Object.entries(PLANTING_TYPES).map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('')+'</select></label><label>Дата<input type="date" name="eventDate" value="'+localToday()+'" required></label><label class="event-text">Запись<textarea name="eventText" rows="3" maxlength="4000" required placeholder="Например, первый сбор — 350 г."></textarea></label><button class="button" type="submit">Сохранить запись</button></form></details></article>';
}
$('plantingForm').onsubmit=e=>{
 e.preventDefault();const name=$('plantingName').value.trim(),variety=$('plantingVariety').value.trim(),date=$('plantingDate').value,location=$('plantingLocation').value.trim(),initial=$('plantingInitial').value.trim();
 if(!name||!validDate(date)){plantingStatus('Укажите название растения и корректную дату.');return}
 const match=PLANTS.find(p=>normalize(p.name)===normalize(name));
 if(editingPlanting){const p=plantings.find(x=>x.id===editingPlanting);if(p)Object.assign(p,{name:match?match.name:name,plantId:match?.id??null,variety,date,location})}
 else{plantings.push({id:plantingId(),plantId:match?.id??null,name:match?match.name:name,variety,date,location,events:initial?[{id:plantingId(),date:localToday(),type:'observation',text:initial}]:[]})}
 const ok=persistPlantings();resetPlantingForm();$('plantingSearch').value='';$('plantingYear').value='';renderPlantings();if(ok)plantingStatus('Посадка сохранена.');
};
$('plantingCancel').onclick=()=>resetPlantingForm();
$('plantingSearch').oninput=renderPlantings;$('plantingYear').onchange=renderPlantings;
$('plantingList').addEventListener('submit',e=>{
 const f=e.target.closest('.event-form');if(!f)return;e.preventDefault();
 const record=plantings.find(p=>p.id===f.closest('[data-planting-id]').dataset.plantingId);if(!record)return;
 const d=new FormData(f),type=d.get('eventType'),date=d.get('eventDate'),text=String(d.get('eventText')||'').trim(),id=d.get('eventId');
 if(!PLANTING_TYPES[type]||!validDate(date)||!text)return;
 const event=record.events.find(x=>x.id===id);if(event)Object.assign(event,{type,date,text});else record.events.push({id:plantingId(),type,date,text});
 const ok=persistPlantings();renderPlantings();if(ok)plantingStatus('Запись добавлена в историю посадки.');
});
$('plantingList').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const card=b.closest('[data-planting-id]'),p=plantings.find(x=>x.id===card?.dataset.plantingId);if(!p)return;
 if(b.dataset.plantingEdit){
  editingPlanting=p.id;$('plantingName').value=p.name;$('plantingVariety').value=p.variety;$('plantingDate').value=p.date;$('plantingLocation').value=p.location;$('plantingInitial').closest('label').hidden=true;$('plantingSubmit').textContent='Сохранить изменения';$('plantingCancel').hidden=false;$('plantingAddPanel').open=true;focusTool('gardenPlantings');
 }else if(b.dataset.plantingDelete){
  if(!confirm('Удалить эту посадку и все её записи?'))return;
  plantings=plantings.filter(x=>x.id!==p.id);if(editingPlanting===p.id)resetPlantingForm();const ok=persistPlantings();renderPlantings();if(ok)plantingStatus('Посадка удалена.');
 }else if(b.dataset.eventEdit){
  const ev=p.events.find(x=>x.id===b.dataset.eventEdit);if(!ev)return;
  const f=card.querySelector('.event-form');f.elements.eventId.value=ev.id;f.elements.eventType.value=ev.type;f.elements.eventDate.value=ev.date;f.elements.eventText.value=ev.text;f.closest('details').open=true;f.querySelector('button').textContent='Сохранить изменения';f.elements.eventText.focus();
 }else if(b.dataset.eventDelete){
  if(!confirm('Удалить эту запись об уходе или урожае?'))return;
  p.events=p.events.filter(x=>x.id!==b.dataset.eventDelete);const ok=persistPlantings();renderPlantings();if(ok)plantingStatus('Запись удалена.');
 }
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-add-planting]');if(!b)return;
 const p=PLANTS.find(x=>x.id===Number(b.dataset.addPlanting));if(!p)return;
 if($('detailDialog').open)$('detailDialog').close();resetPlantingForm(true);$('plantingName').value=p.name;focusTool('gardenPlantings');
});
$('plantingExport').onclick=()=>{
 const blob=new Blob([JSON.stringify({version:1,plantings},null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='moi-posadki-'+localToday()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);plantingStatus('Резервная копия подготовлена.');
};
$('plantingImport').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 try{
  if(file.size>5*1024*1024)throw Error('Файл больше 5 МБ.');
  const raw=JSON.parse(await file.text());if(raw.version!==1||!Array.isArray(raw.plantings)||raw.plantings.length>1000)throw Error('Неподходящий формат копии.');
  const records=raw.plantings.map(validatePlanting);if(records.some(x=>!x))throw Error('В копии есть некорректные записи.');
  const existing=new Set(plantings.map(p=>p.id));let n=0;for(const p of records){if(!existing.has(p.id)){plantings.push(p);existing.add(p.id);n++}}
  const ok=persistPlantings();renderPlantings();if(ok)plantingStatus('Восстановлено новых посадок: '+n+'. Уже существующие записи не заменены.');
 }catch(err){plantingStatus('Не удалось загрузить копию: '+err.message)}
};
if(activeView==='tools')renderPlantings();
