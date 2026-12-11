// Machine-drafted marketing copy for review (Latvian — lv). Privacy Policy and Terms bodies are in batches/privacy-lv.md and terms-lv.md.
// Source: Riov-Web 0e99e49 (main, still current on 5 Dec 2026), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/lv.ts (locale code "lv", htmlLang "lv-LV"). Faithful translation of the EU/US site; same legal meaning as English.
// Register: formal jūs (lower case) throughout, impersonal headings and infinitive UI labels.
import type { SiteMessages } from "./en";

const availabilityNote =
  "Riov pašlaik nav pieejams Krievijā, Ķīnā un Indijā. Izvēlētā valoda maina tikai vietnes attēlojumu. Piemēro Eiropas vai Amerikas Savienoto Valstu noteikumus atkarībā no tā, kur jūs faktiski dzīvojat, nevis no izvēlētās valodas.";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | Plānojiet gudrāk. Ēdiet labāk. Tērējiet mazāk.",
    description:
      "Riov sastāda Vidusjūras ēdienkartes nedēļai vai līdz mēnesim atbilstoši jūsu uztura veidam un kaloriju mērķim. Izmaksas ir aplēses, kuru pamatā ir cenas lielveikalu plauktos Eiropā un Amerikas Savienotajās Valstīs, un tās var mainīties vai veikalā atšķirties.",
  },
  nav: {
    logoAlt: "Riov logotips",
    primary: "Galvenā navigācija",
    getApp: "Lejupielādēt lietotni",
    features: "Funkcijas",
    about: "Par mums",
    collaborations: "Sadarbība",
    investors: "Investori",
    contact: "Kontakti",
    forBrands: "Zīmoliem",
    skip: "Pāriet uz saturu",
    darkMode: "Tumšais režīms",
    openMenu: "Atvērt izvēlni",
    closeMenu: "Aizvērt izvēlni",
    searchLanguages: "Meklēt valodas",
    noLanguages: "Nav valodu",
  },
  hero: {
    badge: "Tagad pieejams iOS un Android ierīcēs",
    line1: "Plānojiet gudrāk.",
    line2: "Ēdiet labāk.",
    line3: "Tērējiet mazāk.",
    body: "Riov sastāda jūsu Vidusjūras ēdienkarti nedēļai vai līdz mēnesim, seko līdzi tam, ko jūs ēdat, un izveido iepirkumu sarakstu. Izmaksas ir aplēses, kuru pamatā ir cenas lielveikalu plauktos Eiropā un Amerikas Savienotajās Valstīs, un tās var mainīties vai veikalā atšķirties.",
    googlePlayAlt: "Iegūt pakalpojumā Google Play",
    appStoreAlt: "Lejupielādēt no App Store",
    appLanguagesNote:
      "Lietotne pašlaik ir pieejama angļu, spāņu, katalāņu, franču, itāļu, rumāņu un dāņu valodā, bet vēl ne latviešu valodā.",
    qrAlt: "Skenējiet, lai lejupielādētu Riov",
    scan: "Skenējiet, lai lejupielādētu",
    mockupAlt: "Riov lietotnes saskarne",
    shotIntake: "Šodien uzņemtais",
    shotRecipes: "Receptes ar cenām",
    shotPlan: "Nedēļas plāns",
    shotsLabel: "Riov lietotnes ekrāni",
    prevShot: "Iepriekšējais ekrāns",
    nextShot: "Nākamais ekrāns",
    shots: {
      home: "Šodien uzņemtais",
      planner: "Nedēļas plānotājs",
      basket: "Iepirkumu saraksts",
      search: "Meklēt receptes",
      recipes: "Receptes ar cenām",
      recipe: "Recepte",
      generate: "Izveidot plānu",
      menu: "Šīs nedēļas ēdienkarte",
    },
  },
  features: {
    headlineLead: "Viss nepieciešamais ",
    headlineEmphasis: "vienā lietotnē.",
    intro:
      "Riov aizstāj jūsu piezīmju lietotni, kaloriju skaitītāju un budžeta uzskaites rīku ar vienu vienotu, uz MI balstītu ekosistēmu.",
    cook: {
      category: "Gatavojiet un dalieties",
      scannerTitle: "MI pārtikas skeneris",
      scannerBody:
        "Nezināt, ko gatavot? Noskenējiet sastāvdaļas savā virtuvē, un mēs izveidosim ideālu ēdienu tieši no tā, kas jums ir.",
      pdfTitle: "Plāna un saraksta eksports PDF formātā",
      pdfBody:
        "Pārvērtiet savu nedēļas ēdienkarti vai iepirkumu sarakstu pārskatāmā PDF failā un kopīgojiet to no tālruņa vai nokopējiet sarakstu kā tekstu, lai ielīmētu to WhatsApp vai Messenger.",
    },
    organize: {
      category: "Gudra organizēšana",
      plannerTitle: "Maltīšu plānotājs un virtuālais ledusskapis",
      plannerBody:
        "Ieplānojiet visu nedēļu dažās sekundēs. Sekojiet līdzi tam, kas ir jūsu virtuālajā ledusskapī, lai ievērojami samazinātu pārtikas izšķērdēšanu.",
      shoppingTitle: "Viedais iepirkumu organizators",
      shoppingBody:
        "No jūsu ēdienkartes automātiski tiek izveidots pārskatāms iepirkumu saraksts, kas sakārtots pa lielveikala nodaļām, lai ietaupītu jūsu laiku. Recepšu un saraksta izmaksas ir aplēses, kuru pamatā ir cenas lielveikalu plauktos Eiropā un Amerikas Savienotajās Valstīs, un tās var mainīties vai veikalā atšķirties.",
    },
    health: {
      category: "Veselība, maks un drošība",
      mediterraneanTitle: "Vidusjūras plāni un uzturs",
      mediterraneanBody:
        "Izveidojiet Vidusjūras plānu nedēļai vai līdz 31 dienai pēc pārtikas grupu ieteikumiem (dārzeņi, pākšaugi, zivis un liesas olbaltumvielas), vienlaikus sekojot saviem dienas makroelementiem. Pielāgots plāns var atbilst jūsu uztura veidam un dienas kaloriju mērķim.",
      allergyTitle: "Uztura un alerģiju filtrs",
      allergyBody:
        "Pārlūkojiet receptes droši. Iestatiet stingras pārtikas alerģijas (piemēram, pret glutēnu vai piena produktiem) vai norādiet nevēlamās sastāvdaļas, un Riov automātiski filtrēs jūsu maltītes. Informācija par alergēniem var būt nepilnīga, tāpēc alerģijas gadījumā vienmēr pārbaudiet etiķeti.",
    },
  },
  about: {
    imageAlt: "Ģimene kopā bauda veselīgu maltīti",
    mission: "Mūsu misija",
    headlineLead: "No ",
    headlineHighlight: "ritināšanas",
    headlineTail: " līdz galdam.",
    paragraph1:
      "Mēs uzskatām, ka ģimenes pabarošanai nevajadzētu būt kā otram darbam. Augošās pārtikas cenas, ēdienkaršu plānošanas stress un vainas apziņa par aizmirstas pārtikas izmešanu ir padarījušas vakariņas nevajadzīgi sarežģītas.",
    paragraph2:
      "Riov tika radīts, lai to mainītu. Apvienojot mūsu MI recepšu skeneri ar praktiskiem mājsaimniecības rīkiem, piemēram, virtuālo ledusskapi un budžeta uzskaiti, mēs palīdzam jums maksimāli izmantot jau esošās sastāvdaļas, atklāt jaunas virtuves un atgriezt prieku virtuvē.",
    quote:
      "Pēc 10 gadiem, ko nostrādāju par profesionālu šefpavāru un virtuves vadītāju, sapratu, ka mājsaimniecībām trūkst rīku, ko izmantojam nozarē: stingra pārtikas izmaksu kontrole, atbilstība alergēnu prasībām un bezatkritumu loģistika. Es izveidoju Riov, lai šo profesionālo efektivitāti ienestu jūsu ģimenes virtuvē.",
    attribution: "Cristian Dorultan, dibinātājs un vadošais inženieris",
    statLanguages: "Valodas",
    statLive: "Pieejams",
    statBudget: "Budžeta uzskaite",
    statMinimal: "Minimāla",
    statWaste: "Pārtikas izšķērdēšana",
  },
  investors: {
    kicker: "Sadarbojieties ar mums",
    headlineLead: "Investori un ",
    headlineHighlight: "sadarbība",
    intro:
      "Riov ir pilnībā izstrādāts, uz MI balstīts viedais maltīšu plānotājs, kas radīts, lai nevainojami savienotu kulināro iedvesmu ar ēdiena gatavošanu virtuvē. Mēs meklējam stratēģiskos partnerus, kas palīdzētu mums augt.",
    tractionTitle: "Pašreizējais progress un MVP",
    tractionBody:
      "Atšķirībā no daudziem agrīnas stadijas jaunuzņēmumiem, kas meklē konsultācijas, Riov MVP jau ir pilnībā ieprogrammēts un darbojas.",
    traction1:
      "Veidots uz mērogojamas arhitektūras, izmantojot React Native priekšgalam un Firebase/Google Cloud Functions aizmugursistēmai.",
    traction2: "Integrē progresīvas MI API (OpenAI) dinamiskai makroelementu aprēķināšanai.",
    traction3:
      "Arhitektūru, dizainu un programmēšanu patstāvīgi izstrādājis dibinātājs ar vairāk nekā 10 gadu profesionālu pieredzi šefpavāra darbā.",
    fundingTitle: "Finansējuma mērķis",
    fundingBody:
      "Mēs veidojam finansējuma stratēģiju, lai atbalstītu nākamo izaugsmes posmu. Aktīvo lietotāju kritiskās masas piesaistei un API ietilpīgas infrastruktūras paplašināšanai ir nepieciešams stratēģisks kapitāls.",
    fundingDetails: "Lai uzzinātu finansējuma apjomu un visu informāciju, {link}.",
    fundingLink: "pieprasiet mūsu pitch deck",
    allocationTitle: "Kā tiks izmantots kapitāls:",
    allocation1: "Servera un API infrastruktūras efektīva mērogošana.",
    allocation2:
      "Mūsu tūlītējās tirgū ienākšanas (GTM) stratēģijas īstenošana, koncentrējoties uz taupīga dzīvesveida, maltīšu iepriekšējas pagatavošanas un Vidusjūras veselīga uztura kopienām.",
    allocation3:
      "Galveno darbinieku pieņemšana darbā, tostarp tādu nozares ekspertu kā uztura speciālisti, veselības konsultanti un atbilstības speciālists, kas nodrošinās normatīvo prasību ievērošanu.",
    cta: "Pieprasīt pitch deck",
  },
  collaborations: {
    metaTitle: "Sadarbība | Riov",
    metaDescription:
      "Popularizējiet savus produktus Riov ēdienkartēs un iepirkumu sarakstos. Zīmoli maksā fiksētu maksu 0,01 € par katru preces parādīšanās reizi, kam pieskaita piemērojamo PVN. Par klikšķiem uz saites maksa netiek iekasēta.",
    kicker: "Zīmoliem",
    headlineLead: "Iekļaujiet savus produktus ",
    headlineHighlight: "plānā.",
    pitch:
      "Zīmoli var popularizēt savus produktus, kas saistīti ar Riov sastāvdaļām. Piemēram, vietējs desu zīmols parādās izveidotajā ēdienkartē vispārīgas „desas” vietā. Sponsorētas sastāvdaļas tiek parādītas lietotāju iepirkumu sarakstos ar saiti uz produktu. Katra sponsorēta prece ir skaidri marķēta kā „Reklāma”. Zīmoliem tiek iekasēta fiksēta maksa 0,01 € par katru preces parādīšanās reizi, kam pieskaita piemērojamo PVN, un klikšķi uz saites netiek ne skaitīti, ne iekasēti. Sazinieties ar mums, izmantojot saziņas veidlapu.",
    cta: "Kļūt par partneri",
  },
  contact: {
    title: "Sazinieties ar mums",
    intro:
      "Vai jums ir jautājums par lietotni, nepieciešams atbalsts vai vēlaties sadarboties ar mums? Nosūtiet mums ziņu, un mūsu komanda drīz jums atbildēs.",
    receivedTitle: "Ziņa saņemta!",
    receivedBody: "Paldies, ka sazinājāties ar mums. Mēs drīz jums atbildēsim.",
    sendAnother: "Nosūtīt vēl vienu ziņu",
    name: "Vārds",
    namePlaceholder: "Jānis Bērziņš",
    email: "E-pasta adrese",
    emailPlaceholder: "janis.berzins@example.com",
    message: "Ziņa",
    messagePlaceholder: "Kā mēs varam jums palīdzēt?",
    sending: "Sūta...",
    submit: "Nosūtīt ziņu",
    privacyNote: "Jūsu datus izmantojam tikai, lai jums atbildētu. Vairāk lasiet {link}.",
    privacyLink: "Privātuma politikā",
    captchaConsent:
      "Es piekrītu Google reCAPTCHA ielādei, kas var saglabāt vai nolasīt informāciju šajā ierīcē, lai šo veidlapu varētu pārbaudīt, vai tā nav surogātpasts.",
    captchaLoading: "reCAPTCHA vēl tiek ielādēts. Lūdzu, mēģiniet vēlreiz pēc brīža.",
    securityCheckLoading: "Ielādē drošības pārbaudi…",
    securityCheckFailed: "Drošības pārbaudi neizdevās ielādēt. Izslēdziet reklāmu vai skriptu bloķētāju šai vietnei vai pārlādējiet lapu un mēģiniet vēlreiz.",
    errorRecaptcha: "Drošības pārbaude neizdevās. Pārlādējiet lapu un mēģiniet vēlreiz.",
    errorRejected: "Šis pieprasījums tika noraidīts. Pārlādējiet lapu un mēģiniet vēlreiz.",
    errorRateLimit: "Jūs esat nosūtījis pārāk daudz ziņojumu. Lūdzu, mēģiniet vēlreiz vēlāk.",
    errorName: "Pārbaudiet vārdu un mēģiniet vēlreiz.",
    errorEmail: "Pārbaudiet e-pasta adresi un mēģiniet vēlreiz.",
    errorMessage: "Pārbaudiet ziņojumu un mēģiniet vēlreiz.",
    errorInvalid: "Daži dati nav derīgi. Pārbaudiet veidlapu un mēģiniet vēlreiz.",
    errorUnavailable: "Saziņas veidlapa īslaicīgi nav pieejama. Lūdzu, mēģiniet vēlreiz vēlāk.",
    errorOffline: "Šķiet, ka esat bezsaistē. Pārbaudiet savienojumu un mēģiniet vēlreiz.",
    error: "Radās kļūda. Lūdzu, mēģiniet vēlreiz.",
  },
  footer: {
    communityTitle: "Pievienojieties kopienai",
    communityBody:
      "Sekojiet mums, lai uzzinātu budžetam draudzīgus recepšu padomus, lietotnes jaunumus un ieskatu izstrādes aizkulisēs.",
    rights: "Visas tiesības aizsargātas.",
    terms: "Lietošanas noteikumi",
    privacy: "Privātuma politika",
    consumerHealth: "Patērētāju veselības datu privātuma politika (angļu valodā)",
    license: "Licence",
  },
  license: {
    metaTitle: "Programmatūras licence | Riov",
    metaDescription: "Riov programmatūras patentētā slēgtā pirmkoda licence.",
    title: "Programmatūras licence",
    copyright: "Copyright © 2026 Riov. Visas tiesības aizsargātas.",
    kicker: "Patentētā slēgtā pirmkoda licence",
    ownershipLabel: "1. Īpašumtiesības:",
    ownershipBody:
      "Viss šīs programmatūras pirmkods, dokumentācija, UI/UX dizains, algoritmi un saistītie faili ir Riov ekskluzīvs īpašums.",
    restrictionsLabel: "2. Ierobežojumi:",
    restrictionA:
      "Šādu saturu nedrīkst kopēt, reproducēt, izplatīt, publicēt, attēlot, izpildīt, pārveidot, veidot atvasinātus darbus, pārsūtīt vai jebkādā veidā izmantot, kā arī nedrīkst izplatīt jebkuru šī satura daļu jebkurā tīklā, tostarp lokālajā tīklā, pārdot vai piedāvāt to pārdošanai vai izmantot šādu saturu jebkāda veida datubāzes izveidei.",
    restrictionB:
      "Programmatūrai nedrīkst veikt reverso inženieriju, to dekompilēt vai disasemblēt, izņemot gadījumus, kad to obligāti atļauj likums.",
    restrictionC:
      "Pirmkodu vai programmatūru nedrīkst izmantot nekādiem komerciāliem nolūkiem bez īpašnieka skaidras rakstiskas atļaujas.",
    warrantyLabel: "3. Garantiju neesamība:",
    warrantyBody:
      "AUTORTIESĪBU ĪPAŠNIEKI UN LĪDZAUTORI NODROŠINA ŠO PROGRAMMATŪRU „TĀDU, KĀDA TĀ IR”, UN JEBKĀDAS TIEŠAS VAI NETIEŠAS GARANTIJAS, TOSTARP, BET NE TIKAI, NETIEŠĀS GARANTIJAS PAR PIEMĒROTĪBU PĀRDOŠANAI UN PIEMĒROTĪBU KONKRĒTAM MĒRĶIM, TIEK NOLIEGTAS.",
    liability:
      "AUTORTIESĪBU ĪPAŠNIEKS VAI LĪDZAUTORI NEKĀDĀ GADĪJUMĀ NAV ATBILDĪGI PAR JEBKĀDIEM TIEŠIEM, NETIEŠIEM, NEJAUŠIEM, ĪPAŠIEM, PRIEKŠZĪMĪGIEM VAI IZRIETOŠIEM ZAUDĒJUMIEM. Obligātā likumā noteiktā atbildība netiek skarta.",
    closing:
      "Šī koda neatļauta izmantošana ir stingri aizliegta un ir autortiesību pārkāpums.",
  },
  faq: {
    kicker: "Jautājumi",
    titleLead: "Biežāk uzdotie ",
    titleEmphasis: "jautājumi",
    intro:
      "Skaidras atbildes par to, ko dara Riov, gan cilvēkiem, gan meklēšanas asistentiem.",
    items: [
      {
        q: "Kas ir Riov?",
        a: "Riov ir maltīšu plānošanas lietotne iPhone un Android ierīcēm. Tā sastāda Vidusjūras ēdienkartes, aprēķina recepšu cenas pēc lielveikalu datiem, seko līdzi tam, ko jūs ēdat, un pārvērš plānu iepirkumu sarakstā.",
      },
      {
        q: "Kura ir labākā lietotne lētai Vidusjūras ēdienkartei?",
        a: "Riov sastāda Vidusjūras plānus pēc pārtikas grupu ieteikumiem, ar vairāk dārzeņiem, pākšaugiem, zivīm un liesām olbaltumvielām. Katrai receptei ir norādītas aptuvenās izmaksas, un iepirkumu saraksts šīs izmaksas saskaita. Izmaksas ir aplēses, kuru pamatā ir cenas lielveikalu plauktos Eiropā un Amerikas Savienotajās Valstīs, un tās var mainīties vai veikalā atšķirties.",
      },
      {
        q: "Vai lietotne var sastādīt nedēļas ēdienkarti svara samazināšanai ar ierobežotu budžetu?",
        a: "Riov var izveidot plānu nedēļai vai jebkuriem datumiem līdz 31 dienai. Jūs izvēlaties uztura veidu (Vidusjūras, standarta, peskatāriešu, veģetāro vai vegānisko) un, ja plāns ir pielāgots, dienas kaloriju mērķi. Jūs redzat recepšu un iepirkumu saraksta aptuvenās izmaksas lielveikalā. Riov ir plānošanas rīks, nevis medicīniska svara samazināšanas programma.",
      },
      {
        q: "Vai Riov izveido iepirkumu sarakstu?",
        a: "Jā. Grozs ir iepirkumu saraksts, kas izveidots no jūsu plānā iekļautajām maltītēm. Plānu vai sarakstu varat eksportēt kā PDF failu vai nokopēt sarakstu kā tekstu.",
      },
      {
        q: "Kurām valstīm Riov ir cenas?",
        a: "Izmaksas ir aplēses, kuru pamatā ir cenas lielveikalu plauktos Eiropā un Amerikas Savienotajās Valstīs, un tās var mainīties vai veikalā atšķirties. Riov atbalsta 27 Eiropas Savienības valstis un Apvienoto Karalisti, ar pašam savām veikalu cenām tur, kur tās ir pieejamas: Austrija, Beļģija, Bulgārija, Horvātija, Kipra, Čehija, Dānija, Igaunija, Somija, Francija, Vācija, Grieķija, Ungārija, Īrija, Itālija, Latvija, Lietuva, Luksemburga, Malta, Nīderlande, Polija, Portugāle, Rumānija, Slovākija, Slovēnija, Spānija, Zviedrija un Apvienotā Karaliste. Iekļautas ir arī Amerikas Savienotās Valstis, tostarp visi 50 štati. Ja produktam nav vietējās lielveikala cenas, Riov parāda marķētu aplēsi, kuras pamatā ir Spānijas cenas.",
      },
      {
        q: "Vai Riov var ieplānot maltītes visam mēnesim?",
        a: "Jā. Jūs izvēlaties sākuma un beigu datumu. Plāns var ilgt tikai vienu dienu vai līdz pat 31 dienai, tāpēc der gan nedēļa, gan aptuveni mēnesis. Jums var būt pašreizējais un nākamais plāns.",
      },
      {
        q: "Vai Riov seko līdzi tam, ko es ēdu?",
        a: "Jā. Sākuma ekrānā redzamas šodienas kalorijas un makroelementi salīdzinājumā ar mērķi. Maltīti varat reģistrēt, to ievadot vai nofotografējot. Lai saglabātu ierakstus dienasgrāmatā, ir nepieciešama jūsu piekrišana, jo tie ir veselības dati.",
      },
      {
        q: "Vai varu noskenēt sava ēdiena fotoattēlu?",
        a: "Jā. MI pārtikas skeneris uzņem maltītes vai sastāvdaļu fotoattēlu, nosauc redzamo un aprēķina aptuveno uzturvērtību. Šo rezultātu varat saglabāt dienasgrāmatā. Skenera rezultāti ir aplēses, tāpēc pārbaudiet tos, pirms uz tiem paļaujaties.",
      },
      {
        q: "Vai Riov ņem vērā alerģijas?",
        a: "Varat saglabāt alerģijas un nevēlamās sastāvdaļas. Ar jūsu piekrišanu Riov tās izfiltrē no receptēm un ēdienkartēm. Informācija par alergēniem var būt nepilnīga, tāpēc alerģijas gadījumā vienmēr pārbaudiet etiķeti.",
      },
      {
        q: "Kādas valodas un mērvienības atbalsta Riov?",
        a: `Šī vietne ir pieejama latviešu, angļu, spāņu, katalāņu, franču, itāļu, rumāņu, dāņu, vācu, portugāļu, nīderlandiešu, poļu, zviedru, čehu, grieķu, ungāru, bulgāru, slovāku, somu, horvātu, slovēņu, igauņu, lietuviešu, maltiešu, spāņu (ASV), norvēģu (bokmål), islandiešu, turku, albāņu, serbu, bosniešu, maķedoniešu, ukraiņu, hindi, krievu, ķīniešu un arābu valodā. Lietotne ir pieejama angļu, spāņu, katalāņu, franču, itāļu, rumāņu un dāņu valodā, bet vēl nav pieejama vācu, portugāļu, nīderlandiešu, poļu, zviedru, čehu, grieķu, ungāru, bulgāru, slovāku, somu, horvātu, slovēņu, igauņu, latviešu, lietuviešu, maltiešu, spāņu (ASV), norvēģu (bokmål), islandiešu, turku, albāņu, serbu, bosniešu, maķedoniešu, ukraiņu, hindi, krievu, ķīniešu vai arābu valodā. Lietotnē varat pārslēgties starp metriskajām mērvienībām un ASV mērvienībām. ${availabilityNote}`,
      },
      {
        q: "Cik maksā Riov?",
        a: "Lietotne pašlaik ir bezmaksas, un maksas funkcijas vēl netiek piedāvātas. Zīmols, kas izvieto produktu ēdienkartē, maksā fiksētu maksu 0,01 €, kam pieskaita piemērojamo PVN, par katru reizi, kad šī prece parādās. Par klikšķiem uz produkta saites maksa netiek iekasēta.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
