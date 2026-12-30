'use strict';
window.AtlasLaw = (() => {
const rows=[
 [
  "P002",
  "Anaksymander",
  "pośredni",
  "Porządek i sprawiedliwość",
  "Zachowany fragment wiąże powstawanie i zanikanie rzeczy z oddawaniem sobie sprawiedliwości i zadośćuczynienia zgodnie z porządkiem czasu. Nie jest to teoria ustaw, lecz przeniesienie języka normatywnego na wyjaśnianie kosmosu.",
  "W historii idei fragment pokazuje, jak pojęcia miary, odpłaty i równowagi przekraczały dziedzinę ludzkich instytucji. Nie należy jednak utożsamiać kosmicznej konieczności z normatywnym obowiązkiem prawnym.",
  "Fragment DK 12 B1 (u Symplicjusza)",
  "Czy sprawiedliwość jest cechą świata, czy oceną ludzkich praktyk?"
 ],
 [
  "P003",
  "Heraklit",
  "pośredni",
  "Logos i wspólna norma",
  "Fragmenty Heraklita łączą rozumienie wspólnego logosu z obroną prawa polis. Prawo ludzkie pozostaje zależne od szerszego porządku, a spór nie jest wyłącznie zakłóceniem harmonii.",
  "To wczesny kontekst namysłu nad ponadlokalną miarą prawa. Nie wynika z niego jeszcze katalog niezbywalnych praw ani nowoczesna teoria prawa naturalnego.",
  "Fragmenty DK 22 B44, B114",
  "Czy zmieniające się przepisy mogą opierać się na trwałej racji?"
 ],
 [
  "P007",
  "Protagoras",
  "bezpośredni",
  "Nomos, konwencja, kompetencja obywatelska",
  "W Platońskim Protagorasie przypisywany sofiście mit o darach Zeusa przedstawia poczucie wstydu i sprawiedliwości jako warunek współżycia politycznego, dostępny wszystkim obywatelom. W przeciwieństwie do specjalistycznych umiejętności zdolność ta wymaga powszechnego kształcenia.",
  "Rozróżnienie między physis i nomos otwiera debatę o społecznej genezie prawa, zmienności norm i demokratycznej kompetencji. Relatywizmu poznawczego nie można automatycznie utożsamić z brakiem wszelkich racji normatywnych.",
  "Platon, Protagoras 320c–328d; Teajtet 152a",
  "Czy kompetencja do stanowienia prawa wynika z fachowej wiedzy, czy z uczestnictwa we wspólnocie?"
 ],
 [
  "P008",
  "Sokrates",
  "bezpośredni",
  "Posłuszeństwo i sumienie",
  "W Kritonie Sokrates rozważa ucieczkę po skazaniu. Personifikowane prawa przypominają mu o zobowiązaniach wynikających z życia w polis. W Obronie Sokratesa filozof deklaruje natomiast wierność misji filozoficznej mimo nacisku sądu.",
  "Napięcie między tymi tekstami stanowi punkt wyjścia dla teorii obowiązku politycznego, obywatelskiego nieposłuszeństwa oraz różnicy między autorytetem instytucji a słusznością decyzji. Nie należy przedstawiać Sokratesa jako zwolennika bezwarunkowego posłuszeństwa.",
  "Platon, Kriton 50a–54d; Obrona 29c–30c",
  "Czy niesprawiedliwy wyrok może tworzyć obowiązek jego wykonania?"
 ],
 [
  "P009",
  "Platon",
  "bezpośredni",
  "Sprawiedliwość, rządy prawa i wiedzy",
  "W Państwie sprawiedliwość oznacza harmonijne uporządkowanie części duszy i polis. Filozof-król posiadać ma wiedzę o dobru, której nie zastąpi sama opinia większości. W Polityku pojawia się napięcie między wiedzą rządzącego a sztywnością ogólnych reguł; w Prawach większe znaczenie uzyskuje trwały porządek prawny.",
  "Platon ujawnia problem praworządności i eksperckiej władzy: nawet trafna reguła ogólna nie przewiduje każdej sytuacji, ale uzależnienie decyzji od niekontrolowanego eksperta zagraża wspólnocie. Późniejsze teorie konstytucjonalizmu rozważają podobne napięcie w innych warunkach.",
  "Państwo IV i VII; Polityk 293a–301a; Prawa IV",
  "Czy model AI o większej wiedzy niż urzędnik powinien otrzymać władzę rozstrzygania?"
 ],
 [
  "P010",
  "Arystoteles",
  "bezpośredni",
  "Sprawiedliwość, słuszność i osąd praktyczny",
  "W Etyce nikomachejskiej Arystoteles odróżnia sprawiedliwość rozdzielczą, opartą na proporcji, oraz wyrównawczą, przywracającą równowagę między stronami. Epieikeia (słuszność) koryguje ogólną regułę, gdy jej dosłowne zastosowanie nie realizuje celu prawodawcy. Phronesis to rozumność praktyczna dotycząca zmiennych okoliczności działania, nie proste stosowanie algorytmu.",
  "Rozróżnienia te wpłynęły na prawo naturalne, teorię wykładni celowościowej, equity oraz współczesne spory o indywidualizację rozstrzygnięć. Nie usprawiedliwiają dowolności sędziego: korekta ma uzasadnienie w niedoskonałości ogólności prawa wobec szczegółu.",
  "Etyka nikomachejska V, VI; Polityka III",
  "Kiedy odstąpienie od literalnego rezultatu jest realizacją prawa, a kiedy jego naruszeniem?"
 ],
 [
  "P011",
  "Epikur",
  "bezpośredni",
  "Sprawiedliwość jako porozumienie",
  "W Głównych myślach sprawiedliwość jest wzajemnie korzystnym porozumieniem w sprawie niewyrządzania krzywdy. Nie jest niezmienną rzeczą istniejącą niezależnie od relacji między ludźmi; zmiana warunków może zmienić użyteczność konkretnej normy.",
  "To ważny starożytny przykład konwencjonalnego i funkcjonalnego rozumienia sprawiedliwości. Nie jest jednak nowoczesną teorią umowy społecznej państwa ani utylitaryzmem Benthama.",
  "Główne myśli 31–38",
  "Czy prawo traci uzasadnienie, gdy przestaje zapewniać wzajemną korzyść?"
 ],
 [
  "P012",
  "Zenon z Kition",
  "bezpośredni",
  "Stoicka wspólnota rozumu",
  "Stoicy pojmowali cnotę jako życie zgodne z rozumną naturą. Przypisywane Zenonowi Państwo wyobraża wspólnotę wykraczającą poza odrębne miasta, w której konwencjonalne bariery tracą zasadniczą wagę.",
  "Stoicyzm, rozwinięty przez późniejszych autorów i recepcję rzymską, zasilał tradycję prawa naturalnego i uniwersalizmu. Nie był jeszcze doktryną międzynarodowych praw człowieka, a źródła o Zenonie mają charakter fragmentaryczny.",
  "Diogenes Laertios, Żywoty VII; Plutarch, O szczęściu Aleksandra I",
  "Czy racjonalna wspólnota wyznacza granice przynależności państwowej?"
 ],
 [
  "P013",
  "Chryzyp",
  "bezpośredni",
  "Wspólny rozum i prawo natury",
  "W dojrzałym stoicyzmie rozum natury i normatywny porządek działania są ze sobą powiązane. Człowiek jako istota rozumna może podjąć działanie zgodne z cnotą niezależnie od zewnętrznych korzyści.",
  "Recepcja stoickich koncepcji w rzymskiej filozofii moralnej i jurysprudencji dostarczała języka powszechnego prawa, obowiązku i wspólnoty. Nie można przypisać Chryzypowi wszystkich późniejszych formuł prawa naturalnego.",
  "Diogenes Laertios VII; Cicero, De legibus I (recepcja)",
  "Czy wspólny rozum wystarcza do ustalenia konkretnego obowiązku prawnego?"
 ],
 [
  "P016",
  "Augustyn z Hippony",
  "bezpośredni",
  "Sprawiedliwość i legitymizacja",
  "W Państwie Bożym Augustyn podważa moralny prestiż imperiów, gdy pozbawione sprawiedliwości przypominają zorganizowaną przemoc. Rozróżnienie dwóch państw nie pokrywa się po prostu z granicą Kościoła i państwa świeckiego; oba porządki historyczne są naznaczone niedoskonałością.",
  "Tradycja augustyńska wpłynęła na chrześcijańskie rozważania o prawie wiecznym, niesprawiedliwej władzy i granicach doczesnego pokoju. Legalność instytucjonalna nie stanowi sama przez się moralnej legitymacji.",
  "Państwo Boże IV.4, XIX; O wolnej woli I",
  "Czym różni się prawowita władza od skutecznej organizacji przymusu?"
 ],
 [
  "P020",
  "Piotr Abelard",
  "pośredni",
  "Intencja i odpowiedzialność",
  "W Etyce, czyli Poznaj samego siebie Abelard rozróżnia skłonność, zewnętrzny czyn i zgodę wewnętrzną na zło. Moralna wina wiąże się z intencjonalnym przyzwoleniem, nie wyłącznie z fizycznym skutkiem.",
  "To ważny kontekst historyczny dla odróżnienia odpowiedzialności moralnej od prawnej oraz sporów o zamiar, winę i dowód stanu psychicznego. Nie jest to gotowa doktryna mens rea współczesnego prawa karnego.",
  "Ethica seu Scito te ipsum",
  "Jak oceniać odpowiedzialność, gdy szkodliwy skutek nie był zamierzony?"
 ],
 [
  "P021",
  "Al-Farabi",
  "bezpośredni",
  "Prawo, cnota i polityka",
  "Al-Farabi łączy filozofię polityczną z pytaniem o doskonałość człowieka. Miasto cnotliwe wymaga praw i instytucji ukierunkowanych na prawdziwe szczęście; filozofia i religijna reprezentacja prawdy pełnią różne funkcje społeczne.",
  "Jego teoria ukazuje relację między wiedzą rządzącego, wychowawczą funkcją prawa i legitymizacją norm w tradycji islamskiej filozofii politycznej. Nie należy utożsamiać jej z nowoczesnym pluralizmem konstytucyjnym.",
  "O państwie doskonałym; Księga religii",
  "Czy prawo powinno kształtować cnotę obywatela, czy ograniczać się do koordynacji działań?"
 ],
 [
  "P024",
  "Ibn Rushd (Awerroes)",
  "bezpośredni",
  "Interpretacja i jurysprudencja",
  "Awerroes był również sędzią i jurystą malikickim. W Rozprawie rozstrzygającej analizuje relację między demonstracyjnym rozumowaniem a interpretacją objawienia, dopuszczając interpretację niedosłowną w odpowiednich warunkach. Bidayat al-mujtahid porządkuje rozbieżności jurystów i ich podstawy argumentacyjne.",
  "Jest ważny dla porównawczej teorii wykładni: konflikt interpretacji może wynikać z różnych przesłanek językowych i metod ustalania normy. Nie oznacza to nieograniczonej swobody interpretatora.",
  "Decisive Treatise; Bidayat al-mujtahid",
  "Jak odróżnić uprawnioną interpretację od narzucenia tekstowi własnej tezy?"
 ],
 [
  "P025",
  "Mojżesz Majmonides",
  "bezpośredni",
  "Prawo, racje i kodyfikacja",
  "Majmonides systematyzował prawo żydowskie w Miszne Tora, a w Przewodniku błądzących analizował cele przykazań, takie jak porządek społeczny i doskonalenie poznania. Rozróżnienie racji normy od jej literalnego brzmienia nie przekreśla autorytetu tradycji.",
  "Jego prace pokazują, że kodyfikacja i poszukiwanie celu prawa mogą współistnieć z normatywnością religijną. Stanowią ważny przykład poza nowoczesną europejską teorią prawa stanowionego.",
  "Miszne Tora; Przewodnik błądzących III.26–49",
  "Czy znajomość celu przykazania zezwala na samodzielne odstąpienie od jego brzmienia?"
 ],
 [
  "P026",
  "Tomasz z Akwinu",
  "bezpośredni",
  "Prawo naturalne i determinacja",
  "W Sumie teologicznej prawo jest rozumnym uporządkowaniem dla dobra wspólnego, ustanowionym przez odpowiedzialnego za wspólnotę i ogłoszonym. Tomasz odróżnia prawo wieczne, naturalne, ludzkie i Boże. Z ogólnych zasad rozumu praktycznego konkretne przepisy mogą wynikać przez wnioskowanie albo przez determinatio, czyli wybór jednego dopuszczalnego rozwiązania.",
  "Prawo pozytywne ma więc rzeczywistą autonomię instytucjonalną, choć podlega moralnej ocenie. Niesprawiedliwa ustawa może nie wiązać sumienia, z zastrzeżeniem okoliczności takiej odmowy. Współczesny Finnis rozwija tę tradycję w języku podstawowych dóbr i rozumu praktycznego.",
  "Suma teologiczna I–II, kwestie 90–97",
  "Jaka różnica zachodzi między obowiązywaniem ustawy a moralną powinnością jej przestrzegania?"
 ],
 [
  "P028",
  "Jan Duns Szkot",
  "pośredni",
  "Wola i zakres norm naturalnych",
  "Szkot różnicuje konieczne zasady moralne i nakazy zależne od woli Bożej; nie wszystkie przykazania mają jednakowy status konieczności. Jego stanowiska nie należy redukować do tezy, że dowolny rozkaz tworzy dobro.",
  "Rozróżnienie pomaga uchwycić średniowieczne spory o rolę woli prawodawcy, racjonalne ograniczenia stanowienia norm i zakres zmienności prawa. Związek z nowoczesnym pozytywizmem jest przedmiotem historycznych sporów, nie prostą linią rozwoju.",
  "Ordinatio III, dist. 37",
  "Które normy wynikają z racji koniecznych, a które z uprawnionej decyzji?"
 ],
 [
  "P029",
  "Wilhelm Ockham",
  "bezpośredni",
  "Uprawnienia i ograniczenia władzy",
  "W sporze o ubóstwo franciszkańskie Ockham analizował różnicę między faktycznym używaniem rzeczy a prawem do korzystania z niej. Krytykował także roszczenia papieża do nieograniczonej władzy.",
  "Jego teksty stanowią ważny etap historii uprawnień podmiotowych i ograniczeń jurysdykcji. Teza, że sam wynalazł nowoczesne prawa jednostki, jest jednak sporna; terminologia ma dłuższą historię kanonistyczną.",
  "Opus nonaginta dierum; Dialogus",
  "Czym różni się możliwość faktyczna działania od posiadania uprawnienia?"
 ],
 [
  "P031",
  "Niccolò Machiavelli",
  "bezpośredni",
  "Prawo i skuteczność władzy",
  "W Księciu oraz Rozważaniach nad pierwszym dziesięcioksięgiem historii Rzymu Liwiusza Machiavelli bada warunki utrzymania władzy, konflikt społeczny, instytucje i stabilność republiki. Konflikt między ludem a możnymi może prowadzić do praw sprzyjających wolności.",
  "Wpływ na realizm polityczny i republikanizm polega na odróżnieniu deklarowanych cnót od rzeczywistych mechanizmów instytucjonalnych. Nie wynika z niego, że każde bezprawie władcy jest usprawiedliwione sukcesem.",
  "Książę XV–XVIII; Rozważania I.4",
  "Czy skuteczność rządzenia może uzasadnić odstąpienie od reguł?"
 ],
 [
  "P033",
  "Thomas Hobbes",
  "bezpośredni",
  "Suwerenność i prawo pozytywne",
  "Hobbes wyprowadza potrzebę państwa z niepewności i konfliktu w stanie natury. Umowa ustanawia suwerena, który zapewnia pokój. Prawo cywilne zależy od publicznego autorytetu i wymaga rozpoznawalnych znaków woli prawodawcy; prawa natury są racjami dążenia do pokoju.",
  "Hobbes jest ważnym poprzednikiem teorii suwerenności i rozkazowych koncepcji prawa. Jego prawo natury oraz niektóre niezbywalne możliwości samoobrony odróżniają go jednak od prostego obrazu prawa jako dowolnej woli władcy.",
  "Lewiatan XIII–XV, XVII–XVIII, XXVI",
  "Skąd bierze się autorytet prawodawcy i czy może być absolutny?"
 ],
 [
  "P036",
  "Baruch Spinoza",
  "bezpośredni",
  "Prawo, moc i wolność myślenia",
  "Spinoza wiąże prawo naturalne z faktyczną mocą działania, a stabilność państwa z organizacją wspólnych interesów. W Traktacie teologiczno-politycznym broni swobody filozofowania, wskazując, że próba kontroli przekonań może szkodzić pokojowi.",
  "Jego stanowisko łączy realistyczną analizę norm i siły z obroną wolności intelektualnej. Jest inspiracją dla krytyki granic państwowej jurysdykcji, nie prostym utożsamieniem prawa pozytywnego z fizyczną przemocą.",
  "Traktat teologiczno-polityczny XVI, XX; Traktat polityczny II",
  "Czy państwo może skutecznie stanowić prawo dotyczące przekonań?"
 ],
 [
  "P037",
  "John Locke",
  "bezpośredni",
  "Prawa naturalne i ograniczony rząd",
  "Jednostki posiadają w stanie natury prawa do życia, wolności i majątku oraz podlegają prawu natury. Rząd ustanowiony za zgodą ma działać dla ochrony tych praw, poprzez rozpoznawalne reguły i bez arbitralnej władzy. Naruszenie powierzonego zaufania może uzasadnić opór.",
  "Locke wpłynął na konstytucjonalizm, liberalizm, teorię własności i praw podmiotowych. Jego argumentacja pozostawia spory o zawłaszczenie, zgodę milczącą i historyczny zakres równości.",
  "Dwa traktaty o rządzie, II §§ 4–15, 25–51, 123–142, 222–243",
  "Czy zgoda na władzę może obejmować zrzeczenie się podstawowych praw?"
 ],
 [
  "P039",
  "Gottfried Wilhelm Leibniz",
  "bezpośredni",
  "Racjonalizacja jurysprudencji",
  "Leibniz był wykształconym prawnikiem i postulował metodę systematyzowania jurysprudencji. Zasadę sprawiedliwości łączył z roztropnie rozumianą życzliwością; w jej ujęciu odgrywają rolę racje, których nie wyczerpuje decyzja silniejszego.",
  "Jego projekt uporządkowania pojęć prawnych i rozumowań jest jednym z historycznych kontekstów formalizacji prawa. Nie oznacza, że każdy konflikt prawny można rozstrzygnąć samym rachunkiem logicznym.",
  "Nova methodus discendae docendaeque jurisprudentiae; Meditation on the Common Concept of Justice",
  "Jak daleko można formalizować rozumowanie prawne bez utraty treści aksjologicznej?"
 ],
 [
  "P041",
  "David Hume",
  "bezpośredni",
  "Konwencja, sprawiedliwość i fakty",
  "Hume wyjaśnia reguły własności i dotrzymywania obietnic jako konwencje powstające w warunkach ograniczonych zasobów i współzależności. Sprawiedliwość jest cnotą sztuczną w sensie zależności od praktyk społecznych, nie w sensie fałszu. Zwraca też uwagę na nieuzasadnione przechodzenie od zdań o tym, co jest, do powinności.",
  "Jego myśl wspiera analizę społecznego powstawania norm oraz odróżnienie opisu skuteczności prawa od jego usprawiedliwienia. Nie dowodzi, że wszelkie rozumowanie normatywne jest niemożliwe.",
  "Traktat o naturze ludzkiej III.1.1 i III.2; Badania dotyczące zasad moralności III",
  "Czy powszechność określonej praktyki wystarcza, aby uznać ją za normę?"
 ],
 [
  "P042",
  "Jean-Jacques Rousseau",
  "bezpośredni",
  "Wola powszechna i autonomia polityczna",
  "Umowa społeczna ma przekształcić podleganie cudzej woli w posłuszeństwo prawu, które obywatele ustanawiają jako wspólnota. Wola powszechna dotyczy wspólnego interesu i nie jest prostą sumą interesów prywatnych. Ustawa ma charakter ogólny.",
  "Rousseau wpłynął na idee suwerenności ludu i demokratycznej legitymizacji. Trudność polega na ustaleniu, kto i według jakiej procedury rozpoznaje wolę powszechną oraz jak chronić mniejszości przed jej zawłaszczeniem.",
  "Umowa społeczna I.6–8, II.1–6",
  "Czy demokratyczna większość zawsze wyraża wolę powszechną?"
 ],
 [
  "P043",
  "Adam Smith",
  "bezpośredni",
  "Sprawiedliwość, własność i instytucje",
  "Smith traktuje sprawiedliwość jako szczególną sferę moralności, w której naruszenie uzasadnia społeczne potępienie i przymus. W wykładach z jurysprudencji bada rozwój prawa własności, rządu i wymiany, uwzględniając formy organizacji gospodarczej.",
  "Jest ważny dla ekonomicznej i historycznej analizy instytucji oraz rozróżnienia dobroczynności od egzekwowalnych obowiązków. Nie wynika z jego myśli, że każde prawo należy oceniać wyłącznie według efektywności rynku.",
  "Teoria uczuć moralnych II.ii; Lectures on Jurisprudence",
  "Które powinności moralne należy zabezpieczać przymusem prawnym?"
 ],
 [
  "P044",
  "Mary Wollstonecraft",
  "bezpośredni",
  "Równość i obywatelstwo",
  "W Obronie praw kobiety Wollstonecraft krytykuje instytucjonalne wykluczenie kobiet z wykształcenia i samodzielności, wskazując, że pozorne braki kompetencji są skutkiem społecznych warunków. Uniwersalność rozumu i cnoty podważa płciowe ograniczenia praw.",
  "To istotne źródło myślenia o równym obywatelstwie, równości materialnej i krytyce prawa rodzinnego. Daje narzędzie odróżnienia formalnej deklaracji równości od rzeczywistych warunków korzystania z uprawnień.",
  "A Vindication of the Rights of Woman, rozdz. II, IV, IX",
  "Czy formalnie jednakowe przepisy są sprawiedliwe przy nierównych możliwościach działania?"
 ],
 [
  "P045",
  "Immanuel Kant",
  "bezpośredni",
  "Autonomia, prawo i osąd",
  "W Metafizyce moralności Kant odróżnia legalność czynu od moralności jego maksymy. Prawo dotyczy zewnętrznych relacji wolności: działanie jednego ma móc współistnieć z wolnością wszystkich według prawa powszechnego. Przymus może być uzasadniony jako przeciwdziałanie przeszkodzie dla wolności. W Krytyce władzy sądzenia rozróżnia sąd determinujący i refleksyjny; jest to rozróżnienie epistemiczne, nie gotowa teoria orzekania.",
  "Kant stanowi podstawę deontologicznych teorii praw, autonomii i nieinstrumentalnego traktowania osób. W badaniach nad AI pozwala odróżnić zgodność wyniku z normą od odpowiedzialnego uzasadnienia aktu decyzji. Przeniesienie kategorii sądu refleksyjnego na prawo wymaga argumentu, nie samej analogii.",
  "Metafizyka moralności, Nauka prawa, Wstęp §§ B–E; Uzasadnienie metafizyki moralności II; Krytyka władzy sądzenia, Wstęp IV",
  "Czy prawidłowy wynik systemu automatycznego wystarcza do uzasadnienia ingerencji w cudzą wolność?"
 ],
 [
  "P046",
  "Johann Gottlieb Fichte",
  "bezpośredni",
  "Uznanie i wzajemne ograniczenie wolności",
  "W Podstawach prawa naturalnego Fichte wyprowadza relację prawną z warunków samowiedzy podmiotów wolnych. Inny podmiot zostaje rozpoznany jako zdolny do samodzielnego działania, a wolność każdego wymaga wzajemnego ograniczenia wobec wolności drugiego.",
  "Jego koncepcja wnosi do filozofii prawa relacyjny charakter podmiotowości i uznania, odróżniając wymiar prawa od czystej powinności moralnej. Prowadzi do pytania o instytucje, które gwarantują wzajemność.",
  "Grundlage des Naturrechts §§ 1–4",
  "Czy uznanie podmiotu wymaga realnej możliwości zakwestionowania decyzji, która go dotyczy?"
 ],
 [
  "P048",
  "Georg Wilhelm Friedrich Hegel",
  "bezpośredni",
  "Prawo jako urzeczywistnienie wolności",
  "W Zasadach filozofii prawa Hegel odróżnia prawo abstrakcyjne (osoba, własność, umowa), moralność (intencja, odpowiedzialność) i etyczność (rodzina, społeczeństwo obywatelskie, państwo). Wolność urzeczywistnia się w instytucjach wzajemnego uznania, a nie tylko przez brak ingerencji.",
  "Jego myśl wpłynęła na instytucjonalne i społecznie zakorzenione ujęcia prawa, własności oraz kary. Nie usprawiedliwia automatycznie każdej istniejącej instytucji; racjonalność porządku stanowi wymaganie filozoficzne.",
  "Zasady filozofii prawa §§ 4–33, 34–104, 142–157, 182–256",
  "Czy instytucja może zwiększać wolność, równocześnie ograniczając dowolność jednostki?"
 ],
 [
  "P049",
  "Arthur Schopenhauer",
  "bezpośredni",
  "Krzywda, prawo i państwo",
  "Schopenhauer ujmuje niesprawiedliwość przez naruszenie sfery woli innej jednostki. Państwo ma zabezpieczać przed skutkami egoizmu za pomocą przymusu, podczas gdy moralna wartość działania wiąże się ze współczuciem.",
  "Rozróżnia motywację moralną od zewnętrznego zabezpieczania prawa. Jest to alternatywna wobec kantowskiej perspektywa uzasadnienia instytucji przymusu, zakorzeniona w pesymistycznej antropologii.",
  "Świat jako wola i przedstawienie I § 62; O podstawie moralności",
  "Czy dobry skutek prawnej sankcji wymaga moralnej przemiany sprawcy?"
 ],
 [
  "P052",
  "Karl Marx",
  "bezpośredni",
  "Prawo, własność i stosunki produkcji",
  "Marks analizuje formalną równość wymiany oraz jej współistnienie z nierównością materialną. Prawo własności i umowa nie są niezależne od stosunków produkcji; w Krytyce programu gotajskiego pokazuje, że jednakowa miara stosowana do nierównych ludzi może utrwalać różnice.",
  "Marksizm wpłynął na materialistyczne teorie prawa, krytykę liberalnej równości i badania społecznych funkcji norm. Nie należy jednak redukować całego prawa do automatycznego odbicia gospodarki ani przypisywać Marksowi jednej kompletnej teorii jurysprudencji.",
  "Kapitał I, rozdz. 6 i 10; Krytyka programu gotajskiego I; W kwestii żydowskiej",
  "Kiedy formalna swoboda umowy rzeczywiście chroni słabszą stronę?"
 ],
 [
  "P053",
  "Friedrich Engels",
  "bezpośredni",
  "Geneza państwa i instytucji własności",
  "Engels badał przemiany organizacji pokrewieństwa, własności i państwa jako instytucji powiązanych z rozwarstwieniem społecznym. W jego ujęciu władza publiczna uzyskuje odrębną organizację w warunkach konfliktów klasowych.",
  "Jego pisma wpłynęły na historyczno-materialistyczne ujęcia państwa i prawa. Dziewiętnastowieczne założenia antropologiczne wymagają krytycznej lektury w świetle późniejszych badań.",
  "Pochodzenie rodziny, własności prywatnej i państwa IX",
  "Jak analizować powiązania między zmianami gospodarczymi a formą prawa bez redukcjonizmu?"
 ],
 [
  "P054",
  "John Stuart Mill",
  "bezpośredni",
  "Zasada krzywdy i wolność",
  "W O wolności Mill broni ograniczenia społecznego i państwowego przymusu wobec dorosłych zdolnych do samostanowienia: zapobieganie krzywdzie innych stanowi zasadniczą rację ingerencji, a samo dobro zainteresowanej osoby nie wystarcza. Wolność opinii wspiera korektę błędów i rozwój indywidualności.",
  "Zasada krzywdy wpłynęła na debaty o kryminalizacji, paternalizmie i wolności wypowiedzi. Spory dotyczą definicji krzywdy, ryzyka, szkód rozproszonych i wyjątków samego Milla.",
  "O wolności I–V; Utylitaryzm V",
  "Kiedy prawne ograniczenie działania z powodu ryzyka jest uzasadnione, a kiedy paternalistyczne?"
 ],
 [
  "P055",
  "Friedrich Nietzsche",
  "bezpośredni",
  "Genealogia winy i kary",
  "W Z genealogii moralności Nietzsche śledzi zmienne znaczenia winy, długu i kary. Rozróżnia pochodzenie praktyki od jej późniejszych celów: jedna instytucja może być wielokrotnie reinterpretowana przez nowe układy sił.",
  "Genealogia inspiruje krytyczne badania prawa, zwłaszcza gdy zastane normy przedstawiają się jako oczywiste lub ponadczasowe. Nie dostarcza sama w sobie normatywnego kryterium sprawiedliwego wyroku. Foucault rozwija odmiennie tę metodę w analizach dyscypliny i kary.",
  "Z genealogii moralności II §§ 4–15",
  "Czy obecna funkcja sankcji wyjaśnia jej historyczne pochodzenie i legitymizuje jej użycie?"
 ],
 [
  "P056",
  "Charles Sanders Peirce",
  "pośredni",
  "Pragmatyzm i wnioskowanie abdukcyjne",
  "Peirce ujmuje poznanie jako wspólnotowy, korygowalny proces badania. Abdukcja proponuje hipotezę zdolną wyjaśnić zaskakujące dane; dedukcja i indukcja sprawdzają jej konsekwencje.",
  "W teorii dowodzenia sądowego idee te pomagają odróżnić budowanie hipotez od ich weryfikacji. Abdukcja nie jest jednak dowodem winy ani substytutem ciężaru dowodu. Pragmatyzm Peirce’a stanowi szersze tło amerykańskiego pragmatyzmu prawnego.",
  "The Fixation of Belief; How to Make Our Ideas Clear; Pragmatism as the Logic of Abduction",
  "Czy najbardziej przekonująca hipoteza o zdarzeniu jest już jego udowodnieniem?"
 ],
 [
  "P057",
  "William James",
  "pośredni",
  "Pragmatyzm i pluralizm",
  "James ocenia znaczenie tez przez praktyczne różnice, jakie powodują w doświadczeniu. Jego pragmatyzm nie utożsamia dowolnej korzyści z prawdą; zakłada sprawdzanie przekonań w zetknięciu z rzeczywistością.",
  "W metodologii prawa inspiruje uwagę na konsekwencje interpretacji i wielość doświadczeń stron. Pragmatyczna ocena skutków nie zwalnia z uzasadnienia zgodności z normą i kompetencją organu.",
  "Pragmatism, wykłady II i VI",
  "Jak włączyć empiryczne skutki regulacji do jej wykładni bez zastępowania prawa polityką?"
 ],
 [
  "P060",
  "Wilhelm Dilthey",
  "pośredni",
  "Rozumienie historyczne",
  "Dilthey odróżnia problem rozumienia utrwalonych wytworów życia ludzkiego od wyjaśniania zjawisk przyrodniczych. Teksty i instytucje należy odczytywać w historycznym związku doświadczeń, celów i ekspresji.",
  "Jest ważnym poprzednikiem hermeneutyki prawniczej, choć nie opracował ogólnej teorii wykładni ustaw. Jego perspektywa pokazuje ograniczenie interpretacji abstrahującej od genezy oraz praktyki instytucjonalnej.",
  "Der Aufbau der geschichtlichen Welt in den Geisteswissenschaften",
  "Czy ustalenie kontekstu powstania ustawy przesądza o jej obecnym znaczeniu?"
 ],
 [
  "P063",
  "Ludwig Wittgenstein",
  "pośredni",
  "Reguła, praktyka i język prawny",
  "Dociekania filozoficzne kwestionują wyobrażenie, że dowolny przypadek zastosowania reguły jest rozstrzygany przez kolejną wewnętrzną interpretację. Kierowanie się regułą jest zakorzenione w publicznej praktyce, uczeniu się i kryteriach poprawności.",
  "Jego filozofia języka oddziałuje na teorię wykładni oraz rozumienie otwartej tekstowości prawa. Pomaga dostrzec, że sama formalna reprezentacja normy nie wyznacza automatycznie wszystkich przypadków zastosowania; nie oznacza to, że każdy rezultat jest równie poprawny.",
  "Dociekania filozoficzne §§ 43, 65–71, 185–242",
  "Czy zastosowanie reguły do nowego przypadku wymaga wyłącznie odczytania słów, czy także kompetencji praktycznej?"
 ],
 [
  "P065",
  "Otto Neurath",
  "pośredni",
  "Wiedza publiczna i koordynacja",
  "Neurath podkreśla społeczne, językowe i instytucjonalne warunki wiedzy, odrzucając obraz całkowicie niezależnego punktu wyjścia. Decyzje praktyczne mogą wymagać porównywania wielu niejednorodnych wartości.",
  "Dla polityki prawa jest to inspiracja metodologiczna: przesłanki regulacji powinny podlegać publicznej kontroli, a liczbowe wskaźniki nie muszą tworzyć jednej kompletnej miary. Jest to zastosowanie jego filozofii nauki, nie własna teoria ważności prawa.",
  "Foundations of the Social Sciences; Empirical Sociology",
  "Czy wielokryterialną decyzję regulacyjną można uczciwie sprowadzić do pojedynczego wyniku?"
 ],
 [
  "P071",
  "Karl Popper",
  "bezpośredni",
  "Społeczeństwo otwarte i kontrola władzy",
  "Popper przeciwstawia projektom totalnej przebudowy społeczeństwa reformy cząstkowe, umożliwiające uczenie się na błędach. Istotą demokracji jest między innymi możliwość pokojowego usunięcia rządzących i krytyki decyzji.",
  "W teorii prawa jego myśl wspiera odwracalność reform, instytucje kontroli oraz ocenę skutków regulacji. Falsyfikowalność teorii empirycznej nie jest jednak kryterium moralnej słuszności przepisu.",
  "Społeczeństwo otwarte i jego wrogowie; Nędza historycyzmu",
  "Jak projektować regulację AI, aby błędne założenia można było ujawnić i skorygować?"
 ],
 [
  "P073",
  "John Langshaw Austin",
  "pośredni",
  "Akty mowy i skutki instytucjonalne",
  "Austin pokazuje, że wypowiedź może być działaniem: obietnicą, ogłoszeniem, nadaniem imienia czy wydaniem decyzji. Skuteczność aktu zależy od konwencji, okoliczności i kompetencji uczestników, a nie tylko od prawdziwości zdania.",
  "Prawo jest szczególne, ponieważ wypowiedź organu może zmienić status prawny. Rozróżnienie treści, mocy illokucyjnej i warunków fortunności pomaga analizować umowy oraz orzeczenia. Nie mylić z Johnem Austinem (1790–1859), teoretykiem pozytywizmu prawniczego.",
  "How to Do Things with Words, wykłady I–IV i VIII–XII",
  "Czy tekst wygenerowany przez AI jest wyrokiem, jeśli nie pochodzi od kompetentnego organu?"
 ],
 [
  "P076",
  "Edmund Husserl",
  "pośredni",
  "Intencjonalność i fenomenologiczne podstawy norm",
  "Husserl bada sposób, w jaki przedmioty i sensy są dane świadomości oraz jak możliwa jest intersubiektywna obiektywność. Rozróżnia przeżycie od jego przedmiotu i analizuje świat życia jako kontekst naukowych abstrakcji.",
  "Fenomenologia zainspirowała filozofów prawa, między innymi Adolfa Reinacha, do analizy aktów społecznych i struktur zobowiązań. Husserl sam nie stworzył kompletnej teorii prawa; powiązanie wymaga odróżnienia jego projektu od jurysprudencji fenomenologicznej.",
  "Idee I §§ 84–96; Kryzys nauk europejskich",
  "Czy znaczenie czynności prawnej wyczerpuje się w opisie ruchów ciała i wypowiedzianych słów?"
 ],
 [
  "P078",
  "Max Scheler",
  "pośredni",
  "Wartości, osoba i odpowiedzialność",
  "Scheler rozwija materialną etykę wartości przeciwstawioną czysto formalnemu ujęciu powinności. Wartości i ich hierarchia dostępne są w swoistych aktach poznania emocjonalnego, a osoba nie jest rzeczą ani sumą funkcji.",
  "To tło aksjologicznych teorii prawa i personalistycznego namysłu nad godnością. Nie można z hierarchii wartości automatycznie wydedukować jednoznacznego rozstrzygnięcia prawnego; potrzebna jest dodatkowa argumentacja.",
  "Formalizm w etyce i materialna etyka wartości",
  "Czy hierarchia wartości może samodzielnie przesądzić o wyniku ich konfliktu w sprawie prawnej?"
 ],
 [
  "P081",
  "Jean-Paul Sartre",
  "pośredni",
  "Wolność i odpowiedzialność",
  "Sartre przyjmuje, że człowiek nie posiada z góry ustalonej istoty wyznaczającej jego wybory. Zła wiara polega między innymi na uchylaniu się od odpowiedzialności przez utożsamianie siebie z rolą lub zewnętrznym determinizmem.",
  "W etyce decyzji prawnej może to ujawnić problem urzędnika, który twierdzi, że jedynie wykonał sugestię automatu. Jest to zastosowanie egzystencjalizmu, a nie stanowisko Sartre’a w sprawie odpowiedzialności za systemy AI.",
  "Byt i nicość, cz. I, rozdz. 2; Egzystencjalizm jest humanizmem",
  "Czy podmiot może moralnie usprawiedliwić decyzję samym wykonywaniem przypisanej roli?"
 ],
 [
  "P082",
  "Simone de Beauvoir",
  "bezpośredni",
  "Wolność usytuowana i nierówność",
  "De Beauvoir ukazuje historyczne i społeczne wytwarzanie pozycji kobiety jako Innej. Wolność jest usytuowana: realne możliwości działania zależą od warunków, które nie są dowolnie wybrane przez jednostkę.",
  "Jej myśl stanowi ważny kontekst feministycznej teorii prawa, równości materialnej oraz badań nad dyskryminacją strukturalną. Formalne uprawnienie nie gwarantuje możliwości jego wykorzystania.",
  "Druga płeć, Wprowadzenie i Zakończenie; Etyka dwuznaczności",
  "Jak ocenić neutralny formalnie przepis, który wzmacnia istniejącą asymetrię?"
 ],
 [
  "P084",
  "Hans-Georg Gadamer",
  "bezpośredni",
  "Hermeneutyka i zastosowanie prawa",
  "Gadamer traktuje rozumienie jako proces historycznie usytuowany. Interpretator wnosi wcześniejsze założenia, które mogą zostać zakwestionowane w zetknięciu z tekstem. Zastosowanie nie jest ostatnim technicznym etapem po poznaniu sensu: współtworzy rozumienie.",
  "Hermeneutyka prawnicza jest dla niego istotnym modelem tego procesu. Sędzia ma odczytać znaczenie ogólnej normy w szczególnych okolicznościach, pozostając związany prawem. Wpływ na metodologię wykładni nie oznacza aprobaty arbitralnego subiektywizmu.",
  "Prawda i metoda, część II, rozważania o hermeneutyce prawniczej",
  "Czy można oddzielić ustalenie znaczenia normy od jej zastosowania do konkretnej sprawy?"
 ],
 [
  "P085",
  "Hannah Arendt",
  "bezpośredni",
  "Prawo do posiadania praw i sądzenie",
  "Arendt pokazuje, jak utrata przynależności politycznej może podważać skuteczność nawet deklarowanych praw uniwersalnych. W późniejszych rozważaniach nad sądzeniem, inspirowanych Kantem, bada zdolność uwzględniania innych punktów widzenia bez prostego podporządkowania szczegółu ustalonej regule.",
  "Jej prace są ważne dla praw człowieka, obywatelstwa, odpowiedzialności i namysłu nad samodzielnym osądem. Nie tworzą jednej skończonej jurysprudencji ani technicznego testu prawidłowej decyzji.",
  "Korzenie totalitaryzmu, cz. II rozdz. 9; Eichmann w Jerozolimie; Wykłady o filozofii politycznej Kanta",
  "Czy istnienie formalnego prawa wystarczy, gdy człowiek nie ma instytucji zdolnej go wysłuchać?"
 ],
 [
  "P086",
  "Walter Benjamin",
  "bezpośredni",
  "Przemoc ustanawiająca i zachowująca prawo",
  "Benjamin analizuje różne związki przemocy z prawem: przemoc może ustanawiać porządek prawny albo podtrzymywać jego funkcjonowanie. Wskazuje na problem przymusu, którego legitymację wyznacza sam porządek powstały historycznie.",
  "Jego esej jest ważny dla krytycznej filozofii prawa i Derridiańskich rozważań o autorytecie. Kategorie Benjamina nie stanowią instrukcji działania politycznego ani konwencjonalnego testu legalności.",
  "Przyczynek do krytyki przemocy (1921)",
  "Jak porządek prawny może uzasadnić własne powstanie, jeśli nie istniały jeszcze jego reguły?"
 ],
 [
  "P087",
  "Max Horkheimer",
  "pośredni",
  "Krytyka rozumu instrumentalnego",
  "Horkheimer odróżnia rozum zredukowany do wyboru skutecznych środków od krytycznego pytania o cele. Teoria krytyczna bada społeczny kontekst wiedzy i jej związki z dominacją.",
  "W krytyce prawa pozwala pytać, czy instytucja ocenia słuszność celów, czy jedynie optymalizuje administrację. Nie jest to osobna koncepcja kryteriów obowiązywania norm.",
  "Teoria tradycyjna a teoria krytyczna; Krytyka instrumentalnego rozumu",
  "Czy sprawność procedury może przesłonić niesprawiedliwość jej celu?"
 ],
 [
  "P088",
  "Theodor W. Adorno",
  "pośredni",
  "Tożsamość pojęcia a jednostkowy przypadek",
  "Adorno krytykuje myślenie utożsamiające konkretny przedmiot z ogólnym pojęciem i eliminujące to, co się w nim nie mieści. Dialektyka negatywna utrzymuje napięcie między abstrakcją a szczegółem.",
  "Dla krytycznej refleksji prawnej jest to narzędzie badania sytuacji, gdy klasyfikacja jednostki pomija jej doświadczenie. Nie oznacza odrzucenia koniecznych generalizacji ani bezpośrednio sformułowanej teorii wykładni.",
  "Dialektyka negatywna, Wstęp",
  "Jak zachować równość wobec reguły, nie ignorując istotnych różnic między przypadkami?"
 ],
 [
  "P090",
  "Jürgen Habermas",
  "bezpośredni",
  "Faktyczność, obowiązywanie i dyskurs",
  "Habermas analizuje napięcie między prawem jako wymuszanym porządkiem faktów a roszczeniem do normatywnej ważności. Prawa jednostki i demokratyczne samostanowienie są współzależne; legitymizacja wymaga procedur, w których adresaci mogą rozumieć się także jako autorzy prawa.",
  "Jego teoria dyskursu prawniczego i demokracji oddziałuje na proceduralne koncepcje praworządności, uzasadnienia decyzji i deliberacji publicznej. Idealizacja dyskursu jest kryterium krytyki, nie empirycznym opisem każdego procesu legislacyjnego.",
  "Faktyczność i obowiązywanie, rozdz. III–IV, VII; Teoria działania komunikacyjnego",
  "Czy konsultacja z obywatelami jest realną deliberacją, jeśli system automatyczny wcześniej ustalił dopuszczalne opcje?"
 ],
 [
  "P091",
  "Michel Foucault",
  "bezpośredni",
  "Dyscyplina, normalizacja i władza",
  "W Nadzorować i karać Foucault opisuje przemianę praktyk karnych oraz rozwój dyscyplinarnych technik obserwacji, egzaminowania i klasyfikowania jednostek. Władza nie sprowadza się do rozkazów suwerena ani do zakazów ustawowych; działa również przez wytwarzanie kategorii normalności.",
  "Jego genealogia zmieniła sposób badania instytucji karnych i administracyjnych. W odniesieniu do AI pozwala pytać, jak system punktacji sam ustanawia normy zachowania, choć nie należy przedstawiać tego jako historycznej opinii Foucaulta o algorytmach.",
  "Nadzorować i karać, cz. III; Historia seksualności I",
  "Czy automatyczna klasyfikacja ryzyka jedynie opisuje obywateli, czy także kształtuje ich zachowania?"
 ],
 [
  "P092",
  "Jacques Derrida",
  "bezpośredni",
  "Siła prawa, sprawiedliwość i nierozstrzygalność",
  "W Force of Law Derrida rozróżnia dekonstruowalne prawo (historyczne, tekstowe, egzekwowalne) i sprawiedliwość, która nie daje się wyczerpać w zestawie reguł. Decyzja sprawiedliwa musi odpowiedzieć na jednostkową sytuację, a zarazem pozostawać w relacji do prawa; samo mechaniczne wykonanie reguły nie rozwiązuje tego napięcia.",
  "Dekonstrukcja wpływa na krytyczną teorię prawa i analizę autorytetu. Nierozstrzygalność nie jest pochwałą bezczynności: trzeba podjąć decyzję bez gwarancji kompletnej wiedzy. W kontekście badań nad AI powstaje pytanie, czy obliczony wynik i odpowiedzialny akt rozstrzygnięcia można utożsamić.",
  "Force of Law: The Mystical Foundation of Authority (1990)",
  "Czy można zaprogramować sprawiedliwość, jeśli decyzja wymaga ponownego zinterpretowania reguły wobec konkretnej osoby?"
 ],
 [
  "P093",
  "Gilles Deleuze",
  "bezpośredni",
  "Kontrola i twórcza jurysprudencja",
  "Deleuze odróżnia instytucje dyscyplinarne od płynnych form kontroli, które modulują dostęp, ruch i możliwości działania. W wypowiedziach dotyczących prawa podkreślał znaczenie jurysprudencji jako twórczej praktyki reagowania na nowe przypadki.",
  "Jego perspektywa inspirowała badania nad władzą sieciową, technologiami identyfikacji i normatywnością infrastruktury. To krytyka form kontroli, a nie pełny model konstytucyjnego rozstrzygania.",
  "Postscriptum o społeczeństwach kontroli; Negocjacje",
  "Czy dostęp do usług sterowany automatycznym profilem może pełnić funkcję sankcji bez formalnej decyzji?"
 ],
 [
  "P094",
  "Emmanuel Levinas",
  "pośredni",
  "Odpowiedzialność za Innego i trzeci",
  "Levinas uznaje odpowiedzialność wobec Innego za wcześniejszą niż samowystarczalność podmiotu. Pojawienie się trzeciego wprowadza konieczność porównywania roszczeń, równości i instytucji sprawiedliwości.",
  "Wpływa na etyczne refleksje o prawie, godności oraz relacji między jednostkową odpowiedzialnością a bezstronnością instytucji. Nie daje jednak prostego algorytmu ważenia konkurencyjnych interesów.",
  "Całość i nieskończoność; Inaczej niż być lub ponad istotą, rozważania o trzecim",
  "Jak pogodzić niewymienialność konkretnej osoby z wymogiem jednakowego traktowania wszystkich?"
 ],
 [
  "P095",
  "Paul Ricoeur",
  "bezpośredni",
  "Sprawiedliwość, osąd i instytucje",
  "Ricoeur łączy dążenie do dobrego życia z innymi ze sprawiedliwymi instytucjami. W Le Juste bada akt sądzenia jako praktykę, która rozstrzyga konflikt, rozdziela racje i umożliwia dystans wobec przemocy.",
  "Jego hermeneutyka i etyka praktyczna wspierają teorię uzasadniania decyzji, odpowiedzialności i narracji prawnej. Osąd korzysta z norm, argumentacji i roztropności, zamiast sprowadzać się do subiektywnej intuicji.",
  "O sobie samym jako innym, studia VII–IX; Le Juste",
  "Czy uzasadnienie wyroku powinno wyłącznie dowodzić poprawności normatywnej, czy także przywracać uznanie stron?"
 ],
 [
  "P096",
  "Jean-François Lyotard",
  "pośredni",
  "Spór niewyrażalny w języku sądu",
  "Lyotard odróżnia spór rozstrzygalny według wspólnej reguły od sytuacji différend, w której język rozstrzygania nie pozwala jednej stronie adekwatnie wyrazić doznanej krzywdy.",
  "Dla teorii prawa to problem dostępu do kategorii dowodowych i języka roszczeń. Koncepcja nie oznacza, że rozstrzyganie jest zawsze niemożliwe; zwraca uwagę na krzywdę wynikającą z ograniczonego repertuaru pojęć.",
  "Le Différend (1983)",
  "Czy system rozpoznawania skarg może być niesprawiedliwy, jeśli nie ma kategorii dla rzeczywistej krzywdy?"
 ],
 [
  "P097",
  "Judith Butler",
  "bezpośredni",
  "Normy, uznawalność i podmiot",
  "Butler bada performatywność płci oraz społeczne warunki, w których podmiot staje się rozpoznawalny. Normy nie tylko ograniczają istniejące jednostki, lecz współkształtują kategorie, w których są one postrzegane.",
  "To ważna inspiracja krytyki prawnych klasyfikacji, tożsamości i nierównego uznania. Performatywność nie oznacza dowolnego wyboru tożsamości; dotyczy powtarzanych praktyk i ich normatywnych warunków.",
  "Uwikłani w płeć; Bodies That Matter; Undoing Gender",
  "Jak tworzyć kategorie prawne, które chronią ludzi, nie utrwalając wykluczenia?"
 ],
 [
  "P099",
  "Luce Irigaray",
  "pośredni",
  "Różnica i krytyka abstrakcyjnego podmiotu",
  "Irigaray krytykuje tradycję filozoficzną, która przedstawia męski model podmiotowości jako neutralnie uniwersalny. Podkreśla znaczenie różnicy płciowej i poszukuje języka uznania niewymagającego asymilacji do jednego wzorca.",
  "Jej myśl oddziałuje na feministyczne spory o równość, różnicę i konstrukcję podmiotu praw. Krytycy pytają, czy akcentowanie różnicy nie grozi utrwaleniem esencjalistycznych kategorii.",
  "Speculum of the Other Woman; I Love to You",
  "Czy równość wymaga abstrahowania od różnicy, czy jej czynnego uznania?"
 ],
 [
  "P100",
  "Frantz Fanon",
  "bezpośredni",
  "Kolonializm i prawna konstrukcja nierówności",
  "Fanon pokazuje, jak kolonialne instytucje i kategorie rasowe organizują przestrzeń, status, tożsamość i doświadczenie podmiotów. Formalnie deklarowana uniwersalność człowieczeństwa może współistnieć z wykluczeniem.",
  "Jego prace wpływają na postkolonialne studia prawa, krytykę obywatelstwa i rasizmu instytucjonalnego. Nie stanowią uniwersalnej doktryny stosowania przymusu ani teorii prawa międzynarodowego.",
  "Czarna skóra, białe maski; Wyklęty lud ziemi",
  "Jak odróżnić formalną równość norm od praktyk utrwalających podział kolonialny?"
 ],
 [
  "P101",
  "Edward Said",
  "pośredni",
  "Wiedza, reprezentacja i imperializm",
  "Said analizuje orientalizm jako splot praktyk wiedzy, reprezentacji i władzy, które kształtują obraz społeczeństw przedstawianych jako Inne. Krytyka dotyczy także instytucjonalnych założeń klasyfikacji.",
  "W postkolonialnej teorii prawa jego prace pomagają badać pozornie neutralne kategorie prawa międzynarodowego, migracyjnego i porównawczego. Nie jest to teza, że każda międzykulturowa generalizacja jest nieuprawniona.",
  "Orientalizm, Wprowadzenie; Kultura i imperializm",
  "Jak uwzględnić kontekst w porównaniu systemów prawnych bez traktowania jednego jako miary wszystkich?"
 ],
 [
  "P102",
  "Gayatri Chakravorty Spivak",
  "pośredni",
  "Reprezentacja i wykluczenie głosu",
  "Spivak rozróżnia reprezentowanie w sensie politycznego zastępstwa i przedstawiania, pytając o instytucjonalne warunki słyszalności osób podporządkowanych. Samo umożliwienie wypowiedzi nie gwarantuje jej rozpoznania.",
  "Jej krytyka inspiruje badania dostępu do sprawiedliwości, procedur konsultacji i praw mniejszości. Nie jest to twierdzenie o niezdolności podporządkowanych do mówienia, lecz o strukturach, które przekształcają lub pomijają ich głos.",
  "Can the Subaltern Speak? (1988)",
  "Czy udział w procedurze jest rzeczywisty, jeśli instytucja nie rozpoznaje sposobu wyrażenia roszczenia?"
 ],
 [
  "P106",
  "John Rawls",
  "bezpośredni",
  "Sprawiedliwość jako bezstronność",
  "Rawls proponuje sytuację pierwotną i zasłonę niewiedzy jako konstrukcję uzasadniającą zasady sprawiedliwości: równy system podstawowych wolności oraz warunki dopuszczalności nierówności społeczno-ekonomicznych, obejmujące uczciwą równość szans i korzyść najmniej uprzywilejowanych.",
  "Teoria wpływa na konstytucjonalizm, publiczne uzasadnianie przepisów i dyskusję o dystrybucji. W Liberalizmie politycznym Rawls pyta dodatkowo o stabilność porządku w warunkach trwałego pluralizmu rozumnych doktryn.",
  "Teoria sprawiedliwości §§ 11–17, 24; Liberalizm polityczny, wykład VI",
  "Czy regułę automatycznego przyznawania świadczenia zaakceptowalibyśmy, nie wiedząc, w jakiej sytuacji się znajdziemy?"
 ],
 [
  "P107",
  "Robert Nozick",
  "bezpośredni",
  "Uprawnienia i granice redystrybucji",
  "Nozick proponuje historyczną teorię sprawiedliwego posiadania: znaczenie ma sprawiedliwe nabycie, transfer oraz naprawienie wcześniejszych naruszeń, a nie samo dopasowanie końcowego rozkładu dóbr do wzorca.",
  "Jest ważnym punktem odniesienia w sporze o własność, podatki i granice działania państwa. Krytycy wskazują na trudność rekonstrukcji sprawiedliwości historycznej i nierównych warunków początkowych.",
  "Anarchia, państwo i utopia, część II, rozdz. 7",
  "Czy sprawiedliwość rozkładu zasobów zależy od jego wyniku, czy od historii jego powstania?"
 ],
 [
  "P112",
  "Paul Grice",
  "pośredni",
  "Implikatura i wykładnia językowa",
  "Grice wyjaśnia, jak odbiorcy wnioskują o tym, czego mówiący nie powiedział wprost, na podstawie kontekstu oraz założeń komunikacyjnych. Znaczenie konwersacyjne może się różnić od semantycznego.",
  "W teorii interpretacji prawa pozwala badać relację tekstu, kontekstu i pragmatycznego sensu wypowiedzi. Ustawa nie jest jednak zwykłą rozmową; wielość autorów i adresatów wymaga uwzględnienia instytucjonalnych ograniczeń analogii.",
  "Logic and Conversation (1975)",
  "Kiedy kontekst prawnie uzasadnia wniosek wykraczający poza dosłowną treść przepisu?"
 ],
 [
  "P113",
  "Elizabeth Anscombe",
  "pośredni",
  "Intencja i opis czynu",
  "Anscombe analizuje działanie intencjonalne przez możliwość stawiania pytania o rację działania oraz różne opisy jednej czynności. To samo zachowanie może być zamierzone pod jednym opisem, lecz nie pod innym.",
  "Filozofia działania wpływa na rozumienie zamiaru, sprawstwa i odpowiedzialności karnej. Nie należy jednak zastępować nią ustawowych definicji winy lub zamiaru w konkretnym systemie prawnym.",
  "Intention (1957), §§ 5–23; Modern Moral Philosophy",
  "Czy zamierzone uruchomienie algorytmu oznacza zamierzenie wszystkich jego skutków?"
 ],
 [
  "P114",
  "Philippa Foot",
  "pośredni",
  "Etyka działania i doktryna podwójnego skutku",
  "Foot bada różnicę między zamierzonym skutkiem a przewidywanym następstwem działania oraz moralne znaczenie rozróżnienia wyrządzania szkody i pozwalania na jej wystąpienie.",
  "Jej prace są ważne dla filozofii odpowiedzialności, bioetyki i dyskusji o sytuacjach konfliktu dóbr. Eksperymenty myślowe nie przesądzają o prawnych przesłankach stanu wyższej konieczności.",
  "The Problem of Abortion and the Doctrine of the Double Effect (1967); Natural Goodness",
  "Czy przewidywanie szkody jest normatywnie równoważne jej zamierzeniu?"
 ],
 [
  "P115",
  "Bernard Williams",
  "pośredni",
  "Integralność, legitymacja i polityczny realizm",
  "Williams krytykuje systemy moralne wymagające, by sprawca abstrahował od własnych relacji i zobowiązań. W filozofii politycznej formułuje problem podstawowego wymogu legitymizacji: porządek polityczny musi oferować poddanym usprawiedliwienie swojej władzy.",
  "Jego podejście oddziałuje na realistyczne teorie legitymacji oraz krytykę redukowania decyzji do maksymalizacji jednego kryterium. Nie oznacza, że racje moralne są zbędne.",
  "A Critique of Utilitarianism; In the Beginning Was the Deed",
  "Czy uzasadnienie władzy musi być akceptowalne dla tych, wobec których używa przymusu?"
 ],
 [
  "P116",
  "Derek Parfit",
  "pośredni",
  "Tożsamość, przyszłe osoby i bezstronność",
  "Parfit analizuje znaczenie tożsamości osobowej oraz problemy decyzji wpływających na to, kto w przyszłości będzie istniał. Problem nieidentyczności pokazuje trudność oceniania szkód wyłącznie przez porównanie losu tej samej osoby w alternatywnych światach.",
  "Jego prace inspirują normatywne rozważania o prawie klimatycznym, międzypokoleniowej sprawiedliwości i ryzyku technologicznym. Filozoficzne pojęcie szkody nie jest automatycznie równoważne prawnej definicji szkody.",
  "Reasons and Persons, części III–IV; On What Matters",
  "Jak uzasadnić ochronę przyszłych ludzi, których tożsamość zależy od naszych decyzji?"
 ],
 [
  "P117",
  "Thomas Nagel",
  "pośredni",
  "Bezstronność, moralny traf i obowiązek",
  "Nagel bada napięcie między osobistą perspektywą działającego a perspektywą bezstronną oraz zależność moralnej oceny od okoliczności pozostających poza kontrolą sprawcy.",
  "Jego analiza moralnego trafu pomaga zrozumieć spory o odpowiedzialność za skutki i proporcjonalność kary. W filozofii politycznej podejmuje też problem granic sprawiedliwości globalnej.",
  "Moral Luck; The View from Nowhere; The Problem of Global Justice",
  "Czy dwóch równie nieostrożnych sprawców powinno ponosić różną odpowiedzialność z powodu różnych, przypadkowych skutków?"
 ],
 [
  "P118",
  "John Searle",
  "pośredni",
  "Fakty instytucjonalne i reguły konstytutywne",
  "Searle analizuje fakty instytucjonalne powstające, gdy przedmiot lub działanie uzyskuje określony status w kontekście uznawanych reguł. Ustanowienie statusu może tworzyć uprawnienia, obowiązki i kompetencje, których nie wyjaśnia opis fizyczny.",
  "Ontologia społeczna dostarcza narzędzi do analizy własności, urzędu, umowy i aktu prawnego. Uznanie instytucjonalne nie musi oznaczać moralnej aprobaty. Problem delegowania decyzji AI wymaga odrębnego pytania, komu system przypisuje kompetencję.",
  "Speech Acts; The Construction of Social Reality; Making the Social World",
  "Co odróżnia technicznie poprawny tekst decyzji od aktu instytucjonalnie obowiązującego?"
 ],
 [
  "P121",
  "Konfucjusz (Kongzi)",
  "bezpośredni",
  "Rytuał, cnota i normy",
  "Konfucjusz odróżnia kształtowanie zachowania poprzez kary od kierowania nim za pomocą cnoty i rytuału (li). Ten drugi sposób ma rozwijać wstyd i wewnętrzną orientację normatywną, nie tylko wymuszać zgodność zachowania.",
  "W porównawczej filozofii prawa jest to istotna alternatywa dla utożsamienia normatywności z sankcją państwową. Nie mówi jednak, że żadne prawo stanowione nie jest potrzebne, ani nie opisuje współczesnego prawa chińskiego.",
  "Dialogi konfucjańskie 2.3, 12.17–19, 13.3",
  "Czy porządek normatywny oparty na zaufaniu i internalizacji reguł działa inaczej od porządku sankcji?"
 ],
 [
  "P122",
  "Mengzi (Mencjusz)",
  "bezpośredni",
  "Legitymacja i dobro ludu",
  "Mencjusz wiąże prawowitość rządów z moralnym działaniem władcy, troską o lud i praktykowaniem humanitarności. Rozważa sytuację, w której tyran traci moralny status władcy.",
  "To ważny kontekst porównawczy teorii legitymizacji i granic posłuszeństwa. Nie jest jednak nowoczesną teorią konstytucyjnego prawa do oporu.",
  "Mengzi 1B8, 7B14",
  "Kiedy władza traci moralne roszczenie do posłuszeństwa?"
 ],
 [
  "P123",
  "Xunzi",
  "bezpośredni",
  "Rytuał, instytucje i normy społeczne",
  "Xunzi argumentuje, że spontaniczne skłonności człowieka wymagają wychowania i społecznie wypracowanych norm. Rytuał i uporządkowanie ról łagodzą konflikty wynikające z ograniczonych zasobów.",
  "Jego myśl pozwala porównać kulturowo wypracowane normy z legislacją i sankcjami. Nie należy utożsamiać Xunzi z legalizmem szkoły fa, choć niektórzy późniejsi jej przedstawiciele byli związani z jego tradycją.",
  "Xunzi, rozdz. 19 i 23",
  "Jaką funkcję spełniają normy, gdy spontaniczne interesy jednostek są sprzeczne?"
 ],
 [
  "P124",
  "Mozi",
  "bezpośredni",
  "Bezstronna troska i pożytek wspólnoty",
  "Mozi krytykuje stronniczość prowadzącą do konfliktu i proponuje szeroką, bezstronną troskę o innych. W ocenie praktyk ważne są ich skutki dla porządku społecznego i dobrobytu.",
  "Mohizm dostarcza odrębnego od europejskiego utylitaryzmu kontekstu konsekwencjalistycznej oceny polityki. Nie należy utożsamiać jego standardów z rachunkiem użyteczności Benthama.",
  "Mozi, rozdz. 14–16 (Bezstronna troska), 17–19",
  "Czy norma faworyzująca własną grupę może być uzasadniona wobec wszystkich adresatów?"
 ],
 [
  "P125",
  "Laozi",
  "pośredni",
  "Granice regulacji i niedziałanie",
  "Daodejing krytycznie przedstawia nadmiar sztucznych nakazów i interwencji, które mogą wywoływać skutki przeciwne do zamierzonych. Wu wei nie oznacza bezczynności, lecz działanie bez przymusowego narzucania porządku.",
  "To inspiracja porównawcza dla refleksji nad nadregulacją i skutkami interwencji. Nie jest to nowoczesna doktryna deregulacji rynku ani zalecenie odrzucenia wszystkich ustaw.",
  "Daodejing 37, 57, 58",
  "Kiedy kolejne regulacje osłabiają zamiast wzmacniać pożądany porządek społeczny?"
 ],
 [
  "P137",
  "Nishida Kitaro",
  "pośredni",
  "Relacyjność podmiotu i miejsce",
  "Nishida rozwija pojęcie basho, miejsca lub pola, w którym ujawniają się relacje między podmiotem a światem. Kwestionuje prosty obraz odizolowanego podmiotu poznającego zewnętrzny przedmiot.",
  "W porównawczej refleksji nad podmiotowością i osądem jest to inspiracja do badania usytuowania decyzji, nie samodzielna japońska teoria prawa. Należy odróżnić Nishidę od Watsuji i jego pojęcia międzyludzkiej relacyjności.",
  "An Inquiry into the Good; Basho (1926)",
  "Czy osąd można traktować jako izolowane obliczenie podmiotu, pomijając relację z adresatem?"
 ],
 [
  "P138",
  "Bhimrao Ramji Ambedkar",
  "bezpośredni",
  "Konstytucjonalizm i równość społeczna",
  "Ambedkar krytykował kastę jako system dziedzicznych hierarchii utrwalanych społecznie i religijnie. Jako przewodniczący komisji redakcyjnej indyjskiej konstytucji łączył formalne gwarancje z potrzebą demokracji społecznej i realnych warunków wolności.",
  "Jego działalność i teksty są ważne dla teorii antydyskryminacyjnej, konstytucjonalizmu transformacyjnego i konfliktu między autonomią grup a prawami jednostki. Ustawowa deklaracja nie znosi samoczynnie nierówności strukturalnych.",
  "Annihilation of Caste (1936); przemówienie w Zgromadzeniu Konstytucyjnym 25 listopada 1949",
  "Jak prawo może przełamywać strukturę społeczną, od której samo zależy?"
 ],
 [
  "P139",
  "Mohandas Karamchand Gandhi",
  "bezpośredni",
  "Obywatelskie nieposłuszeństwo",
  "Gandhi rozwija satyagrahę jako metodę działania opartą na prawdzie, samodyscyplinie i odrzuceniu przemocy. Rozróżnia moralny sprzeciw wobec niesprawiedliwości od instrumentalnej odmowy podporządkowania się z racji własnej korzyści.",
  "Wpłynął na praktyczne i filozoficzne teorie obywatelskiego nieposłuszeństwa. Gotowość poniesienia konsekwencji prawnych może świadczyć o charakterze sprzeciwu, ale nie jest jedynym możliwym kryterium jego usprawiedliwienia.",
  "Hind Swaraj; Satyagraha in South Africa",
  "Czy publiczne naruszenie niesprawiedliwej normy może potwierdzać szacunek dla idei prawa?"
 ],
 [
  "P140",
  "William Edward Burghardt Du Bois",
  "bezpośredni",
  "Rasizacja obywatelstwa",
  "Du Bois analizuje podwójną świadomość i społeczne doświadczenie życia pod spojrzeniem dominującej grupy. W badaniach historycznych pokazuje, jak prawo, gospodarka i organizacja polityczna współtworzą hierarchie rasowe.",
  "Jego prace są ważnym kontekstem krytycznej teorii rasy i badań nad odtwarzaniem nierówności przez formalnie neutralne instytucje. Nie należy utożsamiać jego własnej teorii ze wszystkimi stanowiskami późniejszych autorów CRT.",
  "The Souls of Black Folk; Black Reconstruction in America",
  "Jak mierzyć realną równość obywatelską, gdy formalne prawa są jednakowe?"
 ],
 [
  "P141",
  "Kwasi Wiredu",
  "pośredni",
  "Konsens i legitymizacja",
  "Wiredu analizuje afrykańskie tradycje podejmowania decyzji przez konsens i odróżnia dążenie do porozumienia od prostego głosowania większościowego. Rozważa również potrzebę krytycznego badania kategorii przejętych z kolonialnej tradycji.",
  "Jest ważny dla porównawczej filozofii politycznej i pluralizmu instytucjonalnego. Konsens nie musi oznaczać jednomyślności w przekonaniach; wymaga też ochrony uczestników przed naciskiem grupowym.",
  "Cultural Universals and Particulars; Democracy and Consensus in African Traditional Politics",
  "Czy konsens może lepiej legitymizować prawo niż głosowanie, i jakie ryzyko niesie?"
 ],
 [
  "P142",
  "Kwame Gyekye",
  "pośredni",
  "Umiarkowany komunitaryzm",
  "Gyekye broni relacyjnego rozumienia osoby, lecz nie redukuje jej do wspólnoty. Jednostki zachowują własne zdolności racjonalne i moralne, a wspólnota stwarza istotne warunki ich rozwoju.",
  "Jego perspektywa wnosi do porównawczej teorii praw debatę o relacji między prawami podmiotowymi a zobowiązaniami wspólnotowymi. Nie jest przeciwieństwem wszelkiego indywidualizmu w każdym znaczeniu.",
  "Tradition and Modernity; Person and Community in African Thought",
  "Czy dobro wspólnoty może ograniczać uprawnienia jednostki i gdzie przebiegają granice?"
 ],
 [
  "P146",
  "Sally Haslanger",
  "pośredni",
  "Konstrukcja społeczna i przekształcanie kategorii",
  "Haslanger rozróżnia opis istniejących pojęć od projektu ulepszającego je dla uzasadnionych celów społecznych. Analizuje płeć i rasę jako kategorie związane z hierarchiami i społecznymi pozycjami.",
  "W teorii prawa jej metoda pozwala badać, czy definicja ustawowa trafnie identyfikuje mechanizm dyskryminacji i czy jej zmiana poprawi ochronę. Cel normatywny nie zwalnia z oceny empirycznych konsekwencji.",
  "Gender and Race: (What) Are They? (What) Do We Want Them to Be? (2000); Resisting Reality",
  "Czy definicja prawna powinna wiernie odzwierciedlać użycie języka, czy naprawiać społeczne skutki tego użycia?"
 ],
 [
  "P147",
  "Susan Haack",
  "bezpośredni",
  "Epistemologia dowodów",
  "Haack rozwija foundherentism, koncepcję łączącą rolę doświadczenia i wzajemnego wsparcia przekonań. W pracach o dowodach prawnych podkreśla znaczenie jakości, niezależności oraz kompletności materiału dowodowego.",
  "W prawie dowodowym jej krytyka dotyczy mechanicznej redukcji oceny dowodów do liczby. Nie odrzuca statystyki jako narzędzia, lecz wymaga uwzględnienia źródeł i relacji między dowodami.",
  "Evidence and Inquiry; Evidence Matters: Science, Proof, and Truth in the Law (2014)",
  "Czy wysokie oszacowane prawdopodobieństwo zastępuje niezależne, wiarygodne dowody?"
 ],
 [
  "P148",
  "Miranda Fricker",
  "pośredni",
  "Niesprawiedliwość epistemiczna",
  "Fricker wyróżnia niesprawiedliwość świadectwa, gdy uprzedzenie zaniża przyznawaną wiarygodność osobie, oraz niesprawiedliwość hermeneutyczną, gdy zasoby pojęciowe wspólnoty nie pozwalają adekwatnie wyrazić doświadczenia krzywdy.",
  "Jej teoria wpływa na studia nad zeznaniami, przesłuchaniami, dostępem do wymiaru sprawiedliwości i dyskryminacją epistemiczną. Nie każde odrzucenie niewiarygodnego zeznania jest niesprawiedliwością epistemiczną.",
  "Epistemic Injustice (2007), rozdz. 1–2 i 7",
  "Czy system oceny zeznań może systematycznie obniżać wiarygodność określonych grup?"
 ],
 [
  "P151",
  "Noam Chomsky",
  "bezpośredni",
  "Władza, prawa i odpowiedzialność intelektualna",
  "Chomsky rozróżnia formalne struktury polityczne od faktycznych mechanizmów wpływu, zwłaszcza władzy państwowej i gospodarczej. W publicystyce krytykuje ograniczenia obywatelskiej kontroli władzy i podkreśla odpowiedzialność intelektualistów za kwestionowanie jej twierdzeń.",
  "Nie jest systematycznym teoretykiem ważności norm prawnych. Jego pisma są istotne dla krytycznej analizy praw obywatelskich, legitymacji instytucjonalnej i dostępu do informacji.",
  "The Responsibility of Intellectuals (1967); On Anarchism",
  "Czy prawnie zagwarantowany dostęp do informacji jest wystarczający do demokratycznej kontroli władzy?"
 ],
 [
  "P152",
  "Martha C. Nussbaum",
  "bezpośredni",
  "Zdolności, godność i sprawiedliwość",
  "Nussbaum rozwija normatywne podejście zdolności: ocena instytucji powinna uwzględniać, jakie rzeczywiste możliwości życia i działania zapewniają jednostkom, a nie jedynie ich zasoby lub zadowolenie. Wskazuje centralne zdolności i potrzebę osiągnięcia progów ich zabezpieczenia.",
  "Podejście wpływa na rozważania o prawach socjalnych, niepełnosprawności, równości i ochronie godności. Katalog zdolności wymaga publicznej argumentacji; nie jest bezpośrednio przepisem konstytucyjnym.",
  "Women and Human Development; Frontiers of Justice; Creating Capabilities",
  "Czy świadczenie gwarantowane ustawowo realizuje prawo, jeśli adresat faktycznie nie może z niego skorzystać?"
 ],
 [
  "P153",
  "Amartya Sen",
  "bezpośredni",
  "Zdolności i porównawcza sprawiedliwość",
  "Sen przesuwa uwagę z poszukiwania idealnej instytucji na porównywanie rzeczywistych niesprawiedliwości i zdolności ludzi do prowadzenia życia, które mają powody cenić. Podkreśla publiczne rozumowanie oraz pluralizm racji.",
  "W teorii i polityce prawa inspiruje ocenę realnych skutków regulacji i ubóstwa wielowymiarowego. W odróżnieniu od Nussbaum nie proponuje zamkniętego, uniwersalnego katalogu centralnych zdolności.",
  "Development as Freedom; The Idea of Justice (2009)",
  "Jak porównać dwie regulacje, gdy każda poprawia inne wymiary ludzkiej wolności?"
 ],
 [
  "P154",
  "Peter Singer",
  "bezpośredni",
  "Równe uwzględnianie interesów",
  "Singer argumentuje, że zdolność do cierpienia nadaje interesom istot moralne znaczenie niezależnie od ich gatunku, i krytykuje arbitralne ograniczanie moralnej wspólnoty. Jego konsekwencjalizm uzasadnia ocenę czynów według ich następstw dla zainteresowanych.",
  "To istotne źródło debat o ochronie zwierząt, bioetyce i zakresie podmiotowości prawnej. Moralny status, posiadanie interesu i osobowość prawna to jednak odrębne pojęcia.",
  "Animal Liberation; Practical Ethics",
  "Czy byt posiadający moralnie istotne interesy musi być podmiotem prawa?"
 ],
 [
  "P155",
  "Nick Bostrom",
  "pośredni",
  "Ryzyko technologiczne i ład przyszłości",
  "Bostrom analizuje możliwość rozwoju bardzo zaawansowanej AI oraz ryzyko wynikające z rozbieżności między jej celami a ludzkimi intencjami. W filozofii ryzyka egzystencjalnego podkreśla szczególne znaczenie skutków nieodwracalnych.",
  "Dla polityki prawa jest to kontekst regulacji ryzyka, odpowiedzialności i kontroli technologii. Argument ryzyka nie daje sam przez się podstawy do dowolnego ograniczenia praw; wymaga oceny dowodów, prawdopodobieństwa i proporcjonalności.",
  "Superintelligence (2014); Existential Risk Prevention as Global Priority (2013)",
  "Jak uzasadnić regulację ryzyka o bardzo niepewnym prawdopodobieństwie, lecz potencjalnie ogromnych skutkach?"
 ],
 [
  "P156",
  "Luciano Floridi",
  "bezpośredni",
  "Etyka informacji i zarządzanie AI",
  "Floridi rozwija filozofię informacji, analizując infosferę jako środowisko działania i odpowiedzialności. Etyka informacji bada znaczenie jakości i integralności informacji oraz skutków działań informacyjnych.",
  "Jego prace wpływają na interdyscyplinarne rozważania nad zarządzaniem danymi i odpowiedzialnym AI. Zasady etyczne nie są automatycznie obowiązującymi normami prawnymi; ich przełożenie na regulację wymaga kompetencji, procedur i określenia adresatów.",
  "The Ethics of Information (2013); The Ethics of Artificial Intelligence (2023)",
  "Jak przełożyć zasadę odpowiedzialnej AI na egzekwowalny obowiązek konkretnego podmiotu?"
 ],
 [
  "P157",
  "Byung-Chul Han",
  "pośredni",
  "Samokontrola i władza cyfrowa",
  "Han analizuje współczesną władzę jako oddziałującą poprzez samodyscyplinę, optymalizację i dobrowolne ujawnianie siebie. W Psychopolityce łączy wolność deklarowaną przez jednostki z rosnącą możliwością ich profilowania.",
  "Jego diagnozy inspirują krytykę nadzoru cyfrowego, zgody i asymetrii informacyjnej. Są filozoficzną interpretacją społeczeństwa, nie dowodem empirycznym na nieskuteczność każdego mechanizmu zgody.",
  "Psychopolityka; Społeczeństwo transparencji",
  "Kiedy formalnie dobrowolna zgoda przestaje wiarygodnie wskazywać na autonomię?"
 ],
 [
  "P159",
  "Bruno Latour",
  "bezpośredni",
  "Prawo jako praktyka i sieć",
  "Latour w etnografii francuskiej Rady Stanu analizuje, jak dokumenty, procedury, praktyki argumentacyjne oraz uczestnicy współtworzą decyzje prawne. Prawo nie jest tylko abstrakcyjnym zbiorem norm, lecz także specyficznym sposobem wiązania spraw i racji.",
  "Jego badania inspirują socjologię prawa oraz analizę roli technologii i dokumentów w orzekaniu. Opis sieci heterogenicznych elementów nie rozwiązuje samodzielnie pytania o normatywną odpowiedzialność sędziego.",
  "La fabrique du droit / The Making of Law (2002/2010)",
  "Jak zmienia się proces tworzenia uzasadnienia, gdy dokumenty i wyszukiwanie przejmuje AI?"
 ],
 [
  "P160",
  "Achille Mbembe",
  "bezpośredni",
  "Nekropolityka i granice ochrony",
  "Mbembe rozwija pojęcie nekropolityki, analizując formy suwerenności związane z wystawianiem określonych populacji na śmierć i tworzeniem warunków wyniszczającego życia. Odwołuje się do kolonializmu, rasizacji i stanów wyjątkowych.",
  "Jest ważny dla krytycznych badań nad prawami człowieka, granicami, obywatelstwem i nierównym dostępem do ochrony prawnej. Kategoria nekropolityki nie jest technicznym terminem wszystkich porządków prawnych.",
  "Necropolitics (2003); Politiques de l’inimitié (2016)",
  "Jak oceniać instytucje, które formalnie zapewniają ochronę, lecz nierówno rozdzielają ryzyko jej utraty?"
 ],
 [
  "L001",
  "Cyceron",
  "bezpośredni",
  "Prawo naturalne i republika",
  "Cyceron łączy rzymską praktykę polityczną ze stoicką koncepcją rozumu. Prawo w sensie normatywnym nie sprowadza się do uchwały większości: jego miarą pozostaje rozumny porządek natury. Republika jest wspólnotą związaną zgodą co do prawa i wspólnego pożytku.",
  "Przekazał średniowieczu i nowożytności ważne formuły prawa naturalnego oraz republikańskiej legitymizacji. Nie wszystkie ustawy państwowe zasługują w tym ujęciu na moralny autorytet.",
  "O prawach I; O państwie I.39, III.22",
  "Czy prawo uchwalone poprawnie może utracić moralny autorytet?"
 ],
 [
  "L002",
  "Hugo Grocjusz",
  "bezpośredni",
  "Prawo natury i prawo narodów",
  "Grocjusz rozwija racjonalne uzasadnienie norm dotyczących zobowiązań, własności, wojny i pokoju. Podkreśla społeczną naturę człowieka i odróżnia prawo naturalne od norm wynikających z woli oraz praktyki państw. Słynny kontrfaktyczny argument z Prolegomenów dotyczy niezależności zasad od arbitralnego nakazu, nie deklaracji ateizmu.",
  "Jego dzieło jest jednym z ważnych fundamentów nowożytnego prawa międzynarodowego. Zarazem wymaga krytycznej lektury w kontekście kolonialnej ekspansji i uzasadniania własności.",
  "O prawie wojny i pokoju (1625), Prolegomena §§ 6–12, I.1",
  "Co może zobowiązywać suwerenne państwa, jeśli nie istnieje nad nimi jeden prawodawca?"
 ],
 [
  "L003",
  "Samuel von Pufendorf",
  "bezpośredni",
  "Sociabilitas i obowiązek",
  "Pufendorf rozwija prawo natury jako zespół obowiązków wynikających z potrzeby pokojowego współżycia. Odróżnia fizyczne cechy rzeczy od moralnych statusów i relacji, które powstają przez nakładanie znaczenia i norm na działania.",
  "Jest istotny dla teorii obowiązku, umowy społecznej i zrozumienia instytucjonalnego charakteru praw podmiotowych. Jego rozumienie mocy wiążącej zachowuje odniesienie do woli Boga.",
  "De jure naturae et gentium (1672); De officio hominis et civis (1673)",
  "Jak z faktu współzależności ludzi powstaje zobowiązanie normatywne?"
 ],
 [
  "L004",
  "Monteskiusz",
  "bezpośredni",
  "Podział władz i uwarunkowania prawa",
  "Monteskiusz analizuje prawa w relacji do ustroju, obyczajów, gospodarki i warunków społecznych. Wolność polityczna wymaga zabezpieczenia przed nadużyciem władzy poprzez instytucjonalne rozdzielenie i równoważenie kompetencji.",
  "Jego dzieło ukształtowało konstytucjonalizm i porównawcze badania prawa. Nie przedstawia schematu absolutnej izolacji trzech władz; ważne są wzajemne ograniczenia i bezpieczeństwo jednostki.",
  "O duchu praw I, XI.4–6",
  "Jak podzielić kontrolę nad systemem decyzyjnym, by żadna instytucja nie mogła działać arbitralnie?"
 ],
 [
  "L005",
  "Cesare Beccaria",
  "bezpośredni",
  "Legalność, proporcjonalność i kara",
  "Beccaria krytykuje arbitralne kary, tortury i nieprzewidywalność represji. Sankcja powinna być konieczna do ochrony społeczeństwa, przewidziana prawem i proporcjonalna; jej pewność jest ważniejsza niż nadmierna surowość.",
  "Jego argumenty ukształtowały oświeceniową reformę prawa karnego i zasadę legalności. Współczesna teoria karania odróżnia jednak argument prewencyjny od innych racji, np. odpłaty i rehabilitacji.",
  "O przestępstwach i karach (1764), rozdz. II–VI, XVI, XXVII–XXVIII",
  "Dlaczego przewidywalność sankcji jest gwarancją wolności?"
 ],
 [
  "L006",
  "Jeremy Bentham",
  "bezpośredni",
  "Utylitaryzm i pozytywizm",
  "Bentham różnicuje opis istniejącego prawa od oceny prawa pożądanego. Użyteczność stanowi kryterium legislacyjnej oceny konsekwencji, zaś prawo wymaga analizy źródeł i budowy norm. Krytykuje niejasność i nieprzejrzystość common law oraz broni kodyfikacji.",
  "Jest kluczowym poprzednikiem analitycznej jurysprudencji. Utylitarna ocena prawa nie jest jednak tym samym co kryterium jego istnienia. Krytyka naturalnych praw nie oznacza rezygnacji z praw tworzonych instytucjonalnie.",
  "An Introduction to the Principles of Morals and Legislation (1789); Of Laws in General; Anarchical Fallacies",
  "Czy norma maksymalizująca łączny pożytek może naruszać nieprzekraczalne prawa jednostki?"
 ],
 [
  "L007",
  "John Austin (jurysta)",
  "bezpośredni",
  "Rozkazowa teoria prawa",
  "Austin analizuje prawo pozytywne jako ogólne rozkazy politycznego zwierzchnika, powiązane z sankcją. Autorytet suwerena wiąże z nawykowym posłuszeństwem, a istnienie prawa odróżnia od jego moralnej wartości.",
  "Model pomógł wyodrębnić analityczną teorię prawa, lecz Hart wskazał trudności dotyczące reguł nadających kompetencje, ciągłości władzy i norm wiążących samych prawodawców. Nie mylić z filozofem języka J.L. Austinem (P073).",
  "The Province of Jurisprudence Determined (1832), wykłady I, V–VI",
  "Czy normę umożliwiającą sporządzenie testamentu da się wyjaśnić jako rozkaz poparty sankcją?"
 ],
 [
  "L008",
  "Friedrich Carl von Savigny",
  "bezpośredni",
  "Historyczna szkoła prawa",
  "Savigny widzi prawo jako rozwijający się w historii porządek powiązany z tradycją, praktyką i kulturą społeczeństwa. Sprzeciwiał się przedwczesnej kodyfikacji, jeśli ignorowałaby dojrzałość instytucji i nauki prawa.",
  "Jego podejście oddziałuje na metodologię wykładni historycznej, teorię zwyczaju i rolę jurystów w kształtowaniu prawa. Nie wyklucza ustawodawstwa, lecz odrzuca jego całkowitą niezależność od historycznego kontekstu.",
  "Vom Beruf unsrer Zeit für Gesetzgebung und Rechtswissenschaft (1814); System des heutigen Römischen Rechts",
  "Czy ustawa może skutecznie zmienić normę, której nie zmieniła jeszcze praktyka społeczna?"
 ],
 [
  "L009",
  "Rudolf von Jhering",
  "bezpośredni",
  "Cel i ochrona interesów",
  "Jhering przesuwa punkt ciężkości od formalnego wyprowadzania pojęć do celów społecznych prawa i konfliktu interesów. Uprawnienie ujmuje w związku z prawnie chronionym interesem, a rozwój prawa wiąże z walką o jego urzeczywistnienie.",
  "Wpłynął na jurysprudencję interesów, wykładnię celowościową i socjologiczne teorie prawa. Cel normy nie jest jednak zawsze jednoznaczny ani tożsamy z prywatną intencją ustawodawcy.",
  "Der Zweck im Recht (1877–1883); Der Kampf ums Recht (1872)",
  "Jak ustalić normatywny cel przepisu, jeśli chroni sprzeczne interesy?"
 ],
 [
  "L010",
  "Oliver Wendell Holmes Jr.",
  "bezpośredni",
  "Realizm i predykcja rozstrzygnięć",
  "Holmes proponuje spojrzenie na prawo oczami osoby zainteresowanej praktycznymi konsekwencjami naruszenia normy. Rozróżnia moralne oceny od przewidywań, jak instytucje zastosują przymus, i podkreśla historyczne doświadczenie kształtujące reguły.",
  "Jest ważnym poprzednikiem realizmu amerykańskiego. Predykcja zachowania sądu nie wyczerpuje jednak normatywnej racji, która według wielu teorii uzasadnia orzeczenie. To kluczowe rozróżnienie w ocenie narzędzi AI przewidujących wyniki spraw.",
  "The Path of the Law (1897); The Common Law (1881)",
  "Czy model przewidujący wyrok zna prawo, czy jedynie zachowanie sądów?"
 ],
 [
  "L011",
  "Max Weber",
  "bezpośredni",
  "Racjonalizacja i typy legitymizacji",
  "Weber analizuje prawo jako porządek związany z wyspecjalizowanym aparatem egzekwowania. Odróżnia typy legitymizacji władzy oraz formalną i materialną racjonalność prawa; nowoczesna administracja biurokratyczna opiera się na kompetencjach i regułach.",
  "Socjologia prawa Webera pozwala badać przewidywalność formalnych procedur i jej związek z gospodarką. Wiara poddanych w legalność nie jest tym samym co filozoficzne uzasadnienie moralnej słuszności systemu.",
  "Gospodarka i społeczeństwo, socjologia prawa; Polityka jako zawód i powołanie",
  "Czy automatyzacja wzmacnia formalną racjonalność, a zarazem osłabia zdolność uwzględniania szczególnych racji?"
 ],
 [
  "L012",
  "Eugen Ehrlich",
  "bezpośredni",
  "Żywe prawo",
  "Ehrlich kieruje uwagę na normy faktycznie organizujące życie grup społecznych, nie tylko przepisy stosowane przez sądy. Pojęcie żywego prawa pokazuje rozbieżności między oficjalnym tekstem a praktycznymi regułami współdziałania.",
  "Jest pionierem socjologii prawa i inspiracją dla pluralizmu prawnego. Nie należy jednak utożsamiać każdej regularności zachowania z prawem państwowym ani zakładać moralnej słuszności żywej praktyki.",
  "Grundlegung der Soziologie des Rechts (1913)",
  "Czy platforma cyfrowa może ustanawiać społecznie skuteczne normy bez formalnego ustawodawstwa?"
 ],
 [
  "L013",
  "Leon Petrażycki",
  "bezpośredni",
  "Psychologiczna teoria prawa",
  "Petrażycki analizuje doświadczenia prawne jako przeżycia imperatywno-atrybutywne: powinności jednej osoby odpowiada przypisywane drugiej uprawnienie. Odróżnia je od jednostronnie imperatywnych przeżyć moralnych oraz rozróżnia prawo pozytywne i intuicyjne w swojej specyficznej terminologii.",
  "Jego teoria poszerza analizę prawa o psychikę, motywację i socjalizację. Polityka prawa ma badać, jakie zachowania i dyspozycje kształtują normy. Nie należy utożsamiać jego prawa pozytywnego z definicjami Kelsena czy Harta.",
  "Teoria prawa i państwa w związku z teorią moralności; Wstęp do nauki prawa i moralności",
  "Czy obowiązek prawny można wyjaśnić bez zbadania, jak ludzie przeżywają uprawnienie drugiej osoby?"
 ],
 [
  "L014",
  "Hans Kelsen",
  "bezpośredni",
  "Czysta teoria prawa i norma podstawowa",
  "Kelsen ujmuje prawo jako hierarchiczny porządek norm. Ważność konkretnej normy wynika z autoryzacji przez normę wyższego rzędu, a norma podstawowa jest założeniem interpretacyjnym umożliwiającym ujmowanie systemu jako porządku normatywnego. Nie jest pierwszą historyczną ustawą ani moralnym ideałem.",
  "Oddziela naukę prawa od socjologii i moralistyki, nie negując warunkującego znaczenia ogólnej skuteczności systemu. Jego myśl wpłynęła na teorię konstytucji, kompetencji i kontroli hierarchicznej norm.",
  "Reine Rechtslehre (1934; wyd. 2, 1960); General Theory of Law and State (1945)",
  "Czy norma wygenerowana przez system jest ważna, gdy nie istnieje norma upoważniająca system do jej ustanowienia?"
 ],
 [
  "L015",
  "Gustav Radbruch",
  "bezpośredni",
  "Bezpieczeństwo prawne i skrajna niesprawiedliwość",
  "Radbruch analizuje napięcie między sprawiedliwością, celowością i bezpieczeństwem prawnym. Po doświadczeniu nazizmu formułuje argument, że prawo pozytywne co do zasady ma pierwszeństwo, ale skrajna, nie do zniesienia niesprawiedliwość może uzasadnić odmowę uznania jego prawnego charakteru; świadome zaprzeczenie równości ma szczególne znaczenie.",
  "Formuła Radbrucha jest centralna dla sporów o rozliczenie bezprawia ustawowego i granice pozytywizmu. Nie jest ogólną licencją na pomijanie dowolnej ustawy ocenionej jako niesłuszna.",
  "Rechtsphilosophie (1932); Gesetzliches Unrecht und übergesetzliches Recht (1946)",
  "Gdzie przebiega próg między wadliwym prawem a ustawowym bezprawiem?"
 ],
 [
  "L016",
  "Carl Schmitt",
  "bezpośredni",
  "Decyzjonizm i wyjątek",
  "Schmitt wiąże suwerenność z kompetencją rozstrzygania o stanie wyjątkowym, ujawniając napięcie między zwykłą regułą a decyzją o warunkach jej stosowania. Krytykuje liberalną wiarę w możliwość neutralizacji politycznego konfliktu samą procedurą.",
  "Jego koncepcje są punktem odniesienia krytycznej teorii suwerenności i stanów nadzwyczajnych. Należy czytać je z uwzględnieniem jego zaangażowania w nazizm oraz odróżniać diagnozę granic norm od normatywnej aprobaty niekontrolowanej władzy.",
  "Teologia polityczna (1922), rozdz. 1; Pojęcie polityczności (1932)",
  "Kto rozstrzyga, czy zachodzą warunki nadzwyczajnego odstąpienia od prawa, i kto kontroluje tę decyzję?"
 ],
 [
  "L017",
  "H.L.A. Hart",
  "bezpośredni",
  "Reguły pierwotne i wtórne",
  "Hart odrzuca sprowadzanie prawa do rozkazów. Reguły pierwotne nakładają obowiązki, a wtórne wyznaczają sposoby rozpoznawania, zmiany i stosowania norm; reguła uznania opiera się na praktyce urzędników przyjmujących ją jako standard. Wewnętrzny punkt widzenia odróżnia przyjęcie normy od przewidywania sankcji.",
  "Otwarta tekstowość języka wyjaśnia, dlaczego na obrzeżach znaczenia decyzja wymaga wyboru. Pozytywizm Harta dopuszcza moralne kryteria ważności, jeśli system przyjmuje je jako część reguły uznania. Nie jest stanowiskiem nakazującym bezkrytyczne posłuszeństwo.",
  "Pojęcie prawa (1961), rozdz. V–VII, IX i Postscriptum (1994)",
  "Czy system AI może odtworzyć wewnętrzny punkt widzenia, czy jedynie zaobserwowaną regularność?"
 ],
 [
  "L018",
  "Lon L. Fuller",
  "bezpośredni",
  "Wewnętrzna moralność prawa",
  "Fuller opisuje wymagania legalności: ogólność, ogłoszenie, prospektywność, zrozumiałość, niesprzeczność, wykonalność, względną stabilność i zgodność działania władz z ogłoszonymi regułami. Ich rażące naruszenie podważa przedsięwzięcie rządzenia ludzkim postępowaniem przez reguły.",
  "Jego spór z Hartem dotyczy znaczenia proceduralnej moralności dla prawa. Wymogi Fullera nie gwarantują sprawiedliwości materialnej, ale ujawniają znaczenie przewidywalności i podmiotowości adresatów.",
  "The Morality of Law (1964), rozdz. II; Positivism and Fidelity to Law (1958)",
  "Czy tajny algorytm stosujący nieznane kryteria może spełniać warunki legalności?"
 ],
 [
  "L019",
  "Ronald Dworkin",
  "bezpośredni",
  "Prawo jako integralność",
  "Dworkin przeciwstawia uproszczonej wizji prawa jako zbioru reguł rolę zasad mających wymiar wagi. W trudnych sprawach sędzia poszukuje konstruktywnej interpretacji, która odpowiednio pasuje do historii instytucjonalnej i najlepiej ją normatywnie uzasadnia. Sędzia Herkules jest modelem idealizowanym.",
  "Jego argumenty zmieniły spór o pozytywizm, dyskrecjonalność, prawa jednostki i uzasadnienie orzeczeń. Teza o poprawnej odpowiedzi nie oznacza, że każdy sędzia może ją łatwo ustalić ani że nie istnieje rozsądny spór interpretacyjny.",
  "Taking Rights Seriously (1977), rozdz. 2–4; Law’s Empire (1986), rozdz. VI–VII",
  "Czy rozstrzygnięcie ma być jedynie zgodne z regułą, czy również najlepszą interpretacją zasad systemu?"
 ],
 [
  "L020",
  "Joseph Raz",
  "bezpośredni",
  "Autorytet i racje wykluczające",
  "Raz rozwija koncepcję autorytetu służebnego: autorytet może pomagać podmiotom lepiej stosować się do racji, które już ich dotyczą. Dyrektywa autorytetu może działać jako racja chroniona, ograniczająca samodzielne ponowne ważenie niektórych racji pierwszego rzędu.",
  "Jego ekskluzywny pozytywizm wiąże identyfikację prawa z jego źródłami bez konieczności niezależnej oceny moralnej. Autorytet prawny rości sobie legitymację, ale nie każda władza rzeczywiście ją posiada.",
  "Practical Reason and Norms (1975); The Authority of Law (1979); The Morality of Freedom (1986), rozdz. 3",
  "Czy większa trafność systemu AI wystarcza do uzasadnienia jego autorytetu?"
 ],
 [
  "L021",
  "John Finnis",
  "bezpośredni",
  "Dobra podstawowe i rozum praktyczny",
  "Finnis rozwija współczesną teorię prawa naturalnego opartą na podstawowych dobrach, takich jak życie, wiedza i przyjaźń, oraz wymogach rozumności praktycznej. Prawo służy koordynowaniu działań dla dobra wspólnego i może konkretyzować ogólne racje poprzez instytucjonalne decyzje.",
  "Nie sprowadza prawa natury do biologicznych faktów ani prostego dedukowania norm z natury. Rozróżnia centralny przypadek prawa od wadliwych przypadków i nie utożsamia automatycznie prawnej ważności z moralną powinnością.",
  "Natural Law and Natural Rights (1980), rozdz. III–V, IX–XII",
  "Jak uzasadnić konkretne rozstrzygnięcie, gdy kilka podstawowych dóbr pozostaje w napięciu?"
 ],
 [
  "L022",
  "Robert Alexy",
  "bezpośredni",
  "Zasady, proporcjonalność i argumentacja",
  "Alexy rozróżnia reguły, które zasadniczo wymagają określonego zachowania, i zasady jako nakazy optymalizacji realizowane w stopniu możliwym w danych warunkach faktycznych i prawnych. Kolizje zasad wymagają argumentacji obejmującej przydatność, konieczność i proporcjonalność sensu stricto.",
  "Jego koncepcja oddziałuje na teorię praw podstawowych oraz niepozytywistyczne rozumienie roszczenia prawa do poprawności. Formalna struktura ważenia nie zastępuje uzasadnienia wartości przypisanych dobrom ani dowodów dotyczących ingerencji.",
  "A Theory of Constitutional Rights (1985/2002); The Argument from Injustice (1992/2002)",
  "Czy liczbowy model ważenia może zastąpić publicznie uzasadniony osąd proporcjonalności?"
 ],
 [
  "L023",
  "Chaïm Perelman",
  "bezpośredni",
  "Nowa retoryka i argumentacja",
  "Perelman z Lucie Olbrechts-Tytecą odróżnia argumentację skierowaną do audytorium od formalnego dowodu. W prawie racjonalność nie kończy się tam, gdzie brakuje dedukcyjnej konieczności: racje mogą opierać się na wartościach, analogiach i zasadach sprawiedliwości.",
  "Wpłynął na teorię uzasadniania orzeczeń, wykładni i racjonalności praktycznej. Skuteczne przekonanie audytorium nie wystarcza samo w sobie do słuszności argumentu; znaczenie ma jakość racji i sposób konstrukcji audytorium.",
  "Traité de l’argumentation (1958); Logique juridique. Nouvelle rhétorique (1976)",
  "Czym różni się przekonujące uzasadnienie wyroku od poprawnego dowodu logicznego?"
 ],
 [
  "L024",
  "Neil MacCormick",
  "bezpośredni",
  "Rozumowanie prawnicze i instytucjonalny porządek",
  "MacCormick odróżnia przypadki, w których uzasadnienie dedukcyjne jest wystarczające, od trudniejszych sporów o interpretację, kwalifikację lub relewancję. Uzasadnienie drugiego rzędu wymaga uwzględnienia konsekwencji, spójności i koherencji. Prawo ujmuje także jako instytucjonalny porządek normatywny.",
  "Jego prace łączą analityczną teorię prawa z teorią argumentacji. Schemat uzasadnienia pomaga oddzielić poprawność inferencji od uzasadnienia samych przesłanek.",
  "Legal Reasoning and Legal Theory (1978); Rhetoric and the Rule of Law (2005); Institutions of Law (2007)",
  "Czy logicznie poprawny wyrok jest uzasadniony, jeśli nie uzasadniono wyboru przesłanek?"
 ],
 [
  "L025",
  "Alf Ross",
  "bezpośredni",
  "Realizm skandynawski i obowiązywanie",
  "Ross analizuje prawo w związku z praktyką sądów i normatywną ideologią, którą uczestnicy tej praktyki przyjmują. Dąży do empirycznie zorientowanej jurysprudencji bez metafizycznych bytów normatywnych; ważność wiąże z kryteriami pozwalającymi przewidywać stosowanie reguł.",
  "Jego realizm różni się od czystej teorii Kelsena oraz uproszczonej tezy, że prawo to dowolne zachowanie sędziów. Współczesne narzędzia predykcyjne odświeżają pytanie o relację przewidywania zdarzeń do normatywnego uzasadnienia.",
  "On Law and Justice (1958), rozdz. II–III",
  "Czy predykcja decyzji wystarcza do wyjaśnienia, dlaczego dana reguła ma dla sędziego znaczenie?"
 ],
 [
  "L026",
  "Patrick Devlin",
  "bezpośredni",
  "Moralność publiczna i granice przymusu",
  "Devlin broni możliwości prawnego egzekwowania wspólnej moralności, uzasadniając ją potrzebą ochrony struktury społeczeństwa. Hart podważa wniosek, że moralna dezaprobata społeczeństwa sama wystarcza do penalizowania prywatnych zachowań, rozwijając argumenty w duchu Milla.",
  "Spór rozróżnia istnienie społecznej normy moralnej, jej słuszność i uprawnienie państwa do jej egzekwowania. Stanowi klasyczny punkt odniesienia teorii kryminalizacji i prawotwórczego paternalizmu.",
  "Patrick Devlin, The Enforcement of Morals (1965); Hart, Law, Liberty and Morality (1963)",
  "Czy naruszenie społecznie podzielanej moralności jest samoistną racją uzasadniającą sankcję?"
 ],
 [
  "L027",
  "Hannah Pitkin",
  "bezpośredni",
  "Reprezentacja i odpowiedzialność",
  "Pitkin odróżnia formalne upoważnienie, odpowiedzialność, reprezentację opisową i symboliczną od reprezentowania interesów przez działanie. Pojęcie reprezentacji wymaga czegoś więcej niż ustalenia, że ktoś został upoważniony do działania w czyimś imieniu.",
  "Jej teoria wspiera rozważania o mandacie demokratycznym, legitymacji instytucji publicznych i odpowiedzialności przedstawicieli. W kontekście delegowania decyzji technologii trzeba oddzielić formalną kompetencję od jakości reprezentowania adresatów.",
  "The Concept of Representation (1967)",
  "Czy delegowanie kompetencji do systemu technicznego może zachować odpowiedzialność demokratyczną?"
 ],
 [
  "L028",
  "Catharine A. MacKinnon",
  "bezpośredni",
  "Feministyczna teoria prawa",
  "MacKinnon ujmuje nierówność płciową jako relację dominacji, a nie wyłącznie różnicę w traktowaniu formalnie podobnych osób. Krytykuje pozornie neutralny punkt widzenia prawa, jeśli odtwarza on doświadczenia dominującej grupy.",
  "Jej prace wpłynęły na teorię dyskryminacji i rozwój prawnej koncepcji molestowania seksualnego. Jej konkretne stanowiska, zwłaszcza dotyczące pornografii i wypowiedzi, są przedmiotem sporów wewnątrz feminizmu i teorii praw.",
  "Sexual Harassment of Working Women (1979); Toward a Feminist Theory of the State (1989)",
  "Czy neutralność reguły może ukrywać utrwalanie dominacji?"
 ],
 [
  "L029",
  "Kimberlé Crenshaw",
  "bezpośredni",
  "Intersekcjonalność",
  "Crenshaw pokazuje, że modele dyskryminacji analizujące płeć i rasę w izolacji mogą nie rozpoznawać krzywd powstających na przecięciu tych kategorii. Bada, jak struktura roszczeń prawnych i instytucji może czynić pewne doświadczenia niewidzialnymi.",
  "Koncepcja intersekcjonalności stała się ważna dla prawa antydyskryminacyjnego i krytycznej teorii rasy. Nie oznacza prostego dodawania niezależnych cech, lecz analizę ich współdziałania w konkretnym kontekście.",
  "Demarginalizing the Intersection of Race and Sex (1989); Mapping the Margins (1991)",
  "Czy test dyskryminacji osobno dla każdej cechy wystarcza do oceny systemu AI?"
 ],
 [
  "L030",
  "Jerzy Wróblewski",
  "bezpośredni",
  "Teoria wykładni i decyzji sądowej",
  "Wróblewski analizuje wykładnię jako proces ustalania znaczenia przepisów prowadzony według dyrektyw językowych, systemowych i funkcjonalnych. W teorii stosowania prawa odróżnia decyzje interpretacyjne, dowodowe, kwalifikacyjne i decyzję końcową, analizując ich uzasadnienie.",
  "Jego dorobek należy do fundamentów polskiej teorii prawa. Rozróżnienie uzasadnienia wewnętrznego i zewnętrznego pozwala oddzielić poprawność wnioskowania od racji przemawiających za przyjęciem przesłanek. Nie każda rekonstrukcja modelu jest opisem faktycznego przebiegu sądowego namysłu.",
  "Sądowe stosowanie prawa (1972); The Judicial Application of Law (1992)",
  "Które etapy stosowania prawa można formalizować, a które wymagają odrębnego uzasadnienia przesłanek?"
 ],
 [
  "L031",
  "Zygmunt Ziembiński",
  "bezpośredni",
  "Norma, przepis i kompetencja",
  "Ziembiński rozwija analityczne badania języka prawnego oraz rozróżnienie przepisu jako fragmentu tekstu od normy jako wypowiedzi wyznaczającej powinność. Analizuje czynności konwencjonalne, kompetencje i strukturę rozumowań prawniczych.",
  "Dorobek poznańskiej szkoły teorii prawa jest ważny dla rekonstrukcji norm, logiki prawniczej i odróżniania faktu wykonania określonej czynności od jej normatywnego znaczenia. Wykładnia nie sprowadza się do przeszukania tekstu w poszukiwaniu pojedynczego artykułu.",
  "Logika praktyczna; Problemy podstawowe prawoznawstwa (1980)",
  "Jak rozpoznać normę, której elementy znajdują się w kilku różnych przepisach?"
 ],
 [
  "L032",
  "Maciej Zieliński",
  "bezpośredni",
  "Derywacyjna koncepcja wykładni",
  "Zieliński podkreśla, że odczytanie normy z tekstu wymaga rekonstrukcji jej elementów oraz ustalenia ich znaczenia. Przepis nie musi stanowić kompletnej normy; istotne mogą być inne jednostki redakcyjne, wyjątki i modyfikatory. Wykładnia to proces dotyczący także tekstów pozornie jasnych.",
  "Derywacyjna koncepcja stanowi kluczowy nurt polskiej teorii wykładni. Jej uporządkowanie sprzyja formalizacji niektórych czynności, ale nie usuwa potrzeby kwalifikacji kontekstu i uzasadnienia wyboru interpretacyjnego.",
  "Wykładnia prawa. Zasady, reguły, wskazówki (wydania od 2002)",
  "Czy jasność językowa przepisu usuwa potrzebę rekonstrukcji normy?"
 ],
 [
  "L033",
  "Wesley Newcomb Hohfeld",
  "bezpośredni",
  "Struktura praw podmiotowych",
  "Hohfeld wyróżnia cztery podstawowe relacje: roszczenie skorelowane z obowiązkiem, wolność z brakiem roszczenia, kompetencję z podległością oraz immunitet z brakiem kompetencji. Odpowiadają im także relacje przeciwstawności.",
  "Jego siatka pojęciowa jest podstawowym narzędziem analizy praw podmiotowych: posiadanie wolności działania nie oznacza jeszcze roszczenia, by inni działanie umożliwili. Pomaga również modelować uprawnienia i kompetencje w systemach informatycznych.",
  "Fundamental Legal Conceptions as Applied in Judicial Reasoning (1913, 1917)",
  "Czy prawo do sprzeciwu jest wolnością, roszczeniem wobec organu, czy kompetencją zmieniającą stosunek prawny?"
 ],
 [
  "L034",
  "Adolf Reinach",
  "bezpośredni",
  "Fenomenologia aktów społecznych",
  "Reinach bada aprioryczne struktury aktów społecznych, takich jak obietnica, przez które powstają roszczenia i zobowiązania. Rozróżnia sam akt od jego psychologicznego przeżycia oraz od przepisów pozytywnego prawa regulujących skutki aktów.",
  "Jego fenomenologiczna jurysprudencja stanowi alternatywę zarówno dla psychologizmu, jak i dla redukowania zobowiązania do ustawodawstwa. Teza o apriorycznych strukturach nie oznacza, że każdy system prawa pozytywnego musi jednakowo regulować obietnice.",
  "Die apriorischen Grundlagen des bürgerlichen Rechtes (1913)",
  "Czy zobowiązanie powstające z obietnicy jest niezależne od instytucjonalnego uznania?"
 ],
 [
  "L035",
  "Giorgio Agamben",
  "bezpośredni",
  "Stan wyjątkowy i zawieszenie prawa",
  "Agamben bada sytuacje, w których władza zawiesza zwykłe gwarancje prawne, zarazem utrzymując jednostki w polu swojego oddziaływania. Pojęcie nagiego życia służy analizie relacji między statusem politycznym a ochroną biologicznego istnienia.",
  "Jego myśl wpływa na krytyczne badania praw człowieka, granic i nadzwyczajnych kompetencji. Twierdzenia o upowszechnieniu stanu wyjątkowego wymagają odrębnej weryfikacji historyczno-prawnej, nie stanowią definicji każdego środka nadzwyczajnego.",
  "Homo sacer (1995); Stan wyjątkowy (2003)",
  "Jak zapobiec przekształceniu tymczasowej wyjątkowej kompetencji w trwały sposób rządzenia?"
 ],
 [
  "L036",
  "Lawrence Lessig",
  "bezpośredni",
  "Kod jako forma regulacji",
  "Lessig wyróżnia cztery modalności oddziaływania na zachowanie: prawo, normy społeczne, rynek i architekturę. W środowisku cyfrowym architektura oprogramowania może wyznaczać, co jest technicznie wykonalne, bez uprzedniej sankcji prawnej.",
  "Jego teza o regulacyjnej roli kodu pomaga analizować władzę platform i automatyczne egzekwowanie zasad. Mechanizm techniczny nie jest z tego powodu automatycznie obowiązującą normą prawną; należy badać jego kontrolę, możliwość sprzeciwu i podstawę prawną.",
  "Code and Other Laws of Cyberspace (1999); Code: Version 2.0 (2006)",
  "Czy techniczna niemożność dokonania czynności stanowi odpowiednik zakazu prawnego?"
 ],
 [
  "L037",
  "Scott Shapiro",
  "bezpośredni",
  "Prawo jako planowanie społeczne",
  "Shapiro przedstawia prawo jako szczególny rodzaj instytucjonalnego planowania umożliwiającego koordynację działań w złożonych społecznościach. Plany określają cele i podział kompetencji oraz przewidują procedury ich tworzenia i modyfikacji.",
  "Jego koncepcja rozwija pozytywizm w powiązaniu z filozofią działania zbiorowego. Nie każde zaplanowane działanie jest prawem: znaczenie ma organizacja władzy planowania i charakter instytucji.",
  "Legality (2011)",
  "Czy agent AI wykonujący plan prawny może również posiadać kompetencję do jego autonomicznej zmiany?"
 ],
 [
  "L038",
  "Frederick Schauer",
  "bezpośredni",
  "Reguły i generalizacje",
  "Schauer analizuje reguły jako zakorzenione generalizacje: mogą wykluczać indywidualne racje nawet w przypadkach, w których odstępstwo wydawałoby się trafne. Koszt niedopasowania może być uzasadniony wartościami przewidywalności, ograniczenia władzy i redukcji kosztów decyzji.",
  "Jest ważny dla debaty o formalizmie, dyskrecjonalności i dowodach. Nie każde odstępstwo od dosłownej reguły jest w jego ujęciu błędem; trzeba ustalić, jakie racje przemawiają za jej sztywnością.",
  "Playing by the Rules (1991); Thinking Like a Lawyer (2009)",
  "Czy stosowanie reguły mimo nietypowego przypadku jest niekiedy bardziej sprawiedliwe niż indywidualizacja?"
 ],
 [
  "L039",
  "Julie E. Cohen",
  "bezpośredni",
  "Władza informacyjna i instytucje",
  "Cohen analizuje prawo, infrastrukturę informacyjną i rynki jako wzajemnie kształtujące się elementy kapitalizmu informacyjnego. Prywatność wiąże z warunkami samookreślenia jednostki, nie tylko indywidualną kontrolą informacji.",
  "Jej prace są istotne dla krytycznej teorii regulacji platform, danych i algorytmów. Pokazują, że ocena pojedynczego interfejsu zgody nie wystarcza bez zrozumienia strukturalnej asymetrii władzy.",
  "Configuring the Networked Self (2012); Between Truth and Power (2019)",
  "Czy prawo chroni autonomię, jeśli ogranicza się do akceptacji regulaminu przez jednostkę?"
 ],
 [
  "L040",
  "Mireille Hildebrandt",
  "bezpośredni",
  "Praworządność i technologie obliczeniowe",
  "Hildebrandt analizuje odmienność normatywności prawa tekstowego i technicznej regulacji przez oprogramowanie. Przewidywanie na podstawie danych może wpływać na decyzję, ale nie wyczerpuje prawnej argumentacji, która pozostaje otwarta na spór, wykładnię i zakwestionowanie rozstrzygnięcia.",
  "Jej badania są szczególnie istotne dla prawa AI: projektowanie systemów powinno chronić możliwość kwestionowania decyzji, a nie utożsamiać praworządności z automatycznym przestrzeganiem kodu. Wymagania te należy oddzielać od konkretnych obowiązków stanowionych w danym systemie.",
  "Smart Technologies and the End(s) of Law (2015); Law for Computer Scientists and Other Folk (2020)",
  "Co traci prawo, jeśli uzasadnienie decyzji zastępuje technicznie wiarygodna predykcja?"
 ]
];
const research={
 "P010": [
  "Reguła ogólna a przypadek szczególny",
  "Przykład: przepis zabrania wjazdu pojazdów do parku. Wjazd ambulansu dla ratowania życia spełnia literalną przesłankę zakazu, lecz może nie należeć do celu, dla którego zakaz ustanowiono. Słuszność nie jest po prostu preferencją sędziego; wymaga rekonstrukcji ratio normy i oceny granic jego kompetencji. Takie ujęcie warto zestawić z regułami Schauerowskimi i otwartą tekstowością Harta.",
  [
   "L017",
   "L038",
   "P084"
  ]
 ],
 "P045": [
  "Legalność, moralność i kompetencja",
  "Kantowska zewnętrzna legalność oznacza zgodność działania z prawem obowiązku niezależnie od pobudki. Moralność wymaga innego stosunku motywacyjnego. Nie należy z tego wyprowadzać wprost prawnego wymogu osobistego podejmowania każdej decyzji przez człowieka. Osobno zbadaj, czy prawodawca wymaga ludzkiego osądu jako elementu kompetencji, czy jedynie jako gwarancji proceduralnej, oraz czy może ona zostać rzeczywiście wykonana.",
  [
   "P085",
   "L014",
   "L020"
  ]
 ],
 "P084": [
  "Zastosowanie jest częścią rozumienia",
  "Wyobraź sobie okoliczność, której nie rozważał historyczny prawodawca: system generatywny wydaje indywidualne zalecenie odmawiające świadczenia. Aby rozpoznać, czy to „decyzja” w rozumieniu przepisu, interpretator musi zestawić znaczenie słowa z praktyką, celem i konstytutywnymi warunkami wydania aktu. Nie wystarczy porównać tekst nowego zdarzenia z jednym dawnym przykładem.",
  [
   "P063",
   "P095",
   "L030"
  ]
 ],
 "P085": [
  "Sądzenie i odpowiedzialność",
  "Arendt nie twierdzi, że osąd jest nieomylny. Przeciwnie, praktyka myślenia i sądzenia może przerwać automatyczne podążanie za ustalonymi schematami. W odniesieniu do delegowania decyzji AI szczególny problem stanowi sytuacja, gdy człowiek zatwierdza wynik bez możliwości jego samodzielnej oceny. To współczesna analogia, nie przypisanie Arendt doktryny nadzoru nad AI.",
  [
   "P045",
   "P095",
   "P091"
  ]
 ],
 "P092": [
  "Kalkulacja a decyzja",
  "Derrida nie odrzuca wiedzy, obliczeń i reguł: sprawiedliwość wymaga prawa i kalkulacji, ale nie może być przez nie wyczerpana. W aporii decyzji trzeba zarazem zachować regułę i ponownie ją potwierdzić wobec jednostkowości przypadku. Dla projektu o AI odróżnij tezę poznawczą o poprawności przewidywania od tezy normatywnej o tym, kto może i powinien odpowiadać za rozstrzygnięcie.",
  [
   "P086",
   "P094",
   "L019"
  ]
 ],
 "L014": [
  "Ważność a skuteczność",
  "Jeśli organ wydał wadliwy akt, nie wystarczy obserwacja jego faktycznego wykonania, by rozstrzygnąć jego miejsce w porządku normatywnym. W modelu Kelsena znaczenie mają reguły kompetencyjne oraz przewidziane przez system procedury ustalania i eliminowania wad. Nie należy utożsamiać wszystkich aktów niezgodnych z normą wyższą z aktami nieistniejącymi od początku.",
  [
   "L017",
   "L031",
   "L033"
  ]
 ],
 "L017": [
  "Przypadek trudny",
  "Na przykład znaczenie terminu „pojazd” jest łatwe w odniesieniu do samochodu, lecz może budzić spór przy robocie dostawczym. Otwarta tekstowość wskazuje na ograniczenia przewidywania przez prawodawcę; nie znaczy, że każdy przypadek wymaga dowolnego wyboru. Dworkin kwestionuje szerokie rozumienie dyskrecji, podkreślając znaczenie zasad już należących do prawa.",
  [
   "L007",
   "L019",
   "P063"
  ]
 ],
 "L019": [
  "Dopasowanie i uzasadnienie",
  "Gdy wcześniejsze orzeczenia i zasady zdają się prowadzić do różnych wyników, interpretacja nie może sprowadzić się ani do liczenia precedensów, ani do własnego przekonania sędziego. Model integralności wymaga dopasowania do historii praktyki i uzasadnienia jej w świetle zasad. System uczony na dotychczasowych wyrokach może wspierać pierwszy etap, ale statystyczne dopasowanie nie przesądza poprawności normatywnej.",
  [
   "L017",
   "L022",
   "P084"
  ]
 ],
 "L020": [
  "Trafność a autorytet",
  "Teoria służebna nie sprowadza legitymacji do statystycznej przewagi trafności. Istotna jest zależność dyrektywy od racji, które dotyczą adresata, oraz pytanie, czy podporządkowanie się autorytetowi rzeczywiście ułatwia postępowanie zgodnie z nimi. Dla AI dodatkowo potrzebne są podstawy kompetencji, możliwość kontroli i rozliczalność.",
  [
   "P033",
   "L017",
   "L040"
  ]
 ],
 "L022": [
  "Ważenie nie jest arytmetycznym automatem",
  "Struktura testu proporcjonalności pozwala oddzielić pytania: czy środek pomaga osiągnąć cel, czy istnieje równie skuteczny środek mniej dolegliwy i czy korzyść uzasadnia ciężar ingerencji. Każda przesłanka wymaga racjonalnej obrony; liczby w formule wagi nie dostarczają same wartościowania. Kontrola jakości danych nie zastępuje kontroli uzasadnienia.",
  [
   "L019",
   "L024",
   "L030"
  ]
 ],
 "L030": [
  "Zewnętrzne uzasadnienie",
  "Jeśli wniosek jest prawidłowo wyprowadzony z przesłanki normatywnej i faktycznej, mamy jedynie część uzasadnienia. Trzeba jeszcze wyjaśnić interpretację normy, ocenę dowodów i kwalifikację ustalonego stanu faktycznego. To istotny punkt w ocenie generatywnych systemów tworzących argumentację prawniczą: płynne uzasadnienie nie dowodzi prawdziwości przesłanek.",
  [
   "L024",
   "L031",
   "L032"
  ]
 ],
 "L040": [
  "Prawo jako przestrzeń kwestionowania",
  "Jeśli model klasyfikacyjny blokuje dostęp do usługi, adresat może nie otrzymać tekstowej decyzji ani racji, z którymi mógłby polemizować. Techniczna kontrola zachowania i normatywna struktura prawa są odmiennymi sposobami organizowania działania. Projektowanie praworządnego systemu wymaga pytań o zaskarżalność, dostęp do uzasadnienia i przypisanie odpowiedzialności.",
  [
   "L036",
   "P091",
   "L030"
  ]
 ]
};
const byId=new Map(rows.map(r=>[r[0],r]));
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
const url=id=>'#law/'+id;
const readingSources=[['The Nature of Law','https://plato.stanford.edu/entries/lawphil-nature/'],['Legal Positivism','https://plato.stanford.edu/entries/legal-positivism/'],['Natural Law Theories','https://plato.stanford.edu/entries/natural-law-theories/'],['The Pure Theory of Law','https://plato.stanford.edu/entries/lawphil-theory/'],['Legal Interpretivism','https://plato.stanford.edu/entries/law-interpretivist/'],['Social Ontology','https://plato.stanford.edu/entries/social-ontology/'],['Naturalism in Legal Philosophy','https://plato.stanford.edu/entries/lawphil-naturalism/']];
const link=id=>byId.has(id)?'<a class="law-chip" href="'+url(id)+'">'+escape(byId.get(id)[1])+'</a>':'';
function card(id,context='profile'){
 const r=byId.get(id);if(!r)return '';
 const [,name,scope,title,argument,impact,works,question]=r;
 const x=research[id];
 return '<section class="law-study" id="law-study-'+id+'"><div class="law-kicker">FILOZOFIA I TEORIA PRAWA · '+(scope==='bezpośredni'?'WŁASNE ROZWAŻANIA O PRAWIE LUB POLITYCE / RECEPCJA':'INSPIRACJA POŚREDNIA')+'</div><h3>'+escape(title)+'</h3><h4>Koncepcja i argument</h4><p>'+escape(argument)+'</p><h4>Znaczenie dla teorii prawa</h4><p>'+escape(impact)+'</p>'+(x?'<h4>'+escape(x[0])+'</h4><p>'+escape(x[1])+'</p><div class="law-related">'+x[2].map(link).join('')+'</div>':'')+'<h4>Teksty źródłowe do lektury</h4><p class="law-reading">'+escape(works)+'</p><details class="law-question"><summary>Pytanie badawcze</summary><p>'+escape(question)+'</p></details><p class="small-note">Autorskie opracowanie dydaktyczne. Bibliografia wskazuje teksty do samodzielnej lektury; nie jest to pełny audyt wydań ani recenzja naukowa.</p>'+(context==='profile'?'<a class="text-link" href="'+url(id)+'">Otwórz w indeksie teorii prawa →</a>':'')+'</section>';
}
function search(id){return byId.has(id)?['teoria prawa','filozofia prawa',...byId.get(id),...(research[id]||[]).slice(0,2)].join(' '):'';}
function show(id,startPage){
 if(id&&byId.has(id)){const r=byId.get(id);startPage(r[1],'FILOZOFIA I TEORIA PRAWA',r[3]);const root=document.getElementById('academyContent');root.innerHTML='<div class="button-row wrap"><a class="text-link" href="#law">← Indeks teorii prawa</a>'+(id.startsWith('P')?'<a class="outline" href="#systems/'+id+'">Pełna karta filozofa ↗</a>':'')+'</div><div class="law-page-detail">'+card(id,'index')+'</div>';return;}
 startPage('Filozofia i teoria prawa','INDEKS TEMATYCZNY','Od prawa naturalnego i pozytywizmu do wykładni, osądu, krytyki władzy i regulacji sztucznej inteligencji.');
 const root=document.getElementById('academyContent');
 const existing=rows.filter(r=>r[0].startsWith('P')).length;
 root.innerHTML='<div class="law-overview"><p><strong>'+rows.length+'</strong> opracowań · '+existing+' rozwiniętych kart atlasu · '+(rows.length-existing)+' dodatkowych autorów</p><p>Wpływ bezpośredni obejmuje własne rozważania o prawie, państwie i sprawiedliwości oraz ważną recepcję prawniczą. Wpływ pośredni oznacza inspirację metodologiczną lub współczesne zastosowanie, nie przypisanie autorowi własnej jurysprudencji. Dobór jest redakcyjny, nie wyczerpuje światowej literatury.</p><details><summary>Ścieżka badawcza: ludzki osąd i AI</summary><p>Od słuszności i rozumu praktycznego, poprzez interpretację oraz kompetencje, do problemu sprawiedliwości i zaskarżalności decyzji.</p><div class="law-related">'+['P010','P045','P063','P084','P085','P092','P095','L014','L017','L019','L020','L022','L030','L040'].map(link).join('')+'</div></details><details><summary>Biblioteka podstawowa (Stanford Encyclopedia of Philosophy)</summary><ul>'+readingSources.map(s=>'<li><a href="'+s[1]+'" target="_blank" rel="noopener noreferrer">'+escape(s[0])+' ↗</a></li>').join('')+'</ul></details></div><div class="search-row law-search"><label class="search-box"><input type="search" id="lawSearch" placeholder="Szukaj autora, pojęcia, dzieła…" aria-label="Szukaj w teorii prawa"></label><label class="sr-only" for="lawScope">Zakres</label><select id="lawScope"><option value="">Wszystkie opracowania</option><option value="bezpośredni">Wpływ bezpośredni</option><option value="pośredni">Inspiracja pośrednia</option><option value="supplement">Dodatkowi teoretycy prawa</option><option value="research">Osąd ludzki i AI</option></select></div><p class="small-note" id="lawCount" role="status"></p><div class="law-index" id="lawGrid"></div>';
 const input=document.getElementById('lawSearch'),scope=document.getElementById('lawScope'),grid=document.getElementById('lawGrid'),count=document.getElementById('lawCount');
 const draw=()=>{const q=normalize(input.value.trim()),filter=scope.value;const result=rows.filter(r=>(!filter||r[2]===filter||(filter==='supplement'&&r[0].startsWith('L'))||(filter==='research'&&research[r[0]]))&&normalize(search(r[0])).includes(q));count.textContent=result.length+' / '+rows.length+' opracowań';grid.innerHTML=result.map(r=>'<a class="law-list-item" href="'+url(r[0])+'"><div><small>'+escape(r[0].startsWith('L')?'Dodatkowy autor · ': '')+escape(r[2]==='bezpośredni'?'Wpływ bezpośredni':'Inspiracja pośrednia')+'</small><h3>'+escape(r[1])+'</h3><p>'+escape(r[3])+'</p></div><span aria-hidden="true">→</span></a>').join('')||'<p>Brak wyników. Zmień kryteria wyszukiwania.</p>';};
 input.addEventListener('input',draw);scope.addEventListener('change',draw);draw();
}
return {card,search,show,has:id=>byId.has(id),count:rows.length};
})();
