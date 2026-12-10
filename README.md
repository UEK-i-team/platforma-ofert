# Platforma Ofert

Platforma agregująca oferty pracy, staży i praktyk dopasowana pod kierunki studiów oraz dyspozycyjność studentów Uniwersytetu Ekonomicznego w Krakowie (UEK). Projekt realizowany w ramach koła naukowego **UEK i-team**.

## Zakres MVP v1.0

- **Agregacja ofert (Backend + Scrapery):** automatyczne pobieranie ofert stażowych i juniorskich z wybranych portali, deduplikacja oraz wygaszanie nieaktualnych linków.
- **Dopasowanie pod studentów UEK:** tagowanie pod kierunki studiów UEK, tryb pracy (zdalny / hybrydowy Kraków / stacjonarny), wymiar godzin i widełki płacowe.
- **REST API (Django + PostgreSQL):** paginacja, filtrowanie, wyszukiwanie tekstowe i widok szczegółów oferty.
- **Aplikacja webowa (Next.js + React + TypeScript):** lista ofert, filtry zsynchronizowane z URL (`searchParams`), strona szczegółów oferty (RWD).
- **Moderacja (Django Admin):** ręczne poprawianie i weryfikacja tagów oraz ofert.

## Stack technologiczny

| Obszar | Technologie |
| --- | --- |
| Backend & Scrapery | Python 3.11+, Django, PostgreSQL |
| Frontend | Next.js, React, TypeScript |
| Design | Figma |

## Planowana struktura repozytorium

```text
platforma-ofert/
├── .github/          # Szablony PR, Issues, CODEOWNERS, GitHub Actions (CI)
├── backend/          # Aplikacja Django + REST API + scrapery (w przygotowaniu)
├── frontend/         # Aplikacja Next.js + TypeScript (w przygotowaniu)
├── CONTRIBUTING.md   # Zasady pracy z Gitem, branchami i Code Review
└── README.md
```

## Jak dołączyć i zacząć pracę

1. Zapoznaj się ze stroną onboardingową na Notion oraz z [CONTRIBUTING.md](./CONTRIBUTING.md).
2. Wybierz zadanie z zakładki **Issues** (szukaj labelki `good first issue`) lub z tablicy **GitHub Projects** i przypisz się do niego.
3. Utwórz branch z aktualnego `develop` (`feat/...`, `fix/...`, `chore/...`) i po skończeniu otwórz Pull Request do `develop`.

> **Model branchy:** `develop` (domyślny branch roboczy) → `main` (stabilne wydania). Szczegóły w [CONTRIBUTING.md](./CONTRIBUTING.md).
