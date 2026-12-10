# Zasady współpracy (Contributing Guide)

Ten dokument opisuje standardy pracy w projekcie **Platforma Ofert** (Koło Naukowe UEK i-team).

## 1. Model branchy (`develop` -> `main`)

Stosujemy model dwubranchowy:

- **`main`** — stabilna wersja projektu (wydania / demo / produkcja). Bezpośredni `git push` jest zablokowany.
- **`develop`** — domyślny branch roboczy (integracyjny). Trafia tu cała bieżąca praca zespołu poprzez Pull Requesty. Bezpośredni `git push` jest zablokowany.
- **Branche zadań** — zawsze tworzone z aktualnego `develop`:
  - `feat/<krotki-opis>` — nowa funkcjonalność (np. `feat/uek-major-filter`)
  - `fix/<krotki-opis>` — poprawka błędu (np. `fix/scraper-deduplication`)
  - `chore/<krotki-opis>` — konfiguracja, zależności, porządki (np. `chore/docker-compose`)
  - `docs/<krotki-opis>` — dokumentacja (np. `docs/api-contract`)
- **`hotfix/<krotki-opis>`** — wyłącznie pilne poprawki produkcyjne tworzone z `main`, mergowane do `main` i z powrotem do `develop`.

## 2. Jak pracować nad zadaniem krok po kroku

1. **Wybierz Issue** z tablicy GitHub Projects (kolumna `Ready`) i przypisz się w **Assignees**. Zasada: *nie ma Issue -> nie ma kodu*.
2. **Pobierz najnowszy stan `develop` i utwórz branch:**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feat/krotki-opis
   ```
3. **Koduj i commituj małymi krokami**, stosując **Conventional Commits**:
   - `feat: dodanie filtrowania ofert po kierunku UEK`
   - `fix: poprawa paginacji na liście ofert`
   - `docs: uzupełnienie opisu endpointów API`
   - `refactor: wydzielenie parsera widełek płacowych`
   - `chore: konfiguracja lintera ruff`
4. **Przed otwarciem PR zaktualizuj swój branch i sprawdź projekt lokalnie:**
   ```bash
   git fetch origin
   git rebase origin/develop
   ```
   Upewnij się, że aplikacja wstaje bez błędów oraz przechodzą testy i lintery.
5. **Wypchnij branch i otwórz Pull Request do `develop`:**
   ```bash
   git push -u origin feat/krotki-opis
   ```
   - Wypełnij szablon PR i podepnij Issue wpisując `Closes #<numer>`.
   - Przy zmianach UI dołącz screenshot (desktop + mobile).
   - Trzymaj PR-y małe (jedno zadanie = jeden PR, optymalnie 100–400 linii).

## 3. Code Review i mergowanie

- **Minimum 1 akceptacja (Approve)** od innej osoby z zespołu oraz wszystkie komentarze oznaczone jako **Resolved**.
- **Czas reakcji:** staramy się robić review w ciągu **24–48 godzin**, żeby nikt nie był zablokowany.
- **Kultura review:** komentujemy kod, nie osobę; drobne sugestie stylistyczne oznaczamy prefiksem `nit:`.
- **Merge do `develop`:** wyłącznie przez **Squash and merge** (GitHub automatycznie usuwa stary branch).
- **Wydanie (`develop` -> `main`):** na koniec sprintu lub milestone'u osoba prowadząca otwiera PR z `develop` do `main`, merguje przez **Create a merge commit** (aby zachować wspólną historię obu branchy) i tworzy tag / GitHub Release (np. `v0.1.0`).

## 4. Bezpieczeństwo

- **Nigdy nie commituj sekretów** (`.env`, haseł do bazy, tokenów, kluczy API).
- W repozytorium trzymamy wyłącznie `.env.example` z bezpiecznymi wartościami przykładowymi.
