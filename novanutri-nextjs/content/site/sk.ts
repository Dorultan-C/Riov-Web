// Machine-drafted marketing copy for review (Slovak — sk). Privacy Policy and Terms bodies are in batches/privacy-sk.md and terms-sk.md.
// Source: Riov-Web 0e99e49 (main, 4 Dec 2026, after #34), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/sk.ts (locale code "sk", htmlLang "sk-SK"). Faithful translation of the EU/US site; same legal meaning as English.
// Register: formal vy (lower case) throughout, impersonal headings.
import type { SiteMessages } from "./en";

const availabilityNote =
  "Riov momentálne nie je dostupný v Rusku, Číne ani Indii. Zvolený jazyk mení iba spôsob zobrazenia webovej stránky. Platia podmienky pre Európu alebo pre Spojené štáty podľa toho, kde skutočne žijete, nie podľa zvoleného jazyka.";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | Plánujte múdrejšie. Jedzte lepšie. Míňajte menej.",
    description:
      "Riov zostavuje stredomorské jedálničky na týždeň alebo až na mesiac podľa vašej stravy a kalorického cieľa. Náklady sú odhady podľa cien v regáloch supermarketov v Európe a v Spojených štátoch a môžu sa zmeniť alebo sa v predajni líšiť.",
  },
  nav: {
    logoAlt: "Logo Riov",
    primary: "Hlavná navigácia",
    getApp: "Stiahnuť aplikáciu",
    features: "Funkcie",
    about: "O nás",
    collaborations: "Spolupráca",
    investors: "Investori",
    contact: "Kontakt",
    forBrands: "Pre značky",
    skip: "Preskočiť na obsah",
    darkMode: "Tmavý režim",
    openMenu: "Otvoriť ponuku",
    closeMenu: "Zavrieť ponuku",
    searchLanguages: "Hľadať jazyky",
    noLanguages: "Žiadne jazyky",
  },
  hero: {
    badge: "Už dostupné pre iOS a Android",
    line1: "Plánujte múdrejšie.",
    line2: "Jedzte lepšie.",
    line3: "Míňajte menej.",
    body: "Riov vám zostaví stredomorský jedálniček na týždeň alebo až na mesiac, sleduje, čo jete, a napíše nákupný zoznam. Náklady sú odhady podľa cien v regáloch supermarketov v Európe a v Spojených štátoch a môžu sa zmeniť alebo sa v predajni líšiť.",
    googlePlayAlt: "Získajte to na Google Play",
    appStoreAlt: "Stiahnuť na App Store",
    appLanguagesNote:
      "Aplikácia je momentálne dostupná v angličtine, španielčine, katalánčine, francúzštine, taliančine, rumunčine a dánčine, zatiaľ však nie v slovenčine.",
    qrAlt: "Naskenujte a stiahnite si Riov",
    scan: "Naskenujte a stiahnite",
    mockupAlt: "Rozhranie aplikácie Riov",
    shotIntake: "Dnešný príjem",
    shotRecipes: "Recepty s cenami",
    shotPlan: "Týždenný plán",
    shotsLabel: "Obrazovky aplikácie Riov",
    prevShot: "Predchádzajúca obrazovka",
    nextShot: "Ďalšia obrazovka",
    shots: {
      home: "Dnešný príjem",
      planner: "Týždenný plánovač",
      basket: "Nákupný zoznam",
      search: "Hľadať recepty",
      recipes: "Recepty s cenami",
      recipe: "Recept",
      generate: "Vytvoriť plán",
      menu: "Menu na tento týždeň",
    },
  },
  features: {
    headlineLead: "Všetko, čo potrebujete, v ",
    headlineEmphasis: "jednej aplikácii.",
    intro:
      "Riov nahradí vašu aplikáciu na poznámky, počítadlo kalórií aj sledovanie rozpočtu jediným ekosystémom založeným na AI.",
    cook: {
      category: "Varte a zdieľajte",
      scannerTitle: "AI skener jedla",
      scannerBody:
        "Neviete, čo uvariť? Naskenujte suroviny vo svojej kuchyni a my vytvoríme dokonalé jedlo presne z toho, čo máte.",
      pdfTitle: "Export plánu a zoznamu do PDF",
      pdfBody:
        "Premeňte svoj týždenný jedálniček alebo nákupný zoznam na prehľadné PDF a zdieľajte ho z telefónu, alebo skopírujte zoznam ako text a vložte ho do WhatsAppu alebo Messengera.",
    },
    organize: {
      category: "Inteligentná organizácia",
      plannerTitle: "Plánovač jedál a virtuálna chladnička",
      plannerBody:
        "Naplánujte si celý týždeň za pár sekúnd. Sledujte, čo máte vo virtuálnej chladničke, a výrazne obmedzte plytvanie jedlom.",
      shoppingTitle: "Inteligentný organizér nákupov",
      shoppingBody:
        "Z vášho jedálnička sa automaticky vytvorí prehľadne usporiadaný nákupný zoznam, rozdelený podľa oddelení supermarketu, aby ste ušetrili čas. Náklady na recepty a zoznamy sú odhady podľa cien v regáloch supermarketov v Európe a v Spojených štátoch a môžu sa zmeniť alebo sa v predajni líšiť.",
    },
    health: {
      category: "Zdravie, peňaženka a bezpečnosť",
      mediterraneanTitle: "Stredomorské plány a výživa",
      mediterraneanBody:
        "Vytvorte si stredomorský plán na týždeň alebo až na 31 dní podľa odporúčaní pre skupiny potravín (zelenina, strukoviny, ryby a chudé bielkoviny) a pritom sledujte svoje denné makrá. Vlastný plán môže zohľadniť váš typ stravy a denný kalorický cieľ.",
      allergyTitle: "Filter stravy a alergií",
      allergyBody:
        "Prechádzajte recepty bezpečne. Nastavte prísne potravinové alergie (napríklad lepok alebo mliečne výrobky) alebo uveďte suroviny, ktoré nemáte radi, a Riov ich automaticky vyfiltruje z vašich jedál. Informácie o alergénoch môžu byť neúplné, preto pri alergii vždy skontrolujte etiketu.",
    },
  },
  about: {
    imageAlt: "Rodina, ktorá si spoločne vychutnáva zdravé jedlo",
    mission: "Naše poslanie",
    headlineLead: "Od ",
    headlineHighlight: "scrollovania",
    headlineTail: " k servírovaniu.",
    paragraph1:
      "Veríme, že nasýtiť rodinu by nemalo byť ako druhá práca. Medzi rastúcimi cenami potravín, stresom z plánovania jedál a pocitom viny z vyhodeného zabudnutého jedla sa večera stala zbytočne zložitou.",
    paragraph2:
      "Riov vznikol, aby to zmenil. Spojením nášho AI skenera receptov s praktickými nástrojmi pre domácnosť – ako je virtuálna chladnička a sledovanie rozpočtu – vám pomáhame naplno využiť suroviny, ktoré už máte, objavovať nové kuchyne a vrátiť do kuchyne radosť.",
    quote:
      "Po 10 rokoch práce profesionálneho šéfkuchára a vedúceho kuchyne som si uvedomil, že domácnostiam chýbajú nástroje, ktoré používame v gastronómii: prísna kontrola nákladov na potraviny, dodržiavanie pravidiel o alergénoch a logistika bez odpadu. Riov som vytvoril, aby som túto profesionálnu efektivitu priniesol do vašej rodinnej kuchyne.",
    attribution: "Cristian Dorultan, zakladateľ a hlavný inžinier",
    statLanguages: "Jazyky",
    statLive: "Live",
    statBudget: "Sledovanie rozpočtu",
    statMinimal: "Minimálne",
    statWaste: "Plytvanie jedlom",
  },
  investors: {
    kicker: "Staňte sa naším partnerom",
    headlineLead: "Investori a ",
    headlineHighlight: "spolupráca",
    intro:
      "Riov je plne vyvinutý inteligentný plánovač jedál založený na AI, navrhnutý tak, aby plynule prepojil kulinársku inšpiráciu s varením v kuchyni. Hľadáme strategických partnerov, ktorí nám pomôžu rásť.",
    tractionTitle: "Aktuálne výsledky a MVP",
    tractionBody:
      "Na rozdiel od mnohých startupov v ranej fáze, ktoré hľadajú poradenstvo, je MVP Riov už úplne naprogramované a v prevádzke.",
    traction1:
      "Postavené na škálovateľnej architektúre s React Native pre frontend a Firebase/Google Cloud Functions pre backend.",
    traction2: "Integruje pokročilé AI API (OpenAI) na dynamický výpočet makroživín.",
    traction3:
      "Samostatne navrhnuté, nadizajnované a naprogramované zakladateľom s viac ako 10 rokmi profesionálnych skúseností ako šéfkuchár.",
    fundingTitle: "Cieľ financovania",
    fundingBody:
      "Pripravujeme stratégiu financovania na podporu ďalšej fázy rastu. Získanie kritického množstva aktívnych používateľov a rozšírenie infraštruktúry náročnej na API si vyžaduje strategický kapitál.",
    fundingDetails: "Výšku financovania a všetky podrobnosti získate, ak {link}.",
    fundingLink: "si vyžiadate náš pitch deck",
    allocationTitle: "Ako bude kapitál rozdelený:",
    allocation1: "Efektívne škálovanie serverovej a API infraštruktúry.",
    allocation2:
      "Realizácia našej okamžitej stratégie vstupu na trh (GTM) zameranej na komunity šetrného života, predvarenia jedál (meal prep) a stredomorského zdravia.",
    allocation3:
      "Prijatie kľúčových ľudí vrátane odborníkov, ako sú nutriční poradcovia, zdravotní poradcovia a pracovník pre súlad s predpismi (compliance), ktorý zabezpečí dodržiavanie regulačných požiadaviek.",
    cta: "Vyžiadať pitch deck",
  },
  collaborations: {
    metaTitle: "Spolupráca | Riov",
    metaDescription:
      "Propagujte svoje produkty v jedálničkoch a nákupných zoznamoch Riov. Značky platia paušálne 0,01 € za každé zobrazenie položky plus príslušnú DPH. Kliknutia na odkaz sa neúčtujú.",
    kicker: "Pre značky",
    headlineLead: "Dostaňte svoje produkty ",
    headlineHighlight: "do plánu.",
    pitch:
      "Značky môžu propagovať svoje produkty prepojené so surovinami v Riov. Napríklad miestna značka klobás sa v zostavenom jedálničku objaví namiesto všeobecnej „klobásy“. Sponzorované suroviny sa zobrazujú v nákupných zoznamoch používateľov s odkazom na produkt. Každá sponzorovaná položka je zreteľne označená ako „Reklama“. Značkám sa účtuje paušálne 0,01 € za každé zobrazenie položky plus príslušná DPH a kliknutia na odkaz sa nezapočítavajú ani neúčtujú. Kontaktujte nás prostredníctvom kontaktného formulára.",
    cta: "Staňte sa partnerom",
  },
  contact: {
    title: "Kontaktujte nás",
    intro:
      "Máte otázku k aplikácii, potrebujete podporu alebo chcete s nami spolupracovať? Pošlite nám správu a náš tím vám čoskoro odpovie.",
    receivedTitle: "Správa bola prijatá!",
    receivedBody: "Ďakujeme, že ste sa nám ozvali. Čoskoro vám odpovieme.",
    sendAnother: "Poslať ďalšiu správu",
    name: "Meno",
    namePlaceholder: "Ján Novák",
    email: "E-mailová adresa",
    emailPlaceholder: "jan.novak@example.com",
    message: "Správa",
    messagePlaceholder: "Ako vám môžeme pomôcť?",
    sending: "Odosiela sa...",
    submit: "Odoslať správu",
    privacyNote: "Vaše údaje používame iba na to, aby sme vám odpovedali. Viac sa dočítate v {link}.",
    privacyLink: "Zásadách ochrany osobných údajov",
    captchaConsent:
      "Súhlasím s načítaním služby Google reCAPTCHA, ktorá môže ukladať alebo čítať informácie v tomto zariadení, aby bolo možné formulár skontrolovať, či nejde o spam.",
    captchaLoading: "reCAPTCHA sa ešte načítava. Skúste to, prosím, o chvíľu znova.",
    securityCheckLoading: "Načítava sa kontrola zabezpečenia…",
    securityCheckFailed: "Kontrolu zabezpečenia sa nepodarilo načítať. Vypnite blokovanie reklám alebo skriptov pre túto stránku, alebo znova načítajte stránku, a skúste to znova.",
    errorRecaptcha: "Kontrola zabezpečenia zlyhala. Znova načítajte stránku a skúste to znova.",
    errorRejected: "Táto žiadosť bola odmietnutá. Znova načítajte stránku a skúste to znova.",
    errorRateLimit: "Odoslali ste príliš veľa správ. Skúste to, prosím, neskôr znova.",
    errorName: "Skontrolujte meno a skúste to znova.",
    errorEmail: "Skontrolujte e-mailovú adresu a skúste to znova.",
    errorMessage: "Skontrolujte správu a skúste to znova.",
    errorInvalid: "Niektoré údaje nie sú platné. Skontrolujte formulár a skúste to znova.",
    errorUnavailable: "Kontaktný formulár je dočasne nedostupný. Skúste to, prosím, neskôr znova.",
    errorOffline: "Zdá sa, že ste offline. Skontrolujte pripojenie a skúste to znova.",
    error: "Niečo sa pokazilo. Skúste to, prosím, znova.",
  },
  footer: {
    communityTitle: "Pridajte sa ku komunite",
    communityBody:
      "Sledujte nás kvôli receptom šetrným k peňaženke, novinkám o aplikácii a zákulisiu vývoja.",
    rights: "Všetky práva vyhradené.",
    terms: "Obchodné podmienky",
    privacy: "Zásady ochrany osobných údajov",
    consumerHealth: "Zásady ochrany zdravotných údajov spotrebiteľov (v angličtine)",
    license: "Licencia",
  },
  license: {
    metaTitle: "Softvérová licencia | Riov",
    metaDescription: "Proprietárna licencia s uzavretým zdrojovým kódom pre softvér Riov.",
    title: "Softvérová licencia",
    copyright: "Copyright © 2026 Riov. Všetky práva vyhradené.",
    kicker: "Proprietárna licencia s uzavretým zdrojovým kódom",
    ownershipLabel: "1. Vlastníctvo:",
    ownershipBody:
      "Všetok zdrojový kód, dokumentácia, návrhy UI/UX, algoritmy a súvisiace súbory tohto softvéru sú výhradným vlastníctvom spoločnosti Riov.",
    restrictionsLabel: "2. Obmedzenia:",
    restrictionA:
      "Nie je dovolené kopírovať, rozmnožovať, šíriť, zverejňovať, zobrazovať, predvádzať, upravovať, vytvárať odvodené diela, prenášať ani akýmkoľvek spôsobom využívať akýkoľvek takýto obsah, ani šíriť ktorúkoľvek časť tohto obsahu prostredníctvom akejkoľvek siete vrátane lokálnej siete, predávať ho alebo ponúkať na predaj či používať takýto obsah na vytvorenie akejkoľvek databázy.",
    restrictionB:
      "Nie je dovolené softvér spätne analyzovať (spätné inžinierstvo), dekompilovať ani disasemblovať, okrem prípadov, keď to zákon kogentne umožňuje.",
    restrictionC:
      "Nie je dovolené používať zdrojový kód ani softvér na akékoľvek komerčné účely bez výslovného písomného povolenia vlastníka.",
    warrantyLabel: "3. Vylúčenie záruky:",
    warrantyBody:
      "TENTO SOFTVÉR POSKYTUJÚ DRŽITELIA AUTORSKÝCH PRÁV A PRISPIEVATELIA „TAK, AKO JE“ A AKÉKOĽVEK VÝSLOVNÉ ALEBO PREDPOKLADANÉ ZÁRUKY VRÁTANE, NO NIE VÝLUČNE, PREDPOKLADANÝCH ZÁRUK PREDAJNOSTI A VHODNOSTI NA KONKRÉTNY ÚČEL SA VYLUČUJÚ.",
    liability:
      "DRŽITEĽ AUTORSKÝCH PRÁV ANI PRISPIEVATELIA V ŽIADNOM PRÍPADE NEZODPOVEDAJÚ ZA AKÉKOĽVEK PRIAME, NEPRIAME, NÁHODNÉ, OSOBITNÉ, EXEMPLÁRNE ALEBO NÁSLEDNÉ ŠKODY. Kogentná zákonná zodpovednosť zostáva nedotknutá.",
    closing:
      "Neoprávnené použitie tohto kódu je prísne zakázané a predstavuje porušenie autorského práva.",
  },
  faq: {
    kicker: "Otázky",
    titleLead: "Časté ",
    titleEmphasis: "otázky",
    intro:
      "Jednoduché odpovede na to, čo Riov robí – pre ľudí aj pre vyhľadávacích asistentov.",
    items: [
      {
        q: "Čo je Riov?",
        a: "Riov je aplikácia na plánovanie jedál pre iPhone a Android. Zostavuje stredomorské jedálničky, oceňuje recepty podľa údajov zo supermarketov, sleduje, čo jete, a z plánu vytvorí nákupný zoznam.",
      },
      {
        q: "Aká je najlepšia aplikácia na lacný stredomorský jedálniček?",
        a: "Riov zostavuje stredomorské plány podľa odporúčaní pre skupiny potravín, s väčším množstvom zeleniny, strukovín, rýb a chudých bielkovín. Každý recept zobrazuje odhadovanú cenu a nákupný zoznam tieto náklady sčíta. Náklady sú odhady podľa cien v regáloch supermarketov v Európe a v Spojených štátoch a môžu sa zmeniť alebo sa v predajni líšiť.",
      },
      {
        q: "Dokáže aplikácia zostaviť týždenný jedálniček na chudnutie s obmedzeným rozpočtom?",
        a: "Riov dokáže zostaviť plán na týždeň alebo na ľubovoľné dátumy až do 31 dní. Vyberiete si typ stravy (stredomorská, štandardná, pescetariánska, vegetariánska alebo vegánska) a pri vlastnom pláne aj denný kalorický cieľ. Vidíte odhadované náklady receptov a nákupného zoznamu v supermarkete. Riov je nástroj na plánovanie, nie lekársky program na chudnutie.",
      },
      {
        q: "Vytvára Riov nákupný zoznam?",
        a: "Áno. Košík je nákupný zoznam zostavený z jedál vo vašom pláne. Plán alebo zoznam môžete exportovať ako PDF alebo zoznam skopírovať ako text.",
      },
      {
        q: "Pre ktoré krajiny má Riov ceny?",
        a: "Náklady sú odhady podľa cien v regáloch supermarketov v Európe a v Spojených štátoch a môžu sa zmeniť alebo sa v predajni líšiť. Riov podporuje 27 krajín Európskej únie a Spojené kráľovstvo, s vlastnými cenami z obchodov tam, kde sú k dispozícii: Rakúsko, Belgicko, Bulharsko, Chorvátsko, Cyprus, Česko, Dánsko, Estónsko, Fínsko, Francúzsko, Nemecko, Grécko, Maďarsko, Írsko, Taliansko, Lotyšsko, Litva, Luxembursko, Malta, Holandsko, Poľsko, Portugalsko, Rumunsko, Slovensko, Slovinsko, Španielsko, Švédsko a Spojené kráľovstvo. Zahrnuté sú aj Spojené štáty vrátane všetkých 50 štátov. Ak produkt nemá miestnu cenu zo supermarketu, Riov zobrazí označený odhad na základe španielskych cien.",
      },
      {
        q: "Dokáže Riov naplánovať jedlá na celý mesiac?",
        a: "Áno. Vyberiete si dátum začiatku a konca. Plán môže trvať len jeden deň alebo až 31 dní, takže funguje týždeň aj približne mesiac. Môžete mať aktuálny a nasledujúci plán.",
      },
      {
        q: "Sleduje Riov, čo jem?",
        a: "Áno. Úvodná obrazovka zobrazuje dnešné kalórie a makrá v porovnaní s cieľom. Jedlo môžete zaznamenať zadaním alebo odfotením. Ukladanie záznamov do denníka vyžaduje váš súhlas, pretože ide o údaje o zdraví.",
      },
      {
        q: "Môžem naskenovať fotku svojho jedla?",
        a: "Áno. AI skener jedla odfotí jedlo alebo suroviny, pomenuje, čo vidí, a odhadne nutričné hodnoty. Výsledok si môžete uložiť do denníka. Výsledky skenera sú odhady, preto ich skontrolujte skôr, ako sa na ne budete spoliehať.",
      },
      {
        q: "Zohľadňuje Riov alergie?",
        a: "Môžete si uložiť alergie a suroviny, ktoré nemáte radi. S vaším súhlasom ich Riov vyfiltruje z receptov a jedálničkov. Informácie o alergénoch môžu byť neúplné, preto pri alergii vždy skontrolujte etiketu.",
      },
      {
        q: "Aké jazyky a jednotky Riov podporuje?",
        a: `Táto webová stránka je dostupná v slovenčine, angličtine, španielčine, katalánčine, francúzštine, taliančine, rumunčine, dánčine, nemčine, portugalčine, holandčine, poľštine, švédčine, češtine, gréčtine, maďarčine, bulharčine, fínčine, chorvátčine, slovinčine, estónčine, lotyštine, litovčine, maltčine, španielčine (USA), nórčine (bokmål), islandčine, turečtine, albánčine, srbčine, bosniančine, macedónčine, ukrajinčine, hindčine, ruštine, čínštine a arabčine. Aplikácia je dostupná v angličtine, španielčine, katalánčine, francúzštine, taliančine, rumunčine a dánčine a zatiaľ nie je dostupná v nemčine, portugalčine, holandčine, poľštine, švédčine, češtine, gréčtine, maďarčine, bulharčine, slovenčine, fínčine, chorvátčine, slovinčine, estónčine, lotyštine, litovčine, maltčine, španielčine (USA), nórčine (bokmål), islandčine, turečtine, albánčine, srbčine, bosniančine, macedónčine, ukrajinčine, hindčine, ruštine, čínštine ani arabčine. V aplikácii môžete prepínať medzi metrickými jednotkami a americkými mernými jednotkami. ${availabilityNote}`,
      },
      {
        q: "Koľko Riov stojí?",
        a: "Aplikácia je momentálne zadarmo a platené funkcie sa zatiaľ neponúkajú. Značka, ktorá umiestni produkt do jedálnička, platí paušálne 0,01 € plus príslušnú DPH za každé zobrazenie danej položky. Kliknutia na odkaz na produkt sa neúčtujú.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
