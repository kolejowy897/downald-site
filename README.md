# Strona z pobieraniem plików (GitHub Pages)

Ta paczka jest gotowa do wrzucenia na GitHuba i publikacji przez **GitHub Pages**.

## Szybki start (bez gita)
1. Zaloguj się na GitHub i kliknij **New repository**.
2. Nazwa repozytorium: np. `download-site` (może być dowolna, bez spacji).
3. Po utworzeniu repo → **Add file** → **Upload files** → przeciągnij *cały folder* (lub wrzuć ZIP i użyj „Upload files” plikami).
4. Wejdź w **Settings** → **Pages** → **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main** (lub master), Folder: **/** (root)
5. Po chwili pojawi się adres strony (np. `https://twoj-login.github.io/download-site/`).

## Alternatywa: Git + Actions
- Repo zawiera workflow `.github/workflows/pages.yml`. Wystarczy push do gałęzi `main`, a GitHub Actions zdeployuje stronę do Pages.

## Ważne
- Jeśli używasz podfolderu (np. `twoj-login.github.io/nazwa-repo`), adres serwisu workerów SW może się zmienić. W tej paczce używamy ścieżek względnych, więc nie wymaga to zmian.
- Jeśli dodasz **własną domenę**, utwórz plik `CNAME` w katalogu głównym repo z jedną linią: `twojadomena.pl` i dodaj rekord CNAME u dostawcy DNS.

Powodzenia! :)