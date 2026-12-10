# Dartomat – liczenie punktów w darta kamerą telefonu

Cała aplikacja to jeden plik: `index.html` (bez serwera i bez instalacji).

## Gry
- **X01** – 301 / 501 / 701 / 901, wejście dowolne lub podwójne, wyjście podwójne / master / proste, fury, podpowiedzi zakończeń, średnia na 3 lotki
- **Cricket** – 15–20 i bull, tabela znaków, MPR
- **Dookoła tarczy** – 1 → 20 → bull, opcja przeskakiwania mnożnikiem
- **Najwięcej punktów** – suma w 5 / 7 / 10 / 15 rundach

Gracze (do 8) i ustawienia zapisują się w telefonie, a przerwaną grę można wznowić.

## Uruchomienie z kamerą
Przeglądarka daje dostęp do kamery tylko przez **https**, dlatego plik trzeba wystawić w sieci:

1. **Netlify Drop** (najprościej): wejdź na https://app.netlify.com/drop i przeciągnij folder `dartomat`. Dostaniesz adres https.
2. **GitHub Pages**: wrzuć `index.html` do repozytorium → Settings → Pages → wybierz gałąź `main`.

Otwórz adres w Chrome (Android) lub Safari (iPhone) i zezwól na kamerę. „Dodaj do ekranu głównego” da ikonę jak w zwykłej aplikacji.

## Jak grać z kamerą
1. Telefon na statywie, 0,5–1,5 m od tarczy, z boku lub poniżej, cała tarcza w kadrze, telefon pionowo.
2. **Start gry** – kamera włącza się sama. Przy pustej tarczy naciśnij **Kalibruj**: aplikacja zeskanuje tarczę
   (po czerwono-zielonych pierścieniach, pod dowolnym kątem) i pokaże siatkę z numerami. Jeśli pasuje – **Pasuje**,
   jeśli 20 jest w złym miejscu – **Obróć numery**. Jest też tryb **Ręcznie** (4 punkty).
3. Kalibracja jest zapamiętywana. Gdy telefon się przesunie, aplikacja to wykryje i poprosi o ponowną kalibrację.
4. Podczas rzucania tarcza jest duża i przybliżona (**Cały obraz** pokazuje pełny kadr). Po 3 lotkach obraz zasłania plansza „Wyjmij lotki” – po wyjęciu (albo **Lotki wyjęte**) wraca duża tarcza dla następnego gracza.
5. Każde trafienie jest liczone i odczytywane głosem. Po 3 lotkach – komunikat i imię następnego gracza;
   wyjmij lotki, a gracz przełączy się sam.

## Jak działa detekcja
Porównuje klatkę po rzucie z klatką przed rzutem (różnica kolorów), znajduje nowy obiekt (lotkę),
wyznacza jej oś i bierze cieńszy koniec jako grot. Punkt jest przeliczany na współrzędne tarczy
przez homografię z kalibracji, a stamtąd na pole i mnożnik.

Ograniczenia: jedna kamera nie widzi głębi, więc przy lotkach zasłaniających się, słabym świetle
lub telefonie na wprost tarczy odczyt może wskazać sąsiednie pole. Zawsze można cofnąć i dotknąć
miejsca na obrazie albo wpisać wynik z klawiatury.
