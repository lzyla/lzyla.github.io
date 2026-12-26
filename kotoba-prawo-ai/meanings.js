// Original Polish commentary and translation examples. References indicate further reading.
const translationSources = {
  "osad": [
    "WSJP PAN · osąd",
    "https://wsjp.pl/haslo/podglad/112592/osad"
  ],
  "kettei": [
    "Kotobank · 決定",
    "https://kotobank.jp/word/決定-59687"
  ],
  "autoOECD": [
    "OECD · Definicja systemu AI",
    "https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/03/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system_3c815e51/623da898-en.pdf#page=6"
  ],
  "agents": [
    "OECD · Agenci AI",
    "https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/02/the-agentic-ai-landscape-and-its-conceptual-foundations_a9d4b451/396cf758-en.pdf#page=11"
  ],
  "gdprEN": [
    "EUR-Lex · GDPR (EN)",
    "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/"
  ],
  "mandateEN": [
    "Civil Code · art. 643–644 (EN)",
    "https://www.japaneselawtranslation.go.jp/ja/laws/download/4848/09/m29Aa000890504en15.0_r3A37.pdf#page=160"
  ],
  "civilEN": [
    "Civil Code · Japonia (EN)",
    "https://www.japaneselawtranslation.go.jp/en/laws/download/4848/09/m29Aa000890504en15.0_r3A37.pdf"
  ],
  "appiEN": [
    "APPI · Przekład angielski",
    "https://www.japaneselawtranslation.go.jp/ja/laws/download/4241/09/h15Aa000570305en14.0_r3A37.pdf"
  ],
  "drafting": [
    "JLT · Przekład nazw ustaw",
    "https://www.japaneselawtranslation.go.jp/en/infos/download/1#page=32"
  ],
  "reviewEN": [
    "Administrative Complaint Review Act · art. 6",
    "https://www.japaneselawtranslation.go.jp/ja/laws/download/2984/14/h26Aa000680104je11.0.pdf#page=5"
  ],
  "judgment": [
    "Cambridge · judgment",
    "https://dictionary.cambridge.org/dictionary/english/judgment"
  ],
  "acc": [
    "Cambridge · accountability",
    "https://dictionary.cambridge.org/dictionary/english/accountability"
  ],
  "oversight": [
    "Cambridge · oversight",
    "https://dictionary.cambridge.org/dictionary/english/oversight"
  ],
  "damages": [
    "Cornell Wex · damages",
    "https://www.law.cornell.edu/wex/damages"
  ],
  "cause": [
    "Cornell Wex · cause",
    "https://www.law.cornell.edu/wex/cause"
  ],
  "duty": [
    "Cornell Wex · duty of care",
    "https://www.law.cornell.edu/wex/duty_of_care"
  ],
  "negligence": [
    "Cornell Wex · negligence",
    "https://www.law.cornell.edu/wex/negligence"
  ],
  "proofEN": [
    "Cornell Wex · burden of proof",
    "https://www.law.cornell.edu/wex/burden_of_proof"
  ],
  "rights": [
    "Stanford · Legal Rights",
    "https://plato.stanford.edu/entries/legal-rights/"
  ],
  "eq": [
    "Stanford · Discrimination",
    "https://plato.stanford.edu/entries/discrimination/"
  ],
  "agency": [
    "Stanford · Agency",
    "https://plato.stanford.edu/entries/agency/"
  ],
  "intelligence": [
    "Stanford · Artificial Intelligence",
    "https://plato.stanford.edu/entries/artificial-intelligence/"
  ],
  "moral": [
    "Stanford · Moral Responsibility",
    "https://plato.stanford.edu/entries/moral-responsibility/"
  ],
  "norms": [
    "Stanford · Social Norms",
    "https://plato.stanford.edu/entries/social-norms/"
  ],
  "kant": [
    "Stanford · Kant’s Moral Philosophy",
    "https://plato.stanford.edu/entries/kant-moral/"
  ],
  "ningenHist": [
    "日本国語大辞典 · Historia słowa 人間",
    "https://kotobank.jp/word/人間-110802"
  ],
  "ningenRinri": [
    "Watsuji · Fragment Etyki z komentarzem",
    "https://www.historist.jp/articles/entry/philosophy/006355/"
  ]
};
const meanings = {
  "判断": {
    "en": "judgment, assessment, decision",
    "title": "Co właściwie zostało rozstrzygnięte?",
    "text": [
      "Ktoś patrzy na ciemne chmury i uznaje, że będzie padać. To już jest 判断, choć wciąż nie zdecydował, czy zabrać parasol. Po polsku powiedzielibyśmy „ocenił sytuację” albo „uznał, że…”. Książkowy „osąd” sugeruje namysł i łatwo przywodzi na myśl ocenę czyjegoś postępowania.",
      "W logice zdanie „Ta umowa jest ważna” wyraża sąd. W rozmowie o działaniu 判断 może też zamknąć namysł i uzasadniać przekład „decyzja”. Angielskie judgment obejmuje ponadto zdolność trafnego oceniania i orzeczenie sądu. Gdy chodzi konkretnie o wyrok, szukaj w japońskim słowa 判決 (hanketsu). Z kolei w 姓名判断 zachował się sens przepowiadania pomyślności lub pecha. Tutaj tłumacz musi odłożyć na bok zarówno „osąd”, jak i „decyzję”."
    ],
    "examples": [
      [
        "状況を判断する",
        "jōkyō o handan suru",
        "ocenić sytuację",
        "assess the situation"
      ],
      [
        "危険だと判断した",
        "kiken da to handan shita",
        "uznałem, że to niebezpieczne",
        "I judged it to be dangerous"
      ],
      [
        "判断を任せる",
        "handan o makaseru",
        "pozostawić komuś decyzję",
        "leave it to someone’s judgment"
      ],
      [
        "姓名判断",
        "seimei handan",
        "wróżenie z imienia i nazwiska",
        "fortune-telling based on a person’s name"
      ]
    ],
    "refs": [
      "handan",
      "osad",
      "judgment"
    ]
  },
  "人間の判断": {
    "en": "human judgment",
    "title": "Człowiek, świat ludzi i to, co między nami",
    "text": [
      "人間 (ningen) może nazywać zarówno człowieka, jak i świat, w którym żyją ludzie. Po polsku potrzebujemy tu dwóch wyrażeń. Podobnie po angielsku odróżnimy human being od human realm. W japońskim oba znaczenia mają ten sam zapis i mogą mieć tę samą wymowę.",
      "W dawnym języku buddyjskim 人間 oznaczało sferę ludzkiego istnienia, jedną z sześciu sfer odradzania się istot. Słownik Nihon kokugo daijiten przytacza pod odczytem ningen przykład z 984 roku, w którym mowa o świecie ludzi. W innym przykładzie, z około 1120 roku, ludzie różnią się od istot niebiańskich tym, że mrugają. Nazwa świata służy tu już do nazwania jego mieszkańców.",
      "Skąd zatem „pomiędzy”? W wyrażeniu 人と人の間 (hito to hito no aida) znak 間 wskazuje na to, co jest między człowiekiem a człowiekiem. Watsuji Tetsurō w swojej Etyce pyta, jak ten wspólny świat współtworzy każdego z nas. Dobrym przykładem jest obietnica. Mogę sam postanowić, że jutro przyjdę. Gdy obiecuję to tobie, zyskujesz podstawę, żeby oczekiwać mojego przyjścia. Ta powinność powstaje między nami.",
      "W rozmowie o AI 人間の判断 znaczy zwykle „osąd człowieka”. Przekład wskazuje, kto ocenia. Filozofia Watsujiego pozwala postawić kolejne pytanie. Jeśli pracownik zatwierdza wynik algorytmu, lecz osoba, której sprawę rozstrzyga, nie może przedstawić mu swoich racji, co pozostaje z międzyludzkiego wymiaru osądu? To współczesne zastosowanie tej myśli do AI."
    ],
    "examples": [
      [
        "人間",
        "ningen",
        "człowiek, istota ludzka",
        "a human being"
      ],
      [
        "人間",
        "ningen / jinkan",
        "świat ludzi, sfera ludzka",
        "the human realm"
      ],
      [
        "人と人の間",
        "hito to hito no aida",
        "to, co jest pomiędzy ludźmi",
        "what lies between people"
      ],
      [
        "間柄",
        "aidagara",
        "relacja międzyludzka, u Watsujiego także „bycie pomiędzy”",
        "relationship, betweenness"
      ],
      [
        "人間の判断に委ねる",
        "ningen no handan ni yudaneru",
        "pozostawić ocenie człowieka",
        "leave it to human judgment"
      ],
      [
        "担当者の判断で",
        "tantōsha no handan de",
        "według uznania osoby prowadzącej sprawę",
        "at the discretion of the person in charge"
      ],
      [
        "人道的な判断",
        "jindōteki na handan",
        "decyzja podyktowana względami humanitarnymi",
        "a decision on humanitarian grounds"
      ]
    ],
    "refs": [
      "ningenHist",
      "ningen",
      "ningenRinri",
      "watsuji",
      "judgment"
    ]
  },
  "意思決定": {
    "en": "decision-making",
    "title": "Proces, wybór i jego wynik",
    "text": [
      "Przy stole sześć osób rozważa trzy propozycje, głosuje i wybiera jedną. Badacz, który pyta o 意思決定, może mieć na myśli całą drogę do wyboru. Dziennikarz pytający o treść 決定 chce zwykle usłyszeć, co ostatecznie ustalono. Polszczyzna pozwala odróżnić „podejmowanie decyzji” od „podjęcia decyzji” również za pomocą aspektu.",
      "Angielskie decision-making sprawdza się w opisie procedury lub zdolności. Przy jednym zakończonym wyborze naturalniej wypada make a decision. Dosłowne „ustalenie woli” zaciera fakt, że w japońskim podmiotem może być zarząd, komitet albo cała organizacja."
    ],
    "examples": [
      [
        "意思決定に参加する",
        "ishi kettei ni sanka suru",
        "uczestniczyć w podejmowaniu decyzji",
        "take part in decision-making"
      ],
      [
        "意思決定能力",
        "ishi kettei nōryoku",
        "zdolność podejmowania decyzji",
        "decision-making capacity"
      ],
      [
        "決定を発表する",
        "kettei o happyō suru",
        "ogłosić decyzję",
        "announce a decision"
      ]
    ],
    "refs": [
      "意思",
      "kettei"
    ]
  },
  "自動化": {
    "en": "automation",
    "title": "Czy coś działa samo, czy ktoś to zautomatyzował?",
    "text": [
      "Automatyczne drzwi mogą od lat działać tak samo. Gdy sklep zastępuje otwieranie ręczne czujnikiem, opisujemy zmianę jako 自動化. Polski rzeczownik „automatyzacja” i angielski automation pozwalają mówić zarówno o wdrażaniu tej zmiany, jak i o osiągniętym stopniu automatyzacji.",
      "W nazwie funkcji wystarczy zwykle 自動, po polsku „automatyczny”, po angielsku automatic. W opisie wdrożenia pojawia się czasownik 自動化する. Warto nazwać jego dopełnienie. Automatyzacja wysyłania powiadomień mówi bardzo mało o tym, kto ustala ich treść."
    ],
    "examples": [
      [
        "自動ドア",
        "jidō doa",
        "drzwi automatyczne",
        "automatic doors"
      ],
      [
        "集計を自動化する",
        "shūkei o jidōka suru",
        "zautomatyzować podliczanie wyników",
        "automate the tallying of results"
      ]
    ],
    "refs": [
      "自動化",
      "autoOECD"
    ]
  },
  "自動化された意思決定": {
    "en": "automated decision-making",
    "title": "Która część decyzji przebiega automatycznie?",
    "text": [
      "Program może porządkować zgłoszenia, proponować kolejność albo sam odrzucać część kandydatur. W języku potocznym wszystkie trzy czynności bywają opisywane jako „automatyzacja rekrutacji”. W przekładzie trzeba ustalić, czy wykonawca mówi o wsparciu, czy o samym rozstrzygnięciu.",
      "Angielskie automated decision-making eksponuje proces. „Zautomatyzowana decyzja” skraca go do wyniku. W art. 22 ust. 1 RODO osobne znaczenie mają słowo „wyłącznie” oraz rodzaj wpływu na osobę. Sam japoński imiesłów 自動化された nie zawiera tych warunków."
    ],
    "examples": [
      [
        "意思決定を支援する",
        "ishi kettei o shien suru",
        "wspomagać podejmowanie decyzji",
        "support decision-making"
      ],
      [
        "意思決定を完全に自動化する",
        "ishi kettei o kanzen ni jidōka suru",
        "w pełni zautomatyzować podejmowanie decyzji",
        "fully automate decision-making"
      ]
    ],
    "refs": [
      "gdpr",
      "eu",
      "gdprEN"
    ]
  },
  "関与": {
    "en": "involvement, participation",
    "title": "Udział, wpływ czy uwikłanie?",
    "text": [
      "Polskie „miał z tym coś wspólnego” pozwala mówić o związku ze sprawą bez wskazywania roli. Podobnie działa 関与. W opisie konsultacji naturalnie brzmi „udział”, podczas gdy w relacji o skandalu można usłyszeć sugestię uwikłania. Tę sugestię wnosi przedmiot rozmowy.",
      "Angielskie involvement zachowuje tę nieokreśloność. Participation łatwiej sugeruje czynny udział, a complicity wnosi zarzut współudziału w czymś nagannym. Gdy raport stwierdza jedynie 人間の関与, przekład „kontrola człowieka” dopisuje mu władzę nad wynikiem."
    ],
    "examples": [
      [
        "政策決定への関与",
        "seisaku kettei e no kan’yo",
        "udział w kształtowaniu polityki",
        "involvement in policymaking"
      ],
      [
        "事件への関与を否定する",
        "jiken e no kan’yo o hitei suru",
        "zaprzeczyć, że miało się związek ze sprawą",
        "deny involvement in the incident"
      ]
    ],
    "refs": [
      "関与",
      "profile"
    ]
  },
  "人間の介入": {
    "en": "human intervention",
    "title": "Kiedy człowiek wkracza w bieg zdarzeń?",
    "text": [
      "Obserwator może przez godzinę śledzić pracę systemu. Gdy wstrzymuje wykonanie polecenia, łatwo wskazać moment 介入. W polskim „interwencja” sugeruje często potrzebę naprawy sytuacji, „ingerencja” może wyrażać zastrzeżenie, a „wkroczenie” podkreśla sam moment działania.",
      "W opisie procedury human intervention może polegać również na ponownym rozważeniu sprawy zakończonym podtrzymaniem wyniku. Angielskie human oversight obejmuje nadzór także wtedy, gdy nikt jeszcze nie musiał interweniować. Aby oddać tę różnicę, zapytaj, czy mowa o gotowości do działania, czy o działaniu."
    ],
    "examples": [
      [
        "人間の介入を求める",
        "ningen no kainyū o motomeru",
        "zażądać interwencji człowieka",
        "request human intervention"
      ],
      [
        "人間の介入なしに",
        "ningen no kainyū nashi ni",
        "bez ingerencji człowieka",
        "without human intervention"
      ]
    ],
    "refs": [
      "profile",
      "gdprEN"
    ]
  },
  "委任": {
    "en": "entrustment, delegation, mandate",
    "title": "Co powierzam drugiej osobie?",
    "text": [
      "Powierzając komuś prowadzenie negocjacji, mogę przekazać mu zadanie, pozostawiając sobie decyzję o podpisaniu umowy. Polskie „zlecić”, „powierzyć” i „upoważnić” rozkładają akcenty inaczej. Ostatnie słowo sugeruje, że druga osoba uzyskała uprawnienie do działania.",
      "W japońskim kodeksie cywilnym art. 643 ujmuje 委任 jako umowę dotyczącą dokonania czynności prawnej. Angielski przekład stosuje mandate. W tekście o zarządzaniu wygodniejsze bywa delegation. Gdy autor pisze o powierzeniu zadania agentowi AI, sprawdź, czy w ogóle opisuje umowę między stronami."
    ],
    "examples": [
      [
        "交渉を委任する",
        "kōshō o inin suru",
        "powierzyć prowadzenie negocjacji",
        "entrust someone with negotiations"
      ],
      [
        "委任契約",
        "inin keiyaku",
        "umowa zlecenia w prawie japońskim",
        "contract of mandate"
      ],
      [
        "委任状",
        "ininjō",
        "pełnomocnictwo jako dokument",
        "power of attorney"
      ]
    ],
    "refs": [
      "委任",
      "mandate",
      "mandateEN"
    ]
  },
  "権限": {
    "en": "authority, powers, permissions",
    "title": "Co wolno zrobić w danej roli?",
    "text": [
      "Ten sam pracownik może mieć możliwość technicznego usunięcia akt i nie mieć kompetencji do zarządzenia ich usunięcia. W obu rozmowach padnie 権限. O wyborze między „uprawnieniem”, „kompetencją” i „dostępem” decyduje to, skąd bierze się możliwość działania.",
      "W angielskim authority dobrze opisuje umocowanie do podjęcia decyzji, powers często wylicza kompetencje organu, a permissions to ustawienia dostępu. Polskie „kompetencje” ma jeszcze sens fachowości. Jeśli chodzi o wiedzę i umiejętności eksperta, szukaj raczej 能力 (nōryoku)."
    ],
    "examples": [
      [
        "決定権限を持つ",
        "kettei kengen o motsu",
        "mieć uprawnienie do decydowania",
        "have the authority to decide"
      ],
      [
        "アクセス権限を変更する",
        "akusesu kengen o henkō suru",
        "zmienić uprawnienia dostępu",
        "change access permissions"
      ]
    ],
    "refs": [
      "ken",
      "rights"
    ]
  },
  "監督": {
    "en": "supervision, oversight, director, manager",
    "title": "Nazwa czynności czy osoby?",
    "text": [
      "W zdaniu o pracy pod czyimś nadzorem 監督 oznacza funkcję. W napisach końcowych filmu po tym samym wyrazie znajdziemy nazwisko reżysera. W sporcie może chodzić o trenera prowadzącego zespół. Japońszczyzna pozwala przejść od roli do osoby bez zmiany formy wyrazu.",
      "Angielskie supervision dobrze pasuje do bezpośredniego doglądania pracy, oversight do nadzoru instytucjonalnego. Uwaga na rodzajnik. W opisie audytu an oversight może oznaczać przeoczenie. Sformułowanie human oversight w dyskusji o AI dotyczy sprawowania nadzoru."
    ],
    "examples": [
      [
        "監督の下で働く",
        "kantoku no moto de hataraku",
        "pracować pod nadzorem",
        "work under supervision"
      ],
      [
        "映画監督",
        "eiga kantoku",
        "reżyser filmowy",
        "film director"
      ],
      [
        "代表チームの監督",
        "daihyō chīmu no kantoku",
        "selekcjoner reprezentacji",
        "national team coach"
      ]
    ],
    "refs": [
      "監督",
      "oversight"
    ]
  },
  "権利": {
    "en": "right, entitlement",
    "title": "Dlaczego po polsku dwa razy mówimy „prawo”?",
    "text": [
      "W zdaniu „Prawo chroni moje prawo do prywatności” pierwsze „prawo” oznacza porządek norm, drugie nazywa to, co mi przysługuje. W japońskim rozdzielimy je na 法 i 権利, w angielskim na law i right. Różnica, którą polski prawnik dopowiada przymiotnikiem „podmiotowe”, tutaj jest widoczna w samym rzeczowniku.",
      "Przy konkretnym świadczeniu angielskie entitlement może podkreślać, że dana osoba spełnia warunki jego otrzymania. Słowo claim bywa z kolei roszczeniem lub twierdzeniem. Zanim tak przetłumaczysz 権利, sprawdź, czy tekst wskazuje kogoś, od kogo można czegoś żądać."
    ],
    "examples": [
      [
        "権利を行使する",
        "kenri o kōshi suru",
        "korzystać z przysługującego prawa",
        "exercise a right"
      ],
      [
        "権利を放棄する",
        "kenri o hōki suru",
        "zrzec się prawa",
        "waive a right"
      ]
    ],
    "refs": [
      "rights",
      "constitution"
    ]
  },
  "法的保障": {
    "en": "legal protection, legal safeguards, legal guarantee",
    "title": "Co gwarantuje prawo?",
    "text": [
      "„Gwarancja prawna” może nazywać to, że wolność jest chroniona przez prawo, albo konkretny sposób jej ochrony. Przy pierwszym odczytaniu naturalne jest legal protection. Przy drugim, gdy wylicza się kontrolę, możliwość wysłuchania i odwołanie, sprawdzają się „gwarancje proceduralne” i procedural safeguards.",
      "Angielskie guarantee łatwo odczytać jako zapewnienie określonego wyniku. Dlatego warto sprawdzić, co dokładnie podlega ochronie. Gwarancja wysłuchania zainteresowanej osoby pozostawia otwartą kwestię korzystnego dla niej rozstrzygnięcia. Japońskie 保証 na karcie gwarancyjnej ma tę samą wymowę co 保障."
    ],
    "examples": [
      [
        "自由の法的保障",
        "jiyū no hōteki hoshō",
        "prawna ochrona wolności",
        "legal protection of freedom"
      ],
      [
        "手続的保障",
        "tetsuzukiteki hoshō",
        "gwarancje proceduralne",
        "procedural safeguards"
      ],
      [
        "品質保証",
        "hinshitsu hoshō",
        "zapewnienie jakości",
        "quality assurance"
      ]
    ],
    "refs": [
      "guar",
      "gdprEN"
    ]
  },
  "個人情報": {
    "en": "personal information",
    "title": "Czy informacja musi być prywatna?",
    "text": [
      "Kiedy ktoś w rozmowie nie chce ujawniać 個人情報, po polsku może powiedzieć „to moje prywatne sprawy”. W formularzu lepiej zwykle napisać „dane osobowe”. Opublikowane nazwisko autora tekstu również może identyfikować człowieka. Oś „publiczne–prywatne” przecina więc podział na informacje dotyczące osoby i pozostałe.",
      "W japońskiej ustawie APPI ważne są m.in. odniesienie do żyjącej osoby i możliwość jej identyfikacji, także przez łatwe zestawienie z innymi informacjami, lub obecność ustawowego kodu identyfikacyjnego. W tekście porównawczym warto konsekwentnie rozróżniać 個人情報 (personal information) i 個人データ (personal data)."
    ],
    "examples": [
      [
        "個人情報の取扱い",
        "kojin jōhō no toriatsukai",
        "postępowanie z informacjami osobowymi",
        "handling of personal information"
      ],
      [
        "個人情報を入力する",
        "kojin jōhō o nyūryoku suru",
        "wpisać swoje dane",
        "enter personal details"
      ]
    ],
    "refs": [
      "appi",
      "appiEN"
    ]
  },
  "個人情報保護法": {
    "en": "Act on the Protection of Personal Information, APPI",
    "title": "Kiedy nazwa ustawy staje się skrótem?",
    "text": [
      "Rozbudowaną nazwę 個人情報の保護に関する法律 można rozwinąć jako „ustawa dotycząca ochrony informacji osobowych”. W codziennym obiegu wypadają łączniki gramatyczne, a 法 wystarcza do rozpoznania tytułu. Po polsku podobny skrót stosujemy, mówiąc „ustawa o ochronie danych”.",
      "W pracy porównawczej dodaj przy pierwszym użyciu „japońska” i angielski skrót APPI. Angielskie Act wskazuje na konkretną ustawę. Zwrot Japanese data protection law może obejmować szerszą dziedzinę prawa. Przełożenie obu zwrotów identycznie zaciera zakres omawianych źródeł."
    ],
    "examples": [
      [
        "個人情報保護法の改正",
        "kojin jōhō hogohō no kaisei",
        "nowelizacja japońskiej ustawy o ochronie informacji osobowych",
        "amendment to the APPI"
      ],
      [
        "個人情報保護法に基づく",
        "kojin jōhō hogohō ni motozuku",
        "na podstawie APPI",
        "under the APPI"
      ]
    ],
    "refs": [
      "appiEN",
      "drafting"
    ]
  },
  "個人データ": {
    "en": "personal data",
    "title": "Co się zmienia po wpisaniu informacji do rejestru?",
    "text": [
      "Wyobraź sobie nazwisko i telefon na luźnej kartce. Potem te same informacje trafiają do uporządkowanego rejestru klientów, w którym można wyszukać konkretną osobę. Treść pozostaje identyczna. W terminologii APPI istotne staje się to, czy informacje tworzą część ustawowo określonej bazy lub podobnego zbioru.",
      "Angielskie personal data i polskie „dane osobowe” występują też w RODO. Tam przy definiowaniu danych pytamy, czy informacja dotyczy zidentyfikowanej lub możliwej do zidentyfikowania osoby fizycznej. Kwestia zbioru przy przetwarzaniu ręcznym pojawia się osobno, w przepisie o zakresie stosowania. Przy porównaniu podaj nazwę aktu."
    ],
    "examples": [
      [
        "個人データの第三者提供",
        "kojin dēta no daisansha teikyō",
        "udostępnienie danych osobowych osobie trzeciej",
        "provision of personal data to a third party"
      ],
      [
        "保有個人データ",
        "hoyū kojin dēta",
        "dane osobowe będące w dyspozycji podmiotu w rozumieniu APPI",
        "retained personal data"
      ]
    ],
    "refs": [
      "appi",
      "appiEN",
      "gdprEN"
    ]
  },
  "同意": {
    "en": "agreement, consent",
    "title": "Co robię, gdy mówię „zgadzam się”?",
    "text": [
      "„Zgadzam się z lekarzem” i „zgadzam się na zabieg” różnią się jednym przyimkiem i rodzajem działania. W pierwszym zdaniu podzielam pogląd. W drugim pozwalam coś zrobić. Japońskie に może wystąpić w obu konstrukcjach, więc trzeba przyjrzeć się temu, co je poprzedza.",
      "Angielski pomaga wychwycić zmianę. Z opinią zwykle agree with, na działanie consent to. Rzeczownik agreement może też oznaczać umowę. Przy czytaniu formularza oddziel samo potwierdzenie lektury, np. 確認しました, od oświadczenia o zgodzie na konkretną czynność."
    ],
    "examples": [
      [
        "その意見に同意する",
        "sono iken ni dōi suru",
        "zgadzać się z tą opinią",
        "agree with that view"
      ],
      [
        "手術に同意する",
        "shujutsu ni dōi suru",
        "wyrazić zgodę na operację",
        "consent to surgery"
      ],
      [
        "同意を撤回する",
        "dōi o tekkai suru",
        "wycofać zgodę",
        "withdraw consent"
      ]
    ],
    "refs": [
      "同意",
      "gdprEN"
    ]
  },
  "法的効果": {
    "en": "legal effect, legal consequence",
    "title": "Czy „skuteczny” znaczy „wywołujący skutek”?",
    "text": [
      "Po polsku skuteczny argument przekonuje słuchacza, a skuteczne wypowiedzenie umowy może doprowadzić do jej zakończenia, choć nikogo nie przekonało. 法的効果 kieruje uwagę na to, co z daną czynnością wiąże prawo. W zdaniu o wypowiedzeniu lepiej czasem nazwać wprost zmianę sytuacji stron.",
      "W angielskim legal effect opisuje działanie prawne, effectiveness mówi o osiąganiu celu. Art. 22 RODO zestawia skutki prawne z innym podobnie istotnym wpływem na osobę. Zastąpienie obu „konsekwencjami prawnymi” usuwa z przekładu drugą możliwość."
    ],
    "examples": [
      [
        "法的効果を生じる",
        "hōteki kōka o shōjiru",
        "wywołać skutek prawny",
        "produce a legal effect"
      ],
      [
        "政策の効果を測る",
        "seisaku no kōka o hakaru",
        "mierzyć skuteczność polityki",
        "measure the effectiveness of a policy"
      ]
    ],
    "refs": [
      "効果",
      "gdprEN"
    ]
  },
  "異議": {
    "en": "objection, dissent, challenge",
    "title": "Kiedy „nie zgadzam się” staje się sprzeciwem?",
    "text": [
      "Przewodniczący pyta, czy ktoś ma zastrzeżenia. Odpowiedź 異議なし pozwala przejść dalej, choć nie dowodzi entuzjazmu wszystkich obecnych. Po polsku „nie zgłaszam sprzeciwu” pozostawia więcej miejsca na prywatną odmienność zdań niż „popieram”. Angielskie no objection działa podobnie.",
      "W art. 21 RODO angielskie object odpowiada wniesieniu sprzeciwu. W art. 22 ust. 3 pojawia się contest the decision, czyli zakwestionowanie decyzji w polskiej wersji przepisu. Przy tłumaczeniu konkretnej procedury ustal, czego dotyczy sprzeciw oraz do kogo jest kierowany."
    ],
    "examples": [
      [
        "異議はありません",
        "igi wa arimasen",
        "nie mam zastrzeżeń",
        "I have no objection"
      ],
      [
        "異議を述べる権利",
        "igi o noberu kenri",
        "prawo do sprzeciwu",
        "right to object"
      ]
    ],
    "refs": [
      "異議",
      "gdpr",
      "gdprEN"
    ]
  },
  "再審査": {
    "en": "re-examination, reconsideration, review",
    "title": "Po raz kolejny czy w wyższej instancji?",
    "text": [
      "再 wnosi informację o powtórzeniu. Z samego wyrazu nie dowiemy się, czy wniosek przeczyta jeszcze raz ta sama osoba, przełożony czy oddzielny organ. W procedurze kredytowej można mówić o „ponownej ocenie”, a w piśmie dotyczącym sprawy o „ponownym rozpatrzeniu”.",
      "Angielskie review może oznaczać już pierwszą kontrolę. Re-examination wyraźnie zaznacza ponowienie badania. W przekładzie art. 6 japońskiej ustawy o administracyjnym trybie zaskarżania użyto request for a re-examination. Nazwy polskiego środka prawnego wymagają osobnego porównania procedur."
    ],
    "examples": [
      [
        "申請の再審査",
        "shinsei no saishinsa",
        "ponowna ocena wniosku",
        "re-examination of an application"
      ],
      [
        "再審査を求める",
        "saishinsa o motomeru",
        "zwrócić się o ponowne rozpatrzenie",
        "request reconsideration"
      ]
    ],
    "refs": [
      "審査",
      "reviewEN"
    ]
  },
  "差別": {
    "en": "discrimination, unequal treatment",
    "title": "Które różnice są oceniane negatywnie?",
    "text": [
      "W dzisiejszym sporze społecznym słowo 差別 (sabetsu) zwykle niesie zarzut krzywdzącego różnicowania. Kiedy chcemy tylko powiedzieć, że dwie kategorie dają się rozróżnić, wygodniejsze jest 区別 (kubetsu). Spór o wybór słowa może więc od razu stać się sporem o ocenę praktyki.",
      "Angielskie discrimination w opisie testu słuchu może być umiejętnością odróżniania dźwięków. Polski tłumacz użyje tu „rozróżniania”, a japoński może sięgnąć po 弁別 (benbetsu). Z kolei określenie „różnica wyników” opisuje obserwację, której przyczyny i ocenę dopiero trzeba zbadać."
    ],
    "examples": [
      [
        "性別による差別",
        "seibetsu ni yoru sabetsu",
        "dyskryminacja ze względu na płeć",
        "discrimination on the basis of sex"
      ],
      [
        "二つの音を区別する",
        "futatsu no oto o kubetsu suru",
        "rozróżniać dwa dźwięki",
        "distinguish between two sounds"
      ]
    ],
    "refs": [
      "eq",
      "shabetsu"
    ]
  },
  "責任": {
    "en": "responsibility, liability, accountability",
    "title": "Za co, przed kim i w jakim sensie odpowiadam?",
    "text": [
      "„Odpowiadam za salę” przed konferencją znaczy zwykle, że mam ją przygotować. Po zniszczeniu wyposażenia to samo zdanie można odebrać jako przyjęcie odpowiedzialności za szkodę. Podobnie w japońskim rozpoznajemy znaczenie 責任 po czasie wypowiedzi, czasowniku i relacji między rozmówcami.",
      "Responsibility obejmuje powierzone zadanie i odpowiedzialność za rezultat. Liability kieruje uwagę na konsekwencje prawne, accountability na możliwość żądania wyjaśnień i rozliczenia z działania. Jeśli ktoś pyta, kto „odpowiada za model”, rozwiń to pytanie na trzy osobne, zanim wybierzesz angielski termin."
    ],
    "examples": [
      [
        "責任を持って管理する",
        "sekinin o motte kanri suru",
        "zarządzać czymś odpowiedzialnie",
        "manage something responsibly"
      ],
      [
        "責任を取る",
        "sekinin o toru",
        "wziąć na siebie odpowiedzialność",
        "take responsibility"
      ],
      [
        "法的責任を負う",
        "hōteki sekinin o ou",
        "ponosić odpowiedzialność prawną",
        "be legally liable"
      ]
    ],
    "refs": [
      "moral",
      "acc"
    ]
  },
  "民事責任": {
    "en": "civil liability",
    "title": "Co właściwie grozi osobie odpowiedzialnej?",
    "text": [
      "W zdaniu „firma odpowiada za działanie aplikacji” można usłyszeć obietnicę serwisu. Dodanie „cywilnie” zmienia temat rozmowy. Chodzi o skutki przewidziane przez prawo cywilne w relacji z innym podmiotem. Japońskie 民事 pełni właśnie taką funkcję zawężającą.",
      "W tekstach prawniczych typowy angielski odpowiednik to civil liability. Jeśli autor ogranicza pytanie do obowiązku naprawienia szkody, może napisać 損害賠償責任, czyli liability for damages. Przymiotnik „cywilna” sam nie wskazuje jeszcze, czy podstawą zarzutu jest niewykonanie umowy, czy czyn niedozwolony."
    ],
    "examples": [
      [
        "民事責任を問う",
        "minji sekinin o tou",
        "dochodzić odpowiedzialności cywilnej",
        "seek to hold someone civilly liable"
      ],
      [
        "損害賠償責任",
        "songai baishō sekinin",
        "odpowiedzialność odszkodowawcza",
        "liability for damages"
      ]
    ],
    "refs": [
      "民事",
      "tort",
      "civilEN"
    ]
  },
  "注意義務": {
    "en": "duty of care",
    "title": "Ile uwagi można wymagać od profesjonalisty?",
    "text": [
      "注意 na tabliczce ostrzega przechodnia. W złożeniu 注意義務 pytamy, jakiego zachowania można było wymagać od osoby w danej sytuacji. Weryfikacja dokumentu w drugim źródle może wymagać czasu i konkretnego działania. Po polsku „zachować ostrożność” brzmi naturalnie przy ryzyku wypadku, a „dochować staranności” lepiej pasuje do pracy z dokumentami.",
      "W przekładzie przydaje się rozróżnienie między duty of care, czyli samym obowiązkiem staranności, a standard of care, czyli miarą wymaganego zachowania. Użycie angielskiej nazwy pozwala porównać pytania stawiane w różnych systemach prawnych. Przesłanki odpowiedzialności ustala się osobno dla każdego z nich."
    ],
    "examples": [
      [
        "注意義務を尽くす",
        "chūi gimu o tsukusu",
        "dochować należytej staranności",
        "exercise due care"
      ],
      [
        "注意義務に違反する",
        "chūi gimu ni ihan suru",
        "naruszyć obowiązek staranności",
        "breach a duty of care"
      ]
    ],
    "refs": [
      "mandateEN",
      "duty"
    ]
  },
  "過失": {
    "en": "negligence, fault, oversight",
    "title": "Błąd w wyniku czy uchybienie w działaniu?",
    "text": [
      "Korektor przepuścił literówkę. Jedna osoba zapyta, gdzie jest błąd, druga, czy korektor pominął wymagane sprawdzenie. W pierwszej rozmowie pasuje 誤り (ayamari). W drugiej możemy dojść do 過失. Samo pokazanie błędnego zdania pozostawia otwartą ocenę sposobu pracy.",
      "„Przeoczenie” sprawdzi się czasem w relacji potocznej. W analizie prawnej negligence wskazuje na brak wymaganej staranności, podczas gdy fault bywa szersze. Jeśli autor zestawia 故意 i 過失, zachowaj różnicę między działaniem umyślnym a nieumyślnym. Nie każdy polski termin nazywający postać winy pokrywa się z japońskim."
    ],
    "examples": [
      [
        "故意または過失",
        "koi matawa kashitsu",
        "umyślność lub niedbalstwo",
        "intent or negligence"
      ],
      [
        "重大な過失",
        "jūdai na kashitsu",
        "rażące niedbalstwo",
        "gross negligence"
      ]
    ],
    "refs": [
      "過失",
      "negligence",
      "tort"
    ]
  },
  "損害": {
    "en": "damage, harm, loss",
    "title": "Co zostało utracone, a co ma być zapłacone?",
    "text": [
      "Po awarii autor traci archiwum nagrań, odwołuje koncert i żąda pieniędzy. Utratę plików można opisać jako loss, zniszczenie sprzętu jako damage, a szerszy uszczerbek jako harm. Japońskie 損害 w różnych połączeniach obejmuje wiele takich sytuacji. W polskim przekładzie często wystarczy „szkoda”.",
      "Uważaj na końcowe s. W angielskim prawniczym damages to zwykle suma pieniężna przyznawana jako rekompensata. Gdy w japońskim pojawia się 賠償, przechodzimy od uszczerbku do jego naprawienia. Stąd angielskie claim damages oddamy jako „żądać odszkodowania”, choć poszkodowany mógł ponieść tylko jedną szkodę."
    ],
    "examples": [
      [
        "損害を被る",
        "songai o kōmuru",
        "ponieść szkodę",
        "suffer loss"
      ],
      [
        "損害賠償を請求する",
        "songai baishō o seikyū suru",
        "żądać odszkodowania",
        "claim damages"
      ]
    ],
    "refs": [
      "損害",
      "damages"
    ]
  },
  "因果関係": {
    "en": "causation, causal link, causal relationship",
    "title": "Co wnosi słowo „przyczynowy”?",
    "text": [
      "„Po zmianie algorytmu liczba odmów wzrosła” porządkuje zdarzenia w czasie. „Wskutek zmiany algorytmu liczba odmów wzrosła” przypisuje zmianie rolę przyczyny. W japońskim 関係 to ogólny związek. Dopiero 因果 określa, o jaki rodzaj powiązania pytamy.",
      "Causal link pasuje do pytania o dwa konkretne zdarzenia, causation do ogólnego problemu przyczynowości. W analizie odpowiedzialności po ustaleniu przebiegu zdarzeń można osobno zapytać, które skutki przypisać sprawcy na gruncie prawa. Przymiotnik „adekwatny” w polskim tekście wniósłby już dodatkowe kryterium."
    ],
    "examples": [
      [
        "因果関係を調べる",
        "inga kankei o shiraberu",
        "zbadać związek przyczynowy",
        "investigate a causal link"
      ],
      [
        "相関関係がある",
        "sōkan kankei ga aru",
        "występuje korelacja",
        "there is a correlation"
      ]
    ],
    "refs": [
      "inga",
      "cause"
    ]
  },
  "立証": {
    "en": "proof, establishing a fact, substantiation",
    "title": "Co właściwie udało się wykazać?",
    "text": [
      "Masz zapis czasu logowania pracownika. To materiał dowodowy, po japońsku 証拠 (shōko). Możesz go użyć, żeby wykazać, że system odnotował logowanie. Do twierdzenia, że pracownik przeczytał cały dokument, droga jest dłuższa. 立証 kieruje uwagę na tezę, którą materiał ma uzasadnić.",
      "Polski „dowód” może być plikiem, czynnością lub rezultatem rozumowania. W angielskim evidence nazywa materiał, a prove lub establish opisują wykazanie tezy. Konstrukcja 立証しようとした (risshō shiyō to shita) sygnalizuje próbę. Usunięcie słowa „próbował” bezpodstawnie zamieni ją w sukces."
    ],
    "examples": [
      [
        "事実を立証する",
        "jijitsu o risshō suru",
        "wykazać fakt",
        "establish a fact"
      ],
      [
        "立証責任を負う",
        "risshō sekinin o ou",
        "ponosić ciężar dowodu",
        "bear the burden of proof"
      ]
    ],
    "refs": [
      "立証",
      "proofEN"
    ]
  },
  "説明責任": {
    "en": "accountability, duty to explain",
    "title": "Kto ma się tłumaczyć i komu?",
    "text": [
      "Dyrektor może znać powody odmowy i nadal nie przedstawić ich zainteresowanej osobie. 説明責任 kieruje uwagę na powinność zdania sprawy z działania. W polskim „obowiązek wyjaśnienia” opisuje konkretną czynność. „Rozliczalność” pozwala zapytać również o to, kto może jej żądać i co zrobi z odpowiedzią.",
      "W angielskim dyskusja o accountability dotyczy często organizacji i sposobu jej rozliczania. Explainability opisuje możliwość objaśnienia działania lub wyniku systemu. Nawet przy bardzo czytelnym modelu pozostaje pytanie, kto uzasadnił wybór właśnie tego modelu i progu odmowy."
    ],
    "examples": [
      [
        "説明責任を果たす",
        "setsumei sekinin o hatasu",
        "wywiązać się z obowiązku wyjaśnienia",
        "fulfil one’s duty to explain"
      ],
      [
        "モデルの説明可能性",
        "moderu no setsumei kanōsei",
        "wyjaśnialność modelu",
        "model explainability"
      ]
    ],
    "refs": [
      "説明",
      "acc",
      "explain"
    ]
  },
  "人工知能": {
    "en": "artificial intelligence, AI",
    "title": "Dziedzina badań, zdolność czy produkt?",
    "text": [
      "Badacz mówi, że zajmuje się 人工知能, producent, że zastosował ją w aparacie, a użytkownik, że „AI wybrała najlepsze zdjęcie”. W pierwszej wypowiedzi mowa o dziedzinie, w drugiej o technologii, w trzeciej o działaniu określonego programu. Jeden rzeczownik płynnie zmienia odniesienie.",
      "W przekładzie publikacji naukowej warto czasem przywrócić pominięty rzeczownik. AI research nazwie badania, an AI system konkretny system. Polski czasownik „zdecydowała” nadaje sztucznej inteligencji rolę wykonawcy. Jeśli liczy się sposób wyboru zdjęcia, więcej powie „program wskazał kadr z najwyższą oceną ostrości”."
    ],
    "examples": [
      [
        "人工知能を研究する",
        "jinkō chinō o kenkyū suru",
        "prowadzić badania nad sztuczną inteligencją",
        "conduct research on artificial intelligence"
      ],
      [
        "人工知能を搭載したカメラ",
        "jinkō chinō o tōsai shita kamera",
        "aparat wyposażony w funkcje AI",
        "an AI-enabled camera"
      ]
    ],
    "refs": [
      "intelligence",
      "autoOECD"
    ]
  },
  "AIエージェント": {
    "en": "AI agent, software agent",
    "title": "Kto działa i w czyim imieniu?",
    "text": [
      "Gdy człowiek mówi „mój agent zarezerwował lot”, polski słuchacz może sobie wyobrazić pośrednika turystycznego. W tekście informatycznym pożyczka エージェント pozwala nazwać program, który dobiera kroki prowadzące do celu i może używać narzędzi. Warto doprecyzować, czy znalazł ofertę, dokonał rezerwacji czy opłacił bilet.",
      "Angielskie agent łączy słownictwo informatyki, filozofii działania i przedstawicielstwa. Japońskie 代理人 (dairinin) skierowałoby czytelnika w stronę reprezentowania kogoś. Użycie go w miejsce nazwy programu mogłoby zasugerować rozstrzygnięcie sprawy umocowania już na poziomie przekładu."
    ],
    "examples": [
      [
        "AIエージェントに予約を任せる",
        "ē ai ējento ni yoyaku o makaseru",
        "powierzyć rezerwację agentowi AI",
        "let an AI agent handle the booking"
      ],
      [
        "代理人を選ぶ",
        "dairinin o erabu",
        "wybrać przedstawiciela",
        "choose a representative"
      ]
    ],
    "refs": [
      "agents",
      "agency"
    ]
  },
  "自律性": {
    "en": "autonomy, self-governance",
    "title": "Kto wyznacza cel, a kto dobiera środki?",
    "text": [
      "Robot wybiera drogę do magazynu, choć miejsce docelowe ustalił operator. Inżynier może mówić o wysokiej 自律性 w nawigacji. W sporze o autonomię osoby pytanie przesuwa się ku temu, czy może ona kształtować cele i zasady własnego działania. W kantowskiej etyce szczególne znaczenie ma stanowienie prawa przez rozumną wolę.",
      "Polskie „samodzielność” dobrze oddaje wykonanie zadania bez pomocy. Angielskie autonomy może pozostawić otwarty poziom tej samodzielności. W japońskim słychać jeszcze jedną dwuznaczność. 自立性, również jiritsusei, przywołuje zdolność stania na własnych nogach. Pisownia rozróżnia dwa aspekty niezależności."
    ],
    "examples": [
      [
        "システムの自律性",
        "shisutemu no jiritsusei",
        "autonomia systemu",
        "system autonomy"
      ],
      [
        "患者の自律性を尊重する",
        "kanja no jiritsusei o sonchō suru",
        "szanować autonomię pacjenta",
        "respect patient autonomy"
      ],
      [
        "経済的自立",
        "keizaiteki jiritsu",
        "niezależność finansowa",
        "financial independence"
      ]
    ],
    "refs": [
      "autonomy",
      "autoOECD",
      "kant"
    ]
  },
  "主体": {
    "en": "subject, agent, main actor, main component",
    "title": "Dlaczego „podmiot” czasem znika z przekładu?",
    "text": [
      "W filozofii poznania 主体 może być tym, kto poznaje. Przy analizie działania ważniejsze bywa to, kto działa. W sprawozdaniu z projektu pytanie 実施主体は誰か dotyczy po prostu wykonawcy lub organizacji prowadzącej projekt. Dosłowne „kto jest podmiotem realizacji?” brzmi w polskim bardziej urzędowo.",
      "Angielskie subject pasuje do analizy poznania, agent do sprawstwa. W konstrukcji …を主体とする chodzi czasami o to, co stanowi trzon całości. W opisie diety tłumacz użyje wtedy „oparty głównie na”. Podmiot gramatyczny zdania ma z kolei własną nazwę 主語 (shugo)."
    ],
    "examples": [
      [
        "認識主体",
        "ninshiki shutai",
        "podmiot poznający",
        "knowing subject"
      ],
      [
        "事業の実施主体",
        "jigyō no jisshi shutai",
        "podmiot realizujący przedsięwzięcie",
        "implementing body"
      ],
      [
        "野菜を主体とした食事",
        "yasai o shutai to shita shokuji",
        "posiłek oparty głównie na warzywach",
        "a meal consisting mainly of vegetables"
      ]
    ],
    "refs": [
      "subject",
      "agency"
    ]
  },
  "法主体": {
    "en": "legal subject, subject of law, bearer of rights and duties",
    "title": "Kto może mieć prawa, a kto może z nich korzystać?",
    "text": [
      "Dziecko może mieć prawo do odziedziczonego mieszkania, choć przy załatwianiu spraw dotyczących majątku działa za nie dorosły. Przykład rozdziela dwa pytania. Kto jest nosicielem prawa? Kto może samodzielnie dokonać skutecznej czynności? 法主体 stawia na pierwszym planie nosiciela praw lub obowiązków.",
      "W angielskim teoretycznym spotkasz legal subject. Dla szerszej publiczności czytelniejsze bywa bearer of rights and duties. Polski termin „osoba prawna” oznacza szczególną kategorię podmiotów. Użycie go jako ogólnego odpowiednika wykluczyłoby osoby fizyczne. W debacie o AI już sam wybór rzeczownika potrafi przesądzić wniosek."
    ],
    "examples": [
      [
        "権利義務の主体",
        "kenri gimu no shutai",
        "podmiot praw i obowiązków",
        "bearer of rights and duties"
      ],
      [
        "法主体として認める",
        "hō shutai to shite mitomeru",
        "uznać za podmiot prawa",
        "recognize as a subject of law"
      ]
    ],
    "refs": [
      "rights",
      "civilEN"
    ]
  },
  "規範": {
    "en": "norm, standard, guiding rule",
    "title": "Czy „normalne” znaczy „wymagane”?",
    "text": [
      "Prawie wszyscy uczestnicy dyskusji przerywają sobie, choć każdy uważa, że należy pozwolić rozmówcy skończyć. W pierwszej części opisujemy regularność, w drugiej wzorzec postępowania. Japońskie 規範 kieruje uwagę na wzorzec, według którego zachowanie można oceniać, nawet gdy mało kto go przestrzega.",
      "Angielskie the norm i polskie „to już norma” bywają zwykłym opisem częstego zjawiska. Angielski tłumacz może dopowiedzieć normative standard, gdy ten odcień zaciemnia argument. Przy 行動規範 sprawdź, czy autor ma na myśli zasady postępowania, czy dokument, który je zbiera."
    ],
    "examples": [
      [
        "社会規範に従う",
        "shakai kihan ni shitagau",
        "stosować się do norm społecznych",
        "follow social norms"
      ],
      [
        "行動規範を策定する",
        "kōdō kihan o sakutei suru",
        "opracować kodeks postępowania",
        "draw up a code of conduct"
      ]
    ],
    "refs": [
      "norm",
      "norms"
    ]
  },
  "代替": {
    "en": "replacement, substitution, alternative",
    "title": "Co zajmuje miejsce czego?",
    "text": [
      "Jeżeli system przygotowuje projekt uzasadnienia, część pracy pisarskiej wykonuje już program. Człowiek może wciąż sam oceniać materiał i wybierać rozstrzygnięcie. Dlatego przy słowie 代替 zaznacz dokładnie, co zostało zastąpione. Przekład „AI zastępuje człowieka” często rozszerza tezę z jednej czynności na całą rolę.",
      "W angielskim zwróć uwagę na odwróconą kolejność. Replace X with Y i substitute Y for X opisują tę samą zmianę. Z kolei 代替案 może być dopiero propozycją. „Alternatywa” oddaje wtedy dostępność innego wyjścia, zanim ktokolwiek dokonał zamiany."
    ],
    "examples": [
      [
        "人間の判断をAIで代替する",
        "ningen no handan o ē ai de daitai suru",
        "zastąpić osąd człowieka działaniem AI",
        "substitute AI for human judgment"
      ],
      [
        "代替案を示す",
        "daitaian o shimesu",
        "przedstawić alternatywne rozwiązanie",
        "propose an alternative"
      ]
    ],
    "refs": [
      "代替",
      "daitai",
      "meti"
    ]
  },
  "間柄": {
    "en": "relationship, terms, betweenness",
    "title": "Jak przetłumaczyć to, co jest „między nami”?",
    "text": [
      "Pytanie どういう間柄ですか może paść, gdy rozmówca chce ustalić, skąd dwie osoby się znają i co je łączy. Naturalną odpowiedzią będzie „studiowaliśmy razem”. Polskie „w jakim jesteście związku?” łatwo sugeruje relację romantyczną. Angielskie How do you know each other? często unika tej sugestii.",
      "Watsuji Tetsurō wykorzystuje zwykłe słowo w znacznie szerszym projekcie. Interesuje go, w jaki sposób bycie z innymi współtworzy ludzkie istnienie. Angielskie betweenness i polskie „bycie pomiędzy” wydobywają ten problem. W rozmowie o przyjaciołach przyda się raczej „zażyłość” albo prosty opis tego, co mogą sobie powiedzieć."
    ],
    "examples": [
      [
        "どういう間柄ですか",
        "dō iu aidagara desu ka",
        "co was łączy?",
        "how do you know each other?"
      ],
      [
        "何でも話せる間柄",
        "nandemo hanaseru aidagara",
        "tak bliska relacja, że można mówić o wszystkim",
        "a relationship in which we can talk about anything"
      ],
      [
        "親しい間柄",
        "shitashii aidagara",
        "bliskie stosunki",
        "a close relationship"
      ]
    ],
    "refs": [
      "aid",
      "watsuji"
    ]
  },
  "無我": {
    "en": "non-self, no-self, self-forgetfulness",
    "title": "Kiedy „zapomniałem o sobie” wystarcza?",
    "text": [
      "Pianista może powiedzieć, że w czasie improwizacji zapomniał o sobie. Opisuje chwilę pochłonięcia czynnością. W buddyjskiej dyskusji o 無我 pada głębsze pytanie, czy pośród zmieniających się doświadczeń da się wskazać trwałe, niezależne „ja”. Te dwie wypowiedzi mają różny zakres i różne uzasadnienie.",
      "W tekstach filozoficznych spotkasz non-self i no-self. Wybór między nimi może sygnalizować, czy nacisk pada na odmowę utożsamienia czegoś z jaźnią, czy na tezę o jej nieistnieniu. W opisie muzyka wystarczy absorbed in the music. Polskie „bezinteresowność” wprowadziłoby ocenę motywów, o których w tym przykładzie nic nie wiadomo."
    ],
    "examples": [
      [
        "無我の教え",
        "muga no oshie",
        "nauka o braku trwałej jaźni",
        "the teaching of non-self"
      ],
      [
        "無我夢中で弾く",
        "muga muchū de hiku",
        "grać w całkowitym zapamiętaniu",
        "be completely absorbed in playing"
      ]
    ],
    "refs": [
      "mugaJP",
      "buddha"
    ]
  }
};
