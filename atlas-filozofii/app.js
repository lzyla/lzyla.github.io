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
 .filter(e=>!q||norm([e.id,e.label,preview(e),e.gloss,e.explanation,e.type==='concept'?casebook[+e.id.slice(1)]?.join(' '):'',e.author_credit,e.period,e.group,e.context,e.article_id?records.get(e.article_id).markdown:'',e.type==='philosopher'?[(window.contributions[e.id]||[]).slice(0,3).join(' '),window.AtlasAcademy?.biographySearch(e.id)||''].join(' '):''].join(' ')).includes(q));
}
const logicEntries={
 "41": [
  "Zdaniem w sensie logicznym jest wypowiedź, której w określonych warunkach można przypisać prawdę albo fałsz. Nie trzeba jeszcze wiedzieć, którą z tych wartości ma.",
  "„Na tej wyspie żyją lisy” może być pełnoprawnym zdaniem logicznym, choć nikt z nas nie odwiedził wyspy. Spór o jego prawdziwość można rozstrzygać, szukając śladów zwierząt. Pytanie „Czy są tu lisy?” ma inny cel. Prosi rozmówcę o ustalenie, jak się rzeczy mają.",
  "W języku formalnym zdaniem nazywamy formułę bez zmiennych wolnych. Zapis „x jest lisem” wymaga jeszcze ustalenia wartości x. Gdy dodamy kwantyfikator i powiemy „Istnieje x takie, że x jest lisem”, otrzymamy zdanie. Jego prawdziwość możemy ocenić w ustalonej interpretacji.",
  "Czy „Jutro będzie padać” odpada, bo prognoza jest niepewna?",
  "Niepewność dotyczy naszej wiedzy. W klasycznym ujęciu po ustaleniu dnia, miejsca i znaczenia słowa „padać” mamy twierdzenie o pogodzie.",
  "42,43,59"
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
  "Katalog zwraca książki spełniające dwa kryteria. Książka ma być dostępna w czytelni i mieć polskie wydanie. Choćby każdy tytuł miał wydanie polskie, jedna brakująca książka wystarcza, aby odrzucić ją z wyniku wyszukiwania. Każdy warunek sprawdzamy dla tego samego tytułu.",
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
  "Możemy badać formę relacji niezależnie od jej tematu. „Jest rodzeństwem” jest relacją symetryczną. „Jest wyższy od” jest przechodnia, bo jeśli A przewyższa B, a B przewyższa C, to A przewyższa C. Pokrewne przykłady pozwalają sprawdzić, kiedy wolno przenosić własność z jednej pary na inną.",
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
const casebook={};
function casebookHTML(n){return questionBox(...casebook[n])}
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
 const titles=['Dlaczego brak gwiazdki wystarcza?','Trzy zapisy tego samego warunku','Czy to potwierdza hipotezę?','Co znaczy słowo „materialna”?','Które wnioski wolno wyciągnąć?','Dlaczego nie można odwrócić strzałki?','Implikacja a wynikanie logiczne'];
 return '<h3>'+(n===48?'Która koperta obala regułę?':'Jak to rozumieć?')+'</h3>'+prose(first.replaceAll('~','\n\n'))+logicTable(n)+parts.map((p,j)=>(n===48?'<h3>'+titles[j]+'</h3>':j===0?'<h3>Co z tego wynika?</h3>':'')+prose(p)).join('')+questionBox(q,a)+'<section class="contrast"><h3>Powiązane pojęcia</h3>'+links.split(',').map(i=>entityButton('C'+i.padStart(3,'0'))).join(' · ')+'</section><div class="logic-refs"><h3>Dalsza lektura</h3>'+sources.map(k=>'<a target="_blank" rel="noopener noreferrer" href="'+logicReading[k][1]+'">'+logicReading[k][0]+' ↗</a>').join('')+'</div>'
}
function explanationHTML(e){
 const n=+e.id.slice(1);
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
  else{badge=logicEntries[+e.id.slice(1)]?'POJĘCIE · OPRACOWANIE':'POJĘCIE · Z PRZYKŁADEM';status='Opracowanie redakcyjne. Bez indywidualnej recenzji naukowej.';}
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
 $('#copyLink').addEventListener('click',async()=>{const url=location.origin+location.pathname+'?v=825#'+e.id;try{await navigator.clipboard.writeText(url);toast('Skopiowano odnośnik.');}catch(err){toast(url);}});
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
 for(const [i,row] of Object.entries(logicEntries)){
 const entry=records.get('C'+i.padStart(3,'0'));
 entry.gloss=row[0];
 entry.explanation=row.slice(1,5).join('\n\n').replaceAll('~','\n\n');
 delete entry.comparison;
 }
 for(const r of data.relations){if(!outgoing.has(r.source))outgoing.set(r.source,[]);outgoing.get(r.source).push(r);if(!incoming.has(r.target))incoming.set(r.target,[]);incoming.get(r.target).push(r);}
 $('#domain').insertAdjacentHTML('beforeend',data.entities.filter(e=>e.type==='domain').map(d=>`<option value="${d.id}">${esc(d.label)}</option>`).join(''));
 document.querySelectorAll('.tabs button, #search, #domain, #articlesOnly, #favoritesOnly, #resetCatalog').forEach(e=>e.disabled=false);
 updateCount();downloads();renderStudy();const hash=location.hash.slice(1),initial=records.has(hash)?hash:data.entities.find(e=>e.type==='concept'&&e.label==='Substancja').id;
 openEntity(initial,{scroll:false,history:false});window.AtlasAcademy?.boot();
 }catch(err){$('#resultsInfo').textContent='Błąd wczytywania';$('#detail').innerHTML='<p class="empty">'+esc(err.message)+' Odśwież stronę, aby spróbować ponownie.</p>';}
}
init();
