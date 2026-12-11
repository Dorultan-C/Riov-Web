// Machine-drafted marketing copy for review (Maltese — mt). Privacy Policy and Terms bodies are in batches/privacy-mt.md and terms-mt.md.
// Source: Riov-Web 0e99e49 (main, re-checked 7 Dec 2026), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/mt.ts (locale code "mt", htmlLang "mt-MT"). Faithful translation of the EU/US site; same legal meaning as English.
// Register: Maltese has no T–V distinction; singular imperatives / "tiegħek" (as on Apple's own MT badge "Niżżel"), impersonal headings.
import type { SiteMessages } from "./en";

const availabilityNote =
  "Riov bħalissa mhuwiex disponibbli fir-Russja, fiċ-Ċina u fl-Indja. Il-lingwa magħżula tbiddel biss kif jidher is-sit. Japplikaw it-termini tal-Ewropa jew tal-Istati Uniti tal-Amerka skont fejn tgħix tassew, mhux skont il-lingwa magħżula.";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | Ippjana aktar bil-għaqal. Kul aħjar. Onfoq inqas.",
    description:
      "Riov joħloq pjanijiet tal-ikliet Mediterranji għal ġimgħa jew saħansitra xahar skont id-dieta u l-mira tal-kaloriji tiegħek. L-ispejjeż huma stimi mill-ixkafef tas-supermarkits fl-Ewropa u fl-Istati Uniti tal-Amerka, u jistgħu jinbidlu jew ikunu differenti fil-ħanut.",
  },
  nav: {
    logoAlt: "Logo ta' Riov",
    primary: "Prinċipali",
    getApp: "Niżżel l-app",
    features: "Karatteristiċi",
    about: "Dwarna",
    collaborations: "Kollaborazzjonijiet",
    investors: "Investituri",
    contact: "Ikkuntattjana",
    forBrands: "Għall-marki",
    skip: "Aqbeż għall-kontenut",
    darkMode: "Modalità skura",
    openMenu: "Iftaħ il-menu",
    closeMenu: "Agħlaq il-menu",
    searchLanguages: "Fittex lingwi",
    noLanguages: "L-ebda lingwa",
  },
  hero: {
    badge: "Issa disponibbli fuq iOS u Android",
    line1: "Ippjana aktar bil-għaqal.",
    line2: "Kul aħjar.",
    line3: "Onfoq inqas.",
    body: "Riov joħloq il-pjan tal-ikliet Mediterranju tiegħek għal ġimgħa jew saħansitra xahar, isegwi dak li tiekol, u jikteb il-lista tax-xiri. L-ispejjeż huma stimi mill-ixkafef tas-supermarkits fl-Ewropa u fl-Istati Uniti tal-Amerka, u jistgħu jinbidlu jew ikunu differenti fil-ħanut.",
    googlePlayAlt: "Get it on Google Play",
    appStoreAlt: "Niżżel mill-App Store",
    appLanguagesNote:
      "L-app bħalissa hija disponibbli bl-Ingliż, bl-Ispanjol, bil-Kattalan, bil-Franċiż, bit-Taljan, bir-Rumen u bid-Daniż, iżda għadha mhux disponibbli bil-Malti.",
    qrAlt: "Skennja biex tniżżel Riov",
    scan: "Skennja biex tniżżel",
    mockupAlt: "Interfaċċja tal-app Riov",
    shotIntake: "Il-konsum tal-lum",
    shotRecipes: "Riċetti, bil-prezzijiet",
    shotPlan: "Il-pjan ta' kull ġimgħa",
    shotsLabel: "Skrins tal-app Riov",
    prevShot: "Skrin preċedenti",
    nextShot: "Skrin li jmiss",
    shots: {
      home: "Il-konsum tal-lum",
      planner: "Ippjanar ta' kull ġimgħa",
      basket: "Lista tax-xiri",
      search: "Fittex riċetti",
      recipes: "Riċetti, bil-prezzijiet",
      recipe: "Riċetta",
      generate: "Oħloq pjan",
      menu: "Il-menu ta' din il-ġimgħa",
    },
  },
  features: {
    headlineLead: "Dak kollu li għandek bżonn ",
    headlineEmphasis: "f'app waħda.",
    intro:
      "Riov jissostitwixxi l-app tan-noti tiegħek, il-kalkulatur tal-kaloriji u t-traċċar tal-baġit b'ekosistema waħda mħaddma mill-IA.",
    cook: {
      category: "Ikkoka u aqsam",
      scannerTitle: "Skaner tal-ikel bl-IA",
      scannerBody:
        "M'intix żgur x'se tikkoka? Skennja l-ingredjenti fil-kċina tiegħek, u aħna noħolqu l-ikla perfetta bl-użu eżatt ta' dak li għandek.",
      pdfTitle: "Esporta l-pjan u l-lista tiegħek bħala PDF",
      pdfBody:
        "Biddel il-pjan tal-ikliet ta' kull ġimgħa jew il-lista tax-xiri tiegħek f'PDF nadif u aqsmu mit-telefon tiegħek, jew ikkopja l-lista bħala test biex tippejstjaha f'WhatsApp jew Messenger.",
    },
    organize: {
      category: "Organizzazzjoni intelliġenti",
      plannerTitle: "Ippjanar tal-ikliet u Friġġ virtwali",
      plannerBody:
        "Ippjana l-ġimgħa kollha f'sekondi. Żomm rendikont ta' dak li hemm fil-Friġġ virtwali tiegħek biex tnaqqas drastikament l-iskart tal-ikel.",
      shoppingTitle: "Organizzatur intelliġenti tax-xiri",
      shoppingBody:
        "Il-pjan tal-ikliet tiegħek joħloq awtomatikament lista tax-xiri organizzata ħafna, kategorizzata skont il-kurituri tas-supermarket biex jiffrankalek il-ħin. L-ispejjeż tar-riċetti u tal-lista huma stimi mill-ixkafef tas-supermarkits fl-Ewropa u fl-Istati Uniti tal-Amerka, u jistgħu jinbidlu jew ikunu differenti fil-ħanut.",
    },
    health: {
      category: "Saħħa, kartiera u sigurtà",
      mediterraneanTitle: "Pjanijiet Mediterranji u nutrizzjoni",
      mediterraneanBody:
        "Oħloq pjan Mediterranju għal ġimgħa jew sa 31 jum abbażi ta' linji gwida dwar gruppi tal-ikel (ħaxix, legumi, ħut u proteini rqaq) filwaqt li ssegwi l-makronutrijenti ta' kuljum tiegħek. Pjan personalizzat jista' jsegwi t-tip ta' dieta tiegħek u mira ta' kaloriji ta' kuljum.",
      allergyTitle: "Filtru tad-dieta u tal-allerġiji",
      allergyBody:
        "Fittex riċetti b'mod sikur. Issettja allerġiji severi għall-ikel (bħall-glutina jew il-prodotti tal-ħalib) jew elenka ingredjenti li ma togħġobx, u Riov awtomatikament jiffiltra l-ikliet tiegħek. L-informazzjoni dwar l-allerġeni tista' tkun mhux kompluta, għalhekk jekk għandek allerġija, dejjem iċċekkja t-tikketta.",
    },
  },
  about: {
    imageAlt: "Familja tgawdi ikla b'saħħitha flimkien",
    mission: "Il-missjoni tagħna",
    headlineLead: "Minn ",
    headlineHighlight: "skrollar",
    headlineTail: " sal-mejda.",
    paragraph1:
      "Aħna nemmnu li t-tmigħ tal-familja tiegħek m'għandux iħossu bħal impjieg ieħor. Bejn l-ispejjeż tal-ikel li qed jogħlew, l-istress tal-ippjanar tal-ikliet, u l-ħtija li tarmi ikel minsi, l-ikla tal-għaxija saret kumplikata bla bżonn.",
    paragraph2:
      "Riov inbena biex dan jinbidel. Billi ngħaqqdu l-iskaner tar-riċetti bl-IA tagħna ma' għodod prattiċi għad-dar – bħall-Friġġ virtwali u t-traċċar tal-baġit – ngħinuk tisfrutta l-ingredjenti li diġà għandek, tiskopri kċejjen ġodda, u terġa' ġġib il-ferħ fil-kċina.",
    quote:
      "Wara 10 snin ta' ħidma bħala Chef professjonali u Maniġer tal-Kċina, indunajt li d-djar kienu qed jonqshom l-għodod li nużaw fl-industrija: kontroll strett tal-ispiża tal-ikel, konformità mal-allerġeni, u loġistika taż-żero skart. Bnejt Riov biex inġib dik l-effiċjenza professjonali fil-kċina tal-familja tiegħek.",
    attribution: "Cristian Dorultan, Fundatur u Inġinier Ewlieni",
    statLanguages: "Lingwi",
    statLive: "Attiv",
    statBudget: "Traċċar tal-baġit",
    statMinimal: "Minimu",
    statWaste: "Skart tal-ikel",
  },
  investors: {
    kicker: "Issieħeb magħna",
    headlineLead: "Investituri u ",
    headlineHighlight: "kollaborazzjonijiet",
    intro:
      "Riov huwa ppjanar intelliġenti tal-ikliet, żviluppat bis-sħiħ u mħaddem mill-IA, iddisinjat biex jgħaqqad bla xkiel l-ispirazzjoni kulinari u t-twettiq fil-kċina. Qed infittxu sħab strateġiċi biex jgħinuna nikbru.",
    tractionTitle: "Trazzjoni attwali u MVP",
    tractionBody:
      "B'differenza minn bosta startups fi stadju bikri li jfittxu konsulenza, l-MVP ta' Riov diġà huwa kkodifikat u operattiv bis-sħiħ.",
    traction1:
      "Mibni fuq arkitettura skalabbli bl-użu ta' React Native għall-frontend u Firebase/Google Cloud Functions għall-backend.",
    traction2: "Jintegra APIs avvanzati tal-IA (OpenAI) għall-kalkolu dinamiku tal-makronutrijenti.",
    traction3:
      "Arkitettat, iddisinjat u pprogrammat b'mod indipendenti minn fundatur b'aktar minn 10 snin ta' esperjenza professjonali bħala Chef.",
    fundingTitle: "L-għan tal-finanzjament",
    fundingBody:
      "Qed nistrutturaw strateġija ta' finanzjament biex nappoġġjaw l-istadju li jmiss tat-tkabbir tagħna. Il-ksib ta' massa kritika ta' utenti attivi u t-tkabbir ta' infrastruttura b'ħafna APIs jeħtieġu kapital strateġiku.",
    fundingDetails: "Għall-ammont tal-finanzjament u d-dettalji sħaħ, {link}.",
    fundingLink: "itlob il-pitch deck tagħna",
    allocationTitle: "Kif se jiġi allokat il-kapital:",
    allocation1: "Tkabbir effiċjenti tal-infrastruttura tas-servers u tal-APIs.",
    allocation2:
      "Eżekuzzjoni immedjata tal-istrateġija tagħna ta' dħul fis-suq (GTM) iffukata fuq ħajja frugali, it-tħejjija tal-ikliet minn qabel u l-komunitajiet tas-saħħa Mediterranja.",
    allocation3:
      "Ħatriet ewlenin, inklużi esperti tad-dominju bħal nutrizzjonisti, konsulenti tas-saħħa, u uffiċjal tal-konformità biex tiġi żgurata l-osservanza regolatorja.",
    cta: "Itlob il-Pitch Deck",
  },
  collaborations: {
    metaTitle: "Kollaborazzjonijiet | Riov",
    metaDescription:
      "Ippromwovi l-prodotti tiegħek fil-pjanijiet tal-ikliet u fil-listi tax-xiri ta' Riov. Il-marki jħallsu €0.01 fiss għal kull dehra għal kull oġġett, flimkien mal-VAT applikabbli. Il-klikks fuq il-link ma jitħallsux.",
    kicker: "Għall-marki",
    headlineLead: "Qiegħed il-prodotti tiegħek ",
    headlineHighlight: "fil-pjan.",
    pitch:
      "Il-marki jistgħu jippromwovu l-prodotti tagħhom marbuta mal-ingredjenti ta' Riov. Marka lokali ta' zalzett, pereżempju, tidher f'pjan tal-ikliet iġġenerat minflok “zalzett” ġeneriku. L-ingredjenti sponsorjati jidhru fil-listi tax-xiri tal-utenti b'link għall-prodott. Kull oġġett sponsorjat jiġi mmarkat b'mod ċar bħala “Reklam”. Il-marki jiġu ffatturati b'rata fissa ta' €0.01 għal kull dehra għal kull oġġett, flimkien mal-VAT applikabbli, u l-klikks fuq il-link ma jingħaddux u ma jitħallsux. Ikkuntattjana permezz tal-formola tal-kuntatt.",
    cta: "Isir sieħeb",
  },
  contact: {
    title: "Ibqa' f'kuntatt",
    intro:
      "Għandek mistoqsija dwar l-app, għandek bżonn appoġġ, jew trid issieħeb magħna? Ibgħatilna messaġġ u t-tim tagħna se jirrispondilek dalwaqt.",
    receivedTitle: "Messaġġ riċevut!",
    receivedBody: "Grazzi li kkuntattjajtna. Se nirrispondu dalwaqt.",
    sendAnother: "Ibgħat messaġġ ieħor",
    name: "Isem",
    namePlaceholder: "Marija Borg",
    email: "Indirizz tal-email",
    emailPlaceholder: "marija@example.com",
    message: "Messaġġ",
    messagePlaceholder: "Kif nistgħu ngħinuk?",
    sending: "Qed jintbagħat...",
    submit: "Ibgħat il-messaġġ",
    privacyNote: "Nużaw id-dettalji tiegħek biss biex nirrispondulek. Aqra aktar fil-{link}.",
    privacyLink: "Politika tal-Privatezza",
    captchaConsent:
      "Naqbel li titgħabba Google reCAPTCHA, li tista' taħżen jew taqra informazzjoni fuq dan l-apparat, sabiex din il-formola tkun tista' tiġi ċċekkjata għall-ispam.",
    captchaLoading: "reCAPTCHA għadha qed titgħabba. Erġa' pprova f'mument.",
    securityCheckLoading: "Qed titgħabba l-verifika tas-sigurtà…",
    securityCheckFailed: "Il-verifika tas-sigurtà ma setgħetx titgħabba. Itfi l-imblukkar tar-reklami jew tal-iskripts għal dan is-sit, jew erġa' tella' l-paġna, u erġa' pprova.",
    errorRecaptcha: "Il-verifika tas-sigurtà falliet. Erġa' tella' l-paġna u erġa' pprova.",
    errorRejected: "Din it-talba ġiet miċħuda. Erġa' tella' l-paġna u erġa' pprova.",
    errorRateLimit: "Bgħatt wisq messaġġi. Erġa' pprova aktar tard.",
    errorName: "Iċċekkja l-isem u erġa' pprova.",
    errorEmail: "Iċċekkja l-indirizz elettroniku u erġa' pprova.",
    errorMessage: "Iċċekkja l-messaġġ u erġa' pprova.",
    errorInvalid: "Xi dettalji mhumiex validi. Iċċekkja l-formola u erġa' pprova.",
    errorUnavailable: "Il-formola ta' kuntatt mhix disponibbli għalissa. Erġa' pprova aktar tard.",
    errorOffline: "Jidher li m'intix konness. Iċċekkja l-konnessjoni u erġa' pprova.",
    error: "Xi ħaġa marret ħażin. Erġa' pprova.",
  },
  footer: {
    communityTitle: "Ingħaqad mal-komunità",
    communityBody:
      "Segwina għal trucks ta' riċetti ekonomiċi, aġġornamenti tal-app, u l-ħidma wara l-kwinti.",
    rights: "Id-drittijiet kollha riżervati.",
    terms: "Termini u Kondizzjonijiet",
    privacy: "Politika tal-Privatezza",
    consumerHealth: "Politika tal-Privatezza dwar id-Data tas-Saħħa tal-Konsumatur (bl-Ingliż)",
    license: "Liċenzja",
  },
  license: {
    metaTitle: "Liċenzja tas-software | Riov",
    metaDescription: "Liċenzja proprjetarja u b'sors magħluq għas-software ta' Riov.",
    title: "Liċenzja tas-software",
    copyright: "Copyright © 2026 Riov. Id-drittijiet kollha riżervati.",
    kicker: "Liċenzja proprjetarja u b'sors magħluq",
    ownershipLabel: "1. Sjieda:",
    ownershipBody:
      "Il-kodiċi sors kollu, id-dokumentazzjoni, id-disinji tal-UI/UX, l-algoritmi u l-fajls assoċjati ta' dan is-software huma proprjetà esklussiva ta' Riov.",
    restrictionsLabel: "2. Restrizzjonijiet:",
    restrictionA:
      "Ma tistax tikkopja, tirriproduċi, tqassam, tippubblika, turi, twettaq, timmodifika, toħloq xogħlijiet derivati, tittrasmetti jew b'xi mod ieħor tisfrutta kwalunkwe kontenut bħal dan, u lanqas ma tista' tqassam xi parti minn dan il-kontenut fuq xi netwerk, inkluż netwerk lokali, tbigħu jew toffrih għall-bejgħ, jew tuża kontenut bħal dan biex tibni kwalunkwe tip ta' database.",
    restrictionB:
      "Ma tistax tagħmel inġinerija inversa, tiddekompila jew tiddiżassembla s-software, ħlief fejn il-liġi b'mod obbligatorju tippermetti dan.",
    restrictionC:
      "Ma tistax tuża l-kodiċi sors jew is-software għal kwalunkwe skop kummerċjali mingħajr permess espliċitu bil-miktub mingħand is-sid.",
    warrantyLabel: "3. Mingħajr garanzija:",
    warrantyBody:
      'DAN IS-SOFTWARE JIĠI PPROVDUT MILL-AWTURI TAD-DRITTIJIET TAL-AWTUR U MILL-KONTRIBUTURI "KIF INHU" U KWALUNKWE GARANZIJA ESPRESSA JEW IMPLIKATA, INKLUŻI, IŻDA MHUX LIMITATI GĦALL-GARANZIJI IMPLIKATI TAL-KOMMERĊJABBILTÀ U L-ISKOP PARTIKOLARI, HIJA MEQRUDA.',
    liability:
      "FL-EBDA KAŻ L-AWTUR TAD-DRITTIJIET TAL-AWTUR JEW IL-KONTRIBUTURI M'HUMA RESPONSABBLI GĦAL XI DANNU DIRETT, INDIRETT, INĊIDENTALI, SPEĊJALI, ESEMPLARI JEW KONSEGWENZJALI. Ir-responsabbiltà obbligatorja skont il-liġi ma tkunx affettwata.",
    closing:
      "L-użu mhux awtorizzat ta' dan il-kodiċi huwa pprojbit strettament u jikkostitwixxi ksur tal-liġi tad-drittijiet tal-awtur.",
  },
  faq: {
    kicker: "Mistoqsijiet",
    titleLead: "Mistoqsijiet ",
    titleEmphasis: "komuni",
    intro:
      "Tweġibiet ċari dwar dak li jagħmel Riov, għall-persuni u għall-assistenti tal-fittex.",
    items: [
      {
        q: "X'inhu Riov?",
        a: "Riov huwa app għall-ippjanar tal-ikliet għall-iPhone u l-Android. Joħloq pjanijiet tal-ikliet Mediterranji, jipprezza r-riċetti minn data tas-supermarkits, isegwi dak li tiekol, u jibdel il-pjan f'lista tax-xiri.",
      },
      {
        q: "Liema hija l-aħjar app għal pjan tal-ikliet Mediterranju rħis?",
        a: "Riov joħloq pjanijiet Mediterranji minn linji gwida dwar gruppi tal-ikel, b'aktar ħaxix, legumi, ħut u proteini rqaq. Kull riċetta turi spiża stmata, u l-lista tax-xiri tgħodd dawk l-ispejjeż. L-ispejjeż huma stimi mill-ixkafef tas-supermarkits fl-Ewropa u fl-Istati Uniti tal-Amerka, u jistgħu jinbidlu jew ikunu differenti fil-ħanut.",
      },
      {
        q: "Tista' app toħloq pjan tal-ikliet ta' kull ġimgħa b'baġit biex titlef il-piż?",
        a: "Riov jista' joħloq pjan għal ġimgħa, jew għal kwalunkwe dati sa 31 jum. Tagħżel tip ta' dieta (Mediterranja, standard, peskatarjana, veġetarjana jew vegana) u, f'pjan personalizzat, mira ta' kaloriji ta' kuljum. Tara l-ispiża stmata tar-riċetti u tal-lista tax-xiri fis-supermarkits. Riov huwa għodda tal-ippjanar, mhux programm mediku biex titlef il-piż.",
      },
      {
        q: "Riov joħloq lista tax-xiri?",
        a: "Iva. Il-Basket huwa lista tax-xiri mibnija mill-ikliet tal-pjan tiegħek. Tista' tesporta l-pjan jew il-lista bħala PDF, jew tikkopja l-lista bħala test.",
      },
      {
        q: "F'liema pajjiżi għandu l-prezzijiet Riov?",
        a: "L-ispejjeż huma stimi mill-ixkafef tas-supermarkits fl-Ewropa u fl-Istati Uniti tal-Amerka, u jistgħu jinbidlu jew ikunu differenti fil-ħanut. Riov jappoġġja s-27 pajjiż tal-Unjoni Ewropea u r-Renju Unit, bil-prezzijiet tiegħu tal-ħwienet fejn ikunu disponibbli: l-Awstrija, il-Belġju, il-Bulgarija, il-Kroazja, Ċipru, ir-Repubblika Ċeka, id-Danimarka, l-Estonja, il-Finlandja, Franza, il-Ġermanja, il-Greċja, l-Ungerija, l-Irlanda, l-Italja, il-Latvja, il-Litwanja, il-Lussemburgu, Malta, in-Netherlands, il-Polonja, il-Portugall, ir-Rumanija, is-Slovakkja, is-Slovenja, Spanja, l-Iżvezja u r-Renju Unit. L-Istati Uniti tal-Amerka huma inklużi wkoll, bil-50 stat tagħhom. Meta prodott m'għandux prezz lokali tas-supermarket, Riov juri stima mmarkata abbażi tal-prezzijiet Spanjoli.",
      },
      {
        q: "Riov jista' jippjana xahar sħiħ ta' ikliet?",
        a: "Iva. Int tagħżel id-dati tal-bidu u tat-tmiem. Pjan jista' jkun qasir daqs jum wieħed jew twil daqs 31 jum, u għalhekk ġimgħa jew madwar xahar jaħdmu t-tnejn. Tista' żżomm pjan attwali u pjan li jmiss.",
      },
      {
        q: "Riov isegwi dak li niekol?",
        a: "Iva. L-iskrin tal-bidu juri l-kaloriji u l-makronutrijenti tal-lum meta mqabbla ma' mira. Tista' tirreġistra ikla billi tidħolha jew billi tfotografaha. Is-salvataġġ tad-dħul fid-djarju jeħtieġ il-kunsens tiegħek, għax din hija data dwar is-saħħa.",
      },
      {
        q: "Nista' nskennja ritratt tal-ikel tiegħi?",
        a: "Iva. L-iskaner tal-ikel bl-IA jieħu ritratt ta' ikla jew ta' ingredjenti, jsemmi dak li jara u jistma n-nutrizzjoni. Tista' ssalva dak ir-riżultat fid-djarju tiegħek. Ir-riżultati tal-iskaner huma stimi, għalhekk iċċekkjahom qabel ma tiddependi fuqhom.",
      },
      {
        q: "Riov jittratta l-allerġiji?",
        a: "Tista' ssalva l-allerġiji u l-ingredjenti li ma togħġbokx. Bil-kunsens tiegħek, Riov jiffiltrahom mir-riċetti u mill-pjanijiet tal-ikliet. L-informazzjoni dwar l-allerġeni tista' tkun mhux kompluta, għalhekk jekk għandek allerġija, dejjem iċċekkja t-tikketta.",
      },
      {
        q: "Liema lingwi u unitajiet jappoġġja Riov?",
        a: `Dan is-sit web huwa disponibbli bil-Malti, bl-Ispanjol (Stati Uniti), bl-Ingliż, bl-Ispanjol, bil-Kattalan, bil-Franċiż, bit-Taljan, bir-Rumen, bid-Daniż, bil-Ġermaniż, bil-Portugiż, bl-Olandiż, bil-Pollakk, bl-Isvediż, biċ-Ċek, bil-Grieg, bl-Ungeriż, bil-Bulgaru, bis-Slovakk, bil-Finlandiż, bil-Kroat, bis-Sloven, bl-Estonjan, bil-Latvjan, bil-Litwan, bin-Norveġiż (Bokmål), bl-Islandiż, bit-Tork, bl-Albaniż, bis-Serb, bil-Bosnijak, bil-Maċedonjan, bl-Ukrain, bil-Ħindi, bir-Russu, biċ-Ċiniż u bl-Għarbi. L-app hija disponibbli bl-Ingliż, bl-Ispanjol, bil-Kattalan, bil-Franċiż, bit-Taljan, bir-Rumen u bid-Daniż, u għadha mhix disponibbli bil-Ġermaniż, bil-Portugiż, bl-Olandiż, bil-Pollakk, bl-Isvediż, biċ-Ċek, bil-Grieg, bl-Ungeriż, bil-Bulgaru, bis-Slovakk, bil-Finlandiż, bil-Kroat, bis-Sloven, bl-Estonjan, bil-Latvjan, bil-Litwan, bil-Malti, bl-Ispanjol (Stati Uniti), bin-Norveġiż (Bokmål), bl-Islandiż, bit-Tork, bl-Albaniż, bis-Serb, bil-Bosnijak, bil-Maċedonjan, bl-Ukrain, bil-Ħindi, bir-Russu, biċ-Ċiniż jew bl-Għarbi. Fl-app tista' taqleb bejn unitajiet metriċi u unitajiet konvenzjonali tal-Istati Uniti. ${availabilityNote}`,
      },
      {
        q: "Kemm jiswa Riov?",
        a: "L-app bħalissa hija b'xejn, u l-karatteristiċi bi ħlas għadhom mhumiex offruti. Marka li tpoġġi prodott f'pjan tal-ikliet tħallas €0.01 fiss, flimkien mal-VAT applikabbli, kull darba li dak l-oġġett jidher. Il-klikks fuq il-link tal-prodott ma jitħallsux.",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
