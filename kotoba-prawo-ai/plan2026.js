'use strict';
(()=>{
const rows = [
["2","人工知能基本計画","jinkō chinō kihon keikaku","podstawowy plan AI","Basic Plan on Artificial Intelligence","人工知能 基本 計画","Nazwa dokumentu przyjętego przez rząd Japonii 14 lipca 2026 r. W 2025 r. przyjęto pierwszy plan. Przy cytowaniu podawaj datę konkretnej wersji.","Plan opisuje rozwój agentów i wyznacza kierunki polityki. Jego zdania opisowe trzeba odróżniać od norm ustawowych.","Jak rozpoznać, czy rząd prognozuje zmianę, czy nakłada obowiązek?","人工知能 規範","じん こう ち のう き ほん けい かく",["人工知能基本計画を読む。","Jinkō chinō kihon keikaku o yomu.","Czytam podstawowy plan AI.","I read the basic AI plan."]],
["2","ツール","tsūru","narzędzie","tool","ツール","Zapożyczenie z angielskiego. Na s. 2 jest punktem wyjścia opisu zmian. Na s. 18 powraca w modelu kierownictwa człowieka.","Ten sam system można opisać jako narzędzie ze względu na cel użytkownika i jako wykonawcę ze względu na podział pracy.","Czy określenie systemu narzędziem wyklucza samodzielny dobór środków?","主体 主導権","",["AIをツールとして使う。","Ē ai o tsūru to shite tsukau.","Używam AI jako narzędzia.","I use AI as a tool."]],
["2","組織","soshiki","organizacja","organization","組織","Może oznaczać zorganizowaną całość lub jej strukturę. W planie chodzi o poziom, na którym zapadają i są wykonywane decyzje.","Wynik systemu staje się decyzją organizacji dopiero w określonym układzie procedur i kompetencji.","Kto może wypowiadać się w imieniu organizacji?","社会 意思決定","そ しき",["組織の判断","soshiki no handan","ocena organizacji","the organization’s judgment"]],
["2","社会","shakai","społeczeństwo","society","社会","W zestawieniu z 組織 zakres rozszerza się od konkretnej organizacji do życia zbiorowego.","Uczestnictwo w procesach społecznych można opisywać bez rozstrzygania o statusie osoby.","Czy wpływanie na życie społeczne wystarcza do członkostwa we wspólnocie?","組織 社会の構成員","しゃ かい",["社会の変化","shakai no henka","zmiany społeczne","social change"]],
["2","実行","jikkō","wykonanie, realizacja","execution","実行","W odniesieniu do planu oznacza wprowadzenie go w czyn. W informatyce bywa wykonaniem programu lub polecenia.","Rozdzielenie wyboru i wykonania ujawnia dwa miejsca możliwej kontroli. System może rekomendować wynik albo sam go wdrożyć.","Na którym etapie można jeszcze skutecznie zatrzymać działanie?","意思決定 監視","じっ こう",["計画を実行する。","Keikaku o jikkō suru.","Realizuję plan.","I carry out the plan."]],
["2","担う","ninau","brać na siebie, pełnić funkcję","to undertake a role","担う","Dosłowny obraz dźwigania ciężaru przechodzi w znaczenie pełnienia roli. Odpowiednik zależy od rzeczownika, np. 役割 to rola, a 責任 to odpowiedzialność.","Na s. 2 AI przypisano zadania. Sam czasownik nie przesądza, kto odpowiada za ich skutki.","Co dokładnie jest dopełnieniem czasownika w analizowanym zdaniu?","担える 責任","にな",["責任を担う。","Sekinin o ninau.","Biorę na siebie odpowiedzialność.","I take responsibility."]],
["2","担える","ninaeru","być w stanie podjąć się zadania","to be capable of undertaking","担える","Forma potencjalna od 担う. W konstrukcji 担える主体 określa zdolność podmiotu do wzięcia na siebie funkcji.","Słowo „może” bywa po polsku dwuznaczne. Tutaj wyraża możliwość wykonania, bez przyznania prawnego upoważnienia.","Czy system zdolny do wykonania zadania został też upoważniony do jego wykonania?","担う 権限","にな",["誰がこの役割を担えるか。","Dare ga kono yakuwari o ninaeru ka.","Kto może pełnić tę funkcję?","Who can take on this role?"]],
["2","意思決定と実行","ishi kettei to jikkō","podejmowanie i wykonywanie decyzji","decision-making and execution","意思決定 と 実行","Partykuła と łączy dwie czynności. Przekład „realizacja decyzji” wydobywa ich związek w kontekście planu.","Decydowanie oraz działanie na podstawie decyzji można powierzyć różnym uczestnikom procesu.","Co zmienia się, gdy agent zamiast sugerować wybór sam go realizuje?","意思決定 実行","い し けっ てい じっ こう",["意思決定と実行を分ける。","Ishi kettei to jikkō o wakeru.","Oddzielam decyzję od jej wykonania.","I separate decision-making from execution."]],
["2","組織や社会の意思決定と実行を担える主体","soshiki ya shakai no ishi kettei to jikkō o ninaeru shutai","podmiot zdolny podejmować i wykonywać decyzje w organizacjach i społeczeństwie","an actor capable of taking on decision-making and execution in organizations and society","組織 や 社会 の 意思決定 と 実行 を 担える 主体","Wyrażenie czytaj od końca. Rzeczownik 主体 określa poprzedzająca go konstrukcja z 担える. Partykuła を wskazuje dwie funkcje, a や przywołuje przykładowe obszary ich realizacji.","W planie to opis kierunku rozwoju AI. „Podmiot” oddaje funkcję w procesie. „Podmiot prawa” dodawałby wniosek, którego zdanie nie zawiera.","Które słowo trzeba byłoby dodać do polskiego przekładu, żeby bezpodstawnie zasugerować osobowość prawną?","主体 人的主体性 責任主体","そ しき しゃ かい い し けっ てい じっ こう にな しゅ たい",["実行を担える主体","jikkō o ninaeru shutai","podmiot zdolny do wykonania zadania","an actor capable of carrying out a task"]],
["2","エージェント型AI","ējento-gata ē ai","agentowa sztuczna inteligencja","agentic AI","エージェント 型 AI","型 oznacza tu typ. Plan opisuje systemy, które planują działania prowadzące do celu, wykonują je, sprawdzają wyniki i wprowadzają korekty.","Agent może dobierać kolejne kroki w granicach celu ustalonego przez człowieka. Odrębną kwestią pozostaje możliwość kwestionowania samego celu.","Kto ustala warunki zakończenia działania agenta?","AIエージェント 自律性","がた",["エージェント型AIの監督","ējento-gata ē ai no kantoku","nadzór nad agentową AI","oversight of agentic AI"]],
["2","自律的","jiritsuteki","autonomiczny, działający samodzielnie","autonomous","自律 的","Z に tworzy określenie sposobu działania. W planie chodzi o samodzielny przebieg pracy, w etyce zakres autonomii może być znacznie szerszy.","Skuteczna korekta własnych działań nie dowodzi zdolności do stanowienia dla siebie prawa moralnego.","Co system może zmieniać samodzielnie, a co zastrzeżono dla projektanta?","自律 自律性","じ りつ てき",["自律的に動く。","Jiritsuteki ni ugoku.","Działa samodzielnie.","It operates autonomously."]],
["18","人的主体性","jinteki shutaisei","ludzka sprawczość, podmiotowość człowieka","human agency","人的 主体性","Plan podaje angielski odpowiednik Human Agency. Przypis 10 wymienia m.in. stawianie problemów, osąd, krytyczne myślenie i rozliczalność.","W centrum jest możliwość samodzielnego określania zadań, oceniania wyników i odpowiadania za decyzje. Sam udział człowieka w procedurze może być formalny.","Co poza możliwością kliknięcia „zatwierdź” pozwala człowiekowi zachować sprawczość?","主体 主体性 判断責任 課題設定能力 判断力 批判的思考 アカウンタビリティ 非認知能力 自己価値感","じん てき しゅ たい せい",["人的主体性を重視する。","Jinteki shutaisei o jūshi suru.","Przywiązywać wagę do ludzkiej sprawczości.","To prioritize human agency."]],
["18","判断責任","handan sekinin","odpowiedzialność za osąd","responsibility for judgment","判断 責任","Pierwszy rzeczownik wskazuje, czego dotyczy odpowiedzialność. W zależności od kontekstu 判断 można oddać jako ocenę, osąd lub rozstrzygnięcie.","Plan wiąże tę odpowiedzialność z człowiekiem. Sam termin pozostawia otwartą kwestię podstaw i sankcji konkretnego reżimu prawnego.","Czy ktoś może odpowiadać za osąd, jeśli nie ma dostępu do przesłanek decyzji?","判断 責任主体 説明責任","はん だん せき にん",["判断責任は誰にあるか。","Handan sekinin wa dare ni aru ka.","Kto odpowiada za osąd?","Who is responsible for the judgment?"]],
["18","判断責任を果たす","handan sekinin o hatasu","wywiązywać się z odpowiedzialności za osąd","to fulfil one’s responsibility for judgment","判断責任 を 果たす","果たす wyraża wypełnienie powinności. Porównaj 責任を負う, czyli ponosić odpowiedzialność. Pierwszy zwrot podkreśla sposób wywiązania się z roli.","Przy ocenie procedury trzeba zbadać, czy człowiek może rzeczywiście skorygować rekomendację agenta.","Jak odróżnić przypisanie obowiązku od stworzenia warunków do jego wykonania?","判断責任 人的主体性","はん だん せき にん は",["人が判断責任を果たす。","Hito ga handan sekinin o hatasu.","Człowiek wywiązuje się z odpowiedzialności za osąd.","A person fulfils their responsibility for judgment."]],
["18","協働","kyōdō","współdziałanie, wspólna praca","collaboration","協働","Akcent pada na wspólne wykonywanie pracy. Zapis 共同 ma tę samą wymowę, ale szerzej oznacza wspólność działania lub posiadania.","Współpraca człowieka i AI nie wymaga symetrii kompetencji. Ważne jest ustalenie ról w konkretnym zadaniu.","Co wnosi człowiek do wyniku, gdy automat wykonuje prawie wszystkie czynności?","共創 人とAIの協働","きょう どう",["人と協働する。","Hito to kyōdō suru.","Współpracować z ludźmi.","To collaborate with people."]],
["18","人とAIの協働","hito to ē ai no kyōdō","współdziałanie człowieka i AI","human–AI collaboration","人 と AI の 協働","と łączy obu uczestników. の odnosi tę parę do wspólnej czynności wyrażonej przez 協働.","Język współpracy opisuje relację roboczą. Nie przesądza o równym statusie moralnym jej uczestników.","Które etapy zadania są wspólne, a które pozostają wyłącznie ludzkie?","協働 社会の構成員 人的主体性","ひと きょう どう",["人とAIの協働を考える。","Hito to ē ai no kyōdō o kangaeru.","Rozważać współpracę człowieka i AI.","To consider human–AI collaboration."]],
["18","人間力","ningenryoku","potencjał człowieka, zdolności ludzkie","human capabilities","人間 力","力 czytane ryoku sygnalizuje zespół zdolności. W tym planie pojęcie obejmuje więcej niż samą inteligencję lub wydajność.","Autorzy planu umieszczają sprawczość człowieka w centrum kompetencji rozwijanych w społeczeństwie korzystającym z AI.","Które zdolności ulegają osłabieniu, gdy nigdy nie trzeba samodzielnie wybrać rozwiązania?","人的主体性 判断力","にん げん りょく",["人間力を育む。","Ningenryoku o hagukumu.","Rozwijać potencjał człowieka.","To foster human capabilities."]],
["18","課題設定能力","kadai settei nōryoku","zdolność formułowania problemów","problem-framing ability","課題 設定 能力","課題 to problem lub zadanie, 設定 to określenie jego ram. 能力 nazywa zdolność do wykonania tej czynności.","Ustalający pytanie wpływa na zbiór możliwych odpowiedzi. Delegacja tego etapu może przesunąć wpływ na wynik jeszcze przed analizą danych.","Kto zdecydował, że właśnie ten problem należy rozwiązać?","人的主体性 批判的思考","か だい せっ てい のう りょく",["課題設定能力を高める。","Kadai settei nōryoku o takameru.","Rozwijać umiejętność formułowania problemów.","To improve problem-framing skills."]],
["18","判断力","handanryoku","zdolność osądu","capacity for judgment","判断 力","判断 nazywa akt lub wynik oceny, a przyrostek 力 zdolność dokonywania oceny. W filozofii Kanta spotyka się przekład „władza sądzenia”.","Przypis 10 dotyczy kompetencji człowieka. Sam dobór terminu nie dowodzi wpływu filozofii Kanta na dokument.","Czy trafność pojedynczej odpowiedzi wystarcza do oceny trwałej zdolności osądu?","判断 人間の判断 人的主体性","はん だん りょく",["判断力を養う。","Handanryoku o yashinau.","Kształcić zdolność osądu.","To cultivate judgment."]],
["18","批判的思考","hihanteki shikō","krytyczne myślenie","critical thinking","批判的 思考","批判的 określa sposób myślenia. Chodzi o ocenę podstaw twierdzenia, co może także prowadzić do jego uzasadnionej akceptacji.","Weryfikacja odpowiedzi AI wymaga zbadania jej przesłanek oraz możliwości, że pominięto istotną interpretację.","Jaki dowód skłoniłby Cię do odrzucenia przekonującej rekomendacji?","判断力 課題設定能力","ひ はん てき し こう",["批判的思考を促す。","Hihanteki shikō o unagasu.","Pobudzać krytyczne myślenie.","To encourage critical thinking."]],
["18","アカウンタビリティ","akauntabiriti","rozliczalność","accountability","アカウンタビリティ","Zapożyczenie z angielskiego. Porównaj 説明責任, które wprost eksponuje obowiązek składania wyjaśnień.","Przy przekładzie ważne jest, komu przedstawia się racje decyzji oraz czy adresat wyjaśnienia może żądać jej zmiany.","Czy ujawnienie technicznego opisu modelu pozwala już rozliczyć decydenta?","説明責任 判断責任","",["AIのアカウンタビリティ","ē ai no akauntabiriti","rozliczalność w obszarze AI","AI accountability"]],
["18","非認知能力","hi ninchi nōryoku","zdolności pozapoznawcze","non-cognitive skills","非 認知 能力","非 oznacza tu wyłączenie z kategorii. Jest to zbiorcze określenie obejmujące np. wytrwałość lub samoregulację. Przypis nie podaje ich pełnej listy.","Gotowość przeciwstawienia się presji organizacji może mieć znaczenie dla realnej kontroli systemu.","Co poza wiedzą pomaga zakwestionować wadliwą rekomendację?","人的主体性 自己価値感","ひ にん ち のう りょく",["非認知能力を育てる。","Hi ninchi nōryoku o sodateru.","Rozwijać zdolności pozapoznawcze.","To develop non-cognitive skills."]],
["18","自己価値感","jiko kachikan","poczucie własnej wartości","sense of self-worth","自己 価値 感","感 wyraża poczucie lub odczucie. Nie pomyl 価値感 z podobnie brzmiącym 価値観, które oznacza system wartości.","Włączenie tego zwrotu do przypisu 10 poszerza opis sprawczości o to, jak człowiek postrzega własne znaczenie.","Czy sposób wdrożenia automatyzacji może zniechęcać ludzi do zabierania głosu?","人的主体性 自我","じ こ か ち かん",["自己価値感を支える。","Jiko kachikan o sasaeru.","Wspierać poczucie własnej wartości.","To support self-worth."]],
["18","監視","kanshi","monitorowanie, obserwacja","monitoring","監視","Na s. 18 chodzi o monitorowanie przebiegu działania. 監督 częściej oddaje szerszą funkcję nadzorowania lub kierowania.","Obserwator może widzieć błąd bez możliwości jego zatrzymania. Trzeba ustalić, jakie działania umożliwia procedura.","Co może zrobić monitorujący po wykryciu błędu?","監督 全体設計","かん し",["人が監視する。","Hito ga kanshi suru.","Człowiek monitoruje działanie.","A human monitors the process."]],
["18","全体設計","zentai sekkei","projektowanie całego procesu","overall design","全体 設計","全体 oznacza całość, a 設計 projektowanie. W przypisie 9 chodzi o ustalenie przebiegu pracy powierzonej agentowi.","Projektant wyznacza zakres zadań i momenty eskalacji. Może wpływać na decyzje, których indywidualnie nie bada.","Kto ustalił próg powodujący interwencję człowieka?","監視 人間の介入","ぜん たい せっ けい",["全体設計を見直す。","Zentai sekkei o minaosu.","Ponownie przeanalizować projekt całego procesu.","To review the overall design."]],
["18","統制","tōsei","kontrola, kierowanie","control","統制","W opisie modelu Human in the lead oznacza zachowanie kontroli nad AI używaną jako narzędzie.","Kontrola obejmuje możliwość ukierunkowania działania. Sam wgląd w historię wykonanych zadań daje słabszą pozycję.","Kto może zmienić cel lub zatrzymać zadanie?","主導権 ツール","とう せい",["AIを統制する。","Ē ai o tōsei suru.","Sprawować kontrolę nad AI.","To control AI."]],
["18","主導権","shudōken","inicjatywa, decydujący wpływ","initiative, leading role","主導 権","Zwrot 主導権を握る oznacza trzymać ster, zachowywać inicjatywę. W tym użyciu 権 nie przesądza o istnieniu prawa podmiotowego.","Kto określa kierunek działania, może mieć większy wpływ na wynik niż osoba podpisująca końcowy dokument.","Kto może zmienić kryteria wyboru rozwiązania?","統制 意思決定","しゅ どう けん",["人が主導権を持つ。","Hito ga shudōken o motsu.","Człowiek ma decydujący wpływ.","A human takes the lead."]],
["18","価値創出","kachi sōshutsu","tworzenie wartości","value creation","価値 創出","W przypisie 9 wskazuje drugi obok podejmowania decyzji obszar wiodącej roli człowieka. 価値 może mieć wymiar społeczny lub gospodarczy.","Określenie, co liczy się jako korzyść, poprzedza jej pomiar. Wynik obliczenia zależy od przyjętej miary.","Czyj interes odzwierciedla sposób pomiaru korzyści?","共創 主導権","か ち そう しゅつ",["新たな価値創出","aratana kachi sōshutsu","tworzenie nowej wartości","new value creation"]],
["20","役割分担","yakuwari buntan","podział ról","division of roles","役割 分担","役割 oznacza funkcję w danej sytuacji, a 分担 rozdzielenie zadań między uczestników. Na s. 20 mowa o relacji człowieka i AI.","Podział pracy można porównać z rozkładem odpowiedzialności. Nie zawsze pokrywają się one ze sobą.","Czy osoba odpowiedzialna za wynik ma też wpływ na jego powstanie?","協働 判断責任","やく わり ぶん たん",["人とAIの役割分担","hito to ē ai no yakuwari buntan","podział ról między człowiekiem a AI","division of roles between humans and AI"]],
["20","委ねる","yudaneru","powierzać, zdawać się na kogoś","to entrust, to leave to","委ねる","W konstrukcji XにYを委ねる X wskazuje tego, komu powierzamy Y. Forma słownikowa czasownika kończy się na る.","Powierzenie czynności w języku potocznym nie przesądza o prawnej delegacji kompetencji.","Czy organ może powierzyć przygotowanie materiału, zachowując decyzję dla siebie?","委任 思考や判断を委ねる","ゆだ",["判断を人に委ねる。","Handan o hito ni yudaneru.","Pozostawić ocenę człowiekowi.","To leave the judgment to a human."]],
["20","思考や判断を委ねる","shikō ya handan o yudaneru","powierzać myślenie i osąd","to entrust thinking and judgment","思考 や 判断 を 委ねる","W planie po tym fragmencie stoi のではなく. Całość przeciwstawia zdawanie się na AI rozwijaniu własnych zdolności. Cytowanie bez końcówki mogłoby odwrócić sens zalecenia.","Przedmiotem krytyki jest zależność prowadząca do rezygnacji z własnego namysłu. Nie wynika stąd generalny zakaz automatyzacji.","Jak zmienia się sens po dołączeniu のではなく?","委ねる 人的主体性","し こう はん だん ゆだ",["思考や判断を委ねるべきか。","Shikō ya handan o yudaneru beki ka.","Czy należy komuś powierzać myślenie i osąd?","Should we delegate thinking and judgment?"]],
["15","共創","kyōsō","współtworzenie","co-creation","共創","共 wyraża wspólność, a 創 tworzenie. W planie na s. 15 pojawia się forma 共創していく, odnosząca się do dalszego wspólnego tworzenia ekosystemu AI.","Wspólne wypracowanie rozwiązania może obejmować uczestników o bardzo różnym wpływie na jego kształt.","Kto może zaproponować inny cel wspólnego projektu?","協働 共生","きょう そう",["価値を共創する。","Kachi o kyōsō suru.","Współtworzyć wartość.","To co-create value."]],
["J","構成員","kōseiin","członek zbiorowości","member","構成 員","構成 oznacza skład lub tworzenie całości. 員 wskazuje członka zbiorowości. W pkt 9 wytycznych JSAI chodzi o członkostwo w społeczeństwie.","Kategoria członkostwa kieruje uwagę na przynależność do całości. Samo nazwanie kogoś członkiem nie określa katalogu jego uprawnień.","Jakiego rodzaju uczestnictwo ma na myśli autor?","社会の構成員 主体","こう せい いん",["組織の構成員","soshiki no kōseiin","członek organizacji","a member of an organization"]],
["J","社会の構成員","shakai no kōseiin","członek społeczeństwa","member of society","社会 の 構成員","の określa zbiorowość, o którą chodzi. W pkt 9 JSAI omawia warunek, jaki AI musiałaby spełniać, aby stać się takim członkiem.","To warunkowa konstrukcja w kodeksie etycznym organizacji naukowej. Nie jest deklaracją, że systemy AI uzyskały członkostwo lub osobowość prawną.","Jaką różnicę wprowadza słowo „aby” w przekładzie?","構成員 それに準じるもの 法人格","しゃ かい こう せい いん",["社会の構成員となる。","Shakai no kōseiin to naru.","Stać się członkiem społeczeństwa.","To become a member of society."]],
["J","それに準じるもの","sore ni junjiru mono","coś o statusie zbliżonym do wskazanego","something of equivalent standing","それ に 準じる もの","それ odsyła w pkt 9 do członka społeczeństwa. 準じる wyraża potraktowanie przez analogię. もの pozostawia kategorię otwartą.","Ostrożne „byt o zbliżonym statusie” pozwala uniknąć stworzenia pozornej kategorii prawnej „quasi-osoby”.","Do czego odsyła それ w tym zdaniu?","社会の構成員 法主体","じゅん",["構成員またはそれに準じるもの","kōseiin matawa sore ni junjiru mono","członek lub byt o podobnym statusie","a member or its equivalent"]],
["A","主体性","shutaisei","podmiotowość, samodzielna inicjatywa","agency, self-direction","主体 性","性 tworzy nazwę cechy. 主体 wskazuje działającego, 主体性 opisuje jego zdolność do samodzielnego zajęcia stanowiska i działania.","W pedagogice nacisk pada często na inicjatywę, w filozofii na bycie podmiotem. Przekład „podmiotowość prawna” wymagałby dodatkowego uzasadnienia.","Czy w zdaniu chodzi o wykonawcę, czy o sposób jego działania?","主体 人的主体性 自律性","しゅ たい せい",["主体性を発揮する。","Shutaisei o hakki suru.","Wykazać się inicjatywą.","To exercise agency."]],
["A","行為主体","kōi shutai","podmiot działania","agent, actor","行為 主体","行為 wskazuje czyn lub działanie. Pierwszy człon zawęża pytanie o podmiot do tego, komu przypisuje się czyn.","Opis funkcji wykonawcy nie rozstrzyga jeszcze, czy działał z intencją i czy ponosi odpowiedzialność.","Czy da się wskazać innego wykonawcę i innego odpowiedzialnego?","責任主体 道徳的主体","こう い しゅ たい",["行為主体を特定する。","Kōi shutai o tokutei suru.","Ustalić podmiot działania.","To identify the actor."]],
["A","判断主体","handan shutai","podmiot dokonujący osądu","subject of judgment","判断 主体","Rozwinięcie 判断の主体 uwidacznia relację między osądem a jego podmiotem. W zależności od kontekstu 判断 bywa oceną lub rozstrzygnięciem.","Warto odróżnić źródło oceny od podmiotu nadającego jej moc wiążącą.","Kto bada trafność przesłanek przyjętych przez system?","判断力 意思決定主体","はん だん しゅ たい",["判断主体は誰か。","Handan shutai wa dare ka.","Kto dokonuje osądu?","Who exercises judgment?"]],
["A","意思決定主体","ishi kettei shutai","podmiot podejmujący decyzję","decision-maker","意思決定 主体","意思決定 to ustalenie, jak postąpić. Dodanie 主体 przenosi uwagę z czynności na decydenta.","W analizie organizacyjnej może chodzić o osobę, zespół albo organizację. Przy AI określ, czy analizujesz przebieg działania, czy kompetencję prawną.","Kto może skutecznie zmienić wynik przed jego wykonaniem?","判断主体 権限","い し けっ てい しゅ たい",["意思決定主体を明らかにする。","Ishi kettei shutai o akiraka ni suru.","Wyjaśnić, kto podejmuje decyzję.","To clarify who makes the decision."]],
["A","認識主体","ninshiki shutai","podmiot poznający","knowing subject","認識 主体","認識 to poznanie lub rozpoznanie. W epistemologii podmiotowi poznającemu przeciwstawia się przedmiot poznania.","Stwierdzenie, że program rozpoznaje wzorce, nie rozstrzyga, czy posiada wiedzę w sensie filozoficznym.","Jakie kryterium wiedzy przyjmujesz, nazywając system poznającym?","客体 意識","にん しき しゅ たい",["認識主体と客体","ninshiki shutai to kyakutai","podmiot i przedmiot poznania","knowing subject and object"]],
["A","道徳的主体","dōtokuteki shutai","podmiot moralny","moral agent","道徳的 主体","道徳的 ogranicza analizę do porządku moralnego. W tym haśle chodzi o sprawcę, któremu można przypisywać obowiązki moralne.","W ujęciu kantowskim znaczenie ma zdolność kierowania się racją moralną. Zgodność wyniku z nakazem nie dowodzi działania z obowiązku.","Czy system może stosować regułę, nie uznając jej za własną powinność?","自律 人格 行為主体","どう とく てき しゅ たい",["AIは道徳的主体か。","Ē ai wa dōtokuteki shutai ka.","Czy AI jest podmiotem moralnym?","Is AI a moral agent?"]],
["A","法的主体","hōteki shutai","podmiot w sensie prawnym","legal subject","法的 主体","法的 wskazuje perspektywę prawa. Forma jest bliska 法主体. Nie należy wyprowadzać z różnicy budowy wyrazów odrębnych statusów prawnych.","Ustalenie statusu wymaga wskazania konkretnego porządku i norm, które wiążą z nim określone skutki.","Czy tekst przyznaje prawa, czy opisuje wykonawcę zadania?","法主体 権利主体 法人格","ほう てき しゅ たい",["法的主体としての地位","hōteki shutai to shite no chii","status podmiotu prawa","status as a legal subject"]],
["A","権利主体","kenri shutai","podmiot praw, uprawniony","holder of rights","権利 主体","権利 kieruje uwagę na prawa przysługujące podmiotowi. Po polsku często wystarczy „uprawniony”.","Możliwość posiadania prawa i możliwość osobistego wykonania go to odrębne kwestie.","Czy działający w imieniu uprawnionego sam staje się nosicielem jego prawa?","法主体 行為能力","けん り しゅ たい",["権利主体の保護","kenri shutai no hogo","ochrona uprawnionego","protection of the rights holder"]],
["A","責任主体","sekinin shutai","podmiot odpowiedzialny","bearer of responsibility","責任 主体","責任 określa relację odpowiedzialności. Kontekst podpowiada, czy chodzi o odpowiedzialność prawną, moralną czy organizacyjną.","W łańcuchu działań systemu można ustalić wykonawcę technicznego, zanim rozstrzygnie się problem odpowiedzialności.","Na jakiej podstawie przypisujemy konkretnemu uczestnikowi skutki działania?","判断責任 行為主体","せき にん しゅ たい",["責任主体を問う。","Sekinin shutai o tou.","Pytać, kto ponosi odpowiedzialność.","To ask who bears responsibility."]],
["A","自律的主体","jiritsuteki shutai","podmiot autonomiczny","autonomous agent","自律的 主体","自律的 określa samodzielność podmiotu. W technice chodzi często o samodzielną realizację celu, a w etyce o źródło wiążących zasad.","To samo słowo może przesuwać dyskusję od mechanizmu sterowania do samostanowienia moralnego.","Czy podmiot wybiera tylko środki, czy również zasady działania?","自律 自律性 道徳的主体","じ りつ てき しゅ たい",["自律的主体として行動する。","Jiritsuteki shutai to shite kōdō suru.","Działać jako autonomiczny podmiot.","To act as an autonomous agent."]],
["A","客体","kyakutai","przedmiot poznania lub działania","object","客体","Termin relacyjny zestawiany z 主体. 客 w tym złożeniu nie znaczy po prostu „klient”.","Ta sama technologia może być przedmiotem badania i wykonawcą zadania w dwóch odmiennych opisach.","Względem jakiej czynności coś jest przedmiotem?","主体 認識主体","きゃく たい",["認識の客体","ninshiki no kyakutai","przedmiot poznania","object of cognition"]],
["A","人格","jinkaku","osobowość, status osoby","personality, personhood","人格","W mowie codziennej może dotyczyć charakteru. W filozofii i prawie kontekst może kierować ku godności lub statusowi osoby.","Spójny styl wypowiedzi chatbota może sprawiać wrażenie osobowości. Pytanie o status moralny wymaga dodatkowego kryterium.","Czy w tekście chodzi o cechy charakteru, czy o status osoby?","法人格 道徳的主体","じん かく",["人格を尊重する。","Jinkaku o sonchō suru.","Szanować osobowość człowieka.","To respect a person’s individuality."]],
["A","法人格","hōjinkaku","osobowość prawna","legal personality","法 人格","W analizie znaczenia zestaw 法 z 人格. Przy przekładzie trzeba ustalić, o jakiej kategorii podmiotów i skutkach prawnych mowa.","Przyznanie statusu prawnego jest kwestią konstrukcji prawnej. Nie wynika automatycznie z obecności lub braku świadomości.","Która norma uzasadnia przypisanie statusu?","法主体 人格 行為能力","ほう じん かく",["法人格を認める。","Hōjinkaku o mitomeru.","Uznać osobowość prawną.","To recognize legal personality."]],
["A","自我","jiga","jaźń, ego","ego, self","自我","我 wskazuje „ja”. Termin występuje w filozofii i psychologii. Nie jest prostym synonimem nazwy działającego 主体.","Użycie przez model zaimka „ja” może być własnością wypowiedzi. Pytanie o istnienie jaźni dotyczy czegoś więcej.","Czy ciągłość narracji wystarcza do ustalenia tożsamości podmiotu?","無我 意識","じ が",["自我の形成","jiga no keisei","kształtowanie się jaźni","formation of the self"]],
["A","意識","ishiki","świadomość","consciousness, awareness","意識","W języku codziennym także zdawanie sobie z czegoś sprawy lub uwaga skierowana na problem. W filozofii może chodzić o subiektywne doświadczenie.","Rozpoznanie informacji o własnym stanie i doświadczanie tego stanu to różne kryteria badawcze.","Co miałby wykazać test świadomości systemu?","認識主体 自我","い しき",["AIに意識はあるか。","Ē ai ni ishiki wa aru ka.","Czy AI ma świadomość?","Is AI conscious?"]],
["A","意志","ishi","wola, determinacja","will, volition","意志","Wymawia się tak samo jak 意思. Zapis 志 uwydatnia ukierunkowanie i wolę realizacji zamiaru. Granice użycia obu form częściowo się pokrywają.","Wytrwałość programu w realizacji zadania może wynikać z reguł działania. Do przypisania mu woli potrzebna byłaby dodatkowa argumentacja.","Który zapis występuje w słowie 意思決定?","意思 自律","い し",["自由意志","jiyū ishi","wolna wola","free will"]],
["A","意思","ishi","zamiar, wola w kontekście decyzji","intention, intent","意思","To zapis występujący w 意思決定 i w prawniczym 意思表示, czyli oświadczeniu woli. Odczyt nie rozróżnia go od 意志.","Przekład „wola” może dotyczyć prawnego przypisania treści oświadczenia albo psychologii działania. Sprawdź rodzaj tekstu.","Czy tłumaczenie odtwarza sens oświadczenia, czy opisuje motywację?","意志 意思決定","い し",["意思表示","ishi hyōji","oświadczenie woli","manifestation of intent"]],
["A","自律","jiritsu","autonomia, samokierowanie","autonomy, self-governance","自律","律 odsyła do reguły lub dyscypliny. Podobnie brzmiące 自立 dotyczy przede wszystkim samodzielności i niezależności od pomocy.","W ujęciu kantowskim autonomia jest samoprawodawstwem woli. W automatyce dotyczy zdolności samodzielnego sterowania działaniem.","Czy brak ludzkiej interwencji wystarcza do przypisania autonomii moralnej?","自律性 自律的主体","じ りつ",["意志の自律","ishi no jiritsu","autonomia woli","autonomy of the will"]],
["A","行為能力","kōi nōryoku","zdolność do czynności prawnych","capacity to perform juridical acts","行為 能力","W japońskim prawie cywilnym oznacza kompetencję do samodzielnego dokonywania czynności prawnych. Przekład dosłowny „zdolność działania” gubi techniczne znaczenie.","Automatyczne wysłanie oświadczenia i samodzielna zdolność do kształtowania stosunku prawnego to różne pytania.","Czy techniczny nadawca wiadomości dokonuje czynności we własnym imieniu?","権利主体 法人格","こう い のう りょく",["行為能力の制限","kōi nōryoku no seigen","ograniczenie zdolności do czynności prawnych","restriction of legal capacity to act"]],
["R","人間","ningen","człowiek, istota ludzka","human being","人間","Współcześnie podstawowe znaczenie to człowiek. W historii słowa ważne jest też znaczenie świata ludzi. Sam znak 間 nie przesądza przekładu całego złożenia.","Watsuji wykorzystuje napięcie między jednostkowym i społecznym wymiarem człowieka. Jest to interpretacja filozoficzna.","Gdzie kończy się znaczenie słownikowe, a zaczyna interpretacja Watsujiego?","間柄 人間中心 人間の判断","にん げん",["人間の尊厳","ningen no songen","godność człowieka","human dignity"]],
["R","間","ma","odstęp, pauza, przestrzeń pomiędzy","interval, pause","間","Samodzielne ま może oznaczać odstęp czasowy lub przestrzenny. Porównaj あいだ w 間柄 oraz げん w 人間.","Przerwa między odpowiedziami może mieć znaczenie w rozmowie. Nie każda pauza stanowi jednak dowód namysłu.","Jak zmienia się odczyt tego znaku w złożeniach?","人間 間柄","ま",["間を置く。","Ma o oku.","Zrobić pauzę.","To pause."]],
["R","和","wa","harmonia, zgoda","harmony, concord","和","W kontekście relacji oznacza zgodę. W innych złożeniach może odnosić się do Japonii lub sumy matematycznej.","Pojęcie harmonii może służyć analizie współdziałania. Nie jest podstawą do przypisywania jednolitej postawy wszystkim mieszkańcom Japonii.","Czy zgoda grupy dopuszcza wyrażanie sprzeciwu?","調和 共生","わ",["和を大切にする。","Wa o taisetsu ni suru.","Cenić zgodę.","To value harmony."]],
["R","共生","kyōsei","współżycie, symbioza","symbiosis, living together","共生","共 to wspólnie, 生 wiąże się z życiem. Użycie biologiczne i społeczne może wymagać innego przekładu.","W odniesieniu do AI metafora współżycia otwiera pytanie o relacje i wzajemne dostosowanie. Nie ustanawia statusu osoby.","Co wnosi przekład „symbioza”, czego nie ma w neutralnym „współistnieniu”?","共存 協働","きょう せい",["AIとの共生","ē ai to no kyōsei","współżycie z AI","living together with AI"]],
["R","共存","kyōzon","współistnienie","coexistence","共存","Spotyka się również odczyt きょうそん. Słowo pozwala mówić o wspólnym istnieniu bez przesądzania współpracy.","Ludzie i systemy mogą współistnieć w jednej instytucji bez wzajemnego uznania za równorzędnych uczestników.","Czy współistnienie wymaga wspólnego celu?","共生 協働","きょう ぞん",["人間とAIの共存","ningen to ē ai no kyōzon","współistnienie ludzi i AI","coexistence of humans and AI"]],
["R","調和","chōwa","harmonia, uzgodnienie","harmony, reconciliation","調和","Słowo może opisywać zgodność elementów lub dążenie do ich pogodzenia. W debacie regulacyjnej bywa mowa o godzeniu celów.","Użycie słowa „harmonia” nie wyjaśnia jeszcze, co zrobić w razie realnego konfliktu wartości.","Który mechanizm rozstrzyga konflikt, gdy wartości nie da się pogodzić?","和 共存","ちょう わ",["安全と自由の調和","anzen to jiyū no chōwa","godzenie bezpieczeństwa i wolności","balancing safety and freedom"]],
["R","人間中心","ningen chūshin","podejście zorientowane na człowieka","human-centred approach","人間 中心","中心 oznacza centrum. Jako określenie rzeczownika zwrot łączy się często z の. W dokumentach AI dotyczy miejsca człowieka w projektowaniu i wykorzystywaniu technologii.","W analizie porównawczej sprawdź, czy pod hasłem tym kryją się konkretne uprawnienia, procedury czy ogólny cel polityki.","Kto i w jakim momencie może skutecznie zakwestionować wynik?","人的主体性 人間の介入","にん げん ちゅう しん",["人間中心のAI","ningen chūshin no ē ai","AI zorientowana na człowieka","human-centred AI"]],
["18","直接関与","chokusetsu kan’yo","bezpośredni udział człowieka","direct involvement · human in the loop","直接 関与","W przypisie 9 jest to bezpośrednia ingerencja w przebieg realizacji zadania. Angielska nazwa modelu dotyczy całej konstrukcji, a sam zwrot japoński oznacza bezpośredni udział.","Ocena roli człowieka wymaga ustalenia, przy jakich operacjach rzeczywiście uczestniczy.","Czy potrzebna jest jego zgoda przed wykonaniem kroku?","関与 人間の介入 全体設計や監視","ちょく せつ かん よ",["人が直接関与する。","Hito ga chokusetsu kan’yo suru.","Człowiek uczestniczy bezpośrednio.","A human is directly involved."]],
["18","全体設計や監視","zentai sekkei ya kanshi","projektowanie całości i monitorowanie","overall design and monitoring · human on the loop","全体設計 や 監視","W przypisie 9 człowiek projektuje i obserwuje przebieg pracy, a wykonanie samego zadania pozostawia AI. Angielska nazwa wskazuje model nadzoru.","Kontrola procesu może być ciągła, choć człowiek nie zatwierdza każdego wyniku osobno.","Co powinno uruchomić interwencję nadzorcy?","全体設計 監視 直接関与 主導権を握る","ぜん たい せっ けい かん し",["人が全体設計や監視を担う。","Hito ga zentai sekkei ya kanshi o ninau.","Człowiek projektuje i monitoruje proces.","A human designs and monitors the process."]],
["18","主導権を握る","shudōken o nigiru","zachowywać inicjatywę, mieć decydujący wpływ","to take the lead · human in the lead","主導権 を 握る","握る dosłownie znaczy chwytać. W przypisie 9 człowiek zachowuje wiodącą rolę w podejmowaniu decyzji i tworzeniu wartości. Angielska nazwa określa cały model.","Inicjatywa dotyczy wyznaczania kierunku działania, nawet jeśli techniczna realizacja jest zautomatyzowana.","Kto może zmienić kryteria oceny celu?","主導権 統制 直接関与 全体設計や監視","しゅ どう けん にぎ",["人が主導権を握る。","Hito ga shudōken o nigiru.","Człowiek zachowuje inicjatywę.","A human retains the lead."]]
];
const recorded=new Set(['けってい','りっしょう',...terms.flatMap(t=>[t.hira,...segments(t).map(s=>s.kana)]),...Object.values(kanjiSounds).flatMap(s=>s.on.concat(s.kun))].filter(Boolean).map(soundKey));
const halt=stopSound;
let utterance;
stopSound=function(){
 if(utterance){utterance=null;window.speechSynthesis.cancel()}
 halt();
};
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-sound]');
 if(!b||recorded.has(b.dataset.sound))return;
 event.stopImmediatePropagation();
 stopSound();
 const status=$('audioStatus');
 status.textContent='';
 function warn(){stopSound();status.textContent='Do tego odsłuchu potrzebny jest japoński głos systemowy (ja-JP).'}
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return warn();
 const u=new SpeechSynthesisUtterance(String.fromCodePoint(...b.dataset.sound.split('-').map(x=>parseInt(x,16))));
 u.lang='ja-JP';u.rate=.86;
 const voice=window.speechSynthesis.getVoices().find(v=>/^ja(-|_|$)/i.test(v.lang));
 if(voice)u.voice=voice;
 currentButton=b;b.classList.add('playing');utterance=u;
 u.onend=()=>{if(u===utterance){utterance=null;halt()}};
 u.onerror=()=>{if(u===utterance)warn()};
 window.speechSynthesis.speak(u);
},true);
for(const line of `基 キ もと podstawa
本 ホン もと podstawa, źródło
計 ケイ はか.る planować, mierzyć
画 カク,ガ - plan, obraz
組 ソ く.む grupa, zestawiać
織 ショク お.る tkać, splatać
社 シャ やしろ wspólnota, instytucja
会 カイ あ.う spotkanie, stowarzyszenie
実 ジツ み rzeczywistość, owoc
行 コウ,ギョウ い.く,おこな.う wykonywać, iść
担 タン にな.う ponosić, brać na siebie
型 ケイ かた typ, forma
協 キョウ - współpraca
働 ドウ はたら.く pracować
力 リョク,リキ ちから siła, zdolność
課 カ - zadanie, lekcja
題 ダイ - temat, problem
設 セツ もう.ける ustanawiać
批 ヒ - krytyka, ocena
考 コウ かんが.える rozważać
非 ヒ - przeczenie, odmienność
認 ニン みと.める rozpoznać, uznać
己 コ おのれ własne ja
価 カ あたい wartość
値 チ ね,あたい wartość, cena
感 カン - uczucie, odczucie
視 シ み.る patrzeć, obserwować
全 ゼン すべ.て całość
統 トウ す.べる scalać, kierować
制 セイ - regulować, kontrolować
導 ドウ みちび.く prowadzić
創 ソウ つく.る tworzyć
出 シュツ で.る,だ.す wydobywać, wychodzić
役 ヤク,エキ - rola, funkcja
割 カツ わ.る,わり dzielić, część
分 ブン,フン わ.ける dzielić
共 キョウ とも wspólnie
構 コウ かま.える konstruować
成 セイ な.る stawać się, tworzyć
員 イン - członek
準 ジュン - kryterium, odniesienie
為 イ ため,な.す czynić, cel
識 シキ - rozpoznanie
道 ドウ みち droga, zasada
徳 トク - cnota
客 キャク,カク - gość, strona przedmiotowa
格 カク - status, charakter
志 シ こころざし wola, dążenie
和 ワ やわ.らぐ zgoda, harmonia
生 セイ,ショウ い.きる,う.まれる życie
存 ゾン,ソン - istnieć
調 チョウ しら.べる,ととの.える badać, dostrajać
中 チュウ なか środek
心 シン こころ serce, umysł
直 チョク,ジキ なお.す bezpośrednio, prosto
接 セツ - stykać, łączyć
握 アク にぎ.る trzymać, chwytać`.split('\n')){
 const [c,on,kun,...words]=line.split(' ');
 kanjiSounds[c]={on:on.split(','),kun:kun==='-'?[]:kun.split(',')};
 glosses[c]=words.join(' ');
}
const chunks=new Map(terms.map(t=>[t.jp,[t.jp,t.hira,t.pl]]));
for(const line of `人工知能 じんこうちのう sztuczna inteligencja
基本 きほん podstawowy
計画 けいかく plan
意思決定 いしけってい podejmowanie decyzji
と と i, z
や や i inne, między innymi
の の łączy określenie z rzeczownikiem
を を wskazuje dopełnienie
に に wskazuje odniesienie
主体 しゅたい podmiot
型 がた typ, model
エージェント えーじぇんと agent
AI えーあい sztuczna inteligencja
的 てき tworzy określenie cechy
性 せい cecha, właściwość
人的 じんてき ludzki
判断 はんだん ocena, osąd
責任 せきにん odpowiedzialność
果たす はたす wypełniać
人 ひと człowiek
力 りょく zdolność
課題 かだい zadanie, problem
設定 せってい określenie
能力 のうりょく zdolność
批判的 ひはんてき krytyczny
思考 しこう myślenie
非 ひ przedrostek przeczący
認知 にんち poznanie
自己 じこ własne ja
価値 かち wartość
感 かん poczucie
全体 ぜんたい całość
設計 せっけい projektowanie
主導 しゅどう przewodzenie
権 けん uprawnienie, władza
創出 そうしゅつ tworzenie
役割 やくわり rola
分担 ぶんたん podział zadań
共 きょう wspólnie
創 そう tworzyć
構成 こうせい skład
員 いん członek
それ それ to
準じる じゅんじる odpowiadać czemuś, wzorować się
もの もの rzecz, byt
行為 こうい działanie
認識 にんしき poznanie
道徳的 どうとくてき moralny
法的 ほうてき prawny
権利 けんり prawo, uprawnienie
法 ほう prawo
生 せい życie
存 ぞん istnienie
中心 ちゅうしん centrum
直接 ちょくせつ bezpośredni
関与 かんよ udział
握る にぎる chwytać`.split('\n')){
 const [jp,kana,...words]=line.split(' ');
 chunks.set(jp,[jp,kana,words.join(' ')]);
}
for(const label of ['Plan AI 2026','Podmiot i sprawczość','Relacje i wspólnota','Etyka JSAI']){
 $('category').add(new Option(label,groups.length));groups.push(label);
}
for(const page of [2,15,18,20])studySources['plan'+page]=['Japoński plan AI · 14.07.2026 · s. '+page,'https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_20260714.pdf#page='+(page+1)];
studySources.ethics9=['Wytyczne etyczne JSAI · pkt 9','https://www.ai-gakkai.or.jp/ai-elsi/archives/514'];
const additions=new Map();
for(const [page,jp,roma,pl,en,parts,note,discussion,question,also,sounds,example] of rows){
 const group=({A:5,R:6,J:7})[page]||4;
 const readings=sounds.split(' ');
 const hira=asHiragana(jp.replace(/\p{Script=Han}/gu,()=>readings.shift()).replaceAll('AI','えーあい'));
 wordReadings.set(jp,sounds);
 chunks.set(jp,[jp,hira,pl]);
 const t={jp,roma,pl,note,group,hira,kata:katakana(hira),kanji:[...new Set(jp.match(/\p{Script=Han}/gu)||[])]};
 terms.push(t);
 const refs=group===4?['plan'+page]:group===7?['ethics9']:group===6?['watsuji','ningen']:['人格','法人格','行為能力','法的主体','権利主体'].includes(jp)?['civilEN']:jp==='自我'?['mugaJP']:['道徳的主体','自律','自律的主体','意志'].includes(jp)?['kant']:['subject'];
 studies[jp]={title:[groups[group],note,discussion,question].join(' '),refs};
 meanings[jp]={en,examples:[example]};
 additions.set(jp,{parts,discussion,question,also:also.split(' '),refs});
}
for(const [jp,d] of additions)language[jp]={parts:d.parts.split(' ').map(k=>chunks.get(k))};
const cross={
 '主体':['組織や社会の意思決定と実行を担える主体','人的主体性','行為主体','責任主体','道徳的主体'],
 '法主体':['法的主体','権利主体','法人格','行為能力'],
 '判断':['判断力','判断主体','判断責任'],
 '人間の判断':['人的主体性','思考や判断を委ねる','判断責任を果たす'],
 '意思決定':['意思決定と実行','意思決定主体','意思','意志'],
 '自律性':['自律','自律的主体','主体性'],
 'AIエージェント':['エージェント型AI','担える','意思決定と実行'],
 '人工知能':['人工知能基本計画','人とAIの協働','社会の構成員'],
 '責任':['責任主体','判断責任','判断責任を果たす'],
 '説明責任':['アカウンタビリティ','人的主体性'],
 '間柄':['人間','間','和','共生'],
 '無我':['自我','意識','人格'],
 '関与':['直接関与','全体設計や監視','主導権を握る'],
 '監督':['監視','統制','主導権'],
 '委任':['委ねる','役割分担']
};
const buttons=names=>'<div class="links">'+names.map(jp=>'<button type="button" class="related" data-related="'+jp+'"><span lang="ja">'+jp+'</span><span>'+chunks.get(jp)[2]+'</span></button>').join('')+'</div>';
const original=entryBody;
entryBody=function(t){
 const jp=t.jp,d=additions.get(jp);
 if(!d){
  let html=original(t);
  if(cross[jp])html=html.replace('<h3>Porównaj pojęcia</h3>','<h3>Porównaj pojęcia</h3>'+buttons(cross[jp]));
  if(jp==='主体')html=html.replace('<div class="study-nav"','<section class="context"><h3>Jak czytać plan AI z 2026 roku?</h3><p>'+japaneseText('Na s. 2 主体 opisuje rolę, jaką AI może pełnić przy podejmowaniu i wykonywaniu decyzji. Na s. 18 人的主体性 dotyczy sprawczości człowieka. Oba fragmenty można czytać łącznie bez przypisywania AI osobowości prawnej.')+'</p><div class="further">'+sourceLinks(['plan2','plan18'])+'</div>'+buttons(cross[jp].slice(0,2))+'</section><div class="study-nav"');
  return html;
 }
 const m=meanings[jp], [ja,rom,pl,en]=m.examples[0];
 return `<div class="detail"><h2>${t.pl}</h2>${readings(t)}
 <section class="scope"><div class="scope-label">${t.group===4?'Słownictwo planu AI · 2026':t.group===7?'Słownictwo wytycznych JSAI':'Pojęcie uzupełniające'}</div>
 <div class="en-gloss"><b>EN</b> <span lang="en">${m.en}</span></div>
 <p>${japaneseText(t.note)}</p><div class="further"><strong>${[4,7].includes(t.group)?'Tekst źródłowy':'Lektura kontekstowa'}</strong>${sourceLinks(d.refs)}</div></section>
 <section class="language"><h3>Budowa wyrażenia</h3><dl class="word-parts">${language[jp].parts.map(([k,h,g])=>'<div><dt><span lang="ja">'+k+'</span> <small lang="ja">'+h+'</small></dt><dd>'+g+'</dd></div>').join('')}</dl>
 <section class="reflection"><span>Interpretacja i pytanie do dyskusji</span><h4>${japaneseText(d.question)}</h4><p>${japaneseText(d.discussion)}</p></section></section>
 <section class="usage"><h3>Przykład autorski</h3><p class="sentence" lang="ja">${ja}</p><p class="transcription"><span lang="ja-Latn">${rom}</span></p><p class="translation">${pl}</p><p lang="en">${en}</p></section>
 ${t.kanji.length?'<section class="kanji-block"><h3>Znaki i wymowa</h3><div class="chips">'+charBreakdown(t)+'</div></section>':''}
 <section><h3>Porównaj pojęcia</h3>${buttons(d.also)}</section></div>`;
};
const oldBreakdown=charBreakdown;
charBreakdown=function(t){
 let html=oldBreakdown(t);
 for(const [kana,c,word,pron,short] of [['じっ','実','実行','じっこう','jik-'],['せっ','設',...(t.jp.includes('設定')?['設定','せってい','set-']:['設計','せっけい','sek-'])]]){
 if(t.jp.includes(word))html=html.replaceAll(romanizeReading(kana)+'<small>',short+'<small>').replaceAll(listen(kana,'Odsłuchaj '+c+' jako '+kana,true),listen(pron,'Posłuchaj w '+word));
 }
 return html;
};
const baseSlug=termSlug;
termSlug=t=>t.jp==='意志'?'ishi-wola':t.jp==='意思'?'ishi-zamiar':baseSlug(t);
const baseKey=key;
key=s=>baseKey(s.normalize('NFKC'));
try{for(const jp of JSON.parse(localStorage.getItem(storageKey)||'[]'))if(additions.has(jp))learned.add(jp)}catch{}
selected=terms.find(t=>termSlug(t)===initialSlug)||terms[0];
deck=[];
filter();
switchTab(location.hash.slice(1));
})();