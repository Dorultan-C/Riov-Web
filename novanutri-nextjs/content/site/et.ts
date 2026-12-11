// Machine-drafted marketing copy for review (Estonian — et). Privacy Policy and Terms bodies are in batches/privacy-et.md and terms-et.md.
// Source: Riov-Web 0e99e49 (main, still current on 5 Dec 2026), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/et.ts (locale code "et", htmlLang "et-EE"). Faithful translation of the EU/US site; same legal meaning as English.
// Register: formal teie (lower case) throughout, impersonal headings.
import type { SiteMessages } from "./en";

const availabilityNote =
  "Riov ei ole praegu saadaval Venemaal, Hiinas ega Indias. Valitud keel muudab ainult veebisaidi kuvamist. Kehtivad Euroopa või Ameerika Ühendriikide tingimused vastavalt sellele, kus te tegelikult elate, mitte valitud keelele.";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | Planeerige nutikamalt. Sööge paremini. Kulutage vähem.",
    description:
      "Riov koostab Vahemere toitumiskavad nädalaks või kuni kuuks vastavalt teie toitumisviisile ja kalorieesmärgile. Kulud on hinnangud Euroopa ja Ameerika Ühendriikide supermarketite riiulihindade põhjal ning need võivad muutuda või kaupluses erineda.",
  },
  nav: {
    logoAlt: "Riovi logo",
    primary: "Peamenüü",
    getApp: "Laadige rakendus alla",
    features: "Funktsioonid",
    about: "Meist",
    collaborations: "Koostöö",
    investors: "Investorid",
    contact: "Kontakt",
    forBrands: "Brändidele",
    skip: "Liigu sisu juurde",
    darkMode: "Tume režiim",
    openMenu: "Ava menüü",
    closeMenu: "Sulge menüü",
    searchLanguages: "Otsi keeli",
    noLanguages: "Keeli ei leitud",
  },
  hero: {
    badge: "Nüüd saadaval iOS-is ja Androidis",
    line1: "Planeerige nutikamalt.",
    line2: "Sööge paremini.",
    line3: "Kulutage vähem.",
    body: "Riov koostab teie Vahemere toitumiskava nädalaks või kuni kuuks, jälgib, mida te sööte, ja koostab ostunimekirja. Kulud on hinnangud Euroopa ja Ameerika Ühendriikide supermarketite riiulihindade põhjal ning need võivad muutuda või kaupluses erineda.",
    googlePlayAlt: "Hankige teenusest Google Play",
    appStoreAlt: "Laadi alla App Store’ist",
    appLanguagesNote:
      "Rakendus on praegu saadaval inglise, hispaania, katalaani, prantsuse, itaalia, rumeenia ja taani keeles, kuid veel mitte eesti keeles.",
    qrAlt: "Skannige, et Riov alla laadida",
    scan: "Skannige allalaadimiseks",
    mockupAlt: "Riovi rakenduse kasutajaliides",
    shotIntake: "Tänane tarbimine",
    shotRecipes: "Retseptid koos hindadega",
    shotPlan: "Nädala toitumiskava",
    shotsLabel: "Riovi rakenduse kuvad",
    prevShot: "Eelmine kuva",
    nextShot: "Järgmine kuva",
    shots: {
      home: "Tänane tarbimine",
      planner: "Nädalaplaneerija",
      basket: "Ostunimekiri",
      search: "Otsi retsepte",
      recipes: "Retseptid koos hindadega",
      recipe: "Retsept",
      generate: "Loo kava",
      menu: "Selle nädala menüü",
    },
  },
  features: {
    headlineLead: "Kõik vajalik ",
    headlineEmphasis: "ühes rakenduses.",
    intro:
      "Riov asendab teie märkmerakenduse, kaloriloenduri ja eelarve jälgimise tööriista ühe tehisintellektil põhineva ökosüsteemiga.",
    cook: {
      category: "Valmistage ja jagage",
      scannerTitle: "Tehisintellektiga toiduskanner",
      scannerBody:
        "Ei tea, mida süüa teha? Skannige oma köögis olevad koostisosad ja me loome täiusliku roa just sellest, mis teil olemas on.",
      pdfTitle: "Toitumiskava ja nimekirja eksport PDF-ina",
      pdfBody:
        "Muutke oma nädala toitumiskava või ostunimekiri korrektseks PDF-iks ja jagage seda telefonist või kopeerige nimekiri tekstina, et see WhatsAppi või Messengeri kleepida.",
    },
    organize: {
      category: "Nutikas korraldus",
      plannerTitle: "Toidukordade planeerija ja virtuaalne külmkapp",
      plannerBody:
        "Planeerige kogu nädal mõne sekundiga. Hoidke silm peal sellel, mis on teie virtuaalses külmkapis, et toiduraiskamist tunduvalt vähendada.",
      shoppingTitle: "Nutikas ostukorraldaja",
      shoppingBody:
        "Teie toitumiskavast koostatakse automaatselt hästi korraldatud ostunimekiri, mis on rühmitatud supermarketi osakondade kaupa, et säästa teie aega. Retseptide ja nimekirja kulud on hinnangud Euroopa ja Ameerika Ühendriikide supermarketite riiulihindade põhjal ning need võivad muutuda või kaupluses erineda.",
    },
    health: {
      category: "Tervis, rahakott ja ohutus",
      mediterraneanTitle: "Vahemere toitumiskavad ja toitumine",
      mediterraneanBody:
        "Looge Vahemere toitumiskava nädalaks või kuni 31 päevaks toidugruppide soovituste põhjal (köögiviljad, kaunviljad, kala ja lahjad valguallikad), jälgides samal ajal oma päevaseid makrotoitaineid. Kohandatud kava võib järgida teie toitumisviisi ja päevast kalorieesmärki.",
      allergyTitle: "Toitumis- ja allergiafilter",
      allergyBody:
        "Sirvige retsepte ohutult. Määrake ranged toiduallergiad (näiteks gluteen või piimatooted) või loetlege koostisosad, mis teile ei maitse, ja Riov filtreerib teie toidukorrad automaatselt. Allergeeniteave võib olla puudulik, seega kontrollige allergia korral alati pakendi märgistust.",
    },
  },
  about: {
    imageAlt: "Pere naudib koos tervislikku einet",
    mission: "Meie missioon",
    headlineLead: "Ekraani ",
    headlineHighlight: "kerimisest",
    headlineTail: " toidulauani.",
    paragraph1:
      "Usume, et pere toitmine ei peaks tunduma nagu teine töö. Kasvavate toiduainehindade, toidukordade planeerimise stressi ja unustatud toidu äraviskamisest tuleneva süütunde tõttu on õhtusöök muutunud asjatult keeruliseks.",
    paragraph2:
      "Riov loodi selleks, et seda muuta. Ühendades meie tehisintellektil põhineva retseptiskanneri praktiliste kodutööriistadega, nagu virtuaalne külmkapp ja eelarve jälgimine, aitame teil olemasolevaid koostisosi parimal moel ära kasutada, avastada uusi köökisid ja tuua rõõm kööki tagasi.",
    quote:
      "Pärast 10 aastat tööd professionaalse koka ja köögijuhatajana mõistsin, et kodudel puuduvad tööriistad, mida me erialal kasutame: range toidukulude kontroll, allergeeninõuete täitmine ja jäätmevaba logistika. Lõin Riovi, et tuua see professionaalne tõhusus teie pere kööki.",
    attribution: "Cristian Dorultan, asutaja ja juhtiv insener",
    statLanguages: "Keelt",
    statLive: "Saadaval",
    statBudget: "Eelarve jälgimine",
    statMinimal: "Minimaalne",
    statWaste: "Toiduraiskamine",
  },
  investors: {
    kicker: "Tehke meiega koostööd",
    headlineLead: "Investorid ja ",
    headlineHighlight: "koostöö",
    intro:
      "Riov on täielikult välja arendatud tehisintellektil põhinev nutikas toidukordade planeerija, mis on loodud sujuvalt ühendama kulinaarse inspiratsiooni ja köögis toimetamise. Otsime strateegilisi partnereid, kes aitaksid meil kasvada.",
    tractionTitle: "Praegune edenemine ja MVP",
    tractionBody:
      "Erinevalt paljudest varajases etapis idufirmadest, kes otsivad nõustamist, on Riovi MVP juba täielikult programmeeritud ja töös.",
    traction1:
      "Ehitatud skaleeritavale arhitektuurile: esiotsas React Native, taustasüsteemis Firebase/Google Cloud Functions.",
    traction2: "Kasutab dünaamiliseks makrotoitainete arvutamiseks täiustatud tehisintellekti API-sid (OpenAI).",
    traction3:
      "Arhitektuuri, disaini ja programmeerimise tegi iseseisvalt asutaja, kellel on üle 10 aasta professionaalse koka töökogemust.",
    fundingTitle: "Rahastamise eesmärk",
    fundingBody:
      "Kujundame rahastamisstrateegiat, et toetada meie järgmist kasvuetappi. Aktiivsete kasutajate kriitilise massi saavutamine ja API-mahuka taristu laiendamine nõuavad strateegilist kapitali.",
    fundingDetails: "Rahastamissumma ja kõigi üksikasjade saamiseks {link}.",
    fundingLink: "küsige meie pitch deck’i",
    allocationTitle: "Kuidas kapitali kasutatakse:",
    allocation1: "Serveri- ja API-taristu tõhus skaleerimine.",
    allocation2:
      "Meie kohese turuletulekustrateegia (GTM) elluviimine, keskendudes säästliku eluviisi, toidu ettevalmistamise ja Vahemere tervisliku toitumise kogukondadele.",
    allocation3:
      "Võtmetöötajate palkamine, sealhulgas valdkonna eksperdid, nagu toitumisspetsialistid, terviseeksperdid ja vastavusametnik, kes tagab nõuete järgimise.",
    cta: "Küsige pitch deck’i",
  },
  collaborations: {
    metaTitle: "Koostöö | Riov",
    metaDescription:
      "Reklaamige oma tooteid Riovi toitumiskavades ja ostunimekirjades. Brändid maksavad kindlasummalist tasu 0,01 € iga toote iga kuvamise eest, millele lisandub kohaldatav käibemaks. Lingiklikkide eest tasu ei võeta.",
    kicker: "Brändidele",
    headlineLead: "Viige oma tooted ",
    headlineHighlight: "toitumiskavasse.",
    pitch:
      "Brändid saavad reklaamida oma tooteid, mis on seotud Riovi koostisosadega. Näiteks kohalik vorstibränd ilmub loodud toitumiskavas üldise „vorsti“ asemel. Sponsoreeritud koostisosad kuvatakse kasutajate ostunimekirjades koos tootelingiga. Iga sponsoreeritud toode on selgelt märgistatud sõnaga „Reklaam“. Brändidelt võetakse kindlasummalist tasu 0,01 € iga toote iga kuvamise eest, millele lisandub kohaldatav käibemaks, ning lingiklikke ei loendata ega nende eest tasu ei võeta. Võtke meiega ühendust kontaktivormi kaudu.",
    cta: "Hakake partneriks",
  },
  contact: {
    title: "Võtke ühendust",
    intro:
      "Kas teil on rakenduse kohta küsimus, vajate tuge või soovite meiega koostööd teha? Saatke meile sõnum ja meie meeskond vastab teile peagi.",
    receivedTitle: "Sõnum on kätte saadud!",
    receivedBody: "Täname, et võtsite ühendust. Vastame teile peagi.",
    sendAnother: "Saatke uus sõnum",
    name: "Nimi",
    namePlaceholder: "Mari Maasikas",
    email: "E-posti aadress",
    emailPlaceholder: "mari.maasikas@example.com",
    message: "Sõnum",
    messagePlaceholder: "Kuidas saame teid aidata?",
    sending: "Saatmine...",
    submit: "Saatke sõnum",
    privacyNote: "Kasutame teie andmeid ainult teile vastamiseks. Lisateavet leiate {link}.",
    privacyLink: "privaatsuspoliitikast",
    captchaConsent:
      "Nõustun Google reCAPTCHA laadimisega, mis võib selles seadmes teavet salvestada või lugeda, et seda vormi saaks rämpsposti suhtes kontrollida.",
    captchaLoading: "reCAPTCHA alles laaditakse. Proovige hetke pärast uuesti.",
    securityCheckLoading: "Turvakontrolli laadimine…",
    securityCheckFailed: "Turvakontrolli ei õnnestunud laadida. Lülitage selle saidi reklaami- või skriptiblokeerija välja või laadige leht uuesti ja proovige veel kord.",
    errorRecaptcha: "Turvakontroll ebaõnnestus. Laadige leht uuesti ja proovige veel kord.",
    errorRejected: "See päring lükati tagasi. Laadige leht uuesti ja proovige veel kord.",
    errorRateLimit: "Olete saatnud liiga palju sõnumeid. Palun proovige hiljem uuesti.",
    errorName: "Kontrollige nime ja proovige uuesti.",
    errorEmail: "Kontrollige e-posti aadressi ja proovige uuesti.",
    errorMessage: "Kontrollige sõnumit ja proovige uuesti.",
    errorInvalid: "Mõned andmed ei ole kehtivad. Kontrollige vormi ja proovige uuesti.",
    errorUnavailable: "Kontaktivorm on ajutiselt kättesaamatu. Palun proovige hiljem uuesti.",
    errorOffline: "Näib, et olete võrguühenduseta. Kontrollige ühendust ja proovige uuesti.",
    error: "Midagi läks valesti. Proovige uuesti.",
  },
  footer: {
    communityTitle: "Liituge kogukonnaga",
    communityBody:
      "Jälgige meid, et saada soodsaid retseptinippe, rakenduse uudiseid ja pilguheite arendustöö telgitagustesse.",
    rights: "Kõik õigused kaitstud.",
    terms: "Kasutustingimused",
    privacy: "Privaatsuspoliitika",
    consumerHealth: "Tarbijate terviseandmete privaatsuspoliitika (inglise keeles)",
    license: "Litsents",
  },
  license: {
    metaTitle: "Tarkvaralitsents | Riov",
    metaDescription: "Riovi tarkvara omandiline suletud lähtekoodiga litsents.",
    title: "Tarkvaralitsents",
    copyright: "Copyright © 2026 Riov. Kõik õigused kaitstud.",
    kicker: "Omandiline suletud lähtekoodiga litsents",
    ownershipLabel: "1. Omand:",
    ownershipBody:
      "Kogu selle tarkvara lähtekood, dokumentatsioon, UI/UX-kujundused, algoritmid ja seotud failid on Riovi ainuomand.",
    restrictionsLabel: "2. Piirangud:",
    restrictionA:
      "Sellist sisu ei tohi kopeerida, reprodutseerida, levitada, avaldada, kuvada, esitada, muuta, selle põhjal tuletatud teoseid luua, edastada ega mis tahes viisil kasutada, samuti ei tohi selle sisu ühtegi osa levitada üheski võrgus, sealhulgas kohtvõrgus, seda müüa või müügiks pakkuda ega sellist sisu kasutada mis tahes andmebaasi loomiseks.",
    restrictionB:
      "Tarkvara ei tohi pöördprojekteerida, dekompileerida ega disassembleerida, välja arvatud juhul, kui seadus seda kohustuslikult lubab.",
    restrictionC:
      "Lähtekoodi ega tarkvara ei tohi kasutada mis tahes ärilistel eesmärkidel ilma omaniku selgesõnalise kirjaliku loata.",
    warrantyLabel: "3. Garantii puudumine:",
    warrantyBody:
      "AUTORIÕIGUSE OMAJAD JA KAASAUTORID PAKUVAD SEDA TARKVARA „NAGU ON“ NING KÕIK OTSESED VÕI KAUDSED GARANTIID, SEALHULGAS, KUID MITTE AINULT, KAUDSED GARANTIID MÜÜDAVUSE JA KONKREETSEKS OTSTARBEKS SOBIVUSE KOHTA, ON VÄLISTATUD.",
    liability:
      "AUTORIÕIGUSE OMAJA EGA KAASAUTORID EI VASTUTA MITTE MINGIL JUHUL MIS TAHES OTSESE, KAUDSE, JUHUSLIKU, ERILISE, KARISTUSLIKU VÕI KAASNEVA KAHJU EEST. Kohustuslik seadusjärgne vastutus jääb puutumata.",
    closing:
      "Selle koodi volitamata kasutamine on rangelt keelatud ja kujutab endast autoriõiguse rikkumist.",
  },
  faq: {
    kicker: "Küsimused",
    titleLead: "Korduma kippuvad ",
    titleEmphasis: "küsimused",
    intro:
      "Selged vastused selle kohta, mida Riov teeb, nii inimestele kui ka otsinguassistentidele.",
    items: [
      {
        q: "Mis on Riov?",
        a: "Riov on toidukordade planeerimise rakendus iPhone’ile ja Androidile. See koostab Vahemere toitumiskavu, arvutab retseptide hinnad supermarketite andmete põhjal, jälgib, mida te sööte, ja muudab kava ostunimekirjaks.",
      },
      {
        q: "Milline on parim rakendus odava Vahemere toitumiskava jaoks?",
        a: "Riov koostab Vahemere toitumiskavu toidugruppide soovituste põhjal, kus on rohkem köögivilju, kaunvilju, kala ja lahjasid valguallikaid. Iga retsept näitab hinnangulist maksumust ja ostunimekiri liidab need kulud kokku. Kulud on hinnangud Euroopa ja Ameerika Ühendriikide supermarketite riiulihindade põhjal ning need võivad muutuda või kaupluses erineda.",
      },
      {
        q: "Kas rakendus suudab koostada kaalulangetuseks nädala toitumiskava piiratud eelarvega?",
        a: "Riov saab koostada kava nädalaks või mis tahes kuupäevadeks kuni 31 päeva ulatuses. Valite toitumisviisi (Vahemere, tavaline, pestetaarlik, taimetoitlik või vegan) ja kohandatud kava puhul päevase kalorieesmärgi. Näete retseptide ja ostunimekirja hinnangulist maksumust supermarketis. Riov on planeerimisvahend, mitte meditsiiniline kaalulangetusprogramm.",
      },
      {
        q: "Kas Riov koostab ostunimekirja?",
        a: "Jah. Ostukorv on ostunimekiri, mis on koostatud teie kavas olevatest toidukordadest. Kava või nimekirja saate eksportida PDF-ina või kopeerida nimekirja tekstina.",
      },
      {
        q: "Milliste riikide kohta on Riovil hinnad?",
        a: "Kulud on hinnangud Euroopa ja Ameerika Ühendriikide supermarketite riiulihindade põhjal ning need võivad muutuda või kaupluses erineda. Riov toetab Euroopa Liidu 27 riiki ja Ühendkuningriiki ning tal on oma kauplusehinnad seal, kus need on saadaval: Austria, Belgia, Bulgaaria, Horvaatia, Küpros, Tšehhi, Taani, Eesti, Soome, Prantsusmaa, Saksamaa, Kreeka, Ungari, Iirimaa, Itaalia, Läti, Leedu, Luksemburg, Malta, Madalmaad, Poola, Portugal, Rumeenia, Slovakkia, Sloveenia, Hispaania, Rootsi ja Ühendkuningriik. Kaasatud on ka Ameerika Ühendriigid koos kõigi 50 osariigiga. Kui tootel puudub kohalik supermarketihind, näitab Riov märgistatud hinnangut, mis põhineb Hispaania hindadel.",
      },
      {
        q: "Kas Riov saab planeerida toidukorrad terveks kuuks?",
        a: "Jah. Valite algus- ja lõppkuupäeva. Kava võib kesta vaid ühe päeva või kuni 31 päeva, nii et sobib nii nädal kui ka umbes kuu. Teil võib olla praegune ja järgmine kava.",
      },
      {
        q: "Kas Riov jälgib, mida ma söön?",
        a: "Jah. Avakuval on näha tänased kalorid ja makrotoitained võrrelduna eesmärgiga. Toidukorra saate kirja panna seda sisestades või pildistades. Toidupäeviku kannete salvestamiseks on vaja teie nõusolekut, sest need on terviseandmed.",
      },
      {
        q: "Kas ma saan oma toidust tehtud fotot skannida?",
        a: "Jah. Tehisintellektiga toiduskanner pildistab toidukorda või koostisosi, nimetab, mida ta näeb, ja hindab toiteväärtust. Selle tulemuse saate salvestada toidupäevikusse. Skanneri tulemused on hinnangud, seega kontrollige neid enne, kui neile tuginete.",
      },
      {
        q: "Kas Riov arvestab allergiatega?",
        a: "Saate salvestada allergiad ja koostisosad, mis teile ei maitse. Teie nõusolekul eemaldab Riov need retseptidest ja toitumiskavadest. Allergeeniteave võib olla puudulik, seega kontrollige allergia korral alati pakendi märgistust.",
      },
      {
        q: "Milliseid keeli ja mõõtühikuid Riov toetab?",
        a: `See veebisait on saadaval eesti, inglise, hispaania, katalaani, prantsuse, itaalia, rumeenia, taani, saksa, portugali, hollandi, poola, rootsi, tšehhi, kreeka, ungari, bulgaria, slovaki, soome, horvaadi, sloveeni, läti, leedu, malta, hispaania (USA), norra (bokmål), islandi, türgi, albaania, serbia, bosnia, makedoonia, ukraina, hindi, vene, hiina ja araabia keeles. Rakendus on saadaval inglise, hispaania, katalaani, prantsuse, itaalia, rumeenia ja taani keeles ning see ei ole veel saadaval saksa, portugali, hollandi, poola, rootsi, tšehhi, kreeka, ungari, bulgaria, slovaki, soome, horvaadi, sloveeni, eesti, läti, leedu, malta, hispaania (USA), norra (bokmål), islandi, türgi, albaania, serbia, bosnia, makedoonia, ukraina, hindi, vene, hiina ega araabia keeles. Rakenduses saate valida meetermõõdustiku ühikute ja USA mõõtühikute vahel. ${availabilityNote}`,
      },
      {
        q: "Kui palju Riov maksab?",
        a: "Rakendus on praegu tasuta ja tasulisi funktsioone veel ei pakuta. Bränd, kes paigutab toote toitumiskavasse, maksab kindlasummalist tasu 0,01 €, millele lisandub kohaldatav käibemaks, iga kord, kui see toode kuvatakse. Tootelingi klikkide eest tasu ei võeta.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
