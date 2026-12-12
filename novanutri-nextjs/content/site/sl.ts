// Machine-drafted marketing copy for review (Slovenian — sl). Privacy Policy and Terms bodies are in batches/privacy-sl.md and terms-sl.md.
// Source: Riov-Web 0e99e49 (main, still current on 5 Dec 2026), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/sl.ts (locale code "sl", htmlLang "sl-SI"). Faithful translation of the EU/US site; same legal meaning as English.
// Register: formal vikanje (vi, lower case) throughout, impersonal headings.
import type { SiteMessages } from "./en";

const availabilityNote =
  "Riov trenutno ni na voljo v Rusiji, na Kitajskem in v Indiji. Izbrani jezik spremeni le prikaz spletnega mesta. Veljajo pogoji za Evropo ali za Združene države, odvisno od tega, kje dejansko živite, in ne od izbranega jezika.";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | Načrtujte pametneje. Jejte bolje. Porabite manj.",
    description:
      "Riov pripravi mediteranske načrte obrokov za en teden ali do enega meseca glede na vašo prehrano in kalorični cilj. Stroški so ocene na podlagi cen s polic supermarketov v Evropi in Združenih državah ter se lahko spremenijo ali se v trgovini razlikujejo.",
  },
  nav: {
    logoAlt: "Logotip Riov",
    primary: "Glavna navigacija",
    getApp: "Prenesite aplikacijo",
    features: "Funkcije",
    about: "O nas",
    collaborations: "Sodelovanja",
    investors: "Vlagatelji",
    contact: "Kontakt",
    forBrands: "Za blagovne znamke",
    skip: "Preskoči na vsebino",
    darkMode: "Temni način",
    openMenu: "Odpri meni",
    closeMenu: "Zapri meni",
    searchLanguages: "Iskanje jezikov",
    noLanguages: "Ni jezikov",
  },
  hero: {
    badge: "Zdaj na voljo za iOS in Android",
    line1: "Načrtujte pametneje.",
    line2: "Jejte bolje.",
    line3: "Porabite manj.",
    body: "Riov pripravi vaš mediteranski načrt obrokov za en teden ali do enega meseca, spremlja, kaj jeste, in sestavi nakupovalni seznam. Stroški so ocene na podlagi cen s polic supermarketov v Evropi in Združenih državah ter se lahko spremenijo ali se v trgovini razlikujejo.",
    googlePlayAlt: "Na voljo v Googlu Play",
    appStoreAlt: "Prenos iz App Store",
    appLanguagesNote:
      "Aplikacija je trenutno na voljo v angleščini, španščini, katalonščini, francoščini, italijanščini, romunščini in danščini, še ne pa v slovenščini.",
    qrAlt: "Skenirajte za prenos aplikacije Riov",
    scan: "Skenirajte za prenos",
    mockupAlt: "Vmesnik aplikacije Riov",
    shotIntake: "Današnji vnos",
    shotRecipes: "Recepti s cenami",
    shotPlan: "Tedenski načrt",
    shotsLabel: "Zasloni aplikacije Riov",
    prevShot: "Prejšnji zaslon",
    nextShot: "Naslednji zaslon",
    shots: {
      home: "Današnji vnos",
      planner: "Tedenski načrtovalnik",
      basket: "Nakupovalni seznam",
      search: "Iskanje receptov",
      recipes: "Recepti s cenami",
      recipe: "Recept",
      generate: "Ustvari načrt",
      menu: "Jedilnik za ta teden",
    },
  },
  features: {
    headlineLead: "Vse, kar potrebujete, v ",
    headlineEmphasis: "eni aplikaciji.",
    intro:
      "Riov nadomesti vašo aplikacijo za zapiske, števec kalorij in orodje za spremljanje proračuna z enim samim ekosistemom na osnovi UI.",
    cook: {
      category: "Kuhajte in delite",
      scannerTitle: "Skener hrane z UI",
      scannerBody:
        "Ne veste, kaj bi skuhali? Skenirajte sestavine v svoji kuhinji in pripravili bomo popolno jed prav iz tega, kar imate.",
      pdfTitle: "Izvoz načrta in seznama v PDF",
      pdfBody:
        "Tedenski načrt obrokov ali nakupovalni seznam pretvorite v pregleden PDF in ga delite s telefona ali pa seznam kopirajte kot besedilo in ga prilepite v WhatsApp ali Messenger.",
    },
    organize: {
      category: "Pametna organizacija",
      plannerTitle: "Načrtovalnik obrokov in virtualni hladilnik",
      plannerBody:
        "Načrtujte cel teden v nekaj sekundah. Spremljajte, kaj je v vašem virtualnem hladilniku, in občutno zmanjšajte količino zavržene hrane.",
      shoppingTitle: "Pametni organizator nakupov",
      shoppingBody:
        "Iz vašega načrta obrokov samodejno nastane pregleden nakupovalni seznam, razvrščen po oddelkih supermarketa, da prihranite čas. Stroški receptov in seznama so ocene na podlagi cen s polic supermarketov v Evropi in Združenih državah ter se lahko spremenijo ali se v trgovini razlikujejo.",
    },
    health: {
      category: "Zdravje, denarnica in varnost",
      mediterraneanTitle: "Mediteranski načrti in prehrana",
      mediterraneanBody:
        "Ustvarite mediteranski načrt za en teden ali do 31 dni po smernicah za skupine živil (zelenjava, stročnice, ribe in puste beljakovine), medtem ko spremljate dnevna makrohranila. Prilagojeni načrt lahko upošteva vašo vrsto prehrane in dnevni kalorični cilj.",
      allergyTitle: "Filter prehrane in alergij",
      allergyBody:
        "Varno brskajte po receptih. Nastavite stroge alergije na hrano (na primer na gluten ali mlečne izdelke) ali navedite sestavine, ki jih ne marate, in Riov bo samodejno filtriral vaše obroke. Podatki o alergenih so lahko nepopolni, zato pri alergiji vedno preverite deklaracijo.",
    },
  },
  about: {
    imageAlt: "Družina skupaj uživa v zdravem obroku",
    mission: "Naše poslanstvo",
    headlineLead: "Od ",
    headlineHighlight: "drsenja po zaslonu",
    headlineTail: " do krožnika.",
    paragraph1:
      "Verjamemo, da hranjenje družine ne bi smelo biti kot druga služba. Med naraščajočimi cenami živil, stresom pri načrtovanju obrokov in slabo vestjo zaradi zavržene pozabljene hrane je večerja postala po nepotrebnem zapletena.",
    paragraph2:
      "Riov je nastal, da to spremeni. Z združitvijo našega skenerja receptov z UI in praktičnih orodij za gospodinjstvo, kot sta virtualni hladilnik in spremljanje proračuna, vam pomagamo kar najbolje izkoristiti sestavine, ki jih že imate, odkriti nove kuhinje in vrniti veselje v kuhinjo.",
    quote:
      "Po 10 letih dela kot poklicni kuhar in vodja kuhinje sem spoznal, da gospodinjstvom manjkajo orodja, ki jih uporabljamo v stroki: strog nadzor stroškov hrane, skladnost s pravili o alergenih in logistika brez odpadkov. Riov sem razvil, da to profesionalno učinkovitost prinesem v vašo družinsko kuhinjo.",
    attribution: "Cristian Dorultan, ustanovitelj in glavni inženir",
    statLanguages: "Jeziki",
    statLive: "Na voljo",
    statBudget: "Spremljanje proračuna",
    statMinimal: "Minimalno",
    statWaste: "Zavržena hrana",
  },
  investors: {
    kicker: "Sodelujte z nami",
    headlineLead: "Vlagatelji in ",
    headlineHighlight: "sodelovanja",
    intro:
      "Riov je v celoti razvit pametni načrtovalnik obrokov na osnovi UI, zasnovan tako, da brez težav premosti vrzel med kulinaričnim navdihom in pripravo v kuhinji. Iščemo strateške partnerje, ki nam bodo pomagali pri rasti.",
    tractionTitle: "Trenutni napredek in MVP",
    tractionBody:
      "Za razliko od mnogih zagonskih podjetij v zgodnji fazi, ki iščejo svetovanje, je Riov MVP že v celoti sprogramiran in deluje.",
    traction1:
      "Zgrajen na razširljivi arhitekturi z React Native za frontend in Firebase/Google Cloud Functions za backend.",
    traction2: "Vključuje napredne API-je za UI (OpenAI) za dinamičen izračun makrohranil.",
    traction3:
      "Arhitekturo, zasnovo in programiranje je samostojno izdelal ustanovitelj z več kot 10 leti poklicnih izkušenj kot kuhar.",
    fundingTitle: "Cilj financiranja",
    fundingBody:
      "Oblikujemo strategijo financiranja za podporo naslednji fazi rasti. Pridobitev kritične mase aktivnih uporabnikov in širitev infrastrukture z obsežno uporabo API-jev zahtevata strateški kapital.",
    fundingDetails: "Za znesek financiranja in vse podrobnosti {link}.",
    fundingLink: "zahtevajte naš pitch deck",
    allocationTitle: "Kako bo kapital razporejen:",
    allocation1: "Učinkovito skaliranje strežniške in API-infrastrukture.",
    allocation2:
      "Izvedba naše takojšnje strategije vstopa na trg (GTM), usmerjene v skupnosti varčnega življenja, vnaprejšnje priprave obrokov in mediteranskega zdravja.",
    allocation3:
      "Zaposlitev ključnih ljudi, vključno s strokovnjaki, kot so nutricionisti, zdravstveni svetovalci in pooblaščenec za skladnost, ki bo zagotavljal spoštovanje predpisov.",
    cta: "Zahtevajte pitch deck",
  },
  collaborations: {
    metaTitle: "Sodelovanja | Riov",
    metaDescription:
      "Promovirajte svoje izdelke v načrtih obrokov in nakupovalnih seznamih v Riovu. Blagovne znamke plačajo pavšalnih 0,01 € na prikaz na artikel, z veljavnim DDV. Kliki na povezavo se ne zaračunavajo.",
    kicker: "Za blagovne znamke",
    headlineLead: "Vključite svoje izdelke ",
    headlineHighlight: "v načrt.",
    pitch:
      "Blagovne znamke lahko promovirajo svoje izdelke, povezane s sestavinami v Riovu. Lokalna blagovna znamka klobas se na primer pojavi v ustvarjenem načrtu obrokov namesto splošne „klobase“. Sponzorirane sestavine se prikažejo na nakupovalnih seznamih uporabnikov s povezavo do izdelka. Vsak sponzorirani artikel je jasno označen z oznako „Oglas“. Blagovnim znamkam se zaračuna pavšalnih 0,01 € na prikaz na artikel, z veljavnim DDV, kliki na povezavo pa se ne štejejo in ne zaračunavajo. Pišite nam prek kontaktnega obrazca.",
    cta: "Postanite partner",
  },
  contact: {
    title: "Pišite nam",
    intro:
      "Imate vprašanje o aplikaciji, potrebujete podporo ali želite sodelovati z nami? Pošljite nam sporočilo in naša ekipa vam bo kmalu odgovorila.",
    receivedTitle: "Sporočilo je prejeto!",
    receivedBody: "Hvala, ker ste nam pisali. Kmalu vam bomo odgovorili.",
    sendAnother: "Pošljite novo sporočilo",
    name: "Ime",
    namePlaceholder: "Janez Novak",
    email: "E-poštni naslov",
    emailPlaceholder: "janez.novak@example.com",
    message: "Sporočilo",
    messagePlaceholder: "Kako vam lahko pomagamo?",
    sending: "Pošiljanje ...",
    submit: "Pošljite sporočilo",
    privacyNote: "Vaše podatke uporabljamo samo za odgovor vam. Več si preberite v {link}.",
    privacyLink: "Politiki zasebnosti",
    captchaConsent:
      "Strinjam se z nalaganjem storitve Google reCAPTCHA, ki lahko shranjuje ali bere podatke v tej napravi, da se ta obrazec lahko preveri glede neželene pošte.",
    captchaLoading: "reCAPTCHA se še nalaga. Poskusite znova čez trenutek.",
    securityCheckLoading: "Nalaganje varnostnega preverjanja…",
    securityCheckFailed: "Varnostnega preverjanja ni bilo mogoče naložiti. Izklopite zaviralnik oglasov ali skript za to spletno mesto ali znova naložite stran in poskusite znova.",
    errorRecaptcha: "Varnostno preverjanje ni uspelo. Znova naložite stran in poskusite znova.",
    errorRejected: "Ta zahteva je bila zavrnjena. Znova naložite stran in poskusite znova.",
    errorRateLimit: "Poslali ste preveč sporočil. Poskusite znova pozneje.",
    errorName: "Preverite ime in poskusite znova.",
    errorEmail: "Preverite e-poštni naslov in poskusite znova.",
    errorMessage: "Preverite sporočilo in poskusite znova.",
    errorInvalid: "Nekateri podatki niso veljavni. Preverite obrazec in poskusite znova.",
    errorUnavailable: "Obrazec za stik začasno ni na voljo. Poskusite znova pozneje.",
    errorOffline: "Zdi se, da ste brez povezave. Preverite povezavo in poskusite znova.",
    error: "Prišlo je do napake. Poskusite znova.",
  },
  footer: {
    communityTitle: "Pridružite se skupnosti",
    communityBody:
      "Spremljajte nas za varčne nasvete za recepte, novosti o aplikaciji in pogled v zakulisje razvoja.",
    rights: "Vse pravice pridržane.",
    terms: "Pogoji uporabe",
    privacy: "Politika zasebnosti",
    consumerHealth: "Politika zasebnosti glede zdravstvenih podatkov potrošnikov (v angleščini)",
    license: "Licenca",
  },
  license: {
    metaTitle: "Licenca za programsko opremo | Riov",
    metaDescription: "Lastniška licenca z zaprto kodo za programsko opremo Riov.",
    title: "Licenca za programsko opremo",
    copyright: "Copyright © 2026 Riov. Vse pravice pridržane.",
    kicker: "Lastniška licenca z zaprto kodo",
    ownershipLabel: "1. Lastništvo:",
    ownershipBody:
      "Vsa izvorna koda, dokumentacija, zasnove UI/UX, algoritmi in povezane datoteke te programske opreme so izključna last Riova.",
    restrictionsLabel: "2. Omejitve:",
    restrictionA:
      "Takšne vsebine ni dovoljeno kopirati, reproducirati, distribuirati, objavljati, prikazovati, izvajati, spreminjati, prenašati ali kakor koli izkoriščati niti iz nje ustvarjati izpeljanih del, prav tako ni dovoljeno katerega koli dela te vsebine distribuirati prek katerega koli omrežja, vključno z lokalnim omrežjem, ga prodajati ali ponujati v prodajo ali takšne vsebine uporabljati za izdelavo kakršne koli zbirke podatkov.",
    restrictionB:
      "Za programsko opremo ni dovoljeno uporabljati povratnega inženiringa, je dekompilirati ali razstavljati, razen kadar to zakon obvezno dovoljuje.",
    restrictionC:
      "Izvorne kode ali programske opreme ni dovoljeno uporabljati v kakršne koli komercialne namene brez izrecnega pisnega dovoljenja lastnika.",
    warrantyLabel: "3. Brez jamstva:",
    warrantyBody:
      "TO PROGRAMSKO OPREMO ZAGOTAVLJAJO IMETNIKI AVTORSKIH PRAVIC IN SODELAVCI „TAKŠNO, KAKRŠNA JE“, PRI ČEMER SO IZKLJUČENA VSA IZRECNA ALI IMPLICITNA JAMSTVA, VKLJUČNO Z, VENDAR NE OMEJENO NA, IMPLICITNA JAMSTVA PRIMERNOSTI ZA PRODAJO IN USTREZNOSTI ZA DOLOČEN NAMEN.",
    liability:
      "IMETNIK AVTORSKIH PRAVIC ALI SODELAVCI V NOBENEM PRIMERU NISO ODGOVORNI ZA KAKRŠNO KOLI NEPOSREDNO, POSREDNO, NAKLJUČNO, POSEBNO, ZGLEDNO ALI POSLEDIČNO ŠKODO. Obvezna zakonska odgovornost ostaja nespremenjena.",
    closing:
      "Nepooblaščena uporaba te kode je strogo prepovedana in pomeni kršitev avtorske pravice.",
  },
  faq: {
    kicker: "Vprašanja",
    titleLead: "Pogosta ",
    titleEmphasis: "vprašanja",
    intro:
      "Jasni odgovori o tem, kaj Riov počne, za ljudi in za iskalne pomočnike.",
    items: [
      {
        q: "Kaj je Riov?",
        a: "Riov je aplikacija za načrtovanje obrokov za iPhone in Android. Pripravlja mediteranske načrte obrokov, določa cene receptov na podlagi podatkov supermarketov, spremlja, kaj jeste, in načrt pretvori v nakupovalni seznam.",
      },
      {
        q: "Katera je najboljša aplikacija za poceni mediteranski načrt obrokov?",
        a: "Riov pripravlja mediteranske načrte po smernicah za skupine živil, z več zelenjave, stročnic, rib in pustih beljakovin. Vsak recept prikazuje ocenjeni strošek, nakupovalni seznam pa te stroške sešteje. Stroški so ocene na podlagi cen s polic supermarketov v Evropi in Združenih državah ter se lahko spremenijo ali se v trgovini razlikujejo.",
      },
      {
        q: "Ali lahko aplikacija pripravi tedenski načrt obrokov za hujšanje z omejenim proračunom?",
        a: "Riov lahko pripravi načrt za en teden ali za poljubne datume do 31 dni. Izberete vrsto prehrane (mediteranska, običajna, peskatarijanska, vegetarijanska ali veganska) in pri prilagojenem načrtu dnevni kalorični cilj. Vidite ocenjeni strošek receptov in nakupovalnega seznama v supermarketu. Riov je orodje za načrtovanje, ne medicinski program za hujšanje.",
      },
      {
        q: "Ali Riov pripravi nakupovalni seznam?",
        a: "Da. Košarica je nakupovalni seznam, sestavljen iz obrokov v vašem načrtu. Načrt ali seznam lahko izvozite kot PDF ali seznam kopirate kot besedilo.",
      },
      {
        q: "Za katere države ima Riov cene?",
        a: "Stroški so ocene na podlagi cen s polic supermarketov v Evropi in Združenih državah ter se lahko spremenijo ali se v trgovini razlikujejo. Riov podpira 27 držav Evropske unije in Združeno kraljestvo, z lastnimi cenami trgovin tam, kjer so na voljo: Avstrija, Belgija, Bolgarija, Hrvaška, Ciper, Češka, Danska, Estonija, Finska, Francija, Nemčija, Grčija, Madžarska, Irska, Italija, Latvija, Litva, Luksemburg, Malta, Nizozemska, Poljska, Portugalska, Romunija, Slovaška, Slovenija, Španija, Švedska in Združeno kraljestvo. Vključene so tudi Združene države z vsemi 50 zveznimi državami. Kadar izdelek nima lokalne cene iz supermarketa, Riov prikaže označeno oceno na podlagi španskih cen.",
      },
      {
        q: "Ali lahko Riov načrtuje obroke za cel mesec?",
        a: "Da. Izberete datum začetka in konca. Načrt lahko traja le en dan ali do 31 dni, zato ustreza tako en teden kot približno en mesec. Imate lahko trenutni in naslednji načrt.",
      },
      {
        q: "Ali Riov spremlja, kaj jem?",
        a: "Da. Začetni zaslon prikazuje današnje kalorije in makrohranila glede na cilj. Obrok lahko zabeležite z vnosom ali s fotografijo. Shranjevanje vnosov v dnevnik zahteva vašo privolitev, ker gre za podatke o zdravju.",
      },
      {
        q: "Ali lahko skeniram fotografijo svoje hrane?",
        a: "Da. Skener hrane z UI fotografira obrok ali sestavine, poimenuje, kar vidi, in oceni hranilno vrednost. Ta rezultat lahko shranite v dnevnik. Rezultati skenerja so ocene, zato jih preverite, preden se nanje zanesete.",
      },
      {
        q: "Ali Riov upošteva alergije?",
        a: "Shranite lahko alergije in sestavine, ki jih ne marate. Z vašo privolitvijo jih Riov izloči iz receptov in načrtov obrokov. Podatki o alergenih so lahko nepopolni, zato pri alergiji vedno preverite deklaracijo.",
      },
      {
        q: "Katere jezike in enote podpira Riov?",
        a: `To spletno mesto je na voljo v slovenščini, angleščini, španščini, katalonščini, francoščini, italijanščini, romunščini, danščini, nemščini, portugalščini, nizozemščini, poljščini, švedščini, češčini, grščini, madžarščini, bolgarščini, slovaščini, finščini, hrvaščini, estonščini, latvijščini, litovščini, malteščini, španščini (ZDA), norveščini (bokmål), islandščini, turščini, albanščini, srbščini, bosanščini, makedonščini, ukrajinščini, hindijščini, ruščini, kitajščini in arabščini. Aplikacija je na voljo v angleščini, španščini, katalonščini, francoščini, italijanščini, romunščini in danščini, še ni pa na voljo v nemščini, portugalščini, nizozemščini, poljščini, švedščini, češčini, grščini, madžarščini, bolgarščini, slovaščini, finščini, hrvaščini, slovenščini, estonščini, latvijščini, litovščini, malteščini, španščini (ZDA), norveščini (bokmål), islandščini, turščini, albanščini, srbščini, bosanščini, makedonščini, ukrajinščini, hindijščini, ruščini, kitajščini ali arabščini. V aplikaciji lahko preklapljate med metričnimi enotami in ameriškimi merskimi enotami. ${availabilityNote}`,
      },
      {
        q: "Koliko stane Riov?",
        a: "Aplikacija je trenutno brezplačna, plačljive funkcije pa se še ne ponujajo. Blagovna znamka, ki umesti izdelek v načrt obrokov, plača pavšalnih 0,01 €, z veljavnim DDV, vsakič, ko se ta artikel prikaže. Kliki na povezavo do izdelka se ne zaračunavajo.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
