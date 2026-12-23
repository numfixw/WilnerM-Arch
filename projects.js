// Every project on the site lives here. To add one, copy a block, change the
// text, and put its images in the img folder (name.webp plus a smaller name-s.webp).
// size: "wide", "half" or "third" sets how large the project appears on the home page.
// year: 1 to 4 for college years, 0 for high school. It groups the home page.
// In "body", a figure is [image, caption, size], and size may be left out for full width.
const PROJECTS = [
{
  id: "balance", title: "Balance, Pool Center", line: "Public pool in Soundview, Bronx. Fall 2026",
  color: "#e4570b", ink: "#1b0a00", cover: "balance-perspective", alt: "Section perspective of Balance Pool Center, showing the sawtooth roof, the pool and the spiral stair",
  size: "wide", year: 4,
  facts: { Location: "Soundview, Bronx", Type: "Public pool center, three levels", Course: "ARCH 401, Prof. David Wallace", Year: "Fall 2026" },
  text: "Balance is organized around two routes, wet and dry. Visitors go straight from the entrance to the bleachers, while swimmers follow the inside edge of the building to the lockers and the pool. The roof slopes up in sawtooth steps so sunlight reaches deeper into the building.",
  body: [
    ["balance-perspective","Longitudinal section perspective. The sawtooth roof brings light over the pool, and the stair links all three levels."],
    ["balance-pool","The pool hall, under exposed roof trusses.","half"],
    ["balance-stair","The spiral stair at reception.","half"],
    ["balance-water","The pool, rendered in D5 in a watercolor style."],
    {"h":"Drawings"},
    ["balance-plan1","Ground floor","third"],
    ["balance-plan2","Second floor","third"],
    ["balance-plan3","Third floor","third"],
    ["balance-east","East elevation, along the pool hall."],
    ["balance-elevation","Transverse section above, south elevation below.","half"],
    ["balance-detail","Elevation cutout and wall section, from footing to roof.","half"],
    ["balance-chunk","Chunk model of the pool facade, assembled and exploded.","half"],
    ["balance-structure","Steel frame, with trusses spanning the pool.","half"],
    {"h":"Isometric diagrams"},
    ["balance-iso-parti","Parti."],
    ["balance-iso-struct","Exploded structure."],
    ["balance-iso-cores","Circulation and egress through the cores."],
    {"h":"Light and energy"},
    {"p":"These studies come from my Architecture and Simulation board. I used ClimateStudio for climate and daylight and EnergyPlus for energy."},
    ["sim-weather","Temperature, humidity, sun and wind for the site."],
    ["sim-climate","Climate baseline and sun path.","half"],["sim-shading","Shading at the summer and winter solstices, and wind.","half"],
    ["sim-irradiance","Sun on each surface in the heating and cooling seasons."],
    {"h":"Daylight and glare"},
    {"p":"I tested three types of glass. Cool-Lite Skin 146 II brought the average light level down from 1,008 to 651 lux, and cut the area with too much direct sun from 28% to 11%."},
    ["sim-glazing","The three glass types."],
    ["sim-daylight","Daylight results for each glass, left to right.","half"],["sim-glare","Glare at the reception and on the pool deck.","half"],
    {"h":"Energy and carbon"},
    ["sim-envelope","Wall build-up, checked for heat and moisture."],
    ["sim-heat","Which spaces need the most heat."],
    {"steps":[["Gas boilers",0,158,"end"],["Heat recovery",125,33],["Heat pumps",71,54],["Better cooling",69,2],["Pool cover and light dimming",64,5],["Optimized design",0,64,"end"]],"max":158,"title":"Energy use drops 59%","note":"Site energy in kBtu per square foot a year, simulated in EnergyPlus from the Rhino model. Opening hours, visitor numbers, water temperature and equipment efficiencies are assumed."},
    ["sim-uses","Where the energy goes, and month by month.","half"],["sim-night","Electric light in the pool hall at night.","half"],
    ["sim-humidity","A year of humidity in the pool hall."],
    ["sim-carbon","Carbon emissions against New York City's Local Law 97 limits.","half"],["sim-solar","How much of the demand rooftop solar covers.","half"]
  ]
},
{
  id: "bagneux", title: "Piscine de Bagneux", line: "Performance study of a pool by Dominique Coulon & Associés. Fall 2026",
  color: "#00808f", cover: "bagneux-glare", alt: "Cutaway model of the Bagneux pool with glare results on the floor", size: "third", year: 4,
  facts: { "Building by": "Dominique Coulon & Associés", Location: "Bagneux, France", Course: "ARCH 413", Year: "Fall 2026" },
  text: "Before designing my own pool I studied one that is already built. I modeled the Piscine de Bagneux in Rhino and tested its daylight, glare and energy use. The building is the work of Dominique Coulon & Associés. The Rhino model and the daylight studies are mine.",
  body: [
    ["bagneux-glare", "Where glare is felt on the pool deck."],
    { p: "The main pool gets some glare in the middle of the day. I tried three types of glass, and Solarban 60 triple glazing lowered the glare most while keeping the view." },
    ["bagneux-daylight", "Daylight results for Starphire single, Solarban 60 and Sungate 460 glass."],
    ["bagneux-ext1","My model of the building, glazed side.","half"],
    ["bagneux-ext2","My model, from above.","half"],
    ["bagneux-end","End view of the model."],
    ["bagneux-int1","Across the pools.","third"],
    ["bagneux-int2","Along the main pool and bleachers.","third"],
    ["bagneux-int3","Pool hall toward the bleachers.","third"],
    { steps: [["Gas boilers", 0, 225, "end"], ["Heat recovery", 166, 59], ["Heat pumps", 74, 92], ["Better cooling", 73, 1], ["Pool cover and light dimming", 68, 5], ["Optimized version", 0, 68, "end"]],
      max: 225, title: "Heating is where the energy goes",
      note: "Site energy in kBtu per square foot a year, simulated in EnergyPlus with Paris weather. Opening hours, visitor numbers, water temperature and equipment efficiencies are assumed." }
  ]
},
{
  id: "digital-tools", title: "Digital Tools", line: "Posters, patterns and covers. Fall 2026",
  color: "#f2c500", ink: "#14100a", cover: "digital-colombia", alt: "Subway mosaic sign reading Colombia", size: "third", year: 4,
  facts: { Type: "Graphic design", Course: "ARTC 201", Year: "Fall 2026" },
  text: "Weekly exercises in shape, color, pattern and composition, moving between hand drawing and digital work.",
  body: [
    ["digital-colombia", "A subway station sign for Colombians in New York, myself included."],
    ["digital-gris", "A cubist painting taken apart and rebuilt as three new compositions, each telling a different story."],
    ["digital-grammar", "Shape grammar made by tracing photos onto a grid.", "half"],
    ["digital-marks", "New drawings made from the same shapes.", "half"],
    ["digital-albums", "Reworked album covers for marroW by brakence, Body High by Lucki and In Rainbows by Radiohead. Class exercise."]
  ]
},
{
  id: "empty-homes", title: "Empty Homes", line: "Housing research. Fall 2026",
  color: "#2b32a0", cover: "empty-homes", alt: "Presentation slide showing a dark luxury tower above lit apartment buildings", size: "third", year: 4,
  facts: { Type: "Case study and presentation", Course: "ICSS 308", Year: "Fall 2026" },
  text: "Why does New York keep building towers that sit empty while people nearby cannot pay rent? This case study compares luxury condos in Manhattan with renters in Soundview, the Bronx neighborhood where Balance is set. It argues for building more homes, taxing empty ones and funding rent vouchers.",
  body: [["empty-homes", "Opening slide, with its sources listed on the slide."]]
},
{
  id: "paper-falling", title: "Paper Falling", line: "Theater. Spring 2026",
  color: "#7b3fd1", cover: "theater-street", alt: "Theater with folded concrete walls under a curving steel lattice", size: "half", year: 3,
  facts: { Type: "Theater with classrooms and gallery, five levels", Course: "Third-year studio, Prof. Nolan", Year: "Spring 2026" },
  text: "Paper falling is like a dance, with gravity as the partner. I dropped paper through a wire cube, recorded each fall, and used the shapes to form the building. It holds that movement in mid-air, in slow motion, because the only way to capture gravity is to suspend it.",
  body: [
    ["theater-dusk","The facade at dusk."],
    ["theater-hall","Inside the auditorium, where the falling sheets become the ceiling.","half"],
    ["theater-top","View from above.","half"],
    {"h":"Drawings"},
    ["theater-section","Section through the auditorium, with classrooms above."],
    ["theater-plans","Bird's eye view and five floor plans."],
    ["theater-east","East elevation","half"],
    ["theater-west","West elevation","half"],
    {"h":"Process"},
    ["theater-fall","Falls layered into one image.","third"],
    ["theater-sequence","Nine separate falls through the cube.","third"],
    ["theater-sketches","Sketches moving from falling sheets to a building.","third"]
  ]
},
{
  id: "cascading-house", title: "Cascading House", line: "Apartment building. Fall 2025",
  color: "#1170cf", cover: "cascade-street", alt: "Stepped white apartment building seen from the street corner", size: "half", year: 3,
  facts: { Type: "Residential building", Course: "Third-year studio, Prof. Melis", Year: "Fall 2025" },
  text: "An apartment building that steps down in terraces. After the midterm I redesigned the whole massing. Le Corbusier's Unité d'Habitation and Marvel Architects' Pierhouse informed the two sides: perforated steel panels on one, exposed structure and glass railings on the other.",
  body: [
    ["cascade-facade","The exposed structure."],
    ["cascade-terraces","Terraces from above.","half"],
    ["cascade-court","The inner court.","half"],
    ["cascade-screen","The perforated steel side."],
    {"h":"Drawings"},
    ["cascade-plans","Floor plans and sections."],
    ["cascade-exploded","Exploded view of the structure and facade layers.","half"],
    ["cascade-sun","Sun and wind diagram.","half"],
    {"h":"Environmental study"},
    {"p":"In Environmental Systems II, in spring 2026, I tested this building's wall and shading. A redesigned wall assembly doubled its thermal resistance. More shading on a top-floor terrace lowered its sun exposure from almost 1,200 to about 970 in ClimateStudio."},
    ["cascade-climate","Terrace shading before, left, and after, right."],
    {"h":"Process"},
    ["cascade-concept","From a block to the final form, step by step.","half"],
    ["cascade-sketches","First sketches of the grid and massing.","half"],
    ["cascade-hand","Massing model.","half"],
    ["cascade-model","Sectional model.","half"]
  ]
},
{
  id: "one-liberty", title: "One Liberty Plaza", line: "Team of four. Spring 2026. Tower view by Isabella Zafeiropoulou",
  color: "#4a46c9", cover: "liberty-tower", credit: "Tower view with the curtain wall, drawn by Isabella Zafeiropoulou.", alt: "Axonometric drawing of the One Liberty Plaza tower with its curtain wall", size: "half", year: 3,
  facts: { "Building by": "SOM, 1973", Location: "One Liberty Street, New York", Course: "Construction Documents, Prof. Nicholas Soniprasad", Team: "Four students", Year: "Spring 2026" },
  text: "A construction document set for an existing office tower by SOM, made by a team of four. The set covers floor plans, ceiling plans, elevations, wall types, details and axonometrics of the building systems.",
  body: [
    {"h":"Drawings"},
    {"p":"I drafted all of the drawings in this section myself, in Revit."},
    ["liberty-finish","Finish plan, 18th floor."],
    ["liberty-section","Building sections."],
    ["liberty-wm1","Floor edge, wall and curtain wall details.","half"],
    ["liberty-wm2","Column and mullion details.","half"],
    {"h":"Systems"},
    ["liberty-circ","Vertical circulation and exit routes.","half"],
    ["liberty-furn","Furniture and doors, 18th floor.","half"],
    ["liberty-floors","Cores and stairs, ground to top. Team sheet with no initials.","half"]
  ]
},
{
  id: "isolated-park", title: "Isolated Park?", line: "Short film. Spring 2026",
  color: "#1d7a48", cover: "film-path", alt: "Path through a park at sunset", size: "mini", year: 3,
  facts: { Type: "Short film, 5 min 16 s", Year: "Spring 2026" },
  text: "A film about how a city park separates itself from the city. Its walls are the first line of defense, and its trees are barriers against sound. As you walk down into it, the ground under your feet turns from concrete to grass.",
  body: [["film-title", "Still from the film.", "half"], ["film-lake", "Still from the film.", "half"]]
},
{
  id: "park-gallery", title: "Gallery in Central Park", line: "Gallery and library. Spring 2025",
  color: "#c22d70", cover: "park-gallery", alt: "A parent and child walking into a sunlit concrete gallery", size: "third", year: 2,
  facts: { Location: "Central Park, New York", Type: "Gallery, library and cafe", Course: "ARCH 202, Prof. Christian Bailey", Year: "Spring 2025" },
  text: "A gallery and library set into the landscape of Central Park. I started by studying Tadao Ando's Chichu Art Museum, and took from it the way he frames light and lets shapes interlock. The volumes cut into the ground and open toward the water.",
  body: [
    ["park-bird","The building in the park."],
    ["park-front","Front view from the water.","half"],
    ["park-hall","Gallery","half"],
    ["park-library","Library lobby","half"],
    ["park-cafe","Gallery looking out to the bridge","half"],
    ["park-kitchen","Outdoor cafe"],
    {"h":"Drawings"},
    ["park-section","Transverse section."],
    ["park-plans","Plans, sections and views."],
    {"h":"Model and site"},
    ["park-model","Final physical model.","half"],
    ["park-topo","Layers of the site.","half"]
  ]
},
{
  id: "artist-house", title: "House for an Artist", line: "House in Red Hook for Refik Anadol. Fall 2024",
  color: "#c1123f", cover: "house-light", alt: "Pool room with a red wall and a shaft of daylight", size: "third", year: 2,
  facts: { Location: "Red Hook, Brooklyn", Type: "House and studio, four levels", Course: "ARCH 201, Prof. Viren Brambhatt", Year: "Fall 2024" },
  text: "A house for the media artist Refik Anadol, developed from a study of Luis Barragán's house and studio. Walls and planes separate the private rooms from the public ones, and openings are placed so daylight and color shape each space.",
  body: [
    ["house-cut","Section perspective."],
    ["house-studio","Studio","half"],
    ["house-bedroom","Bedroom","half"],
    ["house-corridor","Corridor","half"],
    ["house-garden","Interior garden","half"],
    {"h":"Walkthroughs"},
    {"links":[["Watch the public walkthrough","https://youtu.be/BcE0oSBWwoE"],["Watch the private walkthrough","https://youtu.be/yeohfrNjvdw"]]},
    {"h":"Drawings"},
    ["house-section","Longitudinal section."],
    ["house-plans","Floor plans with circulation."],
    ["house-axon","Exploded section of the four levels."],
    {"h":"Process"},
    ["house-parti","Parti: the house split along its axis.","half"],
    ["house-model","Physical model, floors 1 to 4.","half"]
  ]
},
{
  id: "shell", title: "Shell Structure", line: "Structures project, team of three. Fall 2024",
  color: "#d5a94f", ink: "#14100a", cover: "shell-elevation", alt: "Elevation of a curved reinforced shell", size: "third", year: 2,
  facts: { Type: "Reinforced shell", Course: "ARCH 340", Team: "Three students", Year: "Fall 2024" },
  text: "A curved shell designed with two classmates, drawn from its outer surface down to the layers of reinforcing bar inside it.",
  body: [
    ["shell-elevation","Structure elevation."],
    ["shell-section","Section perspective."],
    ["shell-exploded","Layers of reinforcement."]
  ]
},
{
  id: "sunken-vessels", title: "Sunken Vessels", line: "Bathhouse. Spring 2024",
  color: "#f29a1f", ink: "#14100a", cover: "bath-hot", alt: "Hot pool seen past carved curved walls and stairs in warm light", size: "half", year: 1,
  facts: { Type: "Bathhouse", Course: "AAID 102, Prof. Blake Smith", Year: "Spring 2024" },
  text: "This began with a Juan Gris painting. I traced its shapes, built them into volumes that tell three scenes, and carved those volumes into a bathhouse of pools, passages and stairs lit from above.",
  body: [
    ["bath-hot","Hot pool"],
    ["bath-pool","Round pool","half"],
    ["bath-passage","Passage","half"],
    ["bath-stair","Stair passage","half"],
    ["bath-dive","Deep dive pool","half"],
    {"h":"Drawings"},
    ["bath-exploded","Exploded axonometric with views."],
    ["bath-sections","Plans and sections."],
    ["bath-iso","The carved block.","half"],
    ["bath-model","Physical model.","half"]
  ]
},
{
  id: "ritual-house", title: "Ritual House", line: "House for two rituals. Fall 2023",
  color: "#8d347c", cover: "ritual-iso", alt: "Isometric drawing of the ritual house inside its site setbacks", size: "half", year: 1,
  facts: { Type: "House for two rituals", Course: "AAID 101", Year: "Fall 2023" },
  text: "My first studio project: a house by the water shaped around two sets of daily actions, the horizon ritual and the sky ritual.",
  body: [
    ["ritual-iso","Isometric."],
    ["ritual-interior","Interior."],
    ["ritual-stair","","half"],["ritual-window","","half"],["ritual-room","","third"],["ritual-light","","third"],["ritual-door","","third"],
    ["ritual-views","Views through the house.","half"],["ritual-views2","","half"],
    {"h":"Drawings"},
    ["ritual-plan","Plan.","half"],["ritual-sections","Transverse and longitudinal sections.","half"],
    ["ritual-exploded","Exploded isometric.","half"],["ritual-collage","Collage.","half"],
    ["ritual-diagrams","Diagrams: circulation, sun, orientation, program, geometry and structure."],
    {"h":"Process"},
    ["ritual-bodies","Body studies for each ritual."],
    ["ritual-horizon","Horizon ritual volume.","half"],["ritual-sky","Sky ritual volume.","half"],
    ["models-one","Study model.","half"],["models-two","Study model.","half"]
  ]
},
{
  id: "evesham-house", title: "Suburban House", line: "Independent project. High school",
  color: "#44771c", cover: "home-views", alt: "Renderings of a large house among autumn trees", size: "half", year: 0,
  facts: { Location: "Evesham, New Jersey", Type: "Three-story house", Course: "High school independent project" },
  text: "My first full house design: a modern three-story house with greenery, large windows, a dark exterior and a cream interior.",
  body: [
    ["home-rooms","Rooms and interior gardens."],
    ["home-plans","Floor plans."],
    {"h":"Process"},
    ["home-massing","Sketches and massing.","half"]
  ]
}
];

// Width and height of each image, so pages do not jump while loading.
const SIZES = {"balance-east":[2400,694],"sim-climate":[1816,525],"sim-weather":[1816,1283],"sim-shading":[1816,935],"sim-irradiance":[1816,1317],"sim-glazing":[1806,897],"sim-daylight":[1825,1853],"sim-glare":[1822,1217],"sim-night":[1795,660],"sim-heat":[1795,816],"sim-uses":[1795,446],"sim-humidity":[1795,322],"sim-carbon":[1795,642],"sim-solar":[1668,562],"sim-envelope":[1821,1143],"ritual-interior":[2400,1553],"ritual-stair":[2400,1553],"ritual-window":[2400,1553],"ritual-room":[2400,1553],"ritual-light":[2400,1553],"ritual-door":[2400,1553],"ritual-views":[2400,1553],"ritual-views2":[2400,1553],"ritual-iso":[2400,1553],"ritual-exploded":[1601,2400],"ritual-plan":[1601,2400],"ritual-sections":[1601,2400],"ritual-diagrams":[2400,1553],"ritual-collage":[1601,2400],"ritual-bodies":[2400,1553],"ritual-horizon":[2400,1553],"ritual-sky":[2400,1553],"balance-water":[2400,1372],"balance-iso-cores":[2400,944],"balance-iso-parti":[2400,944],"balance-iso-struct":[2360,992],"liberty-circ":[2400,1461],"liberty-furn":[2400,1330],"liberty-finish":[2400,1736],"liberty-wm1":[2400,1896],"liberty-wm2":[2400,1907],"bagneux-ext1":[1453,743],"bagneux-ext2":[1028,728],"bagneux-int1":[1279,487],"bagneux-int2":[1052,489],"bagneux-int3":[1053,502],"bagneux-end":[2400,941],"balance-pool":[2400,1350],"theater-street":[2400,1600],"theater-top":[2400,1886],"balance-stair":[2400,988],"balance-perspective":[2400,855],"balance-structure":[1300,790],"balance-elevation":[1495,872],"balance-detail":[1310,801],"balance-chunk":[1146,818],"balance-plan1":[1283,947],"balance-plan2":[1283,947],"balance-plan3":[1283,947],"theater-sketches":[2400,1517],"theater-fall":[1138,1918],"theater-sequence":[1466,1975],"theater-plans":[2400,1301],"theater-section":[2400,1215],"theater-east":[2400,1068],"theater-west":[2400,994],"theater-hall":[2400,1552],"theater-dusk":[2400,1516],"digital-grammar":[1260,1273],"digital-gris":[2400,1080],"digital-marks":[2031,1597],"digital-albums":[2400,770],"digital-colombia":[1473,833],"empty-homes":[2400,1350],"bagneux-daylight":[2400,2217],"bagneux-glare":[2400,1265],"film-lake":[1920,1080],"film-path":[1920,1080],"film-title":[1920,1080],"cascade-street":[1885,1245],"cascade-sketches":[2400,1343],"cascade-hand":[1068,1454],"cascade-concept":[2132,1347],"cascade-exploded":[1516,1464],"cascade-plans":[2400,1363],"cascade-sun":[2400,1383],"cascade-model":[1936,1404],"cascade-terraces":[2400,1413],"cascade-facade":[2400,1413],"cascade-court":[2400,1413],"cascade-screen":[2400,1413],"cascade-climate":[2400,702],"liberty-tower":[1950,1411],"liberty-floors":[1549,1668],"park-bird":[2400,1305],"park-gallery":[2400,1413],"park-hall":[2400,1413],"park-library":[2400,1413],"park-cafe":[2400,1413],"park-front":[2400,1413],"park-kitchen":[2400,1413],"park-section":[2400,1368],"park-model":[2400,1447],"park-plans":[2400,1278],"park-topo":[2080,1514],"house-light":[2400,1413],"house-bedroom":[2400,1413],"house-corridor":[2400,1413],"house-garden":[2400,1413],"house-studio":[2400,1413],"house-axon":[2400,1420],"house-model":[2400,1300],"house-section":[2400,1144],"house-plans":[2400,1322],"house-cut":[954,1238],"house-parti":[2203,1229],"bath-pool":[2400,1413],"bath-dive":[2400,1413],"bath-passage":[2400,1413],"bath-stair":[2400,1413],"bath-hot":[2400,1413],"bath-model":[2400,1502],"bath-iso":[1248,1346],"bath-exploded":[2400,1378],"bath-sections":[2400,1446],"shell-section":[2400,988],"shell-elevation":[2400,1398],"shell-exploded":[2400,1398],"models-one":[2080,1448],"models-two":[2080,1448],"home-views":[1475,732],"home-rooms":[2400,1162],"home-plans":[2400,1350],"home-massing":[2400,1350],"liberty-section":[1798,2059]};
