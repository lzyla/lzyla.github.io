const KEY='academicLegalEnglishPL_v1';
let state={known:[],review:[],direction:'enpl',index:0,correct:0,total:0};
try{const s=JSON.parse(localStorage.getItem(KEY)); if(s) state={...state,...s}}catch(e){}
let view='cards', qItem=null, qLocked=false;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function pool(){const c=$('#category').value; return DATA.map((x,i)=>({...x,i:x.uid||i})).filter(x=>c==='Wszystkie'||x.cat===c)}
function updateStats(){const p=pool(); $('#known').textContent=state.known.length; $('#reviewCount').textContent=state.review.length; $('#poolCount').textContent=p.length; $('#score').textContent=state.correct+' / '+state.total; const pct=p.length?Math.round(100*p.filter(x=>state.known.includes(x.i)).length/p.length):0; $('#progressBar').style.width=pct+'%'}
function current(){const p=pool(); if(!p.length)return null; if(!p.some(x=>x.i===state.index))state.index=p[0].i; return p.find(x=>x.i===state.index)}
function whyExplanation(x){if(x.uid)return 'Porównaj fragmenty EN i PL. Dotknij czerwonego hasła w zakładce Teksty, aby poprawić jego znaczenie.';
  const sentence=x.e||'';
  const term=x.en||'';
  if (/\bexamines?\b/i.test(sentence)) return '„Examine” to czasownik: examine = badać / analizować. W zdaniu potrzebujemy orzeczenia po podmiocie „The article”, dlatego: „The article examines…”. „Analysis” jest rzeczownikiem, więc nie może stać tu bez dodatkowego czasownika. Poprawna wersja z „analysis”: „The article provides an analysis of legal liability…” = „Artykuł przedstawia analizę odpowiedzialności prawnej.”';
  if (/\banalysis\b/i.test(term) || /\banalysis\b/i.test(sentence)) return '„Analysis” to rzeczownik: analiza. Gdy chcemy powiedzieć, że ktoś coś analizuje, używamy czasownika „analyse/analyze” albo „examine”. Porównaj: „The article analyses the problem” oraz „The article provides an analysis of the problem”.';
  if (/\bsuggests?\b/i.test(sentence)) return '„Suggest” jest tu czasownikiem i znaczy „sugerować / wskazywać na”. Po „findings” potrzebujemy orzeczenia: „The findings suggest…”. Rzeczownik „suggestion” oznacza raczej sugestię/propozycję i nie pasuje do tej konstrukcji.';
  if (/\bindicates?\b/i.test(sentence)) return '„Indicate” jest czasownikiem: „wskazywać”. Po podmiocie „findings/results” pełni funkcję orzeczenia. Rzeczownik „indication” wymagałby innej konstrukcji, np. „The findings provide an indication of…”.';
  if (/\bdemonstrates?\b/i.test(sentence)) return '„Demonstrate” jest czasownikiem: wykazywać / dowodzić. Tutaj opisuje czynność wykonywaną przez „study”. Rzeczownik „demonstration” wymagałby konstrukcji typu „The study provides a demonstration of…”.';
  if (/\bimplies?\b/i.test(sentence)) return '„Imply” to czasownik: implikować / sugerować jako konsekwencję. „Implication” jest rzeczownikiem. Dlatego: „This distinction implies…” ale „This distinction has important implications…”.';
  if (/\bentails?\b/i.test(sentence)) return '„Entail” to czasownik znaczący „pociągać za sobą / wiązać się koniecznie z”. Jest mocniejsze niż „may lead to”. W tym zdaniu mówi o konsekwencji wynikającej z użycia AI.';
  if (/\bconcerns?\b/i.test(sentence)) return '„Concern” jest tu czasownikiem: „dotyczyć”. Konstrukcja „X concerns Y” jest bardzo typowa w tekstach akademickich. Rzeczownik „concern” oznacza m.in. obawę lub kwestię i wymaga innej składni.';
  if (/\bconstitutes?\b/i.test(sentence)) return '„Constitute” jest czasownikiem: „stanowić”. W stylu naukowym często zastępuje prostsze „is”. „Synthetic media constitute an emerging research area” = „Media syntetyczne stanowią rozwijający się obszar badawczy”.';
  if (/\bremains?\b/i.test(sentence)) return '„Remain” działa tu jako czasownik łączący, podobnie jak „be”: „pozostawać”. Po nim występuje przymiotnik lub imiesłów, np. „remains fragmented”, „remains underexplored”.';
  if (/\brequires?\b/i.test(sentence)) return '„Require” to czasownik „wymagać”. Po nim może wystąpić rzeczownik: „requires a reconceptualization”. Dlatego użyto rzeczownika „reconceptualization”, a nie czasownika.';
  if (/\bmay\b/i.test(sentence)) return '„May” jest czasownikiem modalnym i wyraża możliwość, a nie pewność. Po „may” zawsze używamy podstawowej formy czasownika, np. „may contribute”, „may be required”. To typowy akademicki hedging.';
  if (/\bshould\b/i.test(sentence)) return '„Should” jest czasownikiem modalnym. Po nim używamy podstawowej formy czasownika, np. „should be tested”. W tekstach naukowych często służy do ostrożnego formułowania rekomendacji.';
  if (/\bwithin the meaning of\b/i.test(sentence) || term==='within the meaning of') return '„Within the meaning of” to ustalona konstrukcja prawnicza oznaczająca „w rozumieniu” danego przepisu. Nie tłumaczy się jej dosłownie jako „wewnątrz znaczenia”.';
  if (/\bpursuant to\b/i.test(sentence) || term==='pursuant to') return '„Pursuant to” to formalna konstrukcja prawnicza: „zgodnie z / na podstawie”. Jest bardziej formalna niż „according to” i typowa dla ustaw, umów oraz artykułów prawniczych.';
  if (/\bunder EU law\b/i.test(sentence) || term==='under EU law') return '„Under EU law” oznacza „na gruncie prawa UE / zgodnie z prawem UE”. „Under” w języku prawniczym często znaczy „w ramach danego reżimu prawnego”, a nie dosłownie „pod”.';
  if (/\bgive rise to\b/i.test(sentence) || term==='give rise to') return '„Give rise to” to stała konstrukcja: „powodować / rodzić”. W tekstach prawniczych często łączy się z „liability”, „obligations”, „claims” lub „rights”.';
  if (/\bsubject to\b/i.test(sentence) || term==='subject to') return '„Be subject to” to stała konstrukcja prawnicza: „podlegać”. „The provider is subject to obligations” znaczy „Dostawca podlega obowiązkom”, a nie „jest przedmiotem obowiązków”.';
  if (/\bfrom a .* perspective\b/i.test(sentence)) return '„From a … perspective” to standardowa konstrukcja akademicka: „z perspektywy…”. Po „from” używamy rzeczownika „perspective”, nie przymiotnika.';
  if (/\bin light of\b/i.test(sentence) || term==='in light of') return '„In light of” to idiomatyczny łącznik akademicki: „w świetle / biorąc pod uwagę”. Nie tłumaczy się go dosłownie jako „w świetle lampy”; sygnalizuje wniosek wynikający z wcześniejszych ustaleń.';
  if (/\bagainst this background\b/i.test(sentence) || term==='against this background') return '„Against this background” to formalny łącznik: „na tym tle / w tym kontekście”. Wprowadza kolejny krok argumentacji na podstawie wcześniej przedstawionych informacji.';
  if (/\bwith regard to\b/i.test(sentence) || term==='with regard to') return '„With regard to” to formalne „w odniesieniu do / jeśli chodzi o”. Jest częste w tekstach naukowych i prawniczych, bo precyzyjnie ogranicza zakres zdania.';
  if (/\bthe\b/i.test(sentence) && term.includes(' ')) return 'To jest utrwalona konstrukcja akademicka lub prawnicza. Warto uczyć się jej jako całego zwrotu, ponieważ dosłowne tłumaczenie pojedynczych słów często brzmi nienaturalnie po polsku.';
  return 'W tym przykładzie hasło jest użyte w typowej dla angielskiego akademickiego konstrukcji. Zwróć uwagę przede wszystkim na część mowy i miejsce w zdaniu: angielski często wymaga innej formy wyrazu niż polski odpowiednik.';
}
function showCard(){const x=current(); if(!x)return; $('#cardCat').textContent=x.cat; $('#front').textContent=state.direction==='enpl'?x.en:x.pl; $('#back').textContent=state.direction==='enpl'?x.pl:x.en; $('#exEn').textContent=x.e; $('#exPl').textContent=x.p; const wb=$('#whyBox'); if(wb){wb.textContent=whyExplanation(x);wb.classList.add('hidden')} const wbtn=$('#whyBtn'); if(wbtn)wbtn.textContent='Dlaczego tak?'; $('#backArea').classList.add('hidden'); $('#reveal').classList.remove('hidden'); updateStats(); save()}
function nextCard(){const p=pool(); if(!p.length)return; let n=p[Math.floor(Math.random()*p.length)]; if(p.length>1&&n.i===state.index) n=p[(p.findIndex(x=>x.i===n.i)+1)%p.length]; state.index=n.i; showCard()}
function setView(v){view=v; $('#app').classList.toggle('reading',v==='reader'); $('#capture').hidden=true; ['cards','quiz','list','reader'].forEach(id=>$('#'+id).classList.toggle('hidden',id!==v)); $$('.tab').forEach(b=>b.classList.toggle('active',b.dataset.view===v)); if(v==='cards')showCard(); if(v==='quiz')newQuiz(); if(v==='list')renderList()}
function newQuiz(){const p=pool(); if(!p.length)return; qLocked=false; $('#feedback').textContent=''; $('#feedback').className='feedback'; $('#qNext').classList.add('hidden'); qItem=p[Math.floor(Math.random()*p.length)]; $('#qWord').textContent=state.direction==='enpl'?qItem.en:qItem.pl; const correct=state.direction==='enpl'?qItem.pl:qItem.en; const wrong=[...new Set((p.length<4?[...p,...DATA]:p).map(x=>state.direction==='enpl'?x.pl:x.en).filter(t=>t!==correct))].sort(()=>Math.random()-.5).slice(0,3); const opts=[correct,...wrong].sort(()=>Math.random()-.5); const box=$('#qOptions'); box.innerHTML=''; opts.forEach(t=>{const b=document.createElement('button'); b.textContent=t; b.addEventListener('click',()=>answerQuiz(t,correct,b)); box.appendChild(b)})}
function answerQuiz(chosen,correct,btn){if(qLocked)return; qLocked=true; state.total++; if(chosen===correct){state.correct++; if(!state.known.includes(qItem.i))state.known.push(qItem.i); state.review=state.review.filter(i=>i!==qItem.i); $('#feedback').textContent='Dobrze.'; $('#feedback').className='feedback good'}else{if(!state.review.includes(qItem.i))state.review.push(qItem.i); state.known=state.known.filter(i=>i!==qItem.i); $('#feedback').textContent='Nie. Poprawnie: '+correct; $('#feedback').className='feedback bad'} [...$('#qOptions').children].forEach(b=>{b.disabled=true;if(b.textContent===correct)b.style.borderColor='var(--good)'}); $('#qNext').classList.remove('hidden'); updateStats(); save()}
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
function renderList(){const q=$('#search').value.trim().toLowerCase(); const arr=pool().filter(x=>!q||[x.en,x.pl,x.e,x.p].some(v=>v.toLowerCase().includes(q))); $('#results').innerHTML=arr.map(x=>`<div class="item"><div class="tag">${esc(x.cat)}</div><div class="pair">${esc(x.en)} → ${esc(x.pl)}</div><div class="small"><b>EN:</b> ${esc(x.e)}<br><b>PL:</b> ${esc(x.p)}</div></div>`).join('')||'<div class="small">Brak wyników.</div>'; updateStats()}
setupReader();
$$('.tab').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
$('#category').addEventListener('change',()=>{if(view==='cards')showCard();if(view==='quiz')newQuiz();if(view==='list')renderList()});
$('#direction').addEventListener('click',()=>{state.direction=state.direction==='enpl'?'plen':'enpl'; $('#direction').textContent=state.direction==='enpl'?'EN → PL':'PL → EN'; save(); if(view==='cards')showCard(); if(view==='quiz')newQuiz()});
$('#random').addEventListener('click',()=>{if(view==='cards')nextCard();if(view==='quiz')newQuiz()});
$('#reveal').addEventListener('click',()=>{$('#reveal').classList.add('hidden');$('#backArea').classList.remove('hidden')});
if($('#whyBtn')) $('#whyBtn').addEventListener('click',()=>{const box=$('#whyBox'); const open=!box.classList.contains('hidden'); box.classList.toggle('hidden',open); $('#whyBtn').textContent=open?'Dlaczego tak?':'Ukryj wyjaśnienie';});
$('#next').addEventListener('click',nextCard);
$('#again').addEventListener('click',()=>{if(!state.review.includes(state.index))state.review.push(state.index); state.known=state.known.filter(i=>i!==state.index); save(); nextCard()});
$('#master').addEventListener('click',()=>{if(!state.known.includes(state.index))state.known.push(state.index); state.review=state.review.filter(i=>i!==state.index); save(); nextCard()});
$('#qNext').addEventListener('click',newQuiz);
$('#search').addEventListener('input',renderList);
$('#reset').addEventListener('click',()=>{if(confirm('Wyzerować postęp nauki?')){state.known=[];state.review=[];state.correct=0;state.total=0;save();updateStats();if(view==='cards')showCard();if(view==='quiz')newQuiz()}});
$('#direction').textContent=state.direction==='enpl'?'EN → PL':'PL → EN';
showCard();
if(location.hash==="#teksty")setView("reader");
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('./sw.js').catch(()=>{}); }
let deferredInstallPrompt=null;
const installBtn=document.querySelector('#installApp');
const installStatus=document.querySelector('#installStatus');
function isStandalone(){return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone===true}
function refreshInstallUi(){
  if(isStandalone()){
    if(installBtn) installBtn.classList.add('hidden');
    if(installStatus) installStatus.textContent='Aplikacja jest już uruchomiona w trybie aplikacji.';
    return;
  }
  if(installBtn){
    installBtn.disabled=!deferredInstallPrompt;
    installBtn.style.opacity=deferredInstallPrompt?'1':'.6';
  }
  if(installStatus){
    installStatus.textContent=deferredInstallPrompt
      ? 'Gotowe do instalacji. Naciśnij przycisk.'
      : 'Chrome jeszcze nie udostępnił instalacji. Otwórz tę stronę bezpośrednio w Chrome i odśwież ją raz.';
  }
}
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  deferredInstallPrompt=e;
  refreshInstallUi();
});
if(installBtn){
  installBtn.addEventListener('click',async()=>{
    if(!deferredInstallPrompt){
      refreshInstallUi();
      return;
    }
    deferredInstallPrompt.prompt();
    try{
      const choice=await deferredInstallPrompt.userChoice;
      if(installStatus) installStatus.textContent=choice.outcome==='accepted'?'Instalacja została zaakceptowana.':'Instalacja została anulowana.';
    }catch(e){}
    deferredInstallPrompt=null;
    refreshInstallUi();
  });
}
window.addEventListener('appinstalled',()=>{
  deferredInstallPrompt=null;
  if(installStatus) installStatus.textContent='Aplikacja została zainstalowana.';
  refreshInstallUi();
});
refreshInstallUi();


function setupReader(){
 const key='academicEnglish.reader.v1', cat='Moje teksty', id=()=>crypto.randomUUID();
 let db={texts:[],marks:[],current:'judgment',both:false};
 try{Object.assign(db,JSON.parse(localStorage.getItem(key)))}catch{alert('Nie udało się odczytać danych czytnika.');return}
 const lessons=[
 {id:'judgment',title:'Human judgment as a procedural safeguard',rows:[
 ['This article examines whether human involvement in automated decision-making amounts to a procedural safeguard.','Artykuł analizuje, czy udział człowieka w zautomatyzowanym podejmowaniu decyzji stanowi gwarancję proceduralną.'],
 ['We argue that the answer turns on what the reviewer is entitled and able to do.','Stawiamy tezę, że odpowiedź zależy od tego, do czego osoba weryfikująca decyzję jest uprawniona i co faktycznie może zrobić.'],
 ['Consider an official who may overturn a recommendation but has no access to the underlying evidence.','Rozważmy przypadek urzędnika, który może odrzucić rekomendację, lecz nie ma dostępu do dowodów stanowiących jej podstawę.'],
 ['Even if the recommendation is accurate, the official cannot assess whether the applicant’s objection is well founded.','Nawet jeśli rekomendacja jest trafna, urzędnik nie może ocenić, czy zarzut wnioskodawcy jest zasadny.'],
 ['It might be argued that a low error rate renders further scrutiny unnecessary.','Można by argumentować, że niski odsetek błędów czyni dalszą kontrolę zbędną.'],
 ['That objection overlooks the distinction between the reliability of a system and the justification of an individual decision.','Zarzut ten pomija różnicę między niezawodnością systemu a uzasadnieniem indywidualnej decyzji.'],
 ['It follows that the power to intervene, taken in isolation, is an inadequate measure of meaningful oversight.','Wynika z tego, że samo uprawnienie do interwencji jest niewystarczającą miarą rzeczywistego nadzoru.']
 ],q:'Które zdanie przedstawia kontrargument?',a:'Zdanie 5. „It might be argued” wprowadza możliwe stanowisko oponenta. W zdaniu 6 autorzy odpowiadają na ten argument.'},
 {id:'burden',title:'Who should bear the burden of proof?',rows:[
 ['Suppose that an applicant challenges a refusal based on an algorithmic score.','Załóżmy, że wnioskodawczyni kwestionuje odmowę opartą na ocenie punktowej wygenerowanej przez algorytm.'],
 ['She alleges that the authority relied on outdated records.','Wnioskodawczyni zarzuca organowi, że oparł się na nieaktualnych danych.'],
 ['To substantiate that claim, she would have to identify the records used at the time of the decision.','Aby uzasadnić to twierdzenie, wnioskodawczyni musiałaby wskazać dane wykorzystane w chwili wydania decyzji.'],
 ['Yet the authority alone has access to the relevant files.','Tymczasem wyłącznie organ ma dostęp do odpowiednich akt.'],
 ['In light of this asymmetry, we propose that the authority be required to disclose which records it consulted.','W świetle tej asymetrii proponujemy nałożenie na organ obowiązku ujawnienia, z jakich danych korzystał.'],
 ['Such a duty of disclosure would not, in itself, shift the burden of proof.','Taki obowiązek ujawnienia informacji sam w sobie nie przenosiłby ciężaru dowodu.']
 ],q:'Czy autorzy opisują obowiązujące prawo?',a:'„We propose” sygnalizuje postulat. Autorzy proponują ujawnienie informacji i odróżniają je od przeniesienia ciężaru dowodu.'}
 ];
 const glossary=new Map([...DATA.map(x=>[x.en.toLowerCase(),x.pl]),...Object.entries({
 'human judgment':'ludzki osąd','whether':'czy','human involvement':'udział człowieka','automated decision-making':'zautomatyzowane podejmowanie decyzji','amounts to':'stanowi','procedural safeguard':'gwarancja proceduralna','safeguard':'gwarancja','we argue that':'stawiamy tezę, że','turns on':'zależy od','reviewer':'osoba weryfikująca','entitled':'uprawniony','overturn':'uchylić lub odrzucić','underlying evidence':'dowody stanowiące podstawę','evidence':'dowody','well founded':'zasadny','objection':'zarzut','it might be argued':'można by argumentować','scrutiny':'wnikliwa kontrola','overlooks':'pomija','reliability':'niezawodność','justification':'uzasadnienie','it follows that':'wynika z tego, że','taken in isolation':'rozpatrywane w oderwaniu od innych czynników','meaningful oversight':'rzeczywisty nadzór','applicant':'wnioskodawca','challenges':'kwestionuje','refusal':'odmowa','authority':'organ','alleges':'zarzuca','relied on':'oparł się na','substantiate':'uzasadnić','claim':'twierdzenie','disclose':'ujawnić','duty of disclosure':'obowiązek ujawnienia informacji','burden of proof':'ciężar dowodu','shift the burden of proof':'przenieść ciężar dowodu'
 })]);
 const base=DATA.length;
 function sync(){
  DATA.splice(base);
  for(const m of db.marks) DATA.push({...m,cat,pl:m.pl||m.p});
  const select=$('#category');
  if(db.marks.length&&!select.querySelector('[data-own]')){
   const o=new Option(cat,cat);o.dataset.own='1';select.add(o,1)
  }
  if(!db.marks.length)select.querySelector('[data-own]')?.remove();
 }
 function persist(){
  try{localStorage.setItem(key,JSON.stringify(db));sync();return true}
  catch{alert('Nie udało się zapisać zmian. Sprawdź wolne miejsce i dostęp do pamięci przeglądarki.');return false}
 }
 sync();
 const css=document.createElement('style');
 css.textContent=`
 button,summary{cursor:pointer}.tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.tabs button{padding:9px 2px;font-size:14px}
 .reading{max-width:1060px}.reading :is(#installBox,.controls,.stats,.progress,#reset){display:none}
 #reader{margin-top:16px}#reader .row,dialog .row{align-items:center;margin:10px 0}
 #reader button,dialog button{font-size:14px;padding:8px 11px}
 #reader .line{padding:16px 0;border-bottom:1px solid var(--line);display:grid;gap:12px;align-items:start}
 .english,.polish{font:21px/1.6 Georgia,serif;overflow-wrap:anywhere}
 .english{cursor:pointer;user-select:text}.english::selection{background:#a83246;color:white}
 .polish{color:#c4d6fa;font-size:19px}.english span:hover{background:#293753}
 #reader mark{background:#532330;color:#ff9c9c;border-bottom:2px solid #ff626c;cursor:pointer}
 #reader .translation{background:none;color:var(--accent);border:0;min-height:36px;padding:4px 0}
 #reader summary{color:var(--accent);padding:10px 0}
 dialog{color:var(--text);background:var(--card2);border:1px solid var(--line);border-radius:18px;width:min(94%,560px);max-height:90dvh;overflow-wrap:anywhere}
 dialog::backdrop{background:#040916cc}dialog textarea{width:100%;font:16px system-ui;background:var(--card);color:white;padding:10px;border-radius:10px;border:1px solid var(--line)}
 dialog label{display:block;margin:12px 0}#capture{position:fixed;bottom:15%;left:50%;transform:translateX(-50%);background:#a72b42;z-index:5;white-space:nowrap}
 @media(min-width:760px){.line:has(.polish:not([hidden])){grid-template-columns:1fr 1fr;gap:30px!important}}
 `;
 document.head.append(css);
 $('.tabs').insertAdjacentHTML('beforeend','<button class="tab" data-view="reader">Teksty</button>');
 $('.tabs').insertAdjacentHTML('afterend',`<section id="reader" class="hidden">
 <select id="book" aria-label="Wybierz tekst"></select>
 <div class="row"><button id="parallel"></button><button id="addText">+ Własny tekst</button><button id="study"></button></div>
 <div class="small" id="origin"></div>
 <div class="small">Dotknij słowa lub zaznacz frazę w jednym fragmencie. Czerwone hasło możesz edytować po dotknięciu.</div>
 <article id="passages"></article><button hidden id="capture">Zapisz zaznaczenie</button>
 </section><dialog id="edit"></dialog>`);
 const book=$('#book'),edit=$('#edit'),capture=$('#capture'),article=$('#passages');
 let doc,selection;
 function render(){
  const all=[...lessons,...db.texts];
  doc=all.find(x=>x.id===db.current)||all[0];
  book.replaceChildren(...all.map(x=>new Option(x.title,x.id)));book.value=doc.id;
  $('#origin').textContent=doc.q?'Tekst ćwiczeniowy • '+doc.rows.length+' zdań':'Twój tekst • '+doc.rows.length+' fragm.';
  $('#parallel').textContent=db.both?'Ukryj polski':'Pokaż cały PL';
  $('#study').textContent='Fiszki ('+db.marks.length+')';$('#study').disabled=!db.marks.length;
  article.innerHTML=doc.rows.map(([e,p],i)=>`<div class="line"><div><div class="english" lang="en" data-index="${i}"></div><button class="translation" aria-expanded="${db.both}">${i+1} · ${db.both?'Ukryj PL':'Pokaż PL'}</button></div><div class="polish" ${db.both?'':'hidden'}>${esc(p)}</div></div>`).join('')+(doc.q?`<details class="item"><summary>${doc.q}</summary>${doc.a}</details>`:'');
  $$('.english').forEach(paint)
 }
 function paint(el){
  const i=+el.dataset.index,e=doc.rows[i][0];
  const tokens=s=>esc(s).replace(/[\p{L}\p{N}]+(?:[’\-][\p{L}\p{N}]+)*/gu,w=>'<span>'+w+'</span>');
  let start=0,html='';
  for(const m of db.marks.filter(x=>x.doc===doc.id&&x.row===i).sort((a,b)=>a.start-b.start)){
   html+=tokens(e.slice(start,m.start))+'<mark data-id="'+m.uid+'">'+esc(m.en)+'</mark>';start=m.end
  }
  el.innerHTML=html+tokens(e.slice(start))
 }
 function openMark(el,start,end){
  const row=+el.dataset.index,[e,p]=doc.rows[row],en=e.slice(start,end);
  const old=db.marks.find(m=>m.doc===doc.id&&m.row===row&&m.start<end&&m.end>start);
  if(old&&(old.start!==start||old.end!==end))return alert('Zaznaczenie obejmuje zapisane hasło. Usuń je, aby zmienić zakres.');
  const hint=old?.pl||db.marks.find(m=>m.en.toLowerCase()===en.toLowerCase())?.pl||glossary.get(en.toLowerCase())||'';
  edit.innerHTML=`<form><div class="tag">Moje teksty · EN → PL</div><h2>${esc(en)}</h2><p>${esc(p)}</p>
  <label>Znaczenie w tym zdaniu<input id="meaning" placeholder="Wpisz polski odpowiednik" value="${esc(hint)}"></label>
  <div class="small">Możesz zostawić puste pole. Na odwrocie fiszki zobaczysz wtedy cały polski fragment.</div>
  <div class="row"><button class="primary">Zapisz do słownika</button><button type="button" class="cancel">Anuluj</button>${old?'<button type="button" id="removeMark">Usuń</button>':''}</div></form>`;
  function commit(remove){
   const before=db.marks;
   const m={uid:old?.uid||id(),doc:doc.id,row,start,end,en,pl:$('#meaning').value.trim(),e,p};
   db.marks=before.filter(x=>x!==old);if(!remove)db.marks.push(m);
   if(!persist()){db.marks=before;return}
   if(old){for(const k of ['known','review'])state[k]=state[k].filter(x=>x!==old.uid);save()}
   edit.close();paint(el);$('#study').textContent='Fiszki ('+db.marks.length+')';$('#study').disabled=!db.marks.length
  }
  edit.querySelector('form').onsubmit=ev=>{ev.preventDefault();commit(false)};
  if(old)$('#removeMark').onclick=()=>commit(true);
  edit.showModal()
 }
 edit.onclick=ev=>{if(ev.target.matches('.cancel'))edit.close()};
 function offset(el,node,pos){const r=document.createRange();r.selectNodeContents(el);r.setEnd(node,pos);return r.toString().length}
 document.addEventListener('selectionchange',()=>{
  capture.hidden=true;
  const s=getSelection();if(!s.rangeCount||s.isCollapsed||edit.open||view!=='reader')return;
  const r=s.getRangeAt(0),el=(r.startContainer.nodeType===1?r.startContainer:r.startContainer.parentElement)?.closest('.english');
  if(!el||!el.contains(r.endContainer)||!s.toString().trim())return;
  const start=offset(el,r.startContainer,r.startOffset)+s.toString().search(/\S/);
  selection=[el,start,start+s.toString().trim().length];capture.hidden=false
 });
 capture.onpointerdown=ev=>ev.preventDefault();
 capture.onclick=()=>{capture.hidden=true;getSelection().removeAllRanges();openMark(...selection)};
 article.onclick=ev=>{
  const t=ev.target;
  if(t.matches('.translation')){
   const p=t.closest('.line').querySelector('.polish');p.hidden=!p.hidden;t.setAttribute('aria-expanded',!p.hidden);t.textContent=t.textContent.split('·')[0]+'· '+(p.hidden?'Pokaż PL':'Ukryj PL');return
  }
  if(!t.matches('.english span,.english mark')||!getSelection().isCollapsed)return;
  const el=t.parentElement,start=offset(el,t,0);openMark(el,start,start+t.textContent.length)
 };
 book.onchange=()=>{db.current=book.value;persist();render()};
 $('#parallel').onclick=()=>{db.both=!db.both;persist();render()};
 $('#study').onclick=()=>{$('#category').value=cat;state.index=db.marks.at(-1).uid;setView('cards')};
 $('#addText').onclick=()=>{
  edit.innerHTML=`<form><b>Dodaj tekst równoległy</b><p class="small">Wklej obie wersje. Każdy niepusty wiersz to jedno zdanie lub akapit. Zachowaj tę samą kolejność. Tekst zostanie w tej przeglądarce.</p>
  <label>Tytuł<input required id="titleText"></label>
  <label>Angielski<textarea required rows="4" id="enText"></textarea></label>
  <label>Polski<textarea required rows="4" id="plText"></textarea></label>
  <div id="counts" class="small"></div><div class="row"><button class="primary">Dodaj tekst</button><button class="cancel" type="button">Anuluj</button></div></form>`;
  const lines=s=>$(s).value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  const form=edit.querySelector('form');
  form.oninput=()=>$('#counts').textContent='Wiersze EN '+lines('#enText').length+' · PL '+lines('#plText').length;
  form.onsubmit=ev=>{
   ev.preventDefault();const en=lines('#enText'),pl=lines('#plText'),title=$('#titleText').value.trim();
   if(!title||!en.length||en.length!==pl.length)return alert('Podaj tytuł i równą liczbę fragmentów EN i PL.');
   const prev=db.current;db.current=id();db.texts.push({id:db.current,title,rows:en.map((x,i)=>[x,pl[i]])});
   if(!persist()){db.texts.pop();db.current=prev;return}
   edit.close();render()
  };edit.showModal()
 };
 render()
}
