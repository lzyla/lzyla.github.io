/* Harris Lab: shadowing on authentic recordings (Micro / Medium / Extended).
   Transcripts and phonetic notes are private study material: they ship encrypted in
   harris-lab.bin (see HARRIS-LAB.md). Audio is streamed from the original publishers. */
'use strict';
window.EA_LAB=(()=>{
const SOURCES={
 'ted-ai':{name:'TED · Can we build AI without losing control over it?',short:'TED · AI',kind:'video',media:'https://py.tedcdn.com/consus/projects/00/26/77/008/products/2016t-sam-harris-008-fallback-1a0bbe0db3deb038668ca583b6673c6e-1200k.mp4',yt:'8nt3edWLgIg',off:8.38,page:'https://www.ted.com/talks/sam_harris_can_we_build_ai_without_losing_control_over_it?view=transcript',topic:'Sam Harris (TED): can we build AI without losing control over it?'},
 'ted-moral':{name:'TED · Science can answer moral questions',short:'TED · Etyka',kind:'video',media:'https://py.tedcdn.com/consus/projects/00/09/67/016/products/2010-sam-harris-016-fallback-f9fa55c2ebf52354dea22f50fe325dee-1200k.mp4',yt:'Hj9oB4zpHww',off:11.42,page:'https://www.ted.com/talks/sam_harris_science_can_answer_moral_questions?view=transcript',topic:'Sam Harris (TED): can science answer moral questions?'},
 'lex185':{name:'Lex Fridman #185 · Consciousness',short:'Lex #185',kind:'audio',media:'https://media.blubrry.com/takeituneasy/content.blubrry.com/takeituneasy/lex_ai_sam_harris.mp3',mp3:{first:987378,size:313,rate:44100},yt:'4dC_nRYIDZU',off:-389.6,page:'https://podcastshelf.com/en/podcasts/lex-fridman/sam-harris/transcript',topic:'Sam Harris on consciousness, thoughts and free will'},
 'lex365':{name:'Lex Fridman #365 · Empathy',short:'Lex #365',kind:'audio',media:'https://media.blubrry.com/takeituneasy/content.blubrry.com/takeituneasy/lex_ai_sam_harris_2.mp3',mp3:{first:0,size:288,rate:48000},yt:'Qyrjgf-_Vdk',off:-346.72,page:'https://ulisten.ai/channels/lex-fridman/sam-harris-trump-pandemic-twitter-elon-bret-idw-kanye-ai-ufo_Qyrjgf-_Vdk/transcript',topic:'Sam Harris on empathy, reason and fairness'}};
const MODES=[['micro','Micro','ok. 5 s'],['medium','Medium','ok. 25 s'],['extended','Extended','ok. 60 s']];
const TYPES={link:['Linking','łączenie wyrazów'],reduce:['Reductions','redukcje zwrotów'],weak:['Weak forms','formy słabe'],flap:['Flapping','amerykańskie t/d → ɾ'],assim:['Assimilation','upodobnienia'],elide:['Elision','zanik głosek'],stress:['Akcent zdaniowy','najmocniejsze słowa']};
const PRIORITY=['reduce','assim','flap','elide','weak','link'];
const RATES=[.5,.65,.75,.85,1,1.15],KEYNAME='englishAcademy.labCode.v1',REC_MAX=27.5,REF_MAX=700;
let app,data=null,locked=true,loadError='',loading=null;
let engine='src',loop=false,gap=false,rate=1,hidden=new Set(),onlyConfirmed=false,showPL=true,open=null,partNo=0;
let els={},yt=null,run=null,epoch=0,raf=0,pauseTimer=0,scores={};
const $=id=>document.getElementById(id),clean=t=>t.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,''),fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

/* ---------- private data ---------- */
(function codeFromLink(){const m=location.hash.match(/^#shadow\?k=([A-Za-z0-9-]{10,80})$/);if(m){try{localStorage.setItem(KEYNAME,m[1])}catch{}history.replaceState(null,'','#shadow')}})();
async function decrypt(buf,code){
 const b=new Uint8Array(buf),salt=b.slice(0,16),iv=b.slice(16,28),body=b.slice(28);
 const raw=await crypto.subtle.importKey('raw',new TextEncoder().encode(code.trim().toUpperCase()),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['decrypt']);
 const zip=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,body);
 return JSON.parse(await new Response(new Blob([zip]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
}
async function load(code){
 loadError='';
 if(!code){locked=true;return false}
 try{const r=await fetch('./harris-lab.bin?v=1');if(!r.ok)throw Error('HTTP '+r.status);const buf=await r.arrayBuffer();
  try{data=await decrypt(buf,code)}catch{loadError='Kod nie pasuje. Sprawdź, czy został wklejony w całości.';locked=true;return false}
  locked=false;try{localStorage.setItem(KEYNAME,code.trim().toUpperCase())}catch{}return true;
 }catch{loadError='Nie udało się pobrać materiałów. Sprawdź połączenie i spróbuj ponownie.';return false}
}
function ensure(){if(data||loading)return;let code='';try{code=localStorage.getItem(KEYNAME)||''}catch{}if(!code)return;loading=load(code).finally(()=>{loading=null;app.refresh()})}

/* ---------- selection ---------- */
const st=()=>{const s=app.S.lab;if(!s||typeof s!=='object')app.S.lab={tab:'harris',p:'con-1',mode:'micro',seg:0};return app.S.lab};
const P=()=>data.find(p=>p.id===st().p)||data[0];
const mode=()=>MODES.some(m=>m[0]===st().mode)?st().mode:'micro';
function segments(p=P(),m=mode()){return m==='micro'?p.lines.map((_,i)=>[i,i]):m==='medium'?p.medium:[[0,p.lines.length-1]]}
function seg(){const p=P(),all=segments(p),n=Math.min(Math.max(0,st().seg|0),all.length-1),[la,lb]=all[n],a=p.lines[la][0],b=p.lines[lb][1];return {p,n,total:all.length,la,lb,a,b,from:p.words[a][1],to:p.words[b][2],id:'harris:'+p.id+'@'+mode()+'#'+n}}
const textOf=(p,a,b)=>p.words.slice(a,b+1).map(w=>w[0]).join(' ');
function parts(s=seg()){ // recording parts: whole lines, <= 27.5 s and <= 700 characters
 const out=[];let a=s.la;
 for(let i=s.la;i<=s.lb;i++){const wa=s.p.lines[a][0],wb=s.p.lines[i][1];if(i>a&&(s.p.words[wb][2]-s.p.words[wa][1]>REC_MAX||textOf(s.p,wa,wb).length>REF_MAX)){out.push([a,i-1]);a=i}}
 out.push([a,s.lb]);
 // balance a very short tail
 if(out.length>1){const z=out.length-1,len=([x,y])=>s.p.words[s.p.lines[y][1]][2]-s.p.words[s.p.lines[x][0]][1];while(out[z-1][1]>out[z-1][0]&&len(out[z])<len(out[z-1])-6){out[z-1][1]--;out[z][0]--}}
 return out.map(([x,y])=>{const wa=s.p.lines[x][0],wb=s.p.lines[y][1];return {a:wa,b:wb,from:s.p.words[wa][1],to:s.p.words[wb][2],text:refText(s.p,wa,wb)}});
}
const refText=(p,a,b)=>textOf(p,a,b).replace(/ –/g,',').replace(/[“”]/g,'').replace(/’/g,"'").replace(/,,/g,',');

/* ---------- playback ---------- */
/* TED: <video> with an exact MP4 index. Lex: the podcast MP3s have no seek table and an odd
   real bitrate, so browsers land 1 s off; we fetch exactly the MP3 frames of a passage instead. */
const elKey=src=>src.kind==='audio'?'audio':src.media;
function mediaEl(src){
 const k=elKey(src);if(els[k])return els[k];
 const e=document.createElement(src.kind);
 e.preload='metadata';e.playsInline=true;e.setAttribute('playsinline','');e.setAttribute('aria-label','Nagranie Sama Harrisa');if(src.kind==='video')e.disablePictureInPicture=true;
 e.preservesPitch=true;e.webkitPreservesPitch=true;if(src.kind==='video')e.src=src.media;
 e.addEventListener('error',()=>{if(els[k]!==e)return;const mine=run?.el===e||(data&&engine==='src'&&elKey(SOURCES[P().src])===k);e.remove();delete els[k];if(mine){halt();status('Wydawca nie udostępnił nagrania. Przełącz odtwarzanie na YouTube.');$('labFallback')?.removeAttribute('hidden')}});
 e.addEventListener('waiting',()=>{if(run?.el===e)status('Buforowanie…')});
 return els[k]=e;
}
const clips=new Map(),FRAME=1152,AUDIO_CACHE='english-academy-harris-audio';
async function frames(p,wide){ // raw MP3 frames around the passage: {bytes, first}
 const {media,mp3:{first,size,rate:hz}}=SOURCES[p.src],f0=Math.max(0,Math.floor((p.words[0][1]-1)*hz/FRAME)),f1=Math.ceil((p.words.at(-1)[2]+1)*hz/FRAME),from=first+f0*size,need=(f1-f0)*size,key='./harris-audio/'+p.id+'-'+f0+'-'+f1;
 const good=b=>{if(b.length!==need)return false;for(let i=0;i<need;i+=size)if(b[i]!==255||b[i+1]!==251)return false;return true};
 let box=null;try{box=await caches.open(AUDIO_CACHE);const hit=await box.match(key);if(hit){const b=new Uint8Array(await hit.arrayBuffer());if(good(b))return {bytes:b,f0,hz}}}catch{}
 let r;try{r=await fetch(media,{headers:{Range:'bytes='+from+'-'+(from+need-1)}})}catch(e){if(!wide)throw e;r=await fetch(media)} // older browsers: no cross-origin Range, read from the start and stop early
 if(!r.ok)throw Error('Nagranie jest niedostępne (HTTP '+r.status+').');
 const out=new Uint8Array(need),rd=r.body.getReader();let skip=r.status===206?0:from,n=0;
 while(n<need){const {done,value}=await rd.read();if(done)break;let v=value;if(skip>=v.length){skip-=v.length;continue}v=v.subarray(skip);skip=0;v=v.subarray(0,need-n);out.set(v,n);n+=v.length}
 rd.cancel().catch(()=>{});if(n<need||!good(out))throw Error('Wydawca zmienił plik nagrania.');
 try{await box?.put(key,new Response(out))}catch{}
 return {bytes:out,f0,hz};
}
function wav(x,hz){const b=new DataView(new ArrayBuffer(44+x.length*2)),t=(o,v)=>{for(let i=0;i<v.length;i++)b.setUint8(o+i,v.charCodeAt(i))};t(0,'RIFF');b.setUint32(4,36+x.length*2,true);t(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,hz,true);b.setUint32(28,hz*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);t(36,'data');b.setUint32(40,x.length*2,true);for(let i=0;i<x.length;i++)b.setInt16(44+i*2,Math.max(-1,Math.min(1,x[i]))*32767,true);return new Blob([b.buffer],{type:'audio/wav'})}
function clip(p,wide=false){ // {url, base}: a WAV whose time 0 is second `base` of the episode
 const old=clips.get(p.id);if(old)return wide&&!old.wide&&!old.ready?old.job.catch(()=>clip(p,true)):old.job;
 const c={wide,ready:null};c.job=(async()=>{const {bytes,f0,hz}=await frames(p,wide),O=window.OfflineAudioContext||window.webkitOfflineAudioContext,want=bytes.length/SOURCES[p.src].mp3.size*FRAME;
  const a=await new O(1,1,hz).decodeAudioData(bytes.buffer),x=a.getChannelData(0);
  return c.ready={url:URL.createObjectURL(wav(x,hz)),base:(f0*FRAME+Math.max(0,want-x.length))/hz}})();
 c.job.catch(()=>{if(clips.get(p.id)===c)clips.delete(p.id)});clips.set(p.id,c);
 for(const [k,v] of clips)if(clips.size>3&&k!==p.id&&k!==P().id){if(v.ready)URL.revokeObjectURL(v.ready.url);clips.delete(k)}
 return c.job;
}
const SILENCE='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';
const srcEngine=(el,base=0)=>({el,time:()=>el.currentTime+base,seek:t=>seekTo(el,t-base),play:()=>el.play(),pause:()=>el.pause(),rate:r=>{el.playbackRate=r}});
async function ytEngine(src){
 await app.youtube();
 if(yt?.vid!==src.yt){
  try{yt?.player.destroy()}catch{}yt=null;const box=$('labMedia');if(!box)throw Error('Odtwarzacz niedostępny');box.innerHTML='<div id="labYT"></div>';
  const player=await new Promise((ok,no)=>{const t=setTimeout(()=>no(Error('YouTube nie odpowiedział.')),20000);const pl=new YT.Player('labYT',{width:'100%',height:'100%',videoId:src.yt,playerVars:{playsinline:1,rel:0,controls:1,cc_load_policy:0},events:{onReady:()=>{clearTimeout(t);ok(pl)},onError:()=>{clearTimeout(t);no(Error('YouTube nie pozwala odtworzyć tego filmu tutaj.'))}}})});
  yt={vid:src.yt,player};
 }
 const p=yt.player;return {time:()=>p.getCurrentTime()-src.off,seek:t=>p.seekTo(t+src.off,true),play:()=>p.playVideo(),pause:()=>p.pauseVideo(),rate:r=>p.setPlaybackRate(r)};
}
function status(t,pct){if($('labStatus'))$('labStatus').textContent=t;if(pct!=null&&$('labBar'))$('labBar').style.width=Math.min(100,Math.max(0,pct))+'%'}
function halt(){epoch++;cancelAnimationFrame(raf);clearInterval(pauseTimer);clearTimeout(pauseTimer);const r=run;run=null;try{r?.eng?.pause()}catch{}mark(-1);playIcon(false)}
function stop(msg='Zatrzymano.'){if(run)status(msg);halt()}
function playIcon(on){const b=$('labPlay');if(b){b.textContent=on?'❚❚ Pauza':'▶ Odtwórz';b.setAttribute('aria-pressed',on)}}
let lastWord=-1;
function mark(i){if(i===lastWord&&i!==-1)return;lastWord=i;document.querySelectorAll('.w.now').forEach(e=>e.classList.remove('now'));document.querySelectorAll('.lab-line.now').forEach(e=>e.classList.remove('now'));if(i<0)return;const e=document.querySelector('.w[data-w="'+i+'"]');if(!e)return;e.classList.add('now');const l=e.closest('.lab-line');l?.classList.add('now');if(l&&mode()!=='micro'){const r=l.getBoundingClientRect(),d=$('labDetail'),sheet=d&&getComputedStyle(d).position==='fixed',top=130,bottom=innerHeight-190;if(sheet)return;if(r.top<top||r.bottom>bottom)l.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}}
function wordAt(p,t,a,b){let hit=-1;for(let i=a;i<=b;i++){if(t>=p.words[i][1]-.02)hit=i;else break}return hit}
/* plays words wa..wb; opts: loop, once (ignore the loop switch), rate, label, onEnd */
async function play(wa,wb,opts={}){
 halt();const me=epoch,p=P(),src=SOURCES[p.src],[from,to]=span(p,wa,wb),useLoop=opts.once?false:opts.loop??loop,r=opts.rate??rate;
 status('Ładowanie nagrania…',0);playIcon(true);let eng;
 try{
  if(engine==='yt'){run={eng:null};eng=await ytEngine(src);if(me!==epoch)return;run={eng};eng.rate(r);eng.seek(from);eng.play()}
  else{
   const el=mediaEl(src);let base=src.mp3?0:.05;run={eng:srcEngine(el),el};if(!el.isConnected)$('labMedia')?.replaceChildren(el);$('labFallback')?.setAttribute('hidden','');
   // play() has to be called inside the tap (iOS); stay muted until the right place is reached
   const ready=clips.get(p.id)?.ready;if(src.mp3){const u=ready?.url||SILENCE;if(el.getAttribute('src')!==u)el.src=u}
   el.muted=true;el.playbackRate=r;const started=el.play();started?.catch(()=>{});
   if(src.mp3){const c=ready||await clip(p,true);if(me!==epoch)return;base=c.base;if(!ready){await started?.catch(()=>{});if(me!==epoch)return;el.src=c.url;el.playbackRate=r}}
   eng=srcEngine(el,base);run={eng,el};
   await new Promise((ok,no)=>{if(el.readyState>=1)return ok();const t=setTimeout(()=>{off();no(Error('Nagranie nie odpowiada. Sprawdź połączenie.'))},25000);const off=()=>{clearTimeout(t);el.removeEventListener('loadedmetadata',g);el.removeEventListener('error',b)};const g=()=>{off();ok()},b=()=>{off();no(Error('Nagranie jest niedostępne. Przełącz odtwarzanie na YouTube.'))};el.addEventListener('loadedmetadata',g);el.addEventListener('error',b)});
   if(me!==epoch)return;await eng.seek(from);if(me!==epoch)return;
   if(el.paused)await el.play();else await started;if(me!==epoch)return;el.muted=false;el.playbackRate=r;
  }
 }catch(e){if(me!==epoch)return;halt();const msg=e.name==='NotAllowedError'?'Przeglądarka zablokowała dźwięk. Naciśnij odtwarzanie jeszcze raz.':e.message;status(e.name==='TypeError'?'Nie udało się pobrać nagrania. Sprawdź połączenie.':msg);if(engine==='src'&&e.name!=='NotAllowedError')$('labFallback')?.removeAttribute('hidden');return}
 let arrived=engine!=='yt',lastT=-1,movedAt=Date.now();
 const tick=()=>{
  if(me!==epoch)return;const t=eng.time(),now=Date.now();
  if(t!==lastT){lastT=t;movedAt=now}else if(now-movedAt>12000){halt();status(eng.el?'Nagranie stoi w miejscu. Sprawdź połączenie i naciśnij odtwarzanie.':'YouTube nie odtwarza tego filmu. Wróć do nagrania wydawcy.');return}
  if(!arrived){if(Math.abs(t-from)<1.5)arrived=true;else{raf=requestAnimationFrame(tick);return}}
  mark(wordAt(p,t,wa,wb));status((opts.label||(useLoop?'Pętla':'Odsłuch'))+' · '+Math.max(0,t-from).toFixed(1)+' / '+(to-from).toFixed(1)+' s'+(r!==1?' · '+String(r).replace('.',',')+'×':''),(t-from)/Math.max(.1,to-from)*100);
  if(t>=to){
   if(!useLoop){halt();status('Odsłuch zakończony.',100);opts.onEnd?.();return}
   eng.pause();mark(-1);const wait=gap?Math.max(1200,(to-from)/r*1150):350,end=Date.now()+wait;
   const again=async()=>{if(me!==epoch)return;try{await eng.seek(from);if(!eng.el)arrived=false;if(me!==epoch)return;await eng.play();movedAt=Date.now();raf=requestAnimationFrame(tick)}catch{if(me===epoch){halt();status('Pętla zatrzymana przez przeglądarkę. Naciśnij odtwarzanie.')}}};
   if(gap){clearInterval(pauseTimer);const beat=()=>{const left=(end-Date.now())/1000;if(left<=0){clearInterval(pauseTimer);again()}else status('Twoja kolej: powtórz na głos · '+left.toFixed(1)+' s',100)};pauseTimer=setInterval(beat,100);beat()}
   else pauseTimer=setTimeout(again,wait);
   return;
  }
  raf=requestAnimationFrame(tick)};
 raf=requestAnimationFrame(tick);
}
function seekTo(el,t){return new Promise(ok=>{if(Math.abs(el.currentTime-t)<.005&&el.readyState>=2)return ok();const tm=setTimeout(done,15000);function done(){clearTimeout(tm);el.removeEventListener('seeked',done);ok()}el.addEventListener('seeked',done);el.currentTime=t})}
/* a little air around the words, but never into the neighbouring one */
function span(p,i,j){const w=p.words,a=w[i][1],b=w[j][2],before=i?a-w[i-1][2]:.3,after=j<w.length-1?w[j+1][1]-b:.3,fit=(g,min)=>Math.min(.16,Math.max(min,g*.6));return [Math.max(0,a-fit(before,.04)),b+fit(after,.05)]}

/* a lone weak word lasts 0.1-0.3 s: play it with its neighbours from the same line */
function playPhrase(p,i,j,opts){const l=p.lines.find(l=>l[0]<=i&&l[1]>=j),short=p.words[j][2]-p.words[i][1]<.45&&l;return play(short?Math.max(l[0],i-1):i,short?Math.min(l[1],j+1):j,{label:short?'Fraza z sąsiednimi słowami':'Fraza',...opts})}

/* ---------- rendering ---------- */
const visible=m=>!hidden.has(m[0])&&(!onlyConfirmed||m[3]);
function chips(p,a,b){ // non-overlapping chips, strongest phenomenon first
 const free=new Array(b-a+1).fill(true),out=[];
 const list=p.marks.map((m,i)=>[m,i]).filter(([m])=>m[0]!=='stress'&&m[1]>=a&&m[2]<=b&&visible(m)).sort((x,y)=>y[0][3]-x[0][3]||PRIORITY.indexOf(x[0][0])-PRIORITY.indexOf(y[0][0])||(y[0][2]-y[0][1])-(x[0][2]-x[0][1]));
 for(const [m] of list){let ok=true;for(let i=m[1];i<=m[2];i++)ok&&=free[i-a];if(!ok)continue;for(let i=m[1];i<=m[2];i++)free[i-a]=false;out.push(m)}
 return out.sort((x,y)=>x[1]-y[1]);
}
function lineHTML(p,li){
 const [a,b,pl]=p.lines[li],E=app.E,cs=chips(p,a,b),stress=new Map(p.marks.filter(m=>m[0]==='stress'&&m[1]>=a&&m[2]<=b&&visible(m)).map(m=>[m[1],m]));
 const word=i=>{const s=stress.get(i),sc=scores[p.id]?.[i];return '<span class="w'+(s?' st'+(s[3]?'':' maybe'):'')+(sc!=null?' sc-'+(sc<60?'low':sc<80?'mid':'ok'):'')+'" data-w="'+i+'">'+E(p.words[i][0])+'</span>'};
 let html='',i=a;
 while(i<=b){const c=cs.find(m=>m[1]===i);
  if(c){let inner='';for(let k=c[1];k<=c[2];k++)inner+=(k>c[1]?' ':'')+word(k);
   html+='<span class="chip t-'+c[0]+(c[3]?'':' maybe')+'" role="button" tabindex="0" data-action="lab:open:'+c[1]+':'+c[2]+'" aria-label="'+E(textOf(p,c[1],c[2])+': '+TYPES[c[0]][0]+(c[3]?', potwierdzone w nagraniu':', przewidywane'))+'">'+inner+'</span> ';i=c[2]+1}
  else{html+='<span class="plain" data-action="lab:open:'+i+':'+i+'"'+(stress.has(i)?' role="button" tabindex="0"':'')+'>'+word(i)+'</span> ';i++}}
 return '<div class="lab-line" data-line="'+li+'"><button class="line-play" data-action="lab:line:'+li+'" aria-label="Odtwórz ten wers" title="Odtwórz ten wers">▶</button><div><p class="lab-en" lang="en-US">'+html.trim()+'</p>'+(showPL?'<p class="lab-pl">'+E(pl)+'</p>':'')+'</div><button class="line-add" data-action="lab:addLine:'+li+'" aria-label="Dodaj wers do słownika" title="Dodaj wers do słownika">+</button></div>';
}
function detail(){
 if(!open)return '';const p=P(),E=app.E,[a,b]=open,found=p.marks.map((m,i)=>[m,i]).filter(([m])=>visible(m)&&m[1]<=b&&m[2]>=a).sort((x,y)=>(y[0][1]===a&&y[0][2]===b)-(x[0][1]===a&&x[0][2]===b)||PRIORITY.indexOf(x[0][0])-PRIORITY.indexOf(y[0][0]));
 const phrase=textOf(p,a,b);
 return '<div class="lab-detail" id="labDetail" role="dialog" aria-label="Wyjaśnienie frazy"><div class="split"><h3 lang="en-US">'+E(clean(phrase)||phrase)+'</h3><button class="icon-btn" data-action="lab:close" aria-label="Zamknij wyjaśnienie">×</button></div>'+
 '<div class="actions tight">'+app.button('▶ Fraza','lab:phrase:'+a+':'+b+':once')+app.button('↻ Pętla','lab:phrase:'+a+':'+b+':loop','secondary')+app.button('0,65×','lab:phrase:'+a+':'+b+':slow','secondary')+app.button('Od tego miejsca','lab:from:'+a,'secondary')+'</div>'+
 (found.length?found.map(([m,i])=>'<article class="lab-note t-'+m[0]+'"><div class="note-head"><strong>'+E(TYPES[m[0]][0])+'</strong><span class="proof '+(m[3]?'yes':'no')+'">'+(m[3]?'✓ Potwierdzone w nagraniu':'~ Przewidywane')+'</span></div>'+
  '<p class="lab-ipa"><span lang="en-US">'+E(textOf(p,m[1],m[2]))+'</span><br><span class="muted">/'+E(m[4])+'/</span> → <b>['+E(m[5])+']</b></p><p>'+E(m[6])+'</p><p class="tip"><b>Jak to powiedzieć:</b> '+E(m[7])+'</p>'+
  '<div class="actions tight">'+(m[1]!==a||m[2]!==b?app.button('▶ '+textOf(p,m[1],m[2]),'lab:phrase:'+m[1]+':'+m[2]+':once','secondary'):'')+app.button('+ Do powtórek','lab:card:'+i,'soft')+'</div></article>').join(''):'<p class="muted small">Dla tego słowa nie oznaczono zjawisk'+(hidden.size||onlyConfirmed?' przy obecnych filtrach':'')+'. Możesz je odsłuchać osobno.</p>')+
 '<div class="actions tight">'+app.button('Oceń tę frazę w Azure','lab:ref:'+a+':'+b,'secondary')+'</div></div>';
}
function unlockView(){
 const busy=!!loading;return '<section class="card lab-lock"><h2>Materiały prywatne</h2><p>Transkrypcje nagrań są zaszyfrowane, bo ta strona jest publiczna, a teksty służą tylko Tobie. Wklej kod dostępu raz na każdym urządzeniu.</p><label>Kod dostępu<input id="labCode" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX"></label><p class="lab-err" role="alert">'+app.E(loadError)+'</p><div class="actions">'+app.button(busy?'Odszyfrowuję…':'Odblokuj','lab:unlock')+'</div><p class="help">Kod jest inny niż Debate Access. Bez niego nadal działają ćwiczenia autorskie z drugiej zakładki.</p></section>';
}
const tabs=()=>'<div class="lab-tabs" role="group" aria-label="Rodzaj materiału"><button data-action="lab:tab:harris" aria-pressed="'+(st().tab!=='other')+'">Sam Harris · nagrania</button><button data-action="lab:tab:other" aria-pressed="'+(st().tab==='other')+'">Ćwiczenia i własne napisy</button></div>';
function view(){
 ensure();const E=app.E,head=app.intro('SHADOWING · GENERAL AMERICAN','Sam Harris: rytm i connected speech','Posłuchaj, kliknij zaznaczoną frazę, powtórz, nagraj się i porównaj.')+tabs();
 if(!data)return head+unlockView();
 const s=seg(),p=s.p,src=SOURCES[p.src],m=mode(),done=app.S.shadowDone,ps=parts(s);partNo=Math.min(partNo,ps.length-1);
 const inSeg=p.marks.filter(k=>k[1]>=s.a&&k[2]<=s.b),count=t=>inSeg.filter(k=>k[0]===t&&(!onlyConfirmed||k[3])).length;
 const groups=Object.entries(SOURCES).map(([id,x])=>'<optgroup label="'+E(x.name)+'">'+data.filter(q=>q.src===id).map(q=>'<option value="'+q.id+'" '+(q.id===p.id?'selected':'')+'>'+E(q.title+' · '+q.titleEn)+'</option>').join('')+'</optgroup>').join('');
 return head+'<section class="card shadow-study lab"><label>Nagranie<select id="labPassage">'+groups+'</select></label>'+
 '<div class="shadow-mode" role="group" aria-label="Długość fragmentu">'+MODES.map(x=>'<button data-action="lab:mode:'+x[0]+'" aria-pressed="'+(m===x[0])+'"><strong>'+x[1]+'</strong><span>'+x[2]+'</span></button>').join('')+'</div>'+
 '<div class="lab-step"><button class="secondary" data-action="lab:step:-1" '+(s.n===0?'disabled':'')+' aria-label="Poprzedni fragment">‹</button><div><strong>Fragment '+(s.n+1)+' z '+s.total+'</strong><span>'+(s.to-s.from).toFixed(1).replace('.',',')+' s · '+(s.b-s.a+1)+' słów'+(done.includes(s.id)?' · ✓ przećwiczony':'')+'</span></div><button class="secondary" data-action="lab:step:1" '+(s.n===s.total-1?'disabled':'')+' aria-label="Następny fragment">›</button></div>'+
 '<div id="labMedia" class="lab-media '+(engine==='yt'||src.kind==='video'?'has-video':'')+'"></div>'+
 '<div class="lab-player"><div class="lab-row"><button id="labPlay" class="primary" data-action="lab:toggle">▶ Odtwórz</button><button class="secondary" data-action="lab:loop" aria-pressed="'+loop+'">↻ Pętla</button><button class="secondary" data-action="lab:gap" aria-pressed="'+gap+'" title="Po każdym odsłuchu cisza na Twoje powtórzenie">Pauza na powtórzenie</button><label class="lab-rate"><span>Tempo</span><select id="labRate" aria-label="Tempo odsłuchu">'+RATES.map(r=>'<option value="'+r+'" '+(r===rate?'selected':'')+'>'+String(r).replace('.',',')+'×</option>').join('')+'</select></label></div><div class="shadow-timeline"><span id="labBar"></span></div><div id="labStatus" class="shadow-playback" role="status">Gotowe do odsłuchu.</div></div>'+
 '<div id="labFallback" class="notice warning" hidden>Nagranie od wydawcy nie działa. <button class="secondary" data-action="lab:engine:yt">Użyj YouTube</button></div>'+
 '<div class="lab-filters" role="group" aria-label="Zaznaczone zjawiska">'+Object.entries(TYPES).map(([k,v])=>'<button class="f-'+k+'" data-action="lab:filter:'+k+'" aria-pressed="'+!hidden.has(k)+'" title="'+E(v[1])+'">'+E(v[0])+' <small>'+count(k)+'</small></button>').join('')+'</div>'+
 '<div class="lab-opts"><label class="check"><input type="checkbox" id="labConfirmed" '+(onlyConfirmed?'checked':'')+'> Tylko potwierdzone w nagraniu</label><label class="check"><input type="checkbox" id="labPL" '+(showPL?'checked':'')+'> Tłumaczenie</label></div>'+
 '<div class="lab-text" id="labText">'+Array.from({length:s.lb-s.la+1},(_,k)=>lineHTML(p,s.la+k)).join('')+'</div>'+
 '<p class="help lab-key"><span class="chip t-weak">pełne tło</span> potwierdzone w nagraniu · <span class="chip t-weak maybe">przerywana linia</span> przewidywane z reguł wymowy · <span class="w st">podkreślenie</span> akcent zdaniowy</p>'+
 '<details class="lab-method"><summary>Skąd wiadomo, co jest potwierdzone?</summary><p>Każde miejsce porównał z dźwiękiem model fonetyczny wytrenowany na ręcznie opisanym amerykańskim korpusie TIMIT. „Potwierdzone” oznacza, że wariant połączony był co najmniej 7 razy bardziej prawdopodobny od pełnego (przy linkingu ok. 150 razy). W próbie kontrolnej dla flappingu, form słabych i linkingu błędnych potwierdzeń było 0–3%; pozostałych zjawisk nie dało się tak sprawdzić. Akcent zdaniowy wynika z pomiaru wysokości tonu, głośności i długości. To analiza automatyczna, a nie opinia fonetyka. Miejsca, w których Harris mówi pełną formę, nie są zaznaczone.</p></details>'+
 '<div class="actions"><a class="button secondary" href="'+E(src.page)+'" target="_blank" rel="noopener">Strona źródłowa</a>'+app.button(engine==='yt'?'Wróć do nagrania wydawcy':'Odtwarzaj z YouTube','lab:engine:'+(engine==='yt'?'src':'yt'),'secondary')+'</div>'+(engine==='yt'?'<p class="help">W trybie YouTube napisy mogą rozmijać się z dźwiękiem o ok. 0,3 s.</p>':'')+'</section>'+
 '<div class="lab-side"><div id="labDetailBox">'+detail()+'</div>'+
 '<section class="card recording-studio lab-rec"><h2>Nagraj i porównaj</h2>'+(ps.length>1?'<p class="muted small">Azure ocenia do 30 s naraz, więc fragment jest podzielony na części.</p><div class="actions tight" role="group" aria-label="Część do nagrania">'+ps.map((x,i)=>'<button class="secondary" data-action="lab:part:'+i+'" aria-pressed="'+(i===partNo)+'">Część '+(i+1)+' · '+Math.round(x.to-x.from)+' s</button>').join('')+'</div>':'')+
 '<label>Tekst do oceny<textarea id="reference" maxlength="'+REF_MAX+'" rows="5">'+E(ps[partNo].text)+'</textarea></label>'+
 '<div class="actions">'+app.button('▶ Wzór','lab:model','secondary')+app.button('● Nagraj','record')+app.button('■ Zatrzymaj','recordStop','danger')+'</div><div class="actions">'+app.button('Mów razem z Harrisem (słuchawki)','lab:together','secondary')+'</div>'+
 '<p id="recStatus" class="small muted" role="status">Mikrofon wyłączony.</p><audio id="myAudio" controls hidden></audio><div class="actions">'+app.button('Oceń w Azure','assess')+app.button('Wzór, potem ja','lab:compare','secondary')+'</div><div id="score"></div>'+
 '<hr><div class="actions">'+app.button(done.includes(s.id)?'✓ Przećwiczone':'Oznacz jako przećwiczone','lab:done','soft')+app.button('Rozmowa AI o tym temacie','lab:talk','secondary')+'</div><p class="help">Do rozmowy trafią zapisane frazy i trudne słowa z oceny Azure.</p></section></div>';
}
function mount(){
 if(!data){const i=$('labCode');if(i)i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();unlock()}};return}
 const p=P(),src=SOURCES[p.src];if(engine==='src'){$('labMedia').append(mediaEl(src));if(src.mp3)clip(p).catch(()=>{})}
 else $('labMedia').innerHTML='<p class="muted small">Film załaduje się po naciśnięciu odtwarzania.</p>';
 $('labPassage').onchange=e=>{reset();Object.assign(st(),{p:e.target.value,seg:0});app.save();app.refresh()};
 $('labRate').onchange=e=>{rate=Number(e.target.value);try{run?.eng?.rate(rate)}catch{}};
 $('labConfirmed').onchange=e=>{onlyConfirmed=e.target.checked;soft()};
 $('labPL').onchange=e=>{showPL=e.target.checked;soft()};
}
function reset(){app.stopAll();open=null;partNo=0;if(engine==='yt'){try{yt?.player.destroy()}catch{}yt=null}}
/* redraw text only, playback keeps going */
function soft(){const s=seg();$('labText').innerHTML=Array.from({length:s.lb-s.la+1},(_,k)=>lineHTML(s.p,s.la+k)).join('');lastWord=-1;const inSeg=s.p.marks.filter(k=>k[1]>=s.a&&k[2]<=s.b);for(const k of Object.keys(TYPES)){const b=document.querySelector('.f-'+k);b.setAttribute('aria-pressed',!hidden.has(k));b.querySelector('small').textContent=inSeg.filter(m=>m[0]===k&&(!onlyConfirmed||m[3])).length}showDetail()}
function showDetail(){const box=$('labDetailBox');if(box)box.innerHTML=detail();document.querySelectorAll('.lab-text .sel').forEach(e=>e.classList.remove('sel'));if(open)for(let i=open[0];i<=open[1];i++)document.querySelector('.w[data-w="'+i+'"]')?.classList.add('sel');document.body.classList.toggle('lab-open',!!open&&!!data);
 const d=$('labDetail'),w=open&&document.querySelector('.w[data-w="'+open[1]+'"]');if(d&&w&&getComputedStyle(d).position==='fixed'){d.scrollTop=0;const gapY=w.getBoundingClientRect().bottom+14-d.getBoundingClientRect().top;if(gapY>0)scrollBy({top:gapY,behavior:'instant'})}}
async function unlock(){const code=$('labCode')?.value||'';if(!code.trim()){loadError='Wpisz kod.';app.refresh();return}loading=load(code);const btn=document.querySelector('[data-action="lab:unlock"]');if(btn)btn.disabled=true;const ok=await loading;loading=null;app.refresh();if(ok)app.toast('Materiały odblokowane na tym urządzeniu.')}
function context(term){if(!data)return '';const s=seg(),t=String(term).toLowerCase();for(let l=s.la;l<=s.lb;l++){const [a,b]=s.p.lines[l],x=refText(s.p,a,b);if(x.toLowerCase().split(/[^a-z']+/).includes(t))return x}return ''}
/* Azure word scores → colours in the transcript */
function onScore(words){
 if(!data||st().tab==='other')return;const s=seg(),p=s.p,ref=$('reference')?.value||'',n=x=>x.toLowerCase().replace(/’/g,"'").replace(/[^a-z0-9']/g,'');
 const target=ref.split(/\s+/).map(n).filter(Boolean),all=p.words.map(w=>n(w[0]));let at=-1;
 const near=[parts(s)[partNo]?.a??s.a,s.a];for(const start of [...near,...Array.from({length:s.b-s.a+1},(_,i)=>s.a+i)])if(target.slice(0,6).every((w,k)=>all[start+k]===w)){at=start;break}
 if(at<0)return;const map=scores[p.id]={...scores[p.id]};let i=at;
 for(const w of words){const q=w.PronunciationAssessment||w.pronunciationAssessment||w,sc=Number(q.AccuracyScore??q.accuracyScore),er=q.ErrorType||q.errorType;if(er==='Insertion')continue;const x=n(String(w.Word||w.word||''));for(let k=i;k<Math.min(i+4,all.length);k++)if(all[k]===x){map[k]=er==='Omission'?0:sc;i=k+1;break}}
 soft();
}
async function action(arg,btn){
 const [cmd,...r]=arg.split(':');
 if(cmd==='tab'){reset();st().tab=r[0]==='other'?'other':'harris';app.save();app.refresh();showDetail();return}
 if(cmd==='unlock')return unlock();
 if(!data)return;const s=seg(),p=s.p;
 switch(cmd){
 case 'mode':{const w=s.a;reset();st().mode=r[0];st().seg=Math.max(0,segments(p,r[0]).findIndex(([,lb])=>p.lines[lb][1]>=w));app.save();app.refresh();showDetail();break}
 case 'step':reset();st().seg=s.n+Number(r[0]);app.save();app.refresh();showDetail();break;
 case 'toggle':if(run)stop();else await play(s.a,s.b);break;
 case 'loop':loop=!loop;btn.setAttribute('aria-pressed',loop);if(!loop&&gap){gap=false;document.querySelector('[data-action="lab:gap"]').setAttribute('aria-pressed',false)}if(run||loop)await play(s.a,s.b);break;
 case 'gap':gap=!gap;btn.setAttribute('aria-pressed',gap);if(gap){loop=true;document.querySelector('[data-action="lab:loop"]').setAttribute('aria-pressed',true);await play(s.a,s.b)}break;
 case 'line':{const [a,b]=p.lines[r[0]];await play(a,b,{label:'Wers'});break}
 case 'from':await play(Number(r[0]),s.b,{once:true});break;
 case 'open':open=[Number(r[0]),Number(r[1])];showDetail();await playPhrase(p,...open,{once:true});break;
 case 'close':open=null;showDetail();break;
 case 'phrase':{await playPhrase(p,Number(r[0]),Number(r[1]),{loop:r[2]==='loop',once:r[2]==='once',...(r[2]==='slow'?{rate:.65,loop:false}:{})});break}
 case 'filter':hidden.has(r[0])?hidden.delete(r[0]):hidden.add(r[0]);soft();break;
 case 'engine':{const e=r[0];reset();engine=e==='yt'?'yt':'src';app.refresh();showDetail();break}
 case 'card':{const m=p.marks[r[0]];if(!m)break;const en=clean(textOf(p,m[1],m[2]).replace(/ –|[“”]/g,'')).replace(/’/g,"'"),line=p.lines.find(l=>l[0]<=m[1]&&l[1]>=m[1]);app.addCard(en,'['+m[5]+'] '+TYPES[m[0]][0]+'. '+m[7],refText(p,line[0],line[1]),'pronunciation','Sam Harris · '+p.title);app.save();btn.textContent='✓ W powtórkach';app.toast('Fraza wróci w powtórkach i w rozmowie AI.');break}
 case 'addLine':{const [a,b,pl]=p.lines[r[0]];app.addCard(refText(p,a,b).replace(/[,\s]+$/,''),pl,refText(p,a,b),'word','Sam Harris · '+p.title);app.save();btn.textContent='✓';app.toast('Wers dodany do słownika.');break}
 case 'ref':{const t=refText(p,Number(r[0]),Number(r[1]));$('reference').value=t;open=null;showDetail();$('reference').scrollIntoView({block:'center',behavior:'smooth'});app.toast('Nagraj frazę i naciśnij „Oceń w Azure”.');break}
 case 'part':partNo=Number(r[0]);$('reference').value=parts(s)[partNo].text;btn.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===btn));break;
 case 'model':{const x=parts(s)[partNo];await play(x.a,x.b,{once:true,label:'Wzór'});break}
 case 'together':{const x=parts(s)[partNo];$('reference').value=x.text;await app.startRec();if(!app.isRecording())break;await play(x.a,x.b,{once:true,label:'Mów razem',onEnd:()=>setTimeout(app.stopRec,600)});break}
 case 'compare':{const a=$('myAudio');if(a.hidden){app.toast('Najpierw się nagraj.');break}const x=parts(s)[partNo];await play(x.a,x.b,{once:true,label:'Wzór',onEnd:()=>{status('Teraz Twoje nagranie.');a.currentTime=0;a.play().catch(()=>app.toast('Naciśnij odtwarzanie przy swoim nagraniu.'))}});break}
 case 'done':if(!app.S.shadowDone.includes(s.id)){app.S.shadowDone.push(s.id);app.event('shadow')}btn.textContent='✓ Przećwiczone';app.toast('Ćwiczenie zapisane.');break;
 case 'talk':app.S.topic=SOURCES[p.src].topic;app.save();app.nav('speak');break;
 }
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open&&data){open=null;showDetail();return}if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('[role=button][data-action^="lab:"]')){e.preventDefault();e.target.click()}});
return {init(a){app=a},topics:Object.values(SOURCES).map(s=>s.topic),active:()=>st().tab!=='other',view,tabs,mount,stop:halt,leave(){halt();open=null;if(yt){try{yt.player.destroy()}catch{}yt=null}document.body.classList.remove('lab-open')},action,onScore,context,
 debug:{parts:()=>parts(),seg:()=>seg(),data:()=>data,media:()=>els[elKey(SOURCES[P().src])],base:()=>clips.get(P().id)?.ready?.base??.05,span}};
})();
