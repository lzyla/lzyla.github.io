// Original teaching examples. References are for terminology and background.
const references = {
  "handan": [
    "Kotobank · 判断",
    "https://kotobank.jp/word/判断-7539"
  ],
  "profile": [
    "PPC · Profilowanie i udział człowieka",
    "https://www.ppc.go.jp/files/pdf/profiling_guideline.pdf#page=39"
  ],
  "meti": [
    "METI · AI i odpowiedzialność cywilna",
    "https://www.meti.go.jp/shingikai/mono_info_service/ai_utilization_civil/pdf/20260409_1.pdf"
  ],
  "gdpr": [
    "PPC · Japoński przekład RODO, art. 21–22",
    "https://www.ppc.go.jp/files/pdf/gdpr-provisions-ja.pdf#page=31"
  ],
  "eu": [
    "EUR-Lex · RODO, art. 22",
    "https://eur-lex.europa.eu/legal-content/PL/ALL/?uri=celex%3A32016R0679#art_22"
  ],
  "mandate": [
    "Japoński kodeks cywilny · art. 643–656",
    "https://www.japaneselawtranslation.go.jp/en/laws/download/4848/04/m29Aa000890504ja15.0_r3A37.pdf#page=122"
  ],
  "constitution": [
    "Konstytucja Japonii · art. 11–14",
    "https://www.mhlw.go.jp/web/t_doc?dataId=01001000&dataType=0&pageNo=1"
  ],
  "guar": [
    "Mainichi · Gwarancja i ochrona",
    "https://salon.mainichi-kotoba.jp/archives/30050"
  ],
  "appi": [
    "PPC · Kategorie informacji i danych",
    "https://www.ppc.go.jp/all_faq_index/faq4-q007/"
  ],
  "ppc": [
    "PPC · Wytyczne do APPI",
    "https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/"
  ],
  "appeal": [
    "e-Gov · Zaskarżanie rozstrzygnięć administracyjnych",
    "https://laws.e-gov.go.jp/law/426AC0000000068"
  ],
  "policy": [
    "METI · Wytyczne dla przedsiębiorstw w sprawie AI",
    "https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_2.pdf"
  ],
  "tort": [
    "Japoński kodeks cywilny · art. 709–710",
    "https://www.japaneselawtranslation.go.jp/ja/laws/download/4848/04/m29Aa000890504ja15.0_r3A37.pdf#page=132"
  ],
  "proof": [
    "Sądy Japonii · Dowodzenie w procesie cywilnym",
    "https://www.courts.go.jp/saikosai/vc-files/saikosai/shihoukensyujyo/301taiwadesusumeru.pdf#page=97"
  ],
  "explain": [
    "Gabinet Japonii · Rozliczalność organizacji",
    "https://www.npo-homepage.go.jp/uploads/h27-management-chousa-zaimu-2-1.pdf#page=9"
  ],
  "ipa": [
    "IPA · Agenci AI",
    "https://www.ipa.go.jp/digital/kaihatsu/sds-column/ai-agent.html"
  ],
  "autonomy": [
    "Kotobank · 自律",
    "https://kotobank.jp/word/自律-535817"
  ],
  "subject": [
    "Kotobank · 主体",
    "https://kotobank.jp/word/主体-77785"
  ],
  "entity": [
    "Kotobank · 法人格",
    "https://kotobank.jp/word/法人格-167449"
  ],
  "norm": [
    "Kotobank · 規範",
    "https://kotobank.jp/word/規範-51412"
  ],
  "daitai": [
    "Mainichi · Dwa odczyty 代替",
    "https://salon.mainichi-kotoba.jp/archives/277387"
  ],
  "aid": [
    "Kotobank · 間柄",
    "https://kotobank.jp/word/間柄-421501"
  ],
  "watsuji": [
    "Stanford Encyclopedia of Philosophy · Watsuji Tetsurō",
    "https://plato.stanford.edu/entries/watsuji-tetsuro/"
  ],
  "buddha": [
    "Stanford Encyclopedia of Philosophy · Budda i koncepcja jaźni",
    "https://plato.stanford.edu/entries/buddha/"
  ],
  "muga": [
    "Kotobank · 無我",
    "https://kotobank.jp/jeword/無我"
  ]
};
const explanations = {
  "判断": {
    "meaning": "判断 nazywa zarówno czynność oceniania, jak i wniosek, do którego ktoś doszedł. Gdy lekarz uznaje, że pacjent może wrócić do domu, polskie „ocena” brzmi naturalnie. Gdy kierownik rozstrzyga, czy przerwać pracę, to samo słowo można oddać jako „decyzja”. W filozofii „sąd” podkreśla uznanie czegoś za prawdziwe lub fałszywe.",
    "title": "Kto ma rozstrzygnąć?",
    "context": "W firmie zwrot 判断を仰ぐ oznacza zwrócenie się do kogoś o rozstrzygnięcie, często do przełożonego. W słowie 仰ぐ pobrzmiewa szacunek wobec adresata. Pracownik może już mieć własną ocenę sytuacji, a mimo to poprosić o wiążące stanowisko. Z kolei 判断を下す oznacza wydanie osądu.",
    "ja": "上司の判断を仰ぎます。",
    "kana": "じょうしのはんだんをあおぎます。",
    "roma": "Jōshi no handan o aogimasu.",
    "pl": "Poproszę przełożonego o rozstrzygnięcie.",
    "tip": "の wskazuje, o czyj osąd chodzi. Forma 〜ます pasuje do rozmowy służbowej.",
    "related": [
      "意思決定",
      "人間の判断"
    ],
    "refs": [
      "handan"
    ]
  },
  "人間の判断": {
    "meaning": "Wyrażenie odpowiada na pytanie „kto ocenia?”. 人間 oznacza tu człowieka zestawionego z maszyną, a の wiąże go z oceną. Po polsku „ludzki osąd” może też sugerować empatię lub wyrozumiałość. W japońskim sformułowaniu mieści się równie dobrze osąd surowy, stronniczy czy błędny.",
    "title": "Człowiek czy konkretny pracownik?",
    "context": "W dyskusji o AI naturalne jest przeciwstawienie 人間の判断 i AIの判断. W piśmie dotyczącym konkretnej sprawy więcej powie 担当者の判断, czyli ocena osoby prowadzącej sprawę. Zmiana jednego rzeczownika pozwala przejść od pytania o różnicę między człowiekiem a maszyną do pytania o to, kto rzeczywiście przeczytał akta i zważył argumenty.",
    "ja": "最後は人間の判断が必要です。",
    "kana": "さいごはにんげんのはんだんがひつようです。",
    "roma": "Saigo wa ningen no handan ga hitsuyō desu.",
    "pl": "Na końcu potrzebna jest ocena człowieka.",
    "tip": "最後は wyodrębnia ostatni etap. Konstrukcja 〜が必要です wskazuje, czego na tym etapie potrzeba.",
    "related": [
      "関与",
      "人間の介入"
    ],
    "refs": [
      "profile",
      "meti"
    ]
  },
  "意思決定": {
    "meaning": "意思 oznacza wolę lub zamiar, a 決定 ustalenie rozstrzygnięcia. Razem opisują wybór kierunku działania spośród dostępnych możliwości. Ktoś może trafnie ocenić, że przedsięwzięcie jest ryzykowne, i mimo to zdecydować się na udział. Pierwszą część tej historii dobrze oddaje 判断, drugą można analizować jako 意思決定.",
    "title": "Jak zapada decyzja w organizacji?",
    "context": "W opisie pracy zespołu 意思決定 może obejmować uzgodnienia, porównanie opcji i wybór rozwiązania. W japońskim obiegu dokumentów spotkasz także 決裁, czyli zatwierdzenie sprawy przez osobę uprawnioną. Pytanie o proces decyzyjny może więc prowadzić do kilku osób, choć na końcu dokument zatwierdza jedna.",
    "ja": "誰が意思決定に参加しましたか。",
    "kana": "だれがいしけっていにさんかしましたか。",
    "roma": "Dare ga ishi kettei ni sanka shimashita ka.",
    "pl": "Kto uczestniczył w podejmowaniu decyzji?",
    "tip": "に przy 参加する oznacza to, w czym ktoś uczestniczy. Pytanie nie wskazuje, kto miał ostatnie słowo.",
    "related": [
      "判断",
      "自動化された意思決定"
    ],
    "refs": [
      "gdpr"
    ]
  },
  "自動化": {
    "meaning": "自動 opisuje działanie samoczynne, a przyrostek 化 tworzy nazwę zmiany. 自動化 może oznaczać projekt wprowadzenia automatyzacji albo osiągnięty stopień zautomatyzowania pracy. Przykładem jest program, który po wpisaniu kwoty oblicza podatek według ustalonego wzoru. Do takiej operacji wystarczą z góry określone reguły.",
    "title": "Język usprawniania pracy",
    "context": "W opisie pracy biurowej warto ustalić, jakie słowo stoi przed の自動化. 入力の自動化 dotyczy wprowadzania danych, a 審査の自動化 może obejmować samą ocenę wniosku. Z kolei 省力化 mówi o zmniejszeniu nakładu pracy. Da się to osiągnąć także przez skrócenie formularza, bez przekazania zadania maszynie.",
    "ja": "入力作業を自動化しました。",
    "kana": "にゅうりょくさぎょうをじどうかしました。",
    "roma": "Nyūryoku sagyō o jidōka shimashita.",
    "pl": "Zautomatyzowaliśmy wprowadzanie danych.",
    "tip": "自動化する to czasownik przechodni. Partykuła を wskazuje czynność objętą zmianą, a wykonawcę dopowiadamy z kontekstu.",
    "related": [
      "自律性",
      "代替"
    ],
    "refs": [
      "meti"
    ]
  },
  "自動化された意思決定": {
    "meaning": "To proces podejmowania decyzji, który poddano automatyzacji. Forma bierna された stoi przed określanym rzeczownikiem. Wyrażenie może opisywać rozwiązania o różnym stopniu automatyzacji. Kluczowe jest ustalenie, czy system przygotowuje ocenę dla pracownika, czy jego wynik bezpośrednio przesądza o losie wniosku.",
    "title": "Jak czytać japoński przekład RODO?",
    "context": "W art. 22 ust. 1 RODO liczy się oparcie decyzji wyłącznie na zautomatyzowanym przetwarzaniu oraz jej skutek prawny lub podobnie istotny wpływ na osobę. W japońskim tekście szukaj słowa もっぱら (moppara), czyli „wyłącznie”. Sam nagłówek przepisu nie zawiera wszystkich tych warunków. Japońskie tłumaczenie unijnego aktu przydaje się do nauki terminologii prawa UE.",
    "ja": "自動化された意思決定の仕組みを調べます。",
    "kana": "じどうかされたいしけっていのしくみをしらべます。",
    "roma": "Jidōka sareta ishi kettei no shikumi o shirabemasu.",
    "pl": "Sprawdzę, jak działa mechanizm zautomatyzowanego podejmowania decyzji.",
    "tip": "Czytaj od końca grupy rzeczownikowej. 仕組み to mechanizm, a wszystko przed の określa, o jaki mechanizm chodzi.",
    "related": [
      "自動化",
      "法的効果"
    ],
    "refs": [
      "eu",
      "gdpr"
    ]
  },
  "関与": {
    "meaning": "関与 mówi o tym, że ktoś ma udział w sprawie. Zakres bywa szeroki, od przekazania informacji po współtworzenie decyzji. Sam rzeczownik pozostawia otwarte pytania o dobrowolność, intensywność i skuteczność udziału. W zależności od wypowiedzi po polsku sprawdzi się „udział”, „zaangażowanie” lub „związek ze sprawą”.",
    "title": "Dlaczego czasem brzmi podejrzanie?",
    "context": "W doniesieniach prasowych zdanie o podejrzeniu 関与 w aferę może sugerować „zamieszanie w sprawę”. Ten odcień pochodzi z otoczenia słowa. W japońskim przekładzie art. 22 ust. 3 RODO zwrot 人間の関与 odpowiada angielskiemu human intervention. Tłumacz wybrał tu szersze słowo 関与, choć polska wersja mówi o interwencji. Żeby ocenić wagę udziału człowieka, warto dopytać, jakie informacje widział i czy miał możliwość zmiany wyniku.",
    "ja": "担当者は審査に関与しました。",
    "kana": "たんとうしゃはしんさにかんよしました。",
    "roma": "Tantōsha wa shinsa ni kan’yo shimashita.",
    "pl": "Osoba prowadząca sprawę uczestniczyła w ocenie wniosku.",
    "tip": "W konstrukcji 〜に関与する partykuła に wskazuje sprawę. Apostrof w kan’yo oddziela ん od よ.",
    "related": [
      "人間の介入",
      "監督"
    ],
    "refs": [
      "gdpr",
      "profile"
    ]
  },
  "人間の介入": {
    "meaning": "介入 polega na wejściu w bieg zdarzeń z zamiarem wpłynięcia na ich przebieg. Przy automatycznej ocenie wniosku pracownik może zatrzymać wysyłkę odmowy i zbadać pominięty dokument. Interwencja może zakończyć się podtrzymaniem wyniku, jeśli po samodzielnym zbadaniu sprawy człowiek uzna go za trafny.",
    "title": "Interwencja czy ingerencja?",
    "context": "W sporze rodzinnym 介入 może brzmieć jak niepożądana ingerencja osoby trzeciej. W debacie o ochronie jednostki nabiera pozytywnego sensu, gdy zainteresowany może zażądać interwencji. Warto rozróżnić samo uczestnictwo w procesie, 関与, od wkroczenia w konkretnym momencie. O wydźwięku wypowiedzi decyduje też to, kto o takie działanie prosił.",
    "ja": "人間の介入を求めました。",
    "kana": "にんげんのかいにゅうをもとめました。",
    "roma": "Ningen no kainyū o motomemashita.",
    "pl": "Zwróciłem się o interwencję człowieka.",
    "tip": "求める oznacza „prosić o” lub „domagać się”. Siłę żądania i płeć mówiącego dopowiada kontekst.",
    "related": [
      "関与",
      "権限"
    ],
    "refs": [
      "profile",
      "eu"
    ]
  },
  "委任": {
    "meaning": "委任 oznacza powierzenie komuś prowadzenia sprawy. W art. 643 japońskiego kodeksu cywilnego chodzi o umowę, w której jedna strona powierza drugiej dokonanie czynności prawnej, a ta przyjmuje zlecenie. Przy powierzeniu innych czynności warto sprawdzić pokrewną konstrukcję 準委任 z art. 656. Polski termin „zlecenie” pomaga w orientacji, lecz porównanie wymaga ustalenia zakresu obu instytucji.",
    "title": "Co właściwie przekazano?",
    "context": "W korespondencji urzędowej często pojawia się 委任状, dokument umocowania. Rozróżnij pytanie o to, co ktoś zobowiązał się zrobić, od pytania, czy może skutecznie działać w cudzym imieniu. Podobnie opis „powierzyłem zadanie agentowi AI” może po prostu relacjonować wydanie polecenia programowi.",
    "ja": "手続きを弁護士に委任しました。",
    "kana": "てつづきをべんごしにいにんしました。",
    "roma": "Tetsuzuki o bengoshi ni inin shimashita.",
    "pl": "Powierzyłem prawnikowi załatwienie formalności.",
    "tip": "W układzie AをBに委任する A oznacza powierzoną sprawę, a B osobę, która się nią zajmie.",
    "related": [
      "権限",
      "AIエージェント"
    ],
    "refs": [
      "mandate"
    ]
  },
  "権限": {
    "meaning": "権限 to zakres czynności, do których dana osoba lub organ ma umocowanie. Znak 限 podpowiada, że ważne są granice tego zakresu. Mówiąc 私には権限がありません, pracownik komunikuje, że decyzja wykracza poza jego kompetencje, choć może doskonale wiedzieć, jak rozwiązać problem.",
    "title": "Od urzędu do ustawień konta",
    "context": "W administracji 権限 dotyczy kompetencji organu, w oprogramowaniu 管理者権限 oznacza uprawnienia administratora. To rozróżnienie jest ważne przy nadzorze nad AI. Przycisk do zmiany wyniku może być technicznie dostępny osobie, która służbowo nie może go użyć. Możliwa jest też sytuacja odwrotna, gdy regulamin pozwala na korektę, ale system ją blokuje.",
    "ja": "この決定を変更する権限がありますか。",
    "kana": "このけっていをへんこうするけんげんがありますか。",
    "roma": "Kono kettei o henkō suru kengen ga arimasu ka.",
    "pl": "Czy ma Pan lub Pani uprawnienie do zmiany tej decyzji?",
    "tip": "Cała fraza この決定を変更する określa rzeczownik 権限. Dzięki temu wiadomo, jakiej czynności dotyczy pytanie.",
    "related": [
      "権利",
      "監督"
    ],
    "refs": [
      "profile"
    ]
  },
  "監督": {
    "meaning": "監督 oznacza czuwanie nad przebiegiem działań, często połączone z możliwością wydawania poleceń lub korygowania praktyki. W opisie AI może obejmować przydział zadań, kontrolę próby wyników i ustalenie, kiedy wstrzymać działanie systemu. Porównaj 監視, które mocniej akcentuje obserwowanie i wykrywanie zmian.",
    "title": "Co łączy reżysera i trenera?",
    "context": "W kinie 監督 oznacza reżysera, w sporcie może oznaczać trenera kierującego drużyną. W obu wypadkach nazwa funkcji wskazuje osobę, która czuwa nad pracą wielu ludzi i wpływa na całość. W języku urzędowym 監督官庁 to organ nadzorujący. Tu zakres jego władzy wynika z konkretnych przepisów.",
    "ja": "誰が業務を監督しますか。",
    "kana": "だれがぎょうむをかんとくしますか。",
    "roma": "Dare ga gyōmu o kantoku shimasu ka.",
    "pl": "Kto będzie nadzorować pracę?",
    "tip": "監督 jest tu częścią czasownika 監督する. W zdaniu 彼は監督です ten sam wyraz nazywałby osobę pełniącą funkcję.",
    "related": [
      "人間の介入",
      "責任"
    ],
    "refs": [
      "profile",
      "meti"
    ]
  },
  "権利": {
    "meaning": "Polskie „prawo” może oznaczać cały system reguł albo to, co komuś przysługuje. W zdaniu „mam prawo wyrazić opinię” chodzi o 権利. Gdy mowa o prawie jako porządku normatywnym, częściej pojawi się 法. Żeby trafnie odczytać 権利, ustal, kto może z niego skorzystać i jakiego działania, swobody lub ochrony dotyczy.",
    "title": "Język praw obywatelskich",
    "context": "W japońskiej konstytucji 権利 pojawia się obok 義務, czyli obowiązku. W codziennym sporze „mam prawo do czegoś” można wyrazić przez 〜する権利がある. Taka wypowiedź bywa stanowcza, ponieważ mówiący powołuje się na własne uprawnienie. Pytanie 〜てもいいですか służy zwykle do poproszenia rozmówcy o pozwolenie.",
    "ja": "私にも意見を言う権利があります。",
    "kana": "わたしにもいけんをいうけんりがあります。",
    "roma": "Watashi ni mo iken o iu kenri ga arimasu.",
    "pl": "Ja też mam prawo wyrazić swoje zdanie.",
    "tip": "も dodane do に podkreśla „mnie również”. 意見を言う określa treść uprawnienia.",
    "related": [
      "権限",
      "法的保障"
    ],
    "refs": [
      "constitution"
    ]
  },
  "法的保障": {
    "meaning": "法的 określa prawną naturę ochrony, a 保障 wskazuje na zapewnienie komuś określonej sfery bezpieczeństwa lub swobody. „Gwarancja prawna” może oznaczać konkretny mechanizm, na przykład możliwość zakwestionowania decyzji. Gdy mowa ogólniej o sytuacji danej osoby, bardziej naturalny będzie przekład „ochrona prawna”.",
    "title": "Trzy słowa czytane hoshō",
    "context": "W mowie brzmią identycznie. 保障 spotkasz przy ochronie praw i wolności, 保証 na karcie gwarancyjnej sprzętu lub przy poręczeniu, a 補償 w rozmowie o wyrównaniu straty. Warto zapamiętać całe połączenia, takie jak 社会保障, czyli zabezpieczenie społeczne, oraz 品質保証, czyli gwarancja jakości. Polski wyraz „gwarancja” pasuje do kilku różnych zapisów.",
    "ja": "表現の自由には法的保障があります。",
    "kana": "ひょうげんのじゆうにはほうてきほしょうがあります。",
    "roma": "Hyōgen no jiyū ni wa hōteki hoshō ga arimasu.",
    "pl": "Wolność wypowiedzi jest chroniona prawem.",
    "tip": "Dosłownie „w odniesieniu do wolności wypowiedzi istnieje ochrona prawna”. Po polsku naturalniej brzmi konstrukcja czasownikowa.",
    "related": [
      "権利",
      "損害"
    ],
    "refs": [
      "guar",
      "constitution"
    ]
  },
  "個人情報": {
    "meaning": "個人 to pojedyncza osoba, 情報 to informacja. W japońskiej ustawie APPI chodzi o informacje dotyczące żyjącej osoby, które pozwalają ją zidentyfikować, także przez łatwe zestawienie z innymi informacjami, albo zawierają określony ustawowo kod identyfikacyjny. Pytanie o identyfikację dotyczy zatem także tego, z czym dany zapis można połączyć.",
    "title": "Co oznacza napis na formularzu?",
    "context": "Nagłówek 個人情報の取扱い zapowiada zasady postępowania z informacjami o osobie. Wyobraź sobie wizytówkę z imieniem, nazwiskiem, firmą i służbowym adresem poczty. To, że informacje są zawodowe i zostały dobrowolnie przekazane, nie wyklucza ich osobowego charakteru. Osobną kwestią jest włączenie wizytówki do uporządkowanego zbioru.",
    "ja": "個人情報の利用目的を確認します。",
    "kana": "こじんじょうほうのりようもくてきをかくにんします。",
    "roma": "Kojin jōhō no riyō mokuteki o kakunin shimasu.",
    "pl": "Sprawdzę, w jakim celu wykorzystuje się informacje o osobie.",
    "tip": "利用目的 łączy „wykorzystanie” i „cel”. Partykuła の wiąże ten cel z informacjami, których użycie omawiamy.",
    "related": [
      "個人データ",
      "個人情報保護法"
    ],
    "refs": [
      "appi",
      "ppc"
    ]
  },
  "個人情報保護法": {
    "meaning": "To skrócona nazwa ustawy 個人情報の保護に関する法律. Pełny tytuł można czytać od końca. 法律 to ustawa, に関する znaczy „dotycząca”, a 個人情報の保護 to ochrona informacji o osobach. Angielski tytuł Act on the Protection of Personal Information wyjaśnia pochodzenie skrótu APPI.",
    "title": "Dlaczego w tytule zniknęły partykuły?",
    "context": "W japońskich nagłówkach i komentarzach długie nazwy ustaw często skraca się do szeregu rzeczowników zakończonego znakiem 法. Dlatego w bazie aktów warto szukać pełnego tytułu, a w artykułach prasowych także krótkiej formy. W pracy porównawczej rozróżniaj japońską ustawę i japońskojęzyczne tłumaczenie unijnego RODO, choć oba teksty mogą używać słowa 個人データ.",
    "ja": "個人情報保護法の条文を読みました。",
    "kana": "こじんじょうほうほごほうのじょうぶんをよみました。",
    "roma": "Kojin jōhō hogohō no jōbun o yomimashita.",
    "pl": "Przeczytałem przepisy japońskiej ustawy o ochronie informacji osobowych.",
    "tip": "条文 oznacza tekst przepisów. Słowo 解説 wskazywałoby na objaśnienia lub komentarz do nich.",
    "related": [
      "個人情報",
      "個人データ"
    ],
    "refs": [
      "ppc",
      "appi"
    ]
  },
  "個人データ": {
    "meaning": "W APPI jest to węższa kategoria niż 個人情報. Obejmuje informacje osobowe wchodzące w skład zbioru określonego ustawowo jako 個人情報データベース等. Liczy się m.in. sposób uporządkowania umożliwiający wyszukiwanie danych konkretnej osoby. Przy spełnieniu ustawowych warunków może chodzić również o papierową kartotekę.",
    "title": "Ta sama wizytówka w dwóch sytuacjach",
    "context": "Porównaj luźną wizytówkę otrzymaną na konferencji i jej treść wprowadzoną do przeszukiwalnej bazy kontaktów firmy. W obu przypadkach da się ustalić tożsamość osoby. W drugim dochodzi kwestia zorganizowania zbioru. W japońskim przekładzie RODO identyczny zapis 個人データ odsyła do definicji unijnej, więc przy tłumaczeniu najpierw ustal, jaki akt czytasz.",
    "ja": "個人データを第三者に提供します。",
    "kana": "こじんデータをだいさんしゃにていきょうします。",
    "roma": "Kojin dēta o daisansha ni teikyō shimasu.",
    "pl": "Udostępniamy dane osobowe osobie trzeciej.",
    "tip": "を wskazuje przekazywane dane, a に odbiorcę. Zapożyczenie データ zachowuje zapis katakaną i długie ē.",
    "related": [
      "個人情報",
      "個人情報保護法"
    ],
    "refs": [
      "appi",
      "gdpr"
    ]
  },
  "同意": {
    "meaning": "W rozmowie 同意 może wyrażać zgodność poglądów, a w formularzu zgodę na określone działanie. W zdaniu その意見に同意します mówiący podziela czyjąś opinię. Kiedy natomiast użytkownik klika 同意する pod warunkami usługi, wyraża ich akceptację. W obu sytuacjach szukaj odpowiedzi na pytanie „na co?”.",
    "title": "Uprzejme potwierdzenie a zgoda",
    "context": "W rozmowie はい może sygnalizować, że słuchacz nadąża za wyjaśnieniem. Podobnie przycisk 確認しました informuje, że ktoś zapoznał się z treścią. Wyraźne 同意します komunikuje zgodę. Przy ocenie prawnej znaczenie mają również treść komunikatu, warunki wyboru i wymogi właściwego przepisu. Szczególnie przydatne wyrażenie 本人の同意 oznacza zgodę samej zainteresowanej osoby.",
    "ja": "データの利用に同意します。",
    "kana": "データのりようにどういします。",
    "roma": "Dēta no riyō ni dōi shimasu.",
    "pl": "Wyrażam zgodę na wykorzystanie danych.",
    "tip": "に oznacza przedmiot zgody. W wyrażeniu 同意を得る perspektywa się zmienia, bo ktoś uzyskuje cudzą zgodę.",
    "related": [
      "異議",
      "意思決定"
    ],
    "refs": [
      "ppc",
      "eu"
    ]
  },
  "法的効果": {
    "meaning": "効果 może w zwykłej rozmowie oznaczać skuteczność, na przykład działanie leku. Połączenie z 法的 kieruje uwagę na zmianę sytuacji prawnej. Powstanie zobowiązania, wygaśnięcie uprawnienia albo zmiana treści umowy to przykłady skutków, które mogą nastąpić niezależnie od tego, czy ktoś uważa je za korzystne.",
    "title": "Jak odróżnić skutek od wpływu?",
    "context": "Wyobraź sobie dwa komunikaty. Pierwszy informuje, że system obniżył wewnętrzną punktację klienta. Drugi zawiera skuteczne wypowiedzenie umowy. W pierwszej sytuacji trzeba jeszcze ustalić konsekwencje oceny. Druga zmienia relację prawną. W art. 22 RODO obok skutków prawnych pojawia się także podobnie istotny wpływ na osobę. To odrębna droga do spełnienia tej przesłanki.",
    "ja": "この通知は法的効果を生じますか。",
    "kana": "このつうちはほうてきこうかをしょうじますか。",
    "roma": "Kono tsūchi wa hōteki kōka o shōjimasu ka.",
    "pl": "Czy to zawiadomienie wywołuje skutki prawne?",
    "tip": "生じる w połączeniu z 効果を tłumaczymy jako „wywoływać skutek”. Pytanie dotyczy następstw zawiadomienia.",
    "related": [
      "法的保障",
      "自動化された意思決定"
    ],
    "refs": [
      "gdpr",
      "eu"
    ]
  },
  "異議": {
    "meaning": "異議 wyraża sprzeciw wobec stanowiska, propozycji lub sposobu procedowania. Może nazywać zastrzeżenie zgłoszone podczas spotkania albo element formalnej procedury. Sam wyraz nie rozstrzyga, czy składający sprzeciw uruchamia środek prawny. Przy przekładzie znaczenie ma czasownik oraz regulamin lub ustawa, do których odsyła tekst.",
    "title": "Od zebrania do pisma procesowego",
    "context": "Na zebraniu pytanie ご異議ありませんか daje okazję do zgłoszenia zastrzeżeń. Odpowiedź 異議なし oznacza „bez zastrzeżeń”. W piśmie 異議を申し立てる brzmi bardziej formalnie i zwykle tłumaczy się jako „zgłosić sprzeciw”. W japońskim przekładzie art. 21 RODO spotkasz też 異議を述べる. Przy ustalaniu nazwy środka zaskarżenia sprawdź konkretną procedurę.",
    "ja": "この決定に異議があります。",
    "kana": "このけっていにいぎがあります。",
    "roma": "Kono kettei ni igi ga arimasu.",
    "pl": "Mam zastrzeżenia do tej decyzji.",
    "tip": "に wskazuje kwestionowaną decyzję. W mowie uważaj na identycznie brzmiące 意義, czyli znaczenie lub doniosłość.",
    "related": [
      "再審査",
      "同意"
    ],
    "refs": [
      "gdpr",
      "appeal"
    ]
  },
  "再審査": {
    "meaning": "再 oznacza ponowienie, a 審査 badanie sprawy według określonych kryteriów. 再審査 kieruje uwagę na ponowną ocenę materiału. Wynik może pozostać taki sam. Słowo samo w sobie nie mówi też, czy sprawę zbada inny organ, ten sam pracownik, czy ponownie uruchomiony system.",
    "title": "Co obiecuje instytucja?",
    "context": "W wiadomości do klienta 再審査を行います zapowiada ponowne badanie wniosku. Gdy klient pisze 再審査を求めます, dopiero się go domaga. W japońskim prawie administracyjnym 再審査請求 może być nazwą konkretnego środka przewidzianego w ustawie. Pokrewne 再審 w kontekście sądowym może natomiast odnosić się do wznowienia postępowania.",
    "ja": "申請の再審査を求めます。",
    "kana": "しんせいのさいしんさをもとめます。",
    "roma": "Shinsei no saishinsa o motomemasu.",
    "pl": "Wnoszę o ponowne rozpatrzenie wniosku.",
    "tip": "申請 oznacza wniosek lub jego złożenie. Całość 申請の再審査 stanowi dopełnienie czasownika 求める.",
    "related": [
      "異議",
      "判断"
    ],
    "refs": [
      "appeal"
    ]
  },
  "差別": {
    "meaning": "W dzisiejszym języku społecznym 差別 ma silnie negatywny wydźwięk. Opisuje różnicowanie ludzi w sposób krzywdzący lub niesprawiedliwy. Zestaw je z neutralniejszym 区別, czyli rozróżnieniem. Podzielenie dokumentów według języka może ułatwiać organizację pracy. Odrzucanie kandydatów ze względu na ich pochodzenie rodzi pytanie o dyskryminację.",
    "title": "O co toczy się spór?",
    "context": "W formule 差別と区別, „dyskryminacja a rozróżnienie”, rozmówcy spierają się często o zasadność kryterium. W ocenie AI warto zapytać, kogo obciąża pozornie neutralny warunek, na przykład wymóg nieprzerwanej historii zatrudnienia. Różnica wyników jest powodem do zbadania mechanizmu. Kwalifikacja prawna zależy od kontekstu i właściwych reguł.",
    "ja": "この基準は差別につながるおそれがあります。",
    "kana": "このきじゅんはさべつにつながるおそれがあります。",
    "roma": "Kono kijun wa sabetsu ni tsunagaru osore ga arimasu.",
    "pl": "Istnieje ryzyko, że to kryterium doprowadzi do dyskryminacji.",
    "tip": "〜につながる oznacza „prowadzić do”. おそれがあります sygnalizuje ryzyko niepożądanego skutku i pozostawia otwartą kwestię, czy już wystąpił.",
    "related": [
      "権利",
      "規範"
    ],
    "refs": [
      "constitution",
      "policy"
    ]
  },
  "責任": {
    "meaning": "責任 może wskazywać zadanie powierzone komuś na przyszłość albo konieczność odpowiedzi za to, co już się wydarzyło. Przed rozpoczęciem projektu pytanie o 責任者 dotyczy osoby odpowiedzialnej za jego prowadzenie. Po awarii pytanie 誰の責任ですか może już dotyczyć przypisania komuś winy lub obowiązku poniesienia konsekwencji.",
    "title": "Co znaczy „wziąć odpowiedzialność”?",
    "context": "W publicznej wypowiedzi 責任を取る zapowiada przyjęcie konsekwencji. Zależnie od sytuacji może temu towarzyszyć rezygnacja ze stanowiska, przeprosiny albo naprawienie błędu. W tekście prawniczym 責任を負う częściej opisuje ponoszenie odpowiedzialności. Sam komunikat kierownika o przyjęciu odpowiedzialności pozostawia otwartą kwestię tego, kto zapłaci odszkodowanie.",
    "ja": "最終的な責任は誰が負いますか。",
    "kana": "さいしゅうてきなせきにんはだれがおいますか。",
    "roma": "Saishūteki na sekinin wa dare ga oimasu ka.",
    "pl": "Kto ponosi ostateczną odpowiedzialność?",
    "tip": "は wysuwa odpowiedzialność na początek zdania jako temat, a 誰が wskazuje brakującą informację o osobie.",
    "related": [
      "民事責任",
      "説明責任"
    ],
    "refs": [
      "meti"
    ]
  },
  "民事責任": {
    "meaning": "民事 zawęża odpowiedzialność do stosunków cywilnoprawnych. W sporze o wadliwy wynik AI może chodzić o niewykonanie zobowiązania z umowy albo o wyrządzenie szkody czynem niedozwolonym. Wybór podstawy wpływa na to, jakie fakty trzeba wykazać. Dla analizy znaczenie ma również to, czy poszkodowany zawarł z dostawcą jakąkolwiek umowę.",
    "title": "Jak czytać japoński poradnik METI?",
    "context": "W opracowaniu japońskiego ministerstwa gospodarki o AI znajdziesz przypadki opisane z perspektywy różnych uczestników. Wyobraź sobie dostawcę narzędzia, firmę korzystającą z niego i klienta, któremu odmówiono usługi. Każdą relację warto rozpisać osobno. Publiczne przeprosiny firmy mogą rozwiązać część konfliktu, ale pytanie o roszczenie klienta wymaga dalszej analizy.",
    "ja": "会社の民事責任が問われています。",
    "kana": "かいしゃのみんじせきにんがとわれています。",
    "roma": "Kaisha no minji sekinin ga towarete imasu.",
    "pl": "Rozpatrywana jest kwestia odpowiedzialności cywilnej spółki.",
    "tip": "Strona bierna 問われている jest częsta w wiadomościach. Sprawa jest przedmiotem oceny, a jej wynik pozostaje otwarty.",
    "related": [
      "損害",
      "過失"
    ],
    "refs": [
      "tort",
      "meti"
    ]
  },
  "注意義務": {
    "meaning": "注意 oznacza uwagę lub ostrożność, a 義務 nadaje jej charakter powinności. Pytanie o 注意義務 dotyczy tego, jakiej staranności można było wymagać od konkretnej osoby w danych okolicznościach. Najpierw odtwórz informacje dostępne przed zdarzeniem. Wiedza o późniejszej szkodzie może sprawić, że zagrożenie wyda się bardziej oczywiste, niż było w chwili działania.",
    "title": "Od ostrzeżenia do standardu zawodowego",
    "context": "Napis ご注意ください prosi o ostrożność. W analizie zawodowej 注意義務 wymaga sprecyzowania, na czym ta ostrożność miała polegać. Prawnik korzystający z wygenerowanego streszczenia może przykładowo porównać przytoczony fragment z oryginałem orzeczenia. W takim opisie można już wskazać konkretną czynność, dostępne źródło i błąd, który dało się wychwycić.",
    "ja": "担当者は注意義務を尽くしましたか。",
    "kana": "たんとうしゃはちゅういぎむをつくしましたか。",
    "roma": "Tantōsha wa chūi gimu o tsukushimashita ka.",
    "pl": "Czy osoba prowadząca sprawę dochowała należytej staranności?",
    "tip": "尽くす oznacza tu pełne dopełnienie powinności. Przy przekładzie całego zwrotu naturalne jest polskie „dochować staranności”.",
    "related": [
      "過失",
      "監督"
    ],
    "refs": [
      "meti",
      "tort"
    ]
  },
  "過失": {
    "meaning": "W analizie prawnej 過失 dotyczy uchybienia wymaganej ostrożności. Zależnie od dziedziny tłumaczy się je jako niedbalstwo albo winę nieumyślną. Porównaj 故意, działanie umyślne, oraz ミス, potoczne określenie pomyłki. Pomyłka opisuje to, co poszło źle. Ocena niedbalstwa wymaga ustalenia, jakich środków ostrożności można było oczekiwać.",
    "title": "Co właściwie zarzuca się człowiekowi?",
    "context": "W art. 709 japońskiego kodeksu cywilnego 過失 występuje obok 故意. W sprawie dotyczącej AI oddziel błąd prognozy od zachowania osoby korzystającej z programu. Dwie osoby mogły otrzymać identycznie błędny wynik, ale tylko jedna widziała ostrzeżenie o niepełnych danych. To zmienia pytania, które trzeba zadać przy ocenie ich postępowania.",
    "ja": "過失があったかどうかを調べます。",
    "kana": "かしつがあったかどうかをしらべます。",
    "roma": "Kashitsu ga atta ka dō ka o shirabemasu.",
    "pl": "Zbadamy, czy doszło do niedbalstwa.",
    "tip": "〜かどうか wprowadza pytanie zależne „czy tak, czy nie”. Forma あった umieszcza oceniane zdarzenie w przeszłości.",
    "related": [
      "注意義務",
      "因果関係"
    ],
    "refs": [
      "tort",
      "meti"
    ]
  },
  "損害": {
    "meaning": "損害 oznacza uszczerbek, który ktoś poniósł. Odróżnij go od 損害賠償, czyli naprawienia szkody lub odszkodowania. Gdy system błędnie blokuje sprzedaż, pomyłka systemu jest zdarzeniem, a utracony zarobek może stanowić jego następstwo. Kwota dochodzona przez przedsiębiorcę to jeszcze inna wielkość, wymagająca uzasadnienia.",
    "title": "Jak czytać doniesienia o szkodzie?",
    "context": "W wiadomościach 被害 często ujmuje zdarzenie z perspektywy poszkodowanego, np. ofiary oszustwa. Przy obliczaniu rozmiaru uszczerbku pojawia się 損害額, kwota szkody. Pojęcie 損害 może obejmować również uszczerbek niemajątkowy. Art. 710 japońskiego kodeksu cywilnego wyraźnie odnosi się do szkody innej niż majątkowa.",
    "ja": "システムの停止で損害が生じました。",
    "kana": "システムのていしでそんがいがしょうじました。",
    "roma": "Shisutemu no teishi de songai ga shōjimashita.",
    "pl": "Wskutek zatrzymania systemu powstała szkoda.",
    "tip": "で podaje przyczynę, a 損害が生じる opisuje powstanie szkody. Wariant 損害を与える kieruje uwagę na jej wyrządzenie.",
    "related": [
      "民事責任",
      "因果関係"
    ],
    "refs": [
      "tort"
    ]
  },
  "因果関係": {
    "meaning": "因 oznacza przyczynę, 果 skutek, a 関係 relację między nimi. Ustalenie związku przyczynowego odpowiada na pytanie, jak dane zdarzenie przyczyniło się do wyniku. 相関関係, czyli korelacja, mówi o współzmienności. Dwa zjawiska mogą występować razem dlatego, że oba mają wspólną przyczynę.",
    "title": "Czy rekomendacja przesądziła o odmowie?",
    "context": "W japońskim języku badań i prawa 因果関係 bywa przedmiotem ustalania, kwestionowania i dowodzenia. Jeśli pracownik odrzucił wniosek po otrzymaniu błędnej oceny AI, zapytaj, co zrobiłby bez tej oceny. Być może istniała niezależna przeszkoda. Takie pytanie pomaga odtworzyć przebieg zdarzeń. Prawny zakres odpowiedzialności wymaga jeszcze oceny według właściwych reguł.",
    "ja": "誤判定と損害の間に因果関係がありますか。",
    "kana": "ごはんていとそんがいのあいだにいんがかんけいがありますか。",
    "roma": "Gohantei to songai no aida ni inga kankei ga arimasu ka.",
    "pl": "Czy między błędną oceną a szkodą zachodzi związek przyczynowy?",
    "tip": "Schemat AとBの間に znaczy „między A i B”. W tym wyrażeniu 間 czytamy aida, tak jak na początku słowa 間柄.",
    "related": [
      "立証",
      "損害"
    ],
    "refs": [
      "meti"
    ]
  },
  "立証": {
    "meaning": "立証 oznacza wykazywanie prawdziwości twierdzenia za pomocą dowodów. Warto rozdzielić trzy elementy. 主張 to twierdzenie strony, 証拠 to materiał dowodowy, a 立証 to wykorzystanie tego materiału do wykazania określonego faktu. W polskim przekładzie pasuje zarówno „dowodzenie”, gdy mowa o czynności, jak i „udowodnienie”, gdy liczy się rezultat.",
    "title": "Co można wykazać zapisem z systemu?",
    "context": "W japońskim języku procesowym spotkasz parę 主張・立証, czyli przedstawianie twierdzeń i ich dowodzenie. Zapis otwarcia dokumentu może pomóc wykazać, że pracownik uzyskał do niego dostęp. Trudniej z niego wywieść, że pracownik rozważył argumenty. Dopiero zestawienie słowa z 責任 tworzy 立証責任, czyli ciężar dowodu.",
    "ja": "この記録だけで何を立証できますか。",
    "kana": "このきろくだけでなにをりっしょうできますか。",
    "roma": "Kono kiroku dake de nani o risshō dekimasu ka.",
    "pl": "Co można udowodnić na podstawie samego tego zapisu?",
    "tip": "だけ ogranicza materiał do jednego zapisu. 立証できる to forma wyrażająca możliwość dowiedzenia czegoś.",
    "related": [
      "因果関係",
      "過失"
    ],
    "refs": [
      "proof"
    ]
  },
  "説明責任": {
    "meaning": "Dosłownie chodzi o odpowiedzialność za wyjaśnienie. W debacie o instytucjach termin bywa przekładem angielskiego accountability, czyli rozliczalności. Japońskie złożenie uwydatnia obowiązek zdania sprawy z własnego postępowania. Polski termin może obejmować także możliwość weryfikacji działań i wyciągania konsekwencji. W przekładzie warto wskazać, który aspekt jest najważniejszy.",
    "title": "Kto ma się przed kim wytłumaczyć?",
    "context": "W relacji z konferencji prasowej zwrot 説明責任を果たす dotyczy tego, czy osoba pełniąca funkcję należycie wyjaśniła swoje działania. W analizie AI porównaj 説明可能性, czyli wyjaśnialność działania modelu. Nawet przy znanych przyczynach wyniku pozostaje pytanie, dlaczego organizacja użyła akurat tego modelu i kto zaakceptował próg odmowy.",
    "ja": "企業は利用者に対して説明責任を負います。",
    "kana": "きぎょうはりようしゃにたいしてせつめいせきにんをおいます。",
    "roma": "Kigyō wa riyōsha ni taishite setsumei sekinin o oimasu.",
    "pl": "Przedsiębiorstwo odpowiada przed użytkownikami za wyjaśnienie swoich działań.",
    "tip": "に対して określa, wobec kogo istnieje powinność. 負う mówi o jej ponoszeniu, a 果たす o jej wypełnieniu.",
    "related": [
      "責任",
      "監督"
    ],
    "refs": [
      "explain",
      "policy"
    ]
  },
  "人工知能": {
    "meaning": "人工 znaczy „wytworzony przez człowieka”, jak w 人工衛星, czyli sztucznym satelicie. 知能 wskazuje na zdolności poznawcze. W zależności od otoczenia 人工知能 może nazywać dziedzinę badań, klasę technologii albo konkretny system. Kiedy autor pisze, że bada AI, warto sprawdzić, czy zajmuje się metodą obliczeń, zachowaniem programu czy jego społecznym zastosowaniem.",
    "title": "Kanji i skrót w tym samym tekście",
    "context": "Na początku japońskiego artykułu możesz zobaczyć 人工知能（AI）, a dalej samo AI, czytane エーアイ. Zapis kanji uwidacznia kontrast między tym, co sztuczne i naturalne. Skrót łatwo natomiast łączy się z innymi słowami, jak w 生成AI, czyli generatywnej AI. Oba zapisy mogą odnosić się do tej samej technologii.",
    "ja": "人工知能を使って文章を要約します。",
    "kana": "じんこうちのうをつかってぶんしょうをようやくします。",
    "roma": "Jinkō chinō o tsukatte bunshō o yōyaku shimasu.",
    "pl": "Streszczam tekst za pomocą sztucznej inteligencji.",
    "tip": "Forma 使って od 使う wprowadza narzędzie. Główną czynność wyraża końcowe 要約する, czyli „streszczać”.",
    "related": [
      "AIエージェント",
      "自律性"
    ],
    "refs": [
      "policy"
    ]
  },
  "AIエージェント": {
    "meaning": "To program, któremu wyznacza się cel i pozostawia pewien zakres wyboru kolejnych działań. Agent może sprawdzić kalendarz, znaleźć wolny termin i przygotować zaproszenie. Jeśli ma odpowiednie uprawnienia, może je także wysłać. Przy lekturze opisu technicznego ustal, w którym miejscu program musi poprosić użytkownika o zatwierdzenie.",
    "title": "Co sugeruje angielskie zapożyczenie?",
    "context": "W japońskim エージェント występuje także w branży rekrutacyjnej, gdzie oznacza pośrednika. W informatyce akcent pada na wykonywanie zadań. W prawie prywatnym osobę działającą w cudzym imieniu często określa się jako 代理人. W opisie zakupu przez AI warto zatem osobno nazwać program, osobę wydającą polecenie i stronę umowy.",
    "ja": "AIエージェントに日程の調整を任せます。",
    "kana": "エーアイエージェントににっていのちょうせいをまかせます。",
    "roma": "Ē ai ējento ni nittei no chōsei o makasemasu.",
    "pl": "Powierzam agentowi AI uzgodnienie terminu.",
    "tip": "W konstrukcji 〜に〜を任せる przed に stoi wykonawca, a przed を zadanie. 任せる to zwykły czasownik używany także poza prawem.",
    "related": [
      "委任",
      "自律性"
    ],
    "refs": [
      "ipa"
    ]
  },
  "自律性": {
    "meaning": "自律 to kierowanie się regułą, którą podmiot sam sobie wyznacza, a 性 tworzy nazwę cechy. W etyce Kanta autonomia wiąże się ze zdolnością rozumnej woli do stanowienia powszechnego prawa moralnego. W opisie programu chodzi zwykle o to, ile kroków system sam planuje i wykonuje w granicach celu ustalonego przez człowieka.",
    "title": "Dwa rodzaje samodzielności",
    "context": "自律 i 自立 czyta się tak samo, jiritsu. 自立 pojawia się na przykład w rozmowie o finansowym usamodzielnieniu się dziecka. 自律 podkreśla sposób kierowania sobą. Program może sam dobierać narzędzia, choć jego cele i dostęp do zasobów pozostają całkowicie zależne od projektanta. Przekład „autonomia” wymaga więc dopowiedzenia, w jakim zakresie.",
    "ja": "このシステムにはどの程度の自律性がありますか。",
    "kana": "このシステムにはどのていどのじりつせいがありますか。",
    "roma": "Kono shisutemu ni wa dono teido no jiritsusei ga arimasu ka.",
    "pl": "Jak dużą autonomię ma ten system?",
    "tip": "どの程度の pyta o stopień cechy. Tak sformułowane pytanie dopuszcza wiele poziomów samodzielności.",
    "related": [
      "自動化",
      "主体"
    ],
    "refs": [
      "autonomy",
      "ipa"
    ]
  },
  "主体": {
    "meaning": "主体 może oznaczać tego, kto działa, albo główny element przedsięwzięcia. W filozofii pojawia się w parze z 客体, czyli przedmiotem, ku któremu kieruje się poznanie lub działanie. W gramatyce polskiemu „podmiotowi zdania” odpowiada z kolei 主語. Te rozróżnienia są ważne, gdy omawiamy wypowiedzi przypisujące maszynom działania.",
    "title": "Kto prowadzi projekt?",
    "context": "W opisie inicjatywy lokalnej 住民が主体となる sugeruje, że to mieszkańcy odgrywają główną rolę. W dokumentach organizacyjnych 実施主体 wskazuje wykonawcę przedsięwzięcia, na przykład gminę. Podobnie w zdaniu „AI wybrała ofertę” gramatyczne przypisanie czynności urządzeniu pozostawia otwarte pytanie o to, kto ustalił kryteria i komu przypisuje się skutki wyboru.",
    "ja": "この事業の実施主体は市です。",
    "kana": "このじぎょうのじっししゅたいはしです。",
    "roma": "Kono jigyō no jisshi shutai wa shi desu.",
    "pl": "Za realizację tego przedsięwzięcia odpowiada miasto.",
    "tip": "実施 doprecyzowuje rolę podmiotu. W tłumaczeniu „odpowiada za realizację” mowa o zadaniu organizacyjnym.",
    "related": [
      "法主体",
      "間柄"
    ],
    "refs": [
      "subject",
      "policy"
    ]
  },
  "法主体": {
    "meaning": "法主体 to ktoś lub coś, komu porządek prawny może przypisać prawa i obowiązki. W języku prawniczym spotkasz także 権利主体, dosłownie „podmiot praw”. Pytanie o podmiotowość dotyczy możliwości bycia nosicielem praw i obowiązków. Osobną kwestią pozostaje sposób, w jaki taki podmiot dokonuje czynności prawnych.",
    "title": "Spółka, człowiek i program",
    "context": "Gdy przedstawiciel zawiera umowę w imieniu spółki w granicach umocowania, człowiek składa oświadczenie, a stroną umowy jest spółka. Ten przykład pomaga zrozumieć pytanie o AI. Można dokładnie opisać techniczne wykonanie zamówienia przez program, a następnie osobno rozważyć, kogo umowa wiąże. W debacie naukowej zwracaj uwagę, czy autor opisuje obowiązujące prawo, czy proponuje jego zmianę.",
    "ja": "AIを法主体とみなすべきでしょうか。",
    "kana": "エーアイをほうしゅたいとみなすべきでしょうか。",
    "roma": "Ē ai o hō shutai to minasu beki deshō ka.",
    "pl": "Czy należałoby uznać AI za podmiot prawa?",
    "tip": "AをBとみなす oznacza uznanie A za B. べき wprowadza pytanie o powinność, a でしょうか łagodzi jego ton.",
    "related": [
      "主体",
      "権利"
    ],
    "refs": [
      "entity"
    ]
  },
  "規範": {
    "meaning": "規範 to wzorzec służący do określenia, co należy robić, czego unikać lub co jest dozwolone. Zdanie „większość pracowników sprawdza wyniki” opisuje praktykę. Zdanie „pracownicy powinni sprawdzać wyniki” wyraża normę. Nawet powszechne odstępstwa od reguły dają się opisać jako jej naruszenia, dopóki reguła obowiązuje.",
    "title": "Dlaczego 行動規範 tłumaczy się jako kodeks?",
    "context": "W japońskiej organizacji tytuł 行動規範 często oznacza zbiór zasad postępowania. Polski „kodeks postępowania” dobrze oddaje funkcję dokumentu. Przy lekturze odróżniaj 法規範, normę prawną, od 社会規範, normy społecznej. Żeby ustalić skutki złamania zasady, trzeba wiedzieć, kto ją ustanowił i w jaki sposób jest egzekwowana.",
    "ja": "慣習が社会規範になることもあります。",
    "kana": "かんしゅうがしゃかいきはんになることもあります。",
    "roma": "Kanshū ga shakai kihan ni naru koto mo arimasu.",
    "pl": "Zdarza się, że zwyczaj staje się normą społeczną.",
    "tip": "〜になる oznacza „stać się czymś”. こともある mówi o jednej z możliwości i pozwala uniknąć zbyt szerokiego uogólnienia.",
    "related": [
      "法的保障",
      "自律性"
    ],
    "refs": [
      "norm"
    ]
  },
  "代替": {
    "meaning": "代替 oznacza przejęcie funkcji czegoś lub kogoś przez inny element. Zamiennik może działać zupełnie inaczej, o ile spełnia daną funkcję. W analizie AI kluczowe jest dopełnienie. Zastąpienie ręcznego przepisywania danych i zastąpienie oceny wiarygodności świadka to dwie różne tezy o zakresie działania systemu.",
    "title": "Wsparcie czy zastąpienie?",
    "context": "W opracowaniu METI spotkasz zestawienie 補助／支援, czyli pomocy i wsparcia, z 依拠／代替, czyli poleganiem na AI i zastępowaniem przez nią czynności. To samo narzędzie można wykorzystywać na oba sposoby. Standardowy odczyt 代替 to daitai. W rozmowie można też usłyszeć daigae. Identycznie brzmiące 大体 oznacza m.in. „mniej więcej”.",
    "ja": "AIは人間の判断を代替できますか。",
    "kana": "エーアイはにんげんのはんだんをだいたいできますか。",
    "roma": "Ē ai wa ningen no handan o daitai dekimasu ka.",
    "pl": "Czy AI może zastąpić ludzki osąd?",
    "tip": "を wskazuje zastępowaną czynność. できますか pyta o możliwość. Forma すべきですか zmieniłaby pytanie na „czy powinna?”.",
    "related": [
      "自動化",
      "人間の判断"
    ],
    "refs": [
      "meti",
      "daitai"
    ]
  },
  "間柄": {
    "meaning": "間柄 określa, co łączy ludzi i na jakiej stopie ze sobą żyją. Może chodzić o pokrewieństwo, relację zawodową albo stopień zażyłości. Ogólniejsze 関係 pasuje również do związku między zjawiskami. 間柄 przywołuje konkretne osoby oraz to, czego mogą się po sobie spodziewać. Bliskość można opisać przez wskazanie tego, na co ludzie sobie wzajemnie pozwalają.",
    "title": "Od rozmowy do etyki Watsujiego",
    "context": "Filozof Watsuji Tetsurō nadał słowu szczególną wagę. Człowiek jest zarazem jednostką i uczestnikiem relacji, które współtworzą jego sposób istnienia. Pomyśl o obietnicy. Jedna osoba wypowiada słowa, druga zaczyna na niej polegać. Między nimi powstaje zobowiązanie. Taki przykład pozwala uchwycić sens „pomiędzy” obecny w 間, bez przypisywania wszystkim Japończykom jednego sposobu myślenia.",
    "ja": "私たちは冗談を言い合える間柄です。",
    "kana": "わたしたちはじょうだんをいいあえるあいだがらです。",
    "roma": "Watashitachi wa jōdan o iiaeru aidagara desu.",
    "pl": "Jesteśmy na takiej stopie, że możemy ze sobą żartować.",
    "tip": "言い合う oznacza wzajemne mówienie sobie czegoś. Forma potencjalna 言い合える opisuje swobodę, na jaką pozwala relacja.",
    "related": [
      "主体",
      "無我"
    ],
    "refs": [
      "aid",
      "watsuji"
    ]
  },
  "無我": {
    "meaning": "W buddyzmie 無我 odnosi się do nauki o braku trwałego, niezależnego „ja”. Wyobraź sobie, że przyglądasz się kolejno ciału, odczuciom, rozpoznawaniu, dyspozycjom i świadomości. Każdy z tych pięciu składników doświadczenia podlega zmianie. Pytanie brzmi, który z nich dałoby się uznać za niezmienny rdzeń osoby. W takim kontekście „bezinteresowność” byłaby mylącym przekładem.",
    "title": "Kiedy zapominasz o całym świecie",
    "context": "W potocznym 無我夢中 chodzi o całkowite pochłonięcie czynnością. Muzyk może tak opisać chwilę, w której podczas gry przestał zwracać uwagę na upływ czasu. Porównaj to z filozoficznym 無我. Chwilowe zniknięcie uwagi skierowanej na siebie jest doświadczeniem, a pytanie o istnienie trwałej jaźni dotyczy struktury osoby. Te dwa sensy łączy obraz zaniku „ja”.",
    "ja": "無我夢中でギターを弾きました。",
    "kana": "むがむちゅうでギターをひきました。",
    "roma": "Muga muchū de gitā o hikimashita.",
    "pl": "Grałem na gitarze, zapominając o całym świecie.",
    "tip": "で wskazuje tu stan towarzyszący grze. 弾く czytamy hiku, kiedy chodzi o grę na gitarze lub fortepianie.",
    "related": [
      "間柄",
      "主体"
    ],
    "refs": [
      "buddha",
      "muga"
    ]
  }
};
