// Run from a trusted checkout in a private GitHub Codespace. Never publish port 8787.
import http from 'node:http';
import {randomBytes} from 'node:crypto';
const {CODESPACE_NAME:name,GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:domain='app.github.dev',OPENAI_API_KEY:key}=process.env;
const local=process.argv.includes('--local');
if(local&&!key)throw Error('Brak klucza OpenAI. Uruchom Start.command.');
if(!local&&(!name||!key))throw Error('Ustaw OPENAI_API_KEY w sekretach Codespaces, następnie uruchom ponownie Codespace.');
const origin=local?'http://127.0.0.1:8787':'https://'+name+'-8787.'+domain;
const site='https://lzyla.github.io';
let health='Sprawdzam dostęp do modelu…';
async function check(){
 try{
  const result=await fetch('https://api.openai.com/v1/models/gpt-live-1.2',{headers:{Authorization:'Bearer '+key},redirect:'error',signal:AbortSignal.timeout(10000)});
  health=result.ok?'GPT-Live-1.2 widoczny na liście modeli OpenAI.':'Sprawdzenie modelu zwróciło HTTP '+result.status+'. Sprawdź uprawnienia projektu OpenAI.';
 }catch{health='Nie udało się sprawdzić modelu.'}
}
check();
const tokens=new Map();
let busy=false,last=0;
function page(nonce){
 return `<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Academic English · OpenAI</title>
<style nonce="${nonce}">body{font:18px/1.5 system-ui;color:#eef4ff;background:#101826;max-width:28rem;margin:10vh auto;padding:24px}button{padding:14px;background:#a5c8ff;border:0;border-radius:12px;font:inherit;margin:4px}</style>
<h2>Academic English · GPT-Live-1.2</h2><p>${health}</p><p id="status">Połączenie z GitHub Pages… Otwórz tę kartę z zakładki Debata.</p>
<button id="approve" hidden>Rozpocznij płatną rozmowę</button><button id="cancel">Anuluj</button>
<script nonce="${nonce}">
const app='${site}', target=window.opener, statusBox=document.querySelector('#status'),yes=document.querySelector('#approve');
function send(type,extra={}){target?.postMessage({type,...extra},app)}
let pending;
document.querySelector('#cancel').onclick=()=>{send('cancel');window.close()};
window.onmessage=e=>{
 if(!target||e.source!==target||e.origin!==app||e.data?.type!=='offer'||pending)return;
 pending=e.data;statusBox.textContent='Audio i wybrany materiał trafią do OpenAI. Limit aplikacji: '+Number(pending.minutes)+' min. Cena aktywnego audio: 0,05 USD/min. Potwierdź tylko własną próbę.';yes.hidden=false
};
yes.onclick=async()=>{
 if(!pending||yes.disabled)return;
 yes.disabled=true;statusBox.textContent='Łączenie…';
 try{
 const res=await fetch('/api/debate',{method:'POST',headers:{'Content-Type':'application/json','X-Session-Token':'${nonce}'},body:JSON.stringify(pending)});
 if(!res.ok){send('failed',{status:res.status});statusBox.textContent='Błąd połączenia '+res.status+'. Wróć do aplikacji.';return}
 send('answer',{sdp:await res.text()});statusBox.textContent='Wróć do aplikacji, aby rozmawiać.';
 }catch{send('failed');statusBox.textContent='Nie udało się połączyć.'}
};
send('ready');
</script></html>`
}
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Content-Type-Options','nosniff');
 const finish=(status,body='',type='text/plain')=>{res.writeHead(status,{'Content-Type':type+'; charset=utf-8'});res.end(body)};
 if(local&&req.headers.host!=='127.0.0.1:8787')return finish(403);
 if(req.method==='GET'&&req.url==='/'){
  const nonce=randomBytes(24).toString('hex');
  for(const [t,exp] of tokens)if(exp<Date.now()||tokens.size>=50)tokens.delete(t);
  tokens.set(nonce,Date.now()+120000);
  res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'nonce-"+nonce+"'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'");
  return finish(200,page(nonce),'text/html')
 }
 if(req.method!=='POST'||req.url!=='/api/debate')return finish(404);
 const t=req.headers['x-session-token'];
 if(req.headers.origin!==origin||!(tokens.get(t)>Date.now())||req.headers['content-type']!=='application/json')return finish(403);
 tokens.delete(t);
 if(busy||Date.now()-last<5000)return finish(429);
 let data;
 try{let raw='';req.setEncoding('utf8');for await(const chunk of req){raw+=chunk;if(raw.length>64000)return finish(413)}data=JSON.parse(raw)}catch{return finish(400)}
 const {sdp,instructions}=data||{};
 if(typeof sdp!=='string'||!sdp.startsWith('v=0')||!/^m=audio /m.test(sdp)||/^m=video /m.test(sdp)||typeof instructions!=='string'||instructions.length>8000)return finish(400);
 busy=true;last=Date.now();
 try{
  const r=await fetch('https://api.openai.com/v1/live/sessions',{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({session:{model:'gpt-live-1.2',instructions,delegation:{type:'client'}},transport:{type:'webrtc',sdp}}),signal:AbortSignal.timeout(20000)});
  if(!r.ok)return finish(r.status);
  const answer=(await r.json()).transport?.sdp;
  if(typeof answer!=='string')return finish(502);
  finish(200,answer,'application/sdp')
 }catch{finish(502)}finally{busy=false}
}).listen(8787,'127.0.0.1',()=>console.log(local?'Gotowe. W Debacie wybierz OpenAI API na tym komputerze. Zakończ przez Ctrl+C.':'Prywatny port 8787. Adres do pola GitHub Codespaces w zakładce Debata: '+origin));
