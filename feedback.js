/* FormSubmit routes messages to the confirmed site mailbox. The owner has approved publishing the routing address in source code. */
const FEEDBACK_ENDPOINT='K2101B@yandex.ru';
(()=>{
 const dialog=$('feedbackDialog'),form=$('feedbackForm'),status=$('feedbackStatus'),btn=$('feedbackSubmit');
 const msg=(v,kind='')=>{status.textContent=v;status.dataset.kind=kind};
 const hidden=(name,value)=>{let el=form.querySelector('input[type="hidden"][name="'+name+'"]');if(!el){el=document.createElement('input');el.type='hidden';el.name=name;form.appendChild(el)}el.value=value};
 const open=()=>{if(!dialog.open)dialog.showModal();document.body.style.overflow='hidden';if(!FEEDBACK_ENDPOINT){btn.disabled=true;msg('Форма готова, отправка станет доступна после подтверждения почты администрации.')}};
 $('openFeedback').addEventListener('click',open);
 $('closeFeedback').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{document.body.style.overflow=''});
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 if(FEEDBACK_ENDPOINT)form.action='https://formsubmit.co/'+encodeURIComponent(FEEDBACK_ENDPOINT).replace(/%40/i,'@');
 form.addEventListener('submit',e=>{
  if(!FEEDBACK_ENDPOINT||!form.reportValidity()||btn.disabled){e.preventDefault();return}
  // Standard POST preserves the provider’s spam challenge and avoids false
  // negative AJAX delivery responses on restrictive networks.
  const base=location.origin+location.pathname;
  hidden('_subject','Зелёный сезон — '+$('feedbackTopic').value);
  hidden('_template','table');hidden('_url',base);hidden('page',location.hash||'#home');hidden('consent','Да');
  hidden('_next',base+'?feedback=sent#home');
  try{sessionStorage.setItem('green-season-feedback-pending','1')}catch{}
  btn.textContent='Отправляем…';
 });
 const params=new URLSearchParams(location.search);
 if(params.get('feedback')==='sent'){
  let pending=false;try{pending=sessionStorage.getItem('green-season-feedback-pending')==='1';sessionStorage.removeItem('green-season-feedback-pending')}catch{}
  params.delete('feedback');history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+location.hash);
  if(pending&&FEEDBACK_ENDPOINT){open();msg('Спасибо! Обращение отправлено. Ответ придёт на указанную вами почту.','success')}
 }
})();
