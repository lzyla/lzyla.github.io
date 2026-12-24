'use strict';
window.AtlasCourse = (() => {
  let dataset, ui, loadId=0;
  const texts=new Map();
  const progress=()=>{saved.academy ||= {};for(const key of ['sections','answers','rubrics','journal'])saved.academy[key] ||= {};return saved.academy;};
  const doneCount=l=>(progress().sections[l.id]||[]).length;
  async function boot(context){
    ui=context;
    try{const r=await fetch('course.json');if(!r.ok)return;dataset=await r.json();for(const s of dataset.sources)sources.set(s.id,s);}
    catch(error){console.error('Course index could not be loaded',error);}
  }
  function mountCatalog(moduleId=''){
    if(!dataset)return;
    const n=dataset.lessons.length,total=dataset.metadata.expected_lessons;
    const counter=$('.learning-coverage>div:first-child');if(counter)counter.innerHTML=`<strong>${n} / ${total}</strong><span>lekcji programu opracowanych redakcyjnie</span>`;
    const complete=n===total;
    const lead=$('.academy-heading .lead');if(lead)lead.textContent=complete?'Pełna ścieżka 13 modułów: od analizy tekstu do własnego projektu badawczego.':'Rozwijana ścieżka modułowa, seminarium porównawcze i opracowania pojęciowe.';
    const note=$('.course-status-note');if(note)note.innerHTML=`${complete?'Udostępniono wszystkie '+total+' lekcje przyjętego programu redakcyjnego.':'Ścieżka programu obejmuje '+total+' lekcje. Udostępniono '+n+'; pozostałe są oznaczone jako wymagające opracowania.'} Lekcja o substancji jest osobnym seminarium porównawczym. Liczba lekcji nie oznacza opracowania pełnych artykułów dla wszystkich 800 pojęć. <a href="#study">Zobacz cały program →</a>`;
    const featured=$('.featured-lesson');if(!featured)return;
    featured.insertAdjacentHTML('beforebegin',`<section class="course-library" aria-label="Kurs modułowy"><div class="catalog-bar"><h3>Kurs modułowy</h3><span class="small-note">Foundation → Advanced → Research</span></div><div class="search-row"><label class="search-box"><input type="search" id="courseSearch" placeholder="Szukaj tematu lekcji…" aria-label="Szukaj w kursie"></label><label class="sr-only" for="courseModule">Moduł kursu</label><select id="courseModule"><option value="">Wszystkie moduły</option>${dataset.modules.map(m=>`<option value="${m.id}">${m.id} · ${esc(m.title)}</option>`).join('')}</select><label class="sr-only" for="courseLevel">Poziom lekcji</label><select id="courseLevel"><option value="">Wszystkie poziomy</option><option>Foundation</option><option>Advanced</option><option>Research</option></select></div><div class="course-results-note" id="courseResults" role="status"></div><div id="courseModules"></div></section>`);
    const draw=()=>{
      const q=norm($('#courseSearch').value),mid=$('#courseModule').value,level=$('#courseLevel').value;
      const list=dataset.lessons.filter(l=>(!mid||l.module_id===mid)&&(!level||l.level===level)&&norm([l.id,l.title,...l.objectives,...l.concept_ids.map(id=>records.get(id)?.label||id)].join(' ')).includes(q));
      $('#courseResults').textContent=`${list.length} dostępnych lekcji · ${dataset.lessons.length} / ${total} w całym programie`;
      $('#courseModules').innerHTML=dataset.modules.filter(m=>!mid||m.id===mid).map(m=>{
        const lessons=list.filter(l=>l.module_id===m.id);if((q||level)&&!lessons.length)return '';
        return `<section class="course-module"><header><div><div class="eyebrow">${m.id} · ${esc(m.level)}</div><h4>${esc(m.title)}</h4></div><span>${m.ready_lesson_ids.length} / ${m.lesson_count} opracowanych</span></header><p>${esc(m.aim)}</p><div class="course-lesson-grid">${lessons.map(l=>`<a class="course-lesson-card" href="#course/${l.id}"><small>${l.id} · tekst ok. ${l.text_minutes} min</small><h5>${esc(l.title)}</h5><p>${esc(l.objectives[0])}</p><span>${doneCount(l)?doneCount(l)+' / '+l.section_titles.length+' części':'Czytaj lekcję →'}</span></a>`).join('')}${!q&&m.ready_lesson_ids.length<m.lesson_count?`<div class="course-pending"><strong>${m.lesson_count-m.ready_lesson_ids.length} ${m.lesson_count-m.ready_lesson_ids.length===1?'lekcja oczekuje':m.lesson_count-m.ready_lesson_ids.length<5?'lekcje oczekują':'lekcji oczekuje'} na opracowanie</strong><p>Zakres modułu wyznaczają cel, kompetencje i przypisane lektury.</p></div>`:''}</div></section>`;
      }).join('')||'<p class="empty">Brak lekcji dla wybranych filtrów.</p>';
    };
    if(dataset.modules.some(m=>m.id===moduleId))$('#courseModule').value=moduleId;
    $('#courseSearch').oninput=draw;$('#courseModule').onchange=draw;$('#courseLevel').onchange=draw;draw();
  }
  async function showLesson(id){
    const token=++loadId,l=dataset?.lessons.find(x=>x.id===id);
    if(!l){ui.startPage('Ta lekcja wymaga jeszcze opracowania','KURS MODUŁOWY');$('#academyContent').innerHTML='<p>Nie oznaczamy planowanych tematów jako gotowych lekcji.</p>'+ui.routeLink('lessons','Wróć do dostępnych materiałów →','solid');return;}
    const m=dataset.modules.find(x=>x.id===l.module_id),sectionKey=l.id;
    ui.startPage(l.title,`${l.id} · ${l.level.toUpperCase()} · ${m.title}`);
    $('#academyContent').innerHTML='<p class="loading">Wczytywanie lekcji…</p>';
    try{
      let text=texts.get(id);if(!text){const r=await fetch('course/'+encodeURIComponent(l.markdown_file));if(!r.ok)throw Error('Treść lekcji nie jest dostępna.');text=await r.text();texts.set(id,text);}
      if(token!==loadId||location.hash!=='#course/'+id)return;
      const parts=text.trim().split(/^## /m).filter(Boolean).map(s=>{const [title,...rest]=s.split('\n');return {title:title.trim(),body:rest.join('\n')};});
      const done=progress().sections[sectionKey]||[],hours=240/m.lesson_count;
      const index=dataset.lessons.findIndex(x=>x.id===id),next=dataset.lessons[index+1];
      $('#academyContent').innerHTML=`<div class="lesson-toolbar">${ui.routeLink('lessons','← Kurs i materiały','text-link')}<span id="courseProgress">${done.length} / ${parts.length} części przepracowano</span>${ui.routeLink('tutor/'+(l.concept_ids[0]||l.philosopher_ids[0]||'C001'),'Pracuj z tutorem →')}</div><div class="course-objectives"><div><div class="eyebrow">PO TEJ LEKCJI POTRAFISZ</div><ul>${l.objectives.map(o=>'<li>'+esc(o)+'</li>').join('')}</ul></div><aside><strong>${l.level}</strong><p>Tekst: ok. ${l.text_minutes} min.</p><p>Blok programu: orientacyjnie ${hours} godzin z lekturami, ćwiczeniami i pisaniem.</p><span>Opracowanie redakcyjne z kontrolą wskazanych źródeł; bez niezależnej recenzji naukowej.</span></aside></div><div class="lesson-layout"><aside class="lesson-toc"><div class="eyebrow">PLAN LEKCJI</div>${parts.map((s,i)=>`<a href="#course/${id}" data-jump="coursePart-${i}"><span>${done.includes(i)?'✓':String(i+1).padStart(2,'0')}</span>${esc(s.title)}</a>`).join('')}<a href="#course/${id}" data-jump="courseExam"><span>→</span>Egzamin i zadanie</a></aside><article class="lesson-body academic-copy">${parts.map((s,i)=>`<section class="lesson-part" id="coursePart-${i}"><div class="part-heading"><span class="part-number">${String(i+1).padStart(2,'0')}</span><h3>${esc(s.title)}</h3></div>${ui.markdown(s.body)}<label class="section-complete"><input type="checkbox" data-course-section="${i}" ${done.includes(i)?'checked':''}>Potrafię wyjaśnić ten fragment i odtworzyć jego argument</label></section>`).join('')}<section class="lesson-part" id="courseExam"><div class="part-heading"><span class="part-number">→</span><h3>Egzamin otwarty</h3></div><div id="courseExamHost"></div></section><section class="lesson-part course-writing"><h3>Zadanie pisemne</h3><p>${esc(l.writing_task.prompt)}</p><p class="small-note">Orientacyjna długość: ${l.writing_task.words} słów. Kryteria do samooceny:</p><ul>${l.writing_task.criteria.map(c=>'<li>'+esc(c)+'</li>').join('')}</ul><label for="courseEssay">Twoje opracowanie</label><textarea id="courseEssay" placeholder="Teza, rekonstrukcja, zarzut, odpowiedź i źródła…">${esc(progress().journal['essay/'+id]||'')}</textarea><button class="outline" id="downloadCourseEssay">Pobierz własny tekst</button><p class="small-note">Automatyczny zapis w tej przeglądarce. Eksport całego postępu znajdziesz w „O wydaniu”.</p></section><section class="lesson-part"><h3>Źródła lekcji</h3><div class="course-source-list">${l.source_ids.map(id=>`<button class="bio-source" data-source="${esc(id)}">${esc(sources.get(id)?.title||id)} ↗</button>`).join('')}</div><p class="small-note">Otwórz źródło, aby sprawdzić wydanie, zakres odczytu i datę dostępu.</p></section><section class="lesson-part"><h3>Powiązane teksty i pojęcia</h3>${ui.workLinks(l.work_ids)}<div class="pill-row">${l.concept_ids.map(id=>entityButton(id)).join('')}</div></section><div class="lesson-next">${next?ui.routeLink('course/'+next.id,'Następna lekcja →','solid'):ui.routeLink('lessons','Wróć do kursu →','solid')}${ui.routeLink('study','Program i kompetencje','text-link')}</div></article></div>`;
      document.querySelectorAll('[data-course-section]').forEach(c=>c.onchange=()=>{const n=Number(c.dataset.courseSection),arr=progress().sections[sectionKey]||[];progress().sections[sectionKey]=c.checked?[...new Set([...arr,n])]:arr.filter(x=>x!==n);persist();$('#courseProgress').textContent=`${progress().sections[sectionKey].length} / ${parts.length} części przepracowano`;document.querySelectorAll('.lesson-toc [data-jump^="coursePart-"]').forEach((a,i)=>a.querySelector('span').textContent=progress().sections[sectionKey].includes(i)?'✓':String(i+1).padStart(2,'0'));});
      $('#courseEssay').oninput=e=>{progress().journal['essay/'+id]=e.target.value;persist();};$('#downloadCourseEssay').onclick=()=>ui.downloadText(id+'-moja-praca.md','# '+l.title+'\n\n'+$('#courseEssay').value);
      renderExam(l,0);
    }catch(error){if(token===loadId)$('#academyContent').innerHTML='<p class="empty">'+esc(error.message)+'</p>'+ui.routeLink('lessons','Wróć do materiałów','outline');}
  }
  function renderExam(l,index){
    const q=l.questions[index],key=l.id+'/'+q.id,answer=progress().answers[key]||'',checks=progress().rubrics[key]||[];
    $('#courseExamHost').innerHTML=`<div class="exam-box"><div class="eyebrow">PYTANIE ${index+1} Z ${l.questions.length}</div><h4>${esc(q.question)}</h4><label for="courseAnswer" class="sr-only">Odpowiedź na pytanie kursu</label><textarea id="courseAnswer" placeholder="Sformułuj argument i wskaż fragment źródła…">${esc(answer)}</textarea><p class="save-note" id="courseAnswerSaved" role="status">Zapis w tej przeglądarce.</p><details><summary>Pokaż wskazówkę</summary><p>${esc(q.hint)}</p></details><details><summary>Odpowiedź wzorcowa i samoocena</summary>${ui.markdown(q.answer)}<p class="small-note">Ta rubryka służy samoocenie; aplikacja nie ocenia automatycznie Twojej wypowiedzi.</p>${q.criteria.map((c,i)=>`<label class="rubric-line"><input type="checkbox" data-course-rubric="${i}" ${checks.includes(i)?'checked':''}>${esc(c)}</label>`).join('')}${ui.workLinks(q.work_ids)}</details><div class="exam-navigation"><button class="outline" id="coursePreviousQ" ${index===0?'disabled':''}>← Poprzednie</button><span>${index+1} / ${l.questions.length}</span><button class="solid" id="courseNextQ">${index===l.questions.length-1?'Przegląd odpowiedzi':'Następne pytanie →'}</button></div></div>`;
    $('#courseAnswer').oninput=e=>{progress().answers[key]=e.target.value;persist();$('#courseAnswerSaved').textContent='Zapisano odpowiedź.';};
    document.querySelectorAll('[data-course-rubric]').forEach(c=>c.onchange=()=>{const n=Number(c.dataset.courseRubric),arr=progress().rubrics[key]||[];progress().rubrics[key]=c.checked?[...new Set([...arr,n])]:arr.filter(x=>x!==n);persist();});
    $('#coursePreviousQ').onclick=()=>renderExam(l,index-1);$('#courseNextQ').onclick=()=>{if(index<l.questions.length-1)renderExam(l,index+1);else examSummary(l);};
  }
  function examSummary(l){
    $('#courseExamHost').innerHTML='<div class="exam-box"><h4>Własne odpowiedzi i luki</h4>'+l.questions.map((q,i)=>`<div class="summary-question"><button class="text-link" data-course-question="${i}">${i+1}. ${esc(q.question)}</button><p>${progress().answers[l.id+'/'+q.id]?.trim()?'Odpowiedź zapisana':'Brak odpowiedzi'} · zaznaczono ${(progress().rubrics[l.id+'/'+q.id]||[]).length} / ${q.criteria.length} kryteriów.</p></div>`).join('')+'<p class="small-note">To samoocena. Zaznaczenia nie są formalnym zaliczeniem modułu.</p></div>';
    document.querySelectorAll('[data-course-question]').forEach(b=>b.onclick=()=>renderExam(l,Number(b.dataset.courseQuestion)));
  }
  function relatedLessons(id){
    if(!dataset)return '';
    const lessons=dataset.lessons.filter(l=>[...l.concept_ids,...l.philosopher_ids,...l.work_ids].includes(id));
    if(!lessons.length)return '';
    return '<section class="related-course"><h3>Ten temat w kursie</h3><div class="related-course-links">'+lessons.map(l=>`<a href="#course/${l.id}"><small>${l.module_id} · ${esc(l.level)}</small><strong>${esc(l.title)}</strong><span>Czytaj lekcję →</span></a>`).join('')+'</div></section>';
  }
  function moduleGuide(id){
    const m=dataset?.modules.find(x=>x.id===id);if(!m)return '';
    const lessons=dataset.lessons.filter(l=>l.module_id===id),completed=lessons.filter(l=>doneCount(l)===l.section_titles.length).length;
    return `<div class="module-course-link"><a class="outline" href="#lessons/${id}">Lekcje modułu: ${lessons.length} / ${m.lesson_count} →</a><span>${completed} z przepracowanymi wszystkimi częściami</span></div>`;
  }
  return {boot,mountCatalog,showLesson,relatedLessons,moduleGuide};
})();
