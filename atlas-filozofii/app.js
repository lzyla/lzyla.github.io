'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
const labels={concept:'Pojęcie',philosopher:'Myśliciel',work:'Dzieło',argument:'Argument / problem',tradition:'Tradycja',domain:'Dziedzina',competency:'Kompetencja',article:'Artykuł'};
const predicates={article_topic:'powiązanie w artykule',profile_topic:'temat opracowania autora',member_of_domain:'dziedzina',authored_by:'autor',discusses:'omawia',uses_concept:'używa pojęcia',related_to:'powiązanie problemowe',introduces_reading:'lektura',develops_concept:'rozwinięcie',reading_affinity:'powiązanie lekturowe',not_identical_to:'odróżnij od'};
let data, records, sources, outgoing, incoming;
let state={type:'concept',selected:'',limit:50,favoritesOnly:false};
let saved={version:1,favorites:[],learned:[],modules:[],notes:{}};
try{const v=JSON.parse(localStorage.getItem('philosophy-atlas-0.1')||'null');if(v?.version===1)saved={...saved,...v};}catch(e){}
function persist(){try{localStorage.setItem('philosophy-atlas-0.1',JSON.stringify(saved));}catch(e){toast('Nie można zapisać postępu w tej przeglądarce. Możesz go wyeksportować.');}}
let toastTimer;
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3200);}
function entityButton(id,label,cls='inline-link'){return `<button class="${cls}" data-entity="${esc(id)}">${esc(label??records.get(id)?.label??id)}</button>`;}
function sourceButton(id){if(id.startsWith('NOW-'))return `<button class="inline-link" data-source="${esc(id)}">Źródło i wydanie ↗</button>`;return `<button class="inline-link" data-source="${esc(id)}">${esc(id)}</button>`;}
function prose(text){
 let t=esc(text).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
 t=t.replace(/\[(SRC-[A-Z0-9-]+)\]/g,(_,id)=>sourceButton(id));
 t=t.replace(/\[W(\d{3})(?:[–-]W(\d{3}))?\]/g,(_,a,b)=>entityButton('W'+a,'W'+a)+(b?'–'+entityButton('W'+b,'W'+b):''));
 return t.split(/\n\s*\n/).map(p=>'<p>'+p.replace(/\n/g,'<br>')+'</p>').join('');
}
function view(which){
 window.AtlasAcademy?.onView(which);
 for(const [key,selector] of [['atlas','#atlasView'],['study','#studyView'],['about','#aboutView']])$(selector).hidden=which!==key;
 for(const [key,id] of [['atlas','#navAtlas'],['study','#navStudy'],['about','#navAbout']])$(id).classList.toggle('active',which===key);
}
function star(id){return saved.favorites.includes(id)?'★':'☆';}
function updateCount(){$('#favoriteCount').textContent=saved.favorites.length;$('#moduleProgress').textContent=saved.modules.length+' / 13 modułów';}
function toggleFavorite(id){
 saved.favorites=saved.favorites.includes(id)?saved.favorites.filter(x=>x!==id):[...saved.favorites,id];persist();updateCount();renderList();
 document.querySelectorAll(`[data-favorite="${id}"]`).forEach(b=>{b.innerHTML=b.classList.contains('result-star')?star(id):`${star(id)} ${saved.favorites.includes(id)?'W moim wyborze':'Dodaj do wyboru'}`;b.setAttribute('aria-pressed',String(saved.favorites.includes(id)));});
}
function activeType(type){state.type=type;state.limit=50;document.querySelectorAll('.tabs [data-type]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.type===type)));$('#domain').hidden=type!=='concept';$('#articlesOnly').parentElement.hidden=type!=='concept';}
function resetCatalogFilters(){
 $('#search').value='';$('#domain').value='';$('#articlesOnly').checked=false;state.favoritesOnly=false;
 $('#favoritesOnly').classList.remove('selected');$('#favoritesOnly').setAttribute('aria-pressed','false');state.limit=50;
}
function openCatalog(type='concept',{history=true}={}){
 if(!data)return;if(!['concept','philosopher','work','argument','tradition'].includes(type))type='concept';
 resetCatalogFilters();activeType(type);refreshCatalog();view('atlas');
 if(history)window.history.pushState(null,'',type==='concept'?'#concepts':'#catalog/'+type);
}
function refreshCatalog(){
 const list=matching();
 if(list.length){const selected=list.find(e=>e.id===state.selected)||list[0];state.selected=selected.id;renderDetail(selected);}
 else $('#detail').innerHTML='<div class="empty-results"><h2>Brak wyników dla tych filtrów</h2><p>Zmień zapytanie lub wyczyść filtry, aby wrócić do pełnego katalogu.</p><button class="outline" data-reset-catalog>Wyczyść filtry</button></div>';
 renderList();
}
function preview(e){return e.short_gloss||e.gloss||e.summary||e.reading_selection||e.reconstruction||'';}
function matching(){
 const q=norm($('#search').value.trim()),domain=$('#domain').value,full=$('#articlesOnly').checked;
 return data.entities.filter(e=>e.type===state.type).filter(e=>!state.favoritesOnly||saved.favorites.includes(e.id))
 .filter(e=>e.type!=='concept'||(!domain||e.domain_id===domain)&&(!full||e.article_id))
 .filter(e=>!q||norm([e.id,e.label,preview(e),e.gloss,e.explanation,e.author_credit,e.period,e.group,e.context,e.article_id?records.get(e.article_id).markdown:'',e.type==='philosopher'?[(window.contributions[e.id]||[]).slice(0,3).join(' '),window.AtlasAcademy?.biographySearch(e.id)||''].join(' '):''].join(' ')).includes(q));
}
function explanationHTML(e){
 if(!e.explanation)return '';
 const parts=e.explanation.split('\n\n'), c=e.comparison;
 return prose(parts[0])+(c?'<section class="contrast"><h3>Dla porównania · '+entityButton(c.id,records.get(c.id).label)+'</h3>'+prose(c.text)+'</section>':'')+prose(parts.slice(1).join('\n\n'));
}
function renderList(){
 if(!data)return;
 const list=matching();$('#resultsInfo').textContent=`${list.length} ${state.favoritesOnly?'w Twoim wyborze':'wyników'} · ${labels[state.type].toLowerCase()}`;
 $('#results').innerHTML=list.slice(0,state.limit).map(e=>`<div class="result-card ${e.id===state.selected?'active':''}"><button class="result-main" data-entity="${e.id}" ${e.id===state.selected?'aria-current="true"':''}><span class="result-id">${e.id}${e.article_id?'<span class="tag">ARTYKUŁ</span>':''}</span><span class="result-name">${esc(e.label)}</span><span class="result-preview">${esc(e.gloss||preview(e))}</span></button>${e.explanation?'<details class="quick-example"><summary>Czytaj pełny opis pojęcia</summary><div class="explanation">'+prose(e.gloss)+explanationHTML(e)+'</div></details>':''}<button class="result-star" data-favorite="${e.id}" aria-label="${saved.favorites.includes(e.id)?'Usuń z':'Dodaj do'} wyboru: ${esc(e.label)}" aria-pressed="${saved.favorites.includes(e.id)}">${star(e.id)}</button></div>`).join('')||'<p class="empty">Brak wyników. Zmień zapytanie lub filtry.</p>';
 const visible=Math.min(state.limit,list.length);
 $('#more').hidden=list.length<=state.limit;
 $('#showAllResults').hidden=list.length<=state.limit;$('#showAllResults').textContent='Pokaż wszystkie '+list.length;
 $('#displayedCount').textContent='Wyświetlono '+visible+' z '+list.length;
 const concepts=data.entities.filter(e=>e.type==='concept'),articles=concepts.filter(e=>e.article_id).length;
 $('#conceptCoverage').hidden=state.type!=='concept';$('#conceptCoverage').textContent=concepts.length+' pojęć z przykładami · '+articles+' dodatkowe artykuły. Rozwiń opis pod nazwą lub otwórz kartę.';
}
function nodeRelations(id){
 const rows=[...(outgoing.get(id)||[]),...(incoming.get(id)||[]),...(window.AtlasAcademy?.profileRelations(id)||[])];
 const seen=new Set();return rows.filter(r=>{const target=r.source===id?r.target:r.source;const other=records.get(target);if(!other||other.type==='article'||seen.has(r.predicate+'|'+target))return false;seen.add(r.predicate+'|'+target);return true;}).map(r=>({...r,other:r.source===id?r.target:r.source,inverse:r.target===id}));
}
function renderRelations(id){
 const rels=nodeRelations(id),byType={};
 for(const r of rels){const type=records.get(r.other).type;(byType[type]??=[]).push(r);}
 const selected=[];let offset=0;
 while(selected.length<12&&offset<rels.length){for(const type of ['concept','work','philosopher','argument','tradition','domain'])if(byType[type]?.[offset]&&selected.length<12)selected.push(byType[type][offset]);offset++;}
 let svg='';
 if(selected.length>2){
  const cx=300,cy=165,rx=222,ry=132;
  const positions=selected.map((r,i)=>{const a=-Math.PI/2+i*2*Math.PI/selected.length;return {r,x:cx+rx*Math.cos(a),y:cy+ry*Math.sin(a)};});
  svg=`<svg class="graph" viewBox="0 0 600 340" role="img" aria-label="Mapa wybranych powiązań: ${esc(records.get(id).label)}">`+
   positions.map(p=>`<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}"/>`).join('')+
   `<rect class="center" x="235" y="141" width="130" height="48" rx="24"/><text class="center-text" x="300" y="169" text-anchor="middle">${esc(records.get(id).label.slice(0,20))}</text>`+
   positions.map(p=>`<g role="button" tabindex="0" data-entity="${p.r.other}" aria-label="Otwórz ${esc(records.get(p.r.other).label)}"><title>${esc(records.get(p.r.other).label)} · ${esc(predicates[p.r.predicate])}</title><rect class="node" x="${p.x-60}" y="${p.y-17}" width="120" height="34" rx="17"/><text x="${p.x}" y="${p.y+3}" text-anchor="middle">${esc(records.get(p.r.other).label.length>20?records.get(p.r.other).label.slice(0,18)+'…':records.get(p.r.other).label)}</text></g>`).join('')+'</svg>';
 }
 const links=rels.map(r=>`<button class="relation-button" data-entity="${r.other}"><small>${r.inverse?'← ':''}${esc(predicates[r.predicate]||r.predicate)} · ${r.other}</small>${esc(records.get(r.other).label)}${r.note?'<span class="sr-only">. '+esc(r.note)+'</span>':''}</button>`).join('');
 return `<section class="relations"><h3>Powiązania <span class="small-note">${rels.length}</span></h3><p class="small-note">Relacje wskazują lektury i wspólne problemy. Powiązanie nie oznacza tożsamości pojęć ani wpływu historycznego.</p>${svg}${selected.length>2?`<p class="small-note">Na mapie ${selected.length} wybranych powiązań. Pełna lista poniżej.</p>`:''}<div class="relation-list">${links||'<p class="small-note">Szczegółowe relacje w opracowaniu.</p>'}</div></section>`;
}
function renderDetail(e){
 let explanation='',content='',status='Nota redakcyjna. Pełna kontrola źródeł i edycji pozostaje otwarta.',badge='KARTA',draft=true;
 if(e.type==='concept'){
  if(e.article_id){const a=records.get(e.article_id);badge='ARTYKUŁ · ADVANCED';draft=false;status='Rozwinięte opracowanie z kontrolą wybranych źródeł. Pełny audyt edycji i niezależna recenzja pozostają otwarte.';content=Object.entries(a.sections).map(([h,t])=>`<section><h3>${esc(h)}</h3>${prose(t)}</section>`).join('');}
  else{badge='POJĘCIE · Z PRZYKŁADEM';status='Opracowanie redakcyjne. Bez indywidualnej recenzji naukowej.';}
  if(e.explanation)explanation='<div class="body-copy explanation">'+explanationHTML(e)+'</div>';
 }
 if(e.type==='philosopher'){badge='BIOGRAFIA I MYŚL';status='Krótki życiorys ze wskazaniem źródeł. Synteza filozofii pozostaje opracowaniem redakcyjnym.';content=`${window.AtlasAcademy?.essay(e.id)||''}${e.id==='P055'?Nietzsche.card:''}<div data-biography-host="${e.id}">${window.AtlasAcademy?.biographyCard(e.id)||''}</div><h3>Miejsce w kanonie</h3>${prose(e.summary)}<p><a class="text-link" href="#systems/${e.id}">Otwórz pełną kartę: biografia, lektury i system →</a></p>`;}
 if(e.type==='work')content=`<h3>Autor i datowanie</h3>${prose(e.author_credit+' · '+e.date)}<h3>Fragmenty do lektury</h3>${prose(e.reading_selection)}<div data-reading-audit-host="${e.id}">${window.AtlasAudit?.card(e.id)||''}</div><h3>Źródła wskazane w kanonie</h3>${prose(e.source_ids.length?'Materiały wskazane w rejestrze kanonu; szczegółowy zakres nowej kontroli opisano w audycie.':'Korzystaj z informacji o wydaniu, zakresie kontroli i źródłach audytu.')}<div>${e.source_ids.map(s=>`<button class="source-chip" data-source="${s}">${s}</button>`).join('')}</div>`;
 if(e.type==='argument')content=`<h3>Rekonstrukcja redakcyjna</h3>${prose(e.reconstruction)}<h3>Punkt krytyczny</h3>${prose(e.critical_point)}<p class="small-note">Rodzaj: ${esc(e.kind)}. Schemat dydaktyczny, bez pełnego historycznego dowodu i bez deklaracji rozwiązania problemu.</p>${e.work_id?'<h3>Lektura źródłowa</h3>'+entityButton(e.work_id):'<p>Przypisanie konkretnego źródła do dalszej kontroli.</p>'}`;
 if(e.type==='tradition')content=`<h3>Zakres tradycji</h3>${prose(e.summary)}<h3>Granice utożsamienia</h3>${prose(e.do_not_equate)}<p class="small-note">Typ jednostki: ${esc(e.category)}. Karty mogą oznaczać szkołę historyczną, rodzinę programów lub kategorię historiograficzną.</p>`;
 if(e.type==='domain'){badge='DZIEDZINA';content='<h3>Pojęcia tej dziedziny</h3><div class="relation-list">'+data.entities.filter(x=>x.type==='concept'&&x.domain_id===e.id).map(x=>entityButton(x.id,x.label,'relation-button')).join('')+'</div>';}
 if(e.type==='competency'){badge='KOMPETENCJA';content=['Foundation','Advanced','Research'].map(l=>'<h3>'+l+'</h3>'+prose(e[l])).join('')+'<h3>Sprawdzenie</h3>'+prose(e.assessment);}
 const senses=data.senses.filter(s=>s.concept_id===e.id);
 const senseHTML=senses.length?`<section class="senses"><h3>Odrębne sensy historyczne</h3>${senses.map(s=>`<div class="sense"><strong>${esc(s.context)} · ${s.id}</strong><p>${esc(s.definition)} ${s.work_id?entityButton(s.work_id,s.work_id):''}</p></div>`).join('')}<p class="small-note">To rozróżnienia redakcyjne; nie są relacją tożsamości między systemami.</p></section>`:'';
 $('#detail').innerHTML=`<button class="back-to-results" id="backResults">↑ Wróć do wyników</button><div class="detail-top"><div class="detail-meta"><span>${e.id}</span><span> / </span><span>${esc(labels[e.type])}</span>${e.domain_id?'<span> / '+esc(records.get(e.domain_id).label)+'</span>':''}</div><span class="tag ${draft?'draft':''}">${badge}</span></div><h2 class="detail-title">${esc(e.label)}</h2>${e.gloss?'<p class="detail-gloss">'+esc(e.gloss)+'</p>':''}${e.explanation?'':'<div class="detail-status">'+status+'</div>'}${explanation}<div class="detail-actions"><button class="outline" data-favorite="${e.id}" aria-pressed="${saved.favorites.includes(e.id)}">${star(e.id)} ${saved.favorites.includes(e.id)?'W moim wyborze':'Dodaj do wyboru'}</button><button class="outline" id="markLearned">${saved.learned.includes(e.id)?'✓ Przepracowano':'Zaznacz jako przepracowane'}</button><button class="outline" id="copyLink">Kopiuj odnośnik ↗</button></div><div class="body-copy">${content}${e.explanation?'<div class="detail-status">'+status+'</div>':''}${senseHTML}<div data-course-host="${e.id}">${window.AtlasCourse?.relatedLessons(e.id)||''}</div></div>${renderRelations(e.id)}<div class="local-note"><label for="note">Własna notatka</label><textarea id="note" placeholder="Pytanie, brakująca przesłanka, pomysł na lekturę…">${esc(saved.notes[e.id]||'')}</textarea><p class="small-note">Zapis w tej przeglądarce. Eksport postępu znajdziesz w „O wydaniu”.</p></div>`;
 $('#note').addEventListener('input',ev=>{saved.notes[e.id]=ev.target.value;persist();});
 $('#markLearned').addEventListener('click',()=>{saved.learned=saved.learned.includes(e.id)?saved.learned.filter(x=>x!==e.id):[...saved.learned,e.id];persist();$('#markLearned').textContent=saved.learned.includes(e.id)?'✓ Przepracowano':'Zaznacz jako przepracowane';});
 $('#copyLink').addEventListener('click',async()=>{const url=location.origin+location.pathname+'?v=824#'+e.id;try{await navigator.clipboard.writeText(url);toast('Skopiowano odnośnik.');}catch(err){toast(url);}});
 $('#backResults').addEventListener('click',()=>$('.results-panel').scrollIntoView({behavior:'smooth',block:'start'}));
}
function openEntity(id,{scroll=true,history=true}={}){
 let e=records.get(id);if(!e)return;if(e.type==='article')e=records.get(e.concept_id);
 state.selected=e.id;
 if(['concept','philosopher','work','argument','tradition'].includes(e.type)&&state.type!==e.type){activeType(e.type);$('#search').value='';$('#domain').value='';$('#articlesOnly').checked=false;}
 view('atlas');renderList();renderDetail(e);
 if(history)window.history.pushState(null,'','#'+e.id);
 if(scroll)$('#detail').scrollIntoView({behavior:'instant',block:'start'});
}
function showSource(id){
 const s=sources.get(id);if(!s)return;
 const status={opened_extracts:'Odczyt wybranych fragmentów',search_index_only:'Informacja z indeksu; bez pełnego odczytu',blocked:'Nie odczytano — blokada dostępu'}[s.access];
 $('#sourceContent').innerHTML=`<div class="eyebrow">${esc(s.id)}</div><h2 class="source-title">${esc(s.title)}</h2><span class="tag ${s.access==='opened_extracts'?'':'draft'}">${esc(status)}</span><p>${esc(s.checked_scope)}</p>${s.publisher?'<p><strong>Instytucja / wydawca:</strong> '+esc(s.publisher)+'</p>':''}${s.document_version?'<p><strong>Wersja:</strong> '+esc(s.document_version)+'</p>':''}<p><strong>Data dostępu:</strong> ${esc(s.accessed_on?s.accessed_on.split('-').reverse().join('.'):'25.10.2026')}.</p><p><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Otwórz źródło ↗</a></p><p class="small-note">Odczyt fragmentu i zgodność bibliografii nie stanowią kontroli wszystkich interpretacji ani niezależnej recenzji.</p>`;
 $('#sourceDialog').showModal();
}
function renderStudy(){
 $('#competencies').innerHTML='<div class="competency-row">'+data.entities.filter(e=>e.type==='competency').map(k=>entityButton(k.id,k.id+' '+k.label)).join('')+'</div>';
 $('#modules').innerHTML=data.curriculum.map(m=>`<article class="module"><header><div><div class="eyebrow">${m.id} / ${m.level.toUpperCase()}</div><h3>${esc(m.title)}</h3><small>Tygodnie ${m.weeks[0]}–${m.weeks.at(-1)} · 240 godzin</small></div><label class="module-complete"><input type="checkbox" data-module="${m.id}" ${saved.modules.includes(m.id)?'checked':''}>Przepracowano</label></header><p>${esc(m.aim)}</p><div class="readings">${m.work_ids.map(id=>entityButton(id,id+' '+records.get(id).label)).join('')}</div><p><strong>Sprawdzenie:</strong> ${esc(m.assessment)}</p><div data-module-course-host="${m.id}">${window.AtlasCourse?.moduleGuide(m.id)||''}</div></article>`).join('');
 $('#modules').addEventListener('change',ev=>{const id=ev.target.dataset.module;if(!id)return;saved.modules=ev.target.checked?[...new Set([...saved.modules,id])]:saved.modules.filter(x=>x!==id);persist();updateCount();});
}
async function downloads(){
 try{const response=await fetch('publications.json');if(!response.ok)throw Error('Nie można wczytać spisu tomów.');const books=(await response.json()).items;
 $('#downloadCards').innerHTML=books.map(b=>`<article class="download-card"><div class="number">${esc(b.number)}</div><h3>${esc(b.title)}</h3><p>Wydanie ${esc(b.version)} · ${b.pdf_pages} stron w PDF.</p><a href="downloads/${esc(b.stem)}.epub" download>EPUB ↓</a><a href="downloads/${esc(b.stem)}.pdf" download>PDF ↓</a></article>`).join('');
 }catch(error){$('#downloadCards').innerHTML='<p class="empty">Spis tomów jest chwilowo niedostępny. Odśwież stronę.</p>';}
}

document.addEventListener('click',ev=>{
 const reset=ev.target.closest('[data-reset-catalog]');if(reset){resetCatalogFilters();refreshCatalog();return;}
 const e=ev.target.closest('[data-entity]');if(e){openEntity(e.dataset.entity);return;}
 const f=ev.target.closest('[data-favorite]');if(f){toggleFavorite(f.dataset.favorite);return;}
 const s=ev.target.closest('[data-source]');if(s)showSource(s.dataset.source);
});
document.addEventListener('keydown',ev=>{
 if(ev.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!$('#sourceDialog').open){ev.preventDefault();view('atlas');$('#search').focus();}
 const g=ev.target.closest('svg [data-entity]');if(g&&['Enter',' '].includes(ev.key)){ev.preventDefault();openEntity(g.dataset.entity);}
});
$('.tabs').addEventListener('click',ev=>{const b=ev.target.closest('[data-type]');if(!b||!data)return;activeType(b.dataset.type);refreshCatalog();window.history.replaceState(null,'',b.dataset.type==='concept'?'#concepts':'#catalog/'+b.dataset.type);});
$('.tabs').addEventListener('keydown',ev=>{if(!['ArrowLeft','ArrowRight'].includes(ev.key))return;const tabs=[...document.querySelectorAll('.tabs button')],i=tabs.indexOf(document.activeElement);if(i<0)return;ev.preventDefault();const target=tabs[(i+(ev.key==='ArrowRight'?1:tabs.length-1))%tabs.length];target.focus();target.click();});
for(const id of ['#search','#domain','#articlesOnly'])$(id).addEventListener(id==='#search'?'input':'change',()=>{state.limit=50;refreshCatalog();});
$('#more').addEventListener('click',()=>{state.limit+=50;renderList();});
$('#showAllResults').addEventListener('click',()=>{state.limit=matching().length;renderList();});
$('#resetCatalog').addEventListener('click',()=>{resetCatalogFilters();refreshCatalog();});
$('#favoritesOnly').addEventListener('click',()=>{state.favoritesOnly=!state.favoritesOnly;$('#favoritesOnly').classList.toggle('selected',state.favoritesOnly);$('#favoritesOnly').setAttribute('aria-pressed',String(state.favoritesOnly));refreshCatalog();});
$('#navAtlas').addEventListener('click',ev=>{if(!data)return;ev.preventDefault();openCatalog();window.scrollTo({top:0,behavior:'instant'});});
$('#navStudy').addEventListener('click',()=>{view('study');window.scrollTo({top:0,behavior:'instant'});});
$('#navAbout').addEventListener('click',()=>{view('about');window.scrollTo({top:0,behavior:'instant'});});
$('#closeSource').addEventListener('click',()=>$('#sourceDialog').close());
$('#sourceDialog').addEventListener('click',ev=>{if(ev.target===$('#sourceDialog')){const r=ev.target.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)ev.target.close();}});
$('#exportProgress').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(saved,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Atlas_Filozofii_moj_postep.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('#importProgress').addEventListener('change',async ev=>{
 try{const file=ev.target.files[0];if(!file)return;if(file.size>3000000)throw Error('Plik jest zbyt duży.');const v=JSON.parse(await file.text());if(v.version!==1||!Array.isArray(v.favorites)||!Array.isArray(v.modules)||typeof v.notes!=='object'||!v.notes)throw Error('Nieprawidłowy format pliku.');
 const validIds=arr=>[...new Set((Array.isArray(arr)?arr:[]).filter(id=>records.has(id)))];saved={version:1,favorites:validIds(v.favorites),learned:validIds(v.learned),modules:[...new Set(v.modules.filter(id=>data.curriculum.some(m=>m.id===id)))],academy:v.academy&&typeof v.academy==='object'?v.academy:{sections:{},answers:{},rubrics:{},cards:{},journal:{}},notes:Object.fromEntries(Object.entries(v.notes).filter(([id,n])=>records.has(id)&&typeof n==='string').map(([id,n])=>[id,n.slice(0,20000)]))};persist();updateCount();renderList();renderDetail(records.get(state.selected));$('#modules').querySelectorAll('[data-module]').forEach(c=>c.checked=saved.modules.includes(c.dataset.module));$('#importStatus').textContent='Zaimportowano postęp.';
 }catch(err){$('#importStatus').textContent='Nie udało się wczytać pliku: '+err.message;}
 ev.target.value='';
});
window.addEventListener('popstate',()=>{const id=location.hash.slice(1);if(records?.has(id))openEntity(id,{scroll:false,history:false});});
async function init(){
 try{const response=await fetch('atlas.json?v=824');if(!response.ok)throw Error('Nie można wczytać bazy.');data=await response.json();records=new Map(data.entities.map(e=>[e.id,e]));sources=new Map(data.sources.map(s=>[s.id,s]));outgoing=new Map();incoming=new Map();
 for(const r of data.relations){if(!outgoing.has(r.source))outgoing.set(r.source,[]);outgoing.get(r.source).push(r);if(!incoming.has(r.target))incoming.set(r.target,[]);incoming.get(r.target).push(r);}
 $('#domain').insertAdjacentHTML('beforeend',data.entities.filter(e=>e.type==='domain').map(d=>`<option value="${d.id}">${esc(d.label)}</option>`).join(''));
 document.querySelectorAll('.tabs button, #search, #domain, #articlesOnly, #favoritesOnly, #resetCatalog').forEach(e=>e.disabled=false);
 updateCount();downloads();renderStudy();const hash=location.hash.slice(1),initial=records.has(hash)?hash:data.entities.find(e=>e.type==='concept'&&e.label==='Substancja').id;
 openEntity(initial,{scroll:false,history:false});window.AtlasAcademy?.boot();
 }catch(err){$('#resultsInfo').textContent='Błąd wczytywania';$('#detail').innerHTML='<p class="empty">'+esc(err.message)+' Odśwież stronę, aby spróbować ponownie.</p>';}
}
init();
