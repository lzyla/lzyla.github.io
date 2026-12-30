'use strict';
window.AtlasAcademy = (() => {
  let academy, lessonText, profileRelations = [], biographies = new Map(), currentView = '', currentLesson = 'substance', questionIndex = 0, currentCard = null;
  const facets = {ontologia:'Metafizyka i ontologia',poznanie:'Poznanie i uzasadnienie',podmiot:'Podmiot i umysł',etyka:'Etyka i wspólnota',metoda:'Metoda filozoficzna',problem:'Pytanie organizujące'};
  const shortName = id => records.get(id)?.label || id;
  const routeLink = (route, label, cls='outline') => `<a class="${cls}" href="#${esc(route)}">${esc(label)}</a>`;
  const workLinks = ids => (ids||[]).map(id=>entityButton(id,shortName(id),'source-chip')).join('');
  function essay(id){
    const law=window.AtlasLaw?.card(id)||'';const row=window.contributions[id];if(!row)return law;
    const [title,argument,impact,peer]=row;
    return `<section class="essay" id="essay-${id}"><div class="eyebrow">WKŁAD W FILOZOFIĘ</div><h3>${esc(title)}</h3><p>${esc(argument)}</p><p>${esc(impact)}</p><div class="links-to">${routeLink('compare/'+id+','+peer,'Porównaj → '+records.get(peer).label,'text-link')}${systemLink(peer,"Otwórz drugą kartę")}</div></section>`+law;
  }
  function biographySearch(id){const b=biographies.get(id);return [b?[b.dates_label,...b.places,...b.biography,b.context_note].join(' '):'',window.AtlasLaw?.search(id)||''].join(' ');}
  function biographyCard(id){
    const b=biographies.get(id);if(!b)return '';
    return `<section class="biography-card" id="biography-${id}" aria-label="Biografia: ${esc(shortName(id))}"><div class="bio-heading"><div><div class="eyebrow">ŻYCIE I KONTEKST</div><h3>Krótka biografia</h3></div><span class="bio-dates">${esc(b.dates_label)}</span></div>${b.places.length?'<div class="bio-places"><span>Miejsca związane z życiem</span>'+b.places.map(p=>'<b>'+esc(p)+'</b>').join('')+'</div>':''}${b.date_note?'<p class="bio-date-note">'+esc(b.date_note)+'</p>':''}<div class="biography-prose">${b.biography.map(p=>'<p>'+esc(p)+'</p>').join('')}</div>${b.context_note?'<div class="bio-context"><span>KONTEKST LEKTURY · UWAGA REDAKCYJNA</span><p>'+esc(b.context_note)+'</p></div>':''}${b.timeline.length?'<details class="bio-chronology"><summary>Oś życia i twórczości <span>'+b.timeline.length+' '+(b.timeline.length===1?'punkt':b.timeline.length<5?'punkty':'punktów')+'</span></summary><ol>'+b.timeline.map(t=>'<li><strong>'+esc(t.date)+'</strong><div>'+esc(t.event)+'</div></li>').join('')+'</ol></details>':''}<div class="bio-sources"><span>Źródła biografii</span>${b.source_ids.map(s=>`<button class="bio-source" data-source="${esc(s)}">${esc(sources.get(s)?.title||s)} <span aria-hidden="true">↗</span></button>`).join('')}</div></section>`;
  }
  function authorReadings(id){
    const own=data.relations.filter(r=>r.predicate==='authored_by'&&r.target===id).map(r=>r.source);
    return [...new Set([...(academy?.profiles[id]?.work_ids||[]),...own])].map(w=>records.get(w)).filter(w=>w?.type==='work');
  }
  function readingGuide(id){
    const readings=authorReadings(id),first=readings[0];
    if(!first)return `<section class="starter-reading" id="readings-${id}"><div class="eyebrow">DALSZA LEKTURA</div><h3>Gdzie szukać tekstów</h3><p class="small-note">W kanonie tego wydania nie przypisano jeszcze osobnej karty dzieła tego autora. Wskazane źródła biograficzne zawierają bibliografię pomocną przy wyborze tekstu lub świadectwa.</p></section>`;
    return `<section class="starter-reading" id="readings-${id}"><div class="eyebrow">OD BIOGRAFII DO TEKSTU</div><h3>Od czego zacząć lekturę</h3><div class="first-reading"><span class="reading-number">01</span><div><h4>${entityButton(first.id,first.label)}</h4><p class="small-note">${esc(first.author_credit)} · ${esc(first.date)}</p><p><strong>Fragmenty z programu:</strong> ${esc(first.reading_selection)}</p>${entityButton(first.id,'Otwórz kartę lektury →','text-link')}</div></div>${readings.length>1?'<div class="further-readings"><span>Pozostałe dzieła w kanonie</span>'+workLinks(readings.slice(1).map(w=>w.id))+'</div>':''}<p class="small-note">Wybór redakcyjny z istniejącego kanonu. Karty podają zakresy lektury i stan kontroli wydania.</p></section>`;
  }
  const systemLink = (id,label) => routeLink('systems/'+id,label||shortName(id),'text-link');
  const A = () => {saved.academy ||= {};for(const k of ['sections','answers','rubrics','cards','journal'])if(!saved.academy[k]||typeof saved.academy[k]!=='object')saved.academy[k]={};return saved.academy;};
  function inline(text) {
    let t=esc(text).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>');
    t=t.replace(/\[([^\[\]]*[;,][^\[\]]*)\]/g,(match,inside)=>'['+inside.replace(/\b(SRC-[A-Z0-9-]+|[CPWAT]\d{3})\b/g,id=>sources.has(id)?sourceButton(id):records.has(id)?entityButton(id):id)+']');
    t=t.replace(/\[(SRC-[A-Z0-9-]+)\]/g,(_,id)=>sourceButton(id));
    t=t.replace(/\[(W\d{3})\]/g,(_,id)=>entityButton(id));
    t=t.replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1 ↗</a>');
    return t;
  }
  function markdown(text) {
    const lines=text.replace(/\r/g,'').split('\n'),out=[];let i=0;
    while(i<lines.length){
      const line=lines[i].trim();if(!line){i++;continue;}
      const heading=line.match(/^(#{1,5})\s+(.+)/);
      if(heading){const n=Math.min(5,heading[1].length+1);out.push(`<h${n}>${inline(heading[2])}</h${n}>`);i++;continue;}
      if(line.startsWith('```')){i++;const code=[];while(i<lines.length&&!lines[i].trim().startsWith('```'))code.push(lines[i++]);i++;out.push('<pre class="lesson-code"><code>'+esc(code.join('\n'))+'</code></pre>');continue;}
      if(line.startsWith('|')&&i+1<lines.length&&/^\|?[\s:|\-]+\|/.test(lines[i+1])){
        const cells=s=>s.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
        const heads=cells(line);i+=2;let rows=[];while(i<lines.length&&lines[i].trim().startsWith('|'))rows.push(cells(lines[i++]));
        out.push('<div class="table-scroll"><table><thead><tr>'+heads.map(h=>'<th scope="col">'+inline(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((c,j)=>j===0?'<th scope="row">'+inline(c)+'</th>':'<td>'+inline(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>');continue;
      }
      if(/^[-*]\s/.test(line)||/^\d+\.\s/.test(line)){
        const ordered=/^\d+\./.test(line),tag=ordered?'ol':'ul',items=[];
        while(i<lines.length&&(ordered?/^\d+\.\s/:/^[-*]\s/).test(lines[i].trim()))items.push('<li>'+inline(lines[i++].trim().replace(/^(?:[-*]|\d+\.)\s+/,''))+'</li>');
        out.push(`<${tag}>${items.join('')}</${tag}>`);continue;
      }
      if(/^---+$/.test(line)){out.push('<hr>');i++;continue;}
      const p=[];while(i<lines.length&&lines[i].trim()&&!/^(#{1,5}\s|[-*]\s|\d+\.\s|\|)/.test(lines[i].trim()))p.push(lines[i++].trim());
      if(!p.length){p.push(lines[i++]);}out.push('<p>'+inline(p.join(' '))+'</p>');
    }
    return out.join('');
  }
  function shell(){
    $('#workspace').insertAdjacentHTML('afterbegin','<section id="academyView" hidden aria-label="Akademia filozofii"><div class="loading">Ładowanie akademii…</div></section>');
    $('#studyView .reading-tip p:last-child').innerHTML='Program, rubrykę i egzaminy możesz czytać poniżej, bez opuszczania aplikacji.';
    $('#studyView').insertAdjacentHTML('beforeend','<details class="document-panel"><summary>Pełny program, rubryka i siedem egzaminów</summary><div id="curriculumDocument" class="academic-copy"></div></details>');
    $('#aboutView').insertAdjacentHTML('beforeend','<details class="document-panel"><summary>Metodologia i standard hasła</summary><div id="methodologyDocument" class="academic-copy"></div></details><details class="document-panel"><summary>Audyt programów siedmiu uczelni</summary><div id="auditDocument" class="academic-copy"></div></details>');
  }
  function onView(which){
    currentView=which;const page=$('#academyView');if(page)page.hidden=which!=='academy';
    $('.hero').hidden=which!=='academy'||!['lessons',''].includes(location.hash.slice(1));$('#downloads').hidden=which!=='about';
    document.querySelectorAll('.academy-nav').forEach(n=>n.classList.toggle('active',which==='academy'&&((location.hash.slice(1).split('/')[0]||'lessons')===n.dataset.nav||(n.dataset.nav==='lessons'&&(location.hash.startsWith('#lesson/')||location.hash.startsWith('#course/'))))));
  }
  function startPage(title,kicker,sub=''){
    view('academy');$('#academyView').innerHTML=`<div class="academy-heading"><div class="eyebrow">${esc(kicker)}</div><h2>${esc(title)}</h2>${sub?'<p class="lead">'+esc(sub)+'</p>':''}</div><div id="academyContent"></div>`;
  }
  function levelSelect(){return '<label class="level-label">Poziom pracy <select id="lessonLevel"><option>Foundation</option><option selected>Advanced</option><option>Research</option></select></label><p class="level-note" id="levelNote">Advanced: odtwórz argument, wskaż brakującą przesłankę i obroń porównanie.</p>';}
  function lessonCatalog(moduleId=''){
    startPage('Lekcje i materiały do nauki','KURS AKADEMICKI I WARSZTAT','Ścieżka modułowa, seminarium porównawcze i opracowania pojęciowe.');
    const f=academy.featured_lesson;
    $('#academyContent').innerHTML=`<div class="learning-coverage"><div><strong>1</strong><span>pełna lekcja porównawcza</span></div><div><strong>32</strong><span>opracowania pojęciowe</span></div><div><strong>13</strong><span>modułów planu nauki</span></div></div><p class="course-status-note">800 pojęć stanowi katalog haseł, a program modułów wyznacza zakres nauki. Nie wszystkie tematy mają jeszcze własne rozbudowane lekcje. <a href="#study">Zobacz zakres programu →</a></p><a class="featured-lesson" href="#lesson/substance"><div><span class="eyebrow">SEMINARIUM PORÓWNAWCZE · ADVANCED · OK. 65 MIN</span><h3>${esc(f.title)}</h3><p>${esc(f.main_question)}</p><div class="pill-row"><span>10 części</span><span>4 systemy</span><span>7 lektur</span><span>4 pytania otwarte</span></div></div><span class="large-arrow" aria-hidden="true">↗</span></a><div class="catalog-bar"><h3>Opracowania pojęciowe</h3><label class="search-box"><input id="lessonSearch" type="search" placeholder="Znajdź opracowanie pojęcia…" aria-label="Szukaj opracowania"></label>${routeLink('cards','Powtórka z fiszek →')}</div><div class="lesson-grid" id="lessonGrid"></div>`;
    $('#academyContent').insertAdjacentHTML('afterbegin',nowLink+Nietzsche.card);
    const draw=()=>{$('#lessonGrid').innerHTML=data.entities.filter(e=>e.type==='article'&&norm(e.label+' '+e.markdown).includes(norm($('#lessonSearch').value))).map(e=>{
      const done=(A().sections[e.id]||[]).length,total=Object.keys(e.sections).length;
      return `<a class="lesson-card" href="#lesson/${e.id}"><small>${esc(records.get(records.get(e.concept_id).domain_id)?.label||'Filozofia')}</small><h3>${esc(e.label)}</h3><p>${esc(Object.values(e.sections)[1]?.slice(0,170)||'')}…</p><span>Artykuł · Advanced <b>${done?done+'/'+total+' części':'Czytaj opracowanie →'}</b></span></a>`;
    }).join('')||'<p>Nie znaleziono lekcji. Spróbuj innego pojęcia.</p>';};
    $('#lessonSearch').addEventListener('input',draw);draw();window.AtlasCourse?.mountCatalog(moduleId);
  }
  function lessonSections(id){
    if(id==='substance')return lessonText.trim().split(/^## /m).filter(Boolean).map(x=>{const [title,...rest]=x.split('\n');return {title:title.trim(),body:rest.join('\n')};});
    const a=records.get(id);return Object.entries(a?.sections||{}).map(([title,body])=>({title,body}));
  }
  function criteriaWidget(){
    return '<div class="interactive-box"><div class="eyebrow">ZMIEŃ KRYTERIUM PORÓWNANIA</div><div class="segmented" id="criterionTabs">'+academy.featured_lesson.criteria.map((c,i)=>`<button data-criterion="${i}" aria-pressed="${i===0}">${esc(c.name)}</button>`).join('')+'</div><div id="criterionResult"></div></div>';
  }
  function renderCriterion(i){
    const c=academy.featured_lesson.criteria[i];if(!c)return;
    $('#criterionResult').innerHTML='<h4>'+esc(c.question)+'</h4><div class="criterion-grid">'+Object.entries(c.authors).map(([id,t])=>'<div><strong>'+systemLink(id)+'</strong><p>'+esc(t)+'</p></div>').join('')+'</div>';
    document.querySelectorAll('[data-criterion]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.criterion)===i)));
  }
  function showLesson(id){
    if(id!=='substance'&&records.get(id)?.type!=='article'){location.hash='lessons';return;}
    currentLesson=id;const featured=id==='substance',item=featured?academy.featured_lesson:records.get(id),sections=lessonSections(id),done=A().sections[id]||[];
    startPage(item.title||item.label,featured?item.subtitle:'OPRACOWANIE POJĘCIOWE · ADVANCED');
    $('#academyContent').innerHTML=`<div class="lesson-toolbar">${routeLink('lessons','← Lekcje i opracowania','text-link')}<span id="lessonProgress">${done.length} / ${sections.length} części przepracowano</span>${routeLink('tutor/'+(featured?'C165':item.concept_id),'Pracuj z tutorem →')}</div>${levelSelect()}<div class="lesson-layout"><aside class="lesson-toc" aria-label="Spis treści lekcji"><div class="eyebrow">W TEJ LEKCJI</div>${sections.map((s,i)=>`<a href="#" data-jump="part-${i}"><span>${done.includes(i)?'✓':String(i+1).padStart(2,'0')}</span>${esc(s.title.replace(/^\d+\.\s*/,''))}</a>`).join('')}<a href="#" data-jump="lessonExam"><span>→</span>Warsztat i egzamin</a><div class="toc-note">Twój postęp i odpowiedzi zapisują się automatycznie w tej przeglądarce.</div></aside><article class="lesson-body academic-copy">${featured?`<div class="main-question"><span>PYTANIE PRZEWODNIE</span><p>${esc(item.main_question)}</p></div>`:''}${sections.map((s,i)=>`<section class="lesson-part" id="part-${i}"><div class="part-heading"><span class="part-number">${String(i+1).padStart(2,'0')}</span><h3>${esc(s.title.replace(/^\d+\.\s*/,''))}</h3></div>${markdown(s.body)}${featured&&i===1?'<div class="author-grid">'+item.author_ids.map(pid=>`<a href="#systems/${pid}" class="author-tile"><span class="author-monogram">${esc(shortName(pid).split(' ').map(w=>w[0]).join('').slice(0,2))}</span><strong>${esc(shortName(pid))}</strong><small>${esc(records.get(pid).period)}</small><span>Otwórz system ↗</span></a>`).join('')+'</div>':''}${featured&&i===7?criteriaWidget():''}<label class="section-complete"><input type="checkbox" data-section="${i}" ${done.includes(i)?'checked':''}>Rozumiem ten fragment i potrafię go wyjaśnić</label></section>`).join('')}<section id="lessonExam" class="lesson-part"><div class="part-heading"><span class="part-number">→</span><h3>Sprawdź rozumienie</h3></div><div id="examHost"></div></section><div class="lesson-next">${routeLink(featured?'problems/substance':'map/'+item.concept_id,'Zobacz powiązania problemu →','solid')}${routeLink('cards/'+(featured?'C165':item.concept_id),'Powtórz pojęcia','text-link')}</div></article></div>`;
    $('#lessonLevel').addEventListener('change',e=>{$('#levelNote').textContent={Foundation:'Foundation: wyjaśnij terminy własnymi słowami i wskaż różnicę między dwoma stanowiskami.',Advanced:'Advanced: odtwórz argument, wskaż brakującą przesłankę i obroń porównanie.',Research:'Research: porównaj edycje źródła i dwie interpretacje, postaw ograniczoną tezę oraz najmocniejszy zarzut.'}[e.target.value];});
    $('#academyContent').addEventListener('change',e=>{if(!e.target.matches('[data-section]'))return;const n=Number(e.target.dataset.section);let arr=A().sections[id]||[];A().sections[id]=e.target.checked?[...new Set([...arr,n])]:arr.filter(x=>x!==n);persist();$('#lessonProgress').textContent=`${A().sections[id].length} / ${sections.length} części przepracowano`;document.querySelectorAll('.lesson-toc [data-jump]').forEach((a,i)=>{if(i<sections.length)a.querySelector('span').textContent=A().sections[id].includes(i)?'✓':String(i+1).padStart(2,'0');});});
    if(featured){renderCriterion(0);questionIndex=0;renderExam();}else renderOpenExercise(item);
  }
  function renderExam(){
    const qs=academy.featured_lesson.questions,q=qs[questionIndex],key='substance/'+q.id,answer=A().answers[key]||'',checks=A().rubrics[key]||[];
    $('#examHost').innerHTML=`<div class="exam-box"><div class="exam-top"><span class="eyebrow">PYTANIE ${questionIndex+1} Z ${qs.length} · ODPOWIEDŹ OTWARTA</span><span>${Object.keys(A().answers).filter(k=>k.startsWith('substance/')&&A().answers[k].trim()).length} zapisanych odpowiedzi</span></div><h4>${esc(q.question)}</h4><label for="examAnswer" class="sr-only">Twoja odpowiedź</label><textarea id="examAnswer" placeholder="Sformułuj tezę, odtwórz przesłanki i wskaż fragment źródła…">${esc(answer)}</textarea><div class="save-note" role="status" id="answerSaved">${answer?'Odpowiedź zapisana w tej przeglądarce.':'Możesz wrócić do odpowiedzi później.'}</div><details><summary>Pokaż wskazówkę</summary><p>${esc(q.hint)}</p></details><details><summary>Porównaj z odpowiedzią wzorcową i oceń własną pracę</summary><p>${esc(q.answer)}</p><p class="small-note">Autorska rubryka do samooceny. Aplikacja nie przyznaje automatycznie oceny Twojej wypowiedzi.</p>${q.criteria.map((c,i)=>`<label class="rubric-line"><input type="checkbox" data-rubric="${i}" ${checks.includes(i)?'checked':''}>${esc(c)}</label>`).join('')}${workLinks(q.work_ids)}</details><div class="exam-navigation"><button class="outline" id="previousQuestion" ${questionIndex===0?'disabled':''}>← Poprzednie</button><span>${questionIndex+1} / ${qs.length}</span><button class="solid" id="nextQuestion">${questionIndex===qs.length-1?'Zobacz podsumowanie':'Następne pytanie →'}</button></div></div>`;
    $('#examAnswer').addEventListener('input',e=>{A().answers[key]=e.target.value;persist();$('#answerSaved').textContent='Zapisano odpowiedź.';});
    $('#examHost').onchange=examChange;
    $('#previousQuestion').onclick=()=>{questionIndex--;renderExam();};$('#nextQuestion').onclick=()=>{if(questionIndex<qs.length-1){questionIndex++;renderExam();}else examSummary();};
    function examChange(e){if(e.target.matches('[data-rubric]')){const n=Number(e.target.dataset.rubric),arr=A().rubrics[key]||[];A().rubrics[key]=e.target.checked?[...new Set([...arr,n])]:arr.filter(x=>x!==n);persist();}$('#examHost').onchange=examChange;}
  }
  function examSummary(){
    const qs=academy.featured_lesson.questions;
    $('#examHost').innerHTML='<div class="exam-box"><div class="eyebrow">TWÓJ WARSZTAT</div><h4>Wróć do miejsc, które wymagają pracy.</h4>'+qs.map((q,i)=>`<div class="summary-question"><button class="text-link" data-question="${i}">${i+1}. ${esc(q.question)}</button><p>${A().answers['substance/'+q.id]?.trim()?'Odpowiedź zapisana':'Brak odpowiedzi'} · samoocena: ${(A().rubrics['substance/'+q.id]||[]).length} / ${q.criteria.length} kryteriów</p></div>`).join('')+'<p class="small-note">Zaznaczenie kryteriów nie jest oceną akademicką. Skonfrontuj odpowiedzi ze źródłami lub tutorem.</p><div class="button-row">'+routeLink('tutor/C165','Przekaż kontekst do tutora →','solid')+'<button class="outline" id="exportExam">Pobierz odpowiedzi</button></div></div>';
    document.querySelectorAll('[data-question]').forEach(b=>b.onclick=()=>{questionIndex=Number(b.dataset.question);renderExam();});
    $('#exportExam').onclick=()=>downloadText('Atlas_Substancja_odpowiedzi.md',qs.map((q,i)=>`## ${i+1}. ${q.question}\n\n${A().answers['substance/'+q.id]||'Brak odpowiedzi'}\n`).join('\n'));
  }
  function renderOpenExercise(item){
    const key='article/'+item.id;
    $('#examHost').innerHTML=`<div class="exam-box"><h4>Odtwórz pojęcie w jego kontekście</h4><p>Podaj definicję w jednym systemie, zrekonstruuj argument i sformułuj zarzut. Oddziel tekst autora od własnego uzupełnienia.</p><label for="openAnswer" class="sr-only">Odpowiedź do lekcji</label><textarea id="openAnswer" placeholder="Twoja rekonstrukcja…">${esc(A().answers[key]||'')}</textarea><details><summary>Rubryka pracy Advanced</summary><ul><li>Czy podajesz konkretny fragment źródła?</li><li>Czy przesłanki wspierają wniosek?</li><li>Czy porównanie zachowuje różnicę znaczeń?</li><li>Czy najmocniejszy zarzut dotyczy rzeczywistego stanowiska?</li></ul></details>${routeLink('tutor/'+item.concept_id,'Kontynuuj w warsztacie tutora →','text-link')}</div>`;
    $('#openAnswer').addEventListener('input',e=>{A().answers[key]=e.target.value;persist();});
  }

  const nowLink='<a class="nowlink" href="#wspolczesnosc">Współczesność · 15 myślicieli i lektur XXI wieku →</a>';
  function nowPage(){
    startPage('Współczesność','XXI WIEK · 15 LEKTUR','Punktem wyjścia jest książka lub artykuł opublikowany po 2000 roku. Daty odnoszą się do wskazanych wydań, także przekładów. Część autorów rozwinęła swoje najważniejsze idee już w XX wieku.');
    const list=Object.values(data.contemporary).sort((a,b)=>a.year-b.year),topics=[...new Set(list.map(x=>x.topic))];
    $('#academyContent').innerHTML=`<div class="history-filters" id="nowfilters">${['Wszystkie',...topics].map((t,i)=>`<button class="outline" data-topic="${i}">${esc(t)}</button>`).join('')}</div>
    <div class="nowpairs"><a href="#compare/P092,P151">Derrida i Chomsky · język</a><a href="#compare/P152,P153">Nussbaum i Sen · sprawiedliwość</a><a href="#compare/P155,P156,P119">Bostrom, Floridi i Chalmers · AI</a></div>
    <div class="system-grid" id="nowlist"></div>`;
    function draw(i){$('#nowlist').innerHTML=list.filter(x=>!i||x.topic===topics[i-1]).map(x=>`<a class="system-card" href="#systems/${x.id}"><small>${x.year} · ${esc(x.topic)}</small><h3>${esc(shortName(x.id))}</h3><p>${esc(x.title)}</p><i>${esc(shortName(x.work))}</i><span>Przeczytaj omówienie →</span></a>`).join('');
    document.querySelectorAll('#nowfilters button').forEach(b=>{b.classList.toggle('selected',+b.dataset.topic===i);b.setAttribute('aria-pressed',String(+b.dataset.topic===i));b.onclick=()=>draw(+b.dataset.topic)})}draw(0)
  }
  function nowDetail(id){
    const x=data.contemporary[id];if(!x)return '';
    return `<section class="nowdetail"><a href="#wspolczesnosc">← Współczesność</a><div class="eyebrow">${esc(x.topic)} · ${x.year}</div><h3>${esc(x.title)}</h3>
    <div>${entityButton(x.work,shortName(x.work))} · ${esc(records.get(x.work).author_credit)}</div>
    ${x.bio&&+id.slice(1)<=150?'<p>'+esc(x.bio)+'</p>':''}<p>${esc(x.scene)}</p><p>${esc(x.argument)}</p><h4>Problem do dyskusji</h4><p>${esc(x.question)}</p>
    <div class="button-row wrap">${x.concepts.map(k=>entityButton(k,shortName(k),'source-chip')).join('')}</div>
    <p><button class="inline-link" data-source="NOW-${x.work}">Źródło i wydanie ↗</button> ${id==='P092'?'<button class="inline-link" data-source="NOW-LAW">Siła prawa · Cardozo Law Review ↗</button>':''}</p></section>`
  }
  function systems(id){
    if(id&&records.get(id)?.type==='philosopher')return systemDetail(id);
    startPage('Filozofowie i ich systemy','BIOGRAFIE · TEKSTY · IDEE','Poznaj osobę, jej kontekst historyczny i drogę do najważniejszych tekstów.');
    const groups=[...new Set(data.entities.filter(e=>e.type==='philosopher').map(e=>e.group))];
    $('#academyContent').innerHTML='<div class="search-row"><label class="search-box"><input id="systemSearch" type="search" placeholder="Szukaj nazwiska, miejsca lub problemu…" aria-label="Szukaj filozofa"></label><label class="sr-only" for="systemGroup">Tradycja lub okres</label><select id="systemGroup"><option value="">Wszystkie grupy</option>'+groups.map(g=>`<option>${esc(g)}</option>`).join('')+'</select></div><div class="bio-catalog-note"><span class="tag">'+biographies.size+' BIOGRAFII</span><p>Każda karta omawia problem, argument i wkład autora. '+Object.keys(academy.profiles).length+' kart przedstawia sześć wymiarów myśli filozoficznej.</p><span id="philosopherCount" role="status"></span></div><div class="system-grid" id="systemGrid"></div>';
    const draw=()=>{const list=data.entities.filter(e=>e.type==='philosopher'&&(!$('#systemGroup').value||e.group===$('#systemGroup').value)&&norm(e.id+' '+e.label+' '+e.summary+' '+(window.contributions[e.id]||[]).slice(0,3).join(' ')+' '+biographySearch(e.id)+' '+(data.contemporary[e.id]?.title||'')+' '+(data.contemporary[e.id]?.topic||'')).includes(norm($('#systemSearch').value)));$('#philosopherCount').textContent=list.length+' / '+data.entities.filter(e=>e.type==='philosopher').length;$('#systemGrid').innerHTML=list.map(e=>`<a href="#systems/${e.id}" class="system-card"><small>${esc(biographies.get(e.id)?.dates_label||e.period)}</small><h3>${esc(e.label)}</h3><p>${esc(window.contributions[e.id]?.[0]||academy.profiles[e.id]?.title||e.summary)}</p><span>${biographies.has(e.id)?'Wkład · Biografia':''}${academy.profiles[e.id]?' · System':''}${window.AtlasLaw?.has(e.id)?' · Prawo':''} ↗</span></a>`).join('')||'<p>Brak wyników dla wybranych filtrów.</p>';};
    $('#academyContent').insertAdjacentHTML('afterbegin',nowLink);$('#systemSearch').oninput=draw;$('#systemGroup').onchange=draw;draw();
  }
  function systemDetail(id){
    const e=records.get(id),p=academy.profiles[id],rels=nodeRelations(id),works=authorReadings(id),bio=biographies.get(id);
    startPage(e.label,(bio?.dates_label||e.period)+' · '+e.group,p?.title||e.summary);
    $('#academyContent').innerHTML=`<div class="button-row wrap">${routeLink('systems','← Filozofowie','text-link')}${routeLink('compare/'+[...new Set([id,window.contributions[id]?.[3]||'P045'])].join(','),'Porównaj systemy')}${routeLink('map/'+id,'Zobacz na mapie')}${routeLink('tutor/'+id,'Pracuj z tutorem')}</div>${id==='P055'?Nietzsche.card:''}<div class="profile-jumps"  aria-label="Części karty"><a href="#systems/${id}" data-jump="essay-${id}">Wkład w filozofię</a>${window.AtlasLaw?.has(id)?'<a href="#systems/'+id+'" data-jump="law-study-'+id+'">Teoria prawa</a>':''}<a href="#systems/${id}" data-jump="biography-${id}">Biografia</a><a href="#systems/${id}" data-jump="readings-${id}">Lektury</a>${p?'<a href="#systems/'+id+'" data-jump="system-'+id+'">Myśl filozoficzna</a>':''}</div><div class="system-layout"><div>${essay(id)}${nowDetail(id)}${biographyCard(id)}${readingGuide(id)}<section ${p?"":"hidden"} id="system-${id}" class="system-thought"><div class="eyebrow">ARCHITEKTURA MYŚLENIA</div><h3>Myśl filozoficzna</h3>${profileThought(p,e)}</section>${window.AtlasCourse?.relatedLessons(id)||''}<section class="relations"><h3>Różnice i przekształcenia</h3>${academy.semantic_relations.filter(r=>r.source===id||r.target===id).map(r=>`<div class="semantic-note"><span class="tag">${esc(r.kind)}</span><p>${systemLink(r.source)} → ${systemLink(r.target)}</p><p>${esc(r.note)}</p><p class="small-note">${esc(r.basis)}</p>${workLinks(r.work_ids)}</div>`).join('')||'<p class="small-note">Zobacz porównanie na początku karty.</p>'}</section></div><aside class="system-sidebar"><h3>Teksty do lektury</h3>${workLinks(works.map(w=>w.id))||'<p class="small-note">Bibliografię znajdziesz w źródłach biografii.</p>'}<h3>Pojęcia i problemy</h3><div class="relation-list">${rels.filter(r=>['concept','argument','tradition'].includes(records.get(r.other).type)).slice(0,24).map(r=>entityButton(r.other,shortName(r.other),'relation-button')).join('')||'<p class="small-note">Dalsze powiązania w opracowaniu.</p>'}</div><p class="small-note">${esc(p?.status||'Nota redakcyjna; pełny audyt interpretacji pozostaje otwarty.')}</p></aside></div>`;
  }
  function profileThought(p,e){
    if(!p)return '';
    let html='<div class="facet-grid">'+Object.entries(facets).map(([k,l])=>'<section class="facet"><h4>'+l+'</h4><p>'+inline(p.facets[k])+'</p></section>').join('')+'</div>';
    if(!p.sections?.length)return html;
    html+='<div class="profile-analysis academic-copy">'+p.sections.map(s=>'<section><h4>'+esc(s.title)+'</h4>'+markdown(s.body)+'</section>').join('')+'</div>';
    if(p.additional_readings?.length)html+='<section class="profile-extra-readings"><h4>Teksty do pogłębienia</h4><p class="small-note">Lektury uzupełniające; nie wszystkie mają osobną kartę w katalogu dzieł.</p><ul>'+p.additional_readings.map(r=>'<li><strong>'+esc(r.title)+'</strong><p>'+esc(r.locator)+'</p><div>'+r.source_ids.map(sourceButton).join(' ')+'</div></li>').join('')+'</ul></section>';
    if(p.questions?.length)html+='<section class="profile-questions"><h4>Pytania do własnej pracy</h4>'+p.questions.map(q=>'<div><span class="tag">'+esc(q.level)+'</span><p>'+esc(q.question)+'</p></div>').join('')+'</section>';
    if(p.source_ids?.length)html+='<section class="profile-sources"><h4>Źródła opracowania myśli</h4><div class="bio-sources">'+p.source_ids.map(s=>'<button class="bio-source" data-source="'+esc(s)+'">'+esc(sources.get(s)?.title||s)+' ↗</button>').join('')+'</div></section>';
    return html;
  }
  function compare(ids){
    const selected=(ids?ids.split(','):['P010','P034','P036','P039']).filter((id,i,a)=>records.get(id)?.type==='philosopher'&&a.indexOf(id)===i).slice(0,4);if(!selected.length)selected.push('P045','P076','P077');
    startPage('Porównaj wkład filozofów','PORÓWNYWARKA SYSTEMÓW','Wspólne osie są narzędziem redakcyjnym. Autorzy mogą inaczej wyznaczać granice problemu.');
    const options=data.entities.filter(e=>e.type==='philosopher');
    $('#academyContent').innerHTML='<div class="compare-presets"><span>Sugerowane zestawienia:</span>'+routeLink('compare/P010,P034,P036,P039','Substancja')+routeLink('compare/P045,P076,P077','Fenomen')+routeLink('compare/P009,P106,P148','Sprawiedliwość')+'</div><div class="compare-controls">'+[0,1,2,3].map(i=>`<label>Autor ${i+1}<select class="compare-author" aria-label="Autor ${i+1}"><option value="">Pomiń</option>${options.map(e=>`<option value="${e.id}" ${selected[i]===e.id?'selected':''}>${esc(e.label)}</option>`).join('')}</select></label>`).join('')+'</div><div class="table-scroll compare-table"><table><thead><tr><th scope="col">Wymiar analizy</th>'+selected.map(id=>'<th scope="col">'+systemLink(id)+'</th>').join('')+'</tr></thead><tbody>'+['Pytanie przewodnie','Tok rozumowania','Znaczenie i konsekwencje'].map((title,i)=>'<tr><th scope="row">'+title+'</th>'+selected.map(id=>'<td>'+esc(window.contributions[id]?.[i]||records.get(id).summary)+'</td>').join('')+'</tr>').join('')+Object.entries(facets).filter(([key])=>selected.some(id=>academy.profiles[id]?.facets?.[key])).map(([key,label])=>'<tr><th scope="row">'+label+'</th>'+selected.map(id=>'<td>'+inline(academy.profiles[id]?.facets[key]||'—')+'</td>').join('')+'</tr>').join('')+'<tr><th scope="row">Teksty źródłowe</th>'+selected.map(id=>'<td>'+(workLinks(authorReadings(id).map(w=>w.id))||systemLink(id))+'</td>').join('')+'</tr></tbody></table></div><p class="small-note">Zestawienie jest rekonstrukcją redakcyjną. Wspólny wiersz tabeli nie oznacza tożsamości pojęć ani udokumentowanego wpływu.</p>';
    if(selected.includes('P092')&&selected.includes('P151'))$('#academyContent').insertAdjacentHTML('afterbegin','<section class="nowdetail"><h3>Co wiemy, gdy rozumiemy zdanie?</h3><p>Weźmy słowa „Obiecuję, że wrócę”. W perspektywie gramatyki generatywnej pytamy, dzięki jakiej wiedzy mówiący rozpoznaje strukturę zdania i tworzy podobne wypowiedzi. Derrida pyta, co pozwala tej samej formule funkcjonować jako zobowiązanie, cytat lub kwestia aktora. Powtarzalność umożliwia użycie reguły i zarazem pozwala przenieść słowa do nowego kontekstu.</p><p>To zestawienie redakcyjne. Badanie składni i badanie warunków skuteczności obietnicy dotyczą różnych problemów. Jedna teoria nie stanowi prostego obalenia drugiej.</p></section>');
    document.querySelectorAll('.compare-author').forEach(s=>s.onchange=()=>{const a=[...document.querySelectorAll('.compare-author')].map(x=>x.value).filter(Boolean);location.hash='compare/'+[...new Set(a)].join(',');});
  }
  function problems(id){
    const j=academy.journeys.find(x=>x.id===id);
    if(j){startPage(j.title,'CIĄGŁOŚĆ I ZMIANA PROBLEMU',j.subtitle);$('#academyContent').innerHTML='<div class="button-row wrap">'+routeLink('problems','← Wszystkie pytania','text-link')+routeLink('compare/'+j.steps.map(s=>s.author_id).slice(0,4).join(','),'Porównaj pierwsze stanowiska')+(id==='substance'?routeLink('lesson/substance','Otwórz pełną lekcję','solid'):'')+'</div><p class="reading-tip">Wspólne pytanie służy orientacji. Kolejne stanowiska przekształcają jego sens; nie są odpowiedziami na idealnie identyczny problem.</p><div class="problem-timeline">'+j.steps.map((s,i)=>`<article class="problem-step"><span class="step-index">${i+1}</span><div class="eyebrow">${esc(records.get(s.author_id).period)}</div><h3>${systemLink(s.author_id)}</h3><p class="step-question">${esc(s.question)}</p><p>${esc(s.change)}</p>${workLinks(s.work_ids)}</article>`).join('')+'</div><div class="pill-row">'+j.concept_ids.map(id=>entityButton(id)).join('')+'</div>';return;}
    startPage('Od pytania do przemiany problemu','ŚCIEŻKI PROBLEMOWE','Prześledź, jak zmieniają się założenia, argumenty i samo znaczenie pytań.');
    $('#academyContent').innerHTML='<div class="problem-grid">'+academy.journeys.map((j,i)=>`<a class="problem-card" href="#problems/${j.id}"><span class="problem-number">0${i+1}</span><h3>${esc(j.title)}</h3><p>${esc(j.subtitle)}</p><small>${j.steps.length} punktów widzenia →</small></a>`).join('')+'</div>';
  }
  function historyPage(){
    startPage('Historia bez jednej linii postępu','EPOKI I KONTEKSTY','Wybierz kontekst historyczny, a następnie autora. Zakresy dat w kanonie są orientacyjne.');
    const authors=data.entities.filter(e=>e.type==='philosopher'),groups=[...new Set(authors.map(e=>e.group))];
    $('#academyContent').innerHTML='<div class="history-filters" role="group" aria-label="Kontekst historyczny"><button class="outline selected" data-history="">Wszystkie</button>'+groups.map(g=>`<button class="outline" data-history="${esc(g)}">${esc(g)}</button>`).join('')+'</div><div id="historyTimeline" class="history-timeline"></div>';
    const draw=group=>{$('#historyTimeline').innerHTML=groups.filter(g=>!group||g===group).map(g=>'<section><div class="era-heading"><h3>'+esc(g)+'</h3><span>'+authors.filter(e=>e.group===g).length+' myślicieli</span></div><div class="history-authors">'+authors.filter(e=>e.group===g).map(e=>`<a href="#systems/${e.id}"><span>${esc(biographies.get(e.id)?.dates_label||e.period)}</span><strong>${esc(e.label)}</strong><p>${esc(e.summary)}</p></a>`).join('')+'</div></section>').join('');document.querySelectorAll('[data-history]').forEach(b=>b.classList.toggle('selected',b.dataset.history===group));};
    $('#academyContent').insertAdjacentHTML('afterbegin',nowLink);document.querySelectorAll('[data-history]').forEach(b=>b.onclick=()=>draw(b.dataset.history));draw('');
  }
  function mapPage(center='C165'){
    if(!records.has(center))center='C165';
    startPage('Mapa relacji','ATLAS POŁĄCZEŃ','Kliknij węzeł, aby rozwinąć jego otoczenie. Przesuwaj mapę i użyj przycisków powiększenia.');
    $('#academyContent').innerHTML=`<div class="map-controls"><label class="search-box"><input id="mapSearch" type="search" list="mapEntities" placeholder="Znajdź węzeł…" aria-label="Znajdź węzeł mapy"></label><datalist id="mapEntities">${data.entities.filter(e=>!['article','competency'].includes(e.type)).map(e=>`<option value="${esc(e.label)}" label="${e.id}"></option>`).join('')}</datalist><button class="solid" id="mapGo">Pokaż</button><label>Węzły <select id="mapType"><option value="">Wszystkie typy</option>${Object.entries(labels).filter(([k])=>!['article','competency'].includes(k)).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label><label class="check"><input type="checkbox" id="mapSemantic">Relacje interpretacyjne</label></div><div class="map-layout"><div><div class="map-stage"><div class="zoom-controls"><button id="zoomIn" aria-label="Powiększ mapę">+</button><button id="zoomOut" aria-label="Pomniejsz mapę">−</button><button id="zoomReset" aria-label="Wyśrodkuj mapę">⌖</button></div><svg id="network" viewBox="0 0 1000 680" aria-label="Interaktywna mapa relacji" role="group"></svg></div><div class="map-legend">${[['concept','Pojęcie'],['philosopher','Myśliciel'],['work','Dzieło'],['argument','Argument'],['tradition','Tradycja']].map(([k,l])=>`<span><i class="dot ${k}"></i>${l}</span>`).join('')}</div><p class="small-note" id="mapStatus"></p></div><aside id="mapInfo" class="map-info"></aside></div>`;
    let box={x:0,y:0,w:1000,h:680},drag;
    const svg=$('#network'),setBox=()=>svg.setAttribute('viewBox',`${box.x} ${box.y} ${box.w} ${box.h}`);
    function draw(){
      const semantic=$('#mapSemantic').checked,type=$('#mapType').value;
      let rels=semantic?academy.semantic_relations.filter(r=>r.source===center||r.target===center).map(r=>({...r,other:r.source===center?r.target:r.source,predicate:r.kind})):nodeRelations(center);
      rels=rels.filter(r=>!type||records.get(r.other).type===type);const all=rels;rels=rels.slice(0,30);
      const cols=Math.ceil(Math.sqrt(rels.length)),positions=rels.map((r,i)=>{const angle=-Math.PI/2+i*2*Math.PI/Math.max(1,rels.length);const radius=rels.length>14?(i%2?255:180):235;return {r,x:500+radius*1.55*Math.cos(angle),y:340+radius*Math.sin(angle)};});
      svg.innerHTML=positions.map(p=>`<line class="edge" x1="500" y1="340" x2="${p.x}" y2="${p.y}"/>`).join('')+`<g class="network-center"><rect x="405" y="314" width="190" height="52" rx="26"/><text x="500" y="345" text-anchor="middle">${esc(shortName(center).slice(0,27))}</text></g>`+positions.map(p=>`<g class="network-node ${records.get(p.r.other).type}" role="button" tabindex="0" data-map-node="${p.r.other}" aria-label="Rozwiń: ${esc(shortName(p.r.other))}"><title>${esc(shortName(p.r.other))}: ${esc(predicates[p.r.predicate]||p.r.predicate)}</title><circle cx="${p.x}" cy="${p.y}" r="7"/><text x="${p.x}" y="${p.y+23}" text-anchor="middle">${esc(shortName(p.r.other).slice(0,29))}</text></g>`).join('');
      $('#mapStatus').textContent=`${rels.length} z ${all.length} relacji wokół „${shortName(center)}”. ${semantic?'Relacje interpretacyjne są rekonstrukcjami opatrzonymi uzasadnieniem.':'Powiązanie lekturowe lub wspólny problem nie dowodzą historycznego wpływu.'}`;
      const e=records.get(center);$('#mapInfo').innerHTML=`<span class="eyebrow">${center} · ${esc(labels[e.type])}</span><h3>${esc(e.label)}</h3><p>${esc(preview(e))}</p>${e.type==='philosopher'?systemLink(center,'Otwórz kartę systemu →'):entityButton(center,'Czytaj kartę →')}<h4>Wybierz połączenie</h4><div class="map-relations">${all.map(r=>`<button data-map-node="${r.other}"><small>${esc(predicates[r.predicate]||r.predicate)}</small><strong>${esc(shortName(r.other))}</strong>${r.note?'<span>'+esc(r.note)+'</span>':''}</button>`).join('')||'<p class="small-note">Brak relacji dla tego zestawu filtrów. Zmień typ lub wyłącz filtr interpretacyjny.</p>'}</div>`;
      box={x:0,y:0,w:1000,h:680};setBox();
    }
    const zoom=f=>{const nw=Math.min(1800,Math.max(350,box.w*f)),nh=nw*.68;box.x+=(box.w-nw)/2;box.y+=(box.h-nh)/2;box.w=nw;box.h=nh;setBox();};
    $('#zoomIn').onclick=()=>zoom(.8);$('#zoomOut').onclick=()=>zoom(1.25);$('#zoomReset').onclick=()=>{box={x:0,y:0,w:1000,h:680};setBox();};
    svg.addEventListener('pointerdown',e=>{if(e.target.closest('[data-map-node]'))return;drag={x:e.clientX,y:e.clientY,bx:box.x,by:box.y};svg.setPointerCapture(e.pointerId);});
    svg.addEventListener('pointermove',e=>{if(!drag)return;const scale=box.w/svg.getBoundingClientRect().width;box.x=drag.bx-(e.clientX-drag.x)*scale;box.y=drag.by-(e.clientY-drag.y)*scale;setBox();});
    svg.addEventListener('pointerup',()=>drag=null);svg.addEventListener('pointercancel',()=>drag=null);
    $('#mapType').onchange=draw;$('#mapSemantic').onchange=draw;
    const go=()=>{const q=norm($('#mapSearch').value.trim()),e=data.entities.find(e=>norm(e.label)===q||norm(e.id)===q);if(e)location.hash='map/'+e.id;else toast('Wybierz nazwę z podpowiedzi lub wpisz identyfikator.');};$('#mapGo').onclick=go;$('#mapSearch').onkeydown=e=>{if(e.key==='Enter')go();};draw();
  }
  function tutor(id='C165'){
    if(!records.has(id))id='C165';const e=records.get(id),key='tutor/'+id;
    startPage('Rozmowa zaczyna się od dobrego pytania','TUTOR I WARSZTAT ARGUMENTACJI','Przygotuj odpowiedź, przejdź przez pytania kontrolne i przekaż kontekst do rozmowy z ChatGPT.');
    $('#academyContent').innerHTML=`<div class="tutor-layout"><div><div class="tutor-context"><span class="eyebrow">TEMAT PRACY</span><h3>${esc(e.label)}</h3><p>${esc(preview(e))}</p><div class="button-row wrap">${entityButton(id,'Otwórz kartę źródłową')}${id==='C165'?routeLink('lesson/substance','Pełna lekcja →','text-link'):''}</div></div><label class="field-label" for="tutorMode">Tryb ćwiczenia</label><select id="tutorMode"><option value="concept">Pojęcie i jego historyczne znaczenia</option><option value="system">Architektura systemu</option><option value="argument">Rekonstrukcja i krytyka argumentu</option><option value="exam">Egzamin ustny · jedno pytanie naraz</option></select><div class="tutor-question"><span class="eyebrow">PIERWSZE PYTANIE</span><h4 id="tutorQuestion">Jakie kryterium wyznacza znaczenie tego pojęcia w wybranym systemie?</h4><label for="tutorAnswer" class="sr-only">Twoja próba odpowiedzi</label><textarea id="tutorAnswer" placeholder="Zacznij od własnej tezy. Oddziel parafrazę źródła od rekonstrukcji…">${esc(A().journal[key]||'')}</textarea><details><summary>Pytania sokratejskie do własnej odpowiedzi</summary><ol><li>Co dokładnie musiałoby być prawdziwe, aby Twoja teza była prawdziwa?</li><li>Która przesłanka wymaga największego uzasadnienia?</li><li>Czy istnieje kontrprzykład zachowujący przesłanki?</li><li>Czy używasz jednego terminu w dwóch znaczeniach?</li><li>Jaki fragment źródłowy mógłby podważyć Twoją interpretację?</li></ol></details></div></div><aside class="handoff-panel"><div class="eyebrow">KONTYNUUJ Z GPT</div><h3>Kontekst gotowy do rozmowy</h3><p>Skopiuj temat, źródła i własną odpowiedź. Wklej je do ChatGPT, aby rozpocząć rozmowę z tutorem.</p><p class="small-note">Ten warsztat działa lokalnie i nie wysyła odpowiedzi do modelu. Wbudowany czat GPT wymaga podłączenia usługi API.</p><button class="solid" id="copyTutor">Kopiuj kontekst dla ChatGPT</button><a class="outline" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Otwórz ChatGPT ↗</a><details><summary>Zobacz przygotowany kontekst</summary><pre id="tutorPrompt"></pre></details><p class="small-note" id="tutorCopyStatus" role="status"></p></aside></div>`;
    const qs={concept:'Jakie kryterium wyznacza znaczenie tego pojęcia w wybranym systemie?',system:'Jak łączą się tutaj metafizyka, teoria poznania i metoda? Wskaż zależność, a nie tylko listę tez.',argument:'Jaka jest najmocniejsza wersja argumentu? Wypisz przesłanki, wniosek i domyślne założenie.',exam:'Wyjaśnij problem bez notatek, wskaż fragment źródła i odpowiedz na jeden mocny zarzut.'};
    const makePrompt=()=>{
      const a=e.article_id?records.get(e.article_id):null,bio=biographies.get(id),profile=academy.profiles[id],rel=nodeRelations(id).filter(r=>records.get(r.other).type==='work').map(r=>records.get(r.other)),works=id==='C165'?academy.featured_lesson.work_ids.map(w=>records.get(w)):rel;
      return `Pełnij funkcję tutora filozofii na poziomie Advanced. Prowadź rozmowę po polsku, jedno pytanie naraz. Nie podawaj od razu rozwiązania. Oddziel tezy autora, interpretacje i rekonstrukcje. Nie wymyślaj cytatów ani lokalizacji. Jeśli źródło nie zostało sprawdzone, powiedz to.\n\nTemat: ${e.label}. Tryb: ${$('#tutorMode').selectedOptions[0].textContent}.\n\nKontekst redakcyjny atlasu: ${preview(e)}\n${profile?Object.entries(profile.facets).map(([k,v])=>facets[k]+': '+v).join('\n'):a?Object.entries(a.sections).slice(0,5).map(([k,v])=>k+': '+v).join('\n'):''}\n\n${bio?'Biografia (kontekst, z którego nie należy automatycznie wyprowadzać doktryny): '+bio.dates_label+'\n'+bio.biography.join('\n')+'\nŹródła biografii: '+bio.source_ids.map(s=>sources.get(s)?.url||s).join(' ; '):''}\n\nTeksty do kontroli:\n${works.map(w=>w.author_credit+', '+w.label+': '+w.reading_selection).join('\n')}\n\nPierwsze pytanie: ${qs[$('#tutorMode').value]}\n\nMoja próba odpowiedzi:\n${$('#tutorAnswer').value||'(Jeszcze nie podano)'}\n\nWskaż jedną mocną stronę, jeden problem i zadaj następne pytanie. Ocena ma być prowizoryczna i uzasadniona, bez udawania formalnego egzaminu.`;
    };
    const update=()=>{$('#tutorQuestion').textContent=qs[$('#tutorMode').value];$('#tutorPrompt').textContent=makePrompt();};
    $('#tutorAnswer').oninput=e=>{A().journal[key]=e.target.value;persist();update();};$('#tutorMode').onchange=update;$('#tutorMode').oninput=update;
    $('#copyTutor').onclick=async()=>{try{await navigator.clipboard.writeText(makePrompt());$('#tutorCopyStatus').textContent='Skopiowano. Otwórz ChatGPT i wklej kontekst.';}catch(err){$('#tutorCopyStatus').textContent='Rozwiń kontekst poniżej i skopiuj go ręcznie.';$('#tutorPrompt').closest('details').open=true;}};update();
  }
  function cards(id){
    startPage('Odtwórz znaczenie, zanim odsłonisz odpowiedź','POWTÓRKI I FISZKI','Fiszka utrwala rozróżnienie. Lektura i rekonstrukcja argumentu pozostają osobnym zadaniem.');
    $('#academyContent').innerHTML='<div class="cards-toolbar"><label>Dziedzina <select id="cardDomain"><option value="">Wszystkie dziedziny</option>'+data.entities.filter(e=>e.type==='domain').map(e=>`<option value="${e.id}">${esc(e.label)}</option>`).join('')+'</select></label><span id="cardStats"></span></div><div id="flashcard"></div>';
    let queue=[],index=0,revealed=false;
    const prepare=()=>{queue=data.entities.filter(e=>e.type==='concept'&&(!$('#cardDomain').value||e.domain_id===$('#cardDomain').value));queue.sort((a,b)=>(A().cards[a.id]?.due||0)-(A().cards[b.id]?.due||0));const n=queue.findIndex(e=>e.id===id);index=n>=0?n:0;draw();};
    function draw(){currentCard=queue[index%queue.length];revealed=false;const senses=data.senses.filter(s=>s.concept_id===currentCard.id);$('#cardStats').textContent=Object.keys(A().cards).length+' pojęć przećwiczono · '+queue.length+' w zestawie';$('#flashcard').innerHTML=`<div class="flashcard"><span class="eyebrow">${currentCard.id} · ${esc(shortName(currentCard.domain_id))}</span><h3>${esc(currentCard.label)}</h3><p>Wyjaśnij pojęcie własnymi słowami. Czy potrafisz wskazać kontekst, w którym ma inne znaczenie?</p><button class="solid" id="revealCard">Odsłoń objaśnienie</button><div id="cardBack" hidden><p class="card-definition">${esc(currentCard.gloss)}</p><div class="explanation">${explanationHTML(currentCard)}</div>${senses.map(s=>`<div class="sense"><strong>${esc(s.context)}</strong><p>${esc(s.definition)}</p></div>`).join('')}${entityButton(currentCard.id,'Przeczytaj kartę i źródła →')}<div class="card-rating"><button class="outline" data-rate="0">Jeszcze raz</button><button class="solid" data-rate="1">Potrafię wyjaśnić</button></div><p class="small-note">Samoocena. „Potrafię” wyznacza następną powtórkę po 1, 3, 7, 14, a potem 30 dniach kolejnych udanych prób.</p></div></div>`;
      $('#revealCard').onclick=()=>{$('#cardBack').hidden=false;$('#revealCard').hidden=true;revealed=true;};
      document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{if(!revealed)return;const old=A().cards[currentCard.id]||{streak:0},ok=b.dataset.rate==='1',streak=ok?old.streak+1:0,days=ok?[1,3,7,14,30][Math.min(streak-1,4)]:0;A().cards[currentCard.id]={streak,due:Date.now()+days*86400000,last:Date.now()};persist();index++;draw();});
    }
    $('#cardDomain').onchange=()=>{id=null;prepare();};prepare();
  }
  function downloadText(name,text){const u=URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
  function route(){
    if(!academy)return;const hash=decodeURIComponent(location.hash.slice(1)),[page,id]=hash.split('/');
    if(records.has(hash)){openEntity(hash,{scroll:true,history:false});return;}
    if(page==='study'||page==='about'){view(page);window.scrollTo({top:0,behavior:'instant'});return;}
    if(page==='atlas'||page==='concepts'||page==='catalog'){const type=page==='catalog'?id:'concept';if(!$('#atlasView').hidden&&state.type===type){view('atlas');renderList();}else openCatalog(type,{history:false});return;}
    switch(page){case 'law':window.AtlasLaw?.show(id,startPage);break;case 'wspolczesnosc':nowPage();break;case 'nietzsche':startPage('Friedrich Nietzsche','LEKTURA Z KOMENTARZEM · 1844–1900');Nietzsche.draw(id,A(),persist);break;case 'readings':window.AtlasAudit?.showCatalog();break;case 'course':window.AtlasCourse?.showLesson(id);break;case 'lesson':showLesson(id||'substance');break;case 'systems':systems(id);break;case 'history':historyPage();break;case 'problems':problems(id);break;case 'compare':compare(id);break;case 'map':mapPage(id);break;case 'tutor':tutor(id);break;case 'cards':cards(id);break;default:lessonCatalog(id);}
    onView('academy');if(page!=='map')window.scrollTo({top:0,behavior:'instant'});
  }
  async function boot(){
    if(academy)return;
    try{
      const responses=await Promise.all([fetch('academy.json'),fetch('lessons/substancja.md'),fetch('biographies.json'),fetch('profiles.json')]);if(responses.slice(0,2).some(r=>!r.ok))throw Error('Nie można wczytać lekcji.');
      academy=await responses[0].json();academy.profiles.P055=Nietzsche.profile;lessonText=await responses[1].text();A();
      if(responses[2].ok){const b=await responses[2].json();biographies=new Map(b.biographies.map(e=>[e.id,e]));for(const source of b.sources)sources.set(source.id,source);}

      if(responses[3].ok){const p=await responses[3].json();profileRelations=p.relations||[];for(const item of p.profiles)academy.profiles[item.id]=item;for(const source of p.sources)sources.set(source.id,source);}
      for(const x of Object.values(data.contemporary)){
        if(!biographies.has(x.id))biographies.set(x.id,{id:x.id,dates_label:x.dates,places:[],biography:[x.bio],timeline:[{date:x.year,event:shortName(x.work)}],source_ids:['NOW-'+x.id]});
        const p=academy.profiles[x.id]||{title:x.title,facets:x.facets,status:'Rekonstrukcja wybranych zagadnień. Przykłady redakcyjne nie są cytatami z dzieł.'};
        p.work_ids=[...new Set([x.work,...(p.work_ids||[])])];academy.profiles[x.id]=p;
      }
      sources.set('SRC-ARISTOTLE-METAPHYSICS',{id:'SRC-ARISTOTLE-METAPHYSICS',title:'Aristotle’s Metaphysics — Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/aristotle-metaphysics/',access:'opened_extracts',checked_scope:'Odczyt wybranych części dotyczących substancji, materii, podmiotu i istoty.',document_version:'Rewizja 24.01.2025'});
      await Promise.all([window.AtlasCourse?.boot({markdown,startPage,routeLink,workLinks,downloadText}),window.AtlasAudit?.boot({startPage})]);
      shell();
      document.addEventListener('click',e=>{
        const jump=e.target.closest('[data-jump]');if(jump){e.preventDefault();document.getElementById(jump.dataset.jump)?.scrollIntoView({behavior:'smooth',block:'start'});return;}
        const criterion=e.target.closest('[data-criterion]');if(criterion)renderCriterion(Number(criterion.dataset.criterion));
        const node=e.target.closest('[data-map-node]');if(node)location.hash='map/'+node.dataset.mapNode;
      });
      document.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)&&e.target.matches('[data-map-node]')){e.preventDefault();location.hash='map/'+e.target.dataset.mapNode;}});
      window.addEventListener('hashchange',route);window.addEventListener('popstate',route);
      $('#navStudy').addEventListener('click',()=>history.pushState(null,'','#study'));$('#navAbout').addEventListener('click',()=>history.pushState(null,'','#about'));
      route();
      document.querySelectorAll('[data-course-host]').forEach(el=>el.innerHTML=window.AtlasCourse?.relatedLessons(el.dataset.courseHost)||'');document.querySelectorAll('[data-module-course-host]').forEach(el=>el.innerHTML=window.AtlasCourse?.moduleGuide(el.dataset.moduleCourseHost)||'');document.querySelectorAll('[data-biography-host]').forEach(el=>el.innerHTML=biographyCard(el.dataset.biographyHost));document.querySelectorAll('[data-reading-audit-host]').forEach(el=>el.innerHTML=window.AtlasAudit?.card(el.dataset.readingAuditHost)||'');
      for(const [file,id] of [['curriculum','curriculumDocument'],['methodology','methodologyDocument'],['audit','auditDocument']])fetch('documents/'+file+'.md').then(r=>{if(!r.ok)throw Error('Brak dokumentu');return r.text();}).then(t=>{$('#'+id).innerHTML=markdown(t);}).catch(()=>{$('#'+id).textContent='Dokument można pobrać w tomie I w bibliotece.';});
    }catch(err){console.error(err);toast('Nie udało się wczytać akademii. Atlas podstawowy pozostaje dostępny.');}
  }
  return {boot,onView,essay,biographyCard,biographySearch,readingGuide,hasBiography:id=>biographies.has(id),profileRelations:id=>profileRelations.filter(r=>r.source===id||r.target===id)};
})();
if(data)window.AtlasAcademy.boot();
