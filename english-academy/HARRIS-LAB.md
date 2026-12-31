# Harris Lab: shadowing na autentycznych nagraniach

Moduł `harris-lab.js` + `harris-lab.css` + zaszyfrowane dane `harris-lab.bin`. Materiały są przeznaczone do prywatnego użytku.

## Co jest w repozytorium, a czego nie ma

| Element | Gdzie |
|---|---|
| Transkrypcje, tłumaczenia, czasy słów, opisy zjawisk | tylko w `harris-lab.bin` (AES-256-GCM) |
| Kod dostępu | nigdzie w repo; na urządzeniu w `localStorage` (`englishAcademy.labCode.v1`) |
| Nagrania | u wydawców (TED, podcast Lexa Fridmana); do pamięci przeglądarki trafia tylko odtwarzany fragment |

Repozytorium i GitHub Pages są publiczne, dlatego **nie zapisuj w nich jawnej wersji danych ani kodu**.
Link odblokowujący ma postać `…/english-academy/#shadow?k=KOD`; kod jest usuwany z adresu po otwarciu.

## Tryby

12 fragmentów po ok. minucie (po 3 z każdego źródła).

- **Micro**: jeden wers, 1,8–7,7 s, średnio 4,4 s (145 wersów).
- **Medium**: kilka sąsiednich wersów, 22–31 s (30 fragmentów).
- **Extended**: cały fragment, 53–66 s (12 fragmentów).

Wszystkie tryby korzystają z tej samej listy słów z czasami. Tekst na ekranie i odtwarzany zakres wynikają z tych samych indeksów, więc nie da się pokazać tekstu krótszej próbki.

## Format danych (po odszyfrowaniu i rozpakowaniu gzip)

```
[{ id, src, title, titleEn,
   words:  [[tekst, start, koniec], …],            // sekundy w nagraniu wydawcy
   lines:  [[pierwszeSłowo, ostatnieSłowo, tłumaczenie], …],
   medium: [[pierwszyWers, ostatniWers], …],
   marks:  [[typ, od, do, potwierdzone, pełneIPA, połączoneIPA, wyjaśnienie, wskazówka], …] }]
```

Typy: `link`, `reduce`, `weak`, `flap`, `assim`, `elide`, `stress`.

Plik: sól (16 B) | IV (12 B) | AES-256-GCM(gzip(JSON)); klucz PBKDF2-SHA256, 200 000 iteracji.
Po zmianie danych podbij `?v=` przy `harris-lab.bin` w `harris-lab.js` i `sw.js` oraz `CACHE` w `sw.js`.

## Odtwarzanie

- **TED**: `<video>` z plikiem MP4 wydawcy.
- **Lex Fridman**: pliki MP3 nie mają tablicy przewijania, a rzeczywisty bitrate #185 (11 982 B/s) różni się od nominalnego (12 000 B/s). Zwykłe przewijanie trafiało 0,8–1,4 s za daleko. Moduł pobiera więc dokładnie te ramki MP3, które należą do fragmentu, sprawdza nagłówek każdej z nich i odtwarza je jako WAV. Gdy wydawca podmieni plik, pojawi się komunikat zamiast rozjechanego tekstu.
- **YouTube**: wariant zapasowy ze stałym przesunięciem (`off`), dokładność ok. ±0,3 s.

## „Potwierdzone” i „przewidywane”

1. Reguły wymowy General American wskazują miejsca, w których zjawisko może wystąpić.
2. Model fonetyczny (wav2vec2 dostrojony na TIMIT) porównuje w tym miejscu wariant połączony z pełnym.
3. Logarytm ilorazu wiarygodności ≥ 2 (linking ≥ 5): **potwierdzone**. ≤ −2: miejsce usunięte, bo mówca użył pełnej formy. Pomiędzy: **przewidywane**.
4. Akcent zdaniowy: wysokość tonu, głośność i długość na tle sąsiednich słów.

Próba kontrolna fałszywych potwierdzeń: flapping 0/52, formy słabe 4/150, linking 2/65. Redukcji, asymilacji i elizji nie dało się tak sprawdzić. To analiza automatyczna, a nie transkrypcja fonetyka.

## Sprawdzanie zgodności tekstu z dźwiękiem

Testuj w przeglądarce, a nie tylko w ffmpeg: przewijanie MP3 różni się między nimi. Użyta procedura:

1. Nagranie wyjścia odtwarzacza (Web Audio) i korelacja z plikiem źródłowym: początek i koniec każdego z 12 fragmentów Extended w granicach ok. 30 ms.
2. Niezależna transkrypcja tego, co odtworzono, i porównanie z tekstem na ekranie.
3. Miejsca sporne: porównanie głosek z modelem fonetycznym.

Model Whisper pomija zająknięcia i wtrącenia („that – that”, „you know”). Transkrypcje celowo je zachowują.
