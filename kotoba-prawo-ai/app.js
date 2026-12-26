'use strict';
const $=id=>document.getElementById(id);
const storageKey='kotoba-prawo-v1';
let learned=new Set(), selected=terms[0], results=terms.slice(), activeChar='', deck=[], pos=0, revealed=false, direction='jp', onlyNew=false;
try{const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(saved)) learned=new Set(saved.filter(w=>terms.some(t=>t.jp===w)))}catch{}
function saveLearned(){try{localStorage.setItem(storageKey,JSON.stringify([...learned]))}catch{}}
function key(s){return s.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'\s-]/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))}
function matches(text,q){return text.some(s=>key(s).includes(q)||key(s.replace(/ō/g,'ou').replace(/ū/g,'uu')).includes(q))}
function readings(t){return '<div class="readings">'+[['Hiragana',t.hira,'ja'],['Katakana',t.kata,'ja'],['Rōmaji',t.roma,'ja-Latn']].map(([name,value,lang])=>'<div><label>'+name+'</label><span lang="'+lang+'">'+value+'</span></div>').join('')+'</div>'}
function openTerm(t){$('query').value='';$('category').value='';selected=t;filter();switchTab('slownik');$('entry').scrollIntoView({block:'start'})}
function charBreakdown(t) {
 const chips=segments(t).filter(s=>s.kana).map(({c,kana})=>{
  const example = kana==='けっ' ? ['けってい','決定','ket-'] : kana==='りっ' ? ['りっしょう','立証','ris-'] : null;
  const reading = example ? example[2] : romanizeReading(kana);
  const sound = example ? listen(example[0],'Posłuchaj w '+example[1]) : listen(kana,'Odsłuchaj '+c+' jako '+kana,true);
  return '<div class="sound-chip"><button class="character" data-char="'+c+'" title="Otwórz znak w atlasie"><b lang="ja">'+c+'</b><span><strong lang="ja">'+kana+'</strong> · '+reading+'<small>'+glosses[c]+'</small></span></button>'+sound+'</div>';
 }).join('')||'<span>Wyraz zapisany literami łacińskimi i katakaną, bez kanji.</span>';
 const note=t.jp.includes('決定')?'W 決定 odczyt 決（けつ）skraca się do けっ. Małe っ wydłuża następujące t w kettei.':t.jp==='立証'?'W 立証 znak 立 przyjmuje formę りっ. Małe っ wydłuża następujące sh w risshō.':'';
 return chips+(note?'<small class="sound-note">'+note+'</small>':'');
}
function dictionaryReadings(label, readings) {
 if(!readings.length)return '';
 return '<div class="dictset"><h4>'+label+'</h4>'+readings.map(r=>'<div class="dictreading"><span lang="ja">'+r.replace('.', '・')+'</span><small>'+romanizeReading(r)+'</small>'+listen(r,'Odsłuchaj '+r.replace('.',''),true)+'</div>').join('')+'</div>';
}
function japaneseText(text){
 return text.replace(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々〜・／]+/gu, '<span lang="ja">$&</span>');
}
function termSlug(t){
 return t.roma.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'').replace(/\s+/g,'-');
}
function referenceFor(id){return studySources[id]||translationSources[id]||languageSources[id]||references[id]}
function sourceLinks(ids){
 return ids.map(id=>{
  const [label,url]=referenceFor(id);
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
 }).join('');
}
function meaningSection(t){
 const m=meanings[t.jp];
 const rows=m.examples.map(([jp,romaji,pl,en])=>
  `<li><div class="jp-phrase"><span lang="ja">${jp}</span><small lang="ja-Latn">${romaji}</small></div>
    <div class="pair"><div><b>PL</b><span>${pl}</span></div><div><b>EN</b><span lang="en">${en}</span></div></div></li>`).join('');
 return `<section class="scope" aria-labelledby="scope-heading">
  <div class="scope-label">Zakres znaczeń</div>
  <h3 id="scope-heading">${m.title}</h3>
  <div class="en-gloss"><b>EN</b> <span lang="en">${m.en}</span></div>
  ${m.text.map(text=>'<p>'+japaneseText(text)+'</p>').join('')}
  <h4>Jak zmienia się przekład</h4>
  <ul class="pairs">${rows}</ul>
  <div class="further"><strong>Źródła i lektury</strong>${sourceLinks(m.refs)}</div>
 </section>`;
}

function languageSection(t){
 const l=language[t.jp];
 const extra=l.refs.filter(id=>!meanings[t.jp].refs.includes(id));
 const parts=l.parts.map(([jp,sound,gloss])=>
  `<div><dt><span lang="ja">${jp}</span> <small lang="${sound.includes('っ')||sound.includes('う')?'ja':'ja-Latn'}">${sound.replaceAll('-',' ')}</small></dt><dd>${gloss}</dd></div>`).join('');
 const paragraphs=lines=>lines.map(line=>`<p>${japaneseText(line)}</p>`).join('');
 return `<section class="language">
   <h3>${japaneseText(l.title)}</h3>
   <dl class="word-parts" aria-label="Budowa wyrażenia">${parts}</dl>
   ${paragraphs(l.text)}
   <section class="reflection">
    <span>Filozofia języka</span>
    <h4>${japaneseText(l.question)}</h4>
    ${paragraphs(l.reflection)}
   </section>
   ${extra.length?'<div class="further"><strong>O słowach i pojęciach</strong>'+sourceLinks(extra)+'</div>':''}
  </section>`;
}
function studySection(t){
 const s=studies[t.jp];
 const labels=['Podmiot','Wiedza','Relacja'];
 const jumps=[['study','Filozofia'],['case-study','Przykład AI'],['scope','Znaczenia i przekład'],['language','Budowa słowa'],['kanji-block','Kanji'],['usage','Zdanie']];
 return `<div class="study-nav" role="group" aria-label="Przejdź do części hasła">
  ${jumps.map(([id,label])=>`<button type="button" data-jump="${id}">${label}</button>`).join('')}
 </div>
 <section class="study" aria-labelledby="study-title">
  <div class="scope-label">Interpretacja filozoficzna</div>
  <h3 id="study-title">${japaneseText(s.title)}</h3>
  ${s.text.map(p=>`<p>${japaneseText(p)}</p>`).join('')}
  <div class="further study-refs"><strong>Źródła i kontekst</strong>${sourceLinks(s.refs)}</div>
  <section class="case-study" aria-labelledby="case-title">
   <h4 id="case-title">AI w praktyce <span>Przykład do dyskusji</span></h4>
   <p>${japaneseText(s.example)}</p>
   <dl>${s.questions.map((q,i)=>`<div><dt>${labels[i]}</dt><dd>${japaneseText(q)}</dd></div>`).join('')}</dl>
  </section>
 </section>`;
}

function entryBody(t){
 const e=explanations[t.jp];
 const also={'人間の判断':['間柄','判断'],'判断':['人間の判断','意思決定'],'間柄':['人間の判断','無我'],'人間の介入':['人間の判断','関与']};
 const related=(also[t.jp]||e.related).map(jp=>{
  const term=terms.find(item=>item.jp===jp);
  return `<button type="button" class="related" data-related="${jp}"><span lang="ja">${jp}</span><span>${term.pl}</span></button>`;
 }).join('');
 const links=sourceLinks(e.refs.filter(id=>!language[t.jp].refs.includes(id) && !meanings[t.jp].refs.includes(id)));
 return `<div class="detail">
  <h2>${t.pl}</h2>
  ${readings(t)}
  ${studySection(t)}
  ${meaningSection(t)}
  ${languageSection(t)}
  <section class="kanji-block"><h3>Znaki i wymowa</h3><div class="chips">${charBreakdown(t)}</div></section>
  <section><h3>Porównaj pojęcia</h3><div class="links">${related}</div></section>
  <h3>Znaczenie i użycie</h3>
  <p class="meaning">${japaneseText(e.meaning)}</p>
  <section class="context"><h3>${japaneseText(e.title)}</h3>
   <p>${japaneseText(e.context)}</p>
  </section>
  <section class="usage"><h3>Przykład użycia</h3>
   <p class="sentence" lang="ja">${e.ja}</p>
   <p class="transcription"><span lang="ja">${e.kana}</span><span lang="ja-Latn">${e.roma}</span></p>
   <p class="translation">${e.pl}</p>
   <p class="tip">${japaneseText(e.tip)}</p>
  </section>
  ${links?'<div class="further"><strong>Do lektury</strong>'+links+'</div>':''}
 </div>`;
}
function navigateEntry(t){
 choose(t);
 $('entry').scrollIntoView({block:'start'});
 $('entry').focus({preventScroll:true});
}
function drawEntry(){
 if(!selected){$('entry').innerHTML='<div class="paper detail"><h2>Brak pasujących haseł</h2><p>Zmień zapytanie lub kategorię.</p><button class="light" id="reset">Wyczyść filtry</button></div>';$('reset').onclick=()=>openTerm(terms[0]);return}
 const t=selected,i=results.indexOf(t);
 $('entry').innerHTML='<article class="paper"><div class="feature"><span class="small">'+groups[t.group].toLocaleUpperCase('pl')+'</span><div lang="ja" class="main-word'+(t.jp.length>=9?' long-word':'')+'">'+annotated(t)+'</div>'+listen(t.hira,'Posłuchaj słowa')+'</div>'+entryBody(t)+'</article><div class="controls"><button class="light" id="prev">Poprzednie</button><span>'+(i+1)+' / '+results.length+'</span><button class="light" id="next">Następne</button></div>';
 $('entry').querySelectorAll('[data-jump]').forEach(button=>button.onclick=()=>{
  const section=$('entry').querySelector('.'+button.dataset.jump);
  section.tabIndex=-1;
  section.focus({preventScroll:true});
  section.scrollIntoView({block:'start'});
 });
 $('prev').disabled=i===0;$('next').disabled=i===results.length-1;
 $('prev').onclick=()=>navigateEntry(results[i-1]);$('next').onclick=()=>navigateEntry(results[i+1]);
 $('entry').querySelectorAll('[data-related]').forEach(button=>button.onclick=()=>{
  const target=terms.find(item=>item.jp===button.dataset.related);
  if(results.includes(target)) navigateEntry(target);
  else {openTerm(target);$('entry').focus({preventScroll:true})}
 });

}
function drawIndex(){
 $('count').textContent=results.length+' / '+terms.length;
 $('results').innerHTML=results.map((t,i)=>'<button class="row '+(t===selected?'active':'')+'" aria-pressed="'+(t===selected)+'" data-i="'+i+'"><strong lang="ja">'+t.jp+'</strong><span>'+t.pl+'</span></button>').join('');
 $('results').querySelectorAll('button').forEach(b=>b.onclick=()=>{choose(results[Number(b.dataset.i)]);if(matchMedia('(max-width:780px)').matches||$('entry').getBoundingClientRect().top<0){$('entry').scrollIntoView({block:'start'});$('entry').focus({preventScroll:true})}});
}
function choose(t){
 stopSound();selected=t;drawEntry();drawIndex();
 const url=new URL(location.href);
 if(t)url.searchParams.set('haslo',termSlug(t));
 else url.searchParams.delete('haslo');
 if(url.href!==location.href)history.replaceState(null,'',url);
}
function filter(){const cat=$('category').value,q=key($('query').value.trim());results=terms.filter(t=>(cat===''||t.group===Number(cat))&&matches([t.jp,t.hira,t.roma,t.pl,studies[t.jp].title,...studies[t.jp].refs.map(id=>referenceFor(id)[0]),meanings[t.jp].en,...meanings[t.jp].examples.flat(),...language[t.jp].parts.flat(),...(t.jp.includes('間')?['pomiędzy','aida','Watsuji','ningen']:[])],q));choose(results.includes(selected)?selected:results[0])}
document.querySelector('.jump-index').onclick=()=>{
 $('term-index').scrollIntoView({block:'start'});
 $('query').focus({preventScroll:true});
};
$('category').innerHTML='<option value="">Wszystkie tematy</option>'+groups.map((g,i)=>'<option value="'+i+'">'+g+'</option>').join('');$('query').oninput=filter;$('category').onchange=filter;
function atlas(){
 const q=key($('charSearch').value),chars=Object.keys(glosses).filter(c=>matches([c,glosses[c],...[...kanjiSounds[c].on,...kanjiSounds[c].kun].flatMap(r=>[asHiragana(r),romanizeReading(r)]),...terms.filter(t=>t.kanji.includes(c)).flatMap(t=>segments(t).filter(s=>s.c===c).map(s=>s.kana))],q));
 $('charCount').textContent=chars.length+' / '+Object.keys(glosses).length;
 if(!chars.includes(activeChar))activeChar='';
 $('charList').innerHTML=chars.map(c=>'<button class="kanji-tile" aria-pressed="'+(c===activeChar)+'" data-char="'+c+'"><strong lang="ja">'+c+'</strong><span>'+glosses[c]+'</span></button>').join('')||'<p>Brak pasujących znaków.</p>';
 $('charList').querySelectorAll('button').forEach(b=>b.onclick=()=>{activeChar=b.dataset.char;atlas();$('charDetail').scrollIntoView({block:'nearest'})});
 const words=terms.filter(t=>t.kanji.includes(activeChar));
 $('charDetail').innerHTML=activeChar?'<div class="atlas-title"><b lang="ja">'+activeChar+'</b><span>'+glosses[activeChar]+'</span></div><div class="dictsets">'+dictionaryReadings('On’yomi · odczyty sinojapońskie',kanjiSounds[activeChar].on)+dictionaryReadings('Kun’yomi · odczyty rodzime',kanjiSounds[activeChar].kun)+'</div><p class="micro">Wybrane odczyty słownikowe. Kropka w kun’yomi oddziela końcówkę zapisywaną hiraganą.</p><h4>W słowach ze słownika</h4><div class="chips">'+words.map((t,i)=>'<div class="sound-chip"><button data-word="'+i+'" class="character"><b lang="ja">'+annotated(t)+'</b><span>'+t.pl+'</span></button>'+listen(t.hira,'Odsłuchaj '+t.jp,true)+'</div>').join('')+'</div>':'';
 if(activeChar==='間'){
   $('charDetail').querySelector('.atlas-title').insertAdjacentHTML('afterend',
    '<div class="aida-note"><p>'+japaneseText('W 人間 (にんげん, ningen) znak 間 czytamy げん (gen). Dla porównania w 時間 (じかん, jikan), „czasie”, brzmi on kan. W 間柄 (あいだがら, aidagara) odczyt aida przywołuje więź, a w muzyce 間 (ま, ma) może oznaczać pauzę.')+'</p><p>'+japaneseText('Zestaw 人 (ひと, hito), „osobę”, z 人間 (にんげん, ningen), „człowiekiem” lub „światem ludzi”. Watsuji wykorzystuje tę wieloznaczność, by zapytać o relacje, w których człowiek staje się sobą.')+'</p><div class="further">'+sourceLinks(['ningen','aida','ma','watsuji'])+'</div></div>');
 }
 $('charDetail').querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>openTerm(words[Number(b.dataset.word)]));
}
$('charSearch').oninput=atlas;
function startDeck(){
 deck=terms.filter(t=>!onlyNew||!learned.has(t.jp));
 for(let i=deck.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 pos=0;revealed=false;drawFlash()
}
function drawFlash(){
 stopSound();
 const t=deck[pos], complete=!t, main=direction==='jp';
 const head='<div class="section-head"><h2>Fiszki</h2><span class="number">Opanowane: '+learned.size+' / '+terms.length+'</span></div><div class="mode"><label>Kierunek <select id="dir"><option value="jp">Japoński → polski</option><option value="pl">Polski → japoński</option></select></label><label><input id="onlynew" type="checkbox" '+(onlyNew?'checked':'')+'> Tylko do nauki</label></div>';
 let body=complete?'<div class="flash-answer"><h3>'+(deck.length?'Koniec sesji':'Wszystkie hasła opanowane')+'</h3></div><div class="flash-actions"><button id="again" class="primary">Nowa sesja</button></div>':'<div class="feature"><span class="small">KARTA '+(pos+1)+' / '+deck.length+'</span><div class="main-word" lang="'+(main?'ja':'pl')+'">'+(main?t.jp:t.pl)+'</div>'+(main&&!revealed?listen(t.hira,'Posłuchaj słowa'):'')+'</div>';
 if(!complete){body+=revealed?'<div class="flash-answer"><h3 lang="'+(main?'pl':'ja')+'">'+(main?t.pl:annotated(t))+'</h3>'+listen(t.hira,'Posłuchaj słowa')+readings(t)+(t.kanji.length?'<h4>Znaki w słowie</h4><div class="chips">'+charBreakdown(t)+'</div>':'')+'</div><div class="flash-actions"><button id="repeat" class="light">Do powtórki</button><button id="known" class="primary">Umiem</button></div>':'<div class="flash-actions"><button id="show" class="primary">Pokaż odpowiedź</button></div>'}
 $('flash').innerHTML=head+body;$('dir').value=direction;$('dir').onchange=e=>{direction=e.target.value;revealed=false;drawFlash()};$('onlynew').onchange=e=>{onlyNew=e.target.checked;startDeck()};
 if(complete){$('again').onclick=()=>{if(!deck.length)onlyNew=false;startDeck()};return}
 if(!revealed){$('show').onclick=()=>{revealed=true;drawFlash()};return}
 function mark(known){if(known)learned.add(t.jp);else learned.delete(t.jp);saveLearned();pos++;revealed=false;drawFlash()}
 $('repeat').onclick=()=>mark(false);$('known').onclick=()=>mark(true)
}
const tabs=['slownik','powtorki','kanji'];
document.addEventListener('click',e=>{const b=e.target.closest('.character[data-char]');if(b){activeChar=b.dataset.char;$('charSearch').value='';switchTab('kanji');$('kanji').scrollIntoView({block:'start'})}});
function switchTab(tab){stopSound();if(!tabs.includes(tab))tab='slownik';for(const name of tabs)$(name).hidden=name!==tab;
 document.querySelectorAll('[data-tab]').forEach(b=>{const active=b.dataset.tab===tab;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 if(tab==='kanji')atlas();if(tab==='powtorki'){if(!deck.length)startDeck();else drawFlash()}if(location.hash!=='#'+tab)history.replaceState(null,'','#'+tab)
}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
window.addEventListener('hashchange',()=>switchTab(location.hash.slice(1)));
const initialSlug=new URL(location.href).searchParams.get('haslo');
selected=terms.find(t=>termSlug(t)===initialSlug)||terms[0];
filter();switchTab(location.hash.slice(1));
