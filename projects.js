// ===== SITE DATA: edit this (it's the only file you need to touch) =====
window.SITE = {
  name: "Albert Marimon",
  location: "Barcelona",                      // "" to hide it
  photo: "",                                  // e.g. "photo.jpg" (put it in the repository). Empty = no photo
  intro: "I studied Political Science with a specialisation in International Relations because I wanted to understand how the world is put together: who decides, who cooperates, and why borders keep mattering. I've never stopped asking those questions, and history is where I keep looking for the answers.\n\nTransport and mobility are a different passion, and a very practical one. I see them as engines of society and the economy: they connect people, markets and regions, and they decide who gets access to what. Done well, they can make Europe better connected, more resilient and with far more room to grow. That's why I work today in innovation in sustainable mobility, a vocation I believe has to be built at a European level, because mobility doesn't stop at national borders and neither should the way we plan it.",
  projectsIntro: "I use AI and my own know-how to build apps tailored to what I actually need, both for fun, like flight planning, and for work, like project management. They're tools I fully control: built from scratch with AI, and running on Cloudflare with their own database and worker. No templates, no compromises, and no waiting for someone else's roadmap.",
  linkedin: "https://www.linkedin.com/in/albert-marimon/",
  email: "albertmarimongarcia@gmail.com"                  // shown in the Contact pop-up
};

// Each SECTION is a tab inside Pet Projects.
// barPx: height (in px, on a 1080p video) of the white bar at the top and at the bottom, cropped on the page.
// videoFile: own video inside the "videos" folder.  video: YouTube ID (after "v=").  demo: optional link.
window.SECTIONS = [
  {
    id: "flight-simulator",
    title: "Flight Simulator",
    note: "Flight planning is where this started. Most of the flight planning tools out there fall short, and the really good ones sit behind a paywall and still don't work the way I think. So I built my own, tailored to how I plan and fly. They're the tools I use in my spare time whenever I sit down to fly.",
    projects: [
      {
        title: "Flight Plan Simulator",
        description: "Flight plan simulator with a route engine for waypoints, approaches and landings.",
        tags: ["Aviation", "Routes"],
        videoFile: "videos/flight-plan-simulator.mp4",
        barPx: 24,
        video: "",
        demo: ""
      },
      {
        title: "MCDU Simulator",
        description: "Airbus A320neo MCDU trainer to practise entering the flight plan.",
        tags: ["Aviation", "A320neo"],
        videoFile: "videos/mcdu-simulator.mp4",
        barPx: 68,
        video: "",
        demo: ""
      }
    ]
  },
  {
    id: "project-management",
    title: "Project Management Tool",
    note: "I've tried plenty of project management tools: Notion, Asana, endless spreadsheets. In the end I decided to build one tailored to me and to the way I manage projects. This is it.",
    disclaimer: "The video of the Project Management Tool is a test sample, made on purpose so I don't show my current projects or real data.",
    projects: [
      {
        title: "ProPlann",
        description: "Project management and planning tool.",
        tags: ["Management", "Planning"],
        videoFile: "videos/proplann.mp4",
        barPx: 122,
        video: "",
        demo: ""
      }
    ]
  }
];

// ===== Talks & Writing =====
// type goes in "tags" (e.g. "Talk", "Article").  video: YouTube ID, start: second where the video begins.
// For an article: no video, just link: "https://..." and linkLabel: "Read it".
window.WRITING = [
  {
    title: "Nemify. Datos que mueven territorios :: Nemi",
    description: "Published by MLC ITS Euskadi, the mobility and logistics cluster of the Basque Country.",
    tags: ["Talk"],
    video: "BkkroLnv0vs",
    start: 303
  }
];

// Career timeline. Words in {{double braces}} are highlighted.
window.CAREER = [
  { year: "2018", title: "Politics, history and a first taste of work", paras: [
    "Growing up with a deep interest in politics and history, I went on to study {{Political Science and Public Administration}} at the {{UAB}}. There I sharpened my {{critical thinking}}, my {{long-term strategic vision}} and my breadth of perspective, and I specialised in {{International Relations}} and international politics.",
    "Over those years I worked first as a salesperson and then as {{Store Manager}} at {{Buff}}, a mountain-fashion company based in Igualada, near Barcelona. I also started a small {{online business}} selling home products with a technological twist, and worked as a {{Banking Officer}} at {{CaixaBank}}, supporting daily banking operations."
  ]},
  { year: "2022", title: "A turn towards business and innovation", paras: [
    "Then came a hard decision: I stepped aside from a career in politics and made it my hobby instead. I went on to study a {{Master's in Creation and Management of Innovative Companies}} at the {{University of Barcelona}}. Already with a solid grounding in economics, I strengthened my business skills, from {{business model design}} to {{strategic planning}}.",
    "That winter I joined {{ACCIÓ}}, the Business Development Agency of Catalonia, as an intern supporting the {{deeptech startup}} team. I was later promoted to full-time {{Consultant}}, with the mission of creating an {{international investor forum}} for Catalan startups. Over a year I organised {{four events}} and built a network of investors and startups."
  ]},
  { year: "2024", title: "Into the private sector", paras: [
    "I then made the move to the private sector at {{NEMI}}, a Catalan tech SME that develops and runs a platform to digitalise {{road transport}}, with a strong focus on {{demand-responsive transport}}. There I am {{Project Manager}} of {{innovation projects}}, both national and European."
  ]}
];

window.ABOUT = "Hi, I'm {{Albert Marimon}}, 26, from {{Barcelona}}. I'm an {{honest}}, {{ambitious}}, {{organised}} and {{resolute}} person who always looks for a {{passionate life}}. I'm passionate about {{politics}}, {{economics}}, {{history}} and {{societal affairs}}. Professionally, I'm an {{Innovation Project Manager}} at {{NEMI}}, a Catalan SME.";

window.ENDGOAL = "My end goal is to help build a {{better world}}, a {{better society}} and a {{better Europe}}, whether through my {{work}} or in my {{free time}}.";

// "Under the hood" lists, keyed by project title. [heading, text] pairs; {{words}} are highlighted.
window.INSIDE = {
  "Flight Plan Simulator": [
    ["Routing engine", "Custom weighted graph search over {{VOR, NDB and RNAV}} nodes. Edges are penalised for deviation from the direct line, for detours through airfields and for pure direct legs; arrivals are anchored to the {{STRAIGHT}} (long-final) fix. Runs on a time budget, returns the best route found and alternatives at most {{20% longer}}."],
    ["Navigation database", "{{4,448}} aerodromes with runway thresholds, {{934}} VOR/NDB navaids, {{8,977}} RNAV waypoints and approach procedures, embedded in the app."],
    ["Terrain model", "{{Copernicus GLO-30}} DEM (30 m) resampled into {{30 to 60 arc-second}} grids by my own build script. Outside the grids, tiles are streamed on demand with {{HTTP range requests}} against Copernicus cloud-optimised GeoTIFFs, with Terrain Tiles as fallback."],
    ["Terrain clearance", "Leg-by-leg {{MOCA}} computation against the grid, with a late-descent ({{VNAV-style}}) model for arrivals and a vertical profile chart that shows the margins."],
    ["Aircraft performance", "Four profiles (piston single, {{Cirrus SF50}}, turboprop, airliner) with their own {{Vc, Vd, TAS, ceiling, climb rate and fuel flow}}, plus a turn model that charges a heavy turn more than a gentle one. Output: time, fuel and altitudes."],
    ["Flight documents", "Navigation log with {{true courses and regional magnetic variation}}, destination {{METAR}}, dispatch sheet and an ATC simulator, over OpenStreetMap and satellite layers."],
    ["Validation", "A {{30-route benchmark}} re-run after every engine change, plus real flights in {{MSFS 2024}} used as calibration reference."],
    ["Stack", "Plain JavaScript, no framework, in a single {{3.9 MB}} file with the data embedded. Four languages, light and dark themes, served from {{Cloudflare Workers}}."]
  ],
  "MCDU Simulator": [
    ["FMGC logic", "Own flight-management engine: lateral flight plan with {{leg sequencing, discontinuities, DIR TO and holds}}, plus {{temporary (TMPY) and secondary}} flight plans that are inserted or cancelled like on the aircraft."],
    ["MCDU interface", "Page-based state machine reproducing {{line select keys, scratchpad and message handling}} for F-PLN, DIR, PROG, PERF, INIT, DATA, RAD NAV, FUEL PRED, SEC F-PLN and ATC COMM."],
    ["Displays", "{{Navigation display}} map and a {{distance versus altitude}} vertical profile, redrawn on every change to the plan."],
    ["Navigation data", "Same dataset as the Flight Plan Simulator, with {{SIDs}} for about 39 airports and approaches parsed from text into {{fixes}}."],
    ["Stack", "Plain JavaScript modules, no backend, running entirely client-side and served from {{Cloudflare Workers}}."]
  ]
};
