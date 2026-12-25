'use strict';
// Preserve bookmarked sections while retiring version parameters from page URLs.
if(location.protocol==='https:' || location.protocol==='http:'){
 const url=new URL(location.href);
 url.pathname=url.pathname.replace(/\/index\.html$/, '/');
 url.searchParams.delete('v');
 if(url.hash==='#home')url.hash='';
 if(url.href!==location.href)history.replaceState(history.state,'',url.href);
}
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
 .filter(e=>!q||norm([e.id,e.label,preview(e),e.gloss,e.explanation,e.type==='concept'?e.caseSearch:'',e.author_credit,e.period,e.group,e.context,e.article_id?records.get(e.article_id).markdown:'',e.type==='philosopher'?[(window.contributions[e.id]||[]).slice(0,3).join(' '),window.AtlasAcademy?.biographySearch(e.id)||''].join(' '):''].join(' ')).includes(q));
}
const logicEntries={
 "41": [
  "Zdanie w sensie logicznym to taka wypowiedź oznajmująca, która po ustaleniu znaczenia słów i okoliczności wypowiedzenia stwierdza, że coś ma się w określony sposób. Można wtedy sensownie zapytać, czy to, co powiedziano, jest prawdziwe, czy fałszywe.",
  "Wyobraź sobie, że stoisz z przyjacielem na brzegu i patrzysz na odległą wyspę. Słyszysz trzy wypowiedzi.~**„Na tej wyspie żyją lisy”.** Rozmówca przypisuje wyspie konkretną cechę. Może się mylić. Można szukać śladów zwierząt, badać zdjęcia lub rozmawiać z mieszkańcami. Mamy tu zdanie w sensie logicznym.~**„Czy na tej wyspie żyją lisy?”** Rozmówca oczekuje odpowiedzi. Słowo „tak” odniesie się do treści, o którą zapytał. Samego pytania nie nazwiemy z tego powodu prawdziwym.~**„Sprawdź, czy na tej wyspie żyją lisy!”** Taką prośbę można spełnić lub zignorować. Można też ocenić, czy jest rozsądna. Prawdziwy lub fałszywy będzie dopiero wynik poszukiwań sformułowany jako twierdzenie.",
  "Wszystkie trzy wypowiedzi są poprawnymi zdaniami polszczyzny. W klasycznej analizie logicznej pierwsze z nich może bezpośrednio wystąpić jako przesłanka. Zestawmy je z twierdzeniem „Jeśli na wyspie żyją lisy, to żyją tam ssaki”. Otrzymamy wniosek, że na wyspie żyją ssaki. Pozostawiając zamiast pierwszej przesłanki samo pytanie o lisy, utracilibyśmy podstawę do takiego wniosku.~Na wyspie mogą żyć lisy, choć nikt jeszcze tego nie sprawdził. Klasyczna zasada dwuwartościowości mówi o wartości twierdzenia. Stan naszej wiedzy opisuje inna wypowiedź, na przykład „Nie wiemy, czy na wyspie żyją lisy”. To ostatnie zdanie również może być prawdziwe albo fałszywe. Badacze mogli przecież już opublikować wyniki obserwacji.~Wypowiedź „Jestem tutaj od wczoraj” nie wskazuje sama przez się osoby, miejsca i dnia. Kiedy znamy te okoliczności, potrafimy ustalić, jakie twierdzenie wygłosił rozmówca. Ten sam ciąg słów wypowiedziany przez drugą osobę może wyrażać inną treść. Dlatego filozofowie rozróżniają wyrażenie językowe, konkretne użycie tego wyrażenia i wyrażony sąd.~W logice pierwszego rzędu istnieje dokładne kryterium składniowe. Zdaniem jest formuła, która nie ma wolnych wystąpień zmiennych. Załóżmy, że badamy liczby naturalne. W zapisie **x > 3** wynik zależy jeszcze od tego, co przypiszemy literze x. Dla 5 nierówność jest prawdziwa, dla 2 fałszywa.~Możemy wpisać konkretną liczbę i otrzymać **5 > 3**. Możemy też napisać **∃x (x > 3)**, czyli „Istnieje liczba większa od 3”, albo **∀x (x > 3)**, czyli „Każda liczba jest większa od 3”. Wszystkie trzy napisy są zdaniami. Ostatnie jest fałszywe, co pokazuje już liczba 2. Żadna zmienna nie czeka w tych zdaniach na przypisanie z zewnątrz.~Rozważ teraz okrzyk „Ale tu zimno!”. W zależności od sytuacji może służyć wyrażeniu dyskomfortu, stwierdzeniu czegoś o temperaturze albo pośredniej prośbie o zamknięcie okna. Sam wykrzyknik nie przesądza, czy da się wyodrębnić treść podlegającą ocenie. W analizie argumentu trzeba ustalić, do jakiego twierdzenia mówiący faktycznie się zobowiązuje.",
  "Które wypowiedzi mogą być zdaniami w sensie logicznym? „Otwórz okno”, „Okno jest otwarte”, „Nie wiem, czy okno jest otwarte” oraz „x jest otwarte”.",
  "Druga i trzecia. Druga opisuje okno, a trzecia stan wiedzy osoby mówiącej. Mogą być prawdziwe jednocześnie, gdy okno jest otwarte, a mówiący o tym nie wie. Pierwsza wypowiedź jest poleceniem. Ostatni zapis, jeśli x to zmienna wolna, jest formułą otwartą. Można ją domknąć, wskazując przedmiot albo wiążąc zmienną kwantyfikatorem.",
  "42,43,59,60,329,370"
 ],
 "42": [
  "Gdy dwie osoby mówią różnymi językami, mogą mimo to zgodzić się co do tego, jak się rzeczy mają. Słowo „sąd” często oznacza właśnie treść, którą obie uznają za prawdziwą.",
  "Polskie „Śnieg jest biały” i angielskie „Snow is white” składają się z różnych słów. Przy zwykłym rozumieniu obu zdań mówią to samo o śniegu. Możemy zanegować tę treść, wątpić w nią albo uczynić ją przesłanką argumentu. To wyjaśnia, dlaczego w analizie rozumowania warto wyjść poza kształt napisu.",
  "W historii filozofii „sąd” bywa też nazwą czynności stwierdzania. Ktoś może rozważać myśl o istnieniu życia na innej planecie, a zarazem powstrzymać się od wydania sądu w tym drugim sensie. Dobrze więc sprawdzić, czy autor mówi o treści, czy o czyimś akcie uznania jej za prawdziwą.",
  "Czy dwie osoby mówiące „Jestem zmęczony” stwierdzają to samo?",
  "Używają tych samych słów, lecz każda mówi o sobie. Osoba mówiąca współwyznacza treść.",
  "41,329,360"
 ],
 "43": [
  "Wartość logiczna mówi, jak wypada ocena zdania przy ustalonej interpretacji. W logice klasycznej mamy dwie możliwości, prawdę i fałsz.",
  "Zdania „Siedem jest liczbą pierwszą” i „Bałtyk jest morzem” mają tę samą wartość. Z tego, że oba są prawdziwe, nie dowiemy się jeszcze, czego dotyczą, jak je uzasadniono ani czy łączy je wspólny temat.",
  "Ta oszczędność jest przydatna. Aby ocenić klasyczną koniunkcję dwóch zdań, wystarczy znać ich wartości. Jeśli oba są prawdziwe, całość jest prawdziwa. Przy wypowiedzi „Ewa wie, że p” sama prawdziwość p nie wystarczy. Ewa może przecież nigdy nie zetknąć się z danym faktem.",
  "Czy zdanie, któremu ufam w 70%, jest w 70% prawdziwe?",
  "Stopień przekonania opisuje twoją pewność. W klasycznym rachunku nie pojawia się przez to trzecia wartość logiczna.",
  "370,152,45"
 ],
 "44": [
  "Negacja zdania p, zapisywana ¬p, jest prawdziwa, gdy p jest fałszywe, i fałszywa, gdy p jest prawdziwe. Trudność często polega na ustaleniu, co dokładnie obejmuje słowo „nie”.",
  "Wyobraź sobie salę, w której osiem osób siedzi, a dwie stoją. Ktoś mówi „Wszyscy siedzą”. Aby temu zaprzeczyć, wystarczy wskazać jedną osobę, która nie siedzi. Zdanie „Nikt nie siedzi” byłoby tu równie fałszywe jak pierwsza wypowiedź.",
  "Negując zdanie ogólne, otrzymujemy więc zdanie o istnieniu wyjątku. Klasycznie ¬∀x P(x) jest równoważne ∃x ¬P(x). Odwrotnie, zaprzeczenie temu, że istnieje choć jeden obiekt o danej własności, wymaga wykluczenia jej u wszystkich.",
  "Jak zanegować „Ola zna angielski i włoski”?",
  "„Ola nie zna angielskiego lub nie zna włoskiego”. Dopuszczamy także możliwość, że nie zna żadnego z tych języków.",
  "64,57,58"
 ],
 "45": [
  "Koniunkcja łączy dwa zdania i wymaga prawdziwości obu naraz. Zapis p ∧ q czytamy „p i q”.",
  "Katalog zwraca książki spełniające dwa kryteria. Książka ma być dostępna w czytelni i mieć polskie wydanie. Polskie wydanie, którego nie ma w czytelni, odpada już przy sprawdzeniu dostępności. Każdy warunek sprawdzamy dla tego samego tytułu.",
  "W logice klasycznej p ∧ q i q ∧ p są prawdziwe dokładnie w tych samych przypadkach. Potoczne „i” potrafi dodatkowo wskazywać następstwo zdarzeń. „Włożył buty i zawiązał sznurowadła” sugeruje kolejność, której sama koniunkcja nie zapisuje. Jeśli kolejność jest ważna, trzeba ją opisać osobno.",
  "Czy z „Istnieje polskie wydanie i istnieje tanie wydanie” wynika, że jest tanie polskie wydanie?",
  "Nie. Każdy warunek może spełniać inne wydanie. Wniosek wymaga jednego egzemplarza lub wydania o obu cechach.",
  "46,47,58"
 ],
 "46": [
  "Alternatywa nierozłączna p ∨ q wymaga, aby przynajmniej jedno z dwóch zdań było prawdziwe. Dopuszcza również prawdziwość obu.",
  "Bibliotekarz wyszukuje osoby, które wypożyczyły tom poezji lub powieść. Do listy trafiają czytelnicy samej poezji, samej prozy powieściowej i obu rodzajów książek. Poza listą zostają ci, którzy nie wypożyczyli ani jednego, ani drugiego.",
  "W mowie codziennej o wyłączności często rozstrzyga sytuacja. Zaproszenie na kawę lub herbatę może sugerować wybór jednego napoju, lecz dopiero zastrzeżenie „tylko jeden” jednoznacznie wyklucza oba. W analizie argumentu to rozróżnienie decyduje o tym, co wolno wywnioskować.",
  "Wiesz, że p ∨ q jest prawdziwe, a następnie dowiadujesz się, że p jest prawdziwe. Jaką wartość ma q?",
  "Dane tego nie rozstrzygają. Gdyby p okazało się fałszywe, prawdziwość q byłaby konieczna do zachowania prawdziwości całości.",
  "47,45,44"
 ],
 "47": [
  "Alternatywa rozłączna p ⊕ q mówi, że zachodzi dokładnie jedna z dwóch możliwości. Prawdziwość obu wyklucza ją tak samo jak fałszywość obu.",
  "W konkursie można zgłosić pracę do jednej z dwóch kategorii, prozy albo poezji. Puste zgłoszenie nie spełnia wymogu wyboru. Dwa zaznaczenia naruszają wymóg wyłączności. Właśnie połączenie tych wymogów oddaje formuła (p ∨ q) ∧ ¬(p ∧ q).",
  "Zwróć uwagę, że zakaz zaznaczania obu pól to tylko połowa reguły. Pozwalałby również nie zaznaczyć żadnego. Rozumowanie o wyłączności wymaga ustalenia, czy lista możliwości jest wyczerpująca i czy wybór w ogóle jest obowiązkowy.",
  "Czy „możesz wybrać najwyżej jeden warsztat” znaczy dokładnie to samo?",
  "Nie. „Najwyżej jeden” pozwala zrezygnować z obu warsztatów. Alternatywa rozłączna dwóch zdań wymaga jednego prawdziwego.",
  "46,49,143"
 ],
 "48": [
  "Implikacja materialna to sposób odczytania zdania „jeżeli p, to q”, w którym wykluczamy jeden układ zdarzeń. Nie może być tak, że p zachodzi, a q nie zachodzi. Zapisujemy to jako p → q.",
  "Wyobraź sobie cztery koperty. Na każdej może być gwiazdka, a w środku może znajdować się fotografia. Ktoś twierdzi, że **jeżeli koperta ma gwiazdkę, to zawiera fotografię**. Którą kopertę trzeba mu pokazać, żeby wykazać, że się myli?~Litera **p** oznacza zdanie „Ta koperta ma gwiazdkę”. To poprzednik, czyli część po „jeżeli”. Litera **q** oznacza zdanie „Ta koperta zawiera fotografię”. To następnik, czyli część po „to”. Koperta z gwiazdką i bez fotografii obala twierdzenie. Sprawdź pozostałe możliwości w tabeli.",
  "Najwięcej wątpliwości budzą dwie koperty bez gwiazdki. Dlaczego w obu przypadkach logika przypisuje implikacji prawdę? W naszym odczytaniu warunek mówi wyłącznie, jakiej kombinacji trzeba uniknąć. Żadna koperta bez gwiazdki nie może być kopertą z gwiazdką i bez zdjęcia. Dlatego w obu przypadkach warunek jest spełniony. Nazywa się to **prawdziwością pustą**.~Można to zapisać na trzy równoważne sposoby. Zapis **p → q** mówi to samo co **¬(p ∧ ¬q)**, czyli „nie zachodzi zarazem p i brak q”. Na mocy prawa de Morgana jest to **¬p ∨ q**, czyli „brak gwiazdki lub obecność fotografii”, przy czym dopuszczamy oba naraz.~Wyobraź sobie teraz pudełko zawierające wyłącznie koperty bez gwiazdek. Zdanie „Każda koperta z gwiazdką zawiera zdjęcie” jest w tym pudełku prawdziwe. Oględziny nie dały jednak żadnego przykładu koperty z gwiazdką. To istotna różnica między spełnieniem warunku a zebraniem świadectw na rzecz hipotezy o sposobie pakowania przesyłek.~W jakim sensie implikacja jest „materialna”? O jej wartości rozstrzygają wyłącznie wartości logiczne obu zdań składowych. Nie trzeba ustalać związku przyczynowego, czasowego ani tematycznego. Dlatego zdanie „Jeżeli 7 jest parzyste, to Rzym leży w Japonii” jest w tym rachunku prawdziwe. W rozmowie brzmiałoby osobliwie, bo od rozmówcy oczekujemy zwykle również wskazania związku między sprawami.~Gwiazdka stanowi tu **warunek wystarczający** obecności zdjęcia, a zdjęcie jest **warunkiem koniecznym** oznaczenia zgodnego z regułą. Z p → q oraz p wolno wyprowadzić q. Gdy zdjęcia brak, można przy założeniu prawdziwości reguły wykluczyć gwiazdkę. To rozumowanie korzysta z kontrapozycji ¬q → ¬p.~Odwrotny kierunek, q → p, wymaga dodatkowego założenia. Koperta ze zdjęciem bez gwiazdki stanowi kontrprzykład dla odwróconej reguły. Gdyby obie reguły miały obowiązywać jednocześnie, otrzymalibyśmy równoważność p ↔ q.~Można też zapytać, czy z samego zdania o gwiazdce logicznie wynika zdanie o fotografii. Symbole **p ⊨ q** wyrażają znacznie silniejsze wymaganie. We wszystkich dopuszczalnych interpretacjach, w których p jest prawdziwe, prawdziwe musi być też q. Dla niezależnych liter p i q warunek ten zawodzi. Wystarczy dopuścić gwiazdkę bez zdjęcia. Prawdziwość p → q dla jednej oglądanej koperty nie ustanawia takiej relacji.",
  "Na stole leżą cztery karty. Widać na nich A, B, 4 i 7. Na jednej stronie każdej karty jest litera, na drugiej liczba. Które trzeba odwrócić, aby sprawdzić regułę „Jeżeli z jednej strony jest samogłoska, to z drugiej jest liczba parzysta”?",
  "Odwróć A i 7. Za A może kryć się liczba nieparzysta, a za 7 samogłoska. Oba układy obaliłyby regułę. B nie jest samogłoską, a przy 4 warunek jest spełniony niezależnie od litery. Odwrócenie 4 zamiast 7 to częsty skutek czytania reguły także w przeciwnym kierunku.",
  "11,12,49,50,97"
 ],
 "49": [
  "Równoważność materialna p ↔ q jest prawdziwa wtedy, gdy oba zdania mają tę samą wartość logiczną. Pod jednym symbolem kryje się para warunków p → q oraz q → p.",
  "„Na wyświetlaczu świeci kropka wtedy i tylko wtedy, gdy mikrofon jest włączony”. Mikrofon włączony przy zgaszonej kropce podważa jeden kierunek zależności. Świecąca kropka przy wyłączonym mikrofonie podważa drugi. Kiedy urządzenie jest wyłączone i kropka gaśnie, oba kierunki pozostają spełnione.",
  "Jeżeli dwa zdania są dziś prawdziwe, ich równoważność materialna jest dziś prawdziwa nawet przy zupełnie różnych treściach. Aby twierdzić, że formuły są logicznie równoważne, trzeba wykazać zgodność wartości przy każdym dopuszczalnym wartościowaniu.",
  "Czy zdanie „Kropka świeci tylko wtedy, gdy mikrofon działa” wyklucza awarię lampki przy działającym mikrofonie?",
  "Nie. Jeśli kropka się nie świeci, podany warunek pozostaje prawdziwy. Do wykluczenia awarii potrzebny jest również kierunek od działania mikrofonu do świecenia kropki.",
  "48,47,51"
 ],
 "50": [
  "Wniosek wynika logicznie z przesłanek, jeśli nie istnieje dopuszczalna interpretacja, w której wszystkie przesłanki są prawdziwe, a wniosek fałszywy. Symbol ⊨ czytamy tu „pociąga logicznie”.",
  "Rozważ „Każdy dąb jest drzewem” oraz „W ogrodzie rośnie dąb”. Gdyby oba zdania były prawdziwe, a w ogrodzie nie rosło żadne drzewo, ten sam dąb musiałby być i nie być drzewem. Pokazaliśmy w ten sposób, dlaczego nie sposób obalić wniosku przy zachowaniu obu przesłanek.",
  "Zmieńmy drugą przesłankę na „W ogrodzie rośnie drzewo”. W ogrodzie może rosnąć wyłącznie sosna. Znaleźliśmy kontrmodel dla próby wyprowadzenia obecności dębu. Jeden taki model wystarczy, nawet jeśli we wszystkich znanych nam ogrodach rosną dęby.",
  "Czy z p wynika q tylko dlatego, że oba zdania są teraz prawdziwe?",
  "Nie. Ich wspólna prawdziwość opisuje jedną sytuację. Dla wynikania liczą się wszystkie sytuacje dopuszczone przez semantykę.",
  "48,131,70"
 ],
 "51": [
  "Tautologia jest formułą rachunku zdań prawdziwą przy każdym przypisaniu wartości jej literom. O wyniku przesądza budowa formuły.",
  "Weźmy (p ∧ q) → p. Aby obalić implikację, trzeba uczynić jej poprzednik prawdziwym, a następnik fałszywym. Pierwsze zadanie zmusza nas do uznania obu składników koniunkcji za prawdziwe. Drugie wymaga fałszywości p. Nie da się spełnić obu żądań naraz.",
  "Dlatego można rozpoznać tautologię bez ustalania, jakie zdania podstawiono za litery. Potoczne słowo „tautologia” bywa zarzutem jałowego powtórzenia. W logice nawet bardzo złożona i nieoczywista formuła może mieć tę własność.",
  "Czy p → q jest tautologią, jeśli w naszej sytuacji q jest prawdziwe?",
  "Nie. Przy innym wartościowaniu p może być prawdziwe, a q fałszywe. Tautologią jest natomiast q → (p → q).",
  "52,53,81"
 ],
 "52": [
  "Sprzeczność pojawia się, gdy przyjętych twierdzeń nie da się jednocześnie utrzymać w tej samej interpretacji. Pojedynczą formułę fałszywą przy każdym wartościowaniu nazywamy kontrtautologią w rachunku zdań.",
  "„Każde okno jest zamknięte” oraz „Przynajmniej jedno okno nie jest zamknięte” nie mogą być razem prawdziwe, jeśli dotyczą tego samego budynku, chwili i sensu zamknięcia. Przy różnych budynkach pozorna sprzeczność znika.",
  "W klasycznym ujęciu warto odróżniać sprzeczność od zwykłego fałszu. „W pokoju jest fotel” może okazać się fałszywe po zajrzeniu do pokoju. „W pokoju jest fotel i nie ma w nim żadnego fotela” odrzucimy już na podstawie samej struktury zdania.",
  "Czy „Wszyscy śpią” i „Nikt nie śpi” są dokładnymi negacjami w grupie trzech osób?",
  "Nie. Gdy śpi tylko jedna osoba, oba zdania są fałszywe. Negacją pierwszego jest „Ktoś nie śpi”.",
  "44,53,72"
 ],
 "53": [
  "Formuła jest spełnialna, jeśli istnieje przynajmniej jedna interpretacja i w razie potrzeby przypisanie wartości zmiennym, przy których staje się prawdziwa. Dla zbioru formuł szukamy jednego wspólnego rozwiązania.",
  "Chcemy jednocześnie spełnić p ∨ q oraz ¬p. Drugi warunek ustala fałszywość p. Pozostaje wybrać prawdę dla q. To wystarcza do wykazania spełnialności całego zestawu bez badania pozostałych przypisań.",
  "Pytanie o spełnialność pozwala również badać argumenty. Do przesłanek dołącz zaprzeczenie wniosku. Gdy taki zestaw jest spełnialny, dostajesz sytuację, w której przesłanki zachodzą, a wniosek zawodzi. Tak właśnie działa kontrmodel.",
  "Czy z osobnej spełnialności każdego warunku wynika ich wspólna spełnialność?",
  "Nie. Zarówno p, jak i ¬p można spełnić oddzielnie. W klasycznym rachunku wymagają przeciwnych wartości tej samej litery.",
  "54,51,131"
 ],
 "54": [
  "Model teorii to struktura, w której wszystkie zdania tej teorii są prawdziwe. Żeby ją zbudować, wybieramy obiekty i ustalamy, co oznaczają symbole używane w zdaniach.",
  "Niech teoria mówi, że każdy kogoś lubi i nikt nie lubi siebie. Wystarczą dwie osoby. Ala lubi Olę, Ola lubi Alę, a innych par w naszej relacji nie ma. Obie zasady są spełnione. W świecie jednoosobowym tych samych zdań spełnić się nie da.",
  "Dwa zdania nie narzucają jednak dokładnie dwóch osób. Trzy osoby lubiące się w cyklu również spełnią teorię. Porównanie modeli ujawnia, które własności zostały rzeczywiście wymuszone przez aksjomaty, a które pochodzą z naszego sposobu wyobrażenia sobie przykładu.",
  "Czy zdanie „Każda sympatia jest odwzajemniona” wynika z tej teorii?",
  "Nie. W trzyosobowym cyklu Ala lubi Olę, Ola Ewę, a Ewa Alę. Każdy warunek teorii zachodzi bez wzajemności.",
  "55,56,77"
 ],
 "55": [
  "Interpretacja nadaje symbolom języka formalnego znaczenie w pewnej dziedzinie. Dzięki temu napis złożony z liter, nawiasów i kwantyfikatorów zaczyna mówić coś określonego.",
  "Weźmy dziedzinę liczb 1, 2 i 3. Nazwie a przypiszmy liczbę 2, a predykatowi P zbiór liczb parzystych z tej dziedziny. Zdanie P(a) jest prawdziwe, bo 2 należy do wskazanego zbioru. Przy odczytaniu P jako „większy od dwóch” ten sam napis staje się fałszywy.",
  "Interpretacja ustala też znaczenia relacji i symboli funkcyjnych. Kiedy pytamy, czy tak uzyskana struktura spełnia określony zbiór zdań, przechodzimy od nadawania znaczeń do sprawdzania, czy mamy model tej teorii.",
  "Czy można zmienić wartość P(a) bez zmiany znaczenia P?",
  "Tak. W pierwszej interpretacji wystarczy przypisać nazwie a liczbę 1 zamiast 2. Zbiór liczb parzystych pozostaje ten sam.",
  "54,61,56"
 ],
 "56": [
  "Dziedzina kwantyfikacji to zbiór obiektów, o których mówimy, używając słów „każdy”, „nikt” lub „istnieje”. Określa, co wolno wziąć pod uwagę jako przykład albo kontrprzykład.",
  "Po próbie orkiestry dyrygent mówi „Wszyscy mają nuty”. Może mieć na myśli muzyków, którzy przyszli na próbę. Jeżeli każdy z nich dostał nuty, zdanie jest prawdziwe. Gdy weźmiemy pod uwagę cały skład, okaże się, że nieobecny skrzypek nie dostał swojej partii. Poszerzenie dziedziny wystarczyło do zmiany oceny zdania.",
  "W zapisie ∀x N(x) litera x przebiega wszystkie obiekty dziedziny. Jeśli obejmuje ona wszystkich ludzi w budynku, w tym publiczność, a interesują nas tylko muzycy, możemy zawęzić twierdzenie wewnątrz formuły. Zapis ∀x (M(x) → N(x)) mówi, że każdy, kto jest muzykiem, ma nuty.~W standardowej logice pierwszego rzędu przyjmuje się niepustą dziedzinę. Nie oznacza to, że każdy predykat musi mieć jakiś przykład. W budynku mogą przebywać słuchacze i ani jeden muzyk. Wówczas ogólne zdanie warunkowe o muzykach nie ma kontrprzykładu.",
  "Czy z „Każdy muzyk ma nuty” wynika, że w budynku jest muzyk?",
  "Przy dziedzinie wszystkich obecnych osób nie wynika. Istnienie muzyka trzeba wyrazić osobno jako ∃x M(x).",
  "57,58,48"
 ],
 "57": [
  "Kwantyfikator ogólny ∀ wyraża wymaganie, aby dana formuła zachodziła dla każdego obiektu w ustalonej dziedzinie. Jeden wyjątek wystarcza do obalenia twierdzenia.",
  "W zdaniu „Każda książka na tej półce ma numer” można ograniczyć dziedzinę do książek na półce i zapisać ∀x N(x). Jeśli dziedziną są wszystkie przedmioty w pokoju, użyjmy ∀x (K(x) → N(x)), gdzie K oznacza bycie książką na tej półce.",
  "Zastąpienie strzałki koniunkcją zmieniłoby treść. Formuła ∀x (K(x) ∧ N(x)) wymagałaby, żeby każdy przedmiot w pokoju był zarazem książką na tej półce i miał numer. Obecność stołu wystarczyłaby do jej obalenia.",
  "Co trzeba znaleźć, aby zanegować pierwsze twierdzenie o książkach?",
  "Książkę na tej półce, która nie ma numeru. Formalnie ∃x (K(x) ∧ ¬N(x)).",
  "58,56,64"
 ],
 "58": [
  "Kwantyfikator egzystencjalny ∃ mówi, że w dziedzinie jest co najmniej jeden obiekt spełniający podany warunek. Taki obiekt nazywa się świadkiem.",
  "„Pewien student zna grekę” przy dziedzinie wszystkich osób zapisujemy ∃x (S(x) ∧ G(x)). Ta sama osoba ma studiować i znać grekę. Gdy wskażemy drugiego takiego studenta, zdanie pozostaje prawdziwe. Wymóg jedyności wymagałby dodatkowego warunku.",
  "Kuszący zapis ∃x (S(x) → G(x)) jest za słaby. Wystarczy osoba, która nie studiuje, bo fałszywy poprzednik czyni implikację materialną prawdziwą. Dlatego w twierdzeniach o istnieniu obiektu łączącego dwie cechy tak często występuje koniunkcja.",
  "Czy z „Każdy czytelnik przeczytał jakąś książkę” wynika, że jest jedna książka przeczytana przez wszystkich?",
  "Nie. Każdy czytelnik mógł przeczytać inny tytuł. Przesunięcie ∃ przed ∀ wymagałoby już wspólnego świadka.",
  "57,45,64"
 ],
 "59": [
  "Zmienna występuje wolno, gdy w danym miejscu formuły nie obejmuje jej żaden wiążący ją kwantyfikator. Jej wartość ustala wtedy zewnętrzne przypisanie.",
  "W formule x > 3 nad liczbami naturalnymi podstawienie 5 za x prowadzi do prawdy, a podstawienie 2 do fałszu. Sama interpretacja znaku większości i liczby 3 nie rozstrzyga jeszcze, o jakiej liczbie mówimy.",
  "W zapisie P(x) ∧ ∃x Q(x) pierwsze wystąpienie x jest wolne, zaś drugie, w Q(x), jest związane. Można to uwidocznić, zapisując P(x) ∧ ∃y Q(y). Los pojedynczego wystąpienia zmiennej zależy od jego miejsca w formule.",
  "Która zmienna jest wolna w ∀x R(x,y)?",
  "Wolna pozostaje y. Przy ustalonej wartości y zdanie mówi, że każdy x jest z tym obiektem w relacji R.",
  "60,64,41"
 ],
 "60": [
  "Zmienna jest związana w tym miejscu formuły, w którym jej rolę określa odpowiedni kwantyfikator. Nazwę związanej zmiennej można zwykle zmienić bez wpływu na treść, jeśli unika się kolizji z innymi zmiennymi.",
  "„Każdy zna kogoś” można zapisać ∀x ∃y Z(x,y). Równie dobrze można użyć ∀u ∃v Z(u,v). Zmieniły się litery, ale każda nadal wskazuje, które miejsce w relacji zależy od którego kwantyfikatora.",
  "Nie można jednak dowolnie zastąpić y literą x w ∃y R(x,y). Powstałoby ∃x R(x,x). Dawniej wolne wystąpienie x zostało przechwycone przez nowy kwantyfikator. Z pytania o relację ustalonej osoby do kogokolwiek powstało pytanie o czyjąś relację do siebie.",
  "Czy ∃x P(x) i ∃z P(z) mówią to samo?",
  "Tak. Przy tej zamianie oba napisy stwierdzają istnienie obiektu o własności P, a żadna zmienna wolna nie została związana.",
  "59,64,57"
 ],
 "61": [
  "Predykat to wyrażenie z miejscem na jedno lub kilka określeń przedmiotów. Po wypełnieniu tych miejsc nazwami możemy otrzymać zdanie, które będzie prawdziwe albo fałszywe.",
  "Z wyrażenia „… jest poetką” i nazwy „Wisława Szymborska” powstaje zdanie. Wyrażenie „… tłumaczy … na …” wymaga aż trzech uzupełnień. Liczbę takich miejsc nazywa się arnością predykatu.",
  "W interpretacji predykatowi jednoargumentowemu odpowiada zbiór obiektów, o których jest prawdziwy. Predykatowi dwuargumentowemu odpowiada zbiór uporządkowanych par. Sam napis P nie wskazuje jeszcze, jakie obiekty wchodzą do tego zbioru.",
  "Czy dwa predykaty mogą być prawdziwe o dokładnie tych samych osobach, a mieć różne znaczenie?",
  "Tak. W małej grupie wszyscy i tylko gitarzyści mogą znać hiszpański. Gra na gitarze i znajomość języka pozostają różnymi cechami.",
  "62,326,55"
 ],
 "62": [
  "Relacja pozwala opisać, jak obiekty mają się do siebie. W logice relację dwuargumentową przedstawiamy jako zbiór uporządkowanych par, dla których odpowiednie zdanie jest prawdziwe.",
  "Jeżeli Ala pożyczyła książkę Ewie, w relacji „pożyczyła coś komuś” pojawia się para (Ala, Ewa). Z samej tej informacji nie wynika obecność pary (Ewa, Ala). Kolejność oznacza tu różnicę ról.",
  "Możemy badać formę relacji niezależnie od jej tematu. „Jest rodzeństwem” jest relacją symetryczną. „Jest wyższy od” jest relacją przechodnią, bo jeśli A przewyższa B, a B przewyższa C, to A przewyższa C. Pokrewne przykłady pozwalają sprawdzić, kiedy wolno przenosić własność z jednej pary na inną.",
  "Czy relacja „jest rodzicem” jest przechodnia?",
  "Nie. Rodzic rodzica jest dziadkiem lub babcią. Z dwóch podanych relacji nie wynika relacja rodzicielstwa między skrajnymi osobami.",
  "61,63,147"
 ],
 "63": [
  "Zdanie a = b stwierdza, że dwa oznaczenia odnoszą się do jednego i tego samego obiektu. Nie przesądza, czy nazwy brzmią podobnie ani czy łatwo rozpoznać wspólny przedmiot.",
  "Gwiazda Poranna i Gwiazda Wieczorna to tradycyjne określenia Wenus. Osoba znająca oba określenia może dowiedzieć się czegoś nowego, odkrywając, że obserwowała tę samą planetę o różnych porach.",
  "W zwykłych zdaniach o cechach planety można zastąpić jedną z tych nazw drugą z zachowaniem prawdziwości. Ostrożność jest potrzebna, gdy mowa o cudzych przekonaniach. Obserwator może wiedzieć, jak rozpoznać Gwiazdę Poranną, nie wiedząc jeszcze, że to Wenus.",
  "Czy dwie odbitki tej samej fotografii są identyczne w tym sensie?",
  "Nie, jeśli są dwoma kawałkami papieru. Zgodność wyglądu jest podobieństwem jakościowym, podczas gdy znak równości oznacza jeden obiekt.",
  "182,183,322"
 ],
 "64": [
  "Zakres operatora to fragment wyrażenia, na który działa dany operator. Przy niezmienionych słowach przeniesienie nawiasu może całkowicie zmienić warunki prawdziwości wypowiedzi.",
  "Porównaj ¬∀x P(x) oraz ∀x ¬P(x). Pierwsza formuła mówi, że nie wszyscy zdali egzamin. Druga mówi, że każdy go nie zdał. Gdy zdała połowa grupy, pierwsza wypowiedź jest prawdziwa, druga fałszywa.",
  "Podobny problem dotyczy kolejności kwantyfikatorów. W ∀x ∃y L(x,y) każdemu można przyporządkować inną lubianą osobę. W ∃y ∀x L(x,y) trzeba wskazać jedną osobę, którą lubią wszyscy. Najpierw ustal, który operator obejmuje całą formułę, a następnie czytaj kolejne warstwy.",
  "Co neguje ¬(p ∧ q)?",
  "Negacja obejmuje wspólne zajście p i q. Wystarczy, że zawiedzie jeden składnik. W ¬p ∧ q wymagamy dodatkowo prawdziwości q.",
  "44,59,60"
 ],
 "65": [
  "Dowód formalny to skończona konstrukcja, w której każdy krok da się sprawdzić na podstawie przyjętych założeń, aksjomatów lub reguł. Dowód może mieć postać ciągu wierszy albo drzewa.",
  "Załóżmy p ∧ q oraz q → r. Z pierwszego założenia wydobywamy q przez eliminację koniunkcji. Łącząc q z drugą przesłanką, otrzymujemy r przez eliminację implikacji. Każdy krok ma wskazane podstawy i można go sprawdzić bez znajomości treści liter.",
  "Zapis Γ ⊢ r informuje, że istnieje wyprowadzenie r z założeń Γ w wybranym rachunku. Pytanie, czy r jest prawdziwe w każdej interpretacji spełniającej Γ, dotyczy semantyki. Związek obu pytań wymaga własnego uzasadnienia.",
  "Czy wystarczy napisać prawdziwe zdanie na końcu listy przesłanek?",
  "Nie. Trzeba wskazać dopuszczalny krok uzasadniający tę linię. Sama znajomość jej wartości logicznej nie daje wyprowadzenia.",
  "67,68,70"
 ],
 "66": [
  "Aksjomat to zdanie przyjęte jako punkt wyjścia danej teorii. Jego rola zależy od systemu, w którym pracujemy. Twierdzenie przyjęte na początku w jednym ujęciu można w innym wyprowadzić z bardziej podstawowych założeń.",
  "Wymyślmy teorię spotkań z aksjomatem „Każda osoba rozmawia z co najmniej jedną inną osobą”. Z tego zdania i informacji, że w sali jest Ola, wynika istnienie drugiej osoby. Nie wynika jeszcze, że wszyscy rozmawiają ze wszystkimi.",
  "Możemy pytać, które struktury spełniają aksjomat, jakie zdania z niego wynikają i czy da się go pominąć bez zmiany zbioru konsekwencji innych aksjomatów. To trzy sposoby badania zawartości założenia.",
  "Czy przyjęcie zdania jako aksjomatu gwarantuje prawdziwość opisu konkretnego spotkania?",
  "Nie. Aby zastosować teorię do tego spotkania, trzeba ustalić, czy rzeczywiście spełnia założenie o rozmowach.",
  "54,65,72"
 ],
 "67": [
  "Reguła wnioskowania opisuje dopuszczalne przejście od pewnych wyrażeń do kolejnego wyrażenia w obrębie rachunku. Jedna reguła może obsługiwać dowolnie wiele różnych argumentów.",
  "Modus ponens pozwala z p → q oraz p przejść do q. Przykładowo każda liczba podzielna przez cztery jest parzysta, a 12 dzieli się przez cztery. Możemy więc uznać, że 12 jest parzyste.",
  "Odwrócenie kroku bywa złudne. Z parzystości liczby 6 i prawdziwości tej samej ogólnej zasady nie wynika podzielność 6 przez cztery. Jest to błąd potwierdzania następnika. Warto sprawdzać, czy druga przesłanka potwierdza właściwą stronę implikacji.",
  "Co wolno wyprowadzić z p → q i ¬q?",
  "Klasycznie wolno wyprowadzić ¬p przez modus tollens. Gdyby p zachodziło, pierwsza przesłanka wymagałaby q, wbrew drugiej.",
  "48,65,80"
 ],
 "68": [
  "Dedukcja naturalna jest sposobem budowania dowodów, w którym można tymczasowo przyjmować założenia, śledzić ich skutki i na końcu zwalniać się z niektórych założeń.",
  "Chcemy wykazać (p ∧ q) → q. Na próbę zakładamy p ∧ q. Reguła eliminacji koniunkcji pozwala uzyskać q. Zamykamy ten fragment dowodu i stwierdzamy całą implikację, korzystając z reguły wprowadzania strzałki.",
  "Po zamknięciu poddowodu nie wolno bezwarunkowo korzystać z uzyskanego w nim q. Wykazaliśmy jedynie, że q da się uzyskać przy odpowiednim założeniu. Wcięcia stosowane w zapisie dowodów pokazują, które założenia są w danej chwili dostępne.",
  "Czy z tymczasowego założenia p można udowodnić p → p?",
  "Tak. Powtarzamy p wewnątrz poddowodu, po czym zamykamy założenie. Otrzymana implikacja nie wymaga przyjęcia p jako trwałej przesłanki.",
  "65,69,67"
 ],
 "69": [
  "W rachunku sekwentów kolejne kroki dowodu operują na całych zapisach zależności między przesłankami a możliwymi wnioskami. Taki zapis nazywa się sekwentem.",
  "W typowym klasycznym ujęciu Γ ⇒ Δ czytamy tak, że jeśli wszystkie zdania po lewej są prawdziwe, to co najmniej jedno po prawej musi być prawdziwe. Przecinek ma więc po obu stronach inną rolę. W wersjach intuicjonistycznych prawą stronę zwykle ogranicza się do najwyżej jednej formuły.",
  "Przykładowy sekwent p, q ⇒ p jest poprawny, bo p występuje już wśród założeń. Reguła wprowadzania koniunkcji po lewej pozwala otrzymać p ∧ q ⇒ p. Badając reguły w odwrotnym kierunku, można rozłożyć złożony cel dowodu na prostsze zadania.",
  "Co oznacza p ⇒ q, r w podanym odczytaniu klasycznym?",
  "Gdy p zachodzi, ma zachodzić q lub r, być może oba. Nie musimy osobno dowodzić obu wniosków z p.",
  "68,50,45"
 ],
 "70": [
  "Rachunek jest semantycznie poprawny, gdy każde dopuszczone w nim wyprowadzenie prowadzi do wniosku wynikającego logicznie z przesłanek. Kierunek zależności biegnie od dowodu do prawdziwości we wszystkich odpowiednich modelach.",
  "Wyobraź sobie regułę, która z p ∨ q pozwala bez dodatkowych podstaw wyprowadzić p. Przy fałszywym p i prawdziwym q przesłanka jest prawdziwa, lecz wniosek fałszywy. Dodanie tej reguły zepsułoby poprawność klasycznego rachunku.",
  "Zwykle dowodzi się poprawności, pokazując, że punkty wyjścia mają wymaganą własność, a każda reguła ją zachowuje. Wtedy także dowolnie długi skończony dowód nie wyprowadzi nas poza semantyczne konsekwencje założeń.",
  "Czy rachunek, w którym brakuje ważnej reguły, musi być niepoprawny?",
  "Nie. Może wyprowadzać wyłącznie dobre wnioski, ale nie wszystkie. To możliwy brak pełności.",
  "71,65,50"
 ],
 "71": [
  "Pełność semantyczna rachunku względem danej semantyki oznacza, że każdy wniosek wynikający logicznie z przesłanek można także formalnie z nich wyprowadzić. Zapisujemy ten kierunek jako „jeśli Γ ⊨ p, to Γ ⊢ p”.",
  "Wyobraź sobie rachunek, w którym z założeń wolno jedynie przepisywać całe zdania. Z p ∧ q nie da się w nim wypisać samego p, choć w każdej klasycznej interpretacji spełniającej koniunkcję p jest prawdziwe. Ten prosty rachunek pomija więc ważną konsekwencję.",
  "Pełności klasycznej logiki pierwszego rzędu nie należy mylić z wymogiem, aby wybrana teoria rozstrzygała każde zdanie swojego języka. Różne modele tych samych aksjomatów mogą udzielać różnych odpowiedzi na pytanie, którego aksjomaty nie przesądzają.",
  "Czy pełność zapewnia, że poszukiwanie dowodu zawsze zakończy się odpowiedzią „tak” albo „nie”?",
  "Nie. Pełność zapewnia istnienie dowodu dla konsekwencji logicznych. Sama nie daje sposobu zatrzymania poszukiwań, gdy dowód nie istnieje.",
  "70,73,75"
 ],
 "72": [
  "Teoria jest syntaktycznie niesprzeczna, gdy w danym rachunku nie można z niej wyprowadzić zarazem pewnego zdania i jego negacji. Pytanie dotyczy tego, jakie dowody można skonstruować.",
  "Weźmy założenia p, p → q oraz ¬q. Pierwsze dwa pozwalają wyprowadzić q. Trzecie daje jego negację wprost. Sprzeczność ujawnia się po jednym kroku, choć na początku żadne dwie pozycje nie tworzyły widocznej pary zdania i jego negacji.",
  "W poprawnym rachunku klasycznym znalezienie modelu wszystkich założeń wystarczy do wykazania ich niesprzeczności. Gdyby z tych założeń dało się wyprowadzić oba przeciwne zdania, musiałyby być jednocześnie prawdziwe w tym modelu, co jest niemożliwe.",
  "Czy brak sprzeczności na pierwszych stu stronach dowodu wystarcza do wykazania niesprzeczności teorii?",
  "Nie. Twierdzenie o niesprzeczności dotyczy wszystkich możliwych dowodów, także tych jeszcze niezbadanych.",
  "52,53,70"
 ],
 "73": [
  "Problem jest rozstrzygalny, jeśli istnieje jednolita procedura, która dla każdego poprawnie zadanego przypadku zakończy pracę i poda właściwą odpowiedź „tak” lub „nie”.",
  "Chcemy sprawdzić, czy formuła klasycznego rachunku zdań jest tautologią. Wypisujemy skończenie wiele wartościowań jej liter i obliczamy wynik dla każdego. Jeśli trafimy na fałsz, odpowiadamy przecząco. Jeśli we wszystkich wierszach otrzymamy prawdę, odpowiedź jest twierdząca.",
  "Przy n różnych literach tabela ma 2ⁿ wierszy. Może być niewygodna, ale zawsze jest skończona. To pokazuje, dlaczego samo istnienie procedury i jej praktyczna wydajność są odrębnymi zagadnieniami.",
  "Czy procedura, która czasem pracuje bez końca, dowodzi nierozstrzygalności problemu?",
  "Nie. Wykazuje tylko, że ta konkretna procedura nie rozstrzyga wszystkich przypadków. Inna może działać lepiej.",
  "74,75,51"
 ],
 "74": [
  "Mówiąc o obliczalności funkcji, pytamy o istnienie dokładnej procedury wyznaczania jej wartości z danych wejściowych. Dla funkcji całkowitej procedura powinna zakończyć się dla każdego argumentu z ustalonej dziedziny.",
  "Weźmy funkcję, która każdemu słowu przyporządkowuje liczbę liter „a”. Zaczynamy od zera. Czytamy kolejne litery, dodając jeden za każde „a”. Po ostatniej literze zwracamy licznik. Opis działa także dla słów, których nigdy wcześniej nie widzieliśmy.",
  "Przykład pokazuje różnicę między listą znanych wyników a metodą ich wytwarzania. Dowolnie wiele udanych prób na wybranych słowach nie zastępuje uzasadnienia, że sposób postępowania obejmuje każde skończone słowo.",
  "Jak z tej funkcji uzyskać odpowiedź na pytanie, czy słowo zawiera literę „a”?",
  "Obliczamy liczbę wystąpień i sprawdzamy, czy jest większa od zera. Otrzymujemy w ten sposób procedurę rozstrzygającą.",
  "73,75,80"
 ],
 "75": [
  "Zbiór jest rekurencyjnie przeliczalny, jeśli istnieje procedura, która potrafi wypisać wszystkie jego elementy i nie wypisuje niczego spoza zbioru. Każdy należący element musi pojawić się po skończonym czasie.",
  "Pomyśl o programie, który przegląda wszystkie skończone napisy w kolejności długości, sprawdza, czy stanowią poprawne dowody w ustalonym efektywnym rachunku, i wypisuje ich wnioski. Każde twierdzenie z takim dowodem pojawi się kiedyś na liście.",
  "Jeśli szukany napis pojawił się na liście, sprawa jest rozstrzygnięta. Gdy jeszcze go nie ma, nie wiadomo, czy nie zostanie wypisany jutro. Ta asymetria między potwierdzeniem i wykluczeniem przynależności odróżnia samo wyliczanie od rozstrzygania.",
  "Co się zmieni, gdy umiemy wyliczać również wszystkie napisy spoza zbioru?",
  "Możemy wykonywać naprzemiennie kroki obu procedur. Szukany napis musi w końcu pojawić się na dokładnie jednej liście, co daje decyzję.",
  "73,74,65"
 ],
 "76": [
  "Twierdzenie o zwartości w klasycznej logice pierwszego rzędu mówi, że jeśli każdy skończony fragment zbioru zdań ma model, to model ma również cały zbiór.",
  "Dla każdej dodatniej liczby n zapisz warunek „Istnieje co najmniej n różnych obiektów”. Dowolnie wybrane skończone zestawienie tych wymagań ma największą liczbę n. Wystarczy dziedzina z tyloma elementami. Cała nieskończona lista ma już wyłącznie modele nieskończone.",
  "W twierdzeniu ważna jest kolejność kwantyfikatorów. Każdy skończony fragment może dostać inny model. Zwartość gwarantuje następnie jakiś jeden model całego zbioru. Nie gwarantuje, że będzie on skończony tylko dlatego, że dla każdego fragmentu potrafiliśmy znaleźć model skończony.",
  "Co wynika ze zwartości, gdy cały zbiór zdań nie ma modelu?",
  "Już pewien jego skończony fragment nie ma modelu. Jest to kontrapozycja sformułowania podanego na początku.",
  "53,54,71"
 ],
 "77": [
  "Dwie struktury są izomorficzne, jeżeli ich elementy można połączyć w pary jeden do jednego, obejmując obie dziedziny w całości i zachowując sposób działania wszystkich wyróżnionych symboli.",
  "Porównaj liczby naturalne z zerem i nieujemne liczby parzyste. Jeśli w języku mamy wyłącznie porządek mniejszości, przyporządkowanie n ↦ 2n jest izomorfizmem. Każdej liczbie odpowiada dokładnie jedna parzysta, a porządek między elementami pozostaje taki sam w obu kierunkach.",
  "Jeśli wzbogacimy język o mnożenie, ta sama mapa zawiedzie. Obraz iloczynu 2 i 3 to 12, podczas gdy iloczyn obrazów to 4 razy 6, czyli 24. Pytanie o izomorfizm ma więc sens dopiero po określeniu, jakie składniki struktury chcemy zachować.",
  "Czy dwie trójelementowe dziedziny zawsze dają izomorficzne struktury?",
  "Nie. W jednej relacja może zachodzić dla każdej pary elementów, w drugiej dla żadnej. Zgodność liczby elementów nie wystarcza.",
  "54,55,62"
 ],
 "78": [
  "Metajęzyk służy do mówienia o wyrażeniach innego języka. Pozwala opisywać ich budowę, znaczenie i reguły, według których przechodzi się od jednego zdania do drugiego.",
  "W zdaniu „Warszawa leży nad Wisłą” mówimy o mieście. W zdaniu „Wyraz «Warszawa» zawiera osiem liter” mówimy o nazwie miasta. Cudzysłów sygnalizuje, że tym razem sam napis jest przedmiotem wypowiedzi.",
  "Oba zdania można wypowiedzieć po polsku. Określenie „meta” wskazuje funkcję języka w danej analizie. Gdy po polsku wyjaśniamy, że formuła p ∧ q zawiera jeden spójnik, polski pełni rolę metajęzyka wobec języka rachunku zdań.",
  "Czy w wypowiedzi „p → q jest tautologią” używamy metajęzyka, skoro sama wypowiedź jest fałszywa?",
  "Tak. Orzekamy coś o formule. Błędna ocena jej własności pozostaje wypowiedzią na poziomie metajęzyka.",
  "79,80,51"
 ],
 "79": [
  "Język przedmiotowy to język, którego wyrażenia w danej chwili analizujemy. W logice zazwyczaj określamy jego alfabet i reguły tworzenia poprawnych formuł.",
  "W analizie zdania p ∨ ¬p litera p, spójnik alternatywy i znak negacji należą do języka badanego rachunku. Kiedy piszemy po polsku „Ta formuła jest prawdziwa w każdym klasycznym wartościowaniu”, formułujemy twierdzenie o tym rachunku.",
  "Możemy następnie zająć się gramatyką polskiego komentarza. W nowej analizie polszczyzna, która przed chwilą służyła do opisu, sama staje się językiem przedmiotowym. Określenie poziomu wymaga więc wskazania konkretnego zadania.",
  "Czy w rachunku, którego jedynymi spójnikami są ¬ i ∨, wyraz „tautologia” musi być częścią alfabetu?",
  "Nie. Możemy sklasyfikować formułę jako tautologię, korzystając ze słownika dostępnego dopiero w metajęzyku.",
  "78,51,337"
 ],
 "80": [
  "Schemat zdaniowy pokazuje wspólny wzór wielu wypowiedzi. Oznaczone miejsca można wypełniać różnymi wyrażeniami, zachowując ich układ i zasadę jednolitego podstawienia.",
  "Weźmy wzór A → A. Za A możemy podstawić pojedyncze p, ale także rozbudowaną formułę p ∨ q. W drugim przypadku otrzymujemy (p ∨ q) → (p ∨ q). Powtórzenie litery wymaga, aby obie kopie zostały zastąpione tym samym wyrażeniem.",
  "W ścisłym zapisie warto odróżnić literę zdaniową p, której wartościowanie przypisuje prawdę lub fałsz, od metazmiennej A, w której miejsce wpisujemy całą formułę. Pierwsza należy do badanego języka, druga służy do opisu wielu jego wyrażeń naraz.",
  "Czy (p ∧ q) → p jest podstawieniem schematu A → A?",
  "Nie. Obie strony mają inną budowę. Ta formuła jest tautologią, ale pasuje do innego schematu, (A ∧ B) → A.",
  "78,67,51"
 ]
};
const casebook={
 "1": [
  1,
  "Czy maszyna może rozumieć żart?",
  [
   "Pytanie filozoficzne zaczyna się tam, gdzie pytamy, co w ogóle uznalibyśmy za rozumienie.",
   "Spór o to, czy odpowiedź wymaga eksperymentu, czy analizy znaczenia „rozumieć”, dotyczy metody samej filozofii.",
   "Rozdzielmy wykrycie puenty, wyjaśnienie jej i przeżycie rozbawienia. Czy każde z nich jest konieczne?",
   "Na potrzeby badania można zastąpić mgliste „rozumienie” zdolnością objaśnienia nowej puenty i wskazać, co tracimy.",
   "Możemy też zaproponować osobne pojęcia dla kompetencji językowej i przeżycia, żeby uniknąć przypisywania programom uczuć na podstawie płynnej wypowiedzi."
  ]
 ],
 "2": 1,
 "3": 1,
 "4": 1,
 "5": 1,
 "6": [
  6,
  "Jak odpowiedzieć dziecku, które pyta, czym jest wyspa?",
  [
   "Szukamy cech przesądzających o tym, że dany ląd jest wyspą. Powstaje choćby problem lądu odsłanianego przez odpływ.",
   "Objaśniamy, w jakich sytuacjach polscy użytkownicy języka stosują wyraz „wyspa”.",
   "Dla atlasu ustalamy, że o otoczeniu przez wodę rozstrzyga stan podczas przypływu. Usuwamy nieostrość zastanego użycia.",
   "W grze możemy od podstaw ustalić, że „wyspą” nazywamy trzy sąsiadujące zielone pola.",
   "Wskazanie na mapie Sycylii wymaga uwagi. Dziecko może pomyśleć, że nazwa dotyczy kształtu albo koloru."
  ]
 ],
 "7": 6,
 "8": 6,
 "9": 6,
 "10": 6,
 "11": [
  11,
  "Co mówi zależność między kwadratem i prostokątem?",
  [
   "Każdy kwadrat musi być prostokątem. Niespełnienie tego warunku wyklucza bycie kwadratem.",
   "Ustalenie, że figura jest kwadratem, pozwala od razu uznać ją za prostokąt. Inne figury też mogą nim być.",
   "Prostokąt o bokach 2 i 3 pokazuje, dlaczego obu nazw nie wolno używać zamiennie."
  ]
 ],
 "12": 11,
 "13": 11,
 "14": [
  14,
  "Czy wierna kopia człowieka to wciąż ta sama osoba?",
  [
   "Pierwszy odruch może podpowiadać zgodę, skoro kopia pamięta całe życie oryginału. To punkt wyjścia wymagający sprawdzenia.",
   "Wyobraźmy sobie dwie równie wierne kopie. Każda zgłasza takie samo roszczenie do bycia oryginałem.",
   "Konflikt między intuicją a zasadą tożsamości skłania do poprawienia kryterium albo do rewizji pierwotnego osądu."
  ]
 ],
 "15": 14,
 "16": 14,
 "17": [
  17,
  "Jak filozof może badać doświadczenie melodii?",
  [
   "Pytamy, co musi być możliwe, aby następujące po sobie dźwięki dało się w ogóle usłyszeć jako jedną melodię.",
   "Opisujemy, jak miniony dźwięk pozostaje obecny w słuchaniu bieżącej nuty.",
   "Znaczenie melodii zmienia się, gdy rozpoznajemy w niej pieśń żałobną. Znajomość całości pozwala inaczej usłyszeć fragment.",
   "Możemy zbadać, jak instytucje i obyczaje ustanowiły hierarchię oddzielającą muzykę „poważną” od „rozrywkowej”."
  ]
 ],
 "18": 17,
 "19": 17,
 "20": 17,
 "21": [
  21,
  "Jak krytykować szkołę, która zapowiada samodzielność uczniów i nagradza posłuszeństwo?",
  [
   "Napięcie ujawnia, jak kształcenie samodzielności przez ścisłe podporządkowanie może podważać własny cel i wymagać zmiany relacji ucznia z nauczycielem.",
   "Wystarczy odwołać się do własnej obietnicy szkoły i pokazać, że sposób oceniania utrudnia jej dotrzymanie.",
   "Krytyk może przyjąć zewnętrzny ideał równości, nawet jeśli szkoła nigdy go nie uznała."
  ]
 ],
 "22": 21,
 "23": 21,
 "24": [
  24,
  "Czy ankieta rozstrzygnie, czym jest sprawiedliwość?",
  [
   "Rozkład ocen można wyjaśniać przez wychowanie i sytuację ekonomiczną uczestników, korzystając z badań empirycznych.",
   "Uzasadnienie, dlaczego podział jest słuszny, może wymagać analizy racji, których nie dostarczy opis zachowań.",
   "Przejście od użyteczności ankiety do tezy, że tylko wynik pomiaru stanowi odpowiedź, wymaga dodatkowego argumentu.",
   "Zmieniając jeden szczegół opowieści między grupami, można sprawdzić, czy intuicje o sprawiedliwości zależą od sposobu przedstawienia przypadku."
  ]
 ],
 "25": 24,
 "26": 24,
 "27": 24,
 "28": [
  28,
  "Jak porównywać starożytne ideały dobrego życia?",
  [
   "Wspólne pytanie o życie udane umożliwia porównanie odpowiedzi, ale podobny przekład słów nie gwarantuje tożsamości celów.",
   "Ustalmy, do kogo autor mówił i jaki problem rozwiązywał w praktyce swojej szkoły.",
   "Przypisanie starożytnemu autorowi współczesnej koncepcji kariery tylko dlatego, że zalecał rozwój zdolności, zniekształca jego stanowisko."
  ]
 ],
 "29": 28,
 "30": 28,
 "31": [
  31,
  "Co robi historyk, gdy dawny tekst wygląda na sprzeczny?",
  [
   "Najpierw szuka spójnej lektury zgodnej z tekstem, sprawdzając choćby różne znaczenia jednego wyrazu.",
   "Może dopisać brakującą przesłankę, ale powinien wyraźnie oddzielić własną propozycję od słów autora.",
   "Może prześledzić kolejne odpowiedzi na pytanie o trwałość osoby, nawet gdy zmienia się słownictwo.",
   "Może też śledzić przemiany znaczenia samej „osoby”, choć w kolejnych epokach pojawia się ona w innych sporach."
  ]
 ],
 "32": 31,
 "33": 31,
 "34": 31,
 "35": [
  35,
  "Czy spór o wolność może przynieść postęp bez jednomyślności?",
  [
   "Rozwiązanie trzeba czasem powiązać z całą teorią człowieka, przyczynowości i odpowiedzialności. Zmiana jednego elementu wpływa na pozostałe.",
   "Teza, że przymus ogranicza wolność, nie wiąże jeszcze autora z pełnym systemem metafizycznym.",
   "Trudność pojawia się przy zderzeniu dwóch przekonujących idei, że mamy wybór i że nasze działania mają wystarczające przyczyny.",
   "Rozróżnienie między przymusem a przewidywalnością eliminuje jeden z błędnych argumentów nawet bez końcowej zgody.",
   "Analiza pojęć, eksperyment psychologiczny i historia praktyk karania dostarczają odpowiedzi na różne części pytania.",
   "Pomiary zachowania ograniczają możliwe odpowiedzi, lecz wybór kryterium odpowiedzialności nadal wymaga uzasadnienia filozoficznego."
  ]
 ],
 "36": 35,
 "37": 35,
 "38": 35,
 "39": 35,
 "40": 35,
 "81": [
  81,
  "Co może znaczyć zdanie „Nie mogło być inaczej”?",
  [
   "Negacja zdania p ∨ ¬p jest w klasycznym rachunku wykluczona przez samą postać formuły.",
   "W ujęciu esencjalistycznym woda nie mogłaby mieć innej natury chemicznej, choć poznanie jej składu wymagało badań.",
   "Pytając, czy dany przedmiot mógł mieć inną barwę, badamy granice zmian zgodnych z jego naturą.",
   "Jeżeli drzwi są otwarte, choć mogły pozostać zamknięte, ich obecny stan jest przygodny.",
   "Aby porównać możliwości, opisujemy alternatywne sposoby, w jakie rzeczy mogłyby się mieć. Nie trzeba utożsamiać ich z odległymi planetami.",
   "W modelu modalnym o wyniku decyduje, które scenariusze wolno rozpatrywać z danego punktu. Zmiana tej relacji może zmienić ocenę konieczności."
  ]
 ],
 "82": 81,
 "83": 81,
 "84": 81,
 "85": 81,
 "86": 81,
 "87": [
  87,
  "Czy zwycięzca wyścigu mógł przegrać?",
  [
   "Wskazujemy konkretną osobę, która wygrała, i pytamy, czy mogła dobiec druga. Taka możliwość wydaje się naturalna.",
   "Jeśli pytamy, czy w jednym wyścigu ktoś mógł zarazem być jedynym zwycięzcą i przegrać, zmieniliśmy zakres modalności.",
   "Używając imienia jako sztywnego oznaczenia, śledzimy tę samą osobę również w scenariuszu, w którym zwycięża ktoś inny.",
   "Twierdzenie, że ktoś istnieje w każdym możliwym świecie, jest znacznie mocniejsze od twierdzenia, że zawsze możemy go nazwać."
  ]
 ],
 "88": 87,
 "89": 87,
 "90": 87,
 "91": [
  91,
  "O czym mówimy, wyobrażając sobie inny los tej samej osoby?",
  [
   "Rozważamy, które cechy można zmienić bez utraty tożsamości jednostki. Spór może dotyczyć nawet jej pochodzenia.",
   "Aktualista może ujmować niezrealizowane losy za pomocą faktycznie istniejących opisów lub reprezentacji możliwości.",
   "Possybilista dopuszcza w swoim ujęciu także przedmioty jedynie możliwe, które nigdy nie zaistniały w świecie aktualnym.",
   "W wersji Davida Lewisa inne światy mają równie konkretny charakter jak nasz, choć nie łączą nas z nimi zwykłe relacje czasoprzestrzenne.",
   "W ujęciu odpowiednikowym porównujemy daną osobę z dostatecznie podobną postacią innego świata. Znaczenie podobieństwa zależy od kontekstu pytania."
  ]
 ],
 "92": 91,
 "93": 91,
 "94": 91,
 "95": 91,
 "96": [
  96,
  "Dlaczego dwie wypowiedzi o niepotartej zapałce mogą różnić się wiarygodnością?",
  [
   "Rozważanie niezrealizowanej próby zapalenia wymaga ustalenia, co poza samym potarciem pozostaje bez zmian, na przykład wilgotność.",
   "„Gdyby zapałkę potarto, zapaliłaby się” wymaga oceny scenariusza z potarciem. Sam fakt, że jej nie potarto, nie rozstrzyga tej oceny."
  ]
 ],
 "97": 96,
 "98": [
  98,
  "Czy wszyscy uczestnicy mogą znać wynik głosowania i nadal nie wiedzieć, czy znają go inni?",
  [
   "Operator wiedzy można zagnieżdżać. Wiedza Anny o wyniku różni się od wiedzy Anny o tym, co wie Jan.",
   "Anna może błędnie sądzić, że Jan dostał wiadomość. Przypisanie przekonania dopuszcza tu pomyłkę.",
   "Osobne wiadomości dla wszystkich mogą wystarczyć do powszechnego poinformowania, a mimo to pozostawić niepewność na kolejnych poziomach wiedzy o innych.",
   "W idealizowanych modelach podmiot zna wszystkie konsekwencje swojej wiedzy. Człowiek może znać reguły liczenia głosów i przeoczyć ich konsekwencję."
  ]
 ],
 "99": 98,
 "100": 98,
 "101": 98,
 "102": [
  102,
  "Co zrobić, jeśli dotrzymanie obietnicy spotkania koliduje z pomocą rannemu?",
  [
   "Możemy zapisać osobno obowiązek, zakaz i dozwolenie. Pojawia się pytanie, jak formalizm obsługuje konflikt norm.",
   "Obietnica nadal przemawia za przyjściem. Pilniejsza racja może ją przeważyć, pozostawiając powód do wyjaśnienia nieobecności.",
   "Po uwzględnieniu powagi zagrożenia i dostępności innych osób możemy dojść do wniosku, że należy zostać przy rannym."
  ]
 ],
 "103": 102,
 "104": 102,
 "105": [
  105,
  "Regulamin milczy o robieniu zdjęć. Co można z tego wywnioskować?",
  [
   "W granicach analizowanego zestawu norm brak zakazu wystarcza do słabego dozwolenia.",
   "Do wykazania mocnego dozwolenia potrzeba podstawy pozytywnie upoważniającej do fotografowania. Milczenie pozostawia tę kwestię otwartą."
  ]
 ],
 "106": 105,
 "107": [
  107,
  "Jak opisać rozwidlenie możliwych historii?",
  [
   "Operator „zawsze w przyszłości” stawia inne wymagania niż „kiedyś w przyszłości”. Jedno zdarzenie wystarczy do spełnienia drugiego warunku.",
   "Spór o to, czy przeszłość sama pozostaje otwarta, sięga dalej niż zwykły brak dokumentów o dawnym zdarzeniu.",
   "Na rozgałęziającym się drzewie czasu dwie historie mogą mieć wspólny początek, a następnie zawierać różne wyniki jutrzejszego meczu."
  ]
 ],
 "108": 107,
 "109": 107,
 "110": [
  110,
  "Dlaczego filozofowie zmieniają klasyczne reguły dowodzenia?",
  [
   "Konstruktywne uzasadnienie alternatywy wymaga sposobu wykazania jednej ze stron. Wyłączony środek nie obowiązuje więc jako ogólny schemat.",
   "Sprzeczne raporty o stanie czujnika nie powinny pozwalać na wyprowadzenie dowolnej prognozy pogody. Ogranicza się zasadę eksplozji.",
   "Jeżeli problemem jest brak związku między przesłanką a wnioskiem, można wymagać odpowiedniej relewancji ich treści."
  ]
 ],
 "111": 110,
 "112": 110,
 "113": [
  113,
  "Jakie założenie klasycznej analizy może zawieść przy zdaniu „Obecny król Francji jest wysoki”?",
  [
   "Można rozważyć dodatkową wartość dla wypowiedzi, której zwykłe warunki oceny zawodzą. Znaczenie tej wartości zależy od konkretnego rachunku.",
   "Gdybyśmy oceniali wzrost istniejącej osoby, granica „wysoki” mogłaby być stopniowana. Stopień przynależności do tej kategorii nie jest prawdopodobieństwem istnienia osoby.",
   "Osobny problem stanowi brak desygnatu. Logika wolna pozwala badać wnioskowania z terminami, które mogą niczego nie oznaczać."
  ]
 ],
 "114": 113,
 "115": 113,
 "116": [
  116,
  "Kiedy zmiana logiki rzeczywiście zmienia sposób wnioskowania?",
  [
   "Z informacji o ptaku przyjmujemy domyślnie, że lata. Wiadomość, że to pingwin, może uzasadnić wycofanie wniosku bez usuwania pierwszej przesłanki.",
   "Kwantyfikowanie po własnościach lub relacjach pozwala wyrazić wymagania dotyczące wszystkich zbiorów obiektów w pełnej semantyce.",
   "Pluralista może uznać kilka precyzyjnie określonych relacji konsekwencji za równoprawne. Musi wyjaśnić, w jakim sensie każda jest poprawna.",
   "Monista może korzystać z wielu rachunków jako narzędzi, a mimo to uważać, że tylko jeden trafnie opisuje wynikanie.",
   "Rewizjonista dopuszcza korektę przyjętych praw logiki. Trudność polega na uzasadnieniu zmiany bez założenia z góry wyniku sporu."
  ]
 ],
 "117": 116,
 "118": 116,
 "119": 116,
 "120": 116,
 "121": [
  121,
  "Czego potrzeba, aby ze zdań o ssakach i wielorybach zbudować rozumowanie?",
  [
   "Zdania tworzą argument, gdy ktoś podaje jedne jako racje za przyjęciem innego. Sama lista faktów nie określa jeszcze tego kierunku.",
   "„Każdy ssak oddycha powietrzem” oraz „Wieloryb jest ssakiem” pełnią rolę podstaw wnioskowania.",
   "„Wieloryb oddycha powietrzem” jest tu tym, co uzasadniamy. To samo zdanie może później wspierać inne twierdzenie.",
   "Jeśli obie przesłanki są prawdziwe, zaprzeczenie wniosku prowadzi do sprzeczności z nimi. Na tym polega gwarancja dedukcyjna."
  ]
 ],
 "122": 121,
 "123": 121,
 "124": 121,
 "125": [
  125,
  "Dlaczego oczekujemy, że następna roślina również zwiędnie?",
  [
   "Kilkanaście roślin w tej samej glebie zwiędło. Rozszerzenie zaobserwowanej prawidłowości na kolejną roślinę wymaga reprezentatywności próby.",
   "Podejrzenie choroby korzeni ma wyjaśniać wcześniejsze przypadki. Zyskuje na sile, jeśli lepiej tłumaczy objawy niż przesuszenie.",
   "Przeniesienie przewidywania na inny gatunek wymaga podobieństwa istotnego dla więdnięcia, na przykład zbliżonej wrażliwości na zasolenie."
  ]
 ],
 "126": 125,
 "127": 125,
 "128": [
  128,
  "Jak można bronić tezy albo podważać ją bez badania wszystkich przypadków?",
  [
   "Jeśli przyjmujemy istnienie doświadczenia, możemy pytać o jego niezbędne warunki. Najtrudniej wykazać, że proponowany warunek rzeczywiście jest konieczny.",
   "Zakładamy zaprzeczenie tezy i sprawdzamy, czy wraz z przyjętymi przesłankami prowadzi do sprzeczności. Klasycznie uzasadnia to tezę.",
   "Jeden czarny łabędź wystarczy, by obalić zdanie „Wszystkie łabędzie są białe”. Nie rozstrzyga, jak częste są wyjątki.",
   "Aby obalić wynikanie, trzeba zbudować interpretację, która jednocześnie zachowuje wszystkie przesłanki i czyni wniosek fałszywym."
  ]
 ],
 "129": 128,
 "130": 128,
 "131": 128,
 "132": [
  132,
  "Dlaczego zapewnienie „Ta kronika jest wiarygodna, bo tak pisze kronikarz” budzi wątpliwości?",
  [
   "Ukryta przesłanka mogłaby głosić, że autor rzetelnie ocenia własny tekst. Po jej wydobyciu widać, co wymaga obrony.",
   "Jeżeli jedynym powodem zaufania kronikarzowi jest treść tej kroniki, droga uzasadnienia wraca do punktu wyjścia.",
   "Wobec sceptyka przesłanka zakłada właśnie to zaufanie, które dopiero miała uzasadnić. Taki problem może wystąpić nawet bez dosłownego powtórzenia wniosku."
  ]
 ],
 "133": 132,
 "134": 132,
 "135": [
  135,
  "Jak daleko trzeba sprawdzać źródła informacji?",
  [
   "Każda odpowiedź może wywołać następne pytanie o podstawę zaufania. Samo pojawienie się ciągu pytań nie obala jeszcze pierwszej odpowiedzi.",
   "Jeżeli uzasadnienie wymaga uprzedniego zakończenia nieskończonej kontroli, warunek sukcesu nigdy nie zostanie spełniony.",
   "Kto pierwszy twierdzi, że raport sfałszowano, powinien wskazać racje podejrzenia. Podział zadań może zmienić się po przedstawieniu dowodów.",
   "Wstępnie uznajemy wiarygodność pomiaru z działającego przyrządu. Taki punkt wyjścia można podważyć informacją o usterce.",
   "Odkrycie niewłaściwej kalibracji osłabia podstawę odczytu, choć rzeczywista temperatura mogła przypadkiem zgadzać się ze wskazaniem."
  ]
 ],
 "136": 135,
 "137": 135,
 "138": 135,
 "139": 135,
 "140": [
  140,
  "Na którym etapie rozumowanie może stracić sens?",
  [
   "Jeżeli „zamek” w jednej przesłance jest budowlą, a w drugiej częścią drzwi, wspólny napis maskuje zmianę znaczenia.",
   "Pytanie o ciężar sprawiedliwości w kilogramach przenosi miarę przedmiotów materialnych na pojęcie normatywne.",
   "Z popularności książki nie wynika jeszcze prawdziwość opisanej w niej teorii. Brakuje związku uzasadniającego przejście.",
   "„Albo akceptujesz całą książkę, albo ją odrzucasz” pomija ocenę poszczególnych twierdzeń niezależnie od siebie."
  ]
 ],
 "141": 140,
 "142": 140,
 "143": 140,
 "144": [
  144,
  "Kiedy informacja o osobie ma znaczenie dla oceny wypowiedzi?",
  [
   "Konflikt interesów może osłabić zaufanie do relacji świadka. Nie wskazuje jeszcze błędu w przedstawionym przez niego dowodzie matematycznym.",
   "Kompetencje eksperta przemawiają za zaufaniem tylko w zakresie jego specjalności i przy odpowiednich warunkach wydawania opinii.",
   "Przewidywanie, że dopuszczenie jednego wyjątku doprowadzi do upadku standardów, wymaga wskazania mechanizmu każdego kolejnego ustępstwa."
  ]
 ],
 "145": 144,
 "146": 144,
 "147": [
  147,
  "Czy wybór najszybszego pociągu zawsze jest racjonalny?",
  [
   "Kto woli połączenie A od B, a B od C, powinien przy przechodniej ścisłej preferencji woleć A od C.",
   "Jeżeli celem jest zdążenie na spotkanie, liczy się godzina przyjazdu. Najkrótszy czas jazdy może zmylić przy późnym odjeździe.",
   "Przekonanie o punktualności warto oprzeć na aktualnych danych o opóźnieniach, zwłaszcza gdy wspomnienie jednej podróży było wyjątkowe.",
   "Wybór obejmuje również ocenę celu. Wcześniejszy przyjazd może nie być wart dodatkowego kosztu ani rezygnacji z ważnego spotkania."
  ]
 ],
 "148": 147,
 "149": 147,
 "150": 147,
 "151": [
  151,
  "Co oznacza zmiana oceny szans na deszcz po zobaczeniu chmur?",
  [
   "Przekonania „Na pewno będzie padać” oraz „Deszcz jest wykluczony” dotyczące tej samej chwili nie dają się wspólnie utrzymać.",
   "Liczba 0,7 może wyrażać stopień twojego przekonania przy obecnej wiedzy. Inny obserwator może dysponować inną informacją.",
   "W interpretacji obiektywnej pytamy o szansę związaną z warunkami procesu. Sama pewność obserwatora tej szansy nie ustala.",
   "Wartość obserwacji zależy także od tego, jak często podobne chmury widać w dni bez deszczu. Do aktualizacji potrzeba porównania obu możliwości."
  ]
 ],
 "152": 151,
 "153": 151,
 "154": 151,
 "155": [
  155,
  "Którą z dwóch gier wybrać, jeżeli wypłaty są niepewne?",
  [
   "Pewne 50 punktów i równe szanse na 0 albo 100 mają tę samą średnią ważoną prawdopodobieństwami.",
   "Jeśli pierwsze 50 punktów daje większą korzyść niż kolejne 50, bezpieczna opcja może mieć większą oczekiwaną użyteczność.",
   "Gdy jedna gra daje więcej w każdym możliwym stanie, wybór na jej korzyść nie wymaga ważenia stanów prawdopodobieństwami.",
   "Jeśli niewielka korekta szans odwraca wybór, decyzja silnie zależy od dokładności oszacowania."
  ]
 ],
 "156": 155,
 "157": 155,
 "158": 155,
 "159": [
  159,
  "Jak zbadać ciekawość uczniów?",
  [
   "Liczba samodzielnie zadanych pytań to możliwy wskaźnik. Może jednak zależeć od śmiałości i sposobu prowadzenia zajęć.",
   "Zestawienie pytań na lekcji, anonimowych ankiet i dobrowolnych lektur pozwala wykryć sytuacje, w których jeden wskaźnik zawodzi."
  ]
 ],
 "160": 159,
 "161": [
  161,
  "Co zakładamy, mówiąc o liczbach, dźwiękach i stołach?",
  [
   "Pytamy, co w ogóle można uznać za coś. Warunek zajmowania miejsca od razu wykluczyłby liczby.",
   "Rozumienie słowa „jednorożec” nie rozstrzyga jeszcze, czy cokolwiek temu pojęciu odpowiada.",
   "Uporządkowanie przedmiotów, zdarzeń i własności wymaga kryteriów odróżniania ich od siebie.",
   "Pytanie o zależność dźwięku od słuchacza wykracza poza sam spis rzeczy i dotyczy budowy rzeczywistości."
  ]
 ],
 "162": 161,
 "163": 161,
 "164": 161,
 "165": [
  165,
  "Co pozostaje, gdy jabłko zmienia kolor?",
  [
   "W klasycznej analizie to samo jednostkowe jabłko jest nosicielem kolejnych, różnych określeń.",
   "Aby wskazać istotę, trzeba wyjaśnić, bez czego coś przestałoby być rzeczą danego rodzaju.",
   "Przejście od zieleni do czerwieni sugeruje, że ta konkretna barwa może minąć bez zniszczenia rzeczy.",
   "Możemy pytać, co wspólnego mają dwa czerwone jabłka i czy ich podobieństwo wymaga wspólnego składnika."
  ]
 ],
 "166": 165,
 "167": 165,
 "168": 165,
 "169": [
  169,
  "Ile czerwieni znajduje się na dwóch jednakowo czerwonych kartkach?",
  [
   "Realista może uznać jedną powtarzalną własność, która przysługuje obu kartkom.",
   "Każda kartka ma własne położenie i historię. Zniszczenie jednej pozostawia drugą.",
   "Zwolennik tropów odróżni tę konkretną czerwień jednej kartki od dokładnie podobnej czerwieni drugiej."
  ]
 ],
 "170": 169,
 "171": 169,
 "172": [
  172,
  "Co właściwie klasyfikujemy, badając bryłkę złota?",
  [
   "O przynależności do rodzaju może rozstrzygać skład, choć barwa myli obserwatora.",
   "Złota bryłka, jej ciężar i zdarzenie jej stopienia należą do różnych kategorii opisu bytu.",
   "To bryłce przypisujemy zarazem masę, kształt i temperaturę. Każda z tych cech opisuje ten sam przedmiot.",
   "Czy po odjęciu wszystkich cech pozostałoby jeszcze coś, w czym cechy tkwią? Teorie podłoża próbują to wyjaśnić."
  ]
 ],
 "173": 172,
 "174": 172,
 "175": 172,
 "176": [
  176,
  "Co zmienia się, kiedy z nasiona wyrasta dąb?",
  [
   "Składniki mogą wejść w skład różnych organizmów. Ich wykaz pozostawia otwarte pytanie o organizację całości.",
   "Zasada organizacji żywego dębu wyjaśnia współdziałanie części, którego nie obserwujemy w stosie drewna.",
   "Materia i forma są dwiema zasadami wyjaśniania jednego konkretnego organizmu. Trudno traktować je jak dwa oddzielne kawałki drzewa.",
   "Kiedy korzenie rzeczywiście pobierają wodę, zdolność organizmu ujawnia się w działaniu.",
   "Żołądź może rozwinąć się w dąb w sprzyjających warunkach. Kamień nie ma takiej wewnętrznej zdolności."
  ]
 ],
 "177": 176,
 "178": 176,
 "179": 176,
 "180": 176,
 "181": [
  181,
  "Czy po stu naprawach mamy ten sam rower?",
  [
   "Dwa egzemplarze z jednej serii można odróżnić dzięki osobnym dziejom produkcji i użytkowania.",
   "Dwa zdjęcia wykonane w odstępie lat mogą przedstawiać jeden egzemplarz, choć jego wygląd się zmienił.",
   "Doskonała replika może zgadzać się z oryginałem pod każdym badanym względem wyglądu i pozostać drugim egzemplarzem.",
   "Problem polega na wskazaniu, które zmiany części dają się pogodzić z dalszym istnieniem rzeczy.",
   "W tym ujęciu cały rower jest obecny zarówno w chwili zakupu, jak i podczas późniejszej naprawy.",
   "Rower można ująć jako całość rozciągłą w czasie, której wcześniejsze i późniejsze części czasowe mają różne koła."
  ]
 ],
 "182": 181,
 "183": 181,
 "184": 181,
 "185": 181,
 "186": 181,
 "187": [
  187,
  "Co staje się z posągiem po przetopieniu brązu?",
  [
   "Pytanie, czy dłoń posągu jest jego częścią i jak części tworzą całość, dotyczy relacji części do całości.",
   "Trzeba ustalić, dlaczego odpowiednio ułożone fragmenty tworzą jeden posąg, a rozsypane mogą go już nie tworzyć.",
   "Bryła brązu może przetrwać utratę kształtu posągu. Ta różnica losów motywuje odróżnianie rzeczy od konstytuującej ją materii.",
   "Przetopienie można umiejscowić w czasie i wskazać jego uczestników. Jest czymś, co przydarzyło się materiałowi."
  ]
 ],
 "188": 187,
 "189": 187,
 "190": 187,
 "191": [
  191,
  "Co opisujemy, mówiąc o premierze sztuki?",
  [
   "Próby przedstawienia można podzielić na fazy. Każda wnosi coś do przebiegu przygotowań.",
   "Możliwość odwołania premiery można rozważać także wtedy, gdy premiera odbyła się zgodnie z planem.",
   "Zdanie o odwołaniu opisuje fakt jedynie wtedy, gdy do odwołania rzeczywiście doszło.",
   "Liczba aktów może być ta sama w wielu sztukach. Pytanie o miejsce liczby trzy jest inne niż pytanie o miejsce sceny.",
   "Bilet pozostawiony w kieszeni można znaleźć, przenieść i zniszczyć w określonym miejscu i czasie.",
   "Hamlet występuje w dramacie, choć poszukiwanie jego nazwiska w rejestrze aktorów prowadziłoby do pomyłki."
  ]
 ],
 "192": 191,
 "193": 191,
 "194": 191,
 "195": 191,
 "196": 191,
 "197": [
  197,
  "Co znaczy, że w pudełku nie ma nic?",
  [
   "Gramatyka zdania może zwodzić. „Nic” nie musi nazywać dodatkowego przedmiotu leżącego w środku.",
   "Dziura w pokrywie wymaga jakiegoś materiału, w którym jest dziurą. Zależność może być jednostronna.",
   "Pudełko jest puste dlatego, że nie zawiera żadnego przedmiotu. Pytamy tu o podstawę faktu, a nie wcześniejsze zdarzenie.",
   "Teoria uznaje określone fakty za podstawowe, jeśli ich zachodzenia nie wyprowadza z bardziej pierwotnej warstwy bytu."
  ]
 ],
 "198": 197,
 "199": 197,
 "200": 197,
 "201": [
  201,
  "Co wyjaśnia powstanie ceramicznego naczynia?",
  [
   "Pytanie o to, co wywołało pęknięcie, może wymagać porównania wypału z nagłą zmianą temperatury i bez niej.",
   "Glina pomaga wyjaśnić, dlaczego surowe naczynie daje się kształtować i jak reaguje na wypał.",
   "Układ dna i ścian wyjaśnia, dlaczego ta porcja gliny tworzy pojemnik.",
   "Garncarz, obracając koło i naciskając glinę, inicjuje proces prowadzący do uzyskania kształtu.",
   "Zamiar przechowywania wody wyjaśnia wybór szczelnych ścianek i odpowiednio wąskiej szyjki."
  ]
 ],
 "202": 201,
 "203": 201,
 "204": 201,
 "205": 201,
 "206": [
  206,
  "Czy z kruchości szklanki wynika, że kiedyś pęknie?",
  [
   "Prawo przyrody ma tłumaczyć również przypadki jeszcze niezaobserwowane. Sama lista znanych stłuczeń tego nie zapewnia.",
   "Kruchość może przysługiwać szklance, której nigdy nie upuszczono. Potrzebne warunki mogły się nie pojawić.",
   "Przypisanie rzeczy mocy ma wyjaśnić, dzięki czemu w odpowiednich okolicznościach może ona wywołać określony skutek.",
   "Przy ustalonych prawach i pełnym stanie świata dalszy bieg zdarzeń byłby jeden, choć nie potrafilibyśmy go obliczyć.",
   "Wiele dopuszczalnych przyszłości przy identycznym pełnym stanie początkowym to mocniejsza teza niż brak wiedzy o szczegółach upadku.",
   "Przekonanie, że szklanka pęknie niezależnie od środków ostrożności, pomija możliwość, że właśnie ostrożność zmieni wynik."
  ]
 ],
 "207": 206,
 "208": 206,
 "209": 206,
 "210": 206,
 "211": 206,
 "212": [
  212,
  "Jak własności obrazu zależą od układu pikseli?",
  [
   "Jeśli cechy wizualne superweniują na pikselach w ustalonych warunkach, różnica tych cech wymaga jakiejś różnicy pikseli.",
   "Redukcja wymaga mocniejszego wyjaśnienia, czym są cechy obrazu w kategoriach jego podstawy. Sama współzmienność nie wystarcza.",
   "Rozpoznawalny kontur pojawia się dopiero przy odpowiedniej organizacji punktów. Czy jest nieredukowalny, wymaga odrębnego argumentu."
  ]
 ],
 "213": 212,
 "214": 212,
 "215": [
  215,
  "Ile podstawowych rodzajów rzeczy trzeba przyjąć, aby wyjaśnić doświadczenie?",
  [
   "Jedność podstawy bytu może iść w parze z ogromną różnorodnością obserwowanych rzeczy.",
   "Przyjęcie dwóch zasadniczych porządków rodzi pytanie o możliwość ich wzajemnego oddziaływania.",
   "Wielość nieredukowalnych rodzajów wymaga kryterium odróżnienia różnicy podstawowej od różnicy opisu.",
   "Zwolennik materializmu szuka podstawy świadomości w materialnej organizacji świata, choć samo pojęcie materii historycznie się zmieniało.",
   "Zakres tego, co fizyczne, może obejmować pola oraz inne obiekty teorii fizycznych niewyobrażalne jako drobiny tworzywa.",
   "Idealista może uzależnić istnienie świata przedmiotów od tego, co umysłowe, bez utożsamiania go z prywatną fantazją jednostki."
  ]
 ],
 "216": 215,
 "217": 215,
 "218": 215,
 "219": 215,
 "220": 215,
 "221": [
  221,
  "Czy przedmiot istnieje tak, jak go poznajemy?",
  [
   "U Kanta przestrzenny charakter przedmiotu doświadczenia wiąże się z warunkami naszej zmysłowości. Pozostaje miejsce na empiryczną realność rzeczy.",
   "Realista może sądzić, że istnieje określony stan rzeczy nawet tam, gdzie żadna dostępna metoda nie pozwoli nam go rozpoznać.",
   "Antyrealista w określonej dziedzinie może zakwestionować sens prawdy całkowicie niezależnej od warunków jej rozpoznania."
  ]
 ],
 "222": 221,
 "223": 221,
 "224": [
  224,
  "Co łączy wszystkie trójkąty?",
  [
   "Nominalista szuka sposobu wyjaśnienia wspólnego orzekania bez przyjmowania osobnego uniwersalnego bytu.",
   "Realista może wskazać jedną własność trójkątności, którą egzemplifikuje wiele różnych figur.",
   "Konceptualista wiąże ogólność z pojęciem pozwalającym rozpoznawać rozmaite figury jako należące do jednej klasy."
  ]
 ],
 "225": 224,
 "226": 224,
 "227": [
  227,
  "Jakie odpowiedzi można dać na pytanie o relację Boga i świata?",
  [
   "Klasyczny teista może ujmować świat jako zależny w istnieniu od osobowego Stwórcy.",
   "Deista może przyjąć boskie źródło ładu przyrody i zarazem odrzucać późniejsze nadzwyczajne interwencje.",
   "W ujęciu panteistycznym pytanie, gdzie kończy się świat i zaczyna Bóg, podważa samą zasadę ich utożsamienia.",
   "Panenteista uznaje świat za zawarty w Bogu, zachowując możliwość, że boska rzeczywistość go przekracza.",
   "W mocnym sensie ateista zaprzecza istnieniu Boga. W szerszym użyciu termin obejmuje również sam brak wiary.",
   "Pytanie o możliwość wiedzy można oddzielić od pytania o wiarę. Ktoś może wierzyć, a zarazem wątpić w dostępność rozstrzygającego dowodu."
  ]
 ],
 "228": 227,
 "229": 227,
 "230": 227,
 "231": 227,
 "232": 227,
 "233": [
  233,
  "Czy ograniczoność stworzenia wystarcza do wyjaśnienia cierpienia?",
  [
   "Próba pogodzenia zła z dobrocią i mocą Boga musi wyjaśnić także rozmiar i rozkład cierpień.",
   "Skończoność bytu oznacza brak pełni doskonałości. Od takiego ograniczenia do konkretnej krzywdy prowadzi jeszcze długa droga argumentacyjna."
  ]
 ],
 "234": 233,
 "235": [
  235,
  "Czy przesunięcie całego wszechświata o metr zmieniłoby cokolwiek?",
  [
   "Przy niezależnie istniejącej przestrzeni można odróżnić położenia absolutne mimo zachowania wszystkich odległości między ciałami.",
   "Jeżeli przestrzeń wyczerpuje się w relacjach ciał, takie przesunięcie nie ustanawia odmiennej konfiguracji."
  ]
 ],
 "236": 235,
 "237": [
  237,
  "Co zmienia się, gdy wczorajszy koncert staje się coraz odleglejszy?",
  [
   "Ten sam koncert był przyszły, stał się teraźniejszy i przeszedł do przeszłości. Ten opis wymaga zmiennej perspektywy czasowej.",
   "Koncert pozostaje późniejszy od próby i wcześniejszy od recenzji niezależnie od dnia wypowiedzi.",
   "Prezentysta musi wyjaśnić, co czyni prawdziwym dzisiejsze zdanie o koncercie, który już nie istnieje.",
   "Eternalista przyznaje wydarzeniom różnych chwil równy status istnienia. Nie oznacza to, że wszystkie zachodzą równocześnie."
  ]
 ],
 "238": 237,
 "239": 237,
 "240": 237,
 "241": [
  241,
  "Czego brakuje trafnemu odczytowi zatrzymanego zegara?",
  [
   "Jeżeli spojrzymy akurat o właściwej godzinie, trafimy w prawdę przypadkiem. Ten traf podaje w wątpliwość przypisanie wiedzy.",
   "Pasażer może szczerze uznawać wskazaną godzinę również minutę później, gdy będzie już w błędzie.",
   "Dobre wcześniejsze doświadczenia z zegarem przemawiają za zaufaniem, lecz informacja o awarii zmieniłaby ocenę tych racji.",
   "O prawdziwości wypowiedzi rozstrzyga rzeczywista godzina w chwili odczytu, nawet jeśli mechanizm stoi.",
   "Całkowite poczucie pewności może przetrwać awarię mechanizmu. Należy odróżnić stanowczość sądu od jego odporności na błąd."
  ]
 ],
 "242": 241,
 "243": 241,
 "244": 241,
 "245": 241,
 "246": [
  246,
  "Jak rozróżnić źródło przekonania i sposób jego uzasadnienia?",
  [
   "Coś może wydawać się natychmiast jasne, zanim jeszcze sprawdzimy, czy intuicja nie pomija wyjątku.",
   "Ślad na śniegu wspiera hipotezę o przejściu zwierzęcia w takim stopniu, w jakim wyklucza konkurencyjne wyjaśnienia.",
   "Możemy nauczyć się liczenia na kamykach, a następnie uzasadnić wynik bez dalszego odwołania do tych obserwacji.",
   "Do ustalenia liczby kamieni na konkretnej plaży sama umiejętność liczenia nie wystarcza. Potrzebne są dane.",
   "Przy ustalonym znaczeniu „kawaler” informacja o niepozostawaniu w małżeństwie zawiera się w pojęciu.",
   "Zdanie „Kawaler mieszka na wyspie” wnosi wiadomość, której nie wyczytamy z definicji użytych słów."
  ]
 ],
 "247": 246,
 "248": 246,
 "249": 246,
 "250": 246,
 "251": 246,
 "252": [
  252,
  "Czy doświadczenie może dostarczyć całej wiedzy?",
  [
   "Racjonalista pyta, jak skończona seria obserwacji mogłaby ustanowić konieczność twierdzenia matematycznego.",
   "Empirysta może badać, jakie doświadczenia pozwalają nabyć treść pojęcia i usprawiedliwić sąd o świecie.",
   "Sceptyk może zażądać wykazania, że obserwacja pozwala odróżnić rzeczywistość od doskonałego złudzenia.",
   "Fallibilista dopuszcza wiedzę mimo możliwości błędu. Potrzebuje jednak kryterium odróżnienia dostatecznych podstaw od zgadywania."
  ]
 ],
 "253": 252,
 "254": 252,
 "255": 252,
 "256": [
  256,
  "Gdzie kończy się pytanie o racje naszego przekonania?",
  [
   "Przekonania podstawowe mogą czerpać uzasadnienie bezpośrednio z doświadczenia i stanowić oparcie innych przekonań.",
   "O sile przekonania może decydować jego miejsce w spójnej sieci wyjaśnień. Wyzwaniem pozostaje możliwość wielu spójnych fikcji.",
   "Infinitysta dopuszcza niekończący się ciąg dalszych, niepowtarzających się racji. Problemem staje się ich dostępność skończonemu podmiotowi.",
   "Proces zwykle prowadzący do prawdy może uzasadniać wynik, choć użytkownik nie potrafi opisać mechanizmu jego działania."
  ]
 ],
 "257": 256,
 "258": 256,
 "259": 256,
 "260": [
  260,
  "Dlaczego dwie osoby o takich samych wrażeniach mogą różnić się poznawczo?",
  [
   "W wersji odwołującej się do dostępnych racji obie osoby mają równie dobre podstawy, jeśli nie mogą rozpoznać różnicy.",
   "Rzeczywista sprawność przyrządu może mieć znaczenie dla uzasadnienia, choć użytkownik nie ma do niej bezpośredniego dostępu.",
   "Trafna ocena dokonana dzięki wyszkoleniu obserwatora pozwala przypisać sukces jego kompetencji.",
   "Kiedy obserwator przypadkiem trafia na jedyną prawdziwą stodołę pośród atrap, mógł bardzo łatwo się pomylić."
  ]
 ],
 "261": 260,
 "262": 260,
 "263": 260,
 "264": [
  264,
  "Jak sprawdzić, czy przekonanie byłoby odporne na pomyłkę?",
  [
   "Rozważ podobne sytuacje, w których nadal wierzysz w to samo. Czy w którejś pobliskiej sytuacji łatwo uwierzyłbyś fałszywie?",
   "Rozważ najbliższą sytuację, w której twierdzenie jest fałszywe. Czy nadal przyjąłbyś je tą samą metodą?",
   "Jeżeli wiem, że przedmiot jest kwadratem i poprawnie wyprowadzam stąd, że ma cztery boki, intuicyjnie wiedza powinna przejść na rozpoznaną konsekwencję."
  ]
 ],
 "265": 264,
 "266": 264,
 "267": [
  267,
  "Czy „wiem, że pociąg jedzie jutro” ma te same wymagania w każdej rozmowie?",
  [
   "Kontekstualista może wiązać zmianę standardu przypisywania wiedzy z tym, jakie możliwości pomyłki rozmówcy właśnie rozważają.",
   "Inwariantysta może zachować stałe znaczenie „wie”, tłumacząc różnice gotowością do wypowiedzenia zdania albo innymi czynnikami.",
   "Można przyjąć wiedzę jako podstawowe pojęcie wyjaśniające inne pojęcia epistemiczne, zamiast definiować ją przez zestaw prostszych warunków."
  ]
 ],
 "268": 267,
 "269": 267,
 "270": [
  270,
  "W jakim sensie można znać miasto?",
  [
   "Bezpośrednie obcowanie z placem daje znajomość jego wyglądu i atmosfery, której opis może nie oddać.",
   "Turysta może wskazać cel jako najstarszy zachowany budynek w mieście, choć nigdy go nie widział.",
   "Umiejętność trafienia na dworzec ujawnia się w działaniu również wtedy, gdy trudno opisać drogę.",
   "Wiedza, że dworzec leży po wschodniej stronie rzeki, ma treść, którą można potwierdzić lub zanegować.",
   "Kto nie wie o istnieniu drugiej stacji, może nawet nie zauważyć, że jego pytanie o dworzec jest niejednoznaczne."
  ]
 ],
 "271": 270,
 "272": 270,
 "273": 270,
 "274": 270,
 "275": [
  275,
  "Co właściwie sprawdzasz po lekturze trudnej książki?",
  [
   "Przewidywanie własnego wyniku i późniejsze porównanie go z próbą odtworzenia pozwala ocenić trafność samooceny.",
   "Zwracając uwagę na aktualne znużenie, obserwujesz własny stan. Rozpoznanie jego przyczyny wymaga dalszych danych.",
   "Ustalenie, jakie argumenty naprawdę cię przekonują, może wymagać zestawienia deklaracji z powtarzającymi się wyborami."
  ]
 ],
 "276": 275,
 "277": 275,
 "278": [
  278,
  "Co zrobić, jeśli równie kompetentny badacz dochodzi do innego wniosku?",
  [
   "Najpierw ustal, czy dysponujecie porównywalną wiedzą i tymi samymi danymi. Inaczej pozorny spór równych sobie ma prostsze wyjaśnienie.",
   "Informacja o pomyłce w kodowaniu może odebrać badaniu siłę dowodową bez wykazania fałszu samej hipotezy.",
   "Rozpoznanie granic własnej oceny pozwala skalibrować pewność, bez automatycznego podporządkowania się drugiej osobie."
  ]
 ],
 "279": 278,
 "280": 278,
 "281": [
  281,
  "Co widzimy, patrząc na drzewo przez szybę?",
  [
   "Barwa i kształt pojawiają się w określonym oświetleniu. Zmiana warunków pozwala badać, jak powstaje spostrzeżenie.",
   "Dla realisty bezpośredniego drzewo samo jest przedmiotem widzenia, chociaż percepcja wymaga światła i pracy układu nerwowego.",
   "Realista pośredni tłumaczy dostęp do drzewa za pośrednictwem jego umysłowej reprezentacji.",
   "Zwolennik danych zmysłowych może wskazać bezpośrednio daną plamę zieleni również wtedy, gdy okaże się odbiciem."
  ]
 ],
 "282": 281,
 "283": 281,
 "284": 281,
 "285": [
  285,
  "Jak zinterpretować widok jabłka, którego być może nie ma?",
  [
   "Wypowiedź o jabłku można próbować analizować przez możliwe doznania przy zmianie położenia lub dotknięciu przedmiotu.",
   "Choć widzenie i łudząco podobna halucynacja mogą być nierozróżnialne dla obserwatora, ich natura może być zasadniczo odmienna.",
   "Możemy rozróżniać odcienie, dla których nie mamy jeszcze odpowiednich pojęć. Spór dotyczy tego, czy samą treść widzenia tworzą pojęcia."
  ]
 ],
 "286": 285,
 "287": 285,
 "288": [
  288,
  "Jak odróżnić błąd spostrzeżenia od błędu pamięci?",
  [
   "Patyk jest w wodzie, lecz wydaje się złamany. Istniejącemu przedmiotowi przypisujemy niewłaściwy kształt.",
   "Możemy doświadczać widoku patyka mimo braku odpowiadającego mu przedmiotu w otoczeniu.",
   "Wspomnienie własnej wizyty nad jeziorem łączy treść zdarzenia z perspektywą osoby, która go doświadczyła.",
   "Wiedza o załamaniu światła może pozostać, choć dawno zapomnieliśmy, gdzie i od kogo ją uzyskaliśmy."
  ]
 ],
 "289": 288,
 "290": 288,
 "291": 288,
 "292": [
  292,
  "Co uzasadnia zaufanie do czyjejś relacji?",
  [
   "Relacja świadka pozwala dowiedzieć się czegoś o zdarzeniu, którego sami nie obserwowaliśmy.",
   "Polegając na rozmówcy, zakładamy między innymi jego szczerość oraz zdolność trafnego rozpoznania sytuacji.",
   "Opinia badacza może stanowić szczególną rację za zmianą zdania w zakresie, w którym uznajemy jego przewagę poznawczą.",
   "Umiejętność rozróżniania autentycznych i podrobionych obrazów można badać na próbie obiektów o niezależnie ustalonym pochodzeniu."
  ]
 ],
 "293": 292,
 "294": 292,
 "295": 292,
 "296": [
  296,
  "Kto zna wynik wielkiego eksperymentu?",
  [
   "Projektant aparatury, statystyk i obserwator dostarczają odmiennych kompetencji. Żaden nie musi samodzielnie odtworzyć całego badania.",
   "Rozproszone informacje mogą wspólnie uzasadniać wynik, choć żadna osoba nie ma dostępu do wszystkich danych.",
   "Procedura przyjęcia raportu pozwala przypisać instytucji oficjalne stanowisko nawet przy sprzeciwie niektórych jej członków."
  ]
 ],
 "297": 296,
 "298": 296,
 "299": [
  299,
  "Dlaczego doświadczenie pracownika może zniknąć z raportu?",
  [
   "Krzywda dotyczy pozycji pracownika jako kogoś zdolnego przekazywać wiedzę i interpretować własne położenie.",
   "Przełożeni mogą zaniżyć wiarygodność relacji pod wpływem uprzedzeń wobec grupy pracownika.",
   "Brak wspólnie dostępnych pojęć do nazwania systematycznego poniżania może wynikać z wykluczenia poszkodowanych z tworzenia kategorii opisu."
  ]
 ],
 "300": 299,
 "301": 299,
 "302": [
  302,
  "Jak badać tę samą fabrykę z różnych perspektyw?",
  [
   "Położenie obserwatora wpływa na widoczne szczegóły. Pracownik nocnej zmiany zauważy zjawiska niewidoczne podczas wizyty w południe.",
   "Krytyczna analiza doświadczeń marginalizowanej grupy może ujawnić założenia dominującego opisu. Sama przynależność do grupy nie gwarantuje trafności.",
   "Udostępnienie sposobu zbierania danych umożliwia wykrywanie wpływu uprzedzeń samego badacza.",
   "Jeśli wielu obserwatorów może wspólnie sprawdzić wynik, osiągamy kontrolę międzyosobową. Zgodność całej grupy nadal może wynikać ze wspólnego błędu."
  ]
 ],
 "303": 302,
 "304": 302,
 "305": 302,
 "306": [
  306,
  "Dlaczego samo dodanie źródła o odmiennym stanowisku czasem nie pomaga?",
  [
   "Jeżeli przyczyną jest brak kontaktu z alternatywnymi opiniami, poszerzenie zbioru źródeł może wystarczyć.",
   "Jeśli grupa z góry dyskredytuje wszystkich krytyków, każda krytyka może wzmacniać wcześniejsze przekonanie o wrogości otoczenia.",
   "Można badać, kto podtrzymuje niewiedzę, na przykład przez finansowanie pozornych sporów wokół dobrze ustalonego faktu."
  ]
 ],
 "307": 306,
 "308": 306,
 "309": [
  309,
  "Czy można polegać na wyniku programu, którego działania się nie rozumie?",
  [
   "Nawet dostęp do kodu nie gwarantuje, że człowiek zdoła prześledzić każdy krok konkretnego obliczenia.",
   "Traktując komunikat maszyny jak relację, trzeba ustalić, czy i w jakim sensie można jej przypisać zobowiązanie do prawdomówności.",
   "Uznanie cudzego wyniku ze względu na przewagę poznawczą wymaga racji przemawiających za rzeczywistym istnieniem tej przewagi.",
   "Automatyczna klasyfikacja może odsunąć od oceny osobę mającą unikatową wiedzę o własnej sytuacji.",
   "Trafność należy badać w warunkach odpowiadających zastosowaniu. Świetne wyniki na innym rodzaju danych mogą wprowadzać w błąd."
  ]
 ],
 "310": 309,
 "311": 309,
 "312": 309,
 "313": 309,
 "314": [
  314,
  "Co powinien zrobić badacz przed ogłoszeniem nieoczekiwanego wyniku?",
  [
   "Warto udokumentować sposób kontroli pomiaru, aby inni mogli ocenić staranność badacza.",
   "Pominięcie łatwo dostępnego ostrzeżenia o awarii może czynić badacza odpowiedzialnym za własny brak wiedzy.",
   "Zaskakujący wyjątek może pobudzić poszukiwanie mechanizmu, zamiast skłaniać do odrzucenia wyniku.",
   "Kto rozumie zależność, potrafi często przewidzieć, jak zmiana jednego czynnika wpłynie na pozostałe.",
   "Wskazanie mechanizmu powstawania zakłócenia pomaga odpowiedzieć, dlaczego wystąpiło właśnie przy tym pomiarze.",
   "Hipotezę o nowym zjawisku trzeba zestawić z realnymi rywalkami, takimi jak usterka lub błąd doboru próby.",
   "W raporcie można podać zakres możliwych wartości i wskazać, z czego wynika niepewność."
  ]
 ],
 "315": 314,
 "316": 314,
 "317": 314,
 "318": 314,
 "319": 314,
 "320": 314,
 "321": [
  321,
  "Jak dwie nazwy mogą prowadzić do tego samego obiektu?",
  [
   "Aby zrozumieć wyrażenie, trzeba znać sposób jego użycia. Sam gest wskazania planety może zostawić wiele wątpliwości.",
   "„Gwiazda Poranna” i „Gwiazda Wieczorna” przedstawiają Wenus za pomocą różnych sposobów jej rozpoznawania.",
   "Przedmiotem, do którego odnoszą się oba określenia, jest ta sama planeta.",
   "W jednej z konwencji semantycznych nazwa denotuje swój obiekt, zaś predykat pozwala wskazać zbiór obiektów spełniających warunek."
  ]
 ],
 "322": 321,
 "323": 321,
 "324": 321,
 "325": [
  325,
  "Czy określenie „najwyższy budynek miasta” działa jak nazwa własna?",
  [
   "Reguła wyznaczania najwyższego budynku może pozostać stała mimo zmian zabudowy.",
   "Po ukończeniu nowego wieżowca zmieni się obiekt spełniający opis, choć słowa pozostaną te same.",
   "Nazwa wieżowca może nadal wskazywać ten sam budynek po utracie rekordu wysokości.",
   "Opis zakładający jeden najwyższy budynek napotyka problem, gdy dwa mają identyczną rekordową wysokość."
  ]
 ],
 "326": 325,
 "327": 325,
 "328": 325,
 "329": [
  329,
  "Co trzeba wiedzieć, żeby zrozumieć „Połóż to tutaj”?",
  [
   "„Tutaj” wskazuje różne miejsca w zależności od okoliczności wypowiedzi. Reguła użycia słowa może pozostawać stała.",
   "Aby zidentyfikować „to”, odbiorca może potrzebować gestu, spojrzenia albo wcześniej ustalonego wspólnego przedmiotu uwagi."
  ]
 ],
 "330": 329,
 "331": [
  331,
  "Jak rozumiemy zdanie, którego nigdy wcześniej nie słyszeliśmy?",
  [
   "„Pies goni kota” i „Kot goni psa” różnią się znaczeniem dzięki sposobowi połączenia tych samych składników.",
   "Rozumienie słowa „kredyt” może zależeć od sieci powiązań z długiem, spłatą i zobowiązaniem.",
   "Atomista szuka sposobu ustalenia treści pojedynczego pojęcia niezależnie od rozległej sieci innych przekonań."
  ]
 ],
 "332": 331,
 "333": 331,
 "334": [
  334,
  "Co bada językoznawca w zdaniu „Tu jest zimno”?",
  [
   "Po ustaleniu miejsca i standardu temperatury można wskazać, w jakiej sytuacji wypowiedź byłaby prawdziwa.",
   "Reguły znaczenia określają między innymi, że „tu” wymaga ustalenia miejsca z kontekstu.",
   "Słuchacz może potraktować wypowiedź jako prośbę o zamknięcie okna, chociaż nikt nie wymienił okna.",
   "Analiza połączeń wyrazów pozostaje możliwa nawet wtedy, gdy miejsce wypowiedzi jest nieznane."
  ]
 ],
 "335": 334,
 "336": 334,
 "337": 334,
 "338": [
  338,
  "Co robi osoba mówiąca „Ostrzegam, lód jest cienki”?",
  [
   "Wygłoszenie tych słów w odpowiednich okolicznościach stanowi działanie wobec słuchacza.",
   "Można wyodrębnić samo wypowiedzenie zrozumiałych słów o określonej treści.",
   "Ostrzeżenie może zostać skutecznie przekazane, chociaż odbiorca je zlekceważy.",
   "Wywołanie strachu lub skłonienie do odwrotu to możliwe skutki ostrzeżenia. Reakcja zależy także od odbiorcy."
  ]
 ],
 "339": 338,
 "340": 338,
 "341": 338,
 "342": [
  342,
  "Co można przekazać poza dosłowną treścią zdania?",
  [
   "W odpowiednich okolicznościach „Obiecuję, że wrócę” samo ustanawia zobowiązanie mówiącego.",
   "„Ewa znów śpiewa” sugeruje, że śpiewała wcześniej. Takie założenie może przetrwać również w pytaniu.",
   "„Niektórzy zdali” często sugeruje, że nie wszyscy. Dopowiedzenie „a może nawet wszyscy” może tę sugestię odwołać.",
   "W klasycznej analizie słowo „ale” sygnalizuje kontrast, choć główna treść obu połączonych twierdzeń pozostaje taka jak przy „i”.",
   "Pytanie o godzinę i odpowiedź „Właśnie odjechał ostatni tramwaj” mogą się łączyć dzięki wspólnej znajomości rozkładu."
  ]
 ],
 "343": 342,
 "344": 342,
 "345": 342,
 "346": 342,
 "347": [
  347,
  "Jak dziecko uczy się, co znaczy „ruch” w grze?",
  [
   "Dopiero uczestnictwo pokazuje, kiedy „twój ruch” jest zachętą, ponagleniem albo przypomnieniem kolejności.",
   "Wspólne zwyczaje czekania na kolej i reagowania na pomyłki stanowią tło rozumienia słów.",
   "Możliwość poprawienia błędnego posunięcia odróżnia stosowanie reguły od przekonania gracza, że postępuje właściwie.",
   "Szachy, berek i pasjans łączą się częściowo pokrywającymi się podobieństwami. Poszukiwanie jednej cechy definicyjnej może być mylące."
  ]
 ],
 "348": 347,
 "349": 347,
 "350": 347,
 "351": [
  351,
  "Skąd wiadomo, że znak zastosowano poprawnie?",
  [
   "Przy znaku odnoszonym do doznania dostępnego tylko autorowi powstaje trudność odróżnienia poprawnego użycia od wrażenia poprawności.",
   "Różne podręczniki przekładu mogą odmiennie dzielić świat na przedmioty, pozostając zgodne z tymi samymi reakcjami rozmówców.",
   "Rozumienie obcej wypowiedzi wymaga wspólnego ustalania znaczeń i przekonań na podstawie zachowania w obserwowalnych sytuacjach."
  ]
 ],
 "352": 351,
 "353": 351,
 "354": [
  354,
  "Co decyduje o treści słowa lub wypowiedzi?",
  [
   "Dwie osoby o identycznych opisach wewnętrznych mogą używać nazwy substancji inaczej ze względu na odmienne otoczenie.",
   "Internalista szuka treści określonej przez stany samego użytkownika, którą zachowaliby jego wewnętrznie identyczni odpowiednicy.",
   "Rozumienie „szkarłatny” ujawnia się w gotowości do przejścia od tego określenia do „czerwony”.",
   "Wypowiedź dezaprobaty może przede wszystkim wyrażać postawę mówiącego wobec działania.",
   "W analizie referencjalnej kluczowe jest ustalenie, jaki wkład wskazany przedmiot wnosi do treści zdania.",
   "Można rozróżnić rozpatrywanie scenariusza jako rzeczywistego i jako alternatywy względem już ustalonego świata. Zmienia to sposób badania odniesienia."
  ]
 ],
 "355": 354,
 "356": 354,
 "357": 354,
 "358": 354,
 "359": 354,
 "360": [
  360,
  "Co oceniamy, gdy pytamy, czy wypowiedź jest prawdziwa?",
  [
   "Różne zdania mogą wyrażać treść, którą można przyjąć, zanegować albo w którą można wątpić.",
   "Ocena „Na podwórku stoi rower” zależy od tego, jak rzeczy mają się na podwórku.",
   "Koherentysta pyta o miejsce przekonania w odpowiednio powiązanym systemie. Trudność stwarzają spójne, wzajemnie niezgodne systemy.",
   "W tradycji pragmatycznej można wiązać prawdę z wynikiem trwałego, samokorygującego się dociekania. Doraźna wygoda to za mało."
  ]
 ],
 "361": 360,
 "362": 360,
 "363": 360,
 "364": [
  364,
  "Co dodaje wyrażenie „to prawda, że…”?",
  [
   "Predykat prawdy pozwala objąć jedną aprobatą wszystkie twierdzenia raportu bez wypisywania każdego z osobna.",
   "Minimalista może próbować wyjaśnić użycie pojęcia prawdy przez proste równoważności i ich konsekwencje.",
   "Zgodnie z ujęciem identycznościowym prawdziwa treść i odpowiadający jej fakt mogą być jednym i tym samym.",
   "Pluralista rozważa, czy prawdziwość wypowiedzi matematycznych i empirycznych może być realizowana na różne sposoby.",
   "W zdaniu „«Śnieg jest biały» jest prawdziwe wtedy i tylko wtedy, gdy śnieg jest biały” najpierw wymieniamy zdanie, potem go używamy.",
   "Pytając, co w świecie czyni prawdziwym zdanie o pęknięciu szyby, szukamy ontologicznej podstawy tej prawdy."
  ]
 ],
 "365": 364,
 "366": 364,
 "367": 364,
 "368": 364,
 "369": 364,
 "370": [
  370,
  "Jakie trzy odrębne wymagania można postawić zdaniu p?",
  [
   "Zasada semantyczna przypisuje każdemu rozważanemu zdaniu dokładnie jedną z dwóch wartości logicznych.",
   "Schemat p ∨ ¬p głosi, że zachodzi p lub jego negacja. Jego status zależy od przyjętej logiki.",
   "Formuła ¬(p ∧ ¬p) wyklucza łączne zachodzenie p i jego negacji w tym samym sensie."
  ]
 ],
 "371": 370,
 "372": 370,
 "373": [
  373,
  "Dlaczego trudno ocenić zdanie „Ten zamek jest duży”?",
  [
   "Dla budowli granicznej trudno wskazać punkt, w którym kończą się średnie zamki i zaczynają duże.",
   "„Zamek” może oznaczać budowlę albo mechanizm. Ustalenie właściwego znaczenia usuwa ten rodzaj niepewności.",
   "Nawet przy znanych wymiarach reguły języka mogą nie przesądzić zastosowania słowa „duży”.",
   "Superwaluacjonista sprawdzi, czy wypowiedź jest prawdziwa przy każdym dopuszczalnym doprecyzowaniu. Rozbieżne wyniki pozostawiają przypadek graniczny."
  ]
 ],
 "374": 373,
 "375": 373,
 "376": 373,
 "377": [
  377,
  "Kiedy słowa „To prawdziwa perła” opisują biżuterię?",
  [
   "Wskazanie mówiącego współokreśla, do czego odnosi się słowo „to”.",
   "W sklepie i na festiwalu filmowym rozmówcy opierają się na innych wspólnych oczekiwaniach.",
   "W rozmowie z jubilerem chodzić może o pochodzenie konkretnego przedmiotu.",
   "Recenzent nazywa perłą znakomity film, przenosząc na niego wybrane skojarzenia z cennym przedmiotem.",
   "Po wyjątkowo nieudanym pokazie ta sama pochwała może komunikować dystans mówiącego. Rozstrzygają ton i okoliczności."
  ]
 ],
 "378": 377,
 "379": 377,
 "380": 377,
 "381": 377,
 "382": [
  382,
  "Na czym może polegać związek znaku z przedmiotem?",
  [
   "„Zdrowy człowiek” i „zdrowy posiłek” łączy relacja między stanem organizmu a tym, co mu sprzyja.",
   "Przy jednoznacznym użyciu „parzysty” zachowuje to samo kryterium w odniesieniu do różnych liczb całkowitych.",
   "Czerwień sygnalizatora nakazuje zatrzymanie dzięki przyjętej konwencji.",
   "Odcisk buta wskazuje na obecność kogoś dzięki fizycznemu związkowi z powstaniem śladu.",
   "Plan pomieszczenia przedstawia układ ścian przez zachowanie relacji przestrzennych w innej skali."
  ]
 ],
 "383": 382,
 "384": 382,
 "385": 382,
 "386": 382,
 "387": [
  387,
  "Jak znak zaczyna coś znaczyć dla odbiorcy?",
  [
   "Widok dymu prowadzi do rozpoznania możliwego ognia, a to może stać się kolejnym znakiem zagrożenia.",
   "W ujęciu Peirce’a interpretant to efekt znaczeniowy lub dalszy znak. Nie należy go utożsamiać z osobą patrzącą.",
   "W ujęciu Saussure’a zwracamy uwagę na postać wyrazu, dzięki której rozpoznajemy go w ciągu mowy.",
   "Pojęcie związane z postacią wyrazu trzeba odróżnić od konkretnego przedmiotu, który właśnie wskazujemy."
  ]
 ],
 "388": 387,
 "389": 387,
 "390": 387,
 "391": [
  391,
  "Dlaczego opis wydarzenia może się zmienić bez zmiany faktów?",
  [
   "Różne języki używają odmiennych brzmień na określenie tej samej rzeczy. Pojedynczy użytkownik nie może jednak dowolnie zmienić konwencji.",
   "Wartość określenia „ciepły” zależy częściowo od jego przeciwstawienia takim wyrazom jak „letni” i „gorący”.",
   "Wiadomość naukowa i komunikat urzędowy odmiennie wyznaczają, kto może zabrać głos i czego oczekuje się jako dowodu.",
   "Przesunięcie jednego wydarzenia na początek opowieści może uczynić z niego pozorną przyczynę całego późniejszego ciągu."
  ]
 ],
 "392": 391,
 "393": 391,
 "394": 391,
 "395": [
  395,
  "Jak uzasadnić interpretację dawnego wiersza?",
  [
   "Wiersz napisany wspólnie, poprawiony przez wydawcę i rozpowszechniany anonimowo ujawnia wielość ról w powstaniu tekstu.",
   "List poety może pomóc odtworzyć zamierzony sens. Trzeba jeszcze ustalić, czy zamiar znalazł wyraz w samym wierszu.",
   "Odczytanie wymagające pominięcia powtarzających się obrazów i zasad składni potrzebuje wyjątkowo mocnych racji.",
   "Początkowa hipoteza o sensie całości kieruje lekturą wersów. Zaskakujący wers może zmusić do przebudowy tej hipotezy.",
   "Spotkanie dawnego tekstu z dzisiejszym pytaniem może przekształcić oba sposoby rozumienia problemu.",
   "Wybór odpowiednika dla wieloznacznego terminu może przesądzić interpretację. Warto sprawdzić konsekwencje przekładu w kolejnych fragmentach."
  ]
 ],
 "396": 395,
 "397": 395,
 "398": 395,
 "399": 395,
 "400": 395,
 "401": [
  401,
  "Co właściwie badamy, gdy pytamy człowieka o doznanie czerwieni?",
  [
   "Zapamiętywanie, rozpoznawanie i wyobrażanie koloru to różne zdolności zaliczane do życia umysłowego.",
   "Pytanie, czy ktoś jest przytomny, dotyczy innego poziomu opisu niż pytanie, czy zauważył konkretny kolor.",
   "Interesuje nas, jak to jest widzieć czerwień z perspektywy patrzącej osoby.",
   "Sprawdzamy, czy informacja o kolorze może kierować wypowiedzią, planowaniem i świadomym wyborem.",
   "Jakościowy charakter czerwieni można porównywać z doznaniem błękitu. Spór dotyczy tego, czy tak rozumiane jakości wymagają osobnego wyjaśnienia."
  ]
 ],
 "402": 401,
 "403": 401,
 "404": 401,
 "405": 401,
 "406": [
  406,
  "Jak można myśleć o nieistniejącym mieście?",
  [
   "Myśl może być skierowana na Atlantydę, choć istnienie jej przedmiotu pozostaje niepotwierdzone.",
   "Mapa wyobrażonego miasta może pełnić w rozumowaniu funkcję zastępującą sam teren.",
   "Dwa różne obrazy mogą przedstawiać tę samą sytuację, na przykład port zasłonięty mgłą.",
   "Można wierzyć, wątpić lub mieć nadzieję, że miasto istnieje. Zmienia się stosunek do tej samej treści.",
   "Turysta może wiedzieć, że ktoś zabłądził, nie zdając sobie sprawy, że sam jest tą osobą. Rozpoznanie siebie zmienia działanie."
  ]
 ],
 "407": 406,
 "408": 406,
 "409": 406,
 "410": 406,
 "411": [
  411,
  "Czy ból może powodować cofnięcie dłoni?",
  [
   "Przyjęcie niematerialnego podmiotu myślenia rodzi pytanie o jego związek z ciałem.",
   "Można przypisać jednemu organizmowi dwa nieredukowalne rodzaje własności bez postulowania dwóch substancji.",
   "Jeśli uraz wywołuje przeżycie, a przeżycie powoduje ruch, trzeba wyjaśnić oddziaływanie w obie strony.",
   "Epifenomenalista może uznać ból za skutek procesów nerwowych. W tym ujęciu ruch ręki wywołują procesy fizyczne, a samo doznanie bólu nie wpływa na ich przebieg."
  ]
 ],
 "412": 411,
 "413": 411,
 "414": 411,
 "415": [
  415,
  "Czy człowiek i obca istota mogą doświadczać tego samego rodzaju bólu?",
  [
   "Utożsamienie rodzaju bólu z jednym typem procesu mózgowego napotyka problem odmiennie zbudowanych organizmów.",
   "Każdy konkretny epizod może być zdarzeniem fizycznym, chociaż różnym epizodom nie odpowiada jeden wspólny typ fizyczny.",
   "Funkcjonalista porównuje role stanów, w tym reakcję na uszkodzenie, wpływ na uwagę i unikanie zagrożenia.",
   "Ten sam rodzaj funkcji można spełniać za pomocą odmiennych struktur. Pytanie dotyczy tego, jak szeroko sięga taka możliwość."
  ]
 ],
 "416": 415,
 "417": 415,
 "418": 415,
 "419": [
  419,
  "Jaką rolę w wyjaśnianiu czynu odgrywa słowo „przekonanie”?",
  [
   "Można próbować przełożyć przypisanie przekonania na dyspozycje do określonych zachowań w rozmaitych warunkach.",
   "Eliminatywista rozważa, czy przyszła teoria naukowa może porzucić część potocznych kategorii mentalnych jako nietrafne.",
   "U Davidsona jednostkowe zdarzenie mentalne może być fizyczne, choć nie istnieją ścisłe prawa przekładające opisy mentalne na fizyczne."
  ]
 ],
 "420": 419,
 "421": 419,
 "422": [
  422,
  "Skąd bierze się świadomość złożonego organizmu?",
  [
   "Przyjęcie elementarnych aspektów doświadczenia w podstawowych składnikach natury rodzi problem ich połączenia w jedno przeżycie.",
   "Można postulować podstawowe własności przygotowujące grunt dla świadomości, które same jeszcze nie mają charakteru doświadczenia.",
   "Emergentysta pyta, czy odpowiedni poziom organizacji materii wprowadza autentycznie nowe własności mentalne."
  ]
 ],
 "423": 422,
 "424": 422,
 "425": [
  425,
  "Dlaczego uniosłem rękę, gdy chciałem zabrać głos?",
  [
   "Jeżeli zdarzenie fizyczne mające przyczynę ma wystarczającą przyczynę fizyczną, pełny opis ruchu powinien dać się zbudować na tym poziomie.",
   "Trzeba wyjaśnić, jak zamiar wpływa na ruch, jeśli procesy fizyczne już wystarczają do jego zajścia."
  ]
 ],
 "426": 425,
 "427": [
  427,
  "Czego jeszcze nie wiemy po opisaniu wszystkich reakcji organizmu na światło?",
  [
   "Pozostaje pytanie, jak przejść od kompletnego opisu mechanizmu do zrozumienia jakości konkretnego doznania.",
   "Można pytać, dlaczego przetwarzaniu informacji w ogóle towarzyszy jakiekolwiek przeżycie.",
   "Hipoteza ograniczeń poznawczych człowieka jest mocniejsza od przyznania, że obecnie nie mamy dobrego wyjaśnienia.",
   "Iluzjonista podważa sposób, w jaki intuicyjnie opisujemy własności doświadczenia. Musi wyjaśnić trwałość tego wrażenia."
  ]
 ],
 "428": 427,
 "429": 427,
 "430": 427,
 "431": [
  431,
  "Kiedy dostrzeżony bodziec staje się świadomy?",
  [
   "Według teorii wyższego rzędu istotne jest odpowiednie przedstawienie przez podmiot własnego stanu pierwszego rzędu.",
   "W modelach przestrzeni roboczej kluczowe jest szerokie udostępnienie informacji procesom pamięci, planowania i raportowania."
  ]
 ],
 "432": 431,
 "433": [
  433,
  "Jaką rolę odgrywają ciało i otoczenie podczas orientacji w mieście?",
  [
   "Sposób postrzegania schodów zależy od możliwości ruchowych ciała, w tym długości kroku.",
   "Jeśli stale używany notes pełni rolę pamięci, można pytać, czy stał się częścią samego procesu poznawczego.",
   "Orientacja może powstawać przez aktywne badanie otoczenia, w którym kolejne ruchy zmieniają dostępne informacje.",
   "Znaki drogowe ułatwiają decyzje bez konieczności przyjęcia, że są składnikami umysłu kierowcy."
  ]
 ],
 "434": 433,
 "435": 433,
 "436": 433,
 "437": [
  437,
  "Jak wyjaśnić rozpoznawanie drapieżnika?",
  [
   "Jedna strategia opisuje operacje wykonywane na reprezentacjach według określonych reguł przekształcania.",
   "W sieci uczącej się rozpoznanie może zależeć od wzorca pobudzeń wielu jednostek i siły ich połączeń.",
   "Hipoteza języka myśli zakłada składniki reprezentacji, które można ponownie łączyć w nowe złożone treści.",
   "Funkcja wykształcona w historii organizmu może pomóc odróżnić prawidłowe wykrycie zagrożenia od błędnego alarmu."
  ]
 ],
 "438": 437,
 "439": 437,
 "440": 437,
 "441": [
  441,
  "Kto budzi się po utracie pamięci?",
  [
   "Przyjęte kryteria bycia osobą decydują o tym, jakie znaczenie nadamy rozumowaniu, samoświadomości i relacjom.",
   "Można pytać, co jednoczy zmieniające się przeżycia jako należące do jednego „ja”.",
   "Nawet pozbawione wspomnień doświadczenie bólu ma dla cierpiącego charakter pierwszoosobowy.",
   "Pytanie, czy ktoś jest tą samą osobą co wcześniej, różni się od pytania, czy nadal ma podobny charakter.",
   "Łańcuch nakładających się wspomnień, planów i intencji może łączyć odległe etapy życia mimo wielu luk.",
   "Animalista śledzi dalsze życie tego samego ludzkiego organizmu również po poważnych zmianach psychicznych."
  ]
 ],
 "442": 441,
 "443": 441,
 "444": 441,
 "445": 441,
 "446": 441,
 "447": [
  447,
  "Co zostaje z poczucia siebie bez opowieści o przeszłości?",
  [
   "Utrata wspomnień utrudnia połączenie doświadczeń w biografię wyjaśniającą własne cele.",
   "Bieżące przeżycie może nadal być dane jako moje, choć nie umiem opowiedzieć historii swojego życia."
  ]
 ],
 "448": 447,
 "449": [
  449,
  "Czy przewidywalna decyzja może być wolna?",
  [
   "Postanowienie działania może wymagać wyboru między sprzecznymi pragnieniami i podtrzymania zamiaru.",
   "Pytamy, czy osoba ma taki rodzaj kontroli nad decyzją, który pozwala przypisać jej autorstwo wyboru.",
   "Można uznać działanie zgodne z własnymi racjami, bez zewnętrznego przymusu, za wolne także w deterministycznym świecie.",
   "Inkompatybilista odrzuca współistnienie determinizmu i wolności, ale może opowiedzieć się za prawdziwością któregokolwiek z nich.",
   "Libertarianin broni istnienia wolności wykluczającej determinizm. Musi pokazać, czym kontrolowany wybór różni się od przypadku.",
   "Twardy determinista przyjmuje determinizm i na tej podstawie wyklucza wolną wolę w wymagającym jej ujęciu."
  ]
 ],
 "450": 449,
 "451": 449,
 "452": 449,
 "453": 449,
 "454": 449,
 "455": [
  455,
  "Jak ocenić osobę, która oddała znaleziony portfel?",
  [
   "Ocena zasługi wymaga ustalenia wiedzy znalazcy, jego intencji oraz zakresu kontroli nad czynem.",
   "Jeśli ukryty nadzorca uniemożliwiłby kradzież, czy brak alternatywy odbiera zasługę człowiekowi, który sam zdecydował oddać portfel?",
   "Trzeba rozróżnić celowe oddanie przedmiotu i przypadkowe pozostawienie go przy właścicielu.",
   "Znaczenie ma to, czy znalazca działał ze względu na cudzą stratę, czy tylko ze strachu przed obserwatorami.",
   "Plan odnalezienia właściciela organizuje kolejne kroki, od sprawdzenia wizytówki po wykonanie telefonu.",
   "Chęć zatrzymania pieniędzy może współistnieć z decyzją o ich zwrocie."
  ]
 ],
 "456": 455,
 "457": 455,
 "458": 455,
 "459": 455,
 "460": 455,
 "461": [
  461,
  "Dlaczego ktoś łamie własne postanowienie?",
  [
   "Przekonanie o wartości ćwiczeń nie zawsze dostarcza wystarczającego impulsu do wstania z fotela.",
   "Jeśli człowiek świadomie wybiera to, co sam uważa za gorsze w danej sytuacji, powstaje problem słabej woli.",
   "Osoba może krytycznie przemyśleć zasady wyniesione z domu i świadomie przyjąć je jako własne.",
   "Gdy jedyną podstawą posłuszeństwa jest groźba kary, źródło nakazu pozostaje wobec woli zewnętrzne.",
   "Dochowanie wierności własnym przekonaniom wymaga czasem odrzucenia roli, w której otoczenie chciałoby nas widzieć."
  ]
 ],
 "462": 461,
 "463": 461,
 "464": 461,
 "465": 461,
 "466": [
  466,
  "Jak odróżnić unikanie prawdy od mechanicznego zachowania?",
  [
   "Wybiórcze dostrzeganie danych może podtrzymywać wygodne przekonanie mimo łatwo dostępnych przesłanek przeciwnych.",
   "Sartre analizuje między innymi sposób, w jaki ktoś redukuje siebie do narzuconej roli i wypiera własną możliwość wyboru.",
   "Powtarzalna reakcja na sygnał może utrzymywać się po ustaniu powodu, dla którego pierwotnie jej się nauczono.",
   "Gniew zwykle kieruje się ku czemuś, co osoba interpretuje jako zniewagę lub krzywdę.",
   "Poczucie napięcia może pojawić się wcześniej, niż zdołamy nazwać emocję i ustalić jej przedmiot."
  ]
 ],
 "467": 466,
 "468": 466,
 "469": 466,
 "470": 466,
 "471": [
  471,
  "Co znaczy poważnie potraktować doświadczenie drugiego człowieka?",
  [
   "Można rozumieć cudzy smutek bez utożsamiania go z własnym przeżyciem ani aprobowania reakcji tej osoby.",
   "Dopuszczenie rozmówcy do współdecydowania wyraża uznanie jego pozycji jako podmiotu.",
   "Cudze doświadczenie może wymknąć się moim schematom. Pytanie o Innego dotyczy także granic mojego sposobu rozumienia.",
   "Wsparcie i dostęp do informacji mogą zwiększyć samodzielność decyzji, choć wymagają pomocy innych."
  ]
 ],
 "472": 471,
 "473": 471,
 "474": 471,
 "475": [
  475,
  "Czy orkiestra może być sprawcą działania?",
  [
   "Podział ról i koordynacja umożliwiają orkiestrze wykonanie utworu, którego żaden muzyk nie zagra samodzielnie w tej postaci.",
   "Przypadkowe granie tej samej melodii różni się od zamiaru wykonania jej razem i wzajemnego dostosowania tempa.",
   "Ustalenie odpowiedzialności zespołu za zerwany koncert wymaga osobnego zbadania roli dyrygenta, muzyków i organizatora."
  ]
 ],
 "476": 475,
 "477": 475,
 "478": [
  478,
  "Czy zdolność do ponoszenia obowiązków wyznacza granice moralnej ochrony?",
  [
   "Poszanowanie człowieka może wykluczać traktowanie jego wartości jako funkcji bieżącej użyteczności.",
   "Przypisywanie odpowiedzialności wymaga odpowiednich zdolności rozpoznawania racji i kierowania działaniem.",
   "Niemowlę może doznać krzywdy i mieć moralnie istotne interesy, choć nie potrafi jeszcze odpowiadać za czyny."
  ]
 ],
 "479": 478,
 "480": 478,
 "481": [
  481,
  "Co sprawia, że życie jest udane?",
  [
   "Warto oddzielić to, czego pragniemy dla niego samego, od środków służących innym celom.",
   "Pytanie o dobro najwyższe dotyczy celu, ze względu na który można porządkować pozostałe dążenia.",
   "Ocena zadowolenia z całego życia może różnić się od opisu nastroju w danym dniu.",
   "W ujęciu Arystotelesa ważna jest aktywność zgodna z cnotą oceniana w perspektywie pełnego życia.",
   "Rozkosz słuchania koncertu może trwać krótko, chociaż wspomnienie wydarzenia zachowuje wartość przez lata.",
   "Hedonista musi wyjaśnić, dlaczego cenimy osiągnięcie celu również wtedy, gdy identyczną przyjemność dawałoby złudzenie sukcesu."
  ]
 ],
 "482": 481,
 "483": 481,
 "484": 481,
 "485": 481,
 "486": 481,
 "487": [
  487,
  "Kiedy podjęcie ryzyka świadczy o odwadze?",
  [
   "Pojedynczy śmiały gest nie rozstrzyga, czy ktoś potrafi stale trafnie reagować na zagrożenie.",
   "Nawyk ignorowania ryzyka może ujawniać trwałą skłonność do narażania innych.",
   "Praktyczne rozeznanie pozwala ustalić, czy w danych warunkach pomoc będzie skuteczna, czy tylko zwiększy niebezpieczeństwo.",
   "Środek między tchórzostwem a brawurą zależy od sytuacji i możliwości działającego. Nie wyznacza go średnia wielkość ryzyka.",
   "Ocena obejmuje również motyw, ukształtowanie charakteru i sposób postrzegania potrzeb innych."
  ]
 ],
 "488": 487,
 "489": 487,
 "490": 487,
 "491": 487,
 "492": [
  492,
  "Czy można złamać obietnicę dla korzyści wielu osób?",
  [
   "Złożenie obietnicy może samo tworzyć szczególny obowiązek ograniczający dopuszczalne sposoby osiągania dobra.",
   "Ocena zależy od porównania skutków dostępnych działań. Trzeba określić, które skutki mają wartość i dla kogo.",
   "W klasycznym ujęciu liczy się łączny bilans dobrostanu wszystkich dotkniętych osób, niezależnie od ich tożsamości.",
   "Oceniamy następstwa tej konkretnej decyzji, w tym skutki dla zaufania osoby otrzymującej obietnicę.",
   "Porównujemy konsekwencje powszechnego przyjęcia konkurencyjnych reguł dotrzymywania obietnic i wyjątków."
  ]
 ],
 "493": 492,
 "494": 492,
 "495": 492,
 "496": 492,
 "497": [
  497,
  "Czy spełnienie każdego pragnienia poprawia życie?",
  [
   "Trudność stanowią preferencje oparte na błędnej informacji. Można pytać, co wybrałaby osoba lepiej poinformowana.",
   "Przyjaźń lub wiedza mogą być dobre dla człowieka, nawet jeśli obecnie do nich nie dąży.",
   "Istotnym kryterium może być rozwijanie wartościowych zdolności, na przykład samodzielnego myślenia i twórczości."
  ]
 ],
 "498": 497,
 "499": 497,
 "500": [
  500,
  "Dlaczego w Kantowskiej analizie ważny jest powód dotrzymania obietnicy?",
  [
   "Można dotrzymać słowa z obawy o reputację. Samo zachowanie zgodne z obowiązkiem nie przesądza motywu.",
   "Wymóg moralny wiąże niezależnie od tego, czy uczciwość pomaga w osiągnięciu bieżących celów.",
   "„Jeśli chcesz zachować opinię rzetelnej osoby, dotrzymuj słowa” uzależnia zalecenie od przyjętego celu.",
   "Analizujemy osobistą zasadę łączącą okoliczności, działanie i cel, na przykład składanie fałszywych obietnic dla uzyskania pożyczki.",
   "Jeżeli wszyscy mogliby bez zamiaru zwrotu obiecywać spłatę dla uzyskania pieniędzy, podważyliby praktykę, którą chcą wykorzystać.",
   "Oszukany pożyczkodawca nie może świadomie współdecydować o rzeczywistym celu transakcji. Zostaje użyty wyłącznie jako środek.",
   "Pytamy, jakie zasady mogłyby wspólnie ustanawiać osoby traktujące siebie wzajemnie jako współprawodawców."
  ]
 ],
 "501": 500,
 "502": 500,
 "503": 500,
 "504": 500,
 "505": 500,
 "506": 500,
 "507": [
  507,
  "Jak oceniać czyn wymagający niezwykłego poświęcenia?",
  [
   "Jeśli działanie jest godne podziwu, a zaniechanie nie zasługuje na naganę, można je uznać za wykraczające poza obowiązek.",
   "Zakaz bez wyjątków nie ustępuje nawet wobec bardzo dobrych przewidywanych skutków jego naruszenia.",
   "Odróżnienie ubocznego skutku przewidzianego od szkody zamierzonej jako środek jest jednym z warunków oceny. Sama intencja nie rozstrzyga całości.",
   "Żądanie porzucenia wszystkich własnych zobowiązań na rzecz maksymalnej korzyści może naruszać to, co nadaje życiu sprawcy moralną spójność."
  ]
 ],
 "508": 507,
 "509": 507,
 "510": 507,
 "511": [
  511,
  "Czy rodzic może najpierw pomóc własnemu dziecku?",
  [
   "Równe uwzględnianie porównywalnych interesów wymaga wyjaśnienia, dlaczego relacja z potrzebującym miałaby zmienić ocenę.",
   "Szczególne zobowiązania rodzicielskie mogą uzasadniać pierwszeństwo dziecka w sytuacjach, w których obcy nie ma takiego obowiązku.",
   "Pytamy, czy zasada przyznająca pierwszeństwo bliskim mogłaby zostać rozsądnie odrzucona przez osoby ponoszące jej koszty.",
   "Znaczenie mają realna zależność dziecka, jego konkretna potrzeba i ciągłość relacji opieki."
  ]
 ],
 "512": 511,
 "513": 511,
 "514": 511,
 "515": [
  515,
  "Czy ta sama okoliczność zawsze przemawia za tym samym czynem?",
  [
   "Znaczenie milczenia zmienia się zależnie od tego, czy rozmówca potrzebuje poufności, czy ostrzeżenia.",
   "Partykularysta dopuszcza, że cecha będąca racją za działaniem w jednej sytuacji w innej przemawia przeciw niemu.",
   "Ogólna zasada może porządkować różne przypadki, ale wymaga ustalenia, które podobieństwa są moralnie istotne.",
   "Moja obietnica daje właśnie mnie szczególny powód do przyjścia, choć inni również mogliby pomóc.",
   "Poważne cierpienie może dawać każdemu, kto potrafi je zmniejszyć, rację do działania niezależnie od osobistych więzi.",
   "Jeżeli dotrzymanie obietnicy uniemożliwia ratunek, trzeba ustalić, czy jeden obowiązek przeważa i co pozostaje z drugiego."
  ]
 ],
 "516": 515,
 "517": 515,
 "518": 515,
 "519": 515,
 "520": 515,
 "521": [
  521,
  "Co robimy, mówiąc „Okrucieństwo jest złe”?",
  [
   "Realista utrzymuje, że istnieją prawdziwe sądy moralne, których prawdziwości nie ustanawia sama aprobata wypowiadającej je osoby.",
   "Odrzucenie realistycznego obrazu moralności pozostawia wiele możliwości, od analizy postaw po krytykę założenia o istnieniu szczególnych faktów.",
   "Wypowiedź może wyrażać przekonanie podlegające ocenie w kategoriach prawdy i fałszu.",
   "W centrum analizy można postawić postawę praktyczną, którą wypowiedź wyraża lub do której skłania.",
   "Emotywista wskazuje na wyrażanie dezaprobaty i możliwość wywoływania podobnej reakcji u rozmówcy.",
   "Preskryptywista bada, do jakich zaleceń działania mówiący zobowiązuje się również w podobnych przypadkach.",
   "Teoretyk błędu może uznać, że zwykłe sądy moralne roszczą sobie prawo do opisywania obiektywnych wartości, których w rzeczywistości brak."
  ]
 ],
 "522": 521,
 "523": 521,
 "524": 521,
 "525": 521,
 "526": 521,
 "527": 521,
 "528": [
  528,
  "Od czego miałaby zależeć prawdziwość oceny moralnej?",
  [
   "Konstruktywista pyta, jakie normy uzyskałyby uzasadnienie w odpowiednio określonej procedurze praktycznego rozumowania.",
   "Naturalista może identyfikować własność moralną z pewnym rodzajem własności dostępnej badaniu świata naturalnego.",
   "Nonnaturalista może przyjąć realność dobra, podważając możliwość sprowadzenia go do własności biologicznych lub psychologicznych.",
   "Ocenę można odnosić do standardów określonej wspólnoty. Sam fakt różnicy obyczajów nie dowodzi jeszcze relatywizmu.",
   "Ujęcie subiektywistyczne wiąże ocenę z postawą podmiotu. Powstaje pytanie, jak wyjaśnić rzeczywisty spór między dwiema osobami."
  ]
 ],
 "529": 528,
 "530": 528,
 "531": 528,
 "532": 528,
 "533": [
  533,
  "Ktoś uznaje, że powinien pomóc, a mimo to odchodzi. Jak to wyjaśnić?",
  [
   "Internalista może przyjąć, że ocena wywołała pewną motywację, lecz przeważył strach. Brak czynu nie dowodzi braku wszelkiej motywacji.",
   "Eksternalista dopuszcza szczery sąd moralny bez odpowiedniego impulsu, jeśli zabraknie dodatkowej postawy lub pragnienia.",
   "Cudze niebezpieczeństwo przemawia za udzieleniem pomocy, nawet gdy przechodzień nie zwrócił na nie uwagi.",
   "Przekonanie, że ktoś już wezwał pomoc, może wyjaśniać odejście, nawet jeśli okazało się fałszywe.",
   "Przejście od „potrafię pomóc” do „powinienem pomóc” wymaga wskazania podstawy obowiązywania wymagania.",
   "Spór o istnienie faktów normatywnych dotyczy między innymi tego, co miałoby czynić prawdziwym zdanie o powinności pomocy."
  ]
 ],
 "534": 533,
 "535": 533,
 "536": 533,
 "537": 533,
 "538": 533,
 "539": [
  539,
  "Czy można kogoś skrzywdzić, choć nigdy się o tym nie dowie?",
  [
   "Odpowiedź zależy między innymi od tego, czy dobre życie obejmuje także rzeczywiste relacje i osiągnięcia poza samopoczuciem.",
   "Przestrzeganie poufności może leżeć w czyimś interesie, chociaż osoba nie sprawdza regularnie, co dzieje się z informacjami.",
   "Porównanie losu osoby z tym, co stałoby się bez naruszenia zaufania, pozwala wskazać utracone możliwości.",
   "Brak bólu usuwa jeden rodzaj negatywnego doświadczenia. Pozostaje pytanie o inne możliwe wymiary uszczerbku."
  ]
 ],
 "540": 539,
 "541": 539,
 "542": 539,
 "543": [
  543,
  "Jak uszanować wybór osoby, która odrzuca proponowaną pomoc?",
  [
   "Dobrowolne przyzwolenie wymaga zrozumienia tego, na co osoba się godzi. Podpis może nie ujawniać nacisku.",
   "Zastąpienie cudzego wyboru własnym osądem dla dobra tej osoby wymaga uzasadnienia ingerencji w jej samostanowienie.",
   "Analiza etyczna może ujawnić napięcie między ochroną dobra, unikaniem szkody i poważnym traktowaniem odmowy."
  ]
 ],
 "544": 543,
 "545": 543,
 "546": [
  546,
  "Co tracimy, gdy zanika mokradło?",
  [
   "Pytanie moralne dotyczy tego, wobec kogo lub czego mamy obowiązki ochrony i jak rozłożyć jej koszty.",
   "Argument może odwoływać się do bezpieczeństwa ludzi, jakości wody i potrzeb przyszłych mieszkańców.",
   "Wartość ochrony można wiązać z własnym dobrem poszczególnych organizmów, także roślin.",
   "Ocenie podlega również trwałość całej wspólnoty ekologicznej. Jej interes może kolidować z dobrem pojedynczych zwierząt.",
   "Zarzut pojawia się, gdy podobne cierpienie uznajemy za mniej ważne wyłącznie dlatego, że cierpi przedstawiciel innego gatunku.",
   "Przyznanie istocie bezpośredniej doniosłości moralnej oznacza, że jej dobro liczy się również niezależnie od pożytku dla innych."
  ]
 ],
 "547": 546,
 "548": 546,
 "549": 546,
 "550": 546,
 "551": 546,
 "552": [
  552,
  "Co dziś zawdzięczamy ludziom, którzy będą żyli za sto lat?",
  [
   "Oszczędzenie kosztów obecnemu pokoleniu może oznaczać nieodwracalne ograniczenie możliwości przyszłych osób.",
   "Zagrożenie dla trwałego przetrwania lub potencjału ludzkości wymaga innej skali oceny niż przejściowa, choć bardzo ciężka katastrofa.",
   "Projektant może mieć powody, by przewidywać sposoby użycia urządzenia także po jego sprzedaży i zakończeniu nadzoru."
  ]
 ],
 "553": 552,
 "554": 552,
 "555": [
  555,
  "Kto powinien odpowiadać za błędne odrzucenie wniosku przez system AI?",
  [
   "Oprócz trafności modelu trzeba ocenić zasadność celu, wybór danych i możliwość naprawienia szkody.",
   "Wskazanie danych decydujących o wyniku pozwala osobie wychwycić błędny wpis. Sama punktacja nie daje takiej możliwości.",
   "Dwa systemy o tej samej trafności mogą odmiennie rozkładać błędne odmowy między grupy. Wybór miary wymaga uzasadnienia.",
   "Pracownik potrzebuje czasu, informacji i rzeczywistej możliwości zmiany wyniku. Sama obecność przycisku zatwierdzania niewiele mówi o jakości kontroli.",
   "Próbne wdrożenie z udziałem zainteresowanych osób może ujawnić koszty, których konstruktorzy nie przewidzieli podczas projektowania."
  ]
 ],
 "556": 555,
 "557": 555,
 "558": 555,
 "559": 555,
 "560": [
  560,
  "Jak postąpić, gdy dla dwóch potrzebujących wystarczy jedna porcja dobra?",
  [
   "Gdy obie racje wydają się wiążące, trzeba rozważyć, czy konflikt ma rozwiązanie i czy po wyborze pozostanie niezrealizowana powinność.",
   "Bezstronna procedura wymaga uzasadnienia, dlaczego akurat potrzeba, kolejność zgłoszeń lub los mają rozstrzygać.",
   "Ocenie podlega zasada podziału dostępnych korzyści i obciążeń między różne osoby.",
   "Jeżeli wcześniejszy błąd pozbawił jedną osobę należnego udziału, może pojawić się odrębne roszczenie o naprawienie uszczerbku.",
   "Równe szanse w losowaniu i równe zaspokojenie potrzeb to różne cele. Jeden podział nie musi realizować obu."
  ]
 ],
 "561": 560,
 "562": 560,
 "563": 560,
 "564": 560,
 "565": [
  565,
  "Czy pracownik jest wolny, jeśli przełożony może dowolnie zmienić jego grafik, ale tego nie robi?",
  [
   "Brak rzeczywistej ingerencji pozostawia pracownikowi przestrzeń działania. Spór dotyczy też znaczenia samej groźby.",
   "Pytamy, w jakim stopniu pracownik potrafi sam kierować swoim czasem i realizować przyjęte cele.",
   "Zależność od niekontrolowanego uznania przełożonego może ograniczać wolność nawet przy jego życzliwości."
  ]
 ],
 "566": 565,
 "567": 565,
 "568": [
  568,
  "Dlaczego ludzie słuchają poleceń władz?",
  [
   "Możliwość wyegzekwowania decyzji może opierać się na zasobach i groźbie sankcji, nawet gdy obywatele odrzucają jej uzasadnienie.",
   "Roszczenie do wydawania wiążących dyrektyw rodzi pytanie, czy sam fakt wydania polecenia daje poddanemu rację do działania.",
   "Faktyczna akceptacja władzy i uzasadnienie jej prawa do rządzenia mogą się rozchodzić."
  ]
 ],
 "569": 568,
 "570": 568,
 "571": [
  571,
  "Jak uzasadnić wspólne instytucje mimo konfliktu interesów?",
  [
   "Trwałość urzędów, terytorium i reguł sprawowania władzy pozwala odróżnić państwo od chwilowej grupy rządzących.",
   "Pytamy, komu przysługuje ostateczna kompetencja w danym porządku i jak rozumieć jego niezależność wobec innych.",
   "Model hipotetycznej zgody bada, na jakie warunki współpracy ludzie mieliby racje przystać. Nie wymaga odkrycia podpisanego dokumentu.",
   "Wyobrażenie życia bez wspólnej władzy pozwala zbadać, jakie problemy ma rozwiązywać jej ustanowienie.",
   "Instytucje zaufania i współpracy mogą służyć członkom wspólnoty w sposób niedający się wyrazić prostą sumą prywatnych korzyści."
  ]
 ],
 "572": 571,
 "573": 571,
 "574": 571,
 "575": 571,
 "576": [
  576,
  "Kiedy reguła podziału dochodów może uchodzić za sprawiedliwą?",
  [
   "Głosowanie rozstrzyga, która propozycja uzyskała poparcie. Osobną sprawą jest ochrona pozycji przegłosowanej mniejszości.",
   "Uczestnicy mogą zrewidować pierwotne preferencje po wysłuchaniu racji innych osób i poznaniu skutków propozycji.",
   "Przy uzasadnianiu podstawowych decyzji szukamy racji dostępnych obywatelom mimo różnic między ich całościowymi światopoglądami.",
   "Nieznajomość przyszłego miejsca w społeczeństwie utrudnia projektowanie reguły wyłącznie pod własną przewagę.",
   "U Rawlsa ocenę nierówności wiąże się z największą korzyścią najmniej uprzywilejowanych, przy zachowaniu pierwszeństwa podstawowych wolności i uczciwej równości szans."
  ]
 ],
 "577": 576,
 "578": 576,
 "579": 576,
 "580": 576,
 "581": [
  581,
  "Co znaczy, że ktoś „ma prawo” wejść do sali?",
  [
   "Swoboda wejścia i roszczenie, by ktoś otworzył drzwi, nakładają na pozostałe osoby różne wymagania.",
   "Trzeba uzasadnić, dlaczego dana ochrona przysługuje każdemu człowiekowi niezależnie od członkostwa w organizacji.",
   "W analizie pozycji jednostki warto ustalić, czego może żądać, od kogo i na jakiej podstawie."
  ]
 ],
 "582": 581,
 "583": 581,
 "584": [
  584,
  "Jak w teorii prawa rozpoznać obowiązującą normę?",
  [
   "Ustalenie przynależności do systemu odróżniamy od tego, czy adresaci faktycznie jej przestrzegają i czy zasługuje na aprobatę.",
   "Pozytywista szuka ostatecznych podstaw identyfikacji prawa w faktach społecznych. Nie wynika stąd obowiązek moralnego poparcia każdego przepisu.",
   "Tradycje prawnonaturalne badają związek prawa z rozumem praktycznym i dobrem. Różnie oceniają skutki rażącej niesprawiedliwości.",
   "U Harta praktyka urzędników przyjmujących wspólne kryteria pozwala ustalić, które źródła mają znaczenie dla identyfikacji prawa."
  ]
 ],
 "585": 584,
 "586": 584,
 "587": 584,
 "588": [
  588,
  "Jak ustalić, czy fikcyjny zakaz wjazdu obejmuje elektryczną hulajnogę?",
  [
   "Zakaz kieruje zachowaniem osób wchodzących do parku. Adresat musi ustalić, czego wymaga się od niego.",
   "Inna reguła może wskazać, kto ma kompetencję do zmiany zakazu albo wiążącego rozstrzygnięcia sporu.",
   "Nowy środek transportu ujawnia graniczny zakres znanego wyrazu „pojazd”, choć samochód jest przypadkiem łatwym.",
   "Ochrona bezpieczeństwa może przemawiać za określonym odczytaniem zakazu. Trzeba jeszcze rozważyć konkurujące względy.",
   "Interpretacja powinna uzasadniać wcześniejsze rozstrzygnięcia za pomocą spójnego zestawu zasad również w nowym przypadku.",
   "Zestawienie brzmienia, celu i miejsca regulacji w systemie pozwala rekonstruować jej treść.",
   "Wniosek trzeba powiązać z przesłankami dotyczącymi zarówno znaczenia reguły, jak i właściwości hulajnogi.",
   "Po ustaleniu treści reguły i faktów pozostaje rozstrzygnąć konkretny przypadek i uzasadnić jego konsekwencje."
  ]
 ],
 "589": 588,
 "590": 588,
 "591": 588,
 "592": 588,
 "593": 588,
 "594": 588,
 "595": 588,
 "596": [
  596,
  "Jak badać decyzję sądu wobec osoby publicznie naruszającej regułę w ramach protestu?",
  [
   "Podejście formalistyczne podkreśla możliwość wyprowadzania decyzji z określonych źródeł i przesłanek przy ograniczonym zakresie uznania.",
   "Realistę może interesować, czy przebieg rzeczywistych rozstrzygnięć tłumaczą także praktyki instytucjonalne i społeczne uwarunkowania sędziów.",
   "Publiczne naruszenie reguły w celu jej zmiany może być motywowane szacunkiem dla głębszych zasad wspólnego porządku.",
   "Odpłata za wcześniejszy czyn i odstraszanie od przyszłych działań to różne uzasadnienia dolegliwości.",
   "Nawet organ przekonany o słuszności celu podlega wymaganiom przewidywalności, jawności reguł i ograniczenia arbitralności."
  ]
 ],
 "597": 596,
 "598": 596,
 "599": 596,
 "600": 596,
 "601": [
  601,
  "Jak oceniać hipotezę, że wszystkie kruki są czarne?",
  [
   "Ocena odbywa się w praktyce obejmującej wspólne kryteria obserwacji, krytykę i możliwość korekty błędów.",
   "Przed badaniem warto ustalić sposób rozpoznawania gatunku i granice kategorii koloru.",
   "Pytanie, co różni teorię naukową od innych typów twierdzeń, jest odrębne od pytania o jej aktualną prawdziwość.",
   "Wskazanie możliwej obserwacji nieczarnego kruka określa, co mogłoby obalić uogólnienie.",
   "Skończenie wiele obserwacji czarnych kruków nie ustanawia automatycznie prawdy nieograniczonego twierdzenia ogólnego.",
   "Dodatni wynik może zwiększać wiarygodność hipotezy. Siła wsparcia zależy od sposobu doboru obserwacji.",
   "W ujęciu Poppera przetrwanie surowych prób świadczy o dotychczasowym powodzeniu teorii, bez przypisywania jej w ten sposób prawdopodobieństwa prawdy."
  ]
 ],
 "602": 601,
 "603": 601,
 "604": 601,
 "605": 601,
 "606": 601,
 "607": 601,
 "608": [
  608,
  "Dlaczego jedna anomalia rzadko kończy historię teorii?",
  [
   "Wspólnota dzieli także wzorcowe rozwiązania problemów, sposoby pomiaru i kryteria dobrego wyjaśnienia.",
   "Początkowo niezgodność może być traktowana jako łamigłówka do rozwiązania za pomocą akceptowanych narzędzi.",
   "Głębsza przemiana obejmuje zmianę pytań i kryteriów rozwiązań, gdy dotychczasowa praktyka traci zdolność radzenia sobie z trudnościami.",
   "Jeżeli zmieniają się znaczenia kluczowych terminów, proste zestawienie zdań bywa zawodne. Nadal można badać relacje obu ujęć."
  ]
 ],
 "609": 608,
 "610": 608,
 "611": 608,
 "612": [
  612,
  "Czy modyfikacja teorii po nieudanej prognozie jest uczciwa?",
  [
   "Lakatos proponuje oceniać kolejne wersje powiązanych teorii w dłuższym rozwoju badań.",
   "Niektóre podstawowe założenia pozostawia się czasowo poza zasięgiem rewizji, aby rozwijać konsekwencje programu.",
   "Założenia o przyrządach, warunkach początkowych i dodatkowych czynnikach można zmieniać w odpowiedzi na trudności.",
   "Szczególne znaczenie ma przewidywanie nowych faktów, z których przynajmniej część uzyskuje następnie potwierdzenie."
  ]
 ],
 "613": 612,
 "614": 612,
 "615": 612,
 "616": [
  616,
  "Co przyjmujemy, gdy teoria skutecznie przewiduje zjawiska?",
  [
   "Feyerabend kwestionował możliwość podporządkowania historii udanych odkryć jednej bezwyjątkowej regule postępowania.",
   "Realista może uznać sukces teorii za rację na rzecz przybliżonej prawdziwości także jej twierdzeń o obiektach nieobserwowalnych.",
   "Instrumentalista koncentruje się na skuteczności narzędzia przewidywania, pozostawiając otwartą naturę postulowanych bytów.",
   "U van Fraassena akceptacja teorii wymaga wiary w jej adekwatność empiryczną. Można zawiesić sąd o części nieobserwowalnej.",
   "Zachowanie relacji matematycznych mimo zmiany interpretacji obiektów może przemawiać za szczególnym zaufaniem do struktury."
  ]
 ],
 "617": 616,
 "618": 616,
 "619": 616,
 "620": 616,
 "621": [
  621,
  "Dlaczego ten sam pomiar może wspierać różne wyjaśnienia?",
  [
   "Dwie teorie mogą przewidywać identyczne wyniki dostępnych prób. Potrzebny jest pomiar, dla którego prognozy się rozchodzą.",
   "Interpretacja obrazu z mikroskopu wymaga wcześniejszej wiedzy o aparaturze i badanym zjawisku.",
   "Nieudana próba dotyczy łącznie teorii i założeń pomocniczych. Wynik nie wskazuje samodzielnie, który składnik poprawić."
  ]
 ],
 "622": 621,
 "623": 621,
 "624": [
  624,
  "Jakie odpowiedzi można dać na pytanie, dlaczego termostat wyłączył ogrzewanie?",
  [
   "Z ogólnej reguły działania i temperatury przekraczającej próg można wyprowadzić opis wyłączenia, jeśli spełniono stosowne warunki.",
   "Opisujemy czujnik, sterownik i przekaźnik, pokazując, jak ich współdziałanie prowadzi do przerwania obwodu.",
   "Sprawdzamy, czy obniżenie temperatury przy pozostałych warunkach bez zmian zapobiegłoby wyłączeniu.",
   "Wskazujemy rolę wyłączenia w utrzymywaniu zadanej temperatury i wyjaśniamy, dlaczego zaprojektowano taki układ."
  ]
 ],
 "625": 624,
 "626": 624,
 "627": 624,
 "628": [
  628,
  "Co zyskujemy, upraszczając opis zjawiska?",
  [
   "Wyprowadzenie właściwości gazu z zachowania cząsteczek wymaga wskazania powiązań między wielkościami obu opisów.",
   "Regularność na poziomie całości może zachowywać wartość wyjaśniającą mimo bardzo różnych realizacji mikroskopowych.",
   "Model gazu pozwala obliczać zależności i sprawdzać, kiedy prognozy odbiegają od pomiarów.",
   "Założenie, że cząsteczki są punktami, świadomie zniekształca pewną cechę dla uproszczenia rachunku.",
   "Pomijając kolor pojemnika, można pominąć nieistotny szczegół bez przypisywania mu fikcyjnej wartości."
  ]
 ],
 "629": 628,
 "630": 628,
 "631": 628,
 "632": 628,
 "633": [
  633,
  "Co robi drugi zespół, gdy sprawdza opublikowany wynik?",
  [
   "Kontrolowana zmiana jednego czynnika pozwala zbadać jego wpływ przy ograniczeniu konkurencyjnych przyczyn.",
   "W przyjętej tu terminologii chodzi o ponowne badanie na nowych danych i uzyskanie zgodnego wyniku.",
   "Ponowne wykonanie analizy na tych samych danych sprawdza, czy da się uzyskać raportowane liczby. Nazwy obu procedur bywają w literaturze zamieniane.",
   "Wybór problemu i dopuszczalnej skali pomyłki może zależeć od znaczenia skutków dla badanych osób.",
   "Próg wystarczających dowodów może zależeć od różnicy między kosztami fałszywego alarmu i przeoczenia zjawiska.",
   "Jawny protokół i niezależna krytyka pozwalają wykrywać wpływ indywidualnych preferencji na wynik."
  ]
 ],
 "634": 633,
 "635": 633,
 "636": 633,
 "637": 633,
 "638": 633,
 "639": [
  639,
  "Czy psychologię można całkowicie zastąpić neurobiologią?",
  [
   "Projekt jedności może polegać na szukaniu wspólnych mechanizmów i łączeniu teorii, nawet bez eliminacji ich słowników.",
   "To samo zachowanie może mieć różne realizacje biologiczne. Pojęcia celu i przekonania nadal mogą umożliwiać trafne uogólnienia."
  ]
 ],
 "640": 639,
 "641": [
  641,
  "Co widzimy w fotografii górskiej burzy?",
  [
   "Może nas zachwycić harmonia linii, rytm szczytów i równowaga światła, choć samo zdarzenie było groźne.",
   "W bezpiecznej odległości potęga zjawiska może budzić zarazem zachwyt i poczucie niewystarczalności naszej wyobraźni.",
   "Pytanie o przynależność do sztuki wykracza poza to, czy zdjęcie się podoba. Znaczenie mogą mieć zamiar, praktyka i kontekst prezentacji.",
   "Plik, wydruk i kolejne odbitki zmuszają do określenia, co w tym przypadku uznajemy za jedno dzieło.",
   "Widz może stopniowo dostrzegać organizację obrazu, kiedy przestaje oglądać fotografię jedynie jako zapis pogody."
  ]
 ],
 "642": 641,
 "643": 641,
 "644": 641,
 "645": 641,
 "646": [
  646,
  "Dlaczego próbuję przekonać kogoś, że krajobraz jest piękny?",
  [
   "U Kanta ocena wyrasta z osobistego upodobania, a zarazem zawiera roszczenie do zgody innych bez dowodu z definicji piękna.",
   "Zachwyt widokiem można odróżnić od chęci posiadania działki, z której ten widok się rozpościera.",
   "Ułożenie skał może sprawiać wrażenie doskonale dopasowanego do oglądu, choć nie znamy żadnego celu ich powstania.",
   "Przy twórczości artystycznej Kant pyta dodatkowo, jak powstaje wzorcowa forma, której nie wyprowadza się z gotowej instrukcji."
  ]
 ],
 "647": 646,
 "648": 646,
 "649": 646,
 "650": [
  650,
  "Jak tragedia działa na widza?",
  [
   "Przedstawienie działania pozwala rozpoznać ogólniejszą prawidłowość ludzkich wyborów w losach konkretnej postaci.",
   "Arystoteles wiąże tragedię z litością i trwogą. Znaczenie ich oczyszczenia pozostaje problemem interpretacyjnym.",
   "Rozpacz może być wyrażona rytmem głosu i gestem, choć grający aktor nie musi sam jej przeżywać.",
   "Przesunięcie rozpoznania winy na koniec zmienia napięcie nawet przy zachowaniu tego samego ciągu wydarzeń w świecie przedstawionym.",
   "Pytanie o konflikt lojalności i obowiązku dotyczy tego, co tragedia przedstawia i pozwala przemyśleć."
  ]
 ],
 "651": 650,
 "652": 650,
 "653": 650,
 "654": 650,
 "655": [
  655,
  "Dlaczego zwykły przedmiot w galerii może stać się przedmiotem sporu?",
  [
   "Jeżeli wartość leży wyłącznie w relacjach kształtów i barw, odróżnienie dwóch zmysłowo identycznych egzemplarzy staje się trudne.",
   "Esteta może przypisać doświadczeniu piękna szczególną wartość życiową, niezależną od praktycznego pożytku eksponatu.",
   "Obrona autonomii oznacza tu przyznanie sztuce własnych kryteriów oceny również wtedy, gdy przedmiot pełnił wcześniej funkcję użytkową.",
   "Teoria instytucjonalna kieruje uwagę na rolę uczestników świata sztuki, którzy przedstawiają rzecz jako kandydatkę do odbioru artystycznego.",
   "Podejście historyczne pyta o związek zamiaru twórcy z wcześniejszymi sposobami obcowania z dziełami.",
   "Kontekst teorii i praktyk artystycznych może pozwolić widzowi rozpoznać w wystawieniu rzeczy komentarz do tradycji muzeum."
  ]
 ],
 "656": 655,
 "657": 655,
 "658": 655,
 "659": 655,
 "660": 655,
 "661": [
  661,
  "Czy wolno odczytać powieść inaczej, niż zamierzał autor?",
  [
   "Intencjonalista przypisuje zamiarom autora rolę w ustalaniu poprawnego znaczenia, ale musi wskazać wiarygodne świadectwa tych zamiarów.",
   "Antyintencjonalista może odwołać się do publicznego języka utworu i jego organizacji, nawet jeśli prywatne plany autora pozostają nieznane.",
   "Wyznanie autora o zamierzonym efekcie nie rozstrzyga jeszcze, czy efekt osiągnięto i czy utwór jest udany.",
   "Zdanie prawdziwe w świecie powieści może być fałszywe jako opis historii rzeczywistej. Czytelnik rozpoznaje odmienny tryb wypowiedzi.",
   "Czytelnik może rozważyć los bohatera, którego istnienia nigdy nie uznał za rzeczywiste.",
   "W teorii udawania tekst może wyznaczać, co odbiorca ma sobie wyobrażać w ramach wspólnej gry."
  ]
 ],
 "662": 661,
 "663": 661,
 "664": 661,
 "665": 661,
 "666": 661,
 "667": [
  667,
  "Co zmienia cyfrowa kopia obrazu?",
  [
   "Możemy rozpoznać przedstawione drzewo, choć ekran nie ma kształtu drzewa. Wyjaśnienia wymaga sposób widzenia czegoś w obrazie.",
   "Trzeba rozróżnić fizyczną powierzchnię, układ widocznych barw i to, co oglądający dzięki nim rozpoznaje.",
   "Benjamin zwraca uwagę na niepowtarzalne osadzenie dzieła w konkretnym miejscu, czasie i tradycji. Kopia może zmienić ten sposób doświadczenia.",
   "Możliwość wielokrotnego powielania zmienia warunki dostępu. Detal niedostępny w muzeum można oglądać na ekranie w dużym powiększeniu."
  ]
 ],
 "668": 667,
 "669": 667,
 "670": 667,
 "671": [
  671,
  "Czy popularna piosenka musi być artystycznie zachowawcza?",
  [
   "Skala odbioru informuje o zasięgu zjawiska. Sama w sobie nie wyznacza sposobu komponowania ani jakości utworu.",
   "W krytyce Adorna i Horkheimera istotny jest mechanizm standaryzacji produkcji kulturalnej oraz tworzenia pozorów odmienności.",
   "Zarzut kiczu może dotyczyć gotowego wzoru wzruszenia, który zwalnia odbiorcę z samodzielnej interpretacji.",
   "Eksperyment może podważać przyzwyczajenia odbiorców, choć po latach zostanie przyswojony przez kulturę popularną.",
   "Celowo chropowate brzmienie może pełnić ważną funkcję ekspresyjną. Nieprzyjemność odbioru nie przesądza o porażce artystycznej."
  ]
 ],
 "672": 671,
 "673": 671,
 "674": 671,
 "675": 671,
 "676": [
  676,
  "Jak ocenić dwa niemal identycznie brzmiące wykonania?",
  [
   "Obie interpretacje mogą oferować równie wartościowe doświadczenie napięcia, barwy i rytmu.",
   "Pierwsza interpretacja mogła otworzyć nowy sposób wykonywania dzieła, podczas gdy druga powtarzała już uznane odkrycie.",
   "Jeśli utwór wymaga od widza przyjęcia moralnie odpychającej perspektywy, pojawia się pytanie, czy osłabia to jego artystyczne powodzenie.",
   "Dwa koncerty są odrębnymi zdarzeniami. Wyjaśnienia wymaga to, dzięki czemu uznajemy je za wykonania tego samego utworu.",
   "W utworze zależnym od reakcji publiczności odbiorcy mogą współdecydować o rzeczywistym przebiegu wykonania."
  ]
 ],
 "677": 676,
 "678": 676,
 "679": 676,
 "680": 676,
 "681": [
  681,
  "Czego szukają starożytni, pytając o porządek świata?",
  [
   "Początek może oznaczać trwałą zasadę, z której rozumiemy wielość zjawisk, nawet bez wskazania pierwszej chwili czasu.",
   "U różnych autorów termin wiąże się z mową, rozumowaniem lub porządkiem dostępnym rozumowi. Przekład zależy od fragmentu.",
   "Pytając o naturę rzeczy, można badać właściwy jej sposób powstawania, wzrostu i zmiany.",
   "Zestawienie obyczaju z naturą pozwala pytać, które reguły zawdzięczają moc ludzkim ustanowieniom."
  ]
 ],
 "682": 681,
 "683": 681,
 "684": 681,
 "685": [
  685,
  "Jak różni się trafienie w prawdę od wiedzy?",
  [
   "Greckie określenie prawdy można badać zarówno w kontekście prawdziwej wypowiedzi, jak i późniejszych interpretacji odsłaniania się rzeczy.",
   "W wymagającym ujęciu poznania znaczenie ma uchwycenie racji pozwalających wyjaśnić, dlaczego rzecz ma się właśnie tak.",
   "Mniemanie może być trafne. Samo powodzenie sądu nie zapewnia jednak jego trwałego uzasadnienia."
  ]
 ],
 "686": 685,
 "687": 685,
 "688": [
  688,
  "Jak rozpoznajemy równość, skoro żadne dwa patyki nie są idealnie równe?",
  [
   "W platońskim rozumowaniu doskonała równość dostarcza miary, względem której dostrzegamy niedoskonałość widzialnych przykładów.",
   "Uczestnictwo ma wyjaśnić, dzięki czemu wiele przedmiotów nosi to samo określenie. Sama nazwa relacji pozostawia pytanie o jej naturę.",
   "W „Fedonie” postrzeżenie podobnych rzeczy daje okazję do przypomnienia sobie równości samej. Teza ta ma konsekwencje dla rozumienia duszy."
  ]
 ],
 "689": 688,
 "690": 688,
 "691": [
  691,
  "Która zdolność pozwala uchwycić ogólną zasadę?",
  [
   "W jednym z klasycznych znaczeń intelekt pozwala uchwycić to, co ogólne lub podstawowe dla rozumowania. Zakres terminu zmienia się między autorami.",
   "Greckie pojęcie duszy może obejmować zasadę życia, odżywiania i ruchu. Przekład ograniczony do świadomego myślenia bywa za wąski."
  ]
 ],
 "692": 691,
 "693": [
  693,
  "Jak filozoficzne szkoły starożytności rozumiały spokój i osąd?",
  [
   "Epikurejczycy i sceptycy mogli cenić niewzruszoność, choć inaczej rozumieli drogę do wyciszenia niepokoju.",
   "Stoicka wolność od namiętności opartych na wadliwych ocenach pozostawia miejsce na rozumną radość i życzliwość.",
   "Sceptyk może zawiesić rozstrzygnięcie, gdy przeciwstawne racje wydają się równoważne. Samo zawieszenie nie jest zaprzeczeniem tezy.",
   "Stoicki ideał uchwycenia poznawczego zakłada szczególną wiarygodność przedstawienia. Sceptycy kwestionowali możliwość odróżnienia go od łudząco podobnego błędu."
  ]
 ],
 "694": 693,
 "695": 693,
 "696": 693,
 "697": [
  697,
  "Jak pogodzić troskę o siebie z troską o innych w filozofii stoickiej?",
  [
   "Rozpoznawanie tego, co własne i bliskie, zaczyna się od stosunku organizmu do samego siebie. Rozwój rozumnego człowieka pozwala objąć troską również innych ludzi. Opiekun reagujący na cudzą krzywdę może rozpoznawać potrzebę drugiej osoby jako powód własnego działania. Trudne pytanie dotyczy przejścia od naturalnego przywiązania do bezstronnego uwzględnienia ludzi spoza najbliższego kręgu."
  ]
 ],
 "698": [
  698,
  "Czy odchylenie atomu wystarcza do wyjaśnienia wolności?",
  [
   "Minimalne odchylenie atomu ma otwierać możliwość odstępstwa od koniecznego biegu zdarzeń. Sam przypadek nie wyjaśnia jednak odpowiedzialnego wyboru. Wyobraź sobie, że ręka porusza się wskutek losowego zakłócenia. Zniknęła przewidywalność, ale czy wzrosła kontrola działającej osoby? Ten eksperyment oddziela problem konieczności przyrodniczej od problemu sprawstwa."
  ]
 ],
 "699": [
  699,
  "Jak Plotyn wyjaśnia pochodzenie wielości z jedności?",
  [
   "Obraz promieniowania pozwala pomyśleć zależność skutku od źródła, które nie zużywa się przez udzielanie istnienia. Pierwszeństwo jest tu ontologiczne.",
   "Jedno ma poprzedzać nawet rozróżnienie myślącego i przedmiotu myśli. Przypisywanie mu zwykłych cech groziłoby ponownym wprowadzeniem złożoności."
  ]
 ],
 "700": 699,
 "701": [
  701,
  "Jak opisać konkretne istniejące drzewo w języku metafizyki średniowiecznej?",
  [
   "Byt zależny może mieć daną doskonałość w ograniczony sposób dzięki uczestnictwu w jej źródle.",
   "W Tomaszowej analizie można zapytać o akt, dzięki któremu istota urzeczywistnia się jako istniejąca.",
   "Znajomość tego, czym jest dąb, pozwala rozumieć jego definicję bez przesądzania, czy rośnie w danym miejscu.",
   "U Szkota pytanie o „to oto” drzewo dotyczy tego, co czyni tę jednostkę właśnie nią, ponad wspólną naturą gatunkową.",
   "Szkot pozwala odróżnić formalne aspekty mające podstawę w rzeczy, choć nie stanowią dwóch samodzielnych rzeczy."
  ]
 ],
 "702": 701,
 "703": 701,
 "704": 701,
 "705": 701,
 "706": [
  706,
  "Dlaczego ten sam wyraz może pełnić różne funkcje w rozumowaniu?",
  [
   "Porównaj „Człowiek jest ssakiem” i „«Człowiek» ma osiem liter”. W drugim zdaniu termin zastępuje sam wyraz, co zmienia sposób sprawdzania wypowiedzi.",
   "Orzekanie istnienia o bytach różnego rodzaju może zachowywać uporządkowane podobieństwo znaczeń bez ich całkowitego utożsamienia."
  ]
 ],
 "707": 706,
 "708": [
  708,
  "Jak w myśli średniowiecznej ujmowano związek rozumu i woli?",
  [
   "U Tomasza z Akwinu rozumny porządek kierowania stworzeniem stanowi podstawę dla zrozumienia innych rodzajów prawa.",
   "W niektórych stanowiskach pierwszeństwo wyboru woli pozwala wyjaśnić, dlaczego działanie nie jest prostym następstwem poznania dobra.",
   "Intelektualista podkreśla rolę rozpoznania dobra w ukierunkowaniu wyboru. Nie musi z tego wyprowadzać całkowitej bierności woli."
  ]
 ],
 "709": 708,
 "710": 708,
 "711": [
  711,
  "Co pozostaje pewne podczas radykalnego wątpienia Kartezjusza?",
  [
   "Próba zwątpienia w to, że teraz myślę, sama jest aktem myślenia. Moc tego argumentu wiąże się z chwilą jego wykonywania.",
   "Pytanie o naturę podmiotu myślącego wymaga dalszej analizy tego, co wspólne wątpieniu, chceniu i wyobrażaniu.",
   "Rozciągłość ma charakteryzować naturę ciała. Z samej pewności własnego myślenia nie wynika jeszcze istnienie świata cielesnego."
  ]
 ],
 "712": 711,
 "713": 711,
 "714": [
  714,
  "Jak odmiennie Spinoza i Leibniz ujmują aktywność jednostki?",
  [
   "U Spinozy dążenie rzeczy do trwania w swoim istnieniu jest wyrazem jej aktualnej istoty. Nie wymaga świadomego planu przetrwania.",
   "U Leibniza prosta substancja nie ma przestrzennych części. Jej zmiany ujmuje się poprzez następstwo postrzeżeń i wewnętrzne dążenie.",
   "Zgodność przebiegów zmian w monadach ma wynikać z ustanowionego porządku, bez potrzeby przyjmowania bezpośredniej wymiany między nimi."
  ]
 ],
 "715": 714,
 "716": 714,
 "717": [
  717,
  "Co według Kanta można poznać, kiedy oglądamy przedmiot?",
  [
   "Pytanie transcendentalne dotyczy warunków umożliwiających nam doświadczenie przedmiotu, takich jak formy zmysłowości.",
   "Próba zastosowania kategorii poznawczych poza granicami możliwego doświadczenia wymaga osobnego krytycznego uzasadnienia.",
   "Przedmiot dany w doświadczeniu może być empirycznie rzeczywisty. Zjawiska nie należy utożsamiać ze złudzeniem.",
   "Pytanie o rzecz rozważaną niezależnie od naszego sposobu poznawania wyznacza granicę wniosków, które wolno wyprowadzić z doświadczenia."
  ]
 ],
 "718": 717,
 "719": 717,
 "720": 717,
 "721": [
  721,
  "Jak fenomenolog opisze patrzenie na filiżankę?",
  [
   "Opis zaczyna się od sposobu, w jaki przedmiot jest dany patrzącemu, z określonego miejsca i pod konkretnym kątem.",
   "Można zawiesić zwykłe założenie o istnieniu rzeczy, aby prześledzić jej ukazywanie się w świadomości. Nie jest to dowód jej nieistnienia.",
   "Wyobrażeniowa zmiana koloru, uchwytu i kształtu pomaga zbadać, które cechy są niezbędne dla danego rodzaju doświadczenia.",
   "Uwaga kieruje się na stronę aktu, na przykład na różnicę między przypominaniem sobie filiżanki a jej spostrzeganiem.",
   "Badamy przedmiot tak, jak jest domniemany w akcie, wraz ze sposobem jego dania. Interpretacja tego pojęcia jest sporna."
  ]
 ],
 "722": 721,
 "723": 721,
 "724": 721,
 "725": 721,
 "726": [
  726,
  "Dlaczego słyszymy melodię zamiast szeregu odosobnionych dźwięków?",
  [
   "Codzienna praktyka śpiewania i słuchania poprzedza naukowe opisy częstotliwości. Stanowi tło sensowności tych pomiarów.",
   "Aktualna fraza otwiera szereg możliwych dalszych przebiegów. Nie wszystkie muszą być wyraźnie przedstawione słuchaczowi.",
   "Właśnie miniona nuta pozostaje obecna jako miniona bez konieczności przywoływania osobnego wspomnienia.",
   "Nadchodząca nuta jest wstępnie oczekiwana. Zaskakujący akord ujawnia to ukierunkowanie nawet bez świadomej prognozy.",
   "Przez powiązanie kolejnych faz doświadczenia jedna melodia uzyskuje dla słuchacza trwały sens mimo ciągłej zmiany dźwięków."
  ]
 ],
 "727": 726,
 "728": 726,
 "729": 726,
 "730": 726,
 "731": [
  731,
  "Co widać w zwykłym posługiwaniu się młotkiem?",
  [
   "Heidegger pyta o byt, dla którego jego własne bycie jest sprawą i który rozumie siebie poprzez możliwości działania.",
   "Młotek od początku pojawia się w praktyce budowania pośród gwoździ, desek i celów pracy. Relacje te współtworzą sens narzędzia.",
   "Pytanie, jaki to przedmiot, różni się od pytania, co znaczy być narzędziem i w jaki sposób rzeczy są dla nas dostępne.",
   "W sprawnym działaniu uwaga skupia się na mocowaniu deski. Narzędzie może pozostawać w tle właśnie dzięki temu, że działa.",
   "Gdy zaczynamy niezależnie mierzyć ciężar i wymiary młotka, ujmujemy go jako przedmiot o danych własnościach."
  ]
 ],
 "732": 731,
 "733": 731,
 "734": 731,
 "735": 731,
 "736": [
  736,
  "Jaką strukturę ma ludzkie odnoszenie się do przyszłości u Heideggera?",
  [
   "Troska łączy wybieganie ku możliwościom, zastaną sytuację i zaangażowanie w codzienne sprawy. Obejmuje także czas, kiedy się nie martwimy.",
   "Język, epoka i początkowe warunki życia są nam już dane, zanim zaczniemy dokonywać wyborów.",
   "Rozumiemy siebie w świetle możliwości, którymi możemy się stać. Nie musimy mieć szczegółowego planu kariery.",
   "Własna śmiertelność wyznacza nieprzekraczalną granicę możliwości i może zmienić sens obecnych wyborów."
  ]
 ],
 "737": 736,
 "738": 736,
 "739": 736,
 "740": [
  740,
  "Dlaczego kolejne pokolenia inaczej czytają tę samą książkę?",
  [
   "Wykładnia wiąże pytania czytelnika z językiem i całością dzieła. Pewne interpretacje odpadają po konfrontacji ze szczegółami tekstu.",
   "Historia wcześniejszych odczytań współkształtuje nasze pytania, nawet kiedy próbujemy dotrzeć do utworu bez pośredników.",
   "Czytelnik zawsze rozpoczyna rozumienie w określonej sytuacji życiowej, której sam w pełni nie wybrał."
  ]
 ],
 "741": 740,
 "742": 740,
 "743": [
  743,
  "Jak praca może stać się człowiekowi obca?",
  [
   "W analizie Marksa rezultat własnej działalności może wystąpić wobec pracownika jako cudza siła, nad którą utracił kontrolę.",
   "Relacje społeczne przybierają pozór stałych własności rzeczy. Zmienne zasady wymiany mogą wydawać się naturalną koniecznością.",
   "Wyjaśnienie nierówności wyłącznie osobistą zasługą może przesłaniać warunki, które od początku różnicowały szanse.",
   "Jeżeli dyskusja ogranicza się do zwiększania wydajności, poza oceną pozostaje pytanie, czy przyjęty cel jest wart realizacji."
  ]
 ],
 "744": 743,
 "745": 743,
 "746": 743,
 "747": [
  747,
  "Czy jednomyślne zebranie świadczy o porozumieniu?",
  [
   "Habermasowskie odróżnienie orientacji na porozumienie od strategicznego wpływu pozwala zapytać, czy uczestnicy uznali racje, czy tylko ulegli presji.",
   "Sprawdź, kto mógł zażądać wyjaśnień, podważyć dane i zaproponować alternatywę bez ryzyka odwetu. Te warunki stanowią miarę oceny rzeczywistej dyskusji."
  ]
 ],
 "748": 747,
 "749": [
  749,
  "Dlaczego Derrida wraca do relacji między mową i pismem?",
  [
   "Uważna lektura może wykazać, że tekst uprzywilejowujący żywą mowę przypisuje jej cechy uznane wcześniej za wtórne cechy pisma.",
   "Francuska gra różnicy i odroczenia zwraca uwagę na kształtowanie się sensu przez relacje do innych znaków i dalszych użyć.",
   "Znaczenie znaku zachowuje odniesienia do innych, nieobecnych w danej chwili elementów. Dzięki różnicom znak w ogóle daje się rozpoznać.",
   "Pismo przedstawiane jako dodatek do mowy może ją zastąpić podczas nieobecności mówiącego. Ta możliwość ujawnia napięcie w idei samowystarczalnego początku.",
   "Krytyka dotyczy przywileju nadawanego bezpośredniej obecności sensu i przekonaniu, że można dotrzeć do niego poza grą znaków.",
   "Podpis musi dać się rozpoznać w nowych okolicznościach. Powtarzalność umożliwia zarazem oderwanie go od pierwotnej sytuacji."
  ]
 ],
 "750": 749,
 "751": 749,
 "752": 749,
 "753": 749,
 "754": 749,
 "755": [
  755,
  "Co ujawnia historyczne badanie instytucji zdrowia publicznego?",
  [
   "Foucault bada reguły wyznaczające, jakie wypowiedzi mogą funkcjonować jako wiedza i kto jest uprawniony do ich formułowania.",
   "Analiza porównuje warunki porządkowania wiedzy w różnych dziedzinach epoki, wykraczając poza przekonania jednego uczonego.",
   "Pomiar i regulowanie zjawisk związanych z życiem populacji, takich jak narodziny i umieralność, stają się przedmiotem praktyk władzy.",
   "Sposób kierowania ludźmi obejmuje też kształtowanie ich zdolności do samodzielnego kierowania własnym postępowaniem."
  ]
 ],
 "756": 755,
 "757": 755,
 "758": 755,
 "759": [
  759,
  "Jak powtarzane opisy mogą utrwalać społeczne kategorie?",
  [
   "W ujęciu Butler powtarzanie norm i praktyk może współtworzyć efekt trwałej tożsamości. Nie wymaga to świadomego odgrywania wybranej roli.",
   "Nazwy i podziały utrwalone przez administrację kolonialną mogą nadal organizować sposób opowiadania historii po formalnym uzyskaniu niepodległości."
  ]
 ],
 "760": 759,
 "761": [
  761,
  "Jak różne pojęcia myśli chińskiej porządkują pytanie o dobre działanie?",
  [
   "Droga może oznaczać właściwy sposób postępowania lub szerszy porządek przemian. Znaczenie zależy od szkoły i konkretnego tekstu.",
   "Termin może oznaczać moc lub skuteczność właściwą komuś, kto urzeczywistnia drogę. W kontekstach etycznych przekłada się go także jako cnotę.",
   "Humanitarność w relacjach ujawnia się w sposobie reagowania na konkretne potrzeby innych ludzi.",
   "Formy rytuału mogą kształtować dyspozycje człowieka przez powtarzanie gestów szacunku właściwych danej relacji.",
   "Trafność moralna postępowania może wymagać odrzucenia osobistego zysku, gdy przemawiają przeciw niemu racje związane z sytuacją.",
   "Mądrość praktyczna pozwala rozpoznać, jak w konkretnym przypadku właściwie okazać troskę lub szacunek.",
   "Wiarygodność ujawnia się między innymi w zgodności deklaracji z działaniem, dzięki której inni mogą na nas polegać.",
   "Niebo może stanowić odniesienie dla ładu moralnego lub porządku natury. Sposób rozumienia zależy od autora."
  ]
 ],
 "762": 761,
 "763": 761,
 "764": 761,
 "765": 761,
 "766": 761,
 "767": 761,
 "768": 761,
 "769": [
  769,
  "Jak opisać ogrodnika, który pozwala roślinom rosnąć?",
  [
   "Ogrodnik przygotowuje glebę, ale nie ciągnie pędów w górę. Działanie bez wymuszania może wymagać dużej umiejętności.",
   "Roślina rozwija się zgodnie z własnym przebiegiem wzrostu. Obraz ten przybliża ideę spontaniczności i bycia takim z siebie.",
   "Tradycyjne opisy przemian poprzez qi operują kategoriami właściwymi dawnym kosmologiom. Utożsamianie terminu ze współczesną jednostką energii byłoby mylące.",
   "Strona zacieniona i nasłoneczniona zmieniają się w ciągu dnia. Przeciwieństwa można ujmować jako zależne od siebie fazy i relacje."
  ]
 ],
 "770": 769,
 "771": 769,
 "772": 769,
 "773": [
  773,
  "Jak oceniać wezwanie do troski o wszystkich?",
  [
   "Moista zapyta, czy uprzywilejowanie wyłącznie własnej rodziny lub państwa nie wytwarza krzywd, którym można zapobiec przez szerszą troskę.",
   "Zanim ocenimy zasadę, trzeba ustalić, jakie działania zaliczamy do „troski” i czy nazwa odpowiada rzeczywistej praktyce."
  ]
 ],
 "774": 773,
 "775": [
  775,
  "Jak odróżnić pojęcia występujące w indyjskich rozważaniach o wyzwoleniu?",
  [
   "Zależnie od tradycji słowo może odnosić się do powinności, porządku, nauki albo elementu doświadczenia. Jeden przekład nie obejmie wszystkich użyć.",
   "Działania i ich następstwa wiążą kolejne etapy egzystencji. Szkoły różnią się w ocenie roli intencji i sposobu trwania skutków.",
   "Pytanie o powtarzanie narodzin i śmierci dotyczy całego cyklu, z którego poszczególne tradycje szukają drogi wyjścia.",
   "Poszczególne szkoły inaczej określają przeszkodę w wyzwoleniu i stan po jej ustaniu. Nie każda przyjmuje tę samą koncepcję jaźni.",
   "Pytanie o najgłębszą jaźń w tekstach upaniszadowych otwiera możliwość odróżnienia jej od zmiennych stanów umysłu.",
   "W tradycjach wedanty spór dotyczy między innymi relacji ostatecznej rzeczywistości do jaźni i świata. Odpowiedzi niedualistyczne są jedną z możliwości."
  ]
 ],
 "776": 775,
 "777": 775,
 "778": 775,
 "779": 775,
 "780": 775,
 "781": [
  781,
  "Jak może istnieć osoba, skoro zależy od zmiennych warunków?",
  [
   "Buddyjska krytyka trwałego „ja” pozwala pytać o ciągłość procesów bez zakładania niezmiennego właściciela wszystkich doświadczeń.",
   "W madhjamace brak niezależnej własnej natury daje się pogodzić z funkcjonowaniem rzeczy w relacjach i praktykach.",
   "To, co pojawia się dzięki warunkom, może ustać wraz z ich zmianą. Zależność dostarcza sposobu rozumienia przemijania.",
   "Odwołanie do osoby w codziennej rozmowie może być trafne, choć analiza jej ostatecznego statusu nie ujawnia samodzielnego rdzenia.",
   "Przedmiotem krytyki jest tu własna natura mająca ustanawiać rzecz niezależnie od innych warunków. Nie należy utożsamiać jej z dowolną zwyczajną cechą."
  ]
 ],
 "782": 781,
 "783": 781,
 "784": 781,
 "785": 781,
 "786": [
  786,
  "Jak wyjaśnić przejście od widoku dymu do sądu o ogniu?",
  [
   "Indyjskie szkoły spierają się, jakie środki prowadzą do wiarygodnego poznania i czy każde z nich stanowi niezależne źródło.",
   "Bezpośredniemu spostrzeżeniu dymu można przeciwstawić poznanie tego, co na razie niewidoczne za wzgórzem.",
   "Przejście od dymu do ognia wymaga rozpoznania odpowiedniej zależności oraz sprawdzenia, czy obserwowany znak jest rzeczywiście dymem.",
   "Buddyjska teoria wykluczania pozwala zapytać, jak wyrażenie ogólne odróżnia przypadki dymu od tego, co dymem nie jest, bez postulowania realnego uniwersale."
  ]
 ],
 "787": 786,
 "788": 786,
 "789": 786,
 "790": [
  790,
  "Jak dżinijskie pojęcia mogą wpłynąć na przebieg sporu?",
  [
   "Wieloaspektowość przedmiotu skłania do ustalenia, pod jakim względem rozmówca coś twierdzi. Nie oznacza akceptacji każdego zdania w każdym sensie.",
   "Zasada niekrzywdzenia może kierować również doborem słów wobec przeciwnika. Jej zakres wykracza daleko poza etykietę dyskusji."
  ]
 ],
 "791": 790,
 "792": [
  792,
  "Jakie drogi uzasadnienia rozwijano w świecie islamu?",
  [
   "Tradycja filozoficzna twórczo wykorzystywała dziedzictwo greckie, rozwijając między innymi logikę, metafizykę i naukę o duszy.",
   "W teologii dialektycznej argumenty racjonalne mogły służyć obronie i precyzowaniu twierdzeń dotyczących Boga i stworzenia.",
   "W niektórych teoriach inspirowanych Arystotelesem intelekt czynny wyjaśnia przejście od możliwości poznania do aktualnego uchwycenia treści intelektualnej.",
   "U Suhrawardiego rola bezpośredniej obecności poznawanego dla poznającego pozwala pytać o granice wiedzy uzyskiwanej przez definicje."
  ]
 ],
 "793": 792,
 "794": 792,
 "795": 792,
 "796": [
  796,
  "Czy przysłowie o wspólnocie wystarcza do opisania filozofii danego społeczeństwa?",
  [
   "W części południowoafrykańskich interpretacji człowieczeństwo rozwija się przez wzajemną troskę i uczestnictwo. Zakres tej zależności pozostaje przedmiotem debaty.",
   "Trzeba odróżnić wpływ więzi na rozwój człowieka od mocniejszej tezy, że wspólnota współustanawia jego status osoby.",
   "Przypisywanie jednej zbiorowej filozofii wszystkim członkom społeczności może zatrzeć ich rzeczywiste różnice zdań.",
   "Projekt Henry’ego Odery Oruki zwracał uwagę na indywidualnych rozmówców, którzy potrafią krytycznie badać i uzasadniać także odziedziczone przekonania.",
   "Wybór języka publikacji, instytucji i kryteriów uznawania źródeł może utrwalać hierarchię wiedzy mimo ustania formalnej zależności kolonialnej."
  ]
 ],
 "797": 796,
 "798": 796,
 "799": 796,
 "800": 796
};
const definitionArticles={
6:[
['Jakie pytanie zadajemy?', 'Załóżmy, że dwie osoby potrafią bezbłędnie używać słowa „woda”. Jedna z nich pyta teraz, co wspólnego mają ciecz w szklance, lód i para wodna. Zmienił się cel rozmowy. Chodzi o ustalenie, z jaką substancją mamy do czynienia i co decyduje o jej tożsamości mimo zmiany stanu skupienia.'],
['Czego dowiadujemy się o rzeczy?', 'W uproszczonym przykładzie z chemii odpowiedź odwołuje się do budowy cząsteczek H₂O. Pozwala zrozumieć, dlaczego przezroczystość i płynność w temperaturze pokojowej nie wystarczą do rozpoznania wody. Inne substancje też mogą tak wyglądać.'],
['Co to znaczy „realna”?', 'Termin odnosi się do przedmiotu definicji. W tradycji klasycznej chodziło o uchwycenie istoty rzeczy, czyli tego, dzięki czemu jest tym, czym jest. W części podręczników logiki wystarcza słabsze wymaganie jednoznacznego scharakteryzowania przedmiotu. Warto sprawdzić, jakiego kryterium używa dany autor.'],
['Jak odróżnić ją od nominalnej?', 'Pytanie „Jak przetłumaczyć angielskie słowo water?” dotyczy znaczenia wyrazu. Pytanie „Co sprawia, że ta substancja jest wodą?” dotyczy samej substancji. Można znać odpowiedź na pierwsze i nie znać odpowiedzi na drugie.']],
7:[
['Najprostszy przykład', 'Wyobraź sobie, że czytasz recenzję koncertu i po raz pierwszy spotykasz słowo „bis”. Pytasz, co ono znaczy. Ktoś odpowiada, że **„bis” to dodatkowy utwór wykonany na życzenie publiczności po zakończeniu zaplanowanego programu**. Właśnie otrzymałeś definicję nominalną jednego ze znaczeń tego słowa.'],
['Dlaczego nazywa się ją nominalną?', 'Łacińskie słowo *nomen* znaczy „nazwa”. W definicji nominalnej przedmiotem objaśnienia jest wyrażenie językowe. Może to być jeden wyraz, na przykład „bis”, albo całe wyrażenie, takie jak „eksperyment myślowy”. Po usłyszeniu definicji powinieneś umieć zrozumieć wypowiedź, w której ktoś używa tego wyrażenia.'],
['Jak rozpoznać, co jest definiowane?', 'W zdaniu „Wyraz «bis» oznacza dodatkowy utwór wykonany na życzenie publiczności” można wyróżnić trzy części. **Wyrażenie definiowane** to „bis”. Słowo **„oznacza”** łączy je z objaśnieniem. **Wyrażenie definiujące** to cały opis, który podaliśmy, żeby zastąpić nieznany wyraz słowami już zrozumiałymi dla rozmówcy.'],
['Dwa różne cele definicji nominalnej', 'Jeżeli autor słownika opisuje, jak ludzie już używają słowa „bis”, tworzy definicję **sprawozdawczą**. Można ją zakwestionować, pokazując, że nie oddaje dobrze zwyczaju językowego.\n\nBadacz koncertów może też napisać „W tym badaniu przez «bis» rozumiem każdy dodatkowy utwór rozpoczęty po pierwszym zejściu wykonawców ze sceny”. W ten sposób ustala regułę liczenia utworów na potrzeby badania. Jest to definicja **projektująca**. Oceniając ją, zapytamy, czy pozwala konsekwentnie klasyfikować nagrania i czy odpowiada celowi badania.'],
['Czym różni się od definicji realnej?', 'Załóżmy, że ktoś pyta, co znaczy angielskie słowo „gold”. Odpowiedź „Po polsku znaczy tyle co «złoto»” wystarcza osobie, która zna polską nazwę. Z kolei pytanie, co sprawia, że pierwiastek jest złotem, prowadzi do informacji o liczbie protonów w jądrze atomu. Pierwsze pytanie dotyczy języka, drugie natury przedmiotu.\n\nSamo brzmienie zdania nie zawsze rozstrzyga, którą rolę ono pełni. Wyjaśnienie budowy złota może również pomagać uczniowi zrozumieć termin. Decyduje to, na jakie pytanie odpowiada rozmówca.'],
['Czy definicja dowodzi istnienia rzeczy?', 'Możemy zrozumiale wyjaśnić słowo „jednorożec” jako nazwę baśniowego stworzenia przypominającego konia z jednym rogiem na czole. Zrozumienie tej nazwy nie daje podstaw do stwierdzenia, że takie stworzenia żyją w przyrodzie. To dobry sposób zapamiętania, czego dowiadujemy się z definicji nominalnej.']],
8:[
['Kiedy trzeba doprecyzować słowo?', 'Redaktorzy proszą o „krótkie recenzje”. Wszyscy zgodzą się, że dwa zdania to krótka recenzja, a trzydzieści stron to długa. Przy dwóch stronach zaczną się rozbieżności. Redakcja ustala więc, że krótka recenzja na potrzeby tego działu liczy najwyżej 300 słów.'],
['Co się zmieniło?', 'Nowa granica przesądza, jak traktować teksty mające 300 i 301 słów. Z codziennej polszczyzny nie da się wyczytać tej liczby. Redakcja ją wybrała, zachowując typowe przypadki dotychczasowego użycia.'],
['Gdzie przebiega granica regulacji?', 'Gdyby redakcja określiła mianem krótkich wyłącznie recenzje powyżej trzydziestu stron, odwróciłaby zwykły sens słowa. Byłoby to nadanie nowego znaczenia. Definicję regulującą zalicza się do projektujących właśnie dlatego, że zawiera decyzję o przyszłym użyciu wyrażenia.']],
9:[
['Po co ustanawiać znaczenie?', 'Dwoje badaczy analizuje dyskusje w internecie. Pierwszy liczy każdą wiadomość jako osobną wypowiedź, drugi łączy kilka następujących po sobie wpisów tej samej osoby. Nawet przy bezbłędnym liczeniu otrzymają różne wyniki.'],
['Jak wygląda taka definicja?', 'Badacze mogą zapisać „W tym badaniu wypowiedzią nazywamy wszystkie kolejne wiadomości jednej osoby do chwili, gdy odezwie się inny uczestnik”. Dzięki tej umowie trzy wpisy Anny, po których pisze Bartek, dadzą dwie wypowiedzi.'],
['Jak ją oceniać?', 'Jeżeli rozmówca wraca po miesiącu, poprzednia reguła nadal może połączyć jego wpisy. To powód, by rozważyć dodatkową granicę czasu. Decyzję oceniamy ze względu na cel badania, jej jasność i konsekwencje. Definicja projektująca może doprecyzować dotychczasowe użycie albo nadać słowu całkiem nowe znaczenie.']],
10:[
['Co znaczy „pokazać znaczenie”?', 'Dziecko pyta o kolor turkusowy. Pokazujesz próbkę i mówisz „To jest turkusowy”. Zamiast opisywać proporcje błękitu i zieleni, pozwalasz dziecku zobaczyć przykład barwy. Taki sposób objaśniania nazywa się również definicją przez wskazanie.'],
['Dlaczego sam gest bywa niejasny?', 'Jeśli wskażesz turkusowy kubek, dziecko może uznać, że nowe słowo oznacza kubek, jego kształt albo materiał. O poprawnym rozumieniu świadczy dopiero to, czy potrafi użyć słowa w innym przypadku.'],
['Jak sprawdzić zrozumienie?', 'Pokaż turkusowy guzik i turkusową kartkę, a obok połóż czerwony kubek. Poproś o wskazanie rzeczy turkusowych. Zmieniasz przedmioty, zachowując cechę, o którą chodziło. Właśnie dlatego dobrze dobrana seria przykładów potrafi nauczyć więcej niż wielokrotne wskazywanie tej samej rzeczy.']]
};
function definitionArticle(n){
 const test={
 6:['Czy przekład nazwy pierwiastka wyjaśnia, czym jest sam pierwiastek?', 'Przekład podaje odpowiednik językowy. Pytanie o pierwiastek wymaga jeszcze charakterystyki tego, co odróżnia go od pozostałych.'],
 7:['Ktoś mówi „W tym artykule przez «decyzję» rozumiem wybór jednej z co najmniej dwóch możliwości”. Co właśnie zrobił?', 'Ustalił znaczenie wyrazu „decyzja” na potrzeby tekstu. To definicja nominalna ze względu na przedmiot i projektująca ze względu na cel. Sama definicja nie rozstrzyga, czy do podjęcia decyzji konieczna jest świadomość.'],
 8:['Czy próg 300 słów odkryto w słowniku?', 'Nie. Redakcja wybrała granicę, która usuwa niepewność przy klasyfikacji tekstów.'],
 9:['Czy słownik może obalić przyjętą przez badaczy umowę?', 'Może pokazać różnicę między umową a zwyczajem językowym. O przydatności umowy rozstrzyga to, czy odpowiada ona celowi badania.'],
 10:['Czy pokazanie pięciu jednakowych turkusowych kubków usuwa niejasność?', 'Niekoniecznie. Każdy nadal ma zarówno tę samą barwę, jak i ten sam kształt. Lepiej zmienić kształt, zachowując kolor.']
 };
 return definitionArticles[n].map(([title,t])=>'<h3>'+esc(title)+'</h3>'+prose(t).replace('*nomen*','<i>nomen</i>')).join('')+questionBox(...test[n])+
 '<section class="contrast"><h3>Porównaj rodzaje definicji</h3>'+[6,7,8,9,10].filter(i=>i!==n).map(i=>entityButton('C'+String(i).padStart(3,'0'))).join(' · ')+'</section><div class="logic-refs"><h3>Dalsza lektura</h3><a href="https://plato.stanford.edu/entries/definitions/" target="_blank" rel="noopener noreferrer">Stanford Encyclopedia of Philosophy · Definitions ↗</a><a href="https://prawo.uwr.edu.pl/wp-content/uploads/sites/210/2023/08/Wyk_ad_3_Logika_dla_prawnik_w.pdf" target="_blank" rel="noopener noreferrer">Uniwersytet Wrocławski · Logika dla prawników, rodzaje definicji (PDF) ↗</a></div>';
}

const plainDefinitions={
 "6": "Definicja realna to sposób określenia, czym jest dana rzecz lub co wyróżnia rzeczy pewnego rodzaju. Odpowiada na pytanie „Co sprawia, że coś jest właśnie taką rzeczą?”.",
 "7": "Definicja nominalna to wyjaśnienie, co znaczy dane słowo lub wyrażenie. Podaje się w niej znaczenie już przyjęte w języku albo ustala, jak odtąd będziemy rozumieć to wyrażenie w określonym tekście lub rozmowie.",
 "8": "Definicja regulująca to definicja, która precyzuje znane już słowo, żeby było jasne, do jakich przypadków je stosować. Zachowuje jego dotychczasowe znaczenie tam, gdzie nie budziło ono wątpliwości.",
 "9": "Definicja projektująca to propozycja lub postanowienie, jak od tej chwili będziemy używać danego wyrażenia. Może wprowadzić nowe słowo, nadać znanemu słowu nowe znaczenie albo uściślić jego dotychczasowy sens.",
 "10": "Definicja ostensywna to sposób wyjaśniania znaczenia słowa przez pokazanie tego, do czego się ono odnosi. Osoba ucząca się musi przy tym rozpoznać, którą cechę wskazanego przykładu mamy na myśli.",
 "13": "Rozróżnienie pojęciowe to wskazanie, pod jakim względem dwie myśli, cechy lub sytuacje różnią się od siebie, choć często opisujemy je tymi samymi słowami.",
 "14": "Intuicja filozoficzna to osąd, który nasuwa nam się, gdy rozważamy jakiś przypadek, zanim jeszcze potrafimy uzasadnić swoją odpowiedź. Filozof może go następnie sprawdzić, zmieniając szczegóły przypadku.",
 "15": "Eksperyment myślowy to badanie pomysłu przez wyobrażenie sobie starannie dobranej sytuacji i sprawdzenie, do jakich wniosków prowadzi w niej badana zasada.",
 "16": "Równowaga refleksyjna to stan, w którym ogólne zasady, oceny konkretnych przypadków i pozostałe przekonania wzajemnie się wspierają. Dochodzimy do niego, korygując zarówno zasady, jak i poszczególne oceny.",
 "17": "Metoda transcendentalna to sposób rozumowania, w którym wychodzimy od czegoś, co uznajemy za możliwe lub rzeczywiste, i pytamy, jakie warunki muszą być spełnione, aby w ogóle było to możliwe.",
 "18": "Metoda fenomenologiczna to sposób badania doświadczenia przez dokładny opis tego, jak coś się nam ukazuje. Można na przykład opisać, jak widzimy cały stół, choć oglądamy go tylko z jednej strony.",
 "19": "Metoda hermeneutyczna to sposób dochodzenia do znaczenia tekstu, działania lub wytworu kultury przez interpretację jego części w świetle całości i okoliczności powstania.",
 "20": "Genealogia to w filozofii metoda odtwarzania historii przekonań, wartości i praktyk, która pokazuje, jak konkretne konflikty i decyzje nadały im formę uznawaną dziś za oczywistą.",
 "21": "Dialektyka to nazwa różnych sposobów rozwijania myśli przez ujawnianie napięć lub przeciwieństw. U Platona może przyjmować postać rozmowy badającej przekonania, u Hegla dotyczy także przemian samych pojęć.",
 "22": "Krytyka immanentna to ocena stanowiska lub praktyki według zasad, które one same przyjmują. Pokazuje na przykład, że sposób działania instytucji udaremnia jej własny deklarowany cel.",
 "23": "Krytyka transcendentna to ocena stanowiska lub praktyki według kryteriów zaczerpniętych spoza ocenianego stanowiska. Krytyk musi wyjaśnić, dlaczego warto przyjąć właśnie te kryteria.",
 "24": "Naturalizm metodologiczny to podejście, według którego badanie zjawisk powinno korzystać z metod nauk empirycznych i szukać wyjaśnień w przyrodzie. Sam wybór tej metody nie rozstrzyga, co istnieje.",
 "25": "Antynaturalizm metodologiczny to pogląd, że metody nauk przyrodniczych nie wystarczają do odpowiedzi na wszystkie pytania poznawcze. Rozumienie ludzkiego działania może wymagać na przykład interpretacji jego celu.",
 "26": "Scjentyzm to pogląd przypisujący naukom szczegółowym wyjątkowy, a w mocnej wersji wyłączny autorytet w ustalaniu, co można uznać za wiedzę.",
 "27": "Filozofia eksperymentalna to nurt filozofii, który za pomocą ankiet i eksperymentów bada między innymi, jakie sądy ludzie wydają w sprawach filozoficznych i co wpływa na ich odpowiedzi.",
 "28": "Filozofia porównawcza to badanie pytań, pojęć i argumentów różnych tradycji filozoficznych przez zestawienie ich ze sobą, z uwzględnieniem odmiennych języków i celów autorów.",
 "29": "Kontekstualizm metodologiczny to podejście, według którego do zrozumienia twierdzenia potrzebna jest wiedza o sytuacji, w której je sformułowano, i o problemie, na który odpowiadało.",
 "30": "Anachronizm to błąd polegający na przypisaniu ludziom z jednej epoki pojęć, intencji lub sposobów myślenia właściwych innej epoce, bez wystarczających podstaw historycznych.",
 "31": "Zasada życzliwości to wskazówka, by spośród interpretacji zgodnych z wypowiedzią rozmówcy wybierać tę, która czyni jego rozumowanie możliwie spójnym i rozsądnym.",
 "32": "Rekonstrukcja racjonalna to odtworzenie argumentu w uporządkowanej postaci, która uwidacznia jego przesłanki i wniosek. Czasem wymaga dopisania założenia, które autor pozostawił niewypowiedziane.",
 "33": "Historia problemów to sposób pisania historii filozofii, w którym śledzi się, jak kolejne pokolenia formułowały i rozwiązywały pewne pytanie, na przykład o granice wiedzy.",
 "34": "Historia pojęć to badanie zmian znaczenia pojęć i roli, jaką odgrywały w różnych epokach. To samo słowo może przetrwać stulecia, choć zmieni się to, co ludzie przez nie rozumieją.",
 "35": "System filozoficzny to uporządkowany zespół powiązanych ze sobą twierdzeń, w którym przyjęcie określonych zasad pomaga wyjaśnić wiele różnych problemów filozoficznych.",
 "36": "Stanowisko filozoficzne to określona odpowiedź na pytanie filozoficzne wraz z założeniami, od których ta odpowiedź zależy. Różne stanowiska mogą opierać się na tych samych obserwacjach.",
 "37": "Problem filozoficzny to pytanie o podstawy naszego rozumienia świata, poznania lub działania, którego rozstrzygnięcie wymaga zbadania pojęć, założeń i racji.",
 "38": "Postęp filozoficzny to poprawa naszego rozumienia problemów filozoficznych. Może polegać na znalezieniu rozwiązania, ale też na ujawnieniu błędu albo trafniejszym sformułowaniu pytania.",
 "39": "Pluralizm metodologiczny to pogląd, że w badaniu jednego zagadnienia może być uzasadnione stosowanie kilku metod, ponieważ każda pozwala ustalić coś innego.",
 "40": "Autonomia filozofii to zdolność filozofii do stawiania własnych pytań i uzasadniania odpowiedzi za pomocą właściwych jej metod, nawet gdy korzysta z wyników innych nauk."
};
function casebookHTML(n){
 const [start,q,answers]=Array.isArray(casebook[n])?casebook[n]:casebook[casebook[n]];
 const related=answers.map((a,i)=>{
   if(start+i===n)return '';
   const id='C'+String(start+i).padStart(3,'0');
   return '<p>'+entityButton(id)+' · '+esc(a)+'</p>'
 }).join('');
 const compare=related?'<details open><summary>Inne pojęcia w tym przykładzie</summary>'+related+'</details>':'';
 return '<section class="atlas-question"><h3>'+esc(q)+'</h3>'+prose(answers[n-start])+compare+'</section>'
}
const logicReading={
  intro:['forall x: Calgary · Introduction to Formal Logic','https://forallx.openlogicproject.org/'],
  tables:['forall x: Calgary · Characteristic truth tables','https://forallx.openlogicproject.org/html/Ch9.html'],
  conditionals:['Stanford Encyclopedia of Philosophy · Indicative Conditionals','https://plato.stanford.edu/entries/conditionals/'],
  logic:['Stanford Encyclopedia of Philosophy · Classical Logic','https://plato.stanford.edu/entries/logic-classical/'],
  models:['Stanford Encyclopedia of Philosophy · First-order Model Theory','https://plato.stanford.edu/entries/modeltheory-fo/'],
  proof:['Stanford Encyclopedia of Philosophy · Proof Theory','https://plato.stanford.edu/entries/proof-theory/'],
  computation:['Stanford Encyclopedia of Philosophy · Computability and Complexity','https://plato.stanford.edu/entries/computability/']
};
function logicTable(n){
 const op={44:['¬p',p=>!p],45:['p ∧ q',(p,q)=>p&&q],46:['p ∨ q',(p,q)=>p||q],47:['p ⊕ q',(p,q)=>p!==q],48:['p → q',(p,q)=>!p||q],49:['p ↔ q',(p,q)=>p===q]}[n];
 if(!op)return '';
 const rows=n===44?[[true],[false]]:[[true,true],[true,false],[false,true],[false,false]];
 const examples=['Koperta z gwiazdką zawiera zdjęcie. Spełnia warunek.','Gwiazdka jest, lecz zdjęcia brakuje. To jedyny kontrprzykład.','Koperta bez gwiazdki zawiera zdjęcie. Reguła tego nie zabrania. Naruszona byłaby reguła odwrotna.','Nie ma gwiazdki ani zdjęcia. Nie pojawiła się sytuacja, która wymagała zdjęcia.'];
 const val=b=>b?'Prawda':'Fałsz';
 return '<div class="logic-table"><table><caption>Tabela prawdy</caption><thead><tr><th scope="col">p'+(n===48?' · gwiazdka':'')+'</th>'+(n===44?'':'<th scope="col">q'+(n===48?' · zdjęcie':'')+'</th>')+'<th scope="col">'+op[0]+'</th></tr></thead><tbody>'+rows.map(([p,q],j)=>'<tr><td>'+val(p)+'</td>'+(n===44?'':'<td>'+val(q)+'</td>')+'<td class="'+(op[1](p,q)?'yes':'no')+'">'+val(op[1](p,q))+'</td></tr>').join('')+'</tbody></table>'+(n===48?'<fieldset><legend>Sprawdź własną kopertę</legend><label><input type="checkbox" checked data-envelope="p"> Ma gwiazdkę</label><label><input type="checkbox" data-envelope="q"> Ma zdjęcie</label><output aria-live="polite"><b>Fałsz.</b> '+examples[1]+'</output><template>'+examples.map(x=>'<span>'+x+'</span>').join('')+'</template></fieldset>':'')+'</div>';
}
document.addEventListener('change',ev=>{
 if(!ev.target.matches('[data-envelope]'))return;
 const host=ev.target.closest('.logic-table'),[p,q]=Array.from(host.querySelectorAll('input'),x=>x.checked);
 const idx=(p?0:2)+(q?0:1);
 host.querySelectorAll('tbody tr').forEach((el,i)=>el.classList.toggle('chosen',idx===i));
 host.querySelector('output').innerHTML='<b>'+(idx===1?'Fałsz':'Prawda')+'.</b> '+host.querySelector('template').content.children[idx].textContent;
});
function questionBox(q,a){
 return '<section class="atlas-question"><h3>Sprawdź, czy rozumiesz</h3>'+prose(q)+'<details><summary>Pokaż odpowiedź i uzasadnienie</summary>'+prose(a)+'</details></section>'
}
function logicEssay(n,row){
 const [lead,first,deep,q,a,links]=row;
 const sources=n===48?['tables','conditionals','logic']:n>=44&&n<=49?['tables','logic']:n>=73&&n<=75?['computation']:n===76||n===77||n===54||n===55?['models','logic']:n>=65&&n<=72?['logic','proof']:['intro','logic'];
 const parts=deep.split('~');
 const titles=n===41?['Co odróżnia zdanie gramatyczne od logicznego?','Czy trzeba znać odpowiedź?','Czy te same słowa wyrażają tę samą myśl?','Co znaczy „zdanie” w logice formalnej?','Trzy sposoby domknięcia formuły','Co z wykrzyknikami i prośbami?']:['Dlaczego brak gwiazdki wystarcza?','Trzy zapisy tego samego warunku','Czy to potwierdza hipotezę?','Co znaczy słowo „materialna”?','Które wnioski wolno wyciągnąć?','Dlaczego nie można odwrócić strzałki?','Implikacja a wynikanie logiczne'];
 const comparisons=links.split(',').map(no=>records.get('C'+no.padStart(3,'0')));
 const guide=(n===41||n===48)?comparisons.map(e=>entityButton(e.id)).join(' · '):comparisons.map(e=>'<p>'+entityButton(e.id)+' · '+esc(e.gloss)+'</p>').join('');
 return '<h3>'+(n===41?'Trzy wypowiedzi o tej samej wyspie':n===48?'Która koperta obala regułę?':'Jak to rozumieć?')+'</h3>'+prose(first.replaceAll('~','\n\n'))+logicTable(n)+parts.map((p,j)=>(n===48||n===41?'<h3>'+titles[j]+'</h3>':j===0?'<h3>Co z tego wynika?</h3>':'')+prose(p)).join('')+questionBox(q,a)+'<section class="contrast"><h3>Powiązane pojęcia</h3>'+guide+'</section><div class="logic-refs"><h3>Dalsza lektura</h3>'+sources.map(k=>'<a target="_blank" rel="noopener noreferrer" href="'+logicReading[k][1]+'">'+logicReading[k][0]+' ↗</a>').join('')+'</div>'
}
function explanationHTML(e){
 const n=+e.id.slice(1);
 if(definitionArticles[n])return definitionArticle(n);
 if(logicEntries[n])return logicEssay(n,logicEntries[n]);
 if(!e.explanation)return '';
 const parts=e.explanation.split('\n\n'), c=e.comparison, other=records.get(c?.id);
 let out=prose(parts[0]);
 if(casebook[n])out+=casebookHTML(n);
 if(other)out+='<section class="contrast"><h3>Porównaj z pojęciem „'+entityButton(other.id,other.label)+'”</h3>'+prose(other.gloss)+prose(c.text)+'</section>';
 const argument=(incoming.get(e.id)||[]).filter(r=>r.predicate==='uses_concept').map(r=>records.get(r.source)).find(a=>a?.reconstruction&&a?.critical_point);
 if(argument)out+='<section><h3>W argumentacji · '+entityButton(argument.id,argument.label)+'</h3>'+prose(argument.reconstruction)+prose('**Punkt sporny.** '+argument.critical_point)+'</section>';
 return out+(parts.length>1?'<h3>'+(n<=5?'Dalsza analiza':'Szerszy kontekst')+'</h3>'+prose(parts.slice(1).join('\n\n')):'')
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
 $('#conceptCoverage').hidden=state.type!=='concept';$('#conceptCoverage').textContent=concepts.length+' pojęć z objaśnieniami i przykładami · '+articles+' dodatkowe artykuły. Rozwiń opis pod nazwą lub otwórz kartę.';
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
  else{badge=(definitionArticles[+e.id.slice(1)]||logicEntries[+e.id.slice(1)])?'POJĘCIE · OPRACOWANIE':'POJĘCIE · Z PRZYKŁADEM';status='Opracowanie redakcyjne. Bez indywidualnej recenzji naukowej.';}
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
 $('#detail').innerHTML=`<button class="back-to-results" id="backResults">↑ Wróć do wyników</button><div class="detail-top"><div class="detail-meta"><span>${e.id}</span><span> / </span><span>${esc(labels[e.type])}</span>${e.domain_id?'<span> / '+esc(records.get(e.domain_id).label)+'</span>':''}</div><span class="tag ${draft?'draft':''}">${badge}</span></div><h2 class="detail-title">${esc(e.label)}</h2>${e.type==='concept'?'<div class="meaning-heading">Co to znaczy?</div>':''}${e.gloss?'<p class="detail-gloss">'+esc(e.gloss)+'</p>':''}${e.explanation?'':'<div class="detail-status">'+status+'</div>'}${explanation}<div class="detail-actions"><button class="outline" data-favorite="${e.id}" aria-pressed="${saved.favorites.includes(e.id)}">${star(e.id)} ${saved.favorites.includes(e.id)?'W moim wyborze':'Dodaj do wyboru'}</button><button class="outline" id="markLearned">${saved.learned.includes(e.id)?'✓ Przepracowano':'Zaznacz jako przepracowane'}</button><button class="outline" id="copyLink">Kopiuj odnośnik ↗</button></div><div class="body-copy">${content}${e.explanation?'<div class="detail-status">'+status+'</div>':''}${senseHTML}<div data-course-host="${e.id}">${window.AtlasCourse?.relatedLessons(e.id)||''}</div></div>${renderRelations(e.id)}<div class="local-note"><label for="note">Własna notatka</label><textarea id="note" placeholder="Pytanie, brakująca przesłanka, pomysł na lekturę…">${esc(saved.notes[e.id]||'')}</textarea><p class="small-note">Zapis w tej przeglądarce. Eksport postępu znajdziesz w „O wydaniu”.</p></div>`;
 $('#note').addEventListener('input',ev=>{saved.notes[e.id]=ev.target.value;persist();});
 $('#markLearned').addEventListener('click',()=>{saved.learned=saved.learned.includes(e.id)?saved.learned.filter(x=>x!==e.id):[...saved.learned,e.id];persist();$('#markLearned').textContent=saved.learned.includes(e.id)?'✓ Przepracowano':'Zaznacz jako przepracowane';});
 $('#copyLink').addEventListener('click',async()=>{const url=new URL('./',location.href).href+'#'+e.id;try{await navigator.clipboard.writeText(url);toast('Skopiowano odnośnik.');}catch(err){toast(url);}});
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
 for(const [num,definition] of Object.entries(plainDefinitions)){
  const e=records.get('C'+num.padStart(3,'0'));
  e.gloss=definition;
  if(definitionArticles[num]){
    e.explanation=definitionArticles[num].map(row=>row.join(' ')).join('\n\n');
    delete e.comparison;
  }
 }
 for(const [i,row] of Object.entries(logicEntries)){
 const entry=records.get('C'+i.padStart(3,'0'));
 entry.gloss=row[0];
 entry.explanation=row.slice(1,5).join('\n\n').replaceAll('~','\n\n');
 delete entry.comparison;
 }
 for(const entry of records.values()){if(entry.type!=='concept')continue;const n=+entry.id.slice(1),value=casebook[n];if(!value)continue;const [k,q,answers]=Array.isArray(value)?value:casebook[value];entry.caseSearch=q+' '+answers[n-k]}
 for(const r of data.relations){if(!outgoing.has(r.source))outgoing.set(r.source,[]);outgoing.get(r.source).push(r);if(!incoming.has(r.target))incoming.set(r.target,[]);incoming.get(r.target).push(r);}
 $('#domain').insertAdjacentHTML('beforeend',data.entities.filter(e=>e.type==='domain').map(d=>`<option value="${d.id}">${esc(d.label)}</option>`).join(''));
 document.querySelectorAll('.tabs button, #search, #domain, #articlesOnly, #favoritesOnly, #resetCatalog').forEach(e=>e.disabled=false);
 updateCount();downloads();renderStudy();const hash=location.hash.slice(1),initial=records.has(hash)?hash:data.entities.find(e=>e.type==='concept'&&e.label==='Substancja').id;
 openEntity(initial,{scroll:records.has(hash),history:false});window.AtlasAcademy?.boot();
 }catch(err){$('#resultsInfo').textContent='Błąd wczytywania';$('#detail').innerHTML='<p class="empty">'+esc(err.message)+' Odśwież stronę, aby spróbować ponownie.</p>';}
}
init();
