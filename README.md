# Dartomat – liczenie punktów w darta kamerą telefonu

Cała aplikacja to jeden plik: `index.html` (bez serwera i bez instalacji).

## Gry
- **X01** – 301 / 501 / 701 / 901, wejście dowolne lub podwójne, wyjście podwójne / master / proste, fury, podpowiedzi zakończeń, średnia na 3 lotki
- **Cricket** – 15–20 i bull, tabela znaków, MPR
- **Dookoła tarczy** – 1 → 20 → bull, opcja przeskakiwania mnożnikiem
- **Najwięcej punktów** – suma w 5 / 7 / 10 / 15 rundach

Gracze (do 8) i ustawienia zapisują się w telefonie, a przerwaną grę można wznowić.

**Historia**: w trakcie gry przycisk **Historia** pokazuje wszystkie rundy z lotkami każdego gracza, średnie
i najlepszą turę (tam też można poprawić odczyt). Skończone gry trafiają do **Historii gier** na ekranie startowym.

## Uruchomienie z kamerą
Przeglądarka daje dostęp do kamery tylko przez **https**, dlatego plik trzeba wystawić w sieci:

1. **Netlify Drop** (najprościej): wejdź na https://app.netlify.com/drop i przeciągnij folder `dartomat`. Dostaniesz adres https.
2. **GitHub Pages**: wrzuć `index.html` do repozytorium → Settings → Pages → wybierz gałąź `main`.

Otwórz adres w Chrome (Android) lub Safari (iPhone) i zezwól na kamerę. „Dodaj do ekranu głównego” da ikonę jak w zwykłej aplikacji.

## Jak grać z kamerą
1. Telefon na statywie 0,7–1 m od tarczy, z boku (30–45°) lub poniżej, cała tarcza w kadrze i zajmująca co najmniej
   połowę szerokości obrazu. Z daleka i na wprost lotki widać od tyłu: piórko zasłania baryłkę, a lotki blisko siebie
   zlewają się w jedną. Po skanie aplikacja podpowie, jeśli tarcza jest za mała albo telefon stoi na wprost.
2. **Start gry** – kamera włącza się sama. Przy pustej tarczy naciśnij **Kalibruj**: aplikacja zeskanuje tarczę
   (po czerwono-zielonych pierścieniach, pod dowolnym kątem) i pokaże siatkę z numerami. Jeśli pasuje – **Pasuje**,
   jeśli 20 jest w złym miejscu – **Obróć numery**. Jest też tryb **Ręcznie** (4 punkty).
3. Kalibracja jest zapamiętywana. Gdy telefon się przesunie, aplikacja to wykryje i poprosi o ponowną kalibrację.
4. Podczas rzucania tarcza jest duża i przybliżona (**Cały obraz** pokazuje pełny kadr). Po 3 lotkach obraz zasłania plansza „Wyjmij lotki” – po wyjęciu (albo **Lotki wyjęte**) wraca duża tarcza dla następnego gracza.
5. Każde trafienie jest liczone i odczytywane głosem. Po 3 lotkach – komunikat i imię następnego gracza;
   wyjmij lotki, a gracz przełączy się sam. Po każdej rundzie aplikacja mówi i pokazuje, kto prowadzi
   i ile brakuje do wygranej (w X01 – ile punktów zostało każdemu).
6. **▶ Powtórka** na planszy „Wyjmij lotki” odtwarza rzuty tury w zwolnionym tempie (3×) i przybliża punkt wbicia.
   Telefon trzyma w pamięci ostatnie ~2 s obrazu tarczy, więc nic nie jest nagrywane na stałe.
   Powtórki można wyłączyć na ekranie startowym („Powtórki rzutów”).

## Jak działa detekcja
1. **Kalibracja**: skan znajduje pierścienie podwójne/potrójne i bull, wylicza homografię (obraz ↔ tarcza),
   a potem dociąga ją z dokładnością do ułamka piksela do krawędzi pól w pełnej rozdzielczości.
2. **Wykrycie rzutu**: mały podgląd wykrywa ruch. Gdy obraz się uspokoi, klatka w wysokiej rozdzielczości jest
   porównywana z klatką sprzed rzutu. Najpierw obie klatki są dokładnie nakładane na siebie (przesunięcie, obrót,
   skala – z dokładnością do ułamka piksela). Dzięki temu drobne drgnięcie telefonu czy stabilizacja obrazu nie
   wyglądają jak rzut, a siatka kalibracji podąża za takimi ruchami. Zmiany jasności i balansu bieli są wyrównywane,
   a cienie (równomierne przyciemnienie) pomijane. Gdy kamera zmieni ostrość, zmieniają się naraz wszystkie krawędzie
   tarczy – wtedy zmiany na krawędziach nie są brane za lotkę. Cienkie „kreski” wzdłuż drutów i pierścieni też są
   odrzucane, bo lotka (piórko, baryłka) jest grubsza.
3. **Grot**: lotka wbija się pod kątem, a telefon patrzy z boku lub z dołu, więc lotka na obrazie „odstaje”.
   Z kalibracji wynika model kamery (w którą stronę na obrazie odstaje lotka prostopadła do tarczy).
   Aplikacja szuka linii lotki od piórka przez trzon i baryłkę. Czarny trzon na czarnym polu bywa
   niewidoczny – wtedy przeskakuje przerwę. Nowa lotka bywa częściowo schowana za piórkiem wcześniejszej:
   aplikacja pamięta, gdzie są wcześniejsze lotki, i zasłonięty odcinek nie kończy linii. Cienka stalowa igła
   grotu (ok. 2 mm, do ~2,5 cm) bywa za słaba dla zwykłego progu – za baryłką jest śledzona czulszym progiem
   w wąskim pasie wzdłuż linii lotki. Cień lotki (ciemniej, ten sam kolor pola) nie jest brany za igłę.
   Za punkt wbicia bierze koniec linii po stronie tarczy.
   Ten punkt leży na płaszczyźnie tarczy, więc homografia daje dokładne pole i mnożnik.
4. **Wyjęcie lotek**: aplikacja pamięta, gdzie była każda lotka z tury, i sprawdza, czy te miejsca znów wyglądają
   jak pusta tarcza.

W symulacji ustawienia jak na zdjęciach (telefon nisko, tarcza mała w kadrze, lotki pochylone o 8–26°,
cienie, zmiany ekspozycji) ok. 90% lotek jest liczonych dokładnie, a typowy błąd to ~2 mm.
Pomyłki zdarzają się na samej granicy pól. Przy drganiach telefonu, zmianach ostrości i ekspozycji
nie pojawił się w symulacji żaden fałszywy rzut.

**Lepsza dokładność:**
- tarcza jak największa w kadrze (telefon bliżej lub wyżej),
- wyższa rozdzielczość: aplikacja prosi o 1080p,
- dobre, równe światło,
- telefon nie na wprost, tylko z boku lub z dołu.

## Głos
Aplikacja odczytuje trafienia jak sędzia: „potrójna dwudziestka”, „Ania, sto osiemdziesiąt!”, a gdy gracz ma
zakończenie: „Rzuca Tomek. Zostało czterdzieści, podwójna dwudziestka”. Po rundzie: „Po ósmej rundzie prowadzi…”.
Na ekranie startowym można wybrać **głos lektora** (domyślnie najlepszy polski głos w telefonie), **tempo mowy**
i odsłuchać próbkę. Najnaturalniej brzmią głosy „online” i „rozszerzone/premium”:
- **Android**: w Ustawieniach wyszukaj „Zamiana tekstu na mowę” (zwykle w Ułatwieniach dostępu) → silnik Google
  → ⚙ → Zainstaluj dane głosowe → polski i wybierz głos (przeglądarka używa głosu ustawionego w telefonie),
- **iPhone**: Ustawienia → Dostępność → Zawartość mówiona → Głosy → Polski → pobierz głos w wersji rozszerzonej.

## Zły odczyt i raport błędu
Dotknij źle odczytanej lotki: w okienkach pod wynikiem, na planszy „Wyjmij lotki” albo w **Historii**.
Wybierz właściwe pole (pojedyncze / podwójne / potrójne + liczba) albo **Wskaż miejsce wbicia na obrazie**.
Wynik, fury i kolejność graczy przeliczą się same. Jeśli poprawka zmienia furę, tura się wydłuża albo skraca.

Każda poprawka lotki odczytanej z kamery zapisuje w telefonie **raport błędu**: jeden plik JPG z obrazem
przed i po rzucie, powiększeniem okolic lotki i wykrytymi zmianami (czerwone – zmiana, niebieskie – wcześniejsze
lotki, cyjan – znaleziony grot, zielone – pole wskazane w poprawce). W pliku zapisane są też dane odczytu
(kalibracja, model kamery, progi, przebieg wyszukiwania linii lotki, maski zmian). Przycisk **Błędy odczytu (N)**
w panelu kamery → **Udostępnij wszystkie** wysyła raporty – najlepiej prosto do rozmowy z Claude albo mailem.
Komunikatory (WhatsApp, Messenger) zmniejszają zdjęcia i gubią zapisane w nich dane. Na podstawie raportów można
poprawić detekcję. Telefon trzyma do 40 ostatnich raportów.

**Zapisz klatkę** zapisuje obrazy ostatnich 3 rzutów: przed/po, wykryte zmiany, znaleziony grot, odczyt i dane kalibracji.
