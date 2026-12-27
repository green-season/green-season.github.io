/* Local-first tools and seasonally rotating editorial calendar. */
const MONTH_NAMES=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const GARDEN_SCOPES={garden:'Плодовый сад',beds:'Огород',flowers:'Цветник',home:'Дом и балкон'};
// Two concrete seasonal tasks for each of four growing contexts, in month order.
const GARDEN_TASKS={
 garden:[
 ['Проверьте зимнюю защиту стволов и следы грызунов.','После снегопада осторожно снимите тяжёлый снег с уязвимых ветвей.'],
 ['Осмотрите плодовые деревья на повреждения.','Спланируйте новые посадки, учитывая опылителей.'],
 ['Обрезайте подходящие плодовые виды в сухую погоду до распускания почек.','Проверьте крепления молодых деревьев.'],
 ['Осмотрите почки и ветви на признаки вредителей.','Посадите подходящие саженцы в прогретую, не переувлажнённую почву.'],
 ['Следите за прогнозом заморозков во время цветения.','Проверьте влагу под новыми посадками и замульчируйте при необходимости.'],
 ['Осмотрите молодые побеги и плоды на повреждения.','Полейте деревья при засухе и проверьте опоры.'],
 ['Собирайте созревающие ягоды и удаляйте гнилые плоды.','Проверяйте почву под ягодниками перед поливом.'],
 ['Собирайте урожай вовремя и записывайте удачные сорта.','Уберите опавшие больные плоды.'],
 ['Планируйте осенние посадки по климату.','Собирайте яблоки и груши в подходящей стадии зрелости.'],
 ['Мульчируйте молодые посадки, не присыпая стволы.','Защитите молодые стволы от грызунов.'],
 ['Уберите больные остатки и проверьте опоры деревьев.','При сухой осени проверьте влажность почвы до замерзания.'],
 ['Осмотрите зимние укрытия и защиту деревьев.','Запишите, какие сорта дали лучший урожай.']
 ],
 beds:[
 ['Составьте схему грядок и севооборота.','Проверьте срок годности и запасы семян.'],
 ['Подберите сроки посева перца и баклажанов с учётом даты высадки.','Подготовьте ёмкости, субстрат и досветку.'],
 ['Сейте рассаду по региональным срокам.','Проверяйте всходы и обеспечьте им достаточный свет.'],
 ['Сейте холодостойкие культуры после подготовки почвы.','Закаливайте рассаду постепенно.'],
 ['Высаживайте рассаду после подходящего прогрева почвы и заморозков.','Установите опоры и организуйте полив.'],
 ['Замульчируйте прогретые грядки при необходимости.','Удаляйте сорняки до образования семян.'],
 ['Собирайте зрелые овощи и осматривайте нижние стороны листьев.','Сейте культуры второго оборота, если хватит тепла.'],
 ['Собирайте урожай и приготовьте материалы для хранения.','Отмечайте урожайность сортов в дневнике.'],
 ['Уберите созревшие корнеплоды в подходящую погоду.','Посейте подходящие сидераты, если позволяет время сезона.'],
 ['Уберите больные растительные остатки.','Подготовьте грядки под следующий сезон без работы в мокром грунте.'],
 ['Почистите и просушите инструменты.','Проверьте условия хранения овощей.'],
 ['Составьте список культур и семян на весну.','Проверьте запасы ёмкостей, грунта и опор.']
 ],
 flowers:[
 ['Подберите растения с разными сроками цветения.','Проверьте хранящиеся клубни на гниль и пересыхание.'],
 ['Запланируйте посев цветов с долгим периодом развития.','Проверьте состояние зимних укрытий.'],
 ['Посейте подходящие однолетники в сроки для региона.','Осмотрите многолетники после схода снега.'],
 ['Удалите сухие и повреждённые части при подходящей погоде.','Разделите подходящие многолетники по их срокам.'],
 ['Высаживайте теплолюбивые цветы после холодов.','Поддержите высокие цветоносы опорами.'],
 ['Удаляйте отцветшие цветки там, где это продлевает цветение.','Следите за влагой и состоянием листвы.'],
 ['Оцените цветение клумбы и отметьте пустые места.','Поливайте цветник по влажности почвы.'],
 ['Спланируйте осеннее деление подходящих многолетников.','Оставьте зелёные листья луковичных до естественного отмирания.'],
 ['Посадите подходящие весеннецветущие луковицы.','Подготовьте места для осенних пересадок.'],
 ['Укройте чувствительные растения после подходящего похолодания.','Уберите клубни незимующих культур на хранение.'],
 ['Проверьте розы и укрытия на устойчивость.','Уберите больные листья и просушите инвентарь.'],
 ['Спланируйте цветник по освещению и срокам цветения.','Проверьте клубни, луковицы и укрытия.']
 ],
 home:[
 ['Проверяйте влажность горшков, учитывая короткий день.','Протрите пыль с листьев подходящих растений.'],
 ['Оцените необходимость пересадки, не торопитесь с подкормкой.','Осмотрите растения на вредителей.'],
 ['Пересадите растения, которым тесно, в подходящий субстрат.','Постепенно скорректируйте полив при увеличении света.'],
 ['Приучайте растения к яркому весеннему солнцу постепенно.','Размножьте подходящие растения черенками.'],
 ['Планируйте вынос контейнеров после безопасной температуры.','Проверяйте дренажные отверстия.'],
 ['Осматривайте растения на вредителей, особенно новые покупки.','Защитите чувствительные листья от полуденного солнца.'],
 ['Следите за пересыханием небольших балконных горшков.','Удаляйте засохшие цветки и листья.'],
 ['Проверяйте потребность в поливе после жарких дней.','Запланируйте перенос контейнеров в дом до холодов.'],
 ['Осмотрите растения перед возвращением с балкона.','Сокращайте полив по мере снижения освещения.'],
 ['Уберите горшки от холодных сквозняков.','Проверьте листья на вредителей.'],
 ['Не оставляйте воду в поддонах.','При необходимости организуйте подходящую досветку.'],
 ['Поддерживайте стабильную температуру без сквозняков.','Проверьте влажность субстрата перед очередным поливом.']
 ]
};
const SEASON_FOCUS=[
 ['Выбор семян','План грядок','Досветка'],['Перцы и баклажаны','Подготовка рассады','Проверка клубней'],['Старт рассады','Весенняя обрезка','Подготовка почвы'],['Холодостойкие посевы','Пикировка и закалка','Многолетники'],['Высадка рассады','Защита от заморозков','Подвязка'],['Полив и мульча','Уход за ягодами','Цветение'],['Сбор урожая','Второй посев','Уход в жару'],['Заготовки и хранение','Земляника','Деление цветов'],['Сбор корнеплодов','Посадка луковичных','Сидераты'],['Осенняя посадка','Укрытие растений','Уборка грядок'],['Зимняя защита','Хранение урожая','Уход за домом'],['Сортовые планы','Ревизия семян','Зимние укрытия']
];
const MONTH_TIPS=[
 'Проверьте всхожесть старых семян на небольшой пробе, прежде чем докупать новые.',
 'Рассчитайте посев от предполагаемой даты высадки, чтобы рассада не переросла.',
 'Не торопитесь работать с мокрой почвой: дайте ей просохнуть.',
 'Приучайте рассаду к улице постепенно, начиная с короткого пребывания в тени.',
 'Держите укрывной материал под рукой: уточняйте прогноз возвратных заморозков.',
 'Мульчируйте уже прогретые грядки — это поможет реже поливать.',
 'Проверяйте влагу у корней, а не только поверхность почвы.',
 'Записывайте урожайность сортов, чтобы выбрать удачные на следующий год.',
 'Выберите сидераты по срокам до холодов и учитывайте севооборот.',
 'Отмечайте места посадки луковичных, чтобы не повредить их весной.',
 'Не оставляйте больные остатки среди посадок и проверьте хранение урожая.',
 'Составьте план грядок и список нужных семян до начала ажиотажа.'
];
const MONTH_SVG={winter:'<path d="M24 5v38M8 14l32 20M8 34l32-20M24 5l-5 7m5-7 5 7M24 43l-5-7m5 7 5-7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',spring:'<path d="M24 42V19m0 12C9 32 6 22 5 12 16 12 25 19 24 31Zm1-8C25 12 35 6 44 6 43 18 34 25 25 23Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',summer:'<circle cx="24" cy="24" r="10" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M24 3v6m0 30v6M3 24h6m30 0h6M9 9l5 5m20 20 5 5M9 39l5-5m20-20 5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',autumn:'<path d="M10 40C3 14 23 5 43 5 43 30 31 43 10 40Zm0 0L35 13m-13 15L22 15m5 8 11 1" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'};
const WINTER_MONTH_SVG={
 11:'<path d="M24 7 11 23h7L7 36h34L30 23h7Z" fill="#6a967c" stroke="#487463" stroke-width="1.6" stroke-linejoin="round"/><path d="M24 7 11 23h7m19 0h-7M7 36h34" fill="none" stroke="#f8fcf8" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 36v7" stroke="#8d765b" stroke-width="3" stroke-linecap="round"/><circle cx="7" cy="12" r="1.4" fill="#9abec3"/><circle cx="39" cy="9" r="1.6" fill="#9abec3"/><circle cx="43" cy="20" r="1.4" fill="#9abec3"/>',
 0:'<g stroke="#6c9bbb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M24 4v40M7 14l34 20M7 34l34-20"/><path d="M24 4l-5 7m5-7 5 7m-5 33-5-7m5 7 5-7M7 14l8 0m-8 0 4 7m30 13-8 0m8 0-4-7M7 34l8 0m-8 0 4-7m30-13-8 0m8 0-4 7"/></g><circle cx="24" cy="24" r="3.1" fill="#c1dce9"/>',
 1:'<path d="M13 29a13 13 0 0 1 26 0" fill="#f3c878"/><path d="M26 6v4m-15 2 3 3m26 0 3-3M5 25h5m32 0h3" stroke="#d7a24f" stroke-width="2.4" stroke-linecap="round"/><path d="M3 32q10-8 20-2t22 0v12H3Z" fill="#d7e8e9"/><path d="M3 32q10-8 20-2t22 0" fill="none" stroke="#9abbbd" stroke-width="1.8"/><path d="M24 40V24m0 8C16 33 12 27 13 22c8 1 11 5 11 10Zm1-3c0-7 6-10 12-10-1 6-5 10-12 10" fill="#83a578" stroke="#5b8765" stroke-width="1.3" stroke-linejoin="round"/>'
};
const SEASONS={winter:{title:'Зимний календарь',description:'Спокойное время для планов, рассады и защиты будущего урожая.',months:[11,0,1]},spring:{title:'Весенний календарь',description:'Начинаем сезон: готовим почву, рассаду и новые посадки.',months:[2,3,4]},summer:{title:'Летний календарь',description:'Время ухода, цветения, полива и первого урожая.',months:[5,6,7]},autumn:{title:'Осенний календарь',description:'Собираем урожай и бережно готовим сад к зиме.',months:[8,9,10]}};
const seasonFor=m=>m===11||m<2?'winter':m<5?'spring':m<8?'summer':'autumn';
let calendarDate=new Date(),selectedMonth=calendarDate.getMonth(),selectedYear=calendarDate.getFullYear(),selectedScope='all';
let gardenChecks={};
try{const v=JSON.parse(localStorage.getItem('green-season-calendar-v1')||'{}');if(v&&typeof v==='object'&&!Array.isArray(v))gardenChecks=v}catch{}
function saveChecks(){try{localStorage.setItem('green-season-calendar-v1',JSON.stringify(gardenChecks))}catch{}}
function renderSeasonHighlights(){
 const now=new Date(),month=now.getMonth(),season=seasonFor(month),entry=SEASONS[season],target=$('seasonHighlights');
 if(!target)return;
 target.dataset.season=season;$('seasonHeading').textContent='Календарь садовода';$('seasonSubtitle').textContent=entry.description;
 $('seasonMonthCards').innerHTML=entry.months.map(m=>{
  const year=now.getFullYear()+(season==='winter'&&month===11&&m<2?1:season==='winter'&&month<2&&m===11?-1:0);
  return '<button type="button" class="season-month-card'+(m===month?' current':'')+'" data-calendar-month="'+m+'" data-calendar-year="'+year+'"><span class="month-top"><svg viewBox="0 0 48 48" aria-hidden="true">'+(season==='winter'?WINTER_MONTH_SVG[m]:MONTH_SVG[season])+'</svg><span class="month-name">'+MONTH_NAMES[m]+'</span>'+(m===month?'<span class="month-current">Сейчас</span>':'')+'</span><span class="month-topics">'+SEASON_FOCUS[m].map(t=>'<span>'+esc(t)+'</span>').join('')+'</span><span class="month-tip"><strong>Совет месяца</strong>'+esc(MONTH_TIPS[m])+'</span><span class="month-action">Открыть задачи</span></button>';
 }).join('');
}
function renderGardenTools(){
 if(!$('calendarMonth').options.length){
   $('calendarMonth').innerHTML=MONTH_NAMES.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('');
   const y=new Date().getFullYear();$('calendarYear').innerHTML=[y-1,y,y+1,y+2].map(n=>'<option>'+n+'</option>').join('');
   $('pickerCategory').innerHTML=['',...CATS].map(x=>'<option value="'+esc(x)+'">'+esc(x||'Все категории')+'</option>').join('');
   try{$('gardenNoteText').value=localStorage.getItem('green-season-notes-v1')||'';$('oldGardenNotes').hidden=!$('gardenNoteText').value.trim()}catch{}
 }
 $('calendarMonth').value=String(selectedMonth);$('calendarYear').value=String(selectedYear);$('calendarScope').value=selectedScope;renderChecklist();updatePicker();calculateSoil();calculateSpacing();if(typeof renderPlantings==='function')renderPlantings();
}
function renderChecklist(){
 const scopes=selectedScope==='all'?Object.keys(GARDEN_SCOPES):[selectedScope],pieces=[];let total=0,done=0;
 for(const scope of scopes){
  const tasks=GARDEN_TASKS[scope][selectedMonth];
  pieces.push('<div class="check-group"><h3>'+GARDEN_SCOPES[scope]+'</h3>'+tasks.map((task,i)=>{
   const key=selectedYear+'-'+selectedMonth+'-'+scope+'-'+i,checked=!!gardenChecks[key];total++;if(checked)done++;
   return '<label class="calendar-task'+(checked?' done':'')+'"><input type="checkbox" data-garden-check="'+key+'"'+(checked?' checked':'')+'><span>'+esc(task)+'</span></label>';
  }).join('')+'</div>');
 }
 $('calendarChecklist').innerHTML=pieces.join('');
 $('calendarProgress').max=total;$('calendarProgress').value=done;$('calendarProgressText').textContent='Выполнено '+done+' из '+ofCount(total,'задачи','задач');
}
function updatePicker(){
 const c=$('pickerCategory').value,l=$('pickerLight').value,w=$('pickerWater').value;
 const n=PLANTS.filter(p=>(!c||p.category===c)&&(!l||p.light===l)&&(!w||p.water===w)).length;
 $('pickerCount').textContent='Подходит: '+n+' '+positionWord(n);$('pickerForm').querySelector('button').disabled=n===0;
}
const fmt=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:1});
function calculateSoil(){
 const f=$('soilCalc'),out=$('soilResult');if(!f.checkValidity()){out.textContent='Укажите корректные размеры';return}
 const liters=Number($('soilL').value)*Number($('soilW').value)*Number($('soilH').value)*10;
 out.innerHTML='<strong>'+fmt(liters)+' л</strong><span>С запасом 10%: '+fmt(liters*1.1)+' л</span>';
}
function calculateSpacing(){
 const f=$('spacingCalc'),out=$('spacingResult');if(!f.checkValidity()){out.textContent='Укажите корректные размеры';return}
 const rows=Math.floor(Number($('spacingW').value)*100/Number($('spacingY').value)),cols=Math.floor(Number($('spacingL').value)*100/Number($('spacingX').value));
 out.innerHTML='<strong>'+fmt(rows*cols)+' '+countWord(rows*cols,'растение','растения','растений')+'</strong><span>'+countPhrase(rows,'ряд','ряда','рядов')+' × '+countPhrase(cols,'место','места','мест')+'</span>';
}
function focusTool(id){const go=()=>{const el=$(id);if(el){el.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}};if(activeView!=='tools'){location.hash='tools';setTimeout(go,120)}else go()}
$('calendarMonth').onchange=e=>{selectedMonth=Number(e.target.value);renderChecklist()};
$('calendarYear').onchange=e=>{selectedYear=Number(e.target.value);renderChecklist()};
$('calendarScope').onchange=e=>{selectedScope=e.target.value;renderChecklist()};
$('calendarToday').onclick=()=>{const d=new Date();selectedMonth=d.getMonth();selectedYear=d.getFullYear();renderGardenTools()};
$('calendarChecklist').onchange=e=>{const key=e.target.dataset.gardenCheck;if(!key)return;if(e.target.checked)gardenChecks[key]=true;else delete gardenChecks[key];saveChecks();const checkbox=e.target;checkbox.closest('label').classList.toggle('done',checkbox.checked);const inputs=[...$('calendarChecklist').querySelectorAll('input[type=checkbox]')],done=inputs.filter(x=>x.checked).length;$('calendarProgress').value=done;$('calendarProgressText').textContent='Выполнено '+done+' из '+ofCount(inputs.length,'задачи','задач')};
for(const id of ['pickerCategory','pickerLight','pickerWater'])$(id).onchange=updatePicker;
$('pickerForm').onsubmit=e=>{e.preventDefault();category=$('pickerCategory').value;$('plantSearch').value='';$('lightFilter').value=$('pickerLight').value;$('waterFilter').value=$('pickerWater').value;$('kindFilter').value='';$('sortFilter').value='popular';page=1;$('advancedFilters').open=true;location.hash='catalog'};
$('soilCalc').addEventListener('input',calculateSoil);$('soilCalc').onsubmit=e=>e.preventDefault();
$('spacingCalc').addEventListener('input',calculateSpacing);$('spacingCalc').onsubmit=e=>e.preventDefault();
$('gardenNoteText').oninput=e=>{try{localStorage.setItem('green-season-notes-v1',e.target.value);$('gardenNoteStatus').textContent='Заметка сохранена в этом браузере.'}catch{$('gardenNoteStatus').textContent='Не удалось сохранить заметку. Проверьте настройки браузера.'}};
document.addEventListener('click',e=>{const m=e.target.closest('[data-calendar-month]');if(m){selectedMonth=Number(m.dataset.calendarMonth);selectedYear=Number(m.dataset.calendarYear);selectedScope='all';if(activeView==='tools')renderGardenTools();focusTool('gardenCalendar');return}const link=e.target.closest('[data-tool-jump]');if(link){e.preventDefault();focusTool(link.dataset.toolJump)}});
renderSeasonHighlights();if(activeView==='tools')renderGardenTools();
