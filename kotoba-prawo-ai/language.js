// The discussion questions and reflections are interpretive readings, not literal translations.
const languageSources = {
  "han": [
    "Kanjipedia · 判",
    "https://www.kanjipedia.jp/kanji/0005738200/"
  ],
  "dan": [
    "Kanjipedia · 断",
    "https://www.kanjipedia.jp/kanji/0004642900"
  ],
  "ningen": [
    "Kanjipedia · 人間",
    "https://www.kanjipedia.jp/kotoba/0003685100"
  ],
  "aida": [
    "Kanjipedia · 間（あいだ）",
    "https://www.kanjipedia.jp/kotoba/0001084600"
  ],
  "ma": [
    "Kanjipedia · 間（ま）",
    "https://www.kanjipedia.jp/kotoba/0001087500"
  ],
  "ishi": [
    "Kanjipedia · 意志",
    "https://www.kanjipedia.jp/kotoba/0000164700"
  ],
  "yo": [
    "Kanjipedia · 与る",
    "https://www.kanjipedia.jp/kotoba/0006905200"
  ],
  "ken": [
    "Kanjipedia · 権",
    "https://www.kanjipedia.jp/kanji/0001958200"
  ],
  "sho": [
    "Kanjipedia · 障",
    "https://www.kanjipedia.jp/kanji/0003441800"
  ],
  "jo": [
    "Kanjipedia · 情",
    "https://www.kanjipedia.jp/kanji/0003510400"
  ],
  "seki": [
    "Kanjipedia · 責める",
    "https://www.kanjipedia.jp/kotoba/0003970100"
  ],
  "chu": [
    "Kanjipedia · 注",
    "https://www.kanjipedia.jp/kanji/0004740400"
  ],
  "gi": [
    "Kanjipedia · 義",
    "https://www.kanjipedia.jp/kotoba/0001309400"
  ],
  "chino": [
    "Kanjipedia · 知能",
    "https://www.kanjipedia.jp/kotoba/0004673700"
  ],
  "ritsu": [
    "Kanjipedia · 律",
    "https://www.kanjipedia.jp/kanji/0007109800"
  ],
  "tai": [
    "Kanjipedia · 体",
    "https://www.kanjipedia.jp/kanji/0004428700/"
  ],
  "ki": [
    "Kanjipedia · 規",
    "https://www.kanjipedia.jp/kanji/0001242000"
  ],
  "hanm": [
    "Kanjipedia · 範",
    "https://www.kanjipedia.jp/kanji/0005765300/"
  ],
  "gara": [
    "Kanjipedia · 柄",
    "https://www.kanjipedia.jp/kotoba/0006210000"
  ],
  "自動": [
    "Kotobank · 自動",
    "https://kotobank.jp/word/%E8%87%AA%E5%8B%95-522031"
  ],
  "委任": [
    "Kotobank · 委任",
    "https://kotobank.jp/word/%E5%A7%94%E4%BB%BB-762"
  ],
  "個人": [
    "Kotobank · 個人",
    "https://kotobank.jp/word/%E5%80%8B%E4%BA%BA-501586"
  ],
  "同意": [
    "Kotobank · 同意",
    "https://kotobank.jp/word/%E5%90%8C%E6%84%8F-579477"
  ],
  "監督": [
    "Kotobank · 監督",
    "https://kotobank.jp/word/%E7%9B%A3%E7%9D%A3-471009"
  ],
  "自動化": [
    "Kotobank · 自動化",
    "https://kotobank.jp/word/%E8%87%AA%E5%8B%95%E5%8C%96-681577"
  ],
  "審査": [
    "Kotobank · 審査",
    "https://kotobank.jp/word/%E5%AF%A9%E6%9F%BB-537510"
  ],
  "損害": [
    "Kotobank · 損害",
    "https://kotobank.jp/word/%E6%90%8D%E5%AE%B3-555782"
  ],
  "異議": [
    "Kotobank · 異議",
    "https://kotobank.jp/word/%E7%95%B0%E8%AD%B0-30089"
  ],
  "効果": [
    "Kotobank · 効果",
    "https://kotobank.jp/word/%E5%8A%B9%E6%9E%9C-494189"
  ],
  "過失": [
    "Kotobank · 過失",
    "https://kotobank.jp/word/%E9%81%8E%E5%A4%B1-44293"
  ],
  "民事": [
    "Kotobank · 民事",
    "https://kotobank.jp/word/%E6%B0%91%E4%BA%8B-640583"
  ],
  "説明": [
    "Kotobank · 説明",
    "https://kotobank.jp/word/%E8%AA%AC%E6%98%8E-548497"
  ],
  "関与": [
    "Kotobank · 関与",
    "https://kotobank.jp/word/%E9%96%A2%E4%B8%8E-22721"
  ],
  "代替": [
    "Kotobank · 代替",
    "https://kotobank.jp/word/%E4%BB%A3%E6%9B%BF-557717"
  ],
  "意思": [
    "Kotobank · 意思",
    "https://kotobank.jp/word/%E6%84%8F%E6%80%9D-431909"
  ],
  "立証": [
    "Kotobank · 立証",
    "https://kotobank.jp/word/%E7%AB%8B%E8%A8%BC-657971"
  ],
  "エージェント": [
    "Kotobank · エージェント",
    "https://kotobank.jp/word/%E3%81%88%E3%83%BC%E3%81%98%E3%81%88%E3%82%93%E3%81%A8-3207765"
  ],
  "fukuzawa": [
    "Uniwersytet Keiō · Słownictwo Fukuzawy",
    "https://www2.lib.keio.ac.jp/publication/medianet/article/015/01500380.html"
  ],
  "shabetsu": [
    "Kotobank · 差別界",
    "https://kotobank.jp/word/差別界-525655"
  ],
  "inga": [
    "Kotobank · 因果応報",
    "https://kotobank.jp/word/因果応報-32783"
  ],
  "mugaJP": [
    "Kotobank · 無我",
    "https://kotobank.jp/word/無我-140234"
  ]
};
const language = {
  "判断": {
    "title": "Co wspólnego ma osąd z cięciem?",
    "parts": [
      [
        "判",
        "han",
        "rozróżnić"
      ],
      [
        "断",
        "dan",
        "rozstrzygnąć"
      ]
    ],
    "text": [
      "Po prawej stronie 判 widać 刂, boczną postać znaku 刀 (かたな, katana), „ostrze, miecz”. 判 może oznaczać rozróżnianie i osądzanie. W 断つ (たつ, tatsu) chodzi o przecięcie albo zerwanie czegoś, a w 断言 (だんげん, dangen) o stanowcze stwierdzenie. W 判断 oba znaki spotykają się w polu rozstrzygania. Po polsku podobny obraz słychać w „przeciąć spór”."
    ],
    "question": "Czy każde rozpoznanie różnicy jest już sądem?",
    "reflection": [
      "Słyszę dwa dźwięki i rozpoznaję, że drugi jest wyższy. Gdy mówię „drugi dźwięk jest za wysoki”, odnoszę go do stroju instrumentu albo melodii. Mogę trafnie rozpoznać różnicę i mylić się w ocenie. Obraz cięcia pomaga zapytać, skąd wzięła się granica między „wyższym” a „za wysokim”. Kolejność znaków nie ustala dwóch koniecznych etapów myślenia."
    ],
    "refs": [
      "han",
      "dan"
    ]
  },
  "人間の判断": {
    "title": "Gdzie w „człowieku” kryje się „pomiędzy”?",
    "parts": [
      [
        "人間",
        "ningen",
        "człowiek"
      ],
      [
        "の",
        "no",
        "czyj?"
      ],
      [
        "判断",
        "handan",
        "osąd"
      ]
    ],
    "text": [
      "人 (にん, nin) oznacza tu człowieka. Ten sam znak samodzielnie czytamy ひと (hito), „osoba, ktoś”. 間 w tym złożeniu czyta się げん (gen). Jako あいだ (aida) może wskazywać odstęp, czas trwania albo więź. W 人と人の間 (ひととひとのあいだ, hito to hito no aida) chodzi wprost o to, co jest między ludźmi.",
      "Starszy sens 人間 to „świat ludzi”. W tym znaczeniu spotyka się też odczyt じんかん (jinkan). To ciekawe przesunięcie perspektywy. Jedno słowo może nazwać świat zamieszkany przez ludzi oraz człowieka, który w nim żyje. We współczesnym 人間の判断 naturalny przekład brzmi „ludzki osąd”. Partykuła の wiąże osąd z tym, kto go wydaje. „Osąd dotyczący relacji między ludźmi” wyrazilibyśmy np. przez 人間関係についての判断 (にんげんかんけいについてのはんだん, ningen kankei ni tsuite no handan)."
    ],
    "question": "Czyj jest osąd, a między kim się rodzi?",
    "reflection": [
      "Watsuji Tetsurō w swojej etyce odczytuje 人間 w dwóch wymiarach. Człowiek jest odrębną jednostką i istnieje w relacjach z innymi. Dla tej drugiej strony ważne jest 間柄 (あいだがら, aidagara), czyli to, co łączy ludzi. Podmiot, który osądza, sam ukształtował się wśród innych ludzi.",
      "Spróbuj zastosować tę myśl do zdania „on mnie zawiódł”. Sam dostrzegam, że ktoś nie przyszedł. Dopiero nasza umowa, moje oczekiwanie i jego możliwość udzielenia odpowiedzi sprawiają, że nieobecność mogę ocenić jako zawód. Osąd wydaję ja, lecz miara tego osądu powstała między nami. To możliwe odczytanie filozoficzne, wykraczające poza przekład słów."
    ],
    "refs": [
      "ningen",
      "aida",
      "ma",
      "watsuji"
    ]
  },
  "意思決定": {
    "title": "Dwa sposoby zapisania woli",
    "parts": [
      [
        "意思",
        "ishi",
        "zamiar, wola"
      ],
      [
        "決定",
        "kettei",
        "rozstrzygnięcie"
      ]
    ],
    "text": [
      "W 意思 znak 意 wskazuje na treść zamiaru, a 思 przywołuje myślenie, jak w 思う (おもう, omou), „myśleć, sądzić, czuć”. Oba znaki zawierają 心 (こころ, kokoro), „serce, umysł”. Zmień 思 na 志, a usłyszysz nadal いし (ishi). Zapis 意志 często uwydatnia siłę woli, jak w 意志が強い (いしがつよい, ishi ga tsuyoi), „mieć silną wolę”. W 決定 znaki 決 i 定 łączą rozstrzygnięcie z ustaleniem czegoś."
    ],
    "question": "Czy decyzja odsłania wolę, czy ją kształtuje?",
    "reflection": [
      "Wypowiadam „chcę wyjechać”, a tydzień później „postanowiłem wyjechać”. Treść pozostaje podobna, zmienia się moje zobowiązanie wobec przyszłości. Japońskie 意思決定 pozwala zapytać o tę chwilę, w której jedna z rozważanych możliwości zaczyna wyznaczać działanie."
    ],
    "refs": [
      "ishi",
      "意思"
    ]
  },
  "自動化": {
    "title": "Co właściwie robi się „samo”?",
    "parts": [
      [
        "自",
        "ji",
        "samo"
      ],
      [
        "動",
        "dō",
        "ruch"
      ],
      [
        "化",
        "ka",
        "przemiana"
      ]
    ],
    "text": [
      "自 w 自ら (みずから, mizukara) może znaczyć „osobiście, samemu”, a w 自ずから (おのずから, onozukara) „samo przez się”. 動く (うごく, ugoku) to „poruszać się, działać”. Razem 自動 (じどう, jidō) opisuje działanie samoczynne. Dopiero 化 przekształca tę właściwość w nazwę procesu. Porównaj 自動ドア (じどうドア, jidō doa), „drzwi automatyczne”, z 自動化, wprowadzaniem takiego sposobu działania."
    ],
    "question": "Czy „samo” znaczy „z własnej woli”?",
    "reflection": [
      "Gdy mówimy „drzwi same się otworzyły”, znikają z pola widzenia projektant, instalator i osoba, która podeszła do czujnika. Zdanie trafnie opisuje doświadczenie przechodnia. Kto jednak chciałby wyjaśnić przyczynę ruchu, musiałby przywrócić do opisu część pominiętych zdarzeń."
    ],
    "refs": [
      "自動"
    ]
  },
  "自動化された意思決定": {
    "title": "Jak w zdaniu znika wykonawca?",
    "parts": [
      [
        "自動化",
        "jidōka",
        "automatyzacja"
      ],
      [
        "された",
        "sareta",
        "poddane działaniu"
      ],
      [
        "意思決定",
        "ishi-kettei",
        "podejmowanie decyzji"
      ]
    ],
    "text": [
      "W środku wyrażenia znajduje się された (sareta), przeszła forma bierna od する (suru), „robić”. Zestaw 自動化した (じどうかした, jidōka shita), „ktoś zautomatyzował”, z 自動化された (じどうかされた, jidōka sareta), „zostało zautomatyzowane”. W całym haśle ta druga forma poprzedza nazwę procesu. Polski przymiotnik „zautomatyzowane” oddaje skutek wcześniejszego działania."
    ],
    "question": "Czy maszyna może mieć 意思?",
    "reflection": [
      "W środku technicznego wyrażenia pozostało słowo oznaczające wolę lub zamiar. W takim użyciu 意思決定 może nazywać funkcję wyboru, nawet gdy nie wiadomo, czy wykonawcy można przypisać przeżycie chcenia. Zestaw dwa pytania. Kto chciał osiągnąć pewien cel? Co wybrało środki do celu? Gramatyka pozwala zostawić obie odpowiedzi w cieniu."
    ],
    "refs": [
      "自動化"
    ]
  },
  "関与": {
    "title": "Od związku do udziału",
    "parts": [
      [
        "関",
        "kan",
        "związek, dotyczenie"
      ],
      [
        "与",
        "yo",
        "udział"
      ]
    ],
    "text": [
      "関わる (かかわる, kakawaru) to „mieć związek z czymś, angażować się”. Znak 与 rozpoznasz w 与える (あたえる, ataeru), „dawać”. W złożeniach takich jak 関与 i 参与 (さんよ, san’yo), „uczestnictwo”, ważny jest inny odcień 与, udział w sprawie. Przekład „dać związek” byłby skutkiem mechanicznego dodawania pierwszych słownikowych znaczeń."
    ],
    "question": "Ile działania mieści się w słowie „udział”?",
    "reflection": [
      "Porównaj „byłem przy rozmowie”, „brałem w niej udział” i „wpłynąłem na wynik rozmowy”. Każde zdanie inaczej wiąże mnie ze zdarzeniem. 関与 pozwala mówić o zaangażowaniu, pozostawiając siłę wpływu otwartą. To właśnie niedookreślenie bywa użyteczne, kiedy mówiący zna uczestników, ale jeszcze nie zna ich ról."
    ],
    "refs": [
      "yo",
      "関与"
    ]
  },
  "人間の介入": {
    "title": "Dwa różne „pomiędzy”",
    "parts": [
      [
        "人間",
        "ningen",
        "człowiek"
      ],
      [
        "の",
        "no",
        "czyja?"
      ],
      [
        "介入",
        "kainyū",
        "interwencja"
      ]
    ],
    "text": [
      "W 人間 znak 間 (げん, gen) pozwala pomyśleć o przestrzeni między ludźmi. W 介入 rolę pośrednią przywołuje inny znak, 介 (かい, kai), obecny też w 仲介 (ちゅうかい, chūkai), „pośrednictwo”. 入る (はいる, hairu) znaczy „wejść”. Wyobraź sobie dwoje ludzi prowadzących spór i trzecią osobę, która wchodzi między nich. Tak można zobaczyć przestrzenny obraz ukryty w 介入."
    ],
    "question": "Czy interweniujący przychodzi z zewnątrz?",
    "reflection": [
      "W perspektywie inspirowanej Watsujim człowiek już żyje w pewnej sieci relacji. Do konkretnego sporu może jednak wkroczyć dopiero w połowie rozmowy. „Być między ludźmi” i „wejść między ludzi” różni jedno zdarzenie. Wejście zmienia także pozycję pozostałych osób, które od tej chwili mogą zwracać się do kogoś trzeciego."
    ],
    "refs": [
      "ningen",
      "aida",
      "watsuji"
    ]
  },
  "委任": {
    "title": "Dwa czasowniki powierzania",
    "parts": [
      [
        "委",
        "i",
        "powierzyć"
      ],
      [
        "任",
        "nin",
        "zdać się na kogoś"
      ]
    ],
    "text": [
      "委ねる (ゆだねる, yudaneru) może znaczyć „powierzyć, oddać w czyjeś ręce”. 任せる (まかせる, makaseru) to „zostawić komuś sprawę, zdać się na kogoś”. W 委任 spotykają się dwa bliskie znaczenia. Jeden znak wraca w 委員 (いいん, iin), członku komisji, drugi w 任務 (にんむ, ninmu), powierzonym zadaniu, i 責任 (せきにん, sekinin), odpowiedzialności."
    ],
    "question": "Co oddaję, gdy mówię „zostawiam to tobie”?",
    "reflection": [
      "Mogę przekazać wykonanie czynności albo pozostawić drugiej osobie również wybór sposobu działania. Zdanie 任せるよ (まかせるよ, makaseru yo) w ustach przyjaciela bywa gestem zaufania. Wypowiedziane po kłótni może brzmieć jak wycofanie się ze wspólnej sprawy. Zakres swobody odczytujemy także z relacji między mówiącymi."
    ],
    "refs": [
      "委任"
    ]
  },
  "権限": {
    "title": "Jak narysować granicę władzy?",
    "parts": [
      [
        "権",
        "ken",
        "władza, uprawnienie"
      ],
      [
        "限",
        "gen",
        "granica"
      ]
    ],
    "text": [
      "権 ma szerokie pole znaczeniowe. W 権力 (けんりょく, kenryoku) mowa o władzy, w 権利 (けんり, kenri) o tym, co komuś przysługuje. W 権限 drugi znak przywołuje 限る (かぎる, kagiru), „ograniczać”. Granicę widać też w 期限 (きげん, kigen), terminie końcowym. 権限 pozwala opisać zakres działania przez wskazanie jego kresu."
    ],
    "question": "Dlaczego „mogę” ma kilka znaczeń?",
    "reflection": [
      "„Mogę otworzyć to archiwum” może informować, że znam kod, że pozwolono mi wejść albo że należy to do moich obowiązków. Wyrażenie 権限がある (けんげんがある, kengen ga aru) wybiera perspektywę przyznanego uprawnienia. Język pozwala mówić o granicy, choć w fizycznej przestrzeni nikt jej nie wyznaczył."
    ],
    "refs": [
      "ken"
    ]
  },
  "監督": {
    "title": "Widzieć i wymagać",
    "parts": [
      [
        "監",
        "kan",
        "doglądać"
      ],
      [
        "督",
        "toku",
        "pilnować wykonania"
      ]
    ],
    "text": [
      "Porównaj 監視 (かんし, kanshi), „obserwację, dozór”, z 督促 (とくそく, tokusoku), „ponagleniem, wezwaniem do wykonania czegoś”. Pierwsze słowo pomaga usłyszeć w 監 aspekt czuwania. Drugie pokazuje, że 督 może nieść odcień wymagania działania. W 監督 łączą się pilnowanie przebiegu pracy i kierowanie nią. Ten sam rzeczownik może nazwać funkcję lub osobę, która ją pełni."
    ],
    "question": "Kiedy obserwator staje się uczestnikiem?",
    "reflection": [
      "Reżyser patrzy na scenę i prosi aktora o dłuższą pauzę. Przy kolejnym ujęciu aktor może już sam przewidzieć jego oczekiwanie. Nadzór oddziałuje wówczas nawet w ciszy. Ta zmiana pomaga dostrzec, że sama możliwość oceny przez drugiego człowieka może współkształtować to, co zostanie ocenione."
    ],
    "refs": [
      "監督"
    ]
  },
  "権利": {
    "title": "Co zmienia jeden znak w słowie kenri?",
    "parts": [
      [
        "権",
        "ken",
        "władza, uprawnienie"
      ],
      [
        "利",
        "ri",
        "korzyść, pożytek"
      ]
    ],
    "text": [
      "Znak 利 spotkasz w 利益 (りえき, rieki), „korzyść, interes”. Znak 権 może wskazywać władzę lub uprawnienie. W epoce Meiji, gdy w Japonii szukano odpowiedników europejskiego pojęcia prawa podmiotowego, obok 権利 pojawiał się też zapis 権理. Oba brzmią けんり (kenri). W drugim zapisie 理 kojarzy się z racją lub zasadą. Różne próby przekładu widać między innymi w tekstach Fukuzawy Yukichiego."
    ],
    "question": "Czy prawo to korzyść, czy racja?",
    "reflection": [
      "Na głos różnicy między zapisami nie słychać. Na papierze jedno kenri może skierować uwagę ku temu, czyj interes jest chroniony, a drugie ku racji uzasadniającej ochronę. Współczesny zapis 権利 nie przesądza, którą teorię praw podmiotowych przyjmuje mówiący. Pokazuje jednak, jak wybór pisowni może podsunąć czytelnikowi pytanie filozoficzne."
    ],
    "refs": [
      "ken",
      "fukuzawa"
    ]
  },
  "法的保障": {
    "title": "Jak przeszkoda staje się osłoną?",
    "parts": [
      [
        "法的",
        "hōteki",
        "prawny"
      ],
      [
        "保障",
        "hoshō",
        "ochrona"
      ]
    ],
    "text": [
      "法 (ほう, hō) to prawo albo reguła. Przyrostek 的 (てき, teki) tworzy określenie „prawny”. W 保障 pierwszy znak przypomina 保つ (たもつ, tamotsu), „utrzymywać, zachowywać”. 障 może oznaczać przeszkodę, jak w 支障 (ししょう, shishō), ale ma również sens osłaniania, odgradzania. Ten drugi odcień pomaga zrozumieć, w jaki sposób oba znaki współtworzą pojęcie ochrony."
    ],
    "question": "Z której strony patrzymy na granicę?",
    "reflection": [
      "Ta sama ściana powstrzymuje jedną osobę, a drugiej daje schronienie. Podobnie reguła nakazująca wysłuchać zainteresowanego stanowi ograniczenie dla decydenta i gwarancję dla adresata decyzji. Obraz bariery pozwala dostrzec, jak jedna relacja może otrzymać dwie odmienne nazwy zależnie od przyjętej perspektywy."
    ],
    "refs": [
      "sho"
    ]
  },
  "個人情報": {
    "title": "Czy 情 zawsze oznacza uczucie?",
    "parts": [
      [
        "個人",
        "kojin",
        "jednostka"
      ],
      [
        "情報",
        "jōhō",
        "informacja"
      ]
    ],
    "text": [
      "W 個人 znak 個 wyodrębnia pojedynczy element, a 人 wskazuje na człowieka. Porównaj to z 人間 (にんげん, ningen), w którym drugi znak pozwala pomyśleć o przestrzeni między ludźmi. W 情報 chodzi o inny wieloznaczny znak. 情 w 感情 (かんじょう, kanjō) oznacza uczucia, w 事情 (じじょう, jijō) współtworzy „okoliczności”. W 情報 bliższy jest ten drugi sens. 報 przywołuje przekazywanie wiadomości, jak w 報告 (ほうこく, hōkoku), „sprawozdanie”."
    ],
    "question": "Do kogo należy wiadomość o spotkaniu?",
    "reflection": [
      "„Spotkałem cię wczoraj” mówi jednocześnie coś o mnie, o tobie i o naszej relacji. Słowo 個人 wyróżnia jednostkę, lecz jedna informacja może opisywać kilka osób. Wyobraź sobie, ile z treści spotkania zgubilibyśmy, próbując podzielić je bez reszty na dwa osobne życiorysy."
    ],
    "refs": [
      "jo"
    ]
  },
  "個人情報保護法": {
    "title": "Jak czytać siedem znaków bez spacji?",
    "parts": [
      [
        "個人",
        "kojin",
        "jednostka"
      ],
      [
        "情報",
        "jōhō",
        "informacja"
      ],
      [
        "保護",
        "hogo",
        "ochrona"
      ],
      [
        "法",
        "hō",
        "ustawa"
      ]
    ],
    "text": [
      "Spróbuj odczytać nazwę od prawej. Końcowe 法 mówi, że chodzi o ustawę. Co robi ta ustawa? 保護 łączy 保, „zachować”, z 護, „bronić, otaczać opieką”, jak w 看護 (かんご, kango), „opieka pielęgniarska”. Co obejmuje ochrona? 情報, informację. O kim? O 個人, pojedynczej osobie. Dłuższy tytuł zawiera partykułę の oraz zwrot に関する (にかんする, ni kansuru), które odsłaniają relacje między członami."
    ],
    "question": "Co odzyskujemy, rozwijając nazwę?",
    "reflection": [
      "W skrócie siedem znaków tworzy niemal jeden blok. W rozwinięciu staje się jasne, że osoba jest tym, kogo dotyczy informacja, a informacja tym, czego dotyczy ochrona. To dobry przykład różnicy między odczytaniem wszystkich znaków a zrozumieniem składni całej nazwy."
    ],
    "refs": [
      "jo"
    ]
  },
  "個人データ": {
    "title": "Dlaczego połowa wyrazu jest w katakanie?",
    "parts": [
      [
        "個人",
        "kojin",
        "jednostka"
      ],
      [
        "データ",
        "dēta",
        "dane"
      ]
    ],
    "text": [
      "W 個人 widzisz dwa kanji, które można rozłożyć na „pojedynczy” i „człowiek”. W データ katakana zapisuje brzmienie zapożyczenia. Kreska ー wydłuża samogłoskę e. Nie ma powodu, by przypisywać osobne pojęcia sylabom デ i タ. Porównaj ten zapis z 個人情報 (こじんじょうほう, kojin jōhō), gdzie oba człony mają własną strukturę znakową."
    ],
    "question": "Co się zmienia, gdy wiadomość nazwiemy danymi?",
    "reflection": [
      "„Zwykle wracam późno” to informacja o moim życiu. Lista godzin otwarcia drzwi może posłużyć jako dane, z których ktoś to wywnioskuje. Zmienia się droga od obserwacji do wypowiedzi o człowieku. Jest to sposób porównania pojęć. Sama zmiana alfabetu w środku słowa nie wyznacza prawnej granicy między nimi."
    ],
    "refs": [
      "個人"
    ]
  },
  "同意": {
    "title": "Ile zgodności wymaga zgoda?",
    "parts": [
      [
        "同",
        "dō",
        "wspólny, taki sam"
      ],
      [
        "意",
        "i",
        "myśl, zamiar"
      ]
    ],
    "text": [
      "同じ (おなじ, onaji) znaczy „taki sam”. 意 pojawia się zarówno w 意見 (いけん, iken), „opinii”, jak i w 意思 (いし, ishi), „zamiarze, woli”. W 同意 można więc usłyszeć zbieżność stanowisk. Porównaj 同感 (どうかん, dōkan), dosłownie bliskość odczuwania, często tłumaczone jako „mam takie samo odczucie”. Zmiana drugiego znaku przesuwa uwagę z akceptacji na podzielane przeżycie."
    ],
    "question": "Czy powiedzenie „zgadzam się” coś zmienia?",
    "reflection": [
      "Kiedy rozmówca zachwyca się płytą, moje „zgadzam się” ujawnia podobieństwo gustów. Kiedy pyta, czy może nagrać rozmowę, ta sama odpowiedź udziela mu pozwolenia. W filozofii języka jest to różnica między opisaniem stanu a dokonaniem czynności przez wypowiedź."
    ],
    "refs": [
      "ishi",
      "同意"
    ]
  },
  "法的効果": {
    "title": "Skutek, owoc i skuteczność",
    "parts": [
      [
        "法的",
        "hōteki",
        "prawny"
      ],
      [
        "効果",
        "kōka",
        "skutek"
      ]
    ],
    "text": [
      "Przyrostek 的 wiąże całe 効果 z dziedziną 法, prawa. W 効く (きく, kiku) chodzi o działanie czegoś, na przykład lekarstwa. 果 spotkasz w 果実 (かじつ, kajitsu), „owocu”, i w 結果 (けっか, kekka), „rezultacie”. Także po polsku mówimy, że działanie „przynosi owoce”. W wyrażeniu 法的効果 skutek może być dla kogoś bardzo niekorzystny."
    ],
    "question": "Jak słowa wywołują skutki?",
    "reflection": [
      "„Oddam ci książkę jutro” może być prognozą albo obietnicą. W drugim przypadku już dziś powstaje oczekiwanie, choć książka jeszcze nie zmieniła właściciela. Podobnie pewne wypowiedzi zmieniają położenie prawne ludzi, ponieważ dana wspólnota uznaje określony sposób użycia słów za wiążący."
    ],
    "refs": [
      "効果"
    ]
  },
  "異議": {
    "title": "Co słychać w słowie igi?",
    "parts": [
      [
        "異",
        "i",
        "odmienny"
      ],
      [
        "議",
        "gi",
        "obrady, rozważanie"
      ]
    ],
    "text": [
      "異なる (ことなる, kotonaru) znaczy „różnić się”. 議 łączy to słowo z 会議 (かいぎ, kaigi), „naradą”, i 議論 (ぎろん, giron), „dyskusją”. W 異議 różnica przyjmuje postać wypowiedzianego zastrzeżenia. Podmień tylko pierwszy znak, a dostaniesz 意義 (いぎ, igi), „znaczenie, doniosłość”. Oba wyrażenia 異議がある i 意義がある brzmią igi ga aru."
    ],
    "question": "Co rozstrzyga o znaczeniu, gdy dźwięk jest ten sam?",
    "reflection": [
      "Po pytaniu o sprzeciw igi ga aru może oznaczać „mam zastrzeżenie”. W rozmowie o wartości badań słuchacz może zrozumieć „to ma znaczenie”. Na piśmie rozstrzyga znak. W mowie tę samą pracę wykonują okoliczności rozmowy i oczekiwania słuchacza."
    ],
    "refs": [
      "異議"
    ]
  },
  "再審査": {
    "title": "Co w drugim badaniu pozostaje to samo?",
    "parts": [
      [
        "再",
        "sai",
        "ponownie"
      ],
      [
        "審査",
        "shinsa",
        "szczegółowe badanie"
      ]
    ],
    "text": [
      "再び (ふたたび, futatabi) to „ponownie”. W 審査 znak 審 kojarzy się z rozważaniem sprawy, jak w 審議 (しんぎ, shingi), „obradach nad sprawą”. 査 wraca w 調査 (ちょうさ, chōsa), „badaniu, dochodzeniu”. Przedrostek 再 obejmuje całą czynność nazwaną przez 審査. Porównaj 再考 (さいこう, saikō), ponowne przemyślenie, oraz 再現 (さいげん, saigen), odtworzenie."
    ],
    "question": "Powtórzenie czy nowy osąd?",
    "reflection": [
      "Powtórzę obliczenie, by sprawdzić, czy wynik jest ten sam. Mogę też wrócić do sprawy, bo wcześniej nie znałem czyjejś relacji. Japońskie 再 i polskie „ponownie” łączą drugie zdarzenie z pierwszym, pozostawiając otwarte, czy zmieniły się racje, materiał albo sama osoba oceniająca."
    ],
    "refs": [
      "審査"
    ]
  },
  "差別": {
    "title": "Te same znaki, dwa sposoby czytania",
    "parts": [
      [
        "差",
        "sa",
        "różnica"
      ],
      [
        "別",
        "betsu",
        "rozdzielenie"
      ]
    ],
    "text": [
      "差 (さ, sa) to różnica, na przykład temperatur. 別 (べつ, betsu) znaczy m.in. „osobny, inny”. We współczesnej rozmowie o społeczeństwie 差別 (さべつ, sabetsu) oznacza zwykle dyskryminację. W tekstach buddyjskich spotkasz także odczyt しゃべつ (shabetsu). Przykładem jest 差別界 (しゃべつかい, shabetsukai), świat zróżnicowanych zjawisk, zestawiany z 平等界 (びょうどうかい, byōdōkai), światem równości."
    ],
    "question": "Kiedy różnica nabiera wartościującego sensu?",
    "reflection": [
      "Rozpoznaję, że dwa głosy różnią się barwą. Następnie uznaję, że jednemu z rozmówców z powodu tej barwy wolno mówić krócej. Między dostrzeżeniem cechy a nierównym potraktowaniem osoby pojawiła się reguła. Różne użycia 差別 pomagają uchwycić ten dodatkowy krok."
    ],
    "refs": [
      "shabetsu"
    ]
  },
  "責任": {
    "title": "Między powierzonym zadaniem a zarzutem",
    "parts": [
      [
        "責",
        "seki",
        "powinność, rozliczenie"
      ],
      [
        "任",
        "nin",
        "powierzenie, zadanie"
      ]
    ],
    "text": [
      "W 責める (せめる, semeru) słychać wyrzut, obwinianie drugiej osoby. W 任せる (まかせる, makaseru) oddajemy coś w jej ręce. Rzeczownik 責任 mieści obie perspektywy czasowe. Zanim ktoś zacznie działać, można mu powierzyć zadanie. Kiedy zadanie się zakończy, można go zapytać o przebieg pracy. W samym 責 również mieści się sens powinności, więc słowo nie zakłada niczyjej winy."
    ],
    "question": "Kto może zażądać ode mnie odpowiedzi?",
    "reflection": [
      "Polskie „odpowiedzialność” pozwala usłyszeć „odpowiadać”. Japoński zwrot 責任を負う (せきにんをおう, sekinin o ou) pozwala zobaczyć ciężar, który ktoś bierze na siebie. Ten sam obowiązek da się więc uchwycić od strony rozmowy z drugim człowiekiem albo od strony obciążenia wykonawcy. Obie metafory są dostępne w obu językach."
    ],
    "refs": [
      "seki"
    ]
  },
  "民事責任": {
    "title": "Co robi „sprawa” pośród ludzi?",
    "parts": [
      [
        "民事",
        "minji",
        "sprawy cywilne"
      ],
      [
        "責任",
        "sekinin",
        "odpowiedzialność"
      ]
    ],
    "text": [
      "民 (たみ, tami) może oznaczać lud, a 事 (こと, koto) sprawę lub zdarzenie. W złożeniu czyta się je min i ji. Warto zestawić 民事 z 刑事 (けいじ, keiji), „sprawami karnymi”, oraz 家事 (かじ, kaji), które zależnie od kontekstu oznacza prace domowe albo sprawy rodzinne. W każdej parze pierwszy znak pomaga zaklasyfikować to, czego dotyczy 事."
    ],
    "question": "Co się dzieje, gdy opowieść otrzymuje nazwę?",
    "reflection": [
      "„Sąsiad zniszczył mi płot” to historia o dwóch osobach i rzeczy. Kiedy mówię o 民事責任, z całej historii wybieram pytanie o obowiązki jednego człowieka wobec drugiego. Wybór terminu porządkuje doświadczenie, ale pozostawia poza opisem choćby fakt, że ludzie ci przez lata byli przyjaciółmi."
    ],
    "refs": [
      "民事"
    ]
  },
  "注意義務": {
    "title": "Dokąd płynie uwaga?",
    "parts": [
      [
        "注意",
        "chūi",
        "uwaga, ostrożność"
      ],
      [
        "義務",
        "gimu",
        "obowiązek"
      ]
    ],
    "text": [
      "注ぐ (そそぐ, sosogu) oznacza między innymi „nalewać” i „kierować ku czemuś”. W 水を注ぐ (みずをそそぐ, mizu o sosogu) płynie woda. W 注意を注ぐ (ちゅういをそそぐ, chūi o sosogu) ku czemuś kieruje się uwaga. W 注意 znak 意 odnosi się do umysłu, a w 義務 spotykają się 義, to, co słuszne lub należne, oraz 務, zadanie do wypełnienia."
    ],
    "question": "Jak stan umysłu staje się powinnością?",
    "reflection": [
      "Słyszę nagle fałszywy dźwięk. Moją uwagę przyciągnął sam. Kiedy stroję instrument przed wspólną próbą, mam celowo przysłuchać się każdej strunie. Dodanie 義務 wydobywa różnicę między tym, co samo zwraca uwagę, a tym, na co ze względu na innych powinienem ją skierować."
    ],
    "refs": [
      "chu",
      "gi"
    ]
  },
  "過失": {
    "title": "Czy każdy błąd jest tym samym?",
    "parts": [
      [
        "過",
        "ka",
        "uchybienie"
      ],
      [
        "失",
        "shitsu",
        "chybienie, utrata"
      ]
    ],
    "text": [
      "過 pojawia się w 過ぎる (すぎる, sugiru), „minąć, przekroczyć”, ale też w 過ち (あやまち, ayamachi), „błąd, przewinienie”. 失 w 失う (うしなう, ushinau) oznacza utratę, a w 失敗 (しっぱい, shippai) współtworzy pojęcie niepowodzenia. Przy 過失 uruchamiają się sensy uchybienia i chybienia. Nie da się go przełożyć jako „przekroczenie i strata”."
    ],
    "question": "W którym momencie opis staje się zarzutem?",
    "reflection": [
      "W zdaniu „pomyliłem datę” opisuję błąd. Mówiąc „zaniedbałem sprawdzenie daty”, odnoszę czynność do oczekiwanego standardu. Dobór słowa zmienia rodzaj odpowiedzi, o jaką ktoś może mnie poprosić. Teraz muszę wyjaśnić także, czy miałem sposób i powód, by sprawdzić kalendarz."
    ],
    "refs": [
      "過失"
    ]
  },
  "損害": {
    "title": "Co tracimy, a czemu dzieje się krzywda?",
    "parts": [
      [
        "損",
        "son",
        "strata, uszkodzenie"
      ],
      [
        "害",
        "gai",
        "szkoda, zagrożenie"
      ]
    ],
    "text": [
      "損をする (そんをする, son o suru) można powiedzieć o kimś, kto traci na transakcji. 害がある (がいがある, gai ga aru) mówi, że coś szkodzi. Zestawione w 損害 znaki oddają uszczerbek. Ich odrębne użycia pozwalają spojrzeć na sprawę z dwóch stron. Po jednej jest ktoś, komu czegoś ubyło, po drugiej coś, co wywarło szkodliwy wpływ."
    ],
    "question": "Względem jakiego świata mierzymy stratę?",
    "reflection": [
      "Jeśli koncert odwołano, muzyk może stracić honorarium, którego jeszcze nie dostał. Żeby mówić o tej stracie, porównujemy rzeczywistość ze scenariuszem, który nie nastąpił. Pozornie proste słowo „strata” wymaga więc czasem opowieści o tym, co mogło się wydarzyć."
    ],
    "refs": [
      "損害"
    ]
  },
  "因果関係": {
    "title": "Dlaczego skutek jest owocem?",
    "parts": [
      [
        "因果",
        "inga",
        "przyczyna i skutek"
      ],
      [
        "関係",
        "kankei",
        "związek"
      ]
    ],
    "text": [
      "因 (いん, in) oznacza przyczynę, a 果, czytane tutaj が (ga), skutek lub owoc. W 関係 pierwszy znak przywołuje 関わる (かかわる, kakawaru), „wiązać się z czymś”, drugi współtworzy pojęcie powiązania. W buddyjskim 因果応報 (いんがおうほう, inga ōhō) powracają następstwa dobrych i złych czynów. W języku badań 因果関係 można stosować także do związku temperatury z rozszerzaniem się metalu."
    ],
    "question": "Czy skutek jest zawsze czymś zasłużonym?",
    "reflection": [
      "Zdania „to wynik jego działania” i „spotkało go to, na co zasłużył” mogą odnosić się do jednego zdarzenia. W drugim dodajemy ocenę moralną. Zmiana otoczenia słowa 因果 uświadamia, jak łatwo między przyczynowością a sprawiedliwością dostrzec związek wymagający osobnego uzasadnienia."
    ],
    "refs": [
      "inga"
    ]
  },
  "立証": {
    "title": "Jak sprawić, żeby twierdzenie się ostało?",
    "parts": [
      [
        "立",
        "りっ",
        "ustanowić"
      ],
      [
        "証",
        "しょう",
        "dowód, świadectwo"
      ]
    ],
    "text": [
      "立つ (たつ, tatsu) to „stać”, a 立てる (たてる, tateru) może znaczyć „postawić, ustanowić, sformułować”. Mówimy 仮説を立てる (かせつをたてる, kasetsu o tateru), „postawić hipotezę”. 証 (あかし, akashi) oznacza dowód lub świadectwo. W 立証 znak 立 czytamy りっ, a małe っ słychać jako przedłużone sh na styku obu członów."
    ],
    "question": "Kiedy czyjeś przekonanie staje się dowodem dla innych?",
    "reflection": [
      "„Pamiętam, że padało” może mi zupełnie wystarczyć. Jeżeli rozmówca wątpi, mogę wskazać zapis ze stacji pogodowej. Przechodzę od opisu własnej pewności do przedstawienia czegoś, co druga osoba także może sprawdzić. Polski zwrot „twierdzenie się broni” podsuwa podobny obraz próby, którą ma ono wytrzymać."
    ],
    "refs": [
      "立証"
    ]
  },
  "説明責任": {
    "title": "Od jasności do zdawania sprawy",
    "parts": [
      [
        "説明",
        "setsumei",
        "wyjaśnienie"
      ],
      [
        "責任",
        "sekinin",
        "odpowiedzialność"
      ]
    ],
    "text": [
      "説く (とく, toku) znaczy „wyłożyć, objaśnić”, a 明るい (あかるい, akarui) „jasny”. W 明らか (あきらか, akiraka) jasność odnosi się również do tego, co oczywiste lub wyraźne. W 説明 spotykają się więc mówienie i czynienie zrozumiałym. Polski czasownik „wyjaśnić” korzysta z tej samej metafory światła. Dodanie 責任 wprowadza osobę, od której można oczekiwać takiego działania."
    ],
    "question": "Czy można wyjaśnić coś komuś, kto nadal nie rozumie?",
    "reflection": [
      "„Przedstawiłem wyjaśnienie” relacjonuje mój wysiłek. „Teraz wszystko jest dla niej jasne” mówi o skutku po stronie słuchaczki. Jeśli wymagam od kogoś 説明責任, mogę pytać zarówno o to, co powiedział, jak i o to, czy stworzył odbiorcy możliwość zrozumienia i zakwestionowania jego racji."
    ],
    "refs": [
      "説明"
    ]
  },
  "人工知能": {
    "title": "Co w inteligencji jest dziełem człowieka?",
    "parts": [
      [
        "人工",
        "jinkō",
        "wytworzone przez człowieka"
      ],
      [
        "知能",
        "chinō",
        "inteligencja"
      ]
    ],
    "text": [
      "人 czytamy tu じん (jin), choć w 人間 występowało にん (nin). 工 (こう, kō) odnosi się do pracy i wytwarzania. W 人工林 (じんこうりん, jinkōrin) chodzi o las zasadzony przez ludzi. Z kolei 知る (しる, shiru) znaczy „wiedzieć, poznać”, a 能 przypomina 能力 (のうりょく, nōryoku), „zdolność”. W 知能 ważna jest zdolność poznawcza, podczas gdy 知識 (ちしき, chishiki) nazywa wiedzę."
    ],
    "question": "Czy „sztuczny” znaczy „pozorny”?",
    "reflection": [
      "Las zasadzony przez człowieka jest lasem. Sztuczny kwiat może jedynie przypominać żywą roślinę. Kiedy mówimy „sztuczna inteligencja”, którą z tych relacji mamy na myśli? Budowa słowa wskazuje na ludzkie pochodzenie wytworu. Odpowiedź na pytanie o inteligencję wymaga określenia, po czym ją poznajemy."
    ],
    "refs": [
      "chino"
    ]
  },
  "AIエージェント": {
    "title": "Jak wygląda japońskie słowo bez kanji?",
    "parts": [
      [
        "AI",
        "ē-ai",
        "sztuczna inteligencja"
      ],
      [
        "エージェント",
        "ējento",
        "agent, wykonawca"
      ]
    ],
    "text": [
      "Pierwszą część czyta się nazwami liter, エーアイ (ē ai). Druga przybliża angielskie agent do japońskiego systemu dźwięków. W エージェント początkowe ー wydłuża e, a ジ z małym ェ tworzy ジェ (je). Końcowe ト (to) zawiera samogłoskę. Znaczenie rozpoznajemy w zapożyczonym wyrazie jako całości. Przypisywanie osobnej idei każdemu znakowi katakany prowadziłoby tu na manowce."
    ],
    "question": "Ile z człowieka przenosimy na program?",
    "reflection": [
      "Agent literacki reprezentuje autora, agent programowy może wykonywać wybrane zadania. Wspólna nazwa zachęca, by przenieść z pierwszego przypadku na drugi także lojalność, rozumienie interesu klienta czy zdolność do odmowy. Warto za każdym razem wskazać, które cechy rzeczywiście mają wspólny odpowiednik."
    ],
    "refs": [
      "エージェント"
    ]
  },
  "自律性": {
    "title": "Własna reguła, własny rytm",
    "parts": [
      [
        "自",
        "ji",
        "sam"
      ],
      [
        "律",
        "ritsu",
        "reguła, porządek"
      ],
      [
        "性",
        "sei",
        "właściwość"
      ]
    ],
    "text": [
      "律 występuje w 法律 (ほうりつ, hōritsu), „ustawie, prawie”, ale także w 音律 (おんりつ, onritsu), „stroju muzycznym”, i 旋律 (せんりつ, senritsu), „melodii”. W 自律 ważne jest kierowanie sobą zgodnie z regułą. Przyrostek 性 pozwala mówić o tej zdolności jako o właściwości podmiotu. W 自動化 po tym samym 自 stoi 動, czyli ruch. Otrzymujemy dwa różne sposoby bycia „samodzielnym”."
    ],
    "question": "Kto ustala regułę, według której działam?",
    "reflection": [
      "Metronom sam wybija rytm po włączeniu. Muzyk potrafi utrzymać tempo bez metronomu, ale może też uznać, że ostatnią frazę trzeba zagrać wolniej. W tym porównaniu odróżniamy wykonywanie reguły, jej przyswojenie i zdolność do jej rewizji. Muzyczna analogia pomaga postawić pytanie o autonomię, choć sama go nie rozstrzyga."
    ],
    "refs": [
      "ritsu"
    ]
  },
  "主体": {
    "title": "Czy w podmiocie ukrywa się ciało?",
    "parts": [
      [
        "主",
        "shu",
        "główny, centralny"
      ],
      [
        "体",
        "tai",
        "byt, całość"
      ]
    ],
    "text": [
      "主 jako ぬし (nushi) może znaczyć „właściciel”, a jako おも (omo) wskazuje na to, co główne. 体 samodzielnie czytamy からだ (karada), „ciało”. W złożeniach ma też sens rzeczy lub podstawy, jak w 物体 (ぶったい, buttai), „obiekcie fizycznym”, i 実体 (じったい, jittai), „substancji, rzeczywistej postaci”. W 主体 chodzi o centralnego uczestnika działania. Przekład „główne ciało” gubi tę funkcję."
    ],
    "question": "Czy każdy podmiot musi mieć ciało?",
    "reflection": [
      "Pytanie nasuwa sam zapis. Możemy jednak powiedzieć, że podmiotem przedsięwzięcia jest społeczność. Wspólnego ciała w dosłownym sensie nie znajdziemy. Znak 体 pozwala pomyśleć o wielu osobach jako o pewnej całości. Pozostaje wyjaśnić, co sprawia, że ich działania przypisujemy jednemu podmiotowi."
    ],
    "refs": [
      "tai"
    ]
  },
  "法主体": {
    "title": "Jak prawo zmienia sens słowa „podmiot”?",
    "parts": [
      [
        "法",
        "hō",
        "prawo"
      ],
      [
        "主体",
        "shutai",
        "podmiot"
      ]
    ],
    "text": [
      "法 pojawia się też w 方法 (ほうほう, hōhō), „metodzie”, i 文法 (ぶんぽう, bunpō), „gramatyce”. Tu wyznacza dziedzinę prawa. W członie 主体 znak 主 wyróżnia to, co główne, a 体 może wskazywać pewną całość. Zestaw jeszcze 主語 (しゅご, shugo), podmiot zdania, oraz 主観 (しゅかん, shukan), subiektywny punkt widzenia. W polskich przekładach powraca „podmiot”, za każdym razem w innej roli."
    ],
    "question": "Co istnieje dzięki temu, że to uznajemy?",
    "reflection": [
      "Grupa muzyków może wspólnie grać, zanim założy stowarzyszenie. Po jego zarejestrowaniu te same osoby nadal stoją na scenie, ale umowę może już zawierać stowarzyszenie posiadające osobowość prawną. Wyrażenie 法主体 skłania do pytania o byty, których jedność zależy od społecznie uznanych reguł."
    ],
    "refs": [
      "tai"
    ]
  },
  "規範": {
    "title": "Co łączy cyrkiel i formę odlewniczą?",
    "parts": [
      [
        "規",
        "ki",
        "reguła, miara"
      ],
      [
        "範",
        "han",
        "wzór, forma"
      ]
    ],
    "text": [
      "Wśród znaczeń 規 znajdziesz cyrkiel do kreślenia okręgów. To samo kanji występuje w 定規 (じょうぎ, jōgi), „linijce”. 範 może oznaczać formę odlewniczą lub wzorzec, jak w 模範 (もはん, mohan), „przykładzie do naśladowania”. Oba pola znaczeniowe można zestawić z polskimi „miarą” i „wzorem”. Mamy dwa konkretne obrazy tego, co nadaje rzeczom określony kształt."
    ],
    "question": "Czy norma służy do oceniania, czy do kształtowania?",
    "reflection": [
      "Cyrklem mogę sprawdzić, czy punkty są równo oddalone od środka, albo samemu nakreślić okrąg. Podobnie reguła może pomagać mi oceniać cudzą wypowiedź po fakcie, a także uczyć mnie, jak formułować własną. To dwa sposoby działania normy, które łatwo przeoczyć, gdy opisuje się ją wyłącznie jako nakaz."
    ],
    "refs": [
      "ki",
      "hanm"
    ]
  },
  "代替": {
    "title": "Co musi pozostać, żeby można było coś zastąpić?",
    "parts": [
      [
        "代",
        "dai",
        "w czyimś miejscu"
      ],
      [
        "替",
        "tai",
        "wymiana"
      ]
    ],
    "text": [
      "代わる (かわる, kawaru) to zająć czyjeś miejsce, jak wtedy, gdy ktoś zastępuje kolegę w pracy. 替える (かえる, kaeru) oznacza wymianę jednego elementu na drugi, jak w 着替える (きがえる, kigaeru), „przebrać się”. W 代替 oba znaki zbiegają się wokół zamiany. Porównaj 代理 (だいり, dairi), działanie w czyimś imieniu, oraz 交替 (こうたい, kōtai), zmianę osób pełniących tę samą funkcję."
    ],
    "question": "Czy nagranie zastępuje muzyka?",
    "reflection": [
      "Jeżeli chodzi o ćwiczenie partii wokalnej w domu, nagrany akompaniament może wystarczyć. Jeżeli chodzi o improwizację, nagranie nie odpowie na zmianę frazy. Sąd „A zastępuje B” zawiera zatem ukryte pytanie „pod jakim względem?”. Odpowiedź decyduje o trafności porównania."
    ],
    "refs": [
      "代替"
    ]
  },
  "間柄": {
    "title": "Jaki charakter ma to, co jest między nami?",
    "parts": [
      [
        "間",
        "aida",
        "pomiędzy, więź"
      ],
      [
        "柄",
        "gara",
        "charakter, rodzaj"
      ]
    ],
    "text": [
      "間 czytane あいだ (aida) może być odstępem między domami, czasem trwania rozmowy lub relacją między osobami. Odczyt ま (ma) spotkasz przy pauzie w grze aktora albo muzyka. W 人間 (にんげん, ningen) ten znak brzmi gen. Te odczyty należą do różnych słów i nie można ich swobodnie zamieniać.",
      "柄 (がら, gara) oznacza m.in. deseń tkaniny i charakter czegoś. Porównaj 人柄 (ひとがら, hitogara), „charakter człowieka”, z 間柄 (あいだがら, aidagara), „rodzajem więzi”. Gdy wymienimy 人 na 間, pytanie „jaki on jest?” zmienia się w „co nas łączy?”. Właśnie w tej parze najlepiej widać, co zapis może dać filozofowi."
    ],
    "question": "Gdzie znajduje się zaufanie?",
    "reflection": [
      "Watsuji Tetsurō uczynił z 間柄 ważne pojęcie etyki. Rozważ dwoje muzyków improwizujących razem. Każde potrafi grać samodzielnie, lecz to, ile swobody jedno zostawia drugiemu, ujawnia się dopiero w ich wspólnej grze. Pauza jednego może być zaproszeniem dla drugiego. Można ją opisać jako 間 (ma), a utrwalony między nimi sposób współdziałania jako aspekt 間柄. Przykład muzyczny jest ilustracją tej różnicy."
    ],
    "refs": [
      "aida",
      "ma",
      "gara",
      "watsuji"
    ]
  },
  "無我": {
    "title": "Co zostaje, kiedy zanegujemy „ja”?",
    "parts": [
      [
        "無",
        "mu",
        "brak"
      ],
      [
        "我",
        "ga",
        "ja, jaźń"
      ]
    ],
    "text": [
      "無 w 無言 (むごん, mugon) wskazuje na milczenie, dosłownie brak słów. 我 jako われ (ware) może być literackim „ja”, a w 自我 (じが, jiga) współtworzy pojęcie ego. W buddyjskim 無我, odpowiedniku sanskryckiego anātman, kluczowe jest pytanie, jakiego „ja” istnieniu się zaprzecza. Przekład „brak trwałej, niezależnej jaźni” dopowiada to, czego dwa znaki same nie precyzują."
    ],
    "question": "Czy można mówić „ja” i przyjmować 無我?",
    "reflection": [
      "Każdy z rozmówców może użyć słowa „ja”, a za każdym razem wskaże ono kogoś innego. Wypowiedź działa, jeżeli wiemy, kto mówi. Do tego celu nie trzeba rozstrzygać, czy w mówiącym istnieje niezmienny rdzeń. Filozofia języka pozwala tu oddzielić funkcję zaimka od pytania o naturę osoby."
    ],
    "refs": [
      "mugaJP"
    ]
  }
};
