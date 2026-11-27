const REYKJAVIK_HOSTEL = 'Hostel B47';
const LAUGARVATN_PHOTO = 'https://commons.wikimedia.org/wiki/File:H%C3%A9ra%C3%B0ssk%C3%B3linn_%C3%A1_Laugarvatni.jpg';
window.EXPEDITION = {
  heroLogo: 'assets/maris-logo.png',
  title: 'EXPEDITIE IJSLAND 2027', school: 'Maris College Bohemen', dates: '31 januari – 4 februari 2027', travelers: 27,
  practical: { guides: ['Mw. C. de Jong','Mr. J. van den Boom','Mr. Durmaz','Mr. Vink'], accommodation: 'Héraðsskólinn / The Old School', accommodationPhotoSource: LAUGARVATN_PHOTO, address: 'Laugarbraut 2, 840 Laugarvatn, Iceland', reykjavik: `${REYKJAVIK_HOSTEL} · Reykjavík · overnachting dag 4`, emergencyMessage: 'Bij een noodgeval: neem direct contact op met één van de begeleiders. Het noodnummer wordt tijdens de informatiebijeenkomst gedeeld.', communication: 'Teams IJsland 2027' },
  meeting: {
    date: 'Dinsdag 5 januari 2027', period: '7e lesuur',
    hostel: REYKJAVIK_HOSTEL, men: [3, 6], women: [1, 5]
  },
  baggage: {
    small: '40 × 30 × 20 cm', cabin: '55 × 40 × 25 cm', total: '10 kg',
    source: 'https://www.transavia.com/service/nl-nl/bagage/bagage-in-de-cabine/hoeveel-meenemen',
    checked: '26 november 2026'
  },
  daylightSource: 'https://astral.readthedocs.io/en/stable/',
  thingvellirDrive: { minutes: 30, source: 'https://www.rome2rio.com/s/Laugarvatn/%C3%9Eingvellir' },
  days: [
    { date: 'Zondag 31 januari', daylight: { stop: 'Keflavík International Airport, Iceland', sunrise: '10:14', sunset: '17:15' }, title: 'Welkom in IJsland', theme: 'Tussen twee continenten', icon: '✈️', events: [['08:30','Verzamelen bij Burger King op Schiphol + paspoortcheck'],['11:20','Vertrek Schiphol met HV6887'],['13:45','Aankomst Keflavík'],['±14:30','Vertrek vanaf Keflavík Airport'],['±15:00','Bridge Between Continents'],['±15:45','Gunnuhver Geothermal Area'],['±16:15','Vertrek vanaf Gunnuhver richting Seltún'],['±16:50–17:10','Seltún Geothermal Area (voorlopig, als weg en daglicht het toelaten)'],['±18:45–19:15','Aankomst accommodatie Laugarvatn'],['20:00','Diner, daarna kamers & avondprogramma'],['21:30','Naar bed']], route: ['Keflavík International Airport, Iceland','Bridge Between Continents, Iceland','Gunnuhver Geothermal Area, Iceland','Seltún Geothermal Area, Iceland','Laugarvatn, Iceland'] },
    { date: 'Maandag 1 februari', daylight: { stop: 'Laugarvatn, Iceland', sunrise: '10:05', sunset: '17:09' }, title: 'Watervallen', theme: 'Watervallen, ijs & zwart zand', icon: '🌊', events: [['08:00','Ontbijt + lunchpakket maken'],['09:00','Vertrek Laugarvatn'],['10:00–11:00','Seljalandsfoss'],['11:30–13:00','Skógafoss + lunch'],['13:30–14:30','Sólheimajökull – wandeling'],['15:00–16:00','Reynisfjara – zwart strand'],['16:15–17:00','Vík – boodschappen Krónan'],['19:30','Aankomst Laugarvatn'],['20:00','Diner'],['22:00','Aurora Lookout'],['23:00','Terug / bed']], route: ['Laugarvatn, Iceland','Seljalandsfoss, Iceland','Skógafoss, Iceland','Sólheimajökull, Iceland','Reynisfjara, Iceland','Vík, Iceland','Laugarvatn, Iceland'] },
    { date: 'Dinsdag 2 februari', daylight: { stop: 'Silfra, Thingvellir, Iceland', sunrise: '10:04', sunset: '17:13' }, title: 'Geologie & Ontspanning', theme: 'Aardplaten ontmoeten warm water', icon: '♨️', events: [['08:00','Ontbijt + lunchpakket'],['09:30','Voorlopig vertrek richting Þingvellir'],['±10:00–12:00','Þingvellir / Silfra wandeling'],['12:00','Eigen lunch eten'],['12:45–13:15','Kerið'],['14:45–17:00','Secret Lagoon'],['17:30','Laugarvatn'],['18:00','Spelletjes / vrije tijd'],['19:30','Diner'],['20:00','Optioneel Aurora Lookout'],['23:00','Bed']], route: ['Laugarvatn, Iceland','Silfra, Thingvellir, Iceland','Kerið, Iceland','Secret Lagoon, Iceland','Laugarvatn, Iceland'] },
    { date: 'Woensdag 3 februari', daylight: { stop: 'Reykjavík, Iceland', sunrise: '10:03', sunset: '17:21' }, title: 'Golden Circle & Reykjavík', theme: 'Van natuurkracht naar stadslicht', icon: '🌋', events: [['08:00','Ontbijt + tassen pakken'],['09:00','Vertrek Laugarvatn'],['09:30–10:30','Gullfoss'],['10:45–13:00','Geysir / Strokkur'],['±15:00','Aankomst Reykjavík'],['15:00–18:30','Vrije tijd in Reykjavík'],['19:00',`Verzamelen bij ${REYKJAVIK_HOSTEL}`],['19:30','Diner in Reykjavík'],['22:00',`Terug bij ${REYKJAVIK_HOSTEL}`],['23:00','Slapen']], route: ['Laugarvatn, Iceland','Gullfoss, Iceland','Geysir, Iceland','Reykjavík, Iceland'] },
    { date: 'Donderdag 4 februari', daylight: { stop: 'Keflavík International Airport, Iceland', sunrise: '10:02', sunset: '17:28' }, title: 'Terugvlucht', theme: 'Een rugzak vol herinneringen', icon: '🛫', events: [['07:00','Opstaan, inpakken en kamer opruimen'],['08:30','Ontbijt'],['09:30','Vertrek naar Keflavík Airport'],['11:30','Aankomst luchthaven'],['14:45','Vlucht HV6888 → Schiphol'],['18:55','Aankomst Schiphol'],['19:30','Met de bus terug naar Bohemen'],['21:00','Verwachte aankomst op Bohemen']], route: ['Reykjavík, Iceland','Keflavík International Airport, Iceland'] }
  ],
  // Eén locatiecatalogus voor de embedded kaart en de bestaande centrale dagroutes.
  routeLocations: {
    'Keflavík International Airport, Iceland': { name:'Keflavík Airport', description:'De internationale luchthaven ligt op het vulkanische schiereiland Reykjanes in het zuidwesten van IJsland.', lat:63.997, lng:-22.624 },
    // GEO-content voorbereid; audioSrc blijft null tot er echte audio beschikbaar is.
    // visited is een standaardwaarde voor toekomstige lokale bezoekregistratie.
    'Bridge Between Continents, Iceland': {
      id:'bridge-between-continents', name:'Bridge Between Continents', lat:63.868, lng:-22.675,
      geoTheme:'platentektoniek / Mid-Atlantische Rug',
      description:'Een brug over een spleet in het vulkanische landschap van Reykjanes, bij de grens tussen twee aardplaten.',
      podcastTitle:'Waarom scheurt IJsland uit elkaar?', audioSrc:null,
      fact:'', lookTask:'', photoChallenge:'', visited:false
    },
    'Gunnuhver Geothermal Area, Iceland': {
      id:'gunnuhver', name:'Gunnuhver Geothermal Area', lat:63.820, lng:-22.686,
      geoTheme:'geothermie / vulkanisme',
      description:'Een geothermisch gebied op Reykjanes met stoompluimen en hete modderbronnen.',
      podcastTitle:'Waarom kookt de aarde hier?', audioSrc:null,
      fact:'', lookTask:'', photoChallenge:'', visited:false
    },
    'Seltún Geothermal Area, Iceland': {
      name:'Seltún Geothermal Area', lat:63.89547, lng:-22.05188,
      description:'Bij Krýsuvík op het schiereiland Reykjanes verwarmt aardwarmte het grondwater. Langs het vlonderpad zie je borrelende modderpoelen, stoom en gekleurde mineraalafzettingen.'
    },
    'Laugarvatn, Iceland': { name:'Laugarvatn', description:'Het dorp ligt aan het gelijknamige meer. Aardwarmte verwarmt bronnen langs de oever. De eerste accommodatie zit in een voormalig schoolgebouw.', lat:64.218, lng:-20.733 },
    'Seljalandsfoss, Iceland': { name:'Seljalandsfoss', description:'De Seljalandsá valt hier van een steile rotsrand die ooit deel uitmaakte van de zuidkust.', lat:63.6156, lng:-19.9886 },
    'Skógafoss, Iceland': { name:'Skógafoss', description:'De rivier Skógá valt ongeveer 60 meter over een oude klif. Het vallende water schuurt het gesteente en verspreidt nevel.', lat:63.532, lng:-19.511 },
    'Sólheimajökull, Iceland': { name:'Sólheimajökull', description:'Deze uitloper van de ijskap Mýrdalsjökull voert ijs naar een lager dal. Vulkanische as kan donkere banden op het ijs vormen.', lat:63.532, lng:-19.370 },
    'Reynisfjara, Iceland': { name:'Reynisfjara', description:'Golven vermalen donker vulkanisch gesteente tot zand. De basaltzuilen vormen zich wanneer lava afkoelt en krimpt.', lat:63.404, lng:-19.044 },
    'Vík, Iceland': { name:'Vík', description:'Het dorp ligt aan de zuidkust bij een zwart strand. Voor de kust staan de Reynisdrangar, steile rotsen van vulkanisch gesteente.', lat:63.418, lng:-19.006 },
    'Silfra, Thingvellir, Iceland': { name:'Þingvellir / Silfra', description:'Þingvellir ligt in een slenk waar de aardkorst uit elkaar trekt. De Silfra-spleet is gevuld met helder grondwater.', lat:64.255, lng:-21.124 },
    'Kerið, Iceland': { name:'Kerið', description:'In deze vulkanische krater ligt een meer. IJzerhoudend gesteente geeft delen van de kraterwand hun rode kleur.', lat:64.041, lng:-20.885 },
    'Secret Lagoon, Iceland': { name:'Secret Lagoon', description:'Gamla Laugin ligt bij Flúðir. Warm water uit geothermische bronnen voedt het bad.', lat:64.137, lng:-20.309 },
    'Gullfoss, Iceland': { name:'Gullfoss', description:'De rivier Hvítá stort in twee trappen in een diepe kloof. De rivier wordt onder meer gevoed door smeltwater van Langjökull.', lat:64.327, lng:-20.121 },
    'Geysir, Iceland': { name:'Geysir / Strokkur', description:'Heet gesteente verwarmt grondwater in het dal Haukadalur. In de geiser Strokkur bouwt druk zich op tot het water omhoog spuit.', lat:64.312, lng:-20.301 },
    'Reykjavík, Iceland': { name:'Reykjavík', description:'De hoofdstad ligt aan de baai Faxaflói. Haar naam betekent ongeveer rookbaai en verwijst naar opstijgende stoom.', lat:64.147, lng:-21.940 }
  },
  packing: {
    'Documenten': ['Paspoort / ID','Kopie paspoort ouder/verzorger','Verzekeringsbewijs','Pinpas'],
    'Kleding': ['Winterjas','Muts','Sjaal','Handschoenen','Thermokleding','Trui / hoodie','Lange mouwen','Ski- of joggingbroek','Ondergoed','Dikke sokken','Extra skisokken','Pyjama'],
    'Schoenen': ['Stevige waterdichte schoenen','Extra paar schoenen','Slippers'],
    'Zwemmen': ['Zwemkleding'],
    'Persoonlijk': ['Toilettas','Eventuele medicijnen'],
    'Elektronica': ['Telefoon','Oplader','Powerbank'],
    'Overig': ['Rugzak','Eten voor de heenreis','Spelletjes']
  },
  knowledge: [
    ['🌍','Ontstaan van IJsland','IJsland ligt op de Mid-Atlantische Rug, waar twee aardplaten uit elkaar bewegen. Magma stijgt op en stolt tot nieuw gesteente. Ook een hotspot onder het eiland zorgt voor extra magma.'],
    ['🌋','Vulkanisme','Onder IJsland zit heet magma. Als dat aan het oppervlak komt, noemen we het lava. Uitbarstingen bouwen nieuw land op, maar kunnen ook as en gevaarlijke gassen verspreiden.'],
    ['🧊','Gletsjers','Een gletsjer ontstaat als sneeuw zich jarenlang ophoopt en samengedrukt wordt tot ijs. Het ijs beweegt langzaam en schuurt dalen uit. Door opwarming verliezen veel gletsjers ijs.'],
    ['♨️','Geothermische energie','Heet gesteente verwarmt water onder de grond. IJslanders gebruiken dit warme water voor huizen en zwembaden. Stoom kan ook turbines aandrijven om elektriciteit te maken.'],
    ['🌌','Noorderlicht','Deeltjes van de zon botsen met gassen hoog in de atmosfeer. Die gassen geven licht af. Een donkere, heldere hemel maakt het makkelijker te zien; een waarneming is nooit gegarandeerd.'],
    ['🌊','Watervallen','Rivieren vallen over harde gesteentelagen of steile randen. Smeltwater van gletsjers voedt veel IJslandse rivieren. Bij Skógafoss valt het water ongeveer 60 meter naar beneden.'],
    ['🪨','Zwarte stranden','Het zwarte zand is afkomstig van vulkanisch gesteente, zoals basalt. Golven breken het gesteente in kleine korrels. Bij Reynisfjara kunnen plotseling grote golven ver het strand op komen.'],
    ['🌍','Þingvellir en aardplaten','Hier zie je de grens tussen de Noord-Amerikaanse en Euraziatische plaat. Ze bewegen langzaam uit elkaar. De spleet Silfra is gevuld met helder grondwater. Wij wandelen hier; zwemmen is geen onderdeel van het programma.'],
    ['💦','Geysir & Strokkur','Ondergronds water wordt door heet gesteente verwarmd. Door druk kan het plots omhoog spuiten. Strokkur barst meestal om de paar minuten uit. Blijf op de paden: het water is extreem heet.']
  ],
  knowledgeDetails: [
  {
    "illustration": "assets/geo-tectonic.svg",
    "alt": "Twee platen bewegen uiteen; magma vult de ruimte ertussen.",
    "explanation": "De aardkorst bestaat uit platen die langzaam bewegen. IJsland ligt op een spreidingsrug: de Noord-Amerikaanse en Euraziatische plaat bewegen uit elkaar. Magma kan via scheuren omhoog komen en afkoelen tot nieuw gesteente. De extra warmte van een hotspot helpt verklaren waarom hier een eiland boven zee ligt.",
    "field": "Bij Bridge Between Continents en Þingvellir kun je het landschap bekijken dat door deze beweging wordt gevormd. Een brug overspant een scheur; de plaatgrens is een brede zone.",
    "question": "Waarom ontstaan er juist bij een spreidingsrug veel scheuren en vulkanen?",
    "route": "dag-1"
  },
  {
    "illustration": "assets/geo-volcano.svg",
    "alt": "Magma stijgt vanuit de ondergrond op; lava stroomt over het oppervlak.",
    "explanation": "Magma is gesmolten gesteente onder de grond. Aan het oppervlak noemen we het lava. Bij het afkoelen ontstaat nieuw gesteente. Gas, de samenstelling van magma en de aanwezigheid van water beïnvloeden hoe een uitbarsting verloopt: rustig uitstromend of explosiever. Niet elke krater heeft dezelfde ontstaansgeschiedenis.",
    "field": "Bij Kerið zie je een krater met gekleurde wanden en een meer. Bekijk de vormen en kleuren zonder van het pad af te gaan.",
    "question": "Welke sporen in een landschap wijzen op vroegere vulkanische activiteit?",
    "route": "dag-3"
  },
  {
    "illustration": "assets/geo-glacier.svg",
    "alt": "Sneeuw wordt ijs; de gletsjer beweegt en voert gesteente mee.",
    "explanation": "Als er langere tijd meer sneeuw bijkomt dan er smelt, wordt sneeuw onder druk steeds dichter en uiteindelijk gletsjerijs. Door de zwaartekracht beweegt het ijs. Meegevoerd zand en stenen schuren de ondergrond. Smeltwater verplaatst materiaal verder. De balans tussen aangroei en verlies bepaalt of een gletsjer groeit of krimpt.",
    "field": "Bij Sólheimajökull kun je vanaf het veilige pad ijs, donker gesteente en smeltwater onderscheiden. Donkere strepen kunnen vulkanische as en meegevoerd materiaal bevatten.",
    "question": "Hoe kun je aan het landschap herkennen dat hier ijs heeft bewogen?",
    "route": "dag-2"
  },
  {
    "illustration": "assets/geo-energy.svg",
    "alt": "Water neemt warmte op uit heet gesteente en brengt die naar boven.",
    "explanation": "Regen- en grondwater kunnen via scheuren de ondergrond in zakken. Heet gesteente verwarmt dat water. Via bronnen of putten komt warmte weer beschikbaar. Warm water kan gebouwen verwarmen; stoom of andere technieken kunnen elektriciteit helpen opwekken. Geothermie gebruikt warmte uit de aarde, maar installaties en leidingen blijven nodig.",
    "field": "Bij Gunnuhver zie je stoom en heet water aan het oppervlak. Bij een warm bad ervaar je hoe aardwarmte kan worden gebruikt. Blijf bij geothermische gebieden op de aangegeven paden.",
    "question": "Wat is het verschil tussen aardwarmte gebruiken voor verwarming en voor elektriciteit?",
    "route": "dag-1"
  },
  {
    "illustration": "assets/geo-aurora.svg",
    "alt": "Deeltjes van de zon volgen het magnetisch veld en laten de hoge atmosfeer oplichten.",
    "explanation": "De zon zendt geladen deeltjes uit. Het magnetisch veld rond de aarde beïnvloedt hun beweging. Bij de poolgebieden kunnen deeltjes energie afgeven aan gassen hoog in de atmosfeer. Die gassen stralen vervolgens licht uit. Onder meer het soort gas en de hoogte beïnvloeden de kleur. Bewolking en lichtvervuiling kunnen het zicht blokkeren.",
    "field": "Gebruik Aurora Watch om actuele bronnen te bekijken. Een verwachting is geen garantie: ook met activiteit heb je een donkere, heldere hemel nodig.",
    "question": "Waarom is een hoge verwachting alleen niet genoeg om het noorderlicht te zien?",
    "route": "aurora"
  },
  {
    "illustration": "assets/geo-waterfall.svg",
    "alt": "Een rivier stroomt over een rand; water en meegevoerd materiaal eroderen het gesteente.",
    "explanation": "Water zoekt onder invloed van de zwaartekracht de weg naar beneden. Waar een rivier een steile rand passeert, kan een waterval ontstaan. Hard en zacht gesteente slijten verschillend. Water en meegenomen zand of stenen kunnen de ondergrond uithollen. Nevel ontstaat wanneer vallend water uiteenvalt in kleine druppels.",
    "field": "Bij Seljalandsfoss en Skógafoss zie je verschillende watervalvormen. Let vanaf het veilige pad op nevel, de rand en de plek waar het water neerkomt.",
    "question": "Waar verwacht je de meeste slijtage: bovenaan, in de wand of onderaan? Leg uit.",
    "route": "dag-2"
  },
  {
    "illustration": "assets/geo-basalt.svg",
    "alt": "Afkoelende lava vormt basalt; golven maken er stenen en zand van.",
    "explanation": "Basalt is donker vulkanisch gesteente. Als lava afkoelt, krimpt het gesteente en kunnen scheuren ontstaan. Zo kunnen zuilen worden gevormd. Golven breken en verplaatsen gesteente tot kleinere stukken en zand. Een zwart strand is dus een landschap waarin vulkanisme en kustprocessen samen zichtbaar zijn.",
    "field": "Bij Reynisfjara kun je basaltzuilen en zwart zand herkennen. Blijf ruim uit de buurt van de zee: onverwacht grote golven kunnen ver het strand op komen.",
    "question": "Welke twee processen zijn nodig om van lava een zwart zandstrand te maken?",
    "route": "dag-2"
  },
  {
    "illustration": "assets/geo-rift.svg",
    "alt": "De aardkorst rekt uit; langs breuken zakken delen van het landschap.",
    "explanation": "Als platen uit elkaar bewegen, wordt de aardkorst uitgerekt. Gesteente kan daarbij langs breuken verschuiven. Delen kunnen ten opzichte van hun omgeving zakken, zodat een slenk ontstaat. De beweging is langzaam, maar maakt op lange termijn grote vormen in het landschap. Spleten kunnen zich met grondwater vullen.",
    "field": "Bij Þingvellir zie je breuken en hoogteverschillen. Silfra bevat helder grondwater. We wandelen hier; zwemmen hoort niet bij ons programma.",
    "question": "Wat vertellen een steile breukwand en een lager gelegen strook over de beweging van het gesteente?",
    "route": "dag-3"
  },
  {
    "illustration": "assets/geo-geyser.svg",
    "alt": "Water wordt onder druk verhit; stoomexpansie duwt water omhoog.",
    "explanation": "Een geiser heeft warmte, water en een geschikt ondergronds stelsel van gangen nodig. Onder druk kan water extra heet worden. Als druk verandert en stoom ontstaat, zet die sterk uit. Daardoor wordt water naar boven geduwd. Na de uitbarsting kan het stelsel zich opnieuw vullen en begint het proces weer.",
    "field": "Bij Strokkur kun je vanaf het afgezette pad letten op de waterbel vlak vóór een uitbarsting. Blijf achter de afzetting: het water is extreem heet.",
    "question": "Waarom kan een geiser niet op iedere plek met warm water ontstaan?",
    "route": "dag-4"
  }
],
  facts: ['IJsland heeft geen inheemse landreptielen.', 'Reykjavík betekent ongeveer “rookbaai”.', 'Het IJslandse parlement werd in 930 bij Þingvellir opgericht.', 'In februari zijn de dagen kort: perfect om de donkere hemel te bekijken.', 'Het woord “geiser” komt van de IJslandse naam Geysir.'],
  // Voeg afleveringen toe: { title: 'Aflevering 1', description: '...', src: 'audio/aflevering-1.mp3' }
  geo: {
    startDate: '2027-01-31',
    badge: 'GEO FUTURE ROUTE · ICELAND 2027',
    locations: [
      { id:'solheimajokull', routeName:'Sólheimajökull', name:'Sólheimajökull', latitude:63.532, longitude:-19.370, theme:'ice', label:'Gletsjers & klimaat', symbol:'🧊', fact:'Donkere strepen in het ijs kunnen bestaan uit vulkanische as en gesteente.', task:'Zoek vanaf het veilige pad naar sporen die het bewegende ijs in het landschap achterlaat.' },
      { id:'geysir', routeName:'Geysir', name:'Geysir & Strokkur', latitude:64.312, longitude:-20.301, theme:'heat', label:'Geothermie', symbol:'♨️', fact:'Het woord geiser is afgeleid van de naam Geysir.', task:'Observeer een uitbarsting van Strokkur vanaf het afgezette pad. Welke stappen zie je vóór de waterkolom?' },
      { id:'kerid', routeName:'Kerið', name:'Kerið', latitude:64.041, longitude:-20.885, theme:'lava', label:'Vulkanisme', symbol:'🌋', fact:'De rode kraterwanden danken hun kleur onder meer aan ijzerhoudend gesteente.', task:'Vergelijk de kleuren van de kraterwand, het water en de begroeiing. Welke processen zouden ze verklaren?' },
      { id:'thingvellir', routeName:'Silfra', name:'Þingvellir / Silfra', latitude:64.255, longitude:-21.124, theme:'tectonic', label:'Aardplaten & breuklijnen', symbol:'🗺️', fact:'Hier bewegen de Noord-Amerikaanse en Euraziatische plaat uit elkaar.', task:'Zoek vanaf het wandelpad naar scheuren en hoogteverschillen. Schets hoe twee platen uit elkaar bewegen.' },
      { id:'skogafoss', routeName:'Skógafoss', name:'Skógafoss', latitude:63.532, longitude:-19.511, theme:'water', label:'Water & erosie', symbol:'🌊', fact:'Skógafoss valt ongeveer 60 meter naar beneden.', task:'Kijk waar nevel ontstaat en waar water het gesteente raakt. Waar verwacht je de meeste erosie?' },
      { id:'reynisfjara', routeName:'Reynisfjara', name:'Reynisfjara', latitude:63.404, longitude:-19.044, theme:'nature', label:'Kust & vulkanisch landschap', symbol:'🌱', fact:'De basaltzuilen ontstonden toen lava afkoelde en kromp.', task:'Bekijk de vormen van de basaltzuilen vanaf veilige afstand. Blijf ruim uit de buurt van de zee.' }
    ]
  },
  photos: { shared: { url: 'https://fmoldagpadlcqmboxdxc.supabase.co', key: 'sb_publishable_L3TLXiNizbN9cF-IzlTsxw_Kiw433pp' }, enabled: false, entries: [], moderationRequired: true },
  push: { enabled: false, topics: ['Verzamelen en vertrek', 'Programmawijzigingen', 'Foto-opdrachten', 'Bus Battle', 'Aurora-alerts', 'Berichten van begeleiders'] },
  aurora: { location: 'Laugarvatn', latitude: 64.217, longitude: -20.733, officialURL: 'https://en.vedur.is/weather/forecasts/aurora/', kpURL: 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json', weatherURL: 'https://api.open-meteo.com/v1/forecast' },
  games: {
    quiz: [
      { question: 'Welk gesteente maakt het strand van Reynisfjara zwart?', options: ['Basalt', 'Krijt', 'Marmer'], answer: 0, explanation: 'Basalt ontstaat uit afgekoelde lava.' },
      { question: 'Welke twee aardplaten ontmoeten elkaar bij Þingvellir?', options: ['Afrikaanse en Pacifische', 'Noord-Amerikaanse en Euraziatische', 'Antarctische en Indische'], answer: 1, explanation: 'De Noord-Amerikaanse en Euraziatische plaat bewegen hier uit elkaar.' },
      { question: 'Waar komt geothermische warmte vandaan?', options: ['Van wind', 'Uit zeewater', 'Uit heet gesteente onder de grond'], answer: 2, explanation: 'Heet gesteente verwarmt grondwater.' },
      { question: 'Wat doe je bij Reynisfjara?', options: ['De golven opzoeken', 'Ruim afstand houden van zee', 'Op natte rotsen klimmen'], answer: 1, explanation: 'Sneaker waves kunnen plotseling ver het strand op komen.' },
      { question: 'Wat heb je nodig om noorderlicht goed te zien?', options: ['Een donkere, heldere hemel', 'Zon en wolken', 'Een volle maan'], answer: 0, explanation: 'Donkerte en weinig bewolking helpen, maar geven geen garantie.' }
    ],
    bingo: ['Waterval', 'Schaap', 'Paard', 'Zwart strand', 'Berg met sneeuw', 'Brug', 'IJslandse vlag', 'Lava', 'Kerk', 'Warme bron', 'Bus', 'Regenboog', 'Gletsjer', 'Vulkanisch gesteente', 'Zee', 'Wolk'],
    places: [{ clue: 'Ik ben een zwart strand met basaltzuilen. Mijn golven zijn gevaarlijk.', answer: 'Reynisfjara' }, { clue: 'Bij mij zie je aardplaten uit elkaar bewegen. Silfra ligt hier.', answer: 'Þingvellir' }, { clue: 'Mijn water spuit om de paar minuten omhoog.', answer: 'Strokkur' }, { clue: 'Ik ben een waterval van ongeveer 60 meter hoog aan de zuidkust.', answer: 'Skógafoss' }],
    words: ['Gletsjer', 'Noorderlicht', 'Geysir', 'Vulkaan', 'Laugarvatn', 'Waterval', 'Basalt', 'Reykjavík', 'Aardplaat', 'Thermokleding', 'Secret Lagoon', 'Zwart strand', 'Lunchpakket', 'Powerbank', 'Schiphol'],
    challenges: ['Bedenk met je buur drie verschillen tussen IJsland en Nederland.', 'Maak samen een mini-verhaal met de woorden lava, ijs en rugzak.', 'Leg in één minuut uit hoe een geiser werkt.', 'Spot drie verschillende soorten landschap vanuit je busstoel.']
  },
  episodes: []
};
