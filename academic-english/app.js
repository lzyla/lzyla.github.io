const KEY='academicLegalEnglishPL_v1';
let state={known:[],review:[],direction:'enpl',index:0,correct:0,total:0};
try{const s=JSON.parse(localStorage.getItem(KEY)); if(s) state={...state,...s}}catch(e){}
let view='cards', qItem=null, qLocked=false;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function pool(){const c=$('#category').value; return DATA.map((x,i)=>({...x,i:x.uid||i})).filter(x=>c==='Wszystkie'||x.cat===c)}
function updateStats(){const p=pool(); $('#known').textContent=state.known.length; $('#reviewCount').textContent=state.review.length; $('#poolCount').textContent=p.length; $('#score').textContent=state.correct+' / '+state.total; const pct=p.length?Math.round(100*p.filter(x=>state.known.includes(x.i)).length/p.length):0; $('#progressBar').style.width=pct+'%'}
function current(){const p=pool(); if(!p.length)return null; if(!p.some(x=>x.i===state.index))state.index=p[0].i; return p.find(x=>x.i===state.index)}
function whyExplanation(x){if(x.note)return x.note;if(x.uid)return 'Porównaj fragmenty EN i PL. Dotknij czerwonego hasła w zakładce Teksty, aby poprawić jego znaczenie.';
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
function showCard(){const x=current(); if(!x)return; $('#cardCat').textContent=x.cat; $('#front').textContent=state.direction==='enpl'?x.en:x.pl; $('#back').textContent=state.direction==='enpl'?x.pl:x.en; $('#exEn').textContent=x.e; $('#exPl').textContent=x.p; const wb=$('#whyBox'); if(wb){wb.textContent=whyExplanation(x);wb.classList.add('hidden')} const wbtn=$('#whyBtn'); if(wbtn){wbtn.hidden=!x.note;wbtn.textContent='Dlaczego tak?'} $('#backArea').classList.add('hidden'); $('#reveal').classList.remove('hidden'); updateStats(); save()}
function nextCard(){const p=pool(); if(!p.length)return; let n=p[Math.floor(Math.random()*p.length)]; if(p.length>1&&n.i===state.index) n=p[(p.findIndex(x=>x.i===n.i)+1)%p.length]; state.index=n.i; showCard()}
function setView(v){view=v; $('#app').classList.toggle('reading',v==='reader'); $('#capture').hidden=true; ['cards','quiz','list','reader'].forEach(id=>$('#'+id).classList.toggle('hidden',id!==v)); $$('.tab').forEach(b=>b.classList.toggle('active',b.dataset.view===v)); if(v==='cards')showCard(); if(v==='quiz')newQuiz(); if(v==='list')renderList()}
function newQuiz(){const p=pool(); if(!p.length)return; qLocked=false; $('#feedback').textContent=''; $('#feedback').className='feedback'; $('#qNext').classList.add('hidden'); qItem=p[Math.floor(Math.random()*p.length)]; $('#qWord').textContent=state.direction==='enpl'?qItem.en:qItem.pl; const correct=state.direction==='enpl'?qItem.pl:qItem.en; const wrong=[...new Set((p.length<4?[...p,...DATA]:p).map(x=>state.direction==='enpl'?x.pl:x.en).filter(t=>t!==correct))].sort(()=>Math.random()-.5).slice(0,3); const opts=[correct,...wrong].sort(()=>Math.random()-.5); const box=$('#qOptions'); box.innerHTML=''; opts.forEach(t=>{const b=document.createElement('button'); b.textContent=t; b.addEventListener('click',()=>answerQuiz(t,correct,b)); box.appendChild(b)})}
function answerQuiz(chosen,correct,btn){if(qLocked)return; qLocked=true; state.total++; if(chosen===correct){state.correct++; if(!state.known.includes(qItem.i))state.known.push(qItem.i); state.review=state.review.filter(i=>i!==qItem.i); $('#feedback').textContent='Dobrze.'; $('#feedback').className='feedback good'}else{if(!state.review.includes(qItem.i))state.review.push(qItem.i); state.known=state.known.filter(i=>i!==qItem.i); $('#feedback').textContent='Nie. Poprawnie: '+correct; $('#feedback').className='feedback bad'} [...$('#qOptions').children].forEach(b=>{b.disabled=true;if(b.textContent===correct)b.style.borderColor='var(--good)'}); $('#qNext').classList.remove('hidden'); updateStats(); save()}
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
function renderList(){const q=$('#search').value.trim().toLowerCase(); const arr=pool().filter(x=>!q||[x.en,x.pl,x.e,x.p].some(v=>v.toLowerCase().includes(q))); $('#results').innerHTML=arr.map(x=>`<div class="item"><div class="tag">${esc(x.cat)}</div><div class="pair">${esc(x.en)} → ${esc(x.pl)}</div><div class="small"><b>EN:</b> ${esc(x.e)}<br><b>PL:</b> ${esc(x.p)}</div>${x.note?`<details><summary>Wyjaśnienie</summary><p>${esc(x.note)}</p></details>`:''}</div>`).join('')||'<div class="small">Brak wyników.</div>'; updateStats()}
if(!$('#whyBtn'))$('#backArea .row').insertAdjacentHTML('beforebegin','<button id="whyBtn" hidden>Dlaczego tak?</button><p class="hidden" id="whyBox"></p>');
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
 let db={texts:[],marks:[],current:'oversight',both:false};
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
 const extended=[
 {
  "id": "oversight",
  "title": "When does human oversight make a difference?",
  "pl": "Kiedy nadzór ze strony człowieka ma znaczenie?",
  "code": "32024R1689",
  "ref": "Akt w sprawie AI · art. 14 i 26",
  "rows": [
   [
    "A public employment agency uses a high-risk AI system to rank applications for a training programme. Of the four hundred people who apply each month, only forty can be admitted.",
    "Publiczna służba zatrudnienia korzysta z systemu AI wysokiego ryzyka, aby uszeregować wnioski o udział w programie szkoleniowym. Spośród czterystu osób, które zgłaszają się co miesiąc, można przyjąć tylko czterdzieści.",
    [
     [
      "high-risk AI system",
      "system AI wysokiego ryzyka",
      "W angielskim określenie ryzyka poprzedza nazwę systemu. W polskim występuje po niej."
     ],
     [
      "Of the four hundred people",
      "spośród czterystu osób",
      "Wysunięte na początek „of” wskazuje zbiór, z którego wybieramy część."
     ]
    ]
   ],
   [
    "Before the list becomes final, an official must sign it. Could the signature establish that the official has exercised independent judgment? This article argues that its evidential value depends on how the list was produced.",
    "Zanim lista stanie się ostateczna, urzędnik musi ją podpisać. Czy podpis może dowodzić, że urzędnik dokonał samodzielnej oceny? W artykule stawiam tezę, że wartość dowodowa podpisu zależy od sposobu sporządzenia listy.",
    [
     [
      "evidential value",
      "wartość dowodowa",
      "Chodzi o to, czego można dowieść za pomocą podpisu."
     ],
     [
      "This article argues that",
      "w artykule stawiam tezę, że",
      "Autor przedstawia własne stanowisko. Po polsku naturalnie brzmi pierwsza osoba."
     ]
    ]
   ],
   [
    "Under the AI Act, the distinction between the provider and the deployer matters here. The former can design a tool that allows a user to disregard a score. The latter can decide how much time staff have to investigate it.",
    "Na gruncie aktu w sprawie AI istotne jest tu rozróżnienie między dostawcą a podmiotem stosującym. Dostawca może zaprojektować narzędzie, które pozwala użytkownikowi pominąć wynik punktowy. Podmiot stosujący może zdecydować, ile czasu pracownicy mają na jego sprawdzenie.",
    [
     [
      "provider",
      "dostawca",
      "W tym przykładzie chodzi o podmiot oferujący system pod własną nazwą."
     ],
     [
      "deployer",
      "podmiot stosujący",
      "Termin z polskiej wersji aktu. Określenie „wdrożeniowiec” błędnie sugerowałoby pracownika technicznego."
     ],
     [
      "The former",
      "pierwszy z wymienionych, tu dostawca",
      "„The latter” odsyła do drugiego podmiotu. W przekładzie powtórzono obie nazwy dla jasności."
     ]
    ]
   ],
   [
    "Suppose that the interface displays only the names of the forty highest-ranked candidates. An official who spots an obvious error can remove a name, but cannot see who narrowly missed the cut.",
    "Załóżmy, że interfejs wyświetla jedynie nazwiska czterdziestu najwyżej sklasyfikowanych kandydatów. Urzędnik, który dostrzeże oczywisty błąd, może usunąć nazwisko, lecz nie widzi, komu niewiele zabrakło do zakwalifikowania się.",
    [
     [
      "narrowly missed the cut",
      "o włos nie zakwalifikował się",
      "Idiom opisuje wynik tuż poniżej progu przyjęcia."
     ]
    ]
   ],
   [
    "Now consider an applicant whose work history appears to contain a two-year gap. She has submitted a certificate showing that she spent those years caring for a relative. The system has classified the certificate as unrelated correspondence.",
    "Rozważmy teraz przypadek kandydatki, w której historii zatrudnienia widnieje pozornie dwuletnia przerwa. Przedłożyła zaświadczenie, z którego wynika, że przez te dwa lata opiekowała się krewnym. System zakwalifikował zaświadczenie jako korespondencję niezwiązaną ze sprawą.",
    [
     [
      "appears to contain",
      "wydaje się zawierać",
      "Autor zastrzega, że taki obraz wynika z dokumentacji i może być mylący."
     ]
    ]
   ],
   [
    "Had the official been able to inspect her file, the misclassification might have come to light. It does not follow that she would have secured a place. Other candidates may still have had stronger claims.",
    "Gdyby urzędnik mógł zapoznać się z jej aktami, błędna klasyfikacja mogłaby wyjść na jaw. Nie wynika z tego, że kandydatka dostałaby się na szkolenie. Inni kandydaci mogli nadal mieć mocniejsze podstawy do przyjęcia.",
    [
     [
      "Had the official been able to",
      "gdyby urzędnik mógł",
      "Inwersja zastępuje „If the official had been able to”. Mowa o niezrealizowanej możliwości w przeszłości."
     ],
     [
      "It does not follow that",
      "nie wynika z tego, że",
      "Autor odrzuca wnioskowanie. Nadal dopuszcza prawdziwość samego wniosku."
     ]
    ]
   ],
   [
    "One might object that opening every file would defeat the purpose of automated ranking. The objection carries weight insofar as it concerns the cost of checking hundreds of applications under a tight deadline.",
    "Można by zarzucić, że przeglądanie wszystkich akt przekreśliłoby cel automatycznego tworzenia rankingu. Zarzut jest przekonujący w takim zakresie, w jakim dotyczy kosztu sprawdzenia setek wniosków w krótkim terminie.",
    [
     [
      "One might object that",
      "można by zarzucić, że",
      "Tak autor wprowadza możliwy kontrargument."
     ],
     [
      "insofar as",
      "w takim zakresie, w jakim",
      "Ogranicza zakres zgody z oponentem."
     ]
    ]
   ],
   [
    "A narrower proposal is available. The agency could allow officials to examine disputed files and draw a random sample from the remaining applications. Each method would reveal errors that the other might miss.",
    "Można zaproponować rozwiązanie o węższym zakresie. Agencja mogłaby umożliwić urzędnikom zbadanie akt spraw spornych i wylosowanie próby spośród pozostałych wniosków. Każda z tych metod pozwoliłaby wykryć błędy, które mogłyby umknąć przy zastosowaniu drugiej.",
    [
     [
      "draw a random sample",
      "wylosować próbę",
      "Utrwalone połączenie w opisie metod badawczych."
     ]
    ]
   ],
   [
    "For the purposes of evaluating human oversight, we should therefore ask which mistakes the official was in a position to detect. Counting signatures tells us very little about the answer.",
    "Aby ocenić nadzór ze strony człowieka, należy zatem zapytać, jakie błędy urzędnik był w stanie wykryć. Sama liczba podpisów niewiele nam o tym mówi.",
    [
     [
      "human oversight",
      "nadzór ze strony człowieka",
      "Tak brzmi nagłówek art. 14 w polskiej wersji aktu w sprawie AI."
     ],
     [
      "was in a position to",
      "był w stanie",
      "Konstrukcja obejmuje praktyczne warunki działania, w tym dostęp do akt."
     ]
    ]
   ]
  ],
  "q": "Czy wykrycie błędu przesądzałoby o przyjęciu kandydatki?",
  "a": "Nie. W akapicie 6 „might have” wskazuje możliwość wykrycia błędu. „It does not follow” oddziela tę kwestię od wyniku rekrutacji."
 },
 {
  "id": "decision",
  "title": "Who actually decided the case?",
  "pl": "Kto tak naprawdę rozstrzygnął sprawę?",
  "code": "32016R0679",
  "ref": "RODO · art. 22",
  "rows": [
   [
    "A lender informs a customer that her application for credit has been rejected. The letter bears the name of a senior employee and states that the application was carefully considered. The customer requests a copy of the assessment.",
    "Kredytodawca informuje klientkę, że jej wniosek o kredyt został odrzucony. Na piśmie widnieje nazwisko pracownika wyższego szczebla oraz zapewnienie, że wniosek starannie rozpatrzono. Klientka prosi o kopię oceny.",
    [
     [
      "lender",
      "kredytodawca",
      "W tym przykładzie chodzi o udzielenie kredytu."
     ],
     [
      "bears the name of",
      "widnieje na nim nazwisko",
      "W odniesieniu do dokumentu „bear” znaczy tu „zawierać”. Samo nazwisko nie dowodzi złożenia podpisu."
     ]
    ]
   ],
   [
    "The file contains a credit score, a short note and a timestamp. According to the note, the employee agreed with the recommendation. Exactly eleven seconds elapsed between the creation of the score and the recording of that agreement.",
    "W aktach znajdują się wynik punktowej oceny zdolności kredytowej, krótka notatka i znacznik czasu. Z notatki wynika, że pracownik zgodził się z rekomendacją. Od wygenerowania wyniku do odnotowania tej zgody upłynęło dokładnie jedenaście sekund.",
    [
     [
      "credit score",
      "wynik punktowej oceny zdolności kredytowej",
      "„Score” oznacza tu rezultat oceny wyrażony liczbą."
     ],
     [
      "According to the note",
      "z notatki wynika, że",
      "Autor przypisuje informację konkretnemu źródłu. Nie przesądza o jej wiarygodności."
     ]
    ]
   ],
   [
    "Article 22 of the GDPR gives particular significance to the word “solely”. For present purposes, assume that the refusal significantly affects the customer and that the score was generated by automated processing of personal data.",
    "W art. 22 RODO szczególne znaczenie ma słowo „wyłącznie”. Na potrzeby tych rozważań przyjmijmy, że odmowa istotnie wpływa na klientkę i że wynik uzyskano w drodze zautomatyzowanego przetwarzania danych osobowych.",
    [
     [
      "solely",
      "wyłącznie",
      "Słowo wyznacza zakres analizowanej przesłanki."
     ],
     [
      "automated processing",
      "zautomatyzowane przetwarzanie",
      "Proces przetwarzania danych trzeba odróżnić od decyzji opartej na jego wyniku."
     ],
     [
      "For present purposes",
      "na potrzeby tych rozważań",
      "Autor upraszcza stan faktyczny, aby wyodrębnić badany problem."
     ]
    ]
   ],
   [
    "The question is whether the refusal was based solely on that processing. In addressing it, we must distinguish between an employee who records a result and one who considers whether the result should be acted upon.",
    "Pytanie brzmi, czy odmowa opierała się wyłącznie na tym przetwarzaniu. Aby na nie odpowiedzieć, musimy odróżnić pracownika, który odnotowuje wynik, od pracownika, który rozważa, czy należy na jego podstawie podjąć działanie.",
    [
     [
      "was based solely on",
      "opierała się wyłącznie na",
      "Po „on” występuje podstawa decyzji."
     ],
     [
      "In addressing it",
      "aby na nie odpowiedzieć",
      "„It” odsyła do pytania. „Address a question” to zająć się pytaniem."
     ]
    ]
   ],
   [
    "The short interval lends support to the first interpretation. Yet it is also consistent with a different account. The employee may have examined the application earlier and waited for the score to confirm a provisional assessment.",
    "Krótki odstęp czasu przemawia za pierwszą interpretacją. Da się go jednak pogodzić również z innym przebiegiem zdarzeń. Pracownik mógł wcześniej przeanalizować wniosek i czekać, aż wynik potwierdzi wstępną ocenę.",
    [
     [
      "lends support to",
      "przemawia za",
      "Wzmacnia hipotezę, pozostawiając miejsce na inne wyjaśnienia."
     ],
     [
      "may have examined",
      "mógł przeanalizować",
      "„May have” z imiesłowem wyraża przypuszczenie dotyczące przeszłości."
     ]
    ]
   ],
   [
    "How could the two accounts be tested? An earlier draft, for instance, might show that the employee had identified an inconsistency in the income figures and had asked the customer to explain it.",
    "Jak można by zweryfikować obie wersje zdarzeń? Przykładowo z wcześniejszego projektu oceny mogłoby wynikać, że pracownik dostrzegł rozbieżność w danych o dochodach i poprosił klientkę o jej wyjaśnienie.",
    [
     [
      "accounts",
      "wersje zdarzeń",
      "Mimo bankowego kontekstu chodzi o konkurencyjne relacje z przebiegu sprawy."
     ],
     [
      "had identified",
      "wcześniej dostrzegł",
      "Past perfect porządkuje zdarzenia. W polskim często wystarcza czas przeszły i kontekst."
     ]
    ]
   ],
   [
    "Conversely, internal instructions might require staff to accept every score below a given threshold as conclusive. If so, even a lengthy interview could have little bearing on the final outcome.",
    "Z kolei wewnętrzne instrukcje mogłyby nakazywać pracownikom uznawanie każdego wyniku poniżej określonego progu za rozstrzygający. W takim przypadku nawet długa rozmowa mogłaby mieć niewielki wpływ na ostateczny wynik sprawy.",
    [
     [
      "conclusive",
      "rozstrzygający",
      "Wynik przesądzałby o odmowie."
     ],
     [
      "have little bearing on",
      "mieć niewielki wpływ na",
      "Cały zwrot opisuje ograniczone znaczenie danej okoliczności."
     ]
    ]
   ],
   [
    "For the data subject, access to a chronology may thus be useful but incomplete. A record of when someone opened a file cannot, on its own, establish what that person was free to decide.",
    "Dla osoby, której dane dotyczą, dostęp do chronologicznego zestawienia zdarzeń może zatem być przydatny, choć nie daje pełnego obrazu. Sam zapis chwili otwarcia akt nie pozwala ustalić, o czym osoba przeglądająca akta mogła samodzielnie zdecydować.",
    [
     [
      "data subject",
      "osoba, której dane dotyczą",
      "Ustalony odpowiednik w RODO."
     ],
     [
      "on its own",
      "sam w sobie",
      "W przekładzie funkcję tego wtrącenia pełni słowo „sam”."
     ]
    ]
   ],
   [
    "Our conclusion is limited. The evidence warrants further inquiry into the employee’s role. Whether an exception under Article 22(2) applies, and which safeguards would then be relevant, are separate questions.",
    "Nasz wniosek ma ograniczony zakres. Zebrane dowody uzasadniają dalsze badanie roli pracownika. Odrębnymi kwestiami są to, czy ma zastosowanie któryś z wyjątków przewidzianych w art. 22 ust. 2, oraz to, jakie zabezpieczenia miałyby wówczas znaczenie.",
    [
     [
      "warrants further inquiry",
      "uzasadnia dalsze badanie",
      "„Warrant” jest tu czasownikiem. Nie oznacza gwarantowania wyniku."
     ],
     [
      "Article 22(2)",
      "art. 22 ust. 2",
      "Cyfra w nawiasie oznacza w tym odesłaniu ustęp."
     ]
    ]
   ]
  ],
  "q": "Jak autor podważa wniosek wyprowadzony z jedenastu sekund?",
  "a": "W akapicie 5 dopuszcza wcześniejszą ocenę wniosku. Akapit 7 odwraca rozumowanie. Nawet długa rozmowa może niczego nie zmienić, jeśli wynik jest wiążący."
 },
 {
  "id": "remedy",
  "title": "A remedy that comes too late?",
  "pl": "Czy środek prawny może przyjść za późno?",
  "code": "12016P047",
  "ref": "Karta praw podstawowych UE · art. 47",
  "rows": [
   [
    "A university awards a small number of scholarships for a summer course abroad. An unsuccessful candidate learns on Friday that her application was treated as incomplete. The two-week course begins the following Monday.",
    "Uniwersytet przyznaje niewielką liczbę stypendiów na letni kurs za granicą. W piątek jedna z kandydatek, które nie otrzymały stypendium, dowiaduje się, że jej wniosek uznano za niekompletny. Dwutygodniowy kurs rozpoczyna się w najbliższy poniedziałek.",
    [
     [
      "unsuccessful candidate",
      "kandydatka, która nie otrzymała stypendium",
      "Przymiotnik opisuje wynik konkretnego postępowania."
     ],
     [
      "was treated as",
      "uznano za",
      "Polska forma bezosobowa pozwala zachować sens strony biernej."
     ]
    ]
   ],
   [
    "The university offers to reconsider the case in six weeks. By the time a fresh decision is made, the course will have ended. Can a procedure that allows every factual error to be corrected still leave an applicant without an effective remedy?",
    "Uniwersytet proponuje ponowne rozpatrzenie sprawy za sześć tygodni. Zanim zapadnie nowa decyzja, kurs już się zakończy. Czy mimo możliwości skorygowania każdego błędu w ustaleniach faktycznych procedura może pozostawić wnioskodawczynię bez skutecznego środka prawnego?",
    [
     [
      "effective remedy",
      "skuteczny środek prawny",
      "Termin z art. 47 Karty. W innym kontekście „remedy” może oznaczać konkretną formę ochrony."
     ],
     [
      "will have ended",
      "już się zakończy",
      "Future perfect pokazuje, że coś nastąpi przed innym przyszłym zdarzeniem."
     ]
    ]
   ],
   [
    "To isolate the issue of timing, assume that the dispute falls within the scope of EU law and concerns a right guaranteed by that law. We take Article 47 of the Charter as our starting point.",
    "Aby skupić się na kwestii czasu, przyjmijmy, że spór mieści się w zakresie stosowania prawa Unii i dotyczy prawa gwarantowanego przez prawo Unii. Punktem wyjścia naszych rozważań jest art. 47 Karty.",
    [
     [
      "falls within the scope of",
      "mieści się w zakresie stosowania",
      "„Scope” odnosi się do granic zastosowania danego reżimu prawnego."
     ],
     [
      "assume that",
      "przyjmijmy, że",
      "To założenie hipotetyczne. Autor nie wykazuje tutaj związku sprawy z prawem UE."
     ]
    ]
   ],
   [
    "An internal review may resolve the dispute quickly. It would nevertheless be a mistake to equate a second look by the scholarship committee with a hearing before an independent and impartial tribunal.",
    "Wewnętrzna weryfikacja może doprowadzić do szybkiego rozwiązania sporu. Błędem byłoby jednak utożsamianie ponownego zbadania sprawy przez komisję stypendialną z rozpatrzeniem jej przez niezawisły i bezstronny sąd.",
    [
     [
      "independent and impartial tribunal",
      "niezawisły i bezstronny sąd",
      "W tym kontekście „tribunal” oddajemy jako „sąd”, zgodnie z językiem Karty."
     ],
     [
      "equate",
      "utożsamiać",
      "W konstrukcji „equate A with B” po „with” pojawia się drugi człon porównania."
     ]
    ]
   ],
   [
    "The practical question is what a court could still protect at each stage. Before the course begins, an interim measure might preserve a place for the candidate while the parties exchange written submissions.",
    "W praktyce należy zapytać, co sąd mógłby jeszcze objąć ochroną na poszczególnych etapach. Przed rozpoczęciem kursu środek tymczasowy mógłby zapewnić kandydatce zachowanie miejsca na czas wymiany pism procesowych przez strony.",
    [
     [
      "interim measure",
      "środek tymczasowy",
      "Konkretna nazwa instytucji zależy od procedury. Tutaj przyjęto ogólne określenie."
     ],
     [
      "written submissions",
      "pisma procesowe",
      "W tym zdaniu chodzi o pisma wymieniane przez strony w toku postępowania."
     ]
    ]
   ],
   [
    "Once the course is over, an award of damages might cover the cost of a substitute course. It could hardly recreate the opportunity to work with a particular supervisor who has since retired.",
    "Po zakończeniu kursu zasądzone odszkodowanie mogłoby pokryć koszt innego kursu. Trudno jednak oczekiwać, by przywróciło możliwość pracy z konkretnym opiekunem naukowym, który w międzyczasie przeszedł na emeryturę.",
    [
     [
      "an award of damages",
      "zasądzenie odszkodowania",
      "„Damages” oznacza odszkodowanie. „Damage” może oznaczać samą szkodę."
     ],
     [
      "could hardly",
      "trudno oczekiwać, by",
      "„Hardly” wyraża silne powątpiewanie. Dosłowny przekład jako „z trudem” zmieniłby wydźwięk."
     ]
    ]
   ],
   [
    "There is, however, a competing interest. Reserving the last place may prevent another student from making travel arrangements. Any assessment of urgency should take that foreseeable disadvantage into account.",
    "Istnieje jednak także inny interes, który trzeba uwzględnić. Zarezerwowanie ostatniego miejsca może uniemożliwić innemu studentowi zaplanowanie podróży. Przy ocenie pilności sprawy należy uwzględnić również tę dającą się przewidzieć niedogodność.",
    [
     [
      "competing interest",
      "kolidujący interes",
      "Mowa o interesie innej osoby, który może ucierpieć wskutek udzielenia ochrony."
     ],
     [
      "take that foreseeable disadvantage into account",
      "uwzględnić tę dającą się przewidzieć niedogodność",
      "W „take … into account” dopełnienie rozdziela elementy stałego zwrotu."
     ]
    ]
   ],
   [
    "It is tempting to conclude that the shorter the procedure, the more effective the remedy. That proposition overlooks the time a court may need to hear the other student and verify the disputed documents.",
    "Kusi wniosek, że im krótsza procedura, tym skuteczniejszy środek prawny. Teza ta pomija czas, którego sąd może potrzebować na wysłuchanie drugiego studenta i sprawdzenie spornych dokumentów.",
    [
     [
      "the shorter the procedure, the more effective the remedy",
      "im krótsza procedura, tym skuteczniejszy środek prawny",
      "Dwa stopnie wyższe z „the” tworzą konstrukcję zależności. W następnym zdaniu autor ją kwestionuje."
     ]
    ]
   ],
   [
    "We therefore propose a more precise inquiry. At what point would delay deprive a favourable judgment of its practical value, and what steps could preserve that value without prejudging the merits of the case?",
    "Proponujemy zatem dokładniej sformułować pytanie. W którym momencie zwłoka pozbawiłaby korzystny wyrok praktycznego znaczenia i jakie działania pozwoliłyby je zachować bez przesądzania o istocie sprawy?",
    [
     [
      "favourable judgment",
      "korzystny wyrok",
      "„Judgment” oznacza tu orzeczenie sądu. W tekście o samodzielności urzędnika to samo słowo oznaczało osąd."
     ],
     [
      "without prejudging the merits of the case",
      "bez przesądzania o istocie sprawy",
      "„Merits” odnosi się do merytorycznego rozstrzygnięcia sporu."
     ]
    ]
   ]
  ],
  "q": "Czy autor uważa, że najszybsza procedura jest zawsze najlepsza?",
  "a": "Nie. W akapicie 8 „It is tempting to conclude” zapowiada zastrzeżenie. Czas na wysłuchanie drugiego studenta może być potrzebny do rzetelnej oceny sprawy."
 },
 {
  "id": "minimisation",
  "title": "How much data does a legal researcher need?",
  "pl": "Ilu danych potrzebuje badacz prawa?",
  "code": "32016R0679",
  "ref": "RODO · art. 5, 25 i 89",
  "rows": [
   [
    "A research team sets out to examine whether tenants who appear without a lawyer are more likely to lose eviction cases. A court offers the team access to a decade of case files, including correspondence, medical certificates and bank statements.",
    "Zespół badawczy zamierza ustalić, czy najemcy występujący bez prawnika częściej przegrywają sprawy o eksmisję. Sąd proponuje zespołowi dostęp do akt spraw z dziesięciu lat, w tym do korespondencji, zaświadczeń lekarskich i wyciągów bankowych.",
    [
     [
      "sets out to examine",
      "zamierza zbadać",
      "Zwrot wprowadza cel badania. Nie informuje jeszcze o wynikach."
     ],
     [
      "eviction cases",
      "sprawy o eksmisję",
      "W przekładzie polskim relację między rzeczownikami wyraża przyimek „o”."
     ]
    ]
   ],
   [
    "At first sight, retaining the entire collection appears to be the safest methodological choice. A variable that seems irrelevant today may turn out to explain an unexpected finding tomorrow. The legal difficulty lies in deciding how far that argument can take us.",
    "Na pierwszy rzut oka zachowanie całego zbioru wydaje się najbezpieczniejszym wyborem z punktu widzenia metodologii. Zmienna, która dziś wydaje się nieistotna, może w przyszłości wyjaśnić nieoczekiwany wynik. Trudność prawna polega na ustaleniu, jak daleko można się posunąć w tym rozumowaniu.",
    [
     [
      "may turn out to",
      "może się okazać, że",
      "Autor mówi o potencjalnym odkryciu, którego obecnie nie da się potwierdzić."
     ],
     [
      "lies in deciding",
      "polega na ustaleniu",
      "Po przyimku „in” występuje forma z końcówką „-ing”."
     ]
    ]
   ],
   [
    "Under the principle of data minimisation, necessity must be assessed by reference to the purposes of the processing. Describing the project simply as research into housing law would give the controller little guidance on which fields to retain.",
    "Zgodnie z zasadą minimalizacji danych niezbędność należy oceniać w odniesieniu do celów przetwarzania. Określenie projektu jedynie jako badań nad prawem mieszkaniowym niewiele by administratorowi podpowiedziało, które pola zachować.",
    [
     [
      "data minimisation",
      "minimalizacja danych",
      "Nazwa zasady z art. 5 ust. 1 lit. c RODO. W pisowni amerykańskiej spotkasz „minimization”."
     ],
     [
      "controller",
      "administrator",
      "Termin z RODO. Chodzi o podmiot ustalający cele i sposoby przetwarzania danych osobowych."
     ],
     [
      "by reference to",
      "w odniesieniu do",
      "Wskazuje kryterium, według którego dokonujemy oceny."
     ]
    ]
   ],
   [
    "Consider the tenant’s address. The street and house number might enable a researcher to link successive proceedings concerning the same dwelling. If the study counts cases rather than dwellings, that link may be of limited use.",
    "Rozważmy adres najemcy. Nazwa ulicy i numer domu mogłyby umożliwić badaczowi powiązanie kolejnych postępowań dotyczących tego samego lokalu. Jeżeli w badaniu liczy się sprawy zamiast lokali, takie powiązanie może mieć ograniczoną przydatność.",
    [
     [
      "successive proceedings",
      "kolejne postępowania",
      "„Proceedings” to czynności lub postępowanie w sensie procesowym. Tutaj mowa o kilku postępowaniach."
     ],
     [
      "may be of limited use",
      "może mieć ograniczoną przydatność",
      "„Be of use” odpowiada znaczeniowo „be useful”."
     ]
    ]
   ],
   [
    "By contrast, the date on which a lawyer first appeared could materially affect the analysis. A tenant who obtained representation only on appeal would otherwise be grouped with tenants represented from the outset.",
    "Natomiast data, w której prawnik po raz pierwszy wystąpił w sprawie, mogłaby istotnie wpłynąć na analizę. W przeciwnym razie najemca, który uzyskał pomoc pełnomocnika dopiero w postępowaniu apelacyjnym, znalazłby się w jednej grupie z najemcami reprezentowanymi od początku.",
    [
     [
      "only on appeal",
      "dopiero w postępowaniu apelacyjnym",
      "„Only” wskazuje tutaj, jak późno pojawił się pełnomocnik."
     ],
     [
      "would otherwise be grouped with",
      "w przeciwnym razie znalazłby się w jednej grupie z",
      "„Otherwise” zastępuje warunek, który trzeba odtworzyć z poprzedniego zdania."
     ]
    ]
   ],
   [
    "Removing every date could therefore introduce a systematic error. A less intrusive alternative would be to record the stage at which representation began and omit the precise calendar date from the research dataset.",
    "Usunięcie wszystkich dat mogłoby zatem wprowadzić błąd systematyczny. Rozwiązaniem mniej ingerującym w prywatność byłoby odnotowanie etapu, na którym pełnomocnik zaczął reprezentować najemcę, i pominięcie dokładnej daty w zbiorze badawczym.",
    [
     [
      "systematic error",
      "błąd systematyczny",
      "Termin metodologiczny. Błąd wynika ze sposobu klasyfikowania obserwacji."
     ],
     [
      "A less intrusive alternative",
      "rozwiązanie mniej ingerujące w prywatność",
      "Polska wersja dopowiada z kontekstu, jakiej sfery dotyczy ingerencja."
     ]
    ]
   ],
   [
    "Even where pseudonymisation is feasible, the team must still ask why each variable is needed. Replacing a name with a code does little to justify collecting a detailed medical history for a study of legal representation.",
    "Nawet gdy pseudonimizacja jest możliwa, zespół nadal musi ustalić, do czego potrzebna jest każda zmienna. Zastąpienie nazwiska kodem w niewielkim stopniu uzasadnia zbieranie szczegółowej historii choroby na potrzeby badania reprezentacji przez pełnomocnika.",
    [
     [
      "pseudonymisation",
      "pseudonimizacja",
      "W przykładzie nazwisko zastępuje kod. Sam ten zabieg nie przesądza o anonimowości danych."
     ],
     [
      "Even where",
      "nawet gdy",
      "„Where” w tym użyciu wprowadza okoliczność, a nie miejsce."
     ]
    ]
   ],
   [
    "A further qualification is in order. An association between representation and success would not establish that hiring a lawyer caused the difference. Tenants with stronger cases might find it easier to obtain legal assistance.",
    "Potrzebne jest jeszcze jedno zastrzeżenie. Związek między korzystaniem z pełnomocnika a wygraną nie dowodziłby, że to zatrudnienie prawnika spowodowało zaobserwowaną różnicę. Najemcom mającym większe szanse na wygraną mogłoby być łatwiej uzyskać pomoc prawną.",
    [
     [
      "A further qualification is in order",
      "potrzebne jest jeszcze jedno zastrzeżenie",
      "„Qualification” ogranicza zakres twierdzenia. Nie oznacza tutaj kwalifikacji zawodowych."
     ],
     [
      "legal assistance",
      "pomoc prawna",
      "Pojęcie ogólne. Sam zwrot nie przesądza, kto ponosi koszt pomocy."
     ]
    ]
   ],
   [
    "The team should accordingly document both the reason for retaining each field and the inference that would be lost if it were removed. This exercise leaves open the separate question of the legal basis for processing.",
    "Zespół powinien zatem udokumentować zarówno powód zachowania każdego pola, jak i to, jakiego wniosku nie dałoby się wyprowadzić po jego usunięciu. Nadal otwarta pozostaje odrębna kwestia podstawy prawnej przetwarzania.",
    [
     [
      "legal basis for processing",
      "podstawa prawna przetwarzania",
      "Autor wyodrębnia problem, którego analiza zakresu danych sama nie rozwiązuje."
     ],
     [
      "leaves open",
      "pozostawia otwartą",
      "Konstrukcja sygnalizuje, że pewna kwestia pozostaje nierozstrzygnięta."
     ]
    ]
   ]
  ],
  "q": "Dlaczego autor proponuje zachować etap postępowania zamiast dokładnej daty?",
  "a": "Etap pozwala rozróżnić reprezentację od początku sprawy i dopiero w apelacji. W akapicie 6 autor pokazuje, jak zachować informację potrzebną do analizy przy mniejszej szczegółowości danych."
 }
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
 #reader a{color:var(--accent);padding:4px}#origin b{font-size:17px;color:var(--text)}
 .notes{grid-column:1/-1}.note{border-left:3px solid var(--accent);padding:12px 15px;background:var(--card);margin:7px 0;overflow-wrap:anywhere}
 .note b{color:#bad3ff}.note p{margin:6px 0 10px;color:var(--muted);font-size:15px}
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
 <div class="row"><button id="parallel"></button><button id="addText">+ Własny tekst</button><button id="loadLesson">Importuj lekcję</button><input id="lessonFile" type="file" hidden style="display:none" accept=".json,application/json"><button id="study"></button></div>
 <div class="small" id="origin"></div>
 <div class="small">Dotknij słowa lub zaznacz frazę w jednym fragmencie. Czerwone hasło możesz edytować po dotknięciu.</div>
 <article id="passages"></article><button hidden id="capture">Zapisz zaznaczenie</button>
 </section><dialog id="edit"></dialog>`);
 const book=$('#book'),edit=$('#edit'),capture=$('#capture'),article=$('#passages');
 let doc,selection;
 function render(){
  const all=[...extended,...lessons,...db.texts];
  window.academicBooks=all;doc=all.find(x=>x.id===db.current)||all[0];
  book.replaceChildren(...all.map(x=>new Option(x.title+(x.ref?' · '+x.rows.reduce((n,r)=>n+r[0].split(' ').length,0)+' słów':''),x.id)));book.value=doc.id;
  $('#origin').textContent=doc.q?'Tekst ćwiczeniowy • '+doc.rows.length+' zdań':'Twój tekst • '+doc.rows.length+' fragm.';
  $('#parallel').textContent=db.both?'Ukryj polski':'Pokaż cały PL';
  $('#study').textContent='Fiszki ('+db.marks.length+')';$('#study').disabled=!db.marks.length;
  if(doc.source)$('#origin').textContent=doc.source;
  if(doc.ref){
   const url=lang=>'https://eur-lex.europa.eu/legal-content/'+lang+'/TXT/?uri=CELEX:'+doc.code;
   $('#origin').innerHTML=`<b>${esc(doc.pl)}</b><br>Autorski tekst ćwiczeniowy · ${doc.rows.length} akapitów<br>Terminologia · ${esc(doc.ref)} <a target="_blank" rel="noopener" href="${url('EN')}">EN</a> / <a target="_blank" rel="noopener" href="${url('PL')}">PL</a>`;
  }
  article.innerHTML=doc.rows.map(([e,p,notes],i)=>`<div class="line"><div>${doc.labels?'<div class="small" style="color:var(--accent);margin-bottom:8px">'+esc(doc.labels[i])+'</div>':''}<div class="english" lang="en" data-index="${i}"></div><button class="translation" aria-expanded="${db.both}">${i+1} · ${db.both?'Ukryj PL':'Pokaż PL'}</button></div><div class="polish" ${db.both?'':'hidden'}>${esc(p)}</div>${notes?`<details class="notes"><summary>Pojęcia i konstrukcje (${notes.length})</summary>${notes.map(([term,meaning,why],n)=>`<div class="note"><b lang="en">${esc(term)}</b> → ${esc(meaning)}<p>${esc(why)}</p><button data-row="${i}" data-note="${n}">+ Do słownika</button></div>`).join('')}</details>`:''}</div>`).join('')+(doc.q?`<details class="item"><summary>${esc(doc.q)}</summary>${esc(doc.a)}</details>`:'');
  article.querySelectorAll('.english').forEach(paint)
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
 function openMark(el,start,end,source=doc,after=()=>paint(el)){
  const row=+el.dataset.index,[e,p]=source.rows[row],en=e.slice(start,end);
  const old=db.marks.find(m=>m.doc===source.id&&m.row===row&&m.start<end&&m.end>start);
  if(old&&(old.start!==start||old.end!==end))return alert('Zaznaczenie obejmuje zapisane hasło. Usuń je, aby zmienić zakres.');
  const local=source.rows[row][2]?.find(x=>x[0].toLowerCase()===en.toLowerCase());
  const hint=old?.pl||local?.[1]||db.marks.find(m=>m.en.toLowerCase()===en.toLowerCase())?.pl||glossary.get(en.toLowerCase())||'';
  edit.innerHTML=`<form><div class="tag">${source.id.startsWith("dialogue-")?"Debata":"Moje teksty"} · EN → PL</div><h2>${esc(en)}</h2>${local?'<p>'+esc(local[2])+'</p>':''}<p>${esc(p)}</p>
  <label>Znaczenie w tym zdaniu<input id="meaning" placeholder="Wpisz polski odpowiednik" value="${esc(hint)}"></label>
  <div class="small">Możesz zostawić puste pole. Na odwrocie fiszki zobaczysz wtedy cały polski fragment.</div>
  <div class="row"><button class="primary">Zapisz do słownika</button><button type="button" class="cancel">Anuluj</button>${old?'<button type="button" id="removeMark">Usuń</button>':''}</div></form>`;
  function commit(remove){
   const before=db.marks;
   const m={note:local?.[2],uid:old?.uid||id(),doc:source.id,row,start,end,en,pl:$('#meaning').value.trim(),e,p};
   db.marks=before.filter(x=>x!==old);if(!remove)db.marks.push(m);
   if(!persist()){db.marks=before;return}
   if(old){for(const k of ['known','review'])state[k]=state[k].filter(x=>x!==old.uid);save()}
   edit.close();$('#study').textContent='Fiszki ('+db.marks.length+')';$('#study').disabled=!db.marks.length;after();updateStats()
  }
  edit.querySelector('form').onsubmit=ev=>{ev.preventDefault();commit(false)};
  if(old)$('#removeMark').onclick=()=>commit(true);
  edit.showModal()
 }
 // Dialogue terms use precisely the reader's existing storage, editor and flashcards.
 window.academicDialogueVocabulary={
  saved:(source,row,start,end)=>db.marks.some(m=>m.doc===source.id&&m.row===row&&m.start===start&&m.end===end),
  open:(source,row,start,end,after)=>openMark({dataset:{index:row}},start,end,source,after)
 };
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
  if(t.matches('[data-note]')){
   const [e,,notes]=doc.rows[+t.dataset.row],term=notes[+t.dataset.note][0],start=e.indexOf(term);
   openMark(t.closest('.line').querySelector('.english'),start,start+term.length);return
  }
  if(t.matches('.translation')){
   const p=t.closest('.line').querySelector('.polish');p.hidden=!p.hidden;t.setAttribute('aria-expanded',!p.hidden);t.textContent=t.textContent.split('·')[0]+'· '+(p.hidden?'Pokaż PL':'Ukryj PL');return
  }
  if(!t.matches('.english span,.english mark')||!getSelection().isCollapsed)return;
  const el=t.parentElement,start=offset(el,t,0);openMark(el,start,start+t.textContent.length)
 };
 $('#loadLesson').onclick=()=>$('#lessonFile').click();
 $('#lessonFile').onchange=async ev=>{
  const file=ev.target.files[0];ev.target.value='';
  if(!file)return;
  try{
   if(file.size>3000000)throw Error();
   const {title,source,rows,labels,q,a}=JSON.parse(await file.text());
   const str=x=>typeof x==='string'&&x.trim().length>0;
   if(!str(title)||!str(source)||!str(q)||!str(a)||!Array.isArray(rows)||!rows.length||
      !Array.isArray(labels)||labels.length!==rows.length||!labels.every(str)||
      !rows.every(r=>Array.isArray(r)&&r.length===3&&str(r[0])&&str(r[1])&&Array.isArray(r[2])&&
       r[2].every(n=>Array.isArray(n)&&n.length===3&&n.every(str)&&r[0].includes(n[0]))))throw Error();
   const prev=db.current,existing=db.texts.find(x=>x.title===title&&x.source===source&&JSON.stringify(x.rows)===JSON.stringify(rows));
   db.current=existing?.id||id();
   if(!existing)db.texts.push({id:db.current,title,source,rows,labels,q,a});
   if(!persist()){if(!existing)db.texts.pop();db.current=prev;return}
   render()
  }catch{alert('Wybierz plik lekcji EN–PL w formacie JSON z przekładem i objaśnieniami (do 3 MB).')}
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
