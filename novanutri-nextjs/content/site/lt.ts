// Machine-drafted marketing copy for review (Lithuanian — lt). Privacy Policy and Terms bodies are in batches/privacy-lt.md and terms-lt.md.
// Source: Riov-Web 0e99e49 (main, re-checked 7 Dec 2026), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/lt.ts (locale code "lt", htmlLang "lt-LT"). Faithful translation of the EU/US site; same legal meaning as English.
// Register: formal jūs (lower case) throughout, plural polite imperatives and impersonal headings.
import type { SiteMessages } from "./en";

const availabilityNote =
  "Riov šiuo metu nepasiekiamas Rusijoje, Kinijoje ir Indijoje. Pasirinkta kalba pakeičia tik tai, kaip rodoma svetainė. Taikomos Europos arba Jungtinių Amerikos Valstijų sąlygos, atsižvelgiant į tai, kur iš tikrųjų gyvenate, o ne į pasirinktą kalbą.";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | Planuokite protingiau. Valgykite geriau. Išleiskite mažiau.",
    description:
      "Riov sudaro Viduržemio jūros mitybos planus savaitei ar net mėnesiui pagal jūsų mitybos tipą ir kalorijų tikslą. Išlaidos yra įverčiai, paremti prekybos centrų lentynų kainomis Europoje ir Jungtinėse Amerikos Valstijose, ir jos gali keistis arba parduotuvėje skirtis.",
  },
  nav: {
    logoAlt: "Riov logotipas",
    primary: "Pagrindinis",
    getApp: "Gaukite programėlę",
    features: "Funkcijos",
    about: "Apie mus",
    collaborations: "Bendradarbiavimas",
    investors: "Investuotojai",
    contact: "Susisiekite",
    forBrands: "Prekių ženklams",
    skip: "Pereiti prie turinio",
    darkMode: "Tamsusis režimas",
    openMenu: "Atidaryti meniu",
    closeMenu: "Uždaryti meniu",
    searchLanguages: "Ieškoti kalbų",
    noLanguages: "Kalbų nėra",
  },
  hero: {
    badge: "Dabar veikia iOS ir Android",
    line1: "Planuokite protingiau.",
    line2: "Valgykite geriau.",
    line3: "Išleiskite mažiau.",
    body: "Riov sudaro jūsų Viduržemio jūros mitybos planą savaitei ar net mėnesiui, seka, ką valgote, ir parengia pirkinių sąrašą. Išlaidos yra įverčiai, paremti prekybos centrų lentynų kainomis Europoje ir Jungtinėse Amerikos Valstijose, ir jos gali keistis arba parduotuvėje skirtis.",
    googlePlayAlt: "Gauti iš Google Play",
    appStoreAlt: "Atsisiųskite iš App Store",
    appLanguagesNote:
      "Programėlė šiuo metu prieinama anglų, ispanų, katalonų, prancūzų, italų, rumunų ir danų kalbomis, bet dar ne lietuvių kalba.",
    qrAlt: "Nuskaitykite, kad atsisiųstumėte Riov",
    scan: "Nuskaitykite ir atsisiųskite",
    mockupAlt: "Riov programėlės sąsaja",
    shotIntake: "Šiandienos suvartojimas",
    shotRecipes: "Receptai su kainomis",
    shotPlan: "Savaitės planas",
    shotsLabel: "Riov programėlės ekranai",
    prevShot: "Ankstesnis ekranas",
    nextShot: "Kitas ekranas",
    shots: {
      home: "Šiandienos suvartojimas",
      planner: "Savaitės planuoklis",
      basket: "Pirkinių sąrašas",
      search: "Ieškoti receptų",
      recipes: "Receptai su kainomis",
      recipe: "Receptas",
      generate: "Sudaryti planą",
      menu: "Šios savaitės valgiaraštis",
    },
  },
  features: {
    headlineLead: "Viskas, ko reikia, ",
    headlineEmphasis: "vienoje programėlėje.",
    intro:
      "Riov pakeičia jūsų užrašų programėlę, kalorijų skaičiuoklę ir biudžeto sekimo įrankį viena DI veikiama sistema.",
    cook: {
      category: "Gaminkite ir dalykitės",
      scannerTitle: "DI maisto skeneris",
      scannerBody:
        "Nežinote, ką gaminti? Nuskaitykite savo virtuvėje esančius ingredientus, ir mes sudarysime puikų patiekalą tiksliai iš to, ką turite.",
      pdfTitle: "Eksportuokite planą ir sąrašą kaip PDF",
      pdfBody:
        "Paverskite savaitės mitybos planą ar pirkinių sąrašą tvarkingu PDF failu ir pasidalykite juo iš telefono arba nukopijuokite sąrašą kaip tekstą ir įklijuokite į WhatsApp ar Messenger.",
    },
    organize: {
      category: "Išmanus organizavimas",
      plannerTitle: "Valgių planuoklis ir virtualus šaldytuvas",
      plannerBody:
        "Suplanuokite visą savaitę per kelias sekundes. Sekite, kas yra jūsų virtualiame šaldytuve, ir gerokai sumažinkite maisto švaistymą.",
      shoppingTitle: "Išmanusis pirkinių organizatorius",
      shoppingBody:
        "Jūsų mitybos planas automatiškai sudaro labai tvarkingą pirkinių sąrašą, suskirstytą pagal prekybos centro skyrius, kad sutaupytumėte laiko. Receptų ir sąrašo išlaidos yra įverčiai, paremti prekybos centrų lentynų kainomis Europoje ir Jungtinėse Amerikos Valstijose, ir jos gali keistis arba parduotuvėje skirtis.",
    },
    health: {
      category: "Sveikata, piniginė ir sauga",
      mediterraneanTitle: "Viduržemio jūros planai ir mityba",
      mediterraneanBody:
        "Sudarykite Viduržemio jūros mitybos planą savaitei ar iki 31 dienos pagal maisto grupių rekomendacijas (daržovės, ankštiniai, žuvis ir liesi baltymai), kol sekate savo dienos makroelementus. Pasirinktinis planas gali atitikti jūsų mitybos tipą ir dienos kalorijų tikslą.",
      allergyTitle: "Mitybos ir alergijų filtras",
      allergyBody:
        "Rinkitės receptus saugiai. Nurodykite griežtas maisto alergijas (pavyzdžiui, glitimui ar pieno produktams) arba nemėgstamus ingredientus, ir Riov automatiškai atfiltruos jūsų patiekalus. Informacija apie alergenus gali būti neišsami, todėl jei turite alergiją, visada patikrinkite etiketę.",
    },
  },
  about: {
    imageAlt: "Šeima kartu mėgaujasi sveiku patiekalu",
    mission: "Mūsų misija",
    headlineLead: "Nuo ",
    headlineHighlight: "slinkimo",
    headlineTail: " iki patiekimo.",
    paragraph1:
      "Manome, kad šeimos maitinimas neturėtų atrodyti kaip antras darbas. Dėl augančių maisto kainų, valgių planavimo streso ir kaltės išmetus pamirštą maistą vakarienė tapo be reikalo sudėtinga.",
    paragraph2:
      "Riov sukurtas tam, kad tai pakeistų. Sujungę savo DI receptų skenerį su praktiniais namų ūkio įrankiais – tokiais kaip virtualus šaldytuvas ir biudžeto sekimas – padedame jums išnaudoti jau turimus ingredientus, atrasti naujų virtuvių ir sugrąžinti džiaugsmą į virtuvę.",
    quote:
      "Po 10 metų darbo profesionaliu šefu ir virtuvės vadovu supratau, kad namų ūkiams trūksta įrankių, kuriuos naudojame šioje srityje: griežtos maisto savikainos kontrolės, alergenų reikalavimų laikymosi ir nulinių atliekų logistikos. Sukūriau Riov, kad tokį profesionalų efektyvumą perkelčiau į jūsų šeimos virtuvę.",
    attribution: "Cristian Dorultan, įkūrėjas ir pagrindinis inžinierius",
    statLanguages: "Kalbos",
    statLive: "Veikia",
    statBudget: "Biudžeto sekimas",
    statMinimal: "Minimalios",
    statWaste: "Maisto atliekos",
  },
  investors: {
    kicker: "Tapkite mūsų partneriu",
    headlineLead: "Investuotojai ir ",
    headlineHighlight: "bendradarbiavimas",
    intro:
      "Riov yra visiškai sukurta, DI veikiama išmanioji valgių planavimo programėlė, skirta sklandžiai sujungti kulinarinį įkvėpimą ir darbą virtuvėje. Ieškome strateginių partnerių, kurie padėtų mums augti.",
    tractionTitle: "Dabartinė trauka ir MVP",
    tractionBody:
      "Skirtingai nei daugelis ankstyvos stadijos startuolių, ieškančių konsultacijų, Riov MVP jau visiškai užprogramuotas ir veikia.",
    traction1:
      "Sukurta naudojant keičiamo mastelio architektūrą: priekinei daliai – React Native, užpakalinei – Firebase / Google Cloud Functions.",
    traction2: "Integruoja pažangias DI API (OpenAI) dinamiškam makroelementų skaičiavimui.",
    traction3:
      "Savarankiškai suprojektuota, sukurta ir užprogramuota įkūrėjo, turinčio daugiau nei 10 metų profesinės šefo patirties.",
    fundingTitle: "Finansavimo tikslas",
    fundingBody:
      "Rengiame finansavimo strategiją, kuri paremtų kitą mūsų augimo etapą. Kritinės aktyvių naudotojų masės pasiekimas ir daug API naudojančios infrastruktūros plėtra reikalauja strateginio kapitalo.",
    fundingDetails: "Dėl finansavimo sumos ir visos informacijos {link}.",
    fundingLink: "paprašykite mūsų pitch deck",
    allocationTitle: "Kaip bus paskirstytas kapitalas:",
    allocation1: "Efektyvus serverių ir API infrastruktūros plėtimas.",
    allocation2:
      "Nedelsiant vykdyti mūsų rinkos įsisavinimo (GTM) strategiją, orientuotą į taupų gyvenimą, valgių ruošimą iš anksto ir Viduržemio jūros sveikos gyvensenos bendruomenes.",
    allocation3:
      "Pagrindinių darbuotojų samdymas, įskaitant srities ekspertus, pavyzdžiui, mitybos specialistus, sveikatos patarėjus ir atitikties pareigūną, siekiant užtikrinti reglamentų laikymąsi.",
    cta: "Prašyti pitch deck",
  },
  collaborations: {
    metaTitle: "Bendradarbiavimas | Riov",
    metaDescription:
      "Reklamuokite savo produktus Riov mitybos planuose ir pirkinių sąrašuose. Prekių ženklai moka fiksuotą 0,01 € už pasirodymą vienai prekei, plius taikomas PVM. Paspaudimai neapmokestinami.",
    kicker: "Prekių ženklams",
    headlineLead: "Įtraukite savo produktus ",
    headlineHighlight: "į planą.",
    pitch:
      "Prekių ženklai gali reklamuoti savo produktus, susietus su Riov ingredientais. Vietinis dešrų prekių ženklas, pavyzdžiui, pasirodo sudarytame mitybos plane vietoj bendrinės „dešros“. Remiami ingredientai rodomi naudotojų pirkinių sąrašuose su nuoroda į produktą. Kiekviena remiama prekė aiškiai pažymima žodžiu „Reklama“. Prekių ženklams išrašoma fiksuota 0,01 € sąskaita už pasirodymą vienai prekei, plius taikomas PVM, o paspaudimai nuorodoje neskaičiuojami ir neapmokestinami. Susisiekite per kontaktų formą.",
    cta: "Tapkite partneriu",
  },
  contact: {
    title: "Susisiekite su mumis",
    intro:
      "Turite klausimą apie programėlę, reikia pagalbos ar norite su mumis bendradarbiauti? Atsiųskite mums žinutę, ir mūsų komanda netrukus jums atsakys.",
    receivedTitle: "Žinutė gauta!",
    receivedBody: "Ačiū, kad susisiekėte. Netrukus jums atsakysime.",
    sendAnother: "Siųsti kitą žinutę",
    name: "Vardas",
    namePlaceholder: "Jonas Jonaitis",
    email: "El. pašto adresas",
    emailPlaceholder: "jonas@pavyzdys.lt",
    message: "Žinutė",
    messagePlaceholder: "Kuo galime padėti?",
    sending: "Siunčiama...",
    submit: "Siųsti žinutę",
    privacyNote: "Jūsų duomenis naudojame tik tam, kad jums atsakytume. Daugiau skaitykite {link}.",
    privacyLink: "Privatumo politikoje",
    captchaConsent:
      "Sutinku, kad būtų įkelta Google reCAPTCHA, kuri gali saugoti arba skaityti informaciją šiame įrenginyje, kad ši forma galėtų būti patikrinta dėl šlamšto.",
    captchaLoading: "reCAPTCHA vis dar kraunama. Bandykite dar kartą po akimirkos.",
    securityCheckLoading: "Įkeliamas saugumo patikrinimas…",
    securityCheckFailed: "Nepavyko įkelti saugumo patikrinimo. Išjunkite reklamų arba scenarijų blokavimą šioje svetainėje arba iš naujo įkelkite puslapį ir bandykite dar kartą.",
    errorRecaptcha: "Saugumo patikrinimas nepavyko. Iš naujo įkelkite puslapį ir bandykite dar kartą.",
    errorRejected: "Ši užklausa buvo atmesta. Iš naujo įkelkite puslapį ir bandykite dar kartą.",
    errorRateLimit: "Išsiuntėte per daug žinučių. Bandykite dar kartą vėliau.",
    errorName: "Patikrinkite vardą ir bandykite dar kartą.",
    errorEmail: "Patikrinkite el. pašto adresą ir bandykite dar kartą.",
    errorMessage: "Patikrinkite žinutę ir bandykite dar kartą.",
    errorInvalid: "Kai kurie duomenys neteisingi. Patikrinkite formą ir bandykite dar kartą.",
    errorUnavailable: "Kontaktų forma laikinai nepasiekiama. Bandykite dar kartą vėliau.",
    errorOffline: "Atrodo, kad esate neprisijungę. Patikrinkite ryšį ir bandykite dar kartą.",
    error: "Kažkas nepavyko. Bandykite dar kartą.",
  },
  footer: {
    communityTitle: "Prisijunkite prie bendruomenės",
    communityBody:
      "Sekite mus, kad gautumėte taupių receptų gudrybių, programėlės naujienų ir užkulisių, kaip ją kuriame.",
    rights: "Visos teisės saugomos.",
    terms: "Naudojimo sąlygos",
    privacy: "Privatumo politika",
    consumerHealth: "Vartotojų sveikatos duomenų privatumo politika (anglų kalba)",
    license: "Licencija",
  },
  license: {
    metaTitle: "Programinės įrangos licencija | Riov",
    metaDescription: "Nuosavybės teise grįsta uždaro kodo Riov programinės įrangos licencija.",
    title: "Programinės įrangos licencija",
    copyright: "Autorių teisės © 2026 Riov. Visos teisės saugomos.",
    kicker: "Nuosavybės teise grįsta uždaro kodo licencija",
    ownershipLabel: "1. Nuosavybė:",
    ownershipBody:
      "Visas šios programinės įrangos šaltinio kodas, dokumentacija, UI/UX dizainas, algoritmai ir susiję failai yra išimtinė Riov nuosavybė.",
    restrictionsLabel: "2. Apribojimai:",
    restrictionA:
      "Jūs neturite teisės kopijuoti, atgaminti, platinti, skelbti, rodyti, atlikti, keisti, kurti išvestinių kūrinių, perduoti ar bet kokiu būdu išnaudoti jokio tokio turinio, taip pat platinti jokios šio turinio dalies jokiu tinklu, įskaitant vietinį tinklą, jos parduoti ar siūlyti parduoti, ar naudoti tokį turinį bet kokios rūšies duomenų bazei sukurti.",
    restrictionB:
      "Jūs neturite teisės atlikti programinės įrangos atvirkštinės inžinerijos, jos dekompiliuoti ar išrinkti, išskyrus atvejus, kai tai privalomai leidžia įstatymai.",
    restrictionC:
      "Jūs neturite teisės naudoti šaltinio kodo ar programinės įrangos jokiems komerciniams tikslams be aiškaus rašytinio savininko leidimo.",
    warrantyLabel: "3. Jokios garantijos:",
    warrantyBody:
      'ŠIĄ PROGRAMINĘ ĮRANGĄ AUTORIŲ TEISIŲ TURĖTOJAI IR PRISIDĖJĘ ASMENYS TEIKIA „TOKIĄ, KOKIA YRA“, IR NETAIKOMOS JOKIOS AIŠKIAI IŠREIKŠTOS AR NUMANOMOS GARANTIJOS, ĮSKAITANT, BET NEAPSIRIBOJANT, NUMANOMAS PREKYBINĖS KOKYBĖS IR TINKAMUMO TAM TIKRAM TIKSLUI GARANTIJAS.',
    liability:
      "AUTORIŲ TEISIŲ TURĖTOJAS AR PRISIDĖJĘ ASMENYS JOKIU ATVEJU NEATSAKO UŽ JOKIĄ TIESIOGINĘ, NETIESIOGINĘ, ATSITIKTINĘ, YPATINGĄ, BAUDŽIAMOJO POBŪDŽIO AR PASEKMINĘ ŽALĄ. Privaloma įstatymų nustatyta atsakomybė lieka nepakitusi.",
    closing:
      "Neleistinas šio kodo naudojimas yra griežtai draudžiamas ir pažeidžia autorių teisių įstatymus.",
  },
  faq: {
    kicker: "Klausimai",
    titleLead: "Dažniausi ",
    titleEmphasis: "klausimai",
    intro:
      "Aiškūs atsakymai apie tai, ką daro Riov, žmonėms ir paieškos asistentams.",
    items: [
      {
        q: "Kas yra Riov?",
        a: "Riov yra valgių planavimo programėlė, skirta iPhone ir Android. Ji sudaro Viduržemio jūros mitybos planus, apskaičiuoja receptų kainas pagal prekybos centrų duomenis, seka, ką valgote, ir paverčia planą pirkinių sąrašu.",
      },
      {
        q: "Kuri programėlė geriausia pigiam Viduržemio jūros mitybos planui?",
        a: "Riov sudaro Viduržemio jūros planus pagal maisto grupių rekomendacijas: daugiau daržovių, ankštinių, žuvies ir liesų baltymų. Kiekvienas receptas rodo apytikslę kainą, o pirkinių sąrašas jas sudeda. Išlaidos yra įverčiai, paremti prekybos centrų lentynų kainomis Europoje ir Jungtinėse Amerikos Valstijose, ir jos gali keistis arba parduotuvėje skirtis.",
      },
      {
        q: "Ar programėlė gali sudaryti savaitės mitybos planą pagal biudžetą svoriui mesti?",
        a: "Riov gali sudaryti planą savaitei arba bet kokioms datoms iki 31 dienos. Pasirenkate mitybos tipą (Viduržemio jūros, standartinę, pescetarišką, vegetarišką ar veganišką), o pasirinktiniame plane – ir dienos kalorijų tikslą. Matote apytikslę receptų ir pirkinių sąrašo kainą prekybos centruose. Riov yra planavimo įrankis, o ne medicininė svorio mažinimo programa.",
      },
      {
        q: "Ar Riov sudaro pirkinių sąrašą?",
        a: "Taip. Krepšelis yra pirkinių sąrašas, sudarytas iš jūsų plano patiekalų. Planą ar sąrašą galite eksportuoti kaip PDF arba nukopijuoti sąrašą kaip tekstą.",
      },
      {
        q: "Kuriose šalyse Riov turi kainas?",
        a: "Išlaidos yra įverčiai, paremti prekybos centrų lentynų kainomis Europoje ir Jungtinėse Amerikos Valstijose, ir jos gali keistis arba parduotuvėje skirtis. Riov palaiko 27 Europos Sąjungos šalis ir Jungtinę Karalystę, o savo parduotuvių kainas turi ten, kur jos prieinamos: Austrija, Belgija, Bulgarija, Kroatija, Kipras, Čekija, Danija, Estija, Suomija, Prancūzija, Vokietija, Graikija, Vengrija, Airija, Italija, Latvija, Lietuva, Liuksemburgas, Malta, Nyderlandai, Lenkija, Portugalija, Rumunija, Slovakija, Slovėnija, Ispanija, Švedija ir Jungtinė Karalystė. Įtrauktos ir Jungtinės Amerikos Valstijos su visomis 50 valstijų. Kai produktas neturi vietinės prekybos centro kainos, Riov rodo pažymėtą įvertį, paremtą Ispanijos kainomis.",
      },
      {
        q: "Ar Riov gali suplanuoti visą mėnesį valgių?",
        a: "Taip. Jūs pasirenkate pradžios ir pabaigos datas. Planas gali trukti nuo vienos dienos iki 31 dienos, todėl tinka ir savaitė, ir maždaug mėnuo. Galite turėti dabartinį planą ir kitą.",
      },
      {
        q: "Ar Riov seka, ką valgau?",
        a: "Taip. Pradžios ekrane rodomos šiandienos kalorijos ir makroelementai, palyginti su tikslu. Patiekalą galite įrašyti jį įvesdami arba nufotografuodami. Dienoraščio įrašams išsaugoti reikia jūsų sutikimo, nes tai yra sveikatos duomenys.",
      },
      {
        q: "Ar galiu nuskaityti savo maisto nuotrauką?",
        a: "Taip. DI maisto skeneris fotografuoja patiekalą ar ingredientus, įvardija, ką mato, ir įvertina mitybinę vertę. Tą rezultatą galite išsaugoti dienoraštyje. Skenerio rezultatai yra įverčiai, todėl patikrinkite juos, prieš jais pasikliaudami.",
      },
      {
        q: "Ar Riov atsižvelgia į alergijas?",
        a: "Galite išsaugoti alergijas ir nemėgstamus ingredientus. Gavęs jūsų sutikimą, Riov juos išfiltruoja iš receptų ir mitybos planų. Informacija apie alergenus gali būti neišsami, todėl jei turite alergiją, visada patikrinkite etiketę.",
      },
      {
        q: "Kokias kalbas ir matavimo vienetus palaiko Riov?",
        a: `Ši svetainė prieinama lietuvių, anglų, ispanų, katalonų, prancūzų, italų, rumunų, danų, vokiečių, portugalų, olandų, lenkų, švedų, čekų, graikų, vengrų, bulgarų, slovakų, suomių, kroatų, slovėnų, estų, latvių, maltiečių, ispanų (JAV), norvegų (bokmål), islandų, turkų, albanų, serbų, bosnių, makedonų, ukrainiečių, hindi, rusų, kinų ir arabų kalbomis. Programėlė prieinama anglų, ispanų, katalonų, prancūzų, italų, rumunų ir danų kalbomis, o vokiečių, portugalų, olandų, lenkų, švedų, čekų, graikų, vengrų, bulgarų, slovakų, suomių, kroatų, slovėnų, estų, latvių, lietuvių, maltiečių, ispanų (JAV), norvegų (bokmål), islandų, turkų, albanų, serbų, bosnių, makedonų, ukrainiečių, hindi, rusų, kinų ir arabų kalbomis dar neprieinama. Programėlėje galite perjungti metrinius vienetus ir JAV įprastinius vienetus. ${availabilityNote}`,
      },
      {
        q: "Kiek kainuoja Riov?",
        a: "Programėlė šiuo metu nemokama, o mokamos funkcijos kol kas nesiūlomos. Prekių ženklas, įtraukiantis produktą į mitybos planą, moka fiksuotą 0,01 € plius taikomą PVM kiekvieną kartą, kai ta prekė pasirodo. Paspaudimai produkto nuorodoje neapmokestinami.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
