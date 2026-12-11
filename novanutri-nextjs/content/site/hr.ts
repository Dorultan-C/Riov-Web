// Machine-drafted marketing copy for review (Croatian — hr). Privacy Policy and Terms bodies are in batches/privacy-hr.md and terms-hr.md.
// Source: Riov-Web 0e99e49 (main, still current on 5 Dec 2026), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/hr.ts (locale code "hr", htmlLang "hr-HR"). Faithful translation of the EU/US site; same legal meaning as English.
// Register: formal vi (lower case) throughout, impersonal headings.
import type { SiteMessages } from "./en";

const availabilityNote =
  "Riov trenutačno nije dostupan u Rusiji, Kini ni Indiji. Odabrani jezik mijenja samo prikaz web-stranice. Primjenjuju se uvjeti za Europu ili za Sjedinjene Američke Države, ovisno o tome gdje stvarno živite, a ne o odabranom jeziku.";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | Planirajte pametnije. Jedite bolje. Trošite manje.",
    description:
      "Riov izrađuje mediteranske planove obroka za tjedan dana ili do mjesec dana prema vašoj prehrani i kalorijskom cilju. Troškovi su procjene na temelju cijena na policama supermarketa u Europi i Sjedinjenim Američkim Državama te se mogu promijeniti ili razlikovati u trgovini.",
  },
  nav: {
    logoAlt: "Logotip Riov",
    primary: "Glavna navigacija",
    getApp: "Preuzmite aplikaciju",
    features: "Značajke",
    about: "O nama",
    collaborations: "Suradnje",
    investors: "Ulagači",
    contact: "Kontakt",
    forBrands: "Za brendove",
    skip: "Preskoči na sadržaj",
    darkMode: "Tamni način",
    openMenu: "Otvori izbornik",
    closeMenu: "Zatvori izbornik",
    searchLanguages: "Pretraži jezike",
    noLanguages: "Nema jezika",
  },
  hero: {
    badge: "Sada dostupno za iOS i Android",
    line1: "Planirajte pametnije.",
    line2: "Jedite bolje.",
    line3: "Trošite manje.",
    body: "Riov izrađuje vaš mediteranski plan obroka za tjedan dana ili do mjesec dana, prati što jedete i sastavlja popis za kupnju. Troškovi su procjene na temelju cijena na policama supermarketa u Europi i Sjedinjenim Američkim Državama te se mogu promijeniti ili razlikovati u trgovini.",
    googlePlayAlt: "Preuzmite Google Play",
    appStoreAlt: "Download on the App Store",
    appLanguagesNote:
      "Aplikacija je trenutačno dostupna na engleskom, španjolskom, katalonskom, francuskom, talijanskom, rumunjskom i danskom, ali još ne na hrvatskom.",
    qrAlt: "Skenirajte za preuzimanje aplikacije Riov",
    scan: "Skenirajte za preuzimanje",
    mockupAlt: "Sučelje aplikacije Riov",
    shotIntake: "Današnji unos",
    shotRecipes: "Recepti s cijenama",
    shotPlan: "Tjedni plan",
    shotsLabel: "Zasloni aplikacije Riov",
    prevShot: "Prethodni zaslon",
    nextShot: "Sljedeći zaslon",
    shots: {
      home: "Današnji unos",
      planner: "Tjedni planer",
      basket: "Popis za kupnju",
      search: "Pretraži recepte",
      recipes: "Recepti s cijenama",
      recipe: "Recept",
      generate: "Izradi plan",
      menu: "Jelovnik ovog tjedna",
    },
  },
  features: {
    headlineLead: "Sve što vam treba u ",
    headlineEmphasis: "jednoj aplikaciji.",
    intro:
      "Riov zamjenjuje vašu aplikaciju za bilješke, brojač kalorija i alat za praćenje budžeta jednim ekosustavom temeljenim na AI-ju.",
    cook: {
      category: "Kuhajte i dijelite",
      scannerTitle: "AI skener hrane",
      scannerBody:
        "Ne znate što skuhati? Skenirajte sastojke u svojoj kuhinji, a mi ćemo osmisliti savršeno jelo upravo od onoga što imate.",
      pdfTitle: "Izvoz plana i popisa u PDF",
      pdfBody:
        "Pretvorite tjedni plan obroka ili popis za kupnju u uredan PDF i podijelite ga s telefona ili kopirajte popis kao tekst i zalijepite ga u WhatsApp ili Messenger.",
    },
    organize: {
      category: "Pametna organizacija",
      plannerTitle: "Planer obroka i virtualni hladnjak",
      plannerBody:
        "Isplanirajte cijeli tjedan u nekoliko sekundi. Pratite što je u vašem virtualnom hladnjaku i znatno smanjite bacanje hrane.",
      shoppingTitle: "Pametni organizator kupnje",
      shoppingBody:
        "Iz vašeg plana obroka automatski nastaje pregledan popis za kupnju, razvrstan po odjelima supermarketa, kako biste uštedjeli vrijeme. Troškovi recepata i popisa procjene su na temelju cijena na policama supermarketa u Europi i Sjedinjenim Američkim Državama te se mogu promijeniti ili razlikovati u trgovini.",
    },
    health: {
      category: "Zdravlje, novčanik i sigurnost",
      mediterraneanTitle: "Mediteranski planovi i prehrana",
      mediterraneanBody:
        "Izradite mediteranski plan za tjedan dana ili do 31 dan prema smjernicama za skupine namirnica (povrće, mahunarke, riba i nemasni proteini) dok pratite dnevne makronutrijente. Prilagođeni plan može slijediti vašu vrstu prehrane i dnevni kalorijski cilj.",
      allergyTitle: "Filtar prehrane i alergija",
      allergyBody:
        "Sigurno pretražujte recepte. Postavite stroge alergije na hranu (npr. na gluten ili mliječne proizvode) ili navedite sastojke koje ne volite, a Riov će automatski filtrirati vaše obroke. Podaci o alergenima mogu biti nepotpuni, stoga kod alergije uvijek provjerite deklaraciju.",
    },
  },
  about: {
    imageAlt: "Obitelj zajedno uživa u zdravom obroku",
    mission: "Naša misija",
    headlineLead: "Od ",
    headlineHighlight: "skrolanja",
    headlineTail: " do stola.",
    paragraph1:
      "Vjerujemo da hranjenje obitelji ne bi trebalo biti drugi posao. Između rastućih cijena namirnica, stresa oko planiranja obroka i griže savjesti zbog bacanja zaboravljene hrane, večera je postala nepotrebno komplicirana.",
    paragraph2:
      "Riov je nastao kako bi to promijenio. Spajanjem našeg AI skenera recepata s praktičnim alatima za kućanstvo, poput virtualnog hladnjaka i praćenja budžeta, pomažemo vam da najbolje iskoristite sastojke koje već imate, otkrijete nove kuhinje i vratite radost u kuhinju.",
    quote:
      "Nakon 10 godina rada kao profesionalni kuhar i voditelj kuhinje shvatio sam da kućanstvima nedostaju alati koje koristimo u struci: strogi nadzor troškova hrane, usklađenost s pravilima o alergenima i logistika bez otpada. Riov sam izradio kako bih tu profesionalnu učinkovitost donio u vašu obiteljsku kuhinju.",
    attribution: "Cristian Dorultan, osnivač i glavni inženjer",
    statLanguages: "Jezici",
    statLive: "Dostupno",
    statBudget: "Praćenje budžeta",
    statMinimal: "Minimalno",
    statWaste: "Bacanje hrane",
  },
  investors: {
    kicker: "Partnerstvo s nama",
    headlineLead: "Ulagači i ",
    headlineHighlight: "suradnje",
    intro:
      "Riov je potpuno razvijen pametni planer obroka temeljen na AI-ju, osmišljen da neprimjetno premosti jaz između kulinarske inspiracije i pripreme u kuhinji. Tražimo strateške partnere koji će nam pomoći u rastu.",
    tractionTitle: "Trenutačni napredak i MVP",
    tractionBody:
      "Za razliku od mnogih start-upova u ranoj fazi koji traže savjetovanje, Riov MVP već je u potpunosti programiran i u funkciji.",
    traction1:
      "Izgrađen na skalabilnoj arhitekturi s React Nativeom za frontend i Firebase/Google Cloud Functions za backend.",
    traction2: "Integrira napredne AI API-je (OpenAI) za dinamičan izračun makronutrijenata.",
    traction3:
      "Arhitekturu, dizajn i programiranje samostalno je izradio osnivač s više od 10 godina profesionalnog iskustva kao kuhar.",
    fundingTitle: "Cilj financiranja",
    fundingBody:
      "Oblikujemo strategiju financiranja kako bismo podržali sljedeću fazu rasta. Stjecanje kritične mase aktivnih korisnika i širenje infrastrukture s intenzivnom upotrebom API-ja zahtijevaju strateški kapital.",
    fundingDetails: "Za iznos financiranja i sve pojedinosti {link}.",
    fundingLink: "zatražite naš pitch deck",
    allocationTitle: "Kako će se kapital rasporediti:",
    allocation1: "Učinkovito skaliranje poslužiteljske i API infrastrukture.",
    allocation2:
      "Provedba naše neposredne strategije izlaska na tržište (GTM) usmjerene na zajednice štedljivog života, pripreme obroka unaprijed i mediteranskog zdravlja.",
    allocation3:
      "Zapošljavanje ključnih ljudi, uključujući stručnjake poput nutricionista, zdravstvenih savjetnika i službenika za usklađenost koji će osigurati poštovanje propisa.",
    cta: "Zatražite pitch deck",
  },
  collaborations: {
    metaTitle: "Suradnje | Riov",
    metaDescription:
      "Promovirajte svoje proizvode u planovima obroka i popisima za kupnju u Riovu. Brendovi plaćaju paušalno 0,01 € po prikazu po artiklu, uz primjenjivi PDV. Klikovi na poveznicu ne naplaćuju se.",
    kicker: "Za brendove",
    headlineLead: "Stavite svoje proizvode ",
    headlineHighlight: "u plan.",
    pitch:
      "Brendovi mogu promovirati svoje proizvode povezane sa sastojcima u Riovu. Lokalni brend kobasica, na primjer, pojavljuje se u izrađenom planu obroka umjesto generičke „kobasice”. Sponzorirani sastojci prikazuju se na korisnikovim popisima za kupnju s poveznicom na proizvod. Svaki sponzorirani artikl jasno je označen kao „Oglas”. Brendovima se naplaćuje paušalno 0,01 € po prikazu po artiklu, uz primjenjivi PDV, a klikovi na poveznicu ne broje se i ne naplaćuju. Javite nam se putem kontaktnog obrasca.",
    cta: "Postanite partner",
  },
  contact: {
    title: "Javite nam se",
    intro:
      "Imate pitanje o aplikaciji, trebate podršku ili želite surađivati s nama? Pošaljite nam poruku i naš će vam tim uskoro odgovoriti.",
    receivedTitle: "Poruka je primljena!",
    receivedBody: "Hvala što ste nam se javili. Uskoro ćemo vam odgovoriti.",
    sendAnother: "Pošaljite još jednu poruku",
    name: "Ime",
    namePlaceholder: "Ivan Horvat",
    email: "Adresa e-pošte",
    emailPlaceholder: "ivan.horvat@example.com",
    message: "Poruka",
    messagePlaceholder: "Kako vam možemo pomoći?",
    sending: "Slanje...",
    submit: "Pošaljite poruku",
    privacyNote: "Vaše podatke koristimo samo kako bismo vam odgovorili. Više pročitajte u {link}.",
    privacyLink: "Politici privatnosti",
    captchaConsent:
      "Pristajem na učitavanje usluge Google reCAPTCHA, koja može pohranjivati ili čitati podatke na ovom uređaju, kako bi se ovaj obrazac mogao provjeriti na neželjenu poštu.",
    captchaLoading: "reCAPTCHA se još učitava. Pokušajte ponovno za trenutak.",
    securityCheckLoading: "Učitavanje sigurnosne provjere…",
    securityCheckFailed: "Sigurnosna provjera nije se mogla učitati. Isključite blokiranje oglasa ili skripti za ovu stranicu ili ponovno učitajte stranicu i pokušajte opet.",
    errorRecaptcha: "Sigurnosna provjera nije uspjela. Ponovno učitajte stranicu i pokušajte opet.",
    errorRejected: "Ovaj zahtjev je odbijen. Ponovno učitajte stranicu i pokušajte opet.",
    errorRateLimit: "Poslali ste previše poruka. Pokušajte ponovno kasnije.",
    errorName: "Provjerite ime i pokušajte opet.",
    errorEmail: "Provjerite adresu e-pošte i pokušajte opet.",
    errorMessage: "Provjerite poruku i pokušajte opet.",
    errorInvalid: "Neki podaci nisu valjani. Provjerite obrazac i pokušajte opet.",
    errorUnavailable: "Obrazac za kontakt privremeno nije dostupan. Pokušajte ponovno kasnije.",
    errorOffline: "Čini se da ste izvan mreže. Provjerite vezu i pokušajte opet.",
    error: "Nešto je pošlo po zlu. Pokušajte ponovno.",
  },
  footer: {
    communityTitle: "Pridružite se zajednici",
    communityBody:
      "Pratite nas za savjete o povoljnim receptima, novosti o aplikaciji i pogled iza kulisa razvoja.",
    rights: "Sva prava pridržana.",
    terms: "Uvjeti korištenja",
    privacy: "Politika privatnosti",
    consumerHealth: "Politika privatnosti zdravstvenih podataka potrošača (na engleskom)",
    license: "Licencija",
  },
  license: {
    metaTitle: "Licencija za softver | Riov",
    metaDescription: "Vlasnička licencija zatvorenog koda za softver Riov.",
    title: "Licencija za softver",
    copyright: "Copyright © 2026 Riov. Sva prava pridržana.",
    kicker: "Vlasnička licencija zatvorenog koda",
    ownershipLabel: "1. Vlasništvo:",
    ownershipBody:
      "Sav izvorni kod, dokumentacija, UI/UX dizajn, algoritmi i povezane datoteke ovog softvera isključivo su vlasništvo Riova.",
    restrictionsLabel: "2. Ograničenja:",
    restrictionA:
      "Nije dopušteno kopirati, reproducirati, distribuirati, objavljivati, prikazivati, izvoditi, mijenjati, stvarati izvedena djela, prenositi niti na bilo koji način iskorištavati takav sadržaj, kao ni distribuirati bilo koji dio tog sadržaja putem bilo koje mreže, uključujući lokalnu mrežu, prodavati ga ili nuditi na prodaju ili upotrebljavati takav sadržaj za izradu bilo koje vrste baze podataka.",
    restrictionB:
      "Nije dopušteno primjenjivati obrnuti inženjering na softver, dekompilirati ga ni rastavljati, osim ako to zakon prisilno dopušta.",
    restrictionC:
      "Nije dopušteno upotrebljavati izvorni kod ili softver u bilo koje komercijalne svrhe bez izričitog pisanog dopuštenja vlasnika.",
    warrantyLabel: "3. Bez jamstva:",
    warrantyBody:
      "OVAJ SOFTVER NOSITELJI AUTORSKIH PRAVA I SURADNICI PRUŽAJU „KAKAV JEST” TE SE ISKLJUČUJU SVA IZRIČITA ILI PREŠUTNA JAMSTVA, UKLJUČUJUĆI, ALI NE OGRANIČAVAJUĆI SE NA PREŠUTNA JAMSTVA UTRŽIVOSTI I PRIKLADNOSTI ZA ODREĐENU SVRHU.",
    liability:
      "NOSITELJ AUTORSKIH PRAVA NI SURADNICI NI U KOJEM SLUČAJU NISU ODGOVORNI ZA BILO KAKVU IZRAVNU, NEIZRAVNU, SLUČAJNU, POSEBNU, PRIMJERNU ILI POSLJEDIČNU ŠTETU. Obvezna zakonska odgovornost ostaje netaknuta.",
    closing:
      "Neovlaštena upotreba ovog koda strogo je zabranjena i predstavlja povredu autorskog prava.",
  },
  faq: {
    kicker: "Pitanja",
    titleLead: "Česta ",
    titleEmphasis: "pitanja",
    intro:
      "Jasni odgovori o tome što Riov radi, za ljude i za asistente za pretraživanje.",
    items: [
      {
        q: "Što je Riov?",
        a: "Riov je aplikacija za planiranje obroka za iPhone i Android. Izrađuje mediteranske planove obroka, izračunava cijene recepata iz podataka supermarketa, prati što jedete i pretvara plan u popis za kupnju.",
      },
      {
        q: "Koja je najbolja aplikacija za povoljan mediteranski plan obroka?",
        a: "Riov izrađuje mediteranske planove prema smjernicama za skupine namirnica, s više povrća, mahunarki, ribe i nemasnih proteina. Svaki recept prikazuje procijenjeni trošak, a popis za kupnju zbraja te troškove. Troškovi su procjene na temelju cijena na policama supermarketa u Europi i Sjedinjenim Američkim Državama te se mogu promijeniti ili razlikovati u trgovini.",
      },
      {
        q: "Može li aplikacija izraditi tjedni plan obroka za mršavljenje uz ograničen budžet?",
        a: "Riov može izraditi plan za tjedan dana ili za bilo koje datume do 31 dan. Odaberete vrstu prehrane (mediteranska, standardna, pescetarijanska, vegetarijanska ili veganska) i, kod prilagođenog plana, dnevni kalorijski cilj. Vidite procijenjeni trošak recepata i popisa za kupnju u supermarketu. Riov je alat za planiranje, a ne medicinski program mršavljenja.",
      },
      {
        q: "Izrađuje li Riov popis za kupnju?",
        a: "Da. Košarica je popis za kupnju sastavljen od obroka u vašem planu. Plan ili popis možete izvesti kao PDF ili kopirati popis kao tekst.",
      },
      {
        q: "Za koje zemlje Riov ima cijene?",
        a: "Troškovi su procjene na temelju cijena na policama supermarketa u Europi i Sjedinjenim Američkim Državama te se mogu promijeniti ili razlikovati u trgovini. Riov podržava 27 zemalja Europske unije i Ujedinjenu Kraljevinu, s vlastitim cijenama trgovina ondje gdje su dostupne: Austrija, Belgija, Bugarska, Hrvatska, Cipar, Češka, Danska, Estonija, Finska, Francuska, Njemačka, Grčka, Mađarska, Irska, Italija, Latvija, Litva, Luksemburg, Malta, Nizozemska, Poljska, Portugal, Rumunjska, Slovačka, Slovenija, Španjolska, Švedska i Ujedinjena Kraljevina. Uključene su i Sjedinjene Američke Države, sa svih 50 saveznih država. Kada proizvod nema lokalnu cijenu iz supermarketa, Riov prikazuje označenu procjenu na temelju španjolskih cijena.",
      },
      {
        q: "Može li Riov isplanirati obroke za cijeli mjesec?",
        a: "Da. Vi birate datum početka i završetka. Plan može trajati samo jedan dan ili najviše 31 dan, pa odgovara i tjedan dana i otprilike mjesec dana. Možete imati trenutačni i sljedeći plan.",
      },
      {
        q: "Prati li Riov što jedem?",
        a: "Da. Početni zaslon prikazuje današnje kalorije i makronutrijente u odnosu na cilj. Obrok možete zabilježiti unosom ili fotografiranjem. Spremanje unosa u dnevnik zahtijeva vašu privolu jer su to podaci o zdravlju.",
      },
      {
        q: "Mogu li skenirati fotografiju svoje hrane?",
        a: "Da. AI skener hrane snima fotografiju obroka ili sastojaka, imenuje ono što vidi i procjenjuje nutritivne vrijednosti. Taj rezultat možete spremiti u dnevnik. Rezultati skenera su procjene, stoga ih provjerite prije nego što se na njih oslonite.",
      },
      {
        q: "Uzima li Riov u obzir alergije?",
        a: "Možete spremiti alergije i sastojke koje ne volite. Uz vašu privolu Riov ih uklanja iz recepata i planova obroka. Podaci o alergenima mogu biti nepotpuni, stoga kod alergije uvijek provjerite deklaraciju.",
      },
      {
        q: "Koje jezike i mjerne jedinice Riov podržava?",
        a: `Ova je web-stranica dostupna na hrvatskom, engleskom, španjolskom, katalonskom, francuskom, talijanskom, rumunjskom, danskom, njemačkom, portugalskom, nizozemskom, poljskom, švedskom, češkom, grčkom, mađarskom, bugarskom, slovačkom, finskom, slovenskom, estonskom, latvijskom, litavskom, malteškom, španjolskom (SAD), norveškom (bokmål), islandskom, turskom, albanskom, srpskom, bosanskom, makedonskom, ukrajinskom, hindskom, ruskom, kineskom i arapskom. Aplikacija je dostupna na engleskom, španjolskom, katalonskom, francuskom, talijanskom, rumunjskom i danskom, a još nije dostupna na njemačkom, portugalskom, nizozemskom, poljskom, švedskom, češkom, grčkom, mađarskom, bugarskom, slovačkom, finskom, hrvatskom, slovenskom, estonskom, latvijskom, litavskom, malteškom, španjolskom (SAD), norveškom (bokmål), islandskom, turskom, albanskom, srpskom, bosanskom, makedonskom, ukrajinskom, hindskom, ruskom, kineskom ni arapskom. U aplikaciji možete birati između metričkih jedinica i američkih mjernih jedinica. ${availabilityNote}`,
      },
      {
        q: "Koliko Riov košta?",
        a: "Aplikacija je trenutačno besplatna, a plaćene značajke još se ne nude. Brend koji postavi proizvod u plan obroka plaća paušalno 0,01 €, uz primjenjivi PDV, svaki put kada se taj artikl prikaže. Klikovi na poveznicu proizvoda ne naplaćuju se.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
