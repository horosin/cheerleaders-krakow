# Cheerleaders Kraków

This is a project for a non-profit organization that my mom is involved in.

A Next.js static export site for a cheerleading team in Kraków, Poland. It showcases the team, news, and championship information, with content managed via PagesCMS markdown files under `content/`.

## Edycja języków w Pages CMS

Polska strona działa pod `/`, a angielska pod `/en/`. W [Pages CMS](https://pagescms.org/docs/configuration/localization/) wybierz **Polski** lub **English** w edytowanym wpisie. Obie wersje zapisują się w tym samym pliku. Zmiana wspólnego pola, np. telefonu, logo, listy zespołów lub sponsorów, dotyczy obu języków.

- **Strona główna** i **Ogólne** mają osobne teksty, menu i stopki. W sekcji „Z życia klubu” na polskiej stronie pojawiają się najnowsze wpisy, a na angielskiej opis i zdjęcie klubu.
- **Aktualności**, **strony stowarzyszenia**, **pozostałe strony** i **finansowanie** publikuj tylko po polsku. Link do ważnej nowej podstrony możesz dodać w angielskim menu „In Polish”. Na stronach bez tłumaczenia przycisk EN prowadzi do angielskiej strony głównej.
- **Treningi i klub (tylko PL)** zawiera siedem niezależnych stron. W polskiej stopce otwórz **Treningi i klub**. W angielskiej stopce skrót **Training sign-up (in Polish)** prowadzi do zapisów. Listę i kolejność linków zmienisz w **Ogólne → Kolumny stopki**. Opcja **Rozwijana lista pod kolumnami** wyświetla linki pod wspólnym tytułem. Adres sali i kontakt pochodzą z sekcji **Ogólne**, a zespoły i odnośnik do zapisów ze **Strony głównej**.
- Na stronie **Kontakt i dojazd** możesz zmienić listę pytań. Formularz przygotowuje tekst w przeglądarce. Wiadomość użytkownik wysyła sam w swojej poczcie. Aby ukryć formularz, usuń wszystkie pytania.
- **Filmy** dodawaj raz w sekcji „Ogólne”. Film pojawi się w każdym języku, w którym wpiszesz tytuł.
- **Mistrzostwa** dodawaj jako jeden wpis z tytułem w obu językach. Nazwa pliku, daty, zdjęcie i film są wspólne. W najnowszej edycji uzupełnij zaproszenie na stronę główną oraz linki do strony zawodów, zgłoszeń drużyn i materiałów dla mediów osobno dla każdego języka. Zachowaj adresy w formacie `/championship-2026/` i `/championship-2026/en/`.

Po zapisaniu zmian na głównej gałęzi wybierz **Publikuj stronę** w Pages CMS.

## Informacje dla wyszukiwarek

- W sekcji **Strona główna** wpisz tytuł i krótki opis dla każdego języka. Nazwa klubu pojawi się na końcu tytułu automatycznie. Przy zapisach podaj, kto może dołączyć i co ćwiczymy.
- Miejsce treningów edytuj w sekcji **Ogólne** w danych kontaktowych. Ten sam adres pojawia się przy zapisach, w stopce i w danych strukturalnych klubu. Adres zawodów podaj we wpisie mistrzostw.
- W aktualnościach napisz zajawkę odpowiadającą na najważniejsze pytanie czytelnika. Na stronach stowarzyszenia i pozostałych stronach możesz dodać osobny opis. Gdy zabraknie zajawki lub opisu, strona użyje pierwszego akapitu. W archiwum mistrzostw opis pochodzi z pierwszego akapitu sekcji opisującej zawody.

## Basic setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Open http://localhost:3000 to view the site.

## Quality checks

```bash
npm run lint
npm test
npm run build
```

`npm run build` generates WebP versions of the news photos, club photo and sponsor logos in `out/images/` and checks the exported HTML, sitemap and robots.txt before deployment. Use the full npm command so both postbuild steps run.
