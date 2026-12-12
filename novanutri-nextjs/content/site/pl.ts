// Machine-drafted marketing copy for review (Polish — pl). Privacy Policy and Terms bodies are not in this file.
// Source: Riov-Web 0292fb3027a1c32f6d5b787ebcf9126b7857b4b7 (main, after Portuguese PR #22), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/pl.ts (locale code "pl", htmlLang "pl-PL").
import type { SiteMessages } from "./en";

const messages = {
  meta: {
    title: "Riov | Planuj mądrzej. Jedz lepiej. Wydawaj mniej.",
    description:
      "Riov układa śródziemnomorskie plany posiłków na tydzień lub maksymalnie na miesiąc, dopasowane do Twojej diety i celu kalorycznego. Koszty to szacunki na podstawie cen półkowych w supermarketach w Europie i Stanach Zjednoczonych i mogą się zmienić lub różnić w sklepie.",
  },
  nav: {
    logoAlt: "Logo Riov",
    primary: "Menu główne",
    getApp: "Pobierz aplikację",
    features: "Funkcje",
    about: "O nas",
    collaborations: "Współpraca",
    investors: "Inwestorzy",
    contact: "Kontakt",
    forBrands: "Dla marek",
    skip: "Przejdź do treści",
    darkMode: "Tryb ciemny",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    searchLanguages: "Szukaj języków",
    noLanguages: "Brak języków",
  },
  hero: {
    badge: "Już dostępna na iOS i Android",
    line1: "Planuj mądrzej.",
    line2: "Jedz lepiej.",
    line3: "Wydawaj mniej.",
    body: "Riov układa Twój śródziemnomorski plan posiłków na tydzień lub maksymalnie na miesiąc, śledzi to, co jesz, i tworzy listę zakupów. Koszty to szacunki na podstawie cen półkowych w supermarketach w Europie i Stanach Zjednoczonych i mogą się zmienić lub różnić w sklepie.",
    googlePlayAlt: "Pobierz z Google Play",
    appStoreAlt: "Pobierz w App Store",
    appLanguagesNote:
      "Aplikacja jest obecnie dostępna w językach: angielskim, hiszpańskim, katalońskim, francuskim, włoskim, rumuńskim i duńskim, ale jeszcze nie po polsku.",
    qrAlt: "Zeskanuj, aby pobrać Riov",
    scan: "Zeskanuj, aby pobrać",
    mockupAlt: "Interfejs aplikacji Riov",
    shotIntake: "Dzisiejsze spożycie",
    shotRecipes: "Przepisy z cenami",
    shotPlan: "Plan tygodniowy",
    shotsLabel: "Ekrany aplikacji Riov",
    prevShot: "Poprzedni ekran",
    nextShot: "Następny ekran",
    shots: {
      home: "Dzisiejsze spożycie",
      planner: "Planer tygodniowy",
      basket: "Lista zakupów",
      search: "Szukaj przepisów",
      recipes: "Przepisy z cenami",
      recipe: "Przepis",
      generate: "Ułóż plan",
      menu: "Jadłospis na ten tydzień",
    },
  },
  features: {
    headlineLead: "Wszystko, czego potrzebujesz, w ",
    headlineEmphasis: "jednej aplikacji.",
    intro:
      "Riov zastępuje Twoją aplikację do notatek, licznik kalorii i narzędzie do kontroli budżetu jednym ekosystemem opartym na AI.",
    cook: {
      category: "Gotuj i udostępniaj",
      scannerTitle: "Skaner żywności z AI",
      scannerBody:
        "Nie wiesz, co ugotować? Zeskanuj składniki w swojej kuchni, a my przygotujemy idealne danie dokładnie z tego, co masz.",
      pdfTitle: "Eksportuj plan i listę do PDF",
      pdfBody:
        "Zamień swój tygodniowy plan posiłków lub listę zakupów w przejrzysty plik PDF i udostępnij go z telefonu albo skopiuj listę jako tekst, żeby wkleić ją na WhatsAppie lub w Messengerze.",
    },
    organize: {
      category: "Inteligentna organizacja",
      plannerTitle: "Planer posiłków i wirtualna lodówka",
      plannerBody:
        "Zaplanuj cały tydzień w kilka sekund. Śledź, co masz w wirtualnej lodówce, żeby znacznie ograniczyć marnowanie żywności.",
      shoppingTitle: "Inteligentny organizator zakupów",
      shoppingBody:
        "Twój plan posiłków automatycznie tworzy uporządkowaną listę zakupów, podzieloną według działów supermarketu, żeby oszczędzić Twój czas. Koszty przepisów i listy to szacunki na podstawie cen półkowych w supermarketach w Europie i Stanach Zjednoczonych i mogą się zmienić lub różnić w sklepie.",
    },
    health: {
      category: "Zdrowie, portfel i bezpieczeństwo",
      mediterraneanTitle: "Plany śródziemnomorskie i odżywianie",
      mediterraneanBody:
        "Ułóż plan śródziemnomorski na tydzień lub maksymalnie na 31 dni na podstawie wytycznych dotyczących grup żywności (warzywa, rośliny strączkowe, ryby i chude białka), śledząc jednocześnie dzienne makroskładniki. Indywidualny plan może uwzględniać Twój typ diety i dzienny cel kaloryczny.",
      allergyTitle: "Filtr diety i alergii",
      allergyBody:
        "Przeglądaj przepisy bezpiecznie. Ustaw ścisłe alergie pokarmowe (na przykład na gluten lub nabiał) albo wypisz składniki, których nie lubisz, a Riov automatycznie odfiltruje Twoje posiłki. Informacje o alergenach mogą być niekompletne: jeśli masz alergię, zawsze sprawdzaj etykietę.",
    },
  },
  about: {
    imageAlt: "Rodzina wspólnie cieszy się zdrowym posiłkiem",
    mission: "Nasza misja",
    headlineLead: "Od ",
    headlineHighlight: "przewijania",
    headlineTail: " do serwowania.",
    paragraph1:
      "Wierzymy, że karmienie rodziny nie powinno przypominać drugiego etatu. Między rosnącymi cenami zakupów, stresem związanym z planowaniem posiłków i poczuciem winy, gdy wyrzucasz zapomniane jedzenie, pora kolacji stała się niepotrzebnie skomplikowana.",
    paragraph2:
      "Riov powstał, żeby to zmienić. Łącząc nasz skaner przepisów z AI z praktycznymi narzędziami domowymi — takimi jak wirtualna lodówka i kontrola budżetu — pomagamy Ci wycisnąć maksimum ze składników, które już masz, odkrywać nowe kuchnie i przywrócić radość gotowania.",
    quote:
      "Po 10 latach pracy jako zawodowy szef kuchni i kierownik kuchni zrozumiałem, że gospodarstwom domowym brakuje narzędzi, których używamy w branży: ścisłej kontroli kosztów żywności, przestrzegania zasad dotyczących alergenów i logistyki zero waste. Stworzyłem Riov, żeby wnieść tę zawodową efektywność do Twojej rodzinnej kuchni.",
    attribution: "Cristian Dorultan, Założyciel i Lead Engineer",
    statLanguages: "Języki",
    statLive: "Live",
    statBudget: "Kontrola budżetu",
    statMinimal: "Mniej",
    statWaste: "Marnowanie żywności",
  },
  investors: {
    kicker: "Zostańcie Państwo naszym partnerem",
    headlineLead: "Inwestorzy i ",
    headlineHighlight: "współpraca",
    intro:
      "Riov to w pełni opracowany, inteligentny planer posiłków oparty na AI, stworzony po to, by płynnie połączyć kulinarną inspirację z realizacją w kuchni. Szukamy partnerów strategicznych, którzy pomogą nam się skalować.",
    tractionTitle: "Obecna trakcja i MVP",
    tractionBody:
      "W przeciwieństwie do wielu wczesnych startupów, które dopiero szukają doradztwa, MVP Riov jest już w pełni zaprogramowane i działa.",
    traction1:
      "Zbudowany na skalowalnej architekturze, z React Native po stronie frontendu i Firebase/Google Cloud Functions po stronie backendu.",
    traction2: "Integruje zaawansowane interfejsy API sztucznej inteligencji (OpenAI) do dynamicznego obliczania makroskładników.",
    traction3:
      "Samodzielnie opracowany pod względem architektury, projektu i oprogramowania przez założyciela z ponad 10-letnim doświadczeniem zawodowym jako szef kuchni.",
    fundingTitle: "Cel finansowania",
    fundingBody:
      "Przygotowujemy strategię finansowania, która wesprze kolejny etap naszego rozwoju. Zdobycie masy krytycznej aktywnych użytkowników i rozbudowa infrastruktury mocno obciążonej interfejsami API wymaga kapitału strategicznego.",
    fundingDetails: "Aby poznać kwotę finansowania i pełne szczegóły, {link}.",
    fundingLink: "poproście Państwo o nasz pitch deck",
    allocationTitle: "Jak zostanie przeznaczony kapitał:",
    allocation1: "Efektywne skalowanie infrastruktury serwerów i interfejsów API.",
    allocation2:
      "Realizacja naszej natychmiastowej strategii wejścia na rynek (GTM), ukierunkowanej na społeczności związane z oszczędnym życiem, meal prepem i śródziemnomorskim stylem odżywiania.",
    allocation3:
      "Kluczowe rekrutacje, w tym eksperci dziedzinowi, tacy jak dietetycy, doradcy zdrowotni i specjalista ds. zgodności (compliance officer), aby zapewnić przestrzeganie przepisów.",
    cta: "Poproście o pitch deck",
  },
  collaborations: {
    metaTitle: "Współpraca | Riov",
    metaDescription:
      "Promujcie Państwo swoje produkty w planach posiłków i na listach zakupów Riov. Marki płacą stałą opłatę 0,01 € za każde wyświetlenie produktu, plus obowiązujący VAT. Kliknięcia w linki nie są naliczane.",
    kicker: "Dla marek",
    headlineLead: "Umieśćcie Państwo swoje produkty ",
    headlineHighlight: "w planie.",
    pitch:
      "Marki mogą promować swoje produkty powiązane ze składnikami Riov. Na przykład lokalna marka kiełbasy pojawia się w wygenerowanym planie posiłków zamiast ogólnej „kiełbasy”. Sponsorowane składniki trafiają na listy zakupów użytkowników wraz z linkiem do produktu. Każdy sponsorowany produkt jest oznaczony jako „Sponsorowane” lub „Reklama”. Marki są obciążane stałą opłatą 0,01 € za każde wyświetlenie produktu, plus obowiązujący VAT, a kliknięcia w link nie są zliczane ani naliczane. Zapraszamy do kontaktu przez formularz.",
    cta: "Zostańcie partnerem",
  },
  contact: {
    title: "Napisz do nas",
    intro:
      "Masz pytanie o aplikację, potrzebujesz pomocy albo chcesz z nami współpracować? Wyślij wiadomość, a nasz zespół wkrótce się odezwie.",
    receivedTitle: "Wiadomość otrzymana!",
    receivedBody: "Dziękujemy za kontakt. Wkrótce się odezwiemy.",
    sendAnother: "Wyślij kolejną wiadomość",
    name: "Imię i nazwisko",
    namePlaceholder: "Jan Kowalski",
    email: "Adres e-mail",
    emailPlaceholder: "jan.kowalski@example.com",
    message: "Wiadomość",
    messagePlaceholder: "W czym możemy pomóc?",
    sending: "Wysyłanie...",
    submit: "Wyślij wiadomość",
    privacyNote: "Twoje dane wykorzystujemy wyłącznie po to, żeby Ci odpowiedzieć. Więcej informacji: {link}.",
    privacyLink: "Polityka prywatności",
    captchaConsent:
      "Wyrażam zgodę na załadowanie Google reCAPTCHA, które może przechowywać lub odczytywać informacje na tym urządzeniu, aby ten formularz mógł zostać sprawdzony pod kątem spamu.",
    captchaLoading: "reCAPTCHA nadal się ładuje. Spróbuj ponownie za chwilę.",
    securityCheckLoading: "Ładowanie kontroli bezpieczeństwa…",
    securityCheckFailed: "Nie udało się wczytać kontroli bezpieczeństwa. Wyłącz blokadę reklam lub skryptów dla tej strony albo odśwież stronę i spróbuj ponownie.",
    errorRecaptcha: "Kontrola bezpieczeństwa nie powiodła się. Odśwież stronę i spróbuj ponownie.",
    errorRejected: "To żądanie zostało odrzucone. Odśwież stronę i spróbuj ponownie.",
    errorRateLimit: "Wysłano zbyt wiele wiadomości. Spróbuj ponownie później.",
    errorName: "Sprawdź imię i nazwisko i spróbuj ponownie.",
    errorEmail: "Sprawdź adres e-mail i spróbuj ponownie.",
    errorMessage: "Sprawdź wiadomość i spróbuj ponownie.",
    errorInvalid: "Niektóre dane są nieprawidłowe. Sprawdź formularz i spróbuj ponownie.",
    errorUnavailable: "Formularz kontaktowy jest chwilowo niedostępny. Spróbuj ponownie później.",
    errorOffline: "Wygląda na to, że jesteś offline. Sprawdź połączenie i spróbuj ponownie.",
    error: "Coś poszło nie tak. Spróbuj ponownie.",
  },
  footer: {
    communityTitle: "Dołącz do społeczności",
    communityBody:
      "Obserwuj nas, żeby mieć sprawdzone przepisy w dobrej cenie, nowości o aplikacji i kulisy powstawania Riov.",
    rights: "Wszelkie prawa zastrzeżone.",
    terms: "Regulamin (po angielsku)",
    privacy: "Polityka prywatności",
    consumerHealth: "Polityka prywatności danych zdrowotnych konsumentów (po angielsku)",
    license: "Licencja",
  },
  license: {
    metaTitle: "Licencja oprogramowania | Riov",
    metaDescription: "Licencja własnościowa i closed source na oprogramowanie Riov.",
    title: "Licencja oprogramowania",
    copyright: "Copyright © 2026 Riov. Wszelkie prawa zastrzeżone.",
    kicker: "Licencja własnościowa i closed source",
    ownershipLabel: "1. Własność:",
    ownershipBody:
      "Wszelkie prawa do całego kodu źródłowego, dokumentacji, projektów UI/UX, algorytmów i powiązanych plików tego oprogramowania przysługują wyłącznie Riov.",
    restrictionsLabel: "2. Ograniczenia:",
    restrictionA:
      "Zabrania się kopiowania, zwielokrotniania, rozpowszechniania, publikowania, wyświetlania, odtwarzania, modyfikowania, sporządzania opracowań, przesyłania lub jakiegokolwiek innego wykorzystywania tych treści. Zabrania się również rozpowszechniania jakiejkolwiek części tych treści za pośrednictwem jakiejkolwiek sieci, w tym sieci lokalnej, sprzedawania tych treści lub oferowania ich do sprzedaży, a także wykorzystywania tych treści do budowy jakiejkolwiek bazy danych.",
    restrictionB:
      "Zabrania się poddawania oprogramowania inżynierii wstecznej, dekompilacji lub dezasemblacji, z wyjątkiem przypadków, w których jest to dozwolone na mocy bezwzględnie obowiązujących przepisów prawa.",
    restrictionC:
      "Zabrania się wykorzystywania kodu źródłowego lub oprogramowania do celów komercyjnych bez wyraźnej, pisemnej zgody właściciela.",
    warrantyLabel: "3. Brak gwarancji:",
    warrantyBody:
      "TO OPROGRAMOWANIE JEST DOSTARCZANE PRZEZ PODMIOTY UPRAWNIONE Z TYTUŁU PRAW AUTORSKICH ORAZ WSPÓŁTWÓRCÓW „TAKIE, JAKIE JEST” I WSZELKIE GWARANCJE WYRAŹNE LUB DOROZUMIANE, W TYM MIĘDZY INNYMI DOROZUMIANE GWARANCJE PRZYDATNOŚCI HANDLOWEJ ORAZ PRZYDATNOŚCI DO OKREŚLONEGO CELU, SĄ WYŁĄCZONE.",
    liability:
      "W ŻADNYM WYPADKU PODMIOT UPRAWNIONY Z TYTUŁU PRAW AUTORSKICH ANI WSPÓŁTWÓRCY NIE PONOSZĄ ODPOWIEDZIALNOŚCI ZA JAKIEKOLWIEK SZKODY BEZPOŚREDNIE, POŚREDNIE, UBOCZNE, SZCZEGÓLNE, PRZYKŁADOWE LUB NASTĘPCZE. Bezwzględnie obowiązująca odpowiedzialność ustawowa pozostaje bez zmian.",
    closing:
      "Nieuprawnione korzystanie z tego kodu jest ściśle zabronione i stanowi naruszenie praw autorskich.",
  },
  faq: {
    kicker: "Pytania",
    titleLead: "Często zadawane ",
    titleEmphasis: "pytania",
    intro:
      "Proste odpowiedzi o tym, co robi Riov, dla ludzi i dla asystentów wyszukiwania.",
    items: [
      {
        q: "Czym jest Riov?",
        a: "Riov to aplikacja do planowania posiłków na iPhone'a i Androida. Układa śródziemnomorskie plany posiłków, wycenia przepisy na podstawie danych z supermarketów, śledzi to, co jesz, i zamienia plan w listę zakupów.",
      },
      {
        q: "Czy Riov to dobra aplikacja do taniego śródziemnomorskiego planu posiłków?",
        a: "Riov układa plany śródziemnomorskie na podstawie wytycznych dotyczących grup żywności, z większą ilością warzyw, roślin strączkowych, ryb i chudego białka. Każdy przepis pokazuje szacunkowy koszt, a lista zakupów sumuje te koszty. Koszty to szacunki na podstawie cen półkowych w supermarketach w Europie i Stanach Zjednoczonych i mogą się zmienić lub różnić w sklepie.",
      },
      {
        q: "Czy aplikacja może ułożyć tygodniowy plan posiłków z budżetem na odchudzanie?",
        a: "Riov może ułożyć plan na tydzień albo na dowolne daty, maksymalnie na 31 dni. Wybierasz typ diety (śródziemnomorska, standardowa, pesketariańska, wegetariańska lub wegańska) oraz, w planie indywidualnym, dzienny cel kaloryczny. Widzisz szacunkowy koszt supermarketowy przepisów i listy zakupów. Riov jest narzędziem do planowania, a nie medycznym programem odchudzania.",
      },
      {
        q: "Czy Riov tworzy listę zakupów?",
        a: "Tak. Koszyk to lista zakupów układana na podstawie posiłków z Twojego planu. Możesz wyeksportować plan lub listę do pliku PDF albo skopiować listę jako tekst.",
      },
      {
        q: "Dla jakich krajów Riov ma ceny?",
        a: "Koszty to szacunki na podstawie cen półkowych w supermarketach w Europie i Stanach Zjednoczonych i mogą się zmienić lub różnić w sklepie. Riov ma własne ceny sklepowe dla 27 krajów Unii Europejskiej i Zjednoczonego Królestwa: Austria, Belgia, Bułgaria, Chorwacja, Cypr, Czechy, Dania, Estonia, Finlandia, Francja, Niemcy, Grecja, Węgry, Irlandia, Włochy, Łotwa, Litwa, Luksemburg, Malta, Niderlandy, Polska, Portugalia, Rumunia, Słowacja, Słowenia, Hiszpania, Szwecja i Zjednoczone Królestwo. Uwzględnione są również Stany Zjednoczone, w tym 50 stanów. Gdy produkt nie ma lokalnej ceny supermarketowej, Riov pokazuje oznaczony szacunek na podstawie cen hiszpańskich.",
      },
      {
        q: "Czy Riov może zaplanować posiłki na cały miesiąc?",
        a: "Tak. Wybierasz datę początkową i końcową. Plan może trwać od jednego dnia do 31 dni, więc sprawdzi się zarówno tydzień, jak i około miesiąca. Możesz zachować bieżący plan i następny.",
      },
      {
        q: "Czy Riov śledzi to, co jem?",
        a: "Tak. Ekran główny pokazuje dzisiejsze kalorie i makroskładniki względem celu. Możesz zapisać posiłek, wpisując go lub fotografując. Zapis wpisów w dzienniku wymaga Twojej zgody, bo to dane dotyczące zdrowia.",
      },
      {
        q: "Czy mogę zeskanować zdjęcie jedzenia?",
        a: "Tak. Skaner żywności z AI robi zdjęcie posiłku lub składników, nazywa to, co widzi, i szacuje wartości odżywcze. Możesz zapisać ten wynik w dzienniku. Wyniki skanera są szacunkowe, dlatego sprawdź je, zanim się na nich oprzesz.",
      },
      {
        q: "Czy Riov uwzględnia alergie?",
        a: "Możesz zapisać alergie i składniki, których nie lubisz. Za Twoją zgodą Riov odfiltrowuje je z przepisów i planów posiłków. Informacje o alergenach mogą być niekompletne: jeśli masz alergię, zawsze sprawdzaj etykietę.",
      },
      {
        q: "Jakie języki i jednostki obsługuje Riov?",
        a: "Ta strona jest dostępna po polsku, angielsku, hiszpańsku, katalońsku, francusku, włosku, rumuńsku, duńsku, niemiecku, portugalsku, niderlandzku, szwedzku, czesku, grecku, węgiersku, bułgarsku, słowacku, fińsku, chorwacku, słoweńsku, estońsku, łotewsku, litewsku, maltańsku, hiszpańsku (USA), norwesku (bokmål), islandzku, turecku, albańsku, serbsku, bośniacku, macedońsku, ukraińsku, hindi, rosyjsku, chińsku i arabsku. Aplikacja jest dostępna po angielsku, hiszpańsku, katalońsku, francusku, włosku, rumuńsku i duńsku, i nie jest jeszcze dostępna po niemiecku, portugalsku, niderlandzku, polsku, szwedzku, po czesku, po grecku, po węgiersku, po bułgarsku, po słowacku, po fińsku, po chorwacku, po słoweńsku, po estońsku, po łotewsku, po litewsku, po maltańsku, po hiszpańsku (USA), po norwesku (bokmål), po islandzku, po turecku, po albańsku, po serbsku, po bośniacku, po macedońsku, po ukraińsku, po hindi, po rosyjsku, po chińsku ani po arabsku. W aplikacji możesz przełączać się między jednostkami metrycznymi a amerykańskimi jednostkami miary.",
      },
      {
        q: "Ile kosztuje Riov?",
        a: "Aplikacja jest obecnie bezpłatna i płatne funkcje nie są jeszcze oferowane. Marka, która umieszcza produkt w planie posiłków, płaci stałą opłatę 0,01 €, plus obowiązujący VAT, za każdym razem, gdy ten produkt się pojawia. Kliknięcia w link do produktu nie są naliczane.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
