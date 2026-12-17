# Planer wyjazdów

Wspólny planer wyjazdów – solo, we dwoje albo z ekipą. Rezerwacje (loty, pociągi, noclegi), plan dzień po dniu, lista „do ogarnięcia” z przypisywaniem osób, wydatki z rozliczeniem „kto komu ile”, pakowanie i ankiety.

Organizator tworzy wyjazd i wysyła link (`…/#t-<id>`). Każdy, kto go otworzy, dołącza bez zakładania konta.

## Jak to działa

- Statyczna strona (jeden plik `index.html`, bez frameworków) hostowana na GitHub Pages.
- Dane w **Firebase Firestore** (darmowy plan Spark), synchronizacja na żywo między osobami.
- **Logowanie anonimowe** Firebase – nikt nie podaje e-maila ani hasła.
- Dostęp do wyjazdu = znajomość losowego identyfikatora z linku (reguły w `firestore.rules`).
- Bez konfiguracji Firebase strona działa w **trybie demo** (dane tylko w przeglądarce).

## Konfiguracja Firebase (jednorazowo, ~5 minut)

1. Wejdź na <https://console.firebase.google.com> → **Add project** (Google Analytics można wyłączyć).
2. **Build → Firestore Database → Create database** → wybierz region (np. `eur3`) → tryb produkcyjny.
3. **Firestore → Rules** → wklej zawartość `firestore.rules` → **Publish**.
4. **Build → Authentication → Get started → Sign-in method → Anonymous → Enable**.
5. **Authentication → Settings → Authorized domains** → dodaj `<twoj-login>.github.io`.
6. **Project settings (⚙) → Your apps → Web (`</>`)** → zarejestruj aplikację → skopiuj obiekt `firebaseConfig`.
7. Wklej wartości do `firebase-config.js`, zrób commit i push. Po minucie strona działa na wspólnej bazie.

## Uruchomienie lokalnie

Dowolny serwer plików statycznych, np. `npx serve .` – i otwórz `http://localhost:3000`.

## Uwagi

- Link do wyjazdu daje pełny dostęp do edycji – wysyłaj go tylko ekipie.
- Lista „Twoje wyjazdy” jest zapamiętywana w przeglądarce. Na nowym urządzeniu wystarczy ponownie otworzyć link.
- Pliki biletów (PDF) trzymaj np. na Google Drive i wklej link w rezerwacji.
