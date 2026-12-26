// Original Polish commentary. The AI scenarios and discussion prompts are hypothetical.
const studySources = {
  "morisato": [
    "Takeshi Morisato · Between being and emptiness (Aeon, 2026)",
    "https://aeon.co/essays/the-japanese-ethics-of-ningen-dethrones-the-western-self"
  ],
  "watsujiBook": [
    "Watsuji · 人間の学としての倫理学 (katalog NDL)",
    "https://ndlsearch.ndl.go.jp/books/R100000039-I1039316"
  ],
  "nishida": [
    "Stanford · Nishida Kitarō",
    "https://plato.stanford.edu/entries/nishida-kitaro/"
  ],
  "practical": [
    "Stanford · Rozum praktyczny",
    "https://plato.stanford.edu/entries/practical-reason/"
  ],
  "collective": [
    "Stanford · Intencjonalność zbiorowa",
    "https://plato.stanford.edu/entries/collective-intentionality/"
  ],
  "shared": [
    "Stanford · Wspólne działanie",
    "https://plato.stanford.edu/entries/shared-agency/"
  ],
  "computing": [
    "Stanford · Odpowiedzialność moralna w informatyce",
    "https://plato.stanford.edu/entries/computing-responsibility/"
  ],
  "speech": [
    "Stanford · Akty mowy",
    "https://plato.stanford.edu/entries/speech-acts/"
  ],
  "institutions": [
    "Stanford · Instytucje społeczne",
    "https://plato.stanford.edu/entries/social-institutions/"
  ],
  "socialKnowledge": [
    "Stanford · Epistemologia społeczna",
    "https://plato.stanford.edu/entries/epistemology-social/"
  ],
  "doing": [
    "Stanford · Działanie i dopuszczenie do szkody",
    "https://plato.stanford.edu/entries/doing-allowing/"
  ],
  "trust": [
    "Stanford · Zaufanie",
    "https://plato.stanford.edu/entries/trust/"
  ],
  "hohfeld": [
    "Stanford · Prawa i relacje Hohfelda",
    "https://plato.stanford.edu/entries/rights/"
  ],
  "aiEthics": [
    "Stanford · Etyka AI i robotyki",
    "https://plato.stanford.edu/entries/ethics-ai/"
  ],
  "obligation": [
    "Stanford · Obowiązek prawny",
    "https://plato.stanford.edu/entries/legal-obligation/"
  ],
  "privacy": [
    "Stanford · Prywatność",
    "https://plato.stanford.edu/entries/privacy/"
  ],
  "relational": [
    "Stanford · Autonomia relacyjna",
    "https://plato.stanford.edu/entries/feminism-autonomy/"
  ],
  "respect": [
    "Stanford · Szacunek",
    "https://plato.stanford.edu/entries/respect/"
  ],
  "legalEvidence": [
    "Stanford · Pojęcie dowodu w prawie",
    "https://plato.stanford.edu/entries/evidence-legal/"
  ],
  "distributive": [
    "Stanford · Sprawiedliwość dystrybutywna",
    "https://plato.stanford.edu/entries/justice-distributive/"
  ],
  "groupResp": [
    "Stanford · Odpowiedzialność zbiorowa",
    "https://plato.stanford.edu/entries/collective-responsibility/"
  ],
  "tortTheory": [
    "Stanford · Teorie odpowiedzialności deliktowej",
    "https://plato.stanford.edu/entries/tort-theories/"
  ],
  "luck": [
    "Stanford · Traf moralny",
    "https://plato.stanford.edu/entries/moral-luck/"
  ],
  "lawCause": [
    "Stanford · Przyczynowość w prawie",
    "https://plato.stanford.edu/entries/causation-law/"
  ],
  "confucian": [
    "Stanford · Konfucjanizm japoński",
    "https://plato.stanford.edu/entries/japanese-confucian/"
  ],
  "zen": [
    "Stanford · Filozofia zen",
    "https://plato.stanford.edu/entries/japanese-zen/"
  ]
};
const studies = {
  "判断": {
    "title": "Od doświadczenia do sądu",
    "text": [
      "Gdy na próbie orkiestry słyszysz obcy dźwięk, możesz kolejno powiedzieć „coś zabrzmiało”, „to altówka” i „altowiolistka weszła za wcześnie”. Dopiero ostatnia wypowiedź odwołuje się do tego, jak miał przebiegać utwór. Każdy z tych sądów możesz odwołać z innego powodu.",
      "Nishida Kitarō w swojej wczesnej filozofii nazywa 純粋経験 (junsui keiken) doświadczeniem czystym. Zanim wyodrębnię siebie jako słuchacza i dźwięk jako przedmiot, trwa słyszenie. Samo sądzenie również mogę później uczynić przedmiotem namysłu. To pozwala dostrzec, ile kroków ukrywa przekład 判断 jako gotowego „wyniku oceny”."
    ],
    "example": "Program zaznacza wejście altówki 80 milisekund przed uderzeniem metronomu. Dopiero dyrygentka przypomina, że poprosiła o wyprzedzenie pulsu. Wskazanie czasu pozostaje prawdziwe, a ocena wykonania zmienia znak.",
    "questions": [
      "Kto ustalił kryterium poprawnego wejścia?",
      "Co mierzy zapis czasu, a czego dowiadujemy się dopiero na próbie?",
      "Czy wykonawczyni może przypomnieć oceniającemu o wspólnym ustaleniu?"
    ],
    "refs": [
      "nishida",
      "practical",
      "handan"
    ]
  },
  "人間の判断": {
    "title": "W jakim sensie osąd powstaje między ludźmi?",
    "text": [
      "Takeshi Morisato w eseju „Between being and emptiness” odczytuje etykę Watsujiego Tetsurō przez pojęcie 人間存在 (ningen sonzai), ludzkiego istnienia. Każdy z nas mówi we własnym imieniu, choć słowa, którymi to robi, przejął od innych. Podobnie jest z osądem. Mogę wydać go sam, korzystając z miar, których sens poznałem we wspólnym życiu.",
      "W 人間 (ningen) spotykają się „człowiek” i „świat ludzi”. Watsuji wykorzystuje tę wieloznaczność, by opisać napięcie między jednostką a wspólnotą. Gdy mówię „sprzeciwiam się”, występuję we własnym imieniu. Sens mojego sprzeciwu zależy jednak od tego, do kogo mówię, o co się spieramy i co między nami wcześniej ustalono. Relacja może się wyrazić również w odmowie.",
      "W tej interpretacji 間 (aida) wskazuje na zmienne relacje, w których uczymy się być dla kogoś rozmówcą, opiekunem czy świadkiem. Obejmują one również język, historię i przyrodę. Rzeka może być dla hydrologa przedmiotem pomiarów, dla mieszkańców drogą do pracy, a dla obu stron powodem do wspólnego działania. To, co się między nimi wydarzy, może zmienić sposób, w jaki każde z nich rozumie rzekę i własną rolę.",
      "Morisato ilustruje buddyjską ideę pustki relacją autora i czytelnika. Autor próbuje przewidzieć, czego odbiorca może nie zrozumieć. Czytelnik na chwilę zawiesza własne założenia, żeby cudze słowa mogły go zaskoczyć. W obu czynnościach chodzi o gotowość do zmiany własnego stanowiska. Odrębność rozmówców jest tu równie ważna jak więź między nimi."
    ],
    "example": "System wyznacza miejsce odbudowy mostu po powodzi. Inżynierka zatwierdza najkrótszą trasę. Mieszkańcy wyjaśniają, że zimą dojście do niej jest nieprzejezdne dla wózków. Jeżeli mogą wpłynąć na samo rozumienie „dostępności”, ich głos współtworzy kryterium osądu. Można teraz zapytać, czy procedura, w której człowiek jedynie podpisuje wynik, zachowałaby tę możliwość.",
    "questions": [
      "Kto może zmienić cel optymalizacji, a kto tylko zatwierdza trasę?",
      "Jaką wiedzę o terenie wnosi codzienne korzystanie z przeprawy?",
      "Czy autor decyzji potrafi wskazać, co zmienił po wysłuchaniu mieszkańców?"
    ],
    "refs": [
      "morisato",
      "watsuji",
      "ningenRinri",
      "watsujiBook"
    ]
  },
  "意思決定": {
    "title": "Czy komisja może chcieć czegoś, czego nie chce żaden jej członek?",
    "text": [
      "意思 (ishi) w opisie jednostki przywołuje zamiar. W wyrażeniu 組織の意思決定 (soshiki no ishi kettei), czyli „podejmowanie decyzji w organizacji”, ten sam wyraz kieruje uwagę na procedurę, dzięki której wielość stanowisk przybiera postać jednego rozstrzygnięcia.",
      "W filozofii intencjonalności zbiorowej ważna jest różnica między zbieżnością prywatnych preferencji a wspólnym zobowiązaniem. Każdy muzyk może osobno chcieć zagrać w piątek. Dopiero po uzgodnieniu koncertu pozostali mogą oczekiwać, że przyjdzie na próbę albo uprzedzi o zmianie planów."
    ],
    "example": "Asystent AI streszcza trzy propozycje komisji jako „zgodę na wariant B”. Każdy członek wymienił go jako dopuszczalny pod innym warunkiem. Po usunięciu warunków tekst sugeruje jednomyślność. W protokole warto więc zachować także to, co każda osoba uważała za warunek poparcia.",
    "questions": [
      "Kto może wypowiadać się w imieniu komisji?",
      "Jak odróżnić wspólny wybór od podobieństwa wypowiedzi?",
      "Czy członek komisji może sprostować przypisane mu poparcie?"
    ],
    "refs": [
      "collective",
      "shared",
      "意思"
    ]
  },
  "自動化": {
    "title": "Dokąd przenosi się praca po automatyzacji?",
    "text": [
      "Wyrażenie 手間を省く (tema o habuku) znaczy „oszczędzić sobie pracy”. W 手間 mieszczą się czas i wysiłek potrzebne, by coś zrobić. Kiedy obok 自動化 pojawia się obietnica oszczędności, pozostaje pytanie, czyj czas został policzony.",
      "Z perspektywy etyki techniki można opisać tę samą zmianę na poziomie pojedynczej czynności i na poziomie organizacji pracy. Czynność może zniknąć z biurka jednego pracownika, ponieważ ktoś wcześniej ustalił regułę, a ktoś inny później zajmuje się wyjątkami. Inaczej wypada wtedy bilans wygody i odpowiedzialności."
    ],
    "example": "Galeria automatyzuje opisy zdjęć. Kurator oszczędza godzinę, ale niewidomy zwiedzający musi wielokrotnie zgłaszać błędy nazwisk. Sprawdź, co stałoby się z oceną wdrożenia po doliczeniu czasu potrzebnego na sprostowania.",
    "questions": [
      "Kto określił, kiedy opis jest gotowy do publikacji?",
      "Jak policzono czas sprawdzania i poprawiania opisów?",
      "Czy osoby korzystające z opisów mają wpływ na kolejność poprawek?"
    ],
    "refs": [
      "computing",
      "autoOECD"
    ]
  },
  "自動化された意思決定": {
    "title": "Kiedy przewidywanie staje się rozstrzygnięciem?",
    "text": [
      "予測 (yosoku) jest przewidywaniem. 意思決定 (ishi kettei) dotyczy wyboru. Zdanie „prawdopodobnie nie przyjedzie” może uzasadniać telefon do podróżnej. Dopiero przyjęta przez przewoźnika reguła sprawia, że taka prognoza może posłużyć do zwolnienia jej miejsca.",
      "Filozofia instytucji pozwala zapytać, skąd wynik obliczenia czerpie moc zmiany sytuacji człowieka. Odpowiedzi szukamy w organizacji, która wiąże z nim określone działanie. Dwa identyczne modele mogą więc uczestniczyć w dwóch zupełnie różnych sposobach podejmowania decyzji."
    ],
    "example": "Pierwszy przewoźnik wysyła przypomnienie. Drugi automatycznie oddaje miejsce osobie z listy rezerwowej. Porównując oba rozwiązania, zaznacz chwilę, w której pasażerka traci możliwość zajęcia miejsca. Pozwala to odróżnić błąd prognozy od oceny polityki przewoźnika.",
    "questions": [
      "Kto połączył wynik modelu ze zwolnieniem miejsca?",
      "Czy wysoka trafność prognoz uzasadnia akurat takie działanie?",
      "Czy podróżna zdąży potwierdzić przyjazd, zanim miejsce przepadnie?"
    ],
    "refs": [
      "speech",
      "institutions",
      "gdprEN"
    ]
  },
  "関与": {
    "title": "Uczestnik, którego głos niczego nie zmienia",
    "text": [
      "関与 (kan’yo) można wykazać listą obecności. W zwrocie 意見を反映する (iken o han’ei suru), czyli „uwzględnić czyjąś opinię”, stawka jest wyższa. Trzeba pokazać, w jakim sensie wypowiedź znalazła odbicie w działaniu.",
      "Filozofia wspólnego działania bada, jak plany uczestników zazębiają się ze sobą. Przydatnym sprawdzianem będzie tu pytanie o możliwy sprzeciw. Gdyby jedna osoba przedstawiła istotny kontrargument, jaki element planu pozostałych mógłby ulec zmianie? Udział może być autentyczny również wtedy, gdy ostatecznie argument odrzucono po rozważeniu."
    ],
    "example": "Zespół oceniający odpowiedzi chatbota zaprasza nauczycieli do konsultacji. Mogą oceniać gramatykę, ale nie mają gdzie zgłosić, że system podaje rozwiązania zamiast uczyć. Zakres ich udziału wyznacza już konstrukcja ankiety.",
    "questions": [
      "Kto formułuje pytania dla konsultantów?",
      "Które uwagi trafiły do kolejnej wersji systemu?",
      "Jak przekazać zastrzeżenie spoza listy przewidzianych odpowiedzi?"
    ],
    "refs": [
      "shared",
      "socialKnowledge"
    ]
  },
  "人間の介入": {
    "title": "Czy człowiek wkracza z zewnątrz?",
    "text": [
      "W 介入 (kainyū) łatwo usłyszeć obraz wejścia w trwający proces. Z perspektywy osoby oczekującej na pomoc ten sam moment może być pierwszą okazją do rozmowy. Z perspektywy organizacji to kolejny etap wykonywania zobowiązania, które przyjęła już wcześniej.",
      "Watsuji opisuje istnienie człowieka w relacjach z innymi. Stosując tę myśl do interwencji, można odróżnić chwilę rozpoczęcia czynności od początku odpowiedzialnej relacji. Ratownik włącza się do konkretnej akcji po sygnale, ale wcześniej współtworzył dyżur, dzięki któremu ktoś mógł oczekiwać pomocy."
    ],
    "example": "System tłumaczenia na żywo pomija przeczenie. Tłumacz poprawia zdanie po zamknięciu głosowania. Odsłuch potwierdza, że człowiek zainterweniował. Osobną miarą skuteczności będzie to, czy uczestnicy mogli jeszcze zmienić głos.",
    "questions": [
      "Kto może zatrzymać lub wznowić głosowanie?",
      "Po czym tłumacz rozpoznaje zmianę sensu wypowiedzi?",
      "Czy sprostowanie dotarło na czas do osób podejmujących decyzję?"
    ],
    "refs": [
      "watsuji",
      "doing",
      "profile"
    ]
  },
  "委任": {
    "title": "Czy da się powierzyć komuś własny osąd?",
    "text": [
      "Porównaj „zrób to według listy” i „zostawiam to twojemu uznaniu”. Japońskie 任せる (makaseru) może wystąpić w rozmowie o obu sytuacjach. W drugiej ważna staje się zdolność wykonawcy do rozpoznania, kiedy literalne wykonanie polecenia udaremni cel powierzającego.",
      "Filozofia zaufania odróżnia poleganie na czyjejś sprawności od powierzenia komuś sprawy, w której pozostajemy podatni na jego decyzje. Gdy pociąg się spóźnia, możemy być rozczarowani. Gdy przyjaciel ujawnia powierzony sekret, czujemy się zdradzeni. Ta różnica pomaga opisać, czego oczekujemy od zastępcy."
    ],
    "example": "Zlecasz agentowi AI znalezienie najtańszego połączenia dla całej rodziny. Agent kupuje osobne bilety z odjazdem z dwóch dworców. Wspólna podróż wydawała się tak oczywista, że nikt nie wpisał jej do instrukcji. Co powinno skłonić wykonawcę do zatrzymania się i dopytania?",
    "questions": [
      "Kto ustala granice samodzielności wykonawcy?",
      "Jakie założenia tkwią w słowie „razem”?",
      "Kto odpowie rodzinie, gdy prawidłowe wykonanie polecenia zniweczy cel?"
    ],
    "refs": [
      "trust",
      "mandateEN",
      "agency"
    ]
  },
  "権限": {
    "title": "Kiedy „mogę” zmienia sytuację drugiej osoby?",
    "text": [
      "Japońskie 権限がある (kengen ga aru) podpowiada, że zdolność działania ma źródło w pełnionej funkcji. Zdanie „mogę przyjąć zgłoszenie” pozostawia otwarte pytanie, czy czynność polega na odebraniu pliku, czy uruchamia bieg sprawy.",
      "W analizie Wesleya Hohfelda szczególne miejsce zajmuje kompetencja do zmiany sytuacji prawnej innej osoby. Przywilej działania i możliwość wywołania takiej zmiany można badać osobno. To rozróżnienie pomaga przy przekładzie 権限, choć zakres japońskiego wyrazu jest szerszy niż jedna kategoria Hohfelda."
    ],
    "example": "Bot obsługi klienta ma dostęp do pola „przyznano zwrot”. Sprawdź trzy dokumenty fikcyjnego sklepu. W instrukcji technicznej opisano zmianę pola, w regulaminie przyznanie zwrotu, a w korespondencji obietnicę wypłaty. Każdy tekst odpowiada na inne pytanie.",
    "questions": [
      "Kto może przyznać zwrot w imieniu sklepu?",
      "Co dokładnie potwierdza zapis w systemie?",
      "Na której informacji klient mógł rozsądnie oprzeć dalsze działanie?"
    ],
    "refs": [
      "hohfeld",
      "institutions"
    ]
  },
  "監督": {
    "title": "Czy nadzór da się zaprojektować bez czasu na namysł?",
    "text": [
      "W wyrazie 監督 (kantoku) spotykają się obserwacja pracy i możliwość pokierowania nią. Angielskie oversight w opisie organizacji pozostawia w cieniu bardzo przyziemną sprawę. Ile czasu potrzeba, by zauważyć znaczenie jednego zdarzenia pośród wielu podobnych?",
      "Przy ocenie odpowiedzialności za system komputerowy warto rozdzielić przydzielenie roli od stworzenia warunków do jej wykonywania. Gdy organizacja powierza komuś nadzór, sama podejmuje decyzje o liczbie spraw, sposobie sygnalizowania wyjątków i konsekwencjach zatrzymania procesu."
    ],
    "example": "Redaktorka ma godzinę na sprawdzenie 600 automatycznych podpisów pod zdjęciami. To sześć sekund na każdy, bez przerwy na otwarcie źródła. Gdy na zdjęciu pojawia się osoba o podobnym nazwisku, realna możliwość weryfikacji zależy od tego, czy można odłożyć resztę kolejki.",
    "questions": [
      "Kto może ograniczyć liczbę spraw przypadających na dyżur?",
      "Czy osoba nadzorująca widzi oryginał i źródło podpisu?",
      "Co dzieje się ze zgłoszeniem osoby błędnie rozpoznanej?"
    ],
    "refs": [
      "computing",
      "aiEthics",
      "oversight"
    ]
  },
  "権利": {
    "title": "Co zmienia przejście od prośby do roszczenia?",
    "text": [
      "„Proszę pozwolić mi przeczytać opinię” oraz „mam prawo przeczytać opinię” mogą prowadzić do tego samego rezultatu. Zmienia się jednak pozycja mówiącego. W drugiej wypowiedzi zaprasza rozmówcę do wskazania racji, na jakiej można odmówić.",
      "Wesley Hohfeld pozwala rozłożyć wieloznaczne „mam prawo” na dokładniejsze relacje. Jeżeli przysługuje mi roszczenie, komuś odpowiadającemu za jego spełnienie można przypisać obowiązek. Wolność wykonania czynności pozostawia z kolei otwarte pytanie, kto ma mi w tym pomóc. Przy tłumaczeniu 権利 (kenri) poszukaj w zdaniu drugiej strony relacji."
    ],
    "example": "Regulamin konkursu pozwala uczestnikowi skomentować ocenę sporządzoną przez AI. Organizator nie wyznaczył jednak nikogo do czytania komentarzy. Porównaj taki zapis z obietnicą odpowiedzi jurora w ciągu tygodnia. Obie wersje dopuszczają wypowiedź, lecz tylko druga wskazuje oczekiwane działanie adresata.",
    "questions": [
      "Kto ma przyjąć komentarz uczestnika?",
      "Z czego wynika oczekiwanie odpowiedzi?",
      "Wobec kogo uczestnik może powołać się na daną mu obietnicę?"
    ],
    "refs": [
      "hohfeld",
      "rights"
    ]
  },
  "法的保障": {
    "title": "Co pozostaje z gwarancji, kiedy wszystko działa poprawnie?",
    "text": [
      "保障 (hoshō) łatwo zauważyć dopiero w chwili zagrożenia. Podobnie bywa z możliwością odwołania. Ktoś może nigdy z niej nie skorzystać, a mimo to od początku postępować inaczej dzięki przekonaniu, że pomyłkę da się naprawić.",
      "Pomyśl o dwóch instytucjach, w których urzędnicy równie często przychylają się do próśb o ponowną ocenę. W jednej decyduje życzliwość pracownika, w drugiej istnieje jawna procedura. Statystyka sukcesów może być identyczna. Różnicę w położeniu wnioskodawcy ujawni dopiero odmowa przyjęcia sprawy."
    ],
    "example": "Automat rozdziela miejsca na kursie. Organizator udostępnia formularz korekty, ale pierwsze zgłoszenia przegląda po rozpoczęciu zajęć. Jedna zmiana harmonogramu może mieć dla uczestnika większą wartość niż kolejna rubryka w formularzu.",
    "questions": [
      "Kto może zabezpieczyć miejsce do czasu wyjaśnienia sprawy?",
      "Jak ustalić, czy środek zadziałał wystarczająco wcześnie?",
      "Czy możliwość korekty zależy od osobistej znajomości z koordynatorem?"
    ],
    "refs": [
      "institutions",
      "obligation"
    ]
  },
  "個人情報": {
    "title": "Czy ta sama wiadomość pozostaje tą samą informacją?",
    "text": [
      "個人 (kojin) podpowiada, że pytamy o jednostkę. Wystarczy jednak zdanie „Anna odwozi ojca na rehabilitację”, by dostrzec dwie osoby i łączącą je relację. Podział na pojedyncze rekordy sprawia, że łatwo stracić z oczu tę drugą osobę.",
      "Helen Nissenbaum proponuje rozważać prywatność przez pryzmat integralności kontekstu. Znaczenie ma to, kto przekazuje informację, o kim, komu, jakiego rodzaju i na jakich zasadach. Ta perspektywa etyczna pozwala zbadać zmianę odbiorcy także wtedy, gdy treść wiadomości pozostaje identyczna."
    ],
    "example": "Pracownica wpisuje w kalendarzu powód przesunięcia dyżuru, żeby koleżanka mogła ją zastąpić. Później system AI wykorzystuje treść wpisu do prognozowania dyspozycyjności przy awansach. Prześledź drogę jednego zdania od prośby o pomoc do oceny zawodowej.",
    "questions": [
      "Kto dopuścił drugi sposób wykorzystania wpisu?",
      "Czy jednorazowa zamiana dyżuru świadczy o stałej niedyspozycyjności?",
      "Czy ojciec pracownicy mógł przewidzieć, że jego sytuacja trafi do oceny córki?"
    ],
    "refs": [
      "privacy",
      "appi"
    ]
  },
  "個人情報保護法": {
    "title": "Czy przetłumaczenie tytułu wystarcza do porównania ustaw?",
    "text": [
      "W japońskim tytule ustawy słowo 保護 (hogo) oznacza ochronę. Warto po odczytaniu tytułu zapytać, jakie dobro jest chronione i w jakim celu. Artykuł 1 APPI wiąże ochronę praw i interesów jednostek z uwzględnieniem użyteczności informacji osobowych. Sam skrót APPI ukrywa to napięcie.",
      "Przy porównywaniu ustaw można zacząć od podobieństwa nazw albo od wspólnego problemu. Ta druga metoda każe najpierw opisać zdarzenie, następnie w każdym porządku ustalić właściwe pojęcia, podmioty i przesłanki. Dopiero na końcu widać, czy identyczne słowa w przekładzie coś wyjaśniły."
    ],
    "example": "Badacz porównuje wykorzystanie archiwalnych nagrań głosu do uczenia modelu. W tabeli znalazł obok siebie „ochronę informacji osobowych” i „ochronę danych osobowych”. Teraz powinien ustalić, czy porównuje samo nagranie, indeks rozmówców czy cechy wyodrębnione z głosu.",
    "questions": [
      "Kto przechowuje nagrania, a kto buduje model?",
      "Które definicje trzeba sprawdzić w każdym akcie?",
      "Czy cele archiwisty i wypowiadającej się osoby są nadal zbieżne?"
    ],
    "refs": [
      "appiEN",
      "ppc",
      "drafting"
    ]
  },
  "個人データ": {
    "title": "Jak zbiór zmienia to, co można wiedzieć o człowieku?",
    "text": [
      "W potocznym użyciu „dane” brzmią jak neutralne fragmenty wiedzy. W terminologii APPI przy rozróżnianiu 個人情報 i 個人データ znaczenie ma również włączenie informacji do określonej bazy lub podobnego zbioru. Możliwość zestawiania rekordów rodzi odrębny problem poznawczy.",
      "Lista godzin wizyt w bibliotece pozwala policzyć częstotliwość odwiedzin. Zestawiona z planem zajęć może ujawnić stały konflikt terminów. Łatwo wówczas pomylić to, co biblioteka zaobserwowała, z wyjaśnieniem, które ktoś zbudował na podstawie zapisu."
    ],
    "example": "Asystent uczelni wpisuje do profilu „niska motywacja”, bo student rzadko odwiedza czytelnię. Student korzysta z książek elektronicznych. Sprostowanie godzin wejścia nic tu nie naprawi, ponieważ wszystkie godziny od początku były poprawne.",
    "questions": [
      "Kto wybrał odwiedziny jako wskaźnik motywacji?",
      "Który element profilu jest obserwacją, a który wnioskiem?",
      "Jak student może podważyć interpretację prawidłowych danych?"
    ],
    "refs": [
      "privacy",
      "appi",
      "socialKnowledge"
    ]
  },
  "同意": {
    "title": "Komu wolno zmienić zdanie?",
    "text": [
      "Porównaj 同意する (dōi suru), czyli „zgadzam się”, i 同意を得る (dōi o eru), czyli „uzyskuję zgodę”. Podmiotem pierwszego zdania jest osoba decydująca o sobie. W drugim uwaga przechodzi na kogoś, dla kogo zgoda jest warunkiem dalszego działania.",
      "Teoria aktów mowy podpowiada, by badać, co zmienia sama wypowiedź. W perspektywie autonomii relacyjnej dochodzi pytanie o warunki, w których ktoś może swobodnie odpowiedzieć. Osoba zależna od rozmówcy może dobrze rozumieć propozycję i jednocześnie obawiać się konsekwencji odmowy."
    ],
    "example": "Prowadzący proponuje studentom analizę ich wystąpień przez AI. Pyta o zgodę przez podniesienie ręki w obecności całej grupy. Porównaj tę sytuację z prywatnym wyborem między dwiema równorzędnymi metodami otrzymania informacji zwrotnej.",
    "questions": [
      "Kto wybrał sposób zbierania odpowiedzi?",
      "Czy student wie, co stanie się z nagraniem po analizie?",
      "Jaką cenę towarzyską albo edukacyjną ponosi odmawiający?"
    ],
    "refs": [
      "speech",
      "relational"
    ]
  },
  "法的効果": {
    "title": "W którym momencie komunikat zaczyna działać?",
    "text": [
      "„Wniosek odrzucono” może być cytatem, błędnym powiadomieniem, roboczym projektem albo komunikatem o skutecznym rozstrzygnięciu. W każdej wersji treść zdania jest niemal taka sama. Sposób osadzenia go w procedurze zmienia to, czego można się po nim spodziewać.",
      "Filozofia języka pozwala rozdzielić treść wypowiedzi, czynność wykonaną za jej pomocą i reakcję odbiorcy. W analizie 法的効果 (hōteki kōka) trzeba ponadto sprawdzić, z którym zdarzeniem właściwa reguła łączy zmianę sytuacji prawnej. Może to być inne zdarzenie niż przeczytanie wiadomości."
    ],
    "example": "Chatbot uczelni przedwcześnie informuje kandydatkę o odmowie przyjęcia. Ta rezygnuje z przeprowadzki. Trzeba osobno zrekonstruować stan sprawy na uczelni oraz skutki, jakie powiadomienie wywołało w życiu kandydatki.",
    "questions": [
      "Kto był uprawniony do rozstrzygnięcia sprawy?",
      "Który zapis pozwala ustalić chwilę wydania rozstrzygnięcia?",
      "Czy po sprostowaniu wiadomości kandydatka ma jeszcze realny wybór?"
    ],
    "refs": [
      "speech",
      "institutions"
    ]
  },
  "異議": {
    "title": "Co sprzeciw wnosi do wspólnej wiedzy?",
    "text": [
      "異議を唱える (igi o tonaeru) oznacza wystąpienie z zastrzeżeniem. Można je potraktować jako przeszkodę w zakończeniu sprawy. Można również uznać, że rozmówca zajmuje pozycję, z której widać coś niedostępnego dla reszty uczestników.",
      "Epistemologia społeczna zajmuje się między innymi tym, jak korzystamy z cudzej wiedzy i komu dajemy wiarę. Jeśli każde zastrzeżenie osoby ocenianej uznamy z góry za obronę własnego interesu, właśnie jej wyjątkowy dostęp do faktów może przestać mieć znaczenie."
    ],
    "example": "Archiwum oznacza fotografię jako wykonaną w 1982 roku. Fotografka protestuje, bo widoczny na zdjęciu budynek otwarto później. Odpowiedź „model jest trafny w 97 procentach przypadków” pozostawia jej konkretny argument bez rozpoznania.",
    "questions": [
      "Kto może zlecić zmianę datowania?",
      "Co silniej przemawia w tej sprawie, średnia trafność czy historia budynku?",
      "Czy odpowiedź archiwum odnosi się do tego, co powiedziała fotografka?"
    ],
    "refs": [
      "socialKnowledge",
      "respect"
    ]
  },
  "再審査": {
    "title": "Jak dać drugiej ocenie szansę na niezależność?",
    "text": [
      "再 (sai) zapewnia, że czynność zostaje podjęta ponownie. W filozofii wiedzy powtórzenie może służyć różnym celom. Raz chcemy zbadać powtarzalność wyniku, innym razem zależy nam na świeżym spojrzeniu, które ujawni założenie pominięte za pierwszym razem.",
      "Wyobraź sobie dwoje recenzentów korzystających z tego samego streszczenia. Ich zgodność potwierdza podobną lekturę streszczenia. O trafności streszczenia wobec oryginału dowiemy się więcej, gdy ktoś wróci do materiału źródłowego. Niezależność bywa więc cechą drogi do wiedzy."
    ],
    "example": "Druga komisja konkursowa otrzymuje pełny wniosek i wcześniejszy ranking AI. W jednej procedurze ranking otwiera się od razu. W drugiej staje się widoczny po zapisaniu własnego uzasadnienia. Porównanie różnic w argumentacji może ujawnić wpływ kolejności.",
    "questions": [
      "Kto ustala, do jakich materiałów ma dostęp drugi oceniający?",
      "Czy obie oceny powtarzają błąd jednego streszczenia?",
      "Jak uczestnik dowie się, które z jego zastrzeżeń ponownie zbadano?"
    ],
    "refs": [
      "socialKnowledge",
      "legalEvidence",
      "reviewEN"
    ]
  },
  "差別": {
    "title": "Czy ta sama reguła daje wszystkim tę samą szansę?",
    "text": [
      "W sporze o 差別 (sabetsu) strony mogą zgadzać się, że wszystkich oceniono według jednego kryterium. Spór zaczyna się, gdy pytamy, czy cecha uznana za miarę osiągnięcia jest istotna dla celu danej praktyki i czy wszyscy mieli porównywalną możliwość jej wykazania.",
      "Filozofia dyskryminacji pozwala oddzielić kilka pytań. Jak rozkłada się niekorzystny wynik? W jaki sposób powstaje? Jakie znaczenie społeczne ma dla osób, których dotyczy? Pojedyncza różnica statystyczna może skierować uwagę na problem, którego rozwiązanie wymaga poznania praktyki."
    ],
    "example": "System oceny prezentacji premiuje równomierne tempo i krótkie pauzy. W konkursie tłumaczeń werdykt może zależeć od rytmu mowy bardziej niż od wierności przekładu. Porównaj ranking z oceną samych transkrypcji i sprawdź, czy zmieniło się rozumienie jakości.",
    "questions": [
      "Kto zdecydował, że tempo będzie kryterium jakości?",
      "Jak oddzielić wpływ płynności od poprawności tłumaczenia?",
      "Czy uczestnicy o różnych sposobach mówienia mogli współtworzyć kryteria?"
    ],
    "refs": [
      "eq",
      "distributive"
    ]
  },
  "責任": {
    "title": "Czy odpowiedzialność znika, kiedy dzielimy pracę?",
    "text": [
      "W zwrocie 責任の所在 (sekinin no shozai) pytamy, na kim spoczywa odpowiedzialność. Obraz miejsca bywa mylący, gdy poszczególne osoby odpowiadają za różne aspekty tej samej sprawy. Jedna mogła wywołać błąd, druga miała możliwość jego wykrycia, trzecia ma dziś środki do naprawy.",
      "W etyce systemów komputerowych pojawia się problem wielu rąk. Im więcej osób współtworzy wynik, tym łatwiej każdej wskazać kogoś innego jako autora kluczowego wyboru. Pomaga rozpisanie odpowiedzialności w czasie. Kto miał zapobiec zdarzeniu, kto powinien się z niego wytłumaczyć i kto potrafi teraz usunąć jego następstwa?"
    ],
    "example": "Wydawca publikuje fałszywy biogram. Model połączył dwie osoby, redaktor zaakceptował tekst, a dostawca wyszukiwarki skopiował fragment. Bohaterka biogramu może potrzebować szybkiego sprostowania jeszcze przed zakończeniem ustaleń o przyczynach pomyłki.",
    "questions": [
      "Kto może zatrzymać dalsze rozpowszechnianie biogramu?",
      "Kto wiedział o ryzyku pomylenia nazwisk?",
      "Czy osoba opisana ma jeden adres, pod którym otrzyma odpowiedź w sprawie naprawy?"
    ],
    "refs": [
      "computing",
      "groupResp",
      "moral"
    ]
  },
  "民事責任": {
    "title": "Dlaczego ma zapłacić właśnie ta osoba?",
    "text": [
      "„Ktoś powinien pokryć stratę”. Tylko kto i z jakiego powodu? Gdy zaczynamy mówić o 民事責任 (minji sekinin), szczególnego znaczenia nabiera powiązanie konkretnego poszkodowanego z podmiotem, wobec którego wysuwa żądanie.",
      "W teoriach sprawiedliwości naprawczej w prawie deliktów ważne jest to, co jedna strona uczyniła drugiej. Podejście nastawione na zapobieganie przyszłym szkodom każe też pytać, kto miał najlepszą możliwość ograniczenia ryzyka. Oba pytania mogą wskazać różne osoby. To rozróżnienie filozoficzne, a podstawy konkretnego roszczenia trzeba ustalić w danym systemie prawa."
    ],
    "example": "Model przygotowuje błędne tłumaczenie instrukcji montażu. Sprzedawca udostępnia ją klientowi, a producent ma wszystkie wersje językowe i zespół weryfikujący dokumentację. Porównaj relację klienta ze sprzedawcą z możliwością wykrycia błędu u źródła.",
    "questions": [
      "Od kogo klient otrzymał wadliwą instrukcję?",
      "Co pozwalało wykryć sprzeczność z oryginałem?",
      "Czym różni się uzasadnienie naprawy konkretnej szkody od uzasadnienia zmiany procesu?"
    ],
    "refs": [
      "tortTheory",
      "tort",
      "civilEN"
    ]
  },
  "注意義務": {
    "title": "Czy można mieć obowiązek zauważenia czegoś?",
    "text": [
      "注意を払う (chūi o harau) znaczy „poświęcić uwagę”. Polskie „poświęcić uwagę” i angielskie pay attention również sugerują, że uwaga kosztuje. Każda dodatkowa czynność kontrolna konkuruje z innymi o czas i zdolność skupienia.",
      "Filozoficzna trudność polega na tym, że nie potrafimy na rozkaz dostrzec nieoczekiwanego błędu. Możemy jednak zawczasu ustalić, co porównamy, gdzie poszukamy odstępstw i kiedy poprosimy o drugą opinię. Ocena staranności obejmuje wówczas także przygotowanie warunków do sprawdzania."
    ],
    "example": "Asystent prawnika podaje kilka autentycznych orzeczeń i jedno zmyślone. Autor opinii sprawdza pierwszą pozycję i zakłada, że reszta jest równie wiarygodna. Porównaj kontrolę losowej próbki ze sprawdzeniem właśnie tego wyroku, od którego zależy końcowa teza.",
    "questions": [
      "Kto ustala sposób weryfikacji cytowanych źródeł?",
      "Które przesłanki wywodu wymagają osobnego sprawdzenia?",
      "Czy klient wie, które twierdzenie pozostało niezweryfikowane?"
    ],
    "refs": [
      "negligence",
      "duty",
      "practical"
    ]
  },
  "過失": {
    "title": "Czy wynik zmienia ocenę ostrożności?",
    "text": [
      "Dwie osoby w identyczny sposób pomijają kontrolę adresu. W pierwszej wiadomości adres okazał się poprawny, w drugiej dokument dostał obcy odbiorca. Gdy znamy oba zakończenia, łatwo surowiej ocenić postępowanie drugiej osoby. Spróbuj wydać ocenę po zasłonięciu ostatniego zdania.",
      "W etyce to przykład problemu trafu moralnego. Skutek zależny częściowo od okoliczności poza kontrolą sprawcy potrafi wpłynąć na naszą ocenę jego postępowania. Przy japońskim 過失 (kashitsu) przydaje się rozdzielenie oceny ostrożności przed zdarzeniem od późniejszego ustalania rozmiaru szkody."
    ],
    "example": "Dwóch konsultantów zatwierdza propozycje adresata wygenerowane przez model. Tylko jeden klient ma imiennika. Rekonstrukcja interfejsu sprzed wysyłki pozwala ocenić, czy którykolwiek konsultant mógł zobaczyć pełny adres.",
    "questions": [
      "Kto mógł zmienić sposób prezentacji adresatów?",
      "Co konsultanci widzieli, zanim poznali skutki wysyłki?",
      "Czego potrzebuje teraz osoba, której dokument ujawniono?"
    ],
    "refs": [
      "luck",
      "negligence",
      "過失"
    ]
  },
  "損害": {
    "title": "Jak opisać stratę, której nie widać na rachunku?",
    "text": [
      "Kiedy ktoś traci nagranie, można wycenić nośnik, czas pracy i koszt powtórzenia sesji. Inaczej jest z jedynym zapisem głosu osoby, która już nie żyje. Ten sam ciąg dźwięków ma wtedy wartość dzięki historii łączącej słuchacza z mówiącym.",
      "W pytaniu o 損害 (songai) kryją się wybory dotyczące miary. Wartość rynkowa opisuje możliwość wymiany, koszt odtworzenia dotyczy nakładu pracy, a osobiste znaczenie rzeczy wymaga poznania konkretnej więzi. Od uznania takiej straty w ludzkim doświadczeniu do prawnej oceny możliwości jej naprawienia prowadzi osobny argument."
    ],
    "example": "Usługa AI odszumia archiwalne nagranie i nadpisuje oryginał. Znika również cichy śmiech drugiej osoby. Dostawca proponuje syntezę podobnego śmiechu. Dla rodziny liczy się to, że dana osoba rzeczywiście była w pokoju w tamtej chwili.",
    "questions": [
      "Kto może zdecydować o nadpisaniu oryginału?",
      "Co dokumentuje oryginał, czego rekonstrukcja nie potwierdzi?",
      "Kto potrafi wyjaśnić znaczenie pozornie zbędnego dźwięku?"
    ],
    "refs": [
      "tortTheory",
      "damages"
    ]
  },
  "因果関係": {
    "title": "Co by się stało, gdyby rekomendacja była inna?",
    "text": [
      "Pytanie o 因果関係 (inga kankei) można zacząć od eksperymentu myślowego. Zachowaj wszystkie informacje dostępne recenzentowi i usuń tylko ocenę liczbową modelu. Czy ten sam tekst wciąż zostałby odrzucony?",
      "Rozumowanie kontrfaktyczne pomaga odróżnić następstwo zdarzeń od zależności między nimi. Napotyka jednak trudność, gdy dwie okoliczności wystarczają do wywołania tego samego wyniku. Usunięcie każdej z osobna pozostawia drugą w mocy. Dlatego warto poznać także rzeczywisty przebieg sprawy i moment, w którym zamknięto rozpatrywanie."
    ],
    "example": "System odrzuca artykuł po wykryciu rzekomego plagiatu. Redakcja ma też regułę odrzucania tekstów przekraczających limit objętości. Artykuł był zbyt długi. Ustal, czy druga reguła w ogóle została użyta i jaki powód odmowy przekazano autorowi.",
    "questions": [
      "Kto zdecydował o kolejności kontroli?",
      "Czy drugi powód był faktycznie zastosowany, czy tylko dostępny?",
      "Dlaczego dla autora ważne jest sprostowanie zarzutu nawet przy utrzymaniu odmowy?"
    ],
    "refs": [
      "lawCause",
      "cause"
    ]
  },
  "立証": {
    "title": "Kto ma dostęp do śladów po decyzji?",
    "text": [
      "証拠 (shōko) to materiał dowodowy, a 立証 (risshō) kieruje uwagę na wykazywanie twierdzenia. Między nimi mieści się praca interpretacyjna. Zapis „otwarto plik” staje się argumentem dopiero wtedy, kiedy wiadomo, co system uznaje za otwarcie.",
      "Filozofia dowodu pozwala rozważyć oddzielnie znaczenie materiału dla tezy i jego siłę przekonywania. Z punktu widzenia relacji między stronami dochodzi warunek wcześniejszy. Aby zakwestionować cudzy wniosek, trzeba móc poznać sposób powstania śladu albo uzyskać jego wiarygodne sprawdzenie."
    ],
    "example": "Oprogramowanie automatycznie wczytuje podgląd każdego podania. Rejestr wskazuje, że recenzent „otworzył” wszystkie dokumenty. Kandydatka ma tylko zrzut ekranu ze statusem „przeczytano”. Poproś obie strony o opis tego, co są w stanie wykazać tymi materiałami.",
    "questions": [
      "Kto zna definicję zdarzenia rejestrowanego w dzienniku?",
      "Co pozwoli odróżnić automatyczny podgląd od działania recenzenta?",
      "Jak kandydatka może podważyć wniosek, gdy zapis kontroluje druga strona?"
    ],
    "refs": [
      "legalEvidence",
      "proofEN",
      "socialKnowledge"
    ]
  },
  "説明責任": {
    "title": "Kiedy uzasadnienie odpowiada na pytanie adresata?",
    "text": [
      "W 説明責任 (setsumei sekinin) ważny jest domyślny adresat. Po polsku „wytłumaczyć się przed kimś” brzmi inaczej niż „wyjaśnić komuś działanie programu”. Pierwsze wyrażenie pozwala pytać o racje działania, drugie o przebieg mechanizmu.",
      "Morisato pokazuje na przykładzie lektury, jak autor dostosowuje wywód do czytelnika, a czytelnik pozwala autorowi podważyć własne przyzwyczajenia. Przenieśmy tę obserwację do uzasadnień. Jeżeli piszący nie może poznać wątpliwości odbiorcy, łatwo przedstawi wyczerpującą odpowiedź na inne pytanie."
    ],
    "example": "Kandydat pyta, dlaczego nie uznano jego stażu zagranicznego. Otrzymuje wykres pokazujący, że doświadczenie miało największą wagę w modelu. Wykres może być poprawny. Kandydat nadal potrzebuje informacji, czy staż zakwalifikowano jako pracę, naukę czy lukę w życiorysie.",
    "questions": [
      "Kto może wyjaśnić klasyfikację stażu i poprawić ją w aktach?",
      "Jakie dane pozwolą odtworzyć przypisaną kategorię?",
      "Czy adresat może doprecyzować pytanie i uzyskać drugą odpowiedź?"
    ],
    "refs": [
      "morisato",
      "acc",
      "computing"
    ]
  },
  "人工知能": {
    "title": "Czy ten sam wynik świadczy o tej samej zdolności?",
    "text": [
      "人工知能 (jinkō chinō) łączy określenie pochodzenia z nazwą zdolności. Kiedy nazywamy program inteligentnym, możemy mieć na myśli skuteczność w zadaniu, sposób rozwiązania problemu albo zdolność rozumienia, dlaczego rozwiązanie jest trafne. Każda z tych tez wymaga innych świadectw.",
      "U Nishidy Kitarō doświadczenie i późniejsza refleksja nad nim pozostają ze sobą związane. Zestawienie tej koncepcji ze współczesną AI prowokuje pytanie metodologiczne. Co właściwie umiemy ustalić o doświadczeniu wykonawcy zadania, jeśli znamy tylko jego odpowiedzi? Sam eksperyment porównujący wyniki pozostawia to pytanie otwarte."
    ],
    "example": "Model i przewodniczka rozpoznają na zdjęciu roślinę. Tylko przewodniczka widzi też, że grupa dzieci zamierza jej dotknąć. Powtórz eksperyment, podając modelowi dodatkową informację. Zastanów się, jak zmienił się przedmiot porównania.",
    "questions": [
      "Kto rozstrzyga, co w tej sytuacji jest zadaniem?",
      "Czy badamy trafność rozpoznania, czy zdolność zauważenia nowego problemu?",
      "Kto dostrzeże, że słuchacze zrozumieli odpowiedź w niebezpieczny sposób?"
    ],
    "refs": [
      "intelligence",
      "aiEthics",
      "nishida"
    ]
  },
  "AIエージェント": {
    "title": "Jak daleko sięga działanie w cudzym imieniu?",
    "text": [
      "W japońskim エージェント (ējento) przywołuje wykonawcę albo pośrednika. W filozofii działania pytanie o sprawstwo dotyczy między innymi tego, co nadaje zachowaniu charakter działania celowego. Inżynier opisujący agenta może poprzestać na obserwacji, że program dobiera środki i reaguje na przeszkody.",
      "W reprezentowaniu drugiej osoby istotne jest też to, czy wykonawca rozpoznaje zmianę znaczenia zadania. Kiedy koleżanka prosi mnie o przekazanie zaproszenia, mogę wybrać porę rozmowy. Jeśli dowiem się o konflikcie między zapraszającymi, być może powinienem ponownie zapytać o ich zamiar."
    ],
    "example": "Agent wydawcy samodzielnie negocjuje termin wywiadu. Rozmówca zastrzega, że zgodzi się tylko po przeczytaniu pytań. System odnotowuje wolny termin i wysyła potwierdzenie. Zgoda warunkowa stała się w kalendarzu gotowym zobowiązaniem.",
    "questions": [
      "Kto zezwolił na potwierdzanie spotkań w imieniu redakcji?",
      "Po czym program rozpoznaje, że warunek pozostaje niespełniony?",
      "Czy rozmówca wie, z kim może wyjaśnić znaczenie swojej odpowiedzi?"
    ],
    "refs": [
      "agents",
      "agency",
      "trust"
    ]
  },
  "自律性": {
    "title": "Czy zależność od innych odbiera autonomię?",
    "text": [
      "自律 (jiritsu) kojarzy działającego z regułą, której podlega. W kantowskiej etyce autonomia dotyczy zdolności rozumnej woli do stanowienia prawa moralnego. Techniczny opis autonomii systemu dotyczy zwykle zakresu zadań wykonywanych bez bieżącej pomocy. W przekładzie oba sensy mieszczą się w jednym słowie.",
      "Teorie autonomii relacyjnej zwracają uwagę na społeczne warunki samostanowienia. Żeby sformułować własne zdanie, czasem trzeba mieć dostęp do cudzego doświadczenia, języka albo wsparcia. Szczególne znaczenie ma możliwość odrzucenia otrzymanej rady bez utraty pomocy."
    ],
    "example": "Osoba korzystająca z komunikatora wybiera słowa spośród propozycji AI. Dzięki przewidywaniu tekstu szybciej zabiera głos. Jeżeli jednak komunikator stale łagodzi odmowę i utrudnia wpisanie stanowczego „nie”, zysk szybkości może iść w parze z osłabieniem kontroli nad wypowiedzią.",
    "questions": [
      "Kto wybiera ostateczne brzmienie komunikatu?",
      "Jak sprawdzić, czy sugestie zachowują intencję mówiącego?",
      "Czy otoczenie potrafi zaczekać, gdy osoba chce odrzucić wszystkie podpowiedzi?"
    ],
    "refs": [
      "kant",
      "relational",
      "autoOECD"
    ]
  },
  "主体": {
    "title": "Kto mówi, gdy w piśmie pojawia się „my”?",
    "text": [
      "主体 (shutai) w filozofii może oznaczać podmiot poznania lub działania. Gdy w japońskim zdaniu pominięto wykonawcę, polski przekład często wymaga decyzji, czy użyć formy „ustaliliśmy”, „ustalono” czy „system ustalił”. Każda inaczej wskazuje, do kogo skierować pytanie.",
      "Nishida Kitarō w analizie czystego doświadczenia bada, jak wyodrębniają się poznający i to, co poznawane. W analizie tekstu można podjąć pokrewne pytanie o perspektywę. Które czynności trzeba przypisać konkretnej osobie, żeby bezosobowy opis dało się zweryfikować?"
    ],
    "example": "Pismo sporządzone przez model zaczyna się od słów „po wysłuchaniu obu stron uznaliśmy”. Jedna osoba prowadziła spotkanie, druga przygotowała streszczenie, trzecia podpisała odpowiedź. Ustal, kto miał dostęp do pełnej wypowiedzi i kto przyjął na siebie ocenę jej wiarygodności.",
    "questions": [
      "Kogo obejmuje zaimek „my”?",
      "Kto wysłuchał stron, a kto zna tylko streszczenie?",
      "Do kogo ma się zwrócić osoba, której słowa przypisano przeciwnikowi?"
    ],
    "refs": [
      "nishida",
      "collective",
      "agency"
    ]
  },
  "法主体": {
    "title": "Co trzeba uznać, aby pojawił się podmiot prawa?",
    "text": [
      "W pytaniu o 法主体 (hō shutai) łatwo połączyć trzy odrębne zdolności. Ktoś może czerpać korzyść z działania prawa, być nosicielem określonego uprawnienia albo samodzielnie wykonywać czynność, która zmienia cudzą sytuację. Te role mogą przypadać różnym osobom.",
      "Filozofia instytucji pomaga dostrzec, że wiele uprawnień zawdzięczamy regułom uznawanym we wspólnocie. Wyobraź sobie fundusz przeznaczony na ochronę lasu. To, że pieniądze mają służyć ochronie lasu, pozostawia otwarte pytania o nosiciela praw i o to, kto może wystąpić z roszczeniem."
    ],
    "example": "W fikcyjnym regulaminie zapisano, że agent AI może zamawiać materiały. Zanim zaproponujesz przyznanie mu podmiotowości, rozpisz konsekwencje obu wariantów. Jak wyglądałaby sytuacja dostawcy, gdyby adresatem roszczenia był operator, a jak, gdyby miał nim być sam agent?",
    "questions": [
      "Komu przypisujemy nabycie materiałów?",
      "Jakie reguły wiążą działanie programu ze zmianą zobowiązań?",
      "Od kogo dostawca mógłby rzeczywiście uzyskać zapłatę?"
    ],
    "refs": [
      "rights",
      "institutions",
      "civilEN"
    ]
  },
  "規範": {
    "title": "Jak uczymy się reguły, której nikt nie wypowiedział?",
    "text": [
      "規範 (kihan) może działać poprzez przykład. Itō Jinsai, japoński myśliciel konfucjański, posługiwał się analogią nauki kaligrafii. Uczeń korzysta z wzoru, a w kolejnych próbach uczy się samodzielnie prowadzić pędzel. Powtarzanie jest tu sposobem kształtowania umiejętności.",
      "Pomyśl o osobie, która zna wszystkie wcześniejsze rozstrzygnięcia komisji. Potrafi przewidzieć, jak komisja zagłosuje. Czy równie dobrze poradzi sobie z pytaniem, kiedy komisja powinna odstąpić od własnego zwyczaju? Odpowiedź wymaga racji pozwalającej również ocenić wzorzec."
    ],
    "example": "Model poznaje styl dawnych recenzji. Zauważa, że prace pisane bezosobowo otrzymywały więcej punktów, i zaleca usuwanie pierwszej osoby nawet z osobistych świadectw. W ten sposób regularność historyczna staje się instrukcją dla kolejnych autorów.",
    "questions": [
      "Kto zdecydował o przejściu od opisu do zalecenia?",
      "Czy sposób pisania miał znaczenie dla jakości wywodu?",
      "Jak autor może obronić odstępstwo, które służy celowi tekstu?"
    ],
    "refs": [
      "confucian",
      "norms",
      "obligation"
    ]
  },
  "代替": {
    "title": "Co musi się zachować, żeby mówić o zastąpieniu?",
    "text": [
      "Zanim wybierzemy angielskie replacement, warto dokończyć zdanie „Y zastępuje X w…”. Japońskie 代替 (daitai) pozostawia wymiar porównania do odczytania z kontekstu. Dwa sposoby działania mogą być równoważne pod względem czasu, odmienne pod względem skutków i zupełnie różne dla uczestnika.",
      "Filozofia wspólnego działania pozwala pytać, czy uczestnicy potrafią wzajemnie korygować swoje plany. Nawet przy identycznym rezultacie materialnym można utracić okazję do wspólnego ustalenia, co powinno być rezultatem. To kryterium trzeba uzasadnić osobno dla każdej praktyki."
    ],
    "example": "Automat i mediator proponują identyczny podział godzin korzystania z sali prób. Podczas rozmowy muzycy odkrywają, że wspólny występ uwolni dodatkowy wieczór. Zmieniło się zadanie, które początkowo wydawało się prostym podziałem zasobu.",
    "questions": [
      "Kto może zaproponować odejście od pierwotnego zadania?",
      "Według jakiej miary oba rozwiązania były równoważne?",
      "Czy uczestnicy mogą wspólnie zmienić warunki, które miał spełnić wynik?"
    ],
    "refs": [
      "shared",
      "daitai",
      "meti"
    ]
  },
  "間柄": {
    "title": "Co mieści się między dwojgiem ludzi poza odległością?",
    "text": [
      "W zdaniu „jesteśmy sąsiadami” mieści się informacja o miejscu zamieszkania. W zdaniu „możemy sobie zostawić klucze” pojawia się historia wzajemnych oczekiwań. 間柄 (aidagara) może opisywać właśnie charakter tego, co wiąże konkretne osoby. Angielskie betweenness w lekturze Watsujiego wydobywa pytanie o warunki powstawania takiej więzi.",
      "Morisato zwraca uwagę na rolę wspólnego otoczenia. Dwie osoby mieszkają na przeciwnych brzegach rzeki. Kiedy zamarza przeprawa, muszą zmienić godziny pracy, podział opieki i sposób robienia zakupów. Przyroda, technika i zwyczaj uczestniczą w kształtowaniu ich relacji. Oboje mogą też zaproponować nowe rozwiązanie i zmienić dotychczasowe role."
    ],
    "example": "Aplikacja do sąsiedzkiej pomocy wylicza „wzajemność” na podstawie liczby wykonanych zleceń. Osoba opiekująca się przewlekle chorym sąsiadem ma mało zamkniętych zadań, bo wspiera tę samą osobę codziennie w ramach jednego zgłoszenia. Co w tym przypadku powiedziałaby historia relacji?",
    "questions": [
      "Kto nadał pojedynczemu zleceniu status jednostki pomocy?",
      "Jak odróżnić długotrwałą więź od braku aktywności?",
      "Czy obie strony mogą opisać znaczenie opieki własnymi słowami?"
    ],
    "refs": [
      "morisato",
      "watsuji",
      "trust"
    ]
  },
  "無我": {
    "title": "Jak pozostać odpowiedzialnym, jeśli „ja” ulega zmianie?",
    "text": [
      "無我 (muga) podejmuje pytanie o trwałą, samodzielną jaźń. Pokrewne pojęcie 空 (kū), pustki, w omawianej przez Morisato tradycji mahajany dotyczy szerzej braku niezależnej, ustalonej istoty rzeczy. W przekładzie warto zachować oba terminy, żeby nie utożsamić rozważań o osobie z całym zakresem nauki o pustce.",
      "Gdy mówię „myliłem się”, uznaję ciągłość między sobą a autorem wcześniejszego sądu i zarazem zdolność do zmiany. W tym przykładzie gotowość do rezygnacji z dawnego obrazu siebie pozwala przyjąć odpowiedzialność za wypowiedź. To możliwa interpretacja etyczna. Z samej gramatyki zdania nie wynika żadne rozstrzygnięcie o naturze jaźni."
    ],
    "example": "Model opisuje uczennicę na podstawie jej wypowiedzi sprzed kilku lat. Kolejne rekomendacje ograniczają jej kontakt z tematami, których wtedy unikała. Profil może utrwalać obraz osoby także przez to, że odbiera jej okazje do zaskoczenia systemu.",
    "questions": [
      "Kto może zdecydować o wycofaniu dawnej oceny?",
      "Jak model odróżnia brak zainteresowania od braku okazji?",
      "Czy osoba ma przestrzeń do podjęcia próby sprzecznej z dotychczasowym profilem?"
    ],
    "refs": [
      "buddha",
      "morisato",
      "zen"
    ]
  }
};
