# Risk Shield Command Center — Slide Deck

Minimalistyczny pokaz slajdów w estetyce Vortex Analytica, inspirowany narracją produktową Phila Ive’a: duże przestrzenie, precyzyjna typografia Inter, akcenty na cyfrach i detalach.

---

## Slide 01 — Otwarcie & agenda
- **Narrative focus**: Ustanów atmosferę spokoju i kompetencji; podkreśl, że to wizja produktu gotowego na wdrożenie.
- **Hero text**: `Risk Shield Command Center`
- **Supporting line**: `Ochrona klientów i kapitału w czasie rzeczywistym`
- **Meta line**: `Demo konceptu · Vortex Analytica · Kwiecień 2024`
- **Visual direction**:
  - Tło: miękki gradient 135° `#125259 → #69B7BF`, dodatkowo subtelna winieta.
  - Logo Vortex w lewym górnym, placeholder logo banku w prawym górnym rogu, oba w monochromie Deep Teal.
  - Agenda w postaci trzech kapsuł na dole (`Trendy zagrożeń`, `Trzy scenariusze`, `KPI & kolejne kroki`) z delikatnym obrysem `rgba(18,82,89,0.25)`.
- **Presenter cues**: 40 min + Q&A; potwierdź, że demo operuje na syntetycznych danych i jest w trybie read-only względem systemów banku.

---

## Slide 02 — Krajobraz zagrożeń
- **Narrative focus**: Pokazać skalę i dynamikę, bez przeładowania tekstem.
- **Headline**: `Fraudy finansowe eskalują`
- **Visual direction**:
  - Lewa połowa: trzy pionowe karty danych (Deep Teal tekst na Cloud White) z liczbą i trendem (`+35%` Fraud kartowy, `+18%` BEC, `+22%` Fraud kredytowy).
  - Prawa połowa: minimalistyczny wykres kolumnowy (Neutral Gray tło, Ocean Blue kolumny) + nad nim cienka linia trendu w gradiencie marki.
  - Tytuł wyrównany do lewego marginesu, duży Display 48px.
- **Supporting copy**:
  - `Regulatorzy: PSD2 · Rekomendacja D · silne raportowanie`
  - `Klient: natychmiastowa decyzja, brak tarcia`
  - `Bank: rozproszone narzędzia = opóźniona reakcja`
- **Presenter cues**: Wyraź, że te dane są syntetyczne, ale zbliżone do rozmów z bankami.

---

## Slide 03 — Misja Risk Shield
- **Narrative focus**: Skondensowana obietnica produktu w trzech filarach.
- **Headline**: `Zwinny ekosystem antyfraudowy`
- **Visual direction**:
  - Centralny diagram z trzema przenikającymi się kręgami (transparentne spiralne motywy, gradient wypełnienia).
  - Każdy filar kapsułkowy podpis: `Real-time Detection`, `Inteligentne Reguły`, `Case Management`.
  - Delikatne linie łączące do krótkich opisów po obwodzie.
- **Supporting copy**:
  - `Hybrydowy silnik: reguły biznesowe + ML + graph analytics`
  - `Panel operacyjny dla analityków i managementu`
  - `Otwarte API, integracja w tygodniach, nie w kwartałach`
- **Presenter cues**: Zaproś do przejścia przez trzy scenariusze pokazujące każdy filar.

---

## Slide 04 — Plan demonstracji
- **Narrative focus**: Przedstaw plan jako luksusowe menu degustacyjne.
- **Headline**: `Plan demonstracji`
- **Visual direction**:
  - Tabela bez linii, trzy kolumny (Scenariusz, Czas, Wartość), tekst Carbon Black na Cloud White.
  - Ikony-outline w Ocean Blue: tarcza, przelew, dokument.
  - Delikatna pionowa linia w Neutral Gray 300 między wierszami.
- **Content**:
  - `Kradzież karty · 10 min · Ratowanie środków klienta w czasie rzeczywistym`
  - `Business Email Compromise · 7 min · Zapewnienie kontroli przy zmianie beneficjenta`
  - `Fraud kredytowy · 8 min · Szybka ocena wniosków wysokiego ryzyka`
- **Presenter cues**: Przypomnij o personach (`Jan Kowalski`, `Anna Nowak`) i że to dane syntetyczne.

---

## Slide 05 — Scenariusz A / Live Detection
- **Narrative focus**: Decyzja w sekundach, kontrast koloru zielonego i czerwonego ograniczony do minimum.
- **Headline**: `Scenariusz A — Kradzież karty`
- **Visual direction**:
  - Para kart transakcji na matowym tle. Po lewej zieleń (Ocean Blue mutowana) `APPROVE`, po prawej sygnał ostrzegawczy Deep Teal z czerwonym akcentem tylko na wskaźniku.
  - Nad kartami subtelny wykres przepływu z animowanym punktem.
  - Po prawej callout w gradientowej ramce: `Blokada 8 900 PLN w 2 sekundy`.
- **Data blocks**:
  - `PLN 89,50 · Warszawa · Score 12 (APPROVE)` — podpórka `Geolokalizacja spójna`
  - `PLN 8 900 · Lagos · Score 96 (BLOCK)` — podpórka `Velocity · MCC high risk`
- **Presenter cues**: Podkreśl alert w `AlertsList` i reakcję klienta (push, SMS).

---

## Slide 06 — Scenariusz B / Konfiguracja reguł
- **Narrative focus**: Pokaż, że konfiguracja jest szybka i elegancka.
- **Headline**: `Scenariusz B — Business Email Compromise`
- **Visual direction**:
  - Po lewej panel kreatora reguł (białe płótno, cienkie linie, check-boxy z gradientową kropką aktywną).
  - Po prawej wertykalna oś czasu zdarzeń (tworzenie beneficjenta, brak autoryzacji, eskalacja).
- **Data highlights**:
  - `Kwota 420 000 PLN · Nowy beneficjent · Brak dual approval`
  - `Reguła: amount > 250k · kraj = CZ · brak drugiej autoryzacji`
  - `ML boost: +18 pkt za nietypową porę i nowe IP`
- **Callout**: `Status HOLD + eskalacja + playbook komunikacji`
- **Presenter cues**: Dodaj regułę na żywo, pokaż natychmiastowy wpływ na scoring.

---

## Slide 07 — Scenariusz C / Case Management
- **Narrative focus**: Minimalistyczny workspace, skupienie na informacji.
- **Headline**: `Scenariusz C — Fraud kredytowy`
- **Visual direction**:
  - Layout trzech sekcji: lewy panel `Dane klienta`, środek `Dokumenty`, prawy `Graf powiązań`.
  - Graf powiązań w stylu linii gradientowych, węzły w Ocean Blue / Deep Teal.
  - Kafelek SLA z odliczaniem w prawym górnym rogu.
- **Data highlights**:
  - `Anna Nowak · wniosek 75 000 PLN · Score 82 (REVIEW)`
  - `Feature importance: email age 24%, IP link 22%, dochód bez weryfikacji 18%`
  - `Workflow: przypisanie → SLA 4h → Request docs`
- **Callout**: `Graph analytics łączy IP z 4 poprzednimi sprawami`
- **Presenter cues**: Pokaż maskowanie danych w dokumentach i szybkie przypisanie zadania.

---

## Slide 08 — KPI po scenariuszach
- **Narrative focus**: Demonstruj efekty w syntetycznym pilocie; minimal tekst, duże liczby.
- **Headline**: `Wyniki pilota (dane syntetyczne)`
- **Visual direction**:
  - Grid 2x2 kart KPI na neutralnym tle (`False Positive Rate 1.8%`, `Uratowane środki 3.6 mln PLN`, `Średni czas zamknięcia 2h 15m`, `Automatyzacja no-touch 38%`).
  - Pod spodem cienka linia trendu z trzema seriami (card/BEC/application) rozróżnionymi odcieniami teal.
- **Presenter cues**: Porównaj do baseline banku, zaznacz że wykorzystujemy synthetic pilot.

---

## Slide 09 — Wartość biznesowa
- **Narrative focus**: Podsumowanie ROI, compliance i doświadczenia klienta.
- **Headline**: `Korzyści dla banku i klientów`
- **Visual direction**:
  - Dwa słupki porównawcze (Przed / Po) z gradientowym wypełnieniem; podpis `Straty fraudowe ↓24%`.
  - Po prawej trzy karty tekstowe na Cloud White z ikonami thin-line.
- **Supporting copy**:
  - `Redukcja strat fraudowych o 24% w pierwszym kwartale`
  - `Zgodność audytowa: pełne logi, spójność z Rekomendacją D`
  - `Lepsze doświadczenie klienta: mniej false positive, szybsze decyzje`
- **Presenter cues**: Zwiąż to z celami zarządu: ROI < 90 dni, satysfakcja NPS.

---

## Slide 10 — Kolejne kroki
- **Narrative focus**: Klarowna ścieżka współpracy, checklista w estetyce produktowej Apple.
- **Headline**: `Jak kontynuujemy współpracę?`
- **Visual direction**:
  - pionowa lista kroków z okrągłymi checkboxami w gradientzie, delikatny divider.
  - CTA button-style w dolnym rogu `Ustalmy termin warsztatu`.
- **Checklist**:
  - `Warsztat discovery z zespołami ryzyka i IT (1 dzień)`
  - `PoC na danych historycznych (4 tygodnie)`
  - `Integracja z API banku w trybie read-only`
  - `Definicja KPI i governance wspólnie z bankiem`
- **Presenter cues**: Zapytaj o dostęp do środowiska testowego i restrykcje bezpieczeństwa.

---

## Aneks — Zalecenia do nagrania demo
- Nagrywaj w 1920×1080, 30 fps, audio z cichego mikrofonu pojemnościowego.
- Użyj trybu `Szybka symulacja` (low/medium/high) przed wejściem w każdy scenariusz, by odświeżyć cache.
- Utrzymuj UI w trybie dark oparte na `--gradient-primary`; unikaj dodatkowych kolorów spoza palety.
- Po nagraniu dodaj napisy PL/EN oraz watermark `Sample Data` w Ocean Blue 60% opacity.
- Zachowaj tempo narracji ~140 słów/min, pauzy na przejściach, subtelne animacje (fade, slide).
