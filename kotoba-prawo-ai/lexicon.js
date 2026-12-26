const groups = ['Osąd i decyzja','Prawa jednostki','Odpowiedzialność','AI i filozofia'];
// Polish glosses describe the term in the context of the conference talk.
const entries = [
[0,'判断','はんだん','handan','osąd, ocena','Akt oceny sytuacji. W referacie ludzkie osądzanie odróżniamy od formalnego podjęcia decyzji.'],
[0,'人間の判断','にんげんのはんだん','ningen no handan','ludzki osąd','Partykuła の łączy osobę wydającą osąd z samym aktem oceny.'],
[0,'意思決定','いしけってい','ishi kettei','podejmowanie decyzji','Wyrażenie obejmuje proces dochodzenia do rozstrzygnięcia.'],
[0,'自動化','じどうか','jidōka','automatyzacja','Przyrostek 化 oznacza przekształcenie lub proces zmiany.'],
[0,'自動化された意思決定','じどうかされたいしけってい','jidōka sareta ishi kettei','zautomatyzowane podejmowanie decyzji','Forma された określa decyzję jako poddaną automatyzacji.'],
[0,'関与','かんよ','kan’yo','udział, zaangażowanie','Opisuje udział człowieka w procesie.'],
[0,'人間の介入','にんげんのかいにゅう','ningen no kainyū','interwencja człowieka','介入 oznacza podjęcie działania w trwającym procesie.'],
[0,'委任','いにん','inin','powierzenie, udzielenie zlecenia','Termin może oznaczać także umowę zlecenia w japońskim prawie cywilnym.'],
[0,'権限','けんげん','kengen','kompetencja, zakres uprawnień','Wskazuje, do jakich czynności dany podmiot jest upoważniony.'],
[0,'監督','かんとく','kantoku','nadzór','Nadzór może obejmować funkcjonowanie całego systemu.'],
[1,'権利','けんり','kenri','prawo podmiotowe, uprawnienie','Uprawnienie przysługujące określonej osobie.'],
[1,'法的保障','ほうてきほしょう','hōteki hoshō','gwarancja prawna','保障 dotyczy zapewnienia ochrony lub zabezpieczenia prawa.'],
[1,'個人情報','こじんじょうほう','kojin jōhō','informacje osobowe','Podstawowy termin japońskiej ustawy o ochronie informacji osobowych.'],
[1,'個人情報保護法','こじんじょうほうほごほう','kojin jōhō hogohō','japońska ustawa o ochronie informacji osobowych (APPI)','Powszechnie stosowana skrócona nazwa japońskiej ustawy.'],
[1,'個人データ','こじんでーた','kojin dēta','dane osobowe','データ jest zapożyczeniem. W analizie porównawczej zakres terminu zależy od aktu prawnego.'],
[1,'同意','どうい','dōi','zgoda','Zgoda osoby na określone działanie.'],
[1,'法的効果','ほうてきこうか','hōteki kōka','skutek prawny','Skutek, który porządek prawny wiąże z danym zdarzeniem.'],
[1,'異議','いぎ','igi','sprzeciw, zastrzeżenie','Występuje w zwrocie 異議を申し立てる oznaczającym zgłoszenie sprzeciwu.'],
[1,'再審査','さいしんさ','saishinsa','ponowne rozpatrzenie, ponowna ocena','再 wskazuje na powtórzenie czynności.'],
[1,'差別','さべつ','sabetsu','dyskryminacja','Termin używany przy ocenie nierównego traktowania.'],
[2,'責任','せきにん','sekinin','odpowiedzialność','Samo słowo nie przesądza o rodzaju odpowiedzialności.'],
[2,'民事責任','みんじせきにん','minji sekinin','odpowiedzialność cywilna','民事 oznacza sprawy cywilne.'],
[2,'注意義務','ちゅういぎむ','chūi gimu','obowiązek zachowania staranności','Termin używany przy ocenie zachowania podmiotu korzystającego z AI.'],
[2,'過失','かしつ','kashitsu','niedbalstwo, wina nieumyślna','Zależnie od kontekstu oznacza brak wymaganej ostrożności lub staranności.'],
[2,'損害','そんがい','songai','szkoda','Uszczerbek istotny dla oceny odpowiedzialności.'],
[2,'因果関係','いんがかんけい','inga kankei','związek przyczynowy','Powiązanie przyczyny ze skutkiem.'],
[2,'立証','りっしょう','risshō','udowodnienie, wykazanie','Termin przydatny w rozważaniach o ciężarze dowodu.'],
[2,'説明責任','せつめいせきにん','setsumei sekinin','odpowiedzialność za wyjaśnienie, rozliczalność','Dotyczy powinności zdania sprawy z własnych działań.'],
[3,'人工知能','じんこうちのう','jinkō chinō','sztuczna inteligencja','人工 oznacza coś wytworzonego przez ludzi, a 知能 oznacza inteligencję.'],
[3,'AIエージェント','えーあいえーじぇんと','ē ai ējento','agent AI','AI czyta się po japońsku エーアイ. エージェント jest zapożyczeniem.'],
[3,'自律性','じりつせい','jiritsusei','autonomia','Wskazuje na zdolność kierowania własnym działaniem.'],
[3,'主体','しゅたい','shutai','podmiot działania','W rozważaniach o sprawstwie oznacza podmiot, któremu przypisujemy działanie.'],
[3,'法主体','ほうしゅたい','hō shutai','podmiot prawa','Termin określający nosiciela praw lub obowiązków.'],
[3,'規範','きはん','kihan','norma','Reguła wyznaczająca powinny sposób postępowania.'],
[3,'代替','だいたい','daitai','zastąpienie, substytucja','W wytycznych METI odnosi się m.in. do zastępowania ludzkiej oceny.'],
[3,'間柄','あいだがら','aidagara','relacja międzyludzka','W filozofii Watsujiego relacyjny wymiar ludzkiego istnienia. 柄 samodzielnie może być czytane jako がら.'],
[3,'無我','むが','muga','brak trwałej jaźni','Buddyjski termin podważający ideę trwałego, niezależnego „ja”.']
];
const glosses = Object.fromEntries(`判 rozróżniać, osądzać
断 rozstrzygać; odcinać
人 człowiek
間 pomiędzy, odstęp, więź
意 zamiar, sens
思 myśleć
決 decydować
定 ustalać
自 sam, własny
動 ruch, działanie
化 przemiana
関 związek
与 dawać, uczestniczyć
介 pośredniczyć
入 wchodzić
委 powierzać
任 powierzać; odpowiedzialność
権 uprawnienie, władza
限 granica
監 nadzorować
督 nadzorować, doglądać
利 korzyść
法 prawo, reguła
的 odnoszący się do (przyrostek)
保 chronić, zachowywać
障 przeszkoda, osłona
個 jednostka
情 stan, uczucie
報 informacja, zawiadomienie
護 ochraniać
同 taki sam, wspólny
効 działanie, skuteczność
果 rezultat
異 odmienny
議 rozważać, obradować
再 ponownie
審 badać, rozpatrywać
査 sprawdzać
差 różnica
別 odróżniać
責 odpowiedzialność
民 lud, obywatel
事 sprawa
注 kierować (np. uwagę)
義 powinność, słuszność
務 obowiązek
過 uchybienie, przekroczenie
失 błąd, utrata
損 strata
害 szkoda
因 przyczyna
係 powiązanie
立 stawiać, ustanawiać
証 dowód
説 wyjaśniać
明 jasny, wyjaśniać
工 praca, wytwarzanie
知 wiedza
能 zdolność
律 reguła, porządek, rytm
性 cecha, natura
主 główny, podmiot
体 ciało, byt
規 zasada, miara
範 wzorzec
代 zastępować
替 zamieniać
柄 charakter, rodzaj, wzór
無 brak
我 ja, jaźń`.split('\n').map(line => [line[0],line.slice(2)]));
function katakana(s){return s.replace(/[ぁ-ゖ]/g,ch=>String.fromCodePoint(ch.codePointAt(0)+96))}
const terms=entries.map(([group,jp,hira,roma,pl,note])=>({group,jp,hira,kata:katakana(hira),roma,pl,note,kanji:[...new Set(jp.match(/\p{Script=Han}/gu)||[])]}));
