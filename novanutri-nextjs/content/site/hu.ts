// Machine-drafted marketing copy for review (Hungarian — hu). Privacy Policy and Terms bodies are in batches/privacy-hu.md and terms-hu.md.
// Source: Riov-Web 0e99e49 (main, 4 Dec 2026, after #34), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/hu.ts (locale code "hu", htmlLang "hu-HU"). Faithful translation of the EU/US site; same legal meaning as English.
// Register: polite Ön forms (mostly via the verb) and impersonal headings. Google's official badge text is informal and kept as-is.
import type { SiteMessages } from "./en";

const availabilityNote =
  "A Riov jelenleg nem érhető el Oroszországban, Kínában és Indiában. A kiválasztott nyelv csak azt változtatja meg, hogyan jelenik meg a weboldal. Az európai vagy az egyesült államokbeli feltételek érvényesek attól függően, hogy Ön ténylegesen hol él, nem pedig a kiválasztott nyelv alapján.";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | Okosabb tervezés. Jobb étkezés. Kevesebb kiadás.",
    description:
      "A Riov egy hétre vagy akár egy hónapra szóló mediterrán étrendterveket készít az Ön étrendje és kalóriacélja alapján. A költségek európai és egyesült államokbeli szupermarketek polcárain alapuló becslések, és változhatnak, illetve eltérhetnek az üzletben.",
  },
  nav: {
    logoAlt: "Riov logó",
    primary: "Fő navigáció",
    getApp: "Az alkalmazás letöltése",
    features: "Funkciók",
    about: "Rólunk",
    collaborations: "Együttműködések",
    investors: "Befektetők",
    contact: "Kapcsolat",
    forBrands: "Márkáknak",
    skip: "Ugrás a tartalomra",
    darkMode: "Sötét mód",
    openMenu: "Menü megnyitása",
    closeMenu: "Menü bezárása",
    searchLanguages: "Nyelvek keresése",
    noLanguages: "Nincs ilyen nyelv",
  },
  hero: {
    badge: "Már elérhető iOS-en és Androidon",
    line1: "Okosabb tervezés.",
    line2: "Jobb étkezés.",
    line3: "Kevesebb kiadás.",
    body: "A Riov egy hétre vagy akár egy hónapra elkészíti az Ön mediterrán étrendtervét, nyomon követi, mit eszik, és megírja a bevásárlólistát. A költségek európai és egyesült államokbeli szupermarketek polcárain alapuló becslések, és változhatnak, illetve eltérhetnek az üzletben.",
    googlePlayAlt: "Szerezd be: Google Play",
    appStoreAlt: "Letölthető az App Store-ból",
    appLanguagesNote:
      "Az alkalmazás jelenleg angol, spanyol, katalán, francia, olasz, román és dán nyelven érhető el, magyarul még nem.",
    qrAlt: "Szkennelje be a Riov letöltéséhez",
    scan: "Szkennelje be a letöltéshez",
    mockupAlt: "A Riov alkalmazás felülete",
    shotIntake: "Mai bevitel",
    shotRecipes: "Receptek árakkal",
    shotPlan: "A heti terv",
    shotsLabel: "A Riov alkalmazás képernyői",
    prevShot: "Előző képernyő",
    nextShot: "Következő képernyő",
    shots: {
      home: "Mai bevitel",
      planner: "Heti tervező",
      basket: "Bevásárlólista",
      search: "Receptek keresése",
      recipes: "Receptek árakkal",
      recipe: "Egy recept",
      generate: "Terv készítése",
      menu: "A heti menü",
    },
  },
  features: {
    headlineLead: "Minden, amire szüksége van, ",
    headlineEmphasis: "egyetlen alkalmazásban.",
    intro:
      "A Riov egyetlen, MI-alapú ökoszisztémával váltja ki a jegyzetalkalmazást, a kalóriaszámlálót és a költségkövetőt.",
    cook: {
      category: "Főzés és megosztás",
      scannerTitle: "MI-ételszkenner",
      scannerBody:
        "Nem tudja, mit főzzön? Szkennelje be a konyhájában lévő hozzávalókat, és mi pontosan abból állítjuk össze a tökéletes ételt, ami otthon van.",
      pdfTitle: "Terv és lista exportálása PDF-ként",
      pdfBody:
        "Alakítsa heti étrendtervét vagy bevásárlólistáját áttekinthető PDF-fájllá, és ossza meg a telefonjáról, vagy másolja ki a listát szövegként, hogy beillessze a WhatsAppba vagy a Messengerbe.",
    },
    organize: {
      category: "Okos szervezés",
      plannerTitle: "Étkezéstervező és virtuális hűtő",
      plannerBody:
        "Tervezze meg az egész hetét másodpercek alatt. Kövesse nyomon, mi van a virtuális hűtőjében, hogy jelentősen csökkentse az élelmiszer-pazarlást.",
      shoppingTitle: "Okos bevásárlásszervező",
      shoppingBody:
        "Az étrendtervből automatikusan jól rendezett bevásárlólista készül, szupermarket-részlegek szerint csoportosítva, hogy időt takarítson meg. A receptek és a listák költségei európai és egyesült államokbeli szupermarketek polcárain alapuló becslések, és változhatnak, illetve eltérhetnek az üzletben.",
    },
    health: {
      category: "Egészség, pénztárca és biztonság",
      mediterraneanTitle: "Mediterrán tervek és táplálkozás",
      mediterraneanBody:
        "Készítsen egy hétre vagy akár 31 napra szóló mediterrán tervet élelmiszercsoport-ajánlások alapján (zöldségek, hüvelyesek, hal és sovány fehérjék), miközben nyomon követi napi makróit. Az egyéni terv igazodhat az Ön étrendtípusához és napi kalóriacéljához.",
      allergyTitle: "Étrend- és allergiaszűrő",
      allergyBody:
        "Böngésszen biztonságosan a receptek között. Adja meg szigorú ételallergiáit (például glutén vagy tejtermékek), vagy sorolja fel a nem kedvelt hozzávalókat, és a Riov automatikusan kiszűri őket az ételeiből. Az allergénekre vonatkozó információk hiányosak lehetnek, ezért allergia esetén mindig ellenőrizze a címkét.",
    },
  },
  about: {
    imageAlt: "Egészséges ételt közösen fogyasztó család",
    mission: "Küldetésünk",
    headlineLead: "A ",
    headlineHighlight: "görgetéstől",
    headlineTail: " a tálalásig.",
    paragraph1:
      "Úgy gondoljuk, hogy a család étkeztetése nem lehet második munkahely. Az emelkedő élelmiszerárak, az étkezéstervezés stressze és az elfelejtett, kidobott étel miatti bűntudat között a vacsoraidő szükségtelenül bonyolulttá vált.",
    paragraph2:
      "A Riov azért jött létre, hogy ezen változtasson. MI-alapú receptszkennerünket gyakorlati háztartási eszközökkel – például a virtuális hűtővel és a költségkövetéssel – ötvözve segítünk a lehető legjobban kihasználni a már meglévő hozzávalókat, új konyhákat felfedezni, és visszahozni az örömöt a konyhába.",
    quote:
      "Miután 10 évig dolgoztam hivatásos séfként és konyhavezetőként, rájöttem, hogy a háztartásokból hiányoznak azok az eszközök, amelyeket mi a szakmában használunk: szigorú élelmiszerköltség-kontroll, az allergénszabályok betartása és hulladékmentes logisztika. Azért építettem a Riovot, hogy ezt a professzionális hatékonyságot elvigyem az Ön családi konyhájába.",
    attribution: "Cristian Dorultan, alapító és vezető mérnök",
    statLanguages: "Nyelvek",
    statLive: "Live",
    statBudget: "Költségkövetés",
    statMinimal: "Minimális",
    statWaste: "Élelmiszer-pazarlás",
  },
  investors: {
    kicker: "Legyen a partnerünk",
    headlineLead: "Befektetők és ",
    headlineHighlight: "együttműködések",
    intro:
      "A Riov egy teljesen kifejlesztett, MI-alapú okos étkezéstervező, amely zökkenőmentesen hidalja át a szakadékot a kulináris inspiráció és a konyhai megvalósítás között. Stratégiai partnereket keresünk a növekedéshez.",
    tractionTitle: "Jelenlegi eredmények és MVP",
    tractionBody:
      "Sok, tanácsadást kereső korai fázisú startuppal ellentétben a Riov MVP-je már teljesen le van programozva és működik.",
    traction1:
      "Skálázható architektúrára épül: a frontendhez React Native, a backendhez Firebase/Google Cloud Functions.",
    traction2: "Fejlett MI-API-kat (OpenAI) integrál a makrotápanyagok dinamikus kiszámításához.",
    traction3:
      "Egy több mint 10 év hivatásos séftapasztalattal rendelkező alapító önállóan tervezte meg, alakította ki és programozta.",
    fundingTitle: "A finanszírozási cél",
    fundingBody:
      "Finanszírozási stratégiát dolgozunk ki a növekedés következő szakaszának támogatására. Az aktív felhasználók kritikus tömegének megszerzéséhez és egy API-intenzív infrastruktúra bővítéséhez stratégiai tőkére van szükség.",
    fundingDetails: "A finanszírozás összegéért és a részletekért {link}.",
    fundingLink: "kérje el pitch deckünket",
    allocationTitle: "A tőke felhasználása:",
    allocation1: "A szerver- és API-infrastruktúra hatékony skálázása.",
    allocation2:
      "Azonnali piacra lépési (GTM) stratégiánk végrehajtása, amely a takarékos életmódra, az előre főzésre (meal prep) és a mediterrán egészségközösségekre összpontosít.",
    allocation3:
      "Kulcsfontosságú munkatársak felvétele, köztük szakértőké, például táplálkozási szakembereké, egészségügyi tanácsadóké és egy megfelelőségi felelősé a szabályozási követelmények betartásához.",
    cta: "Pitch deck kérése",
  },
  collaborations: {
    metaTitle: "Együttműködések | Riov",
    metaDescription:
      "Népszerűsítse termékeit a Riov étrendterveiben és bevásárlólistáin. A márkák termékenként, megjelenésenként egységesen 0,01 €-t fizetnek, plusz a mindenkori áfát. A linkekre leadott kattintásokért nem számítunk fel díjat.",
    kicker: "Márkáknak",
    headlineLead: "Kerüljenek termékei ",
    headlineHighlight: "a tervbe.",
    pitch:
      "A márkák a Riov hozzávalóihoz kapcsolt termékeiket népszerűsíthetik. Egy helyi kolbászmárka például egy általános „kolbász” helyett jelenik meg egy elkészített étrendtervben. A szponzorált hozzávalók egy termékre mutató linkkel jelennek meg a felhasználók bevásárlólistáin. Minden szponzorált tétel egyértelmű „Hirdetés” jelölést kap. A márkák termékenként, megjelenésenként egységesen 0,01 € díjat fizetnek, plusz a mindenkori áfát, a linkekre leadott kattintásokat pedig nem számoljuk és nem számlázzuk. Vegye fel velünk a kapcsolatot a kapcsolatfelvételi űrlapon.",
    cta: "Legyen partnerünk",
  },
  contact: {
    title: "Vegye fel velünk a kapcsolatot",
    intro:
      "Kérdése van az alkalmazással kapcsolatban, támogatásra van szüksége, vagy együttműködne velünk? Küldjön üzenetet, és csapatunk hamarosan válaszol.",
    receivedTitle: "Üzenet megérkezett!",
    receivedBody: "Köszönjük, hogy írt nekünk. Hamarosan válaszolunk.",
    sendAnother: "Újabb üzenet küldése",
    name: "Név",
    namePlaceholder: "Kovács János",
    email: "E-mail-cím",
    emailPlaceholder: "kovacs.janos@example.com",
    message: "Üzenet",
    messagePlaceholder: "Miben segíthetünk?",
    sending: "Küldés...",
    submit: "Üzenet küldése",
    privacyNote: "Adatait csak arra használjuk, hogy válaszoljunk Önnek. További információ: {link}.",
    privacyLink: "Adatvédelmi tájékoztató",
    captchaConsent:
      "Hozzájárulok a Google reCAPTCHA betöltéséhez, amely információkat tárolhat ezen az eszközön vagy olvashat ki róla, hogy az űrlapot ellenőrizni lehessen kéretlen üzenetek (spam) szempontjából.",
    captchaLoading: "A reCAPTCHA még töltődik. Kérjük, próbálja újra egy pillanat múlva.",
    securityCheckLoading: "Biztonsági ellenőrzés betöltése…",
    securityCheckFailed: "A biztonsági ellenőrzés nem töltődött be. Kapcsolja ki a hirdetés- vagy szkriptblokkolót ezen az oldalon, vagy töltse újra az oldalt, majd próbálja újra.",
    errorRecaptcha: "A biztonsági ellenőrzés nem sikerült. Töltse újra az oldalt, majd próbálja újra.",
    errorRejected: "Ezt a kérést elutasítottuk. Töltse újra az oldalt, majd próbálja újra.",
    errorRateLimit: "Túl sok üzenetet küldött. Kérjük, próbálja újra később.",
    errorName: "Ellenőrizze a nevet, majd próbálja újra.",
    errorEmail: "Ellenőrizze az e-mail-címet, majd próbálja újra.",
    errorMessage: "Ellenőrizze az üzenetet, majd próbálja újra.",
    errorInvalid: "Néhány adat érvénytelen. Ellenőrizze az űrlapot, majd próbálja újra.",
    errorUnavailable: "A kapcsolatfelvételi űrlap átmenetileg nem érhető el. Kérjük, próbálja újra később.",
    errorOffline: "Úgy tűnik, nincs kapcsolat. Ellenőrizze a kapcsolatot, majd próbálja újra.",
    error: "Hiba történt. Kérjük, próbálja újra.",
  },
  footer: {
    communityTitle: "Csatlakozzon a közösséghez",
    communityBody:
      "Kövessen minket pénztárcabarát receptötletekért, alkalmazásfrissítésekért és a fejlesztés kulisszatitkaiért.",
    rights: "Minden jog fenntartva.",
    terms: "Általános Szerződési Feltételek",
    privacy: "Adatvédelmi tájékoztató",
    consumerHealth: "Fogyasztói egészségügyi adatok adatvédelmi tájékoztatója (angolul)",
    license: "Licenc",
  },
  license: {
    metaTitle: "Szoftverlicenc | Riov",
    metaDescription: "A Riov szoftver védett, zárt forráskódú licence.",
    title: "Szoftverlicenc",
    copyright: "Copyright © 2026 Riov. Minden jog fenntartva.",
    kicker: "Védett, zárt forráskódú licenc",
    ownershipLabel: "1. Tulajdonjog:",
    ownershipBody:
      "A szoftver teljes forráskódja, dokumentációja, UI/UX-tervei, algoritmusai és a hozzá tartozó fájlok a Riov kizárólagos tulajdonát képezik.",
    restrictionsLabel: "2. Korlátozások:",
    restrictionA:
      "Tilos az ilyen tartalmat másolni, sokszorosítani, terjeszteni, közzétenni, megjeleníteni, előadni, módosítani, abból származékos művet létrehozni, továbbítani vagy bármilyen módon hasznosítani; tilos továbbá e tartalom bármely részét bármely hálózaton, ideértve a helyi hálózatot is, terjeszteni, eladni vagy eladásra kínálni, illetve az ilyen tartalmat bármilyen adatbázis létrehozására felhasználni.",
    restrictionB:
      "Tilos a szoftvert visszafejteni, dekompilálni vagy disassemblálni, kivéve, ha ezt jogszabály kötelezően lehetővé teszi.",
    restrictionC:
      "Tilos a forráskódot vagy a szoftvert bármilyen kereskedelmi célra felhasználni a tulajdonos kifejezett, írásos engedélye nélkül.",
    warrantyLabel: "3. Szavatosság kizárása:",
    warrantyBody:
      "EZT A SZOFTVERT A SZERZŐI JOG JOGOSULTJAI ÉS KÖZREMŰKÖDŐI „ADOTT ÁLLAPOTÁBAN” BOCSÁTJÁK RENDELKEZÉSRE, ÉS KIZÁRNAK MINDEN KIFEJEZETT VAGY HALLGATÓLAGOS SZAVATOSSÁGOT, IDEÉRTVE TÖBBEK KÖZÖTT A FORGALMAZHATÓSÁGRA ÉS AZ ADOTT CÉLRA VALÓ ALKALMASSÁGRA VONATKOZÓ HALLGATÓLAGOS SZAVATOSSÁGOT IS.",
    liability:
      "A SZERZŐI JOG JOGOSULTJA VAGY A KÖZREMŰKÖDŐK SEMMILYEN ESETBEN SEM FELELNEK SEMMILYEN KÖZVETLEN, KÖZVETETT, ESETI, KÜLÖNLEGES, PÉLDAÉRTÉKŰ VAGY KÖVETKEZMÉNYES KÁRÉRT. A kötelező törvényi felelősség ettől érintetlen marad.",
    closing:
      "Ennek a kódnak a jogosulatlan felhasználása szigorúan tilos, és a szerzői jog megsértésének minősül.",
  },
  faq: {
    kicker: "Kérdések",
    titleLead: "Gyakori ",
    titleEmphasis: "kérdések",
    intro:
      "Egyszerű válaszok arról, mit csinál a Riov – embereknek és keresőasszisztenseknek.",
    items: [
      {
        q: "Mi az a Riov?",
        a: "A Riov egy étkezéstervező alkalmazás iPhone-ra és Androidra. Mediterrán étrendterveket készít, szupermarketadatok alapján árazza be a recepteket, nyomon követi, mit eszik, és a tervből bevásárlólistát készít.",
      },
      {
        q: "Melyik a legjobb alkalmazás egy olcsó mediterrán étrendtervhez?",
        a: "A Riov élelmiszercsoport-ajánlások alapján készít mediterrán terveket, több zöldséggel, hüvelyessel, hallal és sovány fehérjével. Minden recept becsült költséget mutat, a bevásárlólista pedig összeadja ezeket a költségeket. A költségek európai és egyesült államokbeli szupermarketek polcárain alapuló becslések, és változhatnak, illetve eltérhetnek az üzletben.",
      },
      {
        q: "Tud egy alkalmazás pénztárcabarát heti étrendtervet készíteni fogyáshoz?",
        a: "A Riov egy hétre vagy bármely, legfeljebb 31 napos időszakra tud tervet készíteni. Ön választ étrendtípust (mediterrán, általános, peszkatáriánus, vegetáriánus vagy vegán), egyéni terv esetén pedig napi kalóriacélt. Látja a receptek és a bevásárlólista becsült szupermarketköltségét. A Riov tervezőeszköz, nem orvosi fogyókúraprogram.",
      },
      {
        q: "Készít a Riov bevásárlólistát?",
        a: "Igen. A Kosár egy bevásárlólista, amely a tervében szereplő ételekből készül. A tervet vagy a listát exportálhatja PDF-ként, vagy kimásolhatja a listát szövegként.",
      },
      {
        q: "Mely országokra vannak árai a Riovnak?",
        a: "A költségek európai és egyesült államokbeli szupermarketek polcárain alapuló becslések, és változhatnak, illetve eltérhetnek az üzletben. A Riov támogatja az Európai Unió 27 országát és az Egyesült Királyságot, ahol elérhetők, saját bolti árakkal: Ausztria, Belgium, Bulgária, Horvátország, Ciprus, Csehország, Dánia, Észtország, Finnország, Franciaország, Németország, Görögország, Magyarország, Írország, Olaszország, Lettország, Litvánia, Luxemburg, Málta, Hollandia, Lengyelország, Portugália, Románia, Szlovákia, Szlovénia, Spanyolország, Svédország és az Egyesült Királyság. Az Egyesült Államok is szerepel, mind az 50 államával együtt. Ha egy terméknek nincs helyi szupermarketára, a Riov spanyol árak alapján készült, megjelölt becslést mutat.",
      },
      {
        q: "Meg tudja tervezni a Riov egy egész hónap étkezéseit?",
        a: "Igen. Ön választja ki a kezdő és a záró dátumot. Egy terv lehet akár egynapos, de akár 31 napos is, így egy hét és nagyjából egy hónap is működik. Megtarthat egy aktuális és egy következő tervet.",
      },
      {
        q: "Nyomon követi a Riov, mit eszem?",
        a: "Igen. A kezdőképernyő a mai kalóriákat és makrókat mutatja egy célhoz viszonyítva. Egy étkezést beírással vagy lefényképezéssel rögzíthet. A naplóbejegyzések mentéséhez az Ön hozzájárulása szükséges, mert ezek egészségügyi adatok.",
      },
      {
        q: "Beszkennelhetek egy fotót az ételemről?",
        a: "Igen. Az MI-ételszkenner lefényképez egy ételt vagy hozzávalókat, megnevezi, amit lát, és megbecsüli a tápértéket. Az eredményt elmentheti a naplójába. A szkenner eredményei becslések, ezért ellenőrizze őket, mielőtt hagyatkozna rájuk.",
      },
      {
        q: "Kezeli a Riov az allergiákat?",
        a: "Elmentheti allergiáit és a nem kedvelt hozzávalókat. Az Ön hozzájárulásával a Riov kiszűri ezeket a receptekből és az étrendtervekből. Az allergénekre vonatkozó információk hiányosak lehetnek, ezért allergia esetén mindig ellenőrizze a címkét.",
      },
      {
        q: "Milyen nyelveket és mértékegységeket támogat a Riov?",
        a: `Ez a weboldal magyar, angol, spanyol, katalán, francia, olasz, román, dán, német, portugál, holland, lengyel, svéd, cseh, görög, bolgár, szlovák, finn, horvát, szlovén, észt, lett, litván, máltai, spanyol (USA), norvég (bokmål), izlandi, török, albán, szerb, bosnyák, macedón, ukrán, hindi, orosz, kínai és arab nyelven érhető el. Az alkalmazás angol, spanyol, katalán, francia, olasz, román és dán nyelven érhető el, német, portugál, holland, lengyel, svéd, cseh, görög, magyar, bolgár, szlovák, finn, horvát, szlovén, észt, lett, litván, máltai, spanyol (USA), norvég (bokmål), izlandi, török, albán, szerb, bosnyák, macedón, ukrán, hindi, orosz, kínai és arab nyelven pedig még nem. Az alkalmazásban válthat a metrikus és az amerikai mértékegységek között. ${availabilityNote}`,
      },
      {
        q: "Mennyibe kerül a Riov?",
        a: "Az alkalmazás jelenleg ingyenes, fizetős funkciókat még nem kínálunk. Az a márka, amely egy terméket elhelyez egy étrendtervben, minden alkalommal, amikor a tétel megjelenik, egységesen 0,01 €-t fizet, plusz a mindenkori áfát. A termékre mutató linkre leadott kattintásokért nem számítunk fel díjat.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
