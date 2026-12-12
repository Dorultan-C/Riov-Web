// Machine-drafted marketing copy for review (Finnish — fi). Privacy Policy and Terms bodies are in batches/privacy-fi.md and terms-fi.md.
// Source: Riov-Web 0e99e49 (main, 4 Dec 2026, after #34), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/fi.ts (locale code "fi", htmlLang "fi-FI"). Faithful translation of the EU/US site; same legal meaning as English.
// Register: sinä (2nd person singular) in consumer copy, as usual for Finnish apps and as in the official badges ("Lataa…");
// "me" voice / impersonal wording in investors, brands and license sections.
import type { SiteMessages } from "./en";

const availabilityNote =
  "Riov ei ole tällä hetkellä saatavilla Venäjällä, Kiinassa eikä Intiassa. Valittu kieli muuttaa vain sitä, miten verkkosivusto näytetään. Sovellettavat ehdot (Eurooppa tai Yhdysvallat) määräytyvät sen mukaan, missä todella asut, eivät valitun kielen mukaan.";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | Suunnittele fiksummin. Syö paremmin. Kuluta vähemmän.",
    description:
      "Riov laatii välimerellisiä ateriasuunnitelmia viikoksi tai jopa kuukaudeksi ruokavaliosi ja kaloritavoitteesi mukaan. Kustannukset ovat arvioita, jotka perustuvat supermarkettien hyllyhintoihin Euroopassa ja Yhdysvalloissa, ja ne voivat muuttua tai poiketa myymälän hinnoista.",
  },
  nav: {
    logoAlt: "Riov-logo",
    primary: "Päävalikko",
    getApp: "Lataa sovellus",
    features: "Ominaisuudet",
    about: "Tietoa meistä",
    collaborations: "Yhteistyö",
    investors: "Sijoittajat",
    contact: "Ota yhteyttä",
    forBrands: "Brändeille",
    skip: "Siirry sisältöön",
    darkMode: "Tumma tila",
    openMenu: "Avaa valikko",
    closeMenu: "Sulje valikko",
    searchLanguages: "Hae kieliä",
    noLanguages: "Ei kieliä",
  },
  hero: {
    badge: "Nyt saatavilla iOS:lle ja Androidille",
    line1: "Suunnittele fiksummin.",
    line2: "Syö paremmin.",
    line3: "Kuluta vähemmän.",
    body: "Riov laatii välimerellisen ateriasuunnitelmasi viikoksi tai jopa kuukaudeksi, seuraa syömisiäsi ja kirjoittaa ostoslistan. Kustannukset ovat arvioita, jotka perustuvat supermarkettien hyllyhintoihin Euroopassa ja Yhdysvalloissa, ja ne voivat muuttua tai poiketa myymälän hinnoista.",
    googlePlayAlt: "Lataa se Google Playsta",
    appStoreAlt: "Lataa App Storesta",
    appLanguagesNote:
      "Sovellus on tällä hetkellä saatavilla englanniksi, espanjaksi, katalaaniksi, ranskaksi, italiaksi, romaniaksi ja tanskaksi, mutta ei vielä suomeksi.",
    qrAlt: "Skannaa ja lataa Riov",
    scan: "Skannaa ja lataa",
    mockupAlt: "Riov-sovelluksen käyttöliittymä",
    shotIntake: "Päivän saanti",
    shotRecipes: "Reseptit hintoineen",
    shotPlan: "Viikkosuunnitelma",
    shotsLabel: "Riov-sovelluksen näkymät",
    prevShot: "Edellinen näkymä",
    nextShot: "Seuraava näkymä",
    shots: {
      home: "Päivän saanti",
      planner: "Viikkosuunnittelija",
      basket: "Ostoslista",
      search: "Hae reseptejä",
      recipes: "Reseptit hintoineen",
      recipe: "Resepti",
      generate: "Luo suunnitelma",
      menu: "Tämän viikon ruokalista",
    },
  },
  features: {
    headlineLead: "Kaikki mitä tarvitset ",
    headlineEmphasis: "yhdessä sovelluksessa.",
    intro:
      "Riov korvaa muistiinpanosovelluksesi, kalorilaskurisi ja budjettiseurantasi yhdellä tekoälypohjaisella kokonaisuudella.",
    cook: {
      category: "Kokkaa ja jaa",
      scannerTitle: "Tekoälyruokaskanneri",
      scannerBody:
        "Etkö tiedä, mitä kokkaisit? Skannaa keittiösi raaka-aineet, niin luomme täydellisen aterian juuri siitä, mitä sinulla on.",
      pdfTitle: "Vie suunnitelma ja lista PDF-tiedostona",
      pdfBody:
        "Muuta viikon ateriasuunnitelmasi tai ostoslistasi siistiksi PDF-tiedostoksi ja jaa se puhelimestasi, tai kopioi lista tekstinä ja liitä se WhatsAppiin tai Messengeriin.",
    },
    organize: {
      category: "Fiksu järjestely",
      plannerTitle: "Ateriasuunnittelija ja virtuaalijääkaappi",
      plannerBody:
        "Suunnittele koko viikkosi sekunneissa. Pidä kirjaa virtuaalijääkaappisi sisällöstä ja vähennä ruokahävikkiä huomattavasti.",
      shoppingTitle: "Fiksu ostosjärjestelijä",
      shoppingBody:
        "Ateriasuunnitelmasi luo automaattisesti selkeän ostoslistan, joka on jaoteltu supermarketin osastojen mukaan, jotta säästät aikaa. Reseptien ja listan kustannukset ovat arvioita, jotka perustuvat supermarkettien hyllyhintoihin Euroopassa ja Yhdysvalloissa, ja ne voivat muuttua tai poiketa myymälän hinnoista.",
    },
    health: {
      category: "Terveys, lompakko ja turvallisuus",
      mediterraneanTitle: "Välimerelliset suunnitelmat ja ravitsemus",
      mediterraneanBody:
        "Luo välimerellinen suunnitelma viikoksi tai enintään 31 päiväksi ruoka-ainesryhmien suositusten pohjalta (kasvikset, palkokasvit, kala ja vähärasvaiset proteiinit) ja seuraa samalla päivittäisiä makrojasi. Mukautettu suunnitelma voi noudattaa ruokavaliotyyppiäsi ja päivittäistä kaloritavoitetta.",
      allergyTitle: "Ruokavalio- ja allergiasuodatin",
      allergyBody:
        "Selaa reseptejä turvallisesti. Määritä tarkat ruoka-allergiat (kuten gluteeni tai maitotuotteet) tai luettele raaka-aineet, joista et pidä, niin Riov suodattaa ateriasi automaattisesti. Allergeenitiedot voivat olla puutteellisia, joten tarkista aina pakkausmerkinnät, jos sinulla on allergia.",
    },
  },
  about: {
    imageAlt: "Perhe nauttii terveellisestä ateriasta yhdessä",
    mission: "Missiomme",
    headlineLead: "Ruudun ",
    headlineHighlight: "selaamisesta",
    headlineTail: " ruokapöytään.",
    paragraph1:
      "Uskomme, ettei perheen ruokkimisen pitäisi tuntua toiselta työltä. Nousevat ruokakulut, ateriasuunnittelun stressi ja huono omatunto unohtuneen ruoan poisheittämisestä ovat tehneet päivällisestä turhan monimutkaista.",
    paragraph2:
      "Riov luotiin muuttamaan tämä. Yhdistämällä tekoälypohjaisen reseptiskannerimme käytännöllisiin kodin työkaluihin – kuten virtuaalijääkaappiin ja budjettiseurantaan – autamme sinua hyödyntämään jo olemassa olevat raaka-aineet, löytämään uusia keittiöitä ja tuomaan ilon takaisin keittiöön.",
    quote:
      "Työskenneltyäni 10 vuotta ammattikokkina ja keittiöpäällikkönä huomasin, että kotitalouksilta puuttuivat työkalut, joita alalla käytämme: tarkka raaka-ainekustannusten hallinta, allergeenivaatimusten noudattaminen ja hävikitön logistiikka. Rakensin Riovin tuodakseni tämän ammattimaisen tehokkuuden perheesi keittiöön.",
    attribution: "Cristian Dorultan, perustaja ja pääinsinööri",
    statLanguages: "Kieltä",
    statLive: "Käytössä",
    statBudget: "Budjettiseuranta",
    statMinimal: "Minimaalinen",
    statWaste: "Ruokahävikki",
  },
  investors: {
    kicker: "Tule kumppaniksemme",
    headlineLead: "Sijoittajat ja ",
    headlineHighlight: "yhteistyö",
    intro:
      "Riov on valmiiksi kehitetty, tekoälypohjainen älykäs ateriasuunnittelija, joka yhdistää saumattomasti ruokainspiraation ja keittiössä toteuttamisen. Etsimme strategisia kumppaneita, jotka auttavat meitä kasvamaan.",
    tractionTitle: "Nykyinen pito ja MVP",
    tractionBody:
      "Toisin kuin monet konsultaatiota hakevat alkuvaiheen startupit, Riovin MVP on jo kokonaan koodattu ja toiminnassa.",
    traction1:
      "Rakennettu skaalautuvalle arkkitehtuurille: käyttöliittymä React Nativella ja taustajärjestelmä Firebase/Google Cloud Functions -palveluilla.",
    traction2: "Hyödyntää edistyneitä tekoäly-API-rajapintoja (OpenAI) makroravintoaineiden dynaamiseen laskentaan.",
    traction3:
      "Perustaja, jolla on yli 10 vuoden ammattikokemus kokkina, on suunnitellut arkkitehtuurin, muotoilun ja ohjelmoinnin itsenäisesti.",
    fundingTitle: "Rahoitustavoite",
    fundingBody:
      "Rakennamme rahoitusstrategiaa tukemaan seuraavaa kasvuvaihettamme. Kriittisen aktiivikäyttäjämassan hankkiminen ja raskaasti API-pohjaisen infrastruktuurin laajentaminen edellyttävät strategista pääomaa.",
    fundingDetails: "Rahoitussumman ja kaikki tiedot saat, kun {link}.",
    fundingLink: "pyydät pitch deckimme",
    allocationTitle: "Miten pääoma kohdennetaan:",
    allocation1: "Palvelin- ja API-infrastruktuurin tehokas skaalaaminen.",
    allocation2:
      "Välittömän markkinoille tulostrategian (GTM) toteuttaminen säästäväisen elämäntavan, ateriaprepin ja välimerellisen terveyden yhteisöissä.",
    allocation3:
      "Keskeiset rekrytoinnit, kuten alan asiantuntijat (ravitsemusasiantuntijat ja terveysneuvojat) sekä compliance-vastaava sääntelyn noudattamisen varmistamiseksi.",
    cta: "Pyydä pitch deck",
  },
  collaborations: {
    metaTitle: "Yhteistyö | Riov",
    metaDescription:
      "Mainosta tuotteitasi Riovin ateriasuunnitelmissa ja ostoslistoissa. Brändit maksavat kiinteän 0,01 € tuotteen näyttökertaa kohden, lisäksi sovellettava arvonlisävero. Linkkien klikkauksista ei veloiteta.",
    kicker: "Brändeille",
    headlineLead: "Tuo tuotteesi ",
    headlineHighlight: "suunnitelmaan.",
    pitch:
      "Brändit voivat mainostaa tuotteitaan, jotka on liitetty Riovin raaka-aineisiin. Esimerkiksi paikallinen makkarabrändi näkyy luodussa ateriasuunnitelmassa yleisen ”makkaran” sijaan. Sponsoroidut raaka-aineet näkyvät käyttäjien ostoslistoilla linkin kera tuotteeseen. Jokainen sponsoroitu tuote on merkitty selvästi tekstillä ”Mainos”. Brändeiltä laskutetaan kiinteä 0,01 € tuotteen näyttökertaa kohden, lisäksi sovellettava arvonlisävero, eikä linkkien klikkauksia lasketa tai veloiteta. Ota yhteyttä yhteydenottolomakkeella.",
    cta: "Ryhdy kumppaniksi",
  },
  contact: {
    title: "Ota yhteyttä",
    intro:
      "Onko sinulla kysyttävää sovelluksesta, tarvitsetko tukea tai haluatko tehdä yhteistyötä kanssamme? Lähetä meille viesti, niin tiimimme vastaa sinulle pian.",
    receivedTitle: "Viesti vastaanotettu!",
    receivedBody: "Kiitos yhteydenotosta. Vastaamme sinulle pian.",
    sendAnother: "Lähetä uusi viesti",
    name: "Nimi",
    namePlaceholder: "Matti Meikäläinen",
    email: "Sähköpostiosoite",
    emailPlaceholder: "matti@example.com",
    message: "Viesti",
    messagePlaceholder: "Miten voimme auttaa?",
    sending: "Lähetetään...",
    submit: "Lähetä viesti",
    privacyNote: "Käytämme tietojasi vain vastataksemme sinulle. Lue lisää: {link}.",
    privacyLink: "Tietosuojaseloste",
    captchaConsent:
      "Hyväksyn Google reCAPTCHAn lataamisen. Se voi tallentaa tietoja tälle laitteelle tai lukea niitä siltä, jotta lomake voidaan tarkistaa roskapostin varalta.",
    captchaLoading: "reCAPTCHA latautuu vielä. Yritä hetken kuluttua uudelleen.",
    securityCheckLoading: "Ladataan turvatarkistusta…",
    securityCheckFailed: "Turvatarkistusta ei voitu ladata. Poista mainos- tai komentosarjojen esto käytöstä tällä sivustolla tai lataa sivu uudelleen ja yritä sitten uudelleen.",
    errorRecaptcha: "Turvatarkistus epäonnistui. Lataa sivu uudelleen ja yritä uudelleen.",
    errorRejected: "Tämä pyyntö hylättiin. Lataa sivu uudelleen ja yritä uudelleen.",
    errorRateLimit: "Olet lähettänyt liian monta viestiä. Yritä myöhemmin uudelleen.",
    errorName: "Tarkista nimi ja yritä uudelleen.",
    errorEmail: "Tarkista sähköpostiosoite ja yritä uudelleen.",
    errorMessage: "Tarkista viesti ja yritä uudelleen.",
    errorInvalid: "Jotkin tiedot eivät ole kelvollisia. Tarkista lomake ja yritä uudelleen.",
    errorUnavailable: "Yhteydenottolomake ei ole tilapäisesti käytettävissä. Yritä myöhemmin uudelleen.",
    errorOffline: "Vaikutat olevan offline-tilassa. Tarkista yhteys ja yritä uudelleen.",
    error: "Jokin meni pieleen. Yritä uudelleen.",
  },
  footer: {
    communityTitle: "Liity yhteisöön",
    communityBody:
      "Seuraa meitä, niin saat edullisia reseptivinkkejä, sovelluspäivityksiä ja kurkistuksia kulissien taakse.",
    rights: "Kaikki oikeudet pidätetään.",
    terms: "Käyttöehdot",
    privacy: "Tietosuojaseloste",
    consumerHealth: "Kuluttajan terveystietojen tietosuojaseloste (englanniksi)",
    license: "Lisenssi",
  },
  license: {
    metaTitle: "Ohjelmistolisenssi | Riov",
    metaDescription: "Riov-ohjelmiston suljetun lähdekoodin omistusoikeudellinen lisenssi.",
    title: "Ohjelmistolisenssi",
    copyright: "Copyright © 2026 Riov. Kaikki oikeudet pidätetään.",
    kicker: "Suljetun lähdekoodin omistusoikeudellinen lisenssi",
    ownershipLabel: "1. Omistusoikeus:",
    ownershipBody:
      "Kaikki tämän ohjelmiston lähdekoodi, dokumentaatio, UI/UX-suunnitelmat, algoritmit ja niihin liittyvät tiedostot ovat Riovin yksinomaista omaisuutta.",
    restrictionsLabel: "2. Rajoitukset:",
    restrictionA:
      "Tällaista sisältöä ei saa kopioida, jäljentää, levittää, julkaista, esittää näytteille, esittää, muokata, siitä ei saa tehdä johdannaisteoksia, sitä ei saa välittää eikä millään tavalla hyödyntää, eikä mitään osaa tästä sisällöstä saa levittää missään verkossa, mukaan lukien lähiverkko, myydä tai tarjota myytäväksi tai käyttää minkäänlaisen tietokannan rakentamiseen.",
    restrictionB:
      "Ohjelmistoa ei saa takaisinmallintaa, dekompiloida eikä purkaa, paitsi siltä osin kuin laki pakottavasti sen sallii.",
    restrictionC:
      "Lähdekoodia tai ohjelmistoa ei saa käyttää mihinkään kaupalliseen tarkoitukseen ilman omistajan nimenomaista kirjallista lupaa.",
    warrantyLabel: "3. Ei takuuta:",
    warrantyBody:
      "TEKIJÄNOIKEUDEN HALTIJAT JA AVUSTAJAT TARJOAVAT TÄMÄN OHJELMISTON ”SELLAISENAAN”, JA KAIKKI NIMENOMAISET TAI KONKLUDENTTISET TAKUUT, MUKAAN LUKIEN MUTTA EI NIIHIN RAJOITTUEN KONKLUDENTTISET TAKUUT KAUPATTAVUUDESTA JA SOPIVUUDESTA TIETTYYN TARKOITUKSEEN, SULJETAAN POIS.",
    liability:
      "TEKIJÄNOIKEUDEN HALTIJA TAI AVUSTAJAT EIVÄT OLE MISSÄÄN TAPAUKSESSA VASTUUSSA MISTÄÄN VÄLITTÖMISTÄ, VÄLILLISISTÄ, SATUNNAISISTA, ERITYISISTÄ, RANKAISEVISTA TAI SEURANNAISVAHINGOISTA. Pakottava lakisääteinen vastuu säilyy ennallaan.",
    closing:
      "Tämän koodin luvaton käyttö on ehdottomasti kielletty ja on tekijänoikeuslain rikkomus.",
  },
  faq: {
    kicker: "Kysymykset",
    titleLead: "Usein kysytyt ",
    titleEmphasis: "kysymykset",
    intro:
      "Selkeät vastaukset siihen, mitä Riov tekee, niin ihmisille kuin hakuavustajillekin.",
    items: [
      {
        q: "Mikä Riov on?",
        a: "Riov on ateriasuunnittelusovellus iPhonelle ja Androidille. Se laatii välimerellisiä ateriasuunnitelmia, hinnoittelee reseptit supermarkettien hintatietojen perusteella, seuraa syömisiäsi ja muuttaa suunnitelman ostoslistaksi.",
      },
      {
        q: "Mikä on paras sovellus edulliseen välimerelliseen ateriasuunnitelmaan?",
        a: "Riov laatii välimerellisiä suunnitelmia ruoka-ainesryhmien suositusten pohjalta, ja niissä on enemmän kasviksia, palkokasveja, kalaa ja vähärasvaisia proteiineja. Jokaisessa reseptissä näkyy arvioitu hinta, ja ostoslista laskee nämä kustannukset yhteen. Kustannukset ovat arvioita, jotka perustuvat supermarkettien hyllyhintoihin Euroopassa ja Yhdysvalloissa, ja ne voivat muuttua tai poiketa myymälän hinnoista.",
      },
      {
        q: "Voiko sovellus laatia budjettiin sopivan viikon ateriasuunnitelman laihdutukseen?",
        a: "Riov voi laatia suunnitelman viikoksi tai mille tahansa ajanjaksolle, joka on enintään 31 päivää. Valitset ruokavaliotyypin (välimerellinen, tavallinen, pescetaristinen, kasvis tai vegaaninen) ja mukautetussa suunnitelmassa päivittäisen kaloritavoitteen. Näet reseptien ja ostoslistan arvioidun hinnan supermarketissa. Riov on suunnittelutyökalu, ei lääketieteellinen laihdutusohjelma.",
      },
      {
        q: "Tekeekö Riov ostoslistan?",
        a: "Kyllä. Ostoskori on ostoslista, joka kootaan suunnitelmasi aterioista. Voit viedä suunnitelman tai listan PDF-tiedostona tai kopioida listan tekstinä.",
      },
      {
        q: "Mistä maista Riovilla on hintoja?",
        a: "Kustannukset ovat arvioita, jotka perustuvat supermarkettien hyllyhintoihin Euroopassa ja Yhdysvalloissa, ja ne voivat muuttua tai poiketa myymälän hinnoista. Riov tukee Euroopan unionin 27 maata ja Yhdistynyttä kuningaskuntaa, ja sillä on omat kauppahinnat siellä, missä niitä on saatavilla: Itävalta, Belgia, Bulgaria, Kroatia, Kypros, Tšekki, Tanska, Viro, Suomi, Ranska, Saksa, Kreikka, Unkari, Irlanti, Italia, Latvia, Liettua, Luxemburg, Malta, Alankomaat, Puola, Portugali, Romania, Slovakia, Slovenia, Espanja, Ruotsi ja Yhdistynyt kuningaskunta. Mukana ovat myös Yhdysvallat, mukaan lukien sen 50 osavaltiota. Kun tuotteelle ei ole paikallista supermarkettihintaa, Riov näyttää merkityn arvion, joka perustuu Espanjan hintoihin.",
      },
      {
        q: "Voiko Riov suunnitella koko kuukauden ateriat?",
        a: "Kyllä. Valitset alkamis- ja päättymispäivän. Suunnitelma voi olla vain yhden päivän tai jopa 31 päivän mittainen, joten sekä viikko että noin kuukausi onnistuvat. Voit pitää voimassa nykyisen ja seuraavan suunnitelman.",
      },
      {
        q: "Seuraako Riov syömisiäni?",
        a: "Kyllä. Aloitusnäytössä näkyvät päivän kalorit ja makrot tavoitteeseen verrattuna. Voit kirjata aterian syöttämällä sen tai ottamalla siitä kuvan. Päiväkirjamerkintöjen tallentaminen edellyttää suostumustasi, koska kyse on terveystiedoista.",
      },
      {
        q: "Voinko skannata kuvan ruoastani?",
        a: "Kyllä. Tekoälyruokaskanneri ottaa kuvan ateriasta tai raaka-aineista, nimeää näkemänsä ja arvioi ravintoarvot. Voit tallentaa tuloksen päiväkirjaasi. Skannerin tulokset ovat arvioita, joten tarkista ne ennen kuin luotat niihin.",
      },
      {
        q: "Ottaako Riov allergiat huomioon?",
        a: "Voit tallentaa allergiat ja raaka-aineet, joista et pidä. Suostumuksellasi Riov suodattaa ne pois resepteistä ja ateriasuunnitelmista. Allergeenitiedot voivat olla puutteellisia, joten tarkista aina pakkausmerkinnät, jos sinulla on allergia.",
      },
      {
        q: "Mitä kieliä ja yksiköitä Riov tukee?",
        a: `Tämä verkkosivusto on saatavilla suomeksi, englanniksi, espanjaksi, katalaaniksi, ranskaksi, italiaksi, romaniaksi, tanskaksi, saksaksi, portugaliksi, hollanniksi, puolaksi, ruotsiksi, tšekiksi, kreikaksi, unkariksi, bulgariaksi, slovakiksi, kroatiaksi, sloveniaksi, viroksi, latviaksi, liettuaksi, maltaksi, espanjaksi (Yhdysvallat), norjaksi (bokmål), islanniksi, turkiksi, albaniaksi, serbiaksi, bosniaksi, makedoniaksi, ukrainaksi, hindiksi, venäjäksi, kiinaksi ja arabiaksi. Sovellus on saatavilla englanniksi, espanjaksi, katalaaniksi, ranskaksi, italiaksi, romaniaksi ja tanskaksi, mutta ei vielä saksaksi, portugaliksi, hollanniksi, puolaksi, ruotsiksi, tšekiksi, kreikaksi, unkariksi, bulgariaksi, slovakiksi, suomeksi, kroatiaksi, sloveniaksi, viroksi, latviaksi, liettuaksi, maltaksi, espanjaksi (Yhdysvallat), norjaksi (bokmål), islanniksi, turkiksi, albaniaksi, serbiaksi, bosniaksi, makedoniaksi, ukrainaksi, hindiksi, venäjäksi, kiinaksi eikä arabiaksi. Sovelluksessa voit vaihtaa metristen yksiköiden ja yhdysvaltalaisten mittayksiköiden välillä. ${availabilityNote}`,
      },
      {
        q: "Paljonko Riov maksaa?",
        a: "Sovellus on tällä hetkellä ilmainen, eikä maksullisia ominaisuuksia vielä tarjota. Brändi, joka sijoittaa tuotteen ateriasuunnitelmaan, maksaa kiinteän 0,01 € sekä sovellettavan arvonlisäveron aina, kun kyseinen tuote näytetään. Tuotelinkin klikkauksista ei veloiteta.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
