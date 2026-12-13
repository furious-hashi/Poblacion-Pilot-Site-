/* =========================================================================
   Barangay Poblacion, City of Bacoor — Configuration & Fallback Data
   Edit SHEET_URLS, REPORT_API_URL, ALLOWED_POSTER_HASHES, or fallback data
   here without touching the rest of the application.
   ========================================================================= */

/* =========================================================================
   0. PUBLISHED GOOGLE SHEET CSV LINKS (ONE TAB PER SECTION)
   -------------------------------------------------------------------------
   Each entry fetches its published CSV tab on page load. If any tab fails
   to load or has no rows yet, that section automatically falls back to
   BARANGAY_CONFIG below and shows a small "Offline data" note.
   ========================================================================= */
const SHEET_URLS = {
  announcementsForm: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=1545734073&single=true&output=csv",
  Settings: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=1977385558&single=true&output=csv",
  Announcements: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=0&single=true&output=csv",
  Hotlines: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=2088998076&single=true&output=csv",
  Officials: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=1500684235&single=true&output=csv",
  Projects: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=1487313536&single=true&output=csv",
  Services: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=1672043345&single=true&output=csv",
  Facilities: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=1938222725&single=true&output=csv",
  Programs: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=410382489&single=true&output=csv",
  Events: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=730890618&single=true&output=csv",
  Downloads: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQqoUFiOVsDQIXHvU2TkDS8AOz2FvzMy9RauxdFErwVyrmWw6slCIHpUN0wDMtE8eFIz496sK4nRXaS/pub?gid=1929322252&single=true&output=csv",
  /* Optional tabs — paste published Google Sheet CSV URLs once created */
  Transparency: "",
  Evacuation: "",
  Charter: "",
  Ordinances: "",
  GarbageSchedule: "",
  Puroks: "",
  TicketStatus: ""
};

/* Optional Google Apps Script Web App URL for live Concern Reporting & Ticket Lookup.
   Deploy google-apps-script/ConcernDesk.gs and paste its Web App URL here (or set
   report_api_url in your Settings sheet tab). Leave blank for offline/preview mode. */
const REPORT_API_URL = "";

/* PRIVACY-SAFE ANNOUNCEMENTS POSTING:
   Recommended: Publish a filtered Google Sheet tab (using =FILTER or =QUERY)
   that already checks staff emails and OMITS the Email Address column. When no
   email column is present in the CSV, rows are shown automatically.
   Legacy fallback: If publishing raw Form Responses (with Email Address),
   emails are verified against SHA-256 hashes below so staff emails are never
   exposed in plaintext HTML source code. */
const ALLOWED_POSTER_HASHES = [
  "8115e95aeb72a02787f1e56191e72f417eb836a1316e4b1b1bc7427b86a05222"
];
const ALLOWED_POSTERS = [];

/* =========================================================================
   1. CENTRALIZED BARANGAY CONFIGURATION (OFFLINE FALLBACK DATA)
   -------------------------------------------------------------------------
   Used automatically whenever a SHEET_URLS tab is blank, empty, or fails to
   load. Live Google Sheet values override these automatically on page load.
   ========================================================================= */
const BARANGAY_CONFIG = {
  barangayName: "Barangay Poblacion",
  cityProvince: "City of Bacoor, Cavite",
  region: "CALABARZON, Philippines",
  sealUrl: "./assets/seal.png",
  reportApiUrl: REPORT_API_URL,
  officialBanner: {
    fil: "",
    en: ""
  },
  officialBannerAlert: false,
  /* Live Weather / Disaster Emergency Alert Banner (controlled via Settings tab)
     level: "normal" (hidden) | "advisory" | "flood_watch" | "signal_1" | "signal_2" | "signal_3" | "evacuation" */
  emergencyAlert: {
    level: "normal",
    title: { fil: "", en: "" },
    message: { fil: "", en: "" },
    source: "",
    updated: ""
  },
  /* Live Open/Closed Barangay Hall Schedule (computed in Asia/Manila PH Time) */
  hallSchedule: {
    openDays: [1, 2, 3, 4, 5], /* 0=Sun, 1=Mon ... 6=Sat */
    openHour: 8,
    openMinute: 0,
    closeHour: 17,
    closeMinute: 0,
    holidayDates: [] /* Optional YYYY-MM-DD holiday list via Settings key holiday_dates */
  },
  /* Data Protection Officer (RA 10173) & FOI / ARTA Contact — set verified details via Settings tab */
  dpo: {
    name: "Office of the Barangay Secretary (Designated DPO)",
    email: "",
    phone: ""
  },
  /* Populated automatically from the latest real announcement timestamp (or Settings last_updated) */
  lastUpdated: { fil: "", en: "" },

  /* --- Barangay Hall Contact & Office Hours (set verified hotline, email & address via Settings tab or here) --- */
  hall: {
    address: {
      fil: "Barangay Poblacion, City of Bacoor, Cavite",
      en: "Barangay Poblacion, City of Bacoor, Cavite"
    },
    hotlineDisplay: "",
    hotlineTel: "",
    email: "",
    officeHours: {
      fil: "Lunes–Biyernes, 8:00 AM – 5:00 PM",
      en: "Monday–Friday, 8:00 AM – 5:00 PM"
    },
    holidayNote: {
      fil: "Sarado tuwing Sabado, Linggo, at mga opisyal na Pista Opisyal (maliban sa 24/7 Barangay Tanod at Emergency Desk).",
      en: "Closed on Saturdays, Sundays, and official public holidays (except 24/7 Barangay Tanod and Emergency Desk)."
    },
    facebookName: "Barangay Poblacion, City of Bacoor",
    facebookUrl: "https://www.facebook.com/BarangayPoblacionCityofBacoor",
    /* Paste a Google Maps iframe embed URL (https://www.google.com/maps/embed?pb=...) here or via Settings tab */
    mapEmbedUrl: "",
    /* Verified Google Maps pin / directions link */
    mapDirectionsUrl: "https://share.google/ZgUOsXINM9U5HSSoD",
    evacuationMapEmbedUrl: "",
    evacuationMapDirectionsUrl: ""
  },

  /* --- Latest Announcements (Loaded live from Announcements / announcementsForm Sheet tab) --- */
  announcements: [],

  /* --- Emergency Hotlines (Only verified national 911 in fallback; Barangay hotlines load from Hotlines Sheet tab) --- */
  hotlines: [
    {
      id: "hl-911",
      isRealNational: true,
      name: { fil: "National Emergency Hotline", en: "National Emergency Hotline" },
      desc: { fil: "Pambansang emergency para sa pulis, bumbero, at ambulansya (24/7)", en: "Nationwide police, fire, and medical emergency dispatch (24/7)" },
      display: "911",
      tel: "911"
    }
  ],

  /* --- Disaster Safety Guides --- */
  safetyGuides: {
    typhoon: {
      label: { fil: "Bagyo", en: "Typhoons" },
      before: {
        fil: [
          "Maghanda ng Go-Bag: inuming tubig, delata, flashlight, gamot, at kopya ng mahahalagang ID.",
          "I-charge ang cellphone at powerbank; makinig sa opisyal na ulat ng PAGASA.",
          "Siguraduhing matibay ang bubong at malinis ang alulod at kanal."
        ],
        en: [
          "Prepare an emergency Go-Bag: drinking water, ready-to-eat food, flashlight, medicine, and IDs.",
          "Fully charge phones and power banks; follow official PAGASA bulletins.",
          "Secure loose roofing and clear roof gutters and street drains."
        ]
      },
      during: {
        fil: [
          "Manatili sa loob ng matibay na bahay at lumayo sa mga bintanang salamin.",
          "Patayin ang main breaker kung may panganib ng pagbaha sa loob ng bahay.",
          "Sumunod agad kung may abiso ng pre-emptive evacuation mula sa Barangay Tanod."
        ],
        en: [
          "Stay indoors inside a sturdy shelter and keep away from glass windows.",
          "Switch off the main electrical breaker if floodwater threatens to enter.",
          "Evacuate promptly when Barangay Tanod or CDRRMO issues a pre-emptive order."
        ]
      },
      after: {
        fil: [
          "Iwasan ang mga nakalawit na kawad ng kuryente at sirang poste.",
          "Suriin ang tubig na iinumin at linisin ang paligid upang maiwasan ang sakit.",
          "I-report ang pinsala o nabuwal na puno sa Barangay Hall."
        ],
        en: [
          "Stay clear of downed power lines and damaged utility poles.",
          "Ensure drinking water is safe and clean surroundings to prevent illness.",
          "Report fallen trees or structural hazards to the Barangay Hall."
        ]
      }
    },
    flood: {
      label: { fil: "Baha", en: "Floods" },
      before: {
        fil: [
          "Alamin ang pinakamalapit na Evacuation Center sa inyong lugar.",
          "Itaas ang mga appliances, dokumento, at mahahalagang gamit sa mataas na bahagi.",
          "Huwag magtapon ng basura sa kanal upang hindi magbara ang daluyan ng tubig."
        ],
        en: [
          "Know the nearest designated Evacuation Center and safest walking route.",
          "Elevate appliances, electrical cords, and important documents off the floor.",
          "Keep drains clear of garbage to prevent water buildup."
        ]
      },
      during: {
        fil: [
          "Huwag lumusong o tumawid sa rumaragasang tubig-baha.",
          "Lumikas nang maaga kasama ang mga bata, buntis, senior citizens, at PWDs.",
          "Tumawag sa 911 o Barangay Rescue kung na-stranded."
        ],
        en: [
          "Never walk or drive through fast-moving floodwaters.",
          "Evacuate early, prioritizing children, pregnant women, seniors, and PWDs.",
          "Call 911 or Barangay Rescue immediately if trapped."
        ]
      },
      after: {
        fil: [
          "Hugasang mabuti ng malinis na tubig at sabon kung nalubog sa baha (iwas leptospirosis).",
          "Magpa-checkup agad sa Health Center kung may sugat na nababad sa tubig-baha.",
          "Hintayin ang opisyal na abiso bago bumalik sa binahang tahanan."
        ],
        en: [
          "Wash thoroughly with clean water and soap after any floodwater contact (prevent leptospirosis).",
          "Visit the Barangay Health Center immediately if open wounds were exposed to floodwater.",
          "Wait for official clearance before returning to flooded homes."
        ]
      }
    },
    earthquake: {
      label: { fil: "Lindol", en: "Earthquakes" },
      before: {
        fil: [
          "I-secure ang mabibigat na kabinet, TV, at mga nakasabit na gamit sa dingding.",
          "Magtakda ng family meeting point sa labas ng bahay kung magkahiwalay.",
          "Alamin kung nasaan ang gas valve at main electrical switch."
        ],
        en: [
          "Anchor heavy cabinets, shelves, and appliances securely to walls.",
          "Agree on an open-air family meeting point in case communication drops.",
          "Know how to shut off your gas valve and main power breaker."
        ]
      },
      during: {
        fil: [
          "Gawin ang DUCK, COVER, and HOLD sa ilalim ng matibay na mesa.",
          "Lumayo sa mga salamin, malalaking kabinet, at pader na maaaring gumuho.",
          "Kung nasa labas, pumunta sa bukas na espasyo malayo sa mga gusali at kawad."
        ],
        en: [
          "Practice DROP, COVER, and HOLD ON under a sturdy table or desk.",
          "Stay away from glass windows, tall shelves, and outer walls.",
          "If outdoors, move to an open area away from buildings, trees, and power lines."
        ]
      },
      after: {
        fil: [
          "Lumabas nang mahinahon at maging handa sa mga aftershocks.",
          "Suriin kung may tagas ng gas o bitak sa pader bago pumasok muli.",
          "Mag-text sa halip na tumawag maliban sa totoong emergency upang hindi mapuno ang linya."
        ],
        en: [
          "Exit calmly and stay alert for aftershocks.",
          "Check for gas leaks, sparks, and structural cracks before re-entering.",
          "Use text messages for check-ins to keep voice lines open for emergencies."
        ]
      }
    }
  },

  /* --- Evacuation Centers (Loaded live from optional Evacuation Sheet tab) --- */
  evacuationCenters: [],

  /* --- Services & Requirements (5 Core Barangay Documents) --- */
  services: [
    {
      id: "clearance",
      keywords: "barangay clearance trabaho employment id police nbi kumuha dokumento",
      title: { fil: "Barangay Clearance", en: "Barangay Clearance" },
      summary: {
        fil: "Kailangan para sa aplikasyon sa trabaho, ID, bank account, at iba pang opisyal na transaksyon.",
        en: "Required for local employment, government IDs, bank applications, and official transactions."
      },
      requirements: {
        fil: [
          "Valid Government ID na may tirahan sa Brgy. Poblacion (o patunay ng paninirahan)",
          "Kasalukuyang Cedula (Community Tax Certificate)",
          "Filled-out Clearance Request Slip sa Barangay Hall"
        ],
        en: [
          "Valid Government ID showing Brgy. Poblacion address (or proof of residency)",
          "Current-year Cedula (Community Tax Certificate)",
          "Completed Clearance Request Slip from Barangay Hall"
        ]
      },
      fee: { fil: "₱50.00 (Halimbawa; Libre para sa First-Time Jobseekers — RA 11261)", en: "₱50.00 (Sample; Free for First-Time Jobseekers under RA 11261)" },
      processingTime: { fil: "10–15 minuto (Halimbawa)", en: "10–15 minutes (Sample)" },
      whereToGo: { fil: "Window 1 — Office of the Barangay Secretary, Ground Floor (Halimbawa)", en: "Window 1 — Office of the Barangay Secretary, Ground Floor (Sample)" }
    },
    {
      id: "residency",
      keywords: "certificate of residency tirahan paninirahan katibayan proof address",
      title: { fil: "Certificate of Residency", en: "Certificate of Residency" },
      summary: {
        fil: "Opisyal na katibayan na ang aplikante ay lehitimong residente ng Barangay Poblacion.",
        en: "Official certification confirming that the applicant is a bona fide resident of Barangay Poblacion."
      },
      requirements: {
        fil: [
          "Valid ID o patunay ng tirahan (utility bill o kontrata ng upa)",
          "Personal na pagpunta ng aplikante (o authorization letter kung kinatawan)"
        ],
        en: [
          "Valid ID or proof of address (recent utility bill or lease contract)",
          "Personal appearance of applicant (or signed authorization letter for representative)"
        ]
      },
      fee: { fil: "₱50.00 (Halimbawa)", en: "₱50.00 (Sample)" },
      processingTime: { fil: "10–15 minuto (Halimbawa)", en: "10–15 minutes (Sample)" },
      whereToGo: { fil: "Window 1 — Office of the Barangay Secretary, Ground Floor (Halimbawa)", en: "Window 1 — Office of the Barangay Secretary, Ground Floor (Sample)" }
    },
    {
      id: "indigency",
      keywords: "certificate of indigency medical tulong pinansyal scholarship dswd hospital libre free",
      title: { fil: "Certificate of Indigency", en: "Certificate of Indigency" },
      summary: {
        fil: "Para sa medikal na tulong, scholarship, legal aid, at mga programang panlipunan ng pamahalaan.",
        en: "Issued for medical assistance, scholarships, legal aid, and government social support programs."
      },
      requirements: {
        fil: [
          "Valid ID ng aplikante o kamag-anak",
          "Maikling detalye ng pagagamitan (hal. ospital, eskwelahan, o DSWD)"
        ],
        en: [
          "Valid ID of applicant or immediate family member",
          "Brief note on intended purpose (e.g., hospital, school, or DSWD assistance)"
        ]
      },
      fee: { fil: "Libre / Walang Bayad (Halimbawa)", en: "Free of Charge (Sample)" },
      processingTime: { fil: "10 minuto (Halimbawa)", en: "10 minutes (Sample)" },
      whereToGo: { fil: "Window 2 — Social Welfare & Clearance Desk, Ground Floor (Halimbawa)", en: "Window 2 — Social Welfare & Clearance Desk, Ground Floor (Sample)" }
    },
    {
      id: "business",
      keywords: "business permit endorsement negosyo tindahan dti mayor clearance renewal",
      title: { fil: "Business Permit Endorsement", en: "Barangay Business Permit Endorsement" },
      summary: {
        fil: "Kinakailangang barangay clearance para sa bagong negosyo o taunang pag-renew ng Mayor's Permit.",
        en: "Required barangay clearance for registering a new business or renewing a City Mayor's Permit."
      },
      requirements: {
        fil: [
          "DTI / SEC Registration Certificate",
          "Kontrata ng upa (Lease Contract) o Titulo ng lupa/puwesto",
          "Nakaraang Barangay Business Clearance (kung renewal)",
          "Valid ID ng may-ari ng negosyo"
        ],
        en: [
          "DTI or SEC Business Registration Certificate",
          "Lease Contract or Proof of Property Ownership",
          "Previous Barangay Business Clearance (for renewals)",
          "Valid ID of the business owner"
        ]
      },
      fee: { fil: "₱200.00 – ₱500.00 depende sa uri ng negosyo (Halimbawa)", en: "₱200.00 – ₱500.00 depending on business category (Sample)" },
      processingTime: { fil: "20–30 minuto (Halimbawa)", en: "20–30 minutes (Sample)" },
      whereToGo: { fil: "Window 3 — Barangay Treasurer's Office, Ground Floor (Halimbawa)", en: "Window 3 — Barangay Treasurer's Office, Ground Floor (Sample)" }
    },
    {
      id: "cedula",
      keywords: "cedula community tax certificate ctc buwis tax treasurer",
      title: { fil: "Cedula (Community Tax Certificate)", en: "Cedula (Community Tax Certificate)" },
      summary: {
        fil: "Taunang sertipiko ng buwis ng komunidad na kailangan sa maraming opisyal na transaksyon.",
        en: "Annual community tax certificate commonly required for clearances, notarization, and permits."
      },
      requirements: {
        fil: [
          "Valid Government ID",
          "TIN (kung mayroon) at deklarasyon ng tinatayang taunang kita"
        ],
        en: [
          "Valid Government ID",
          "TIN (if available) and declaration of estimated annual income"
        ]
      },
      fee: { fil: "Simula ₱25.00 + komputasyon ayon sa kita (Halimbawa)", en: "Starts at ₱25.00 + income-based schedule (Sample)" },
      processingTime: { fil: "5–10 minuto (Halimbawa)", en: "5–10 minutes (Sample)" },
      whereToGo: { fil: "Window 3 — Barangay Treasurer's Office, Ground Floor (Halimbawa)", en: "Window 3 — Barangay Treasurer's Office, Ground Floor (Sample)" }
    }
  ],

  /* --- Citizen's Charter (Placeholder Workflow Table) --- */
  citizensCharter: [
    {
      step: "1",
      clientAction: { fil: "Magpakita sa Public Assistance Desk at sabihin ang kailangang dokumento.", en: "Approach the Public Assistance Desk and state the requested document." },
      agencyAction: { fil: "Susuriin ang mga dalang requirements at ibibigay ang request slip.", en: "Verifies submitted requirements and issues a request slip." },
      time: { fil: "3 min", en: "3 mins" },
      desk: { fil: "Front Desk (Halimbawa)", en: "Front Desk (Sample)" }
    },
    {
      step: "2",
      clientAction: { fil: "Magbayad ng kaukulang bayarin (kung mayroon) at kunin ang Official Receipt.", en: "Pay the prescribed fee (if applicable) and receive an Official Receipt." },
      agencyAction: { fil: "Tatanggap ng bayad at mag-iisyu ng opisyal na resibo.", en: "Collects fee and issues Official Receipt (exempt if Indigency/FTJ)." },
      time: { fil: "3 min", en: "3 mins" },
      desk: { fil: "Treasurer Window (Halimbawa)", en: "Treasurer Window (Sample)" }
    },
    {
      step: "3",
      clientAction: { fil: "Maghintay nang sandali habang inihahanda at pinipirmahan ang sertipiko.", en: "Wait briefly while the certificate is encoded and signed." },
      agencyAction: { fil: "Ipi-print, lalagdaan ng Punong Barangay o awtorisadong opisyal, at tatatakan.", en: "Prints document, secures authorized signature, and applies official dry seal." },
      time: { fil: "5–10 min", en: "5–10 mins" },
      desk: { fil: "Secretary / Captain Office (Halimbawa)", en: "Secretary / Captain Office (Sample)" }
    },
    {
      step: "4",
      clientAction: { fil: "Suriin ang detalye ng dokumento at pumirma sa releasing logbook.", en: "Verify name/details on the certificate and sign the releasing logbook." },
      agencyAction: { fil: "Ibibigay ang opisyal na dokumento sa residente.", en: "Releases the official document to the resident." },
      time: { fil: "2 min", en: "2 mins" },
      desk: { fil: "Window 1 Releasing (Halimbawa)", en: "Window 1 Releasing (Sample)" }
    }
  ],

  /* --- Community Facilities (5 Core Facilities) --- */
  facilities: [
    {
      id: "fac-daycare",
      name: { fil: "Barangay Daycare Center (Halimbawa)", en: "Barangay Daycare Center (Sample)" },
      address: { fil: "Barangay Poblacion, City of Bacoor, Cavite", en: "Barangay Poblacion, City of Bacoor, Cavite" },
      hotlineDisplay: "",
      hotlineTel: "",
      hours: { fil: "Lunes–Biyernes, 7:30 AM – 4:00 PM (Halimbawa)", en: "Monday–Friday, 7:30 AM – 4:00 PM (Sample)" },
      notes: { fil: "Early Childhood Care & Development (ECCD) para sa mga batang edad 3–4.", en: "Early Childhood Care & Development (ECCD) classes for children aged 3–4." },
      mapEmbedUrl: ""
    },
    {
      id: "fac-health",
      name: { fil: "Barangay Health Center (Halimbawa)", en: "Barangay Health Center (Sample)" },
      address: { fil: "Barangay Poblacion, City of Bacoor, Cavite", en: "Barangay Poblacion, City of Bacoor, Cavite" },
      hotlineDisplay: "",
      hotlineTel: "",
      hours: { fil: "Lunes–Biyernes, 8:00 AM – 5:00 PM (Halimbawa)", en: "Monday–Friday, 8:00 AM – 5:00 PM (Sample)" },
      notes: { fil: "Libreng konsultasyon, prenatal check-up, bakuna, at BP monitoring.", en: "Free general consultations, prenatal check-ups, immunization, and BP monitoring." },
      mapEmbedUrl: ""
    },
    {
      id: "fac-hall",
      name: { fil: "Barangay Poblacion Hall", en: "Barangay Poblacion Hall" },
      address: { fil: "Barangay Poblacion, City of Bacoor, Cavite", en: "Barangay Poblacion, City of Bacoor, Cavite" },
      hotlineDisplay: "",
      hotlineTel: "",
      hours: { fil: "Lunes–Biyernes, 8:00 AM – 5:00 PM", en: "Monday–Friday, 8:00 AM – 5:00 PM" },
      notes: { fil: "Tanggapan ng Punong Barangay, Sanggunian, Lupon, at Releasing Windows.", en: "Offices of the Punong Barangay, Council, Lupon, and Document Releasing Windows." },
      mapEmbedUrl: ""
    },
    {
      id: "fac-court",
      name: { fil: "Barangay Covered Court (Halimbawa)", en: "Barangay Covered Court (Sample)" },
      address: { fil: "Barangay Poblacion, City of Bacoor, Cavite", en: "Barangay Poblacion, City of Bacoor, Cavite" },
      hotlineDisplay: "",
      hotlineTel: "",
      hours: { fil: "Araw-araw, 6:00 AM – 9:00 PM (May reservation schedule — Halimbawa)", en: "Daily, 6:00 AM – 9:00 PM (By reservation schedule — Sample)" },
      notes: { fil: "Para sa mga palaro ng kabataan, community assembly, at pagtitipon ng barangay.", en: "Venue for youth sports, community assemblies, and barangay events." },
      mapEmbedUrl: ""
    },
    {
      id: "fac-evac",
      name: { fil: "Barangay Evacuation Center (Halimbawa)", en: "Barangay Evacuation Center (Sample)" },
      address: { fil: "Barangay Poblacion, City of Bacoor, Cavite", en: "Barangay Poblacion, City of Bacoor, Cavite" },
      hotlineDisplay: "",
      hotlineTel: "",
      hours: { fil: "Bukas 24/7 tuwing may sakuna o bagyo (Halimbawa)", en: "Open 24/7 during typhoons and emergencies (Sample)" },
      notes: { fil: "May backup power, malinis na palikuran, at nakalaang espasyo para sa mga pamilya.", en: "Equipped with backup power, clean restrooms, and designated family bays." },
      mapEmbedUrl: ""
    }
  ],

  /* --- Programs for Residents (5 Core Groups) --- */
  programs: [
    {
      title: { fil: "Programa para sa Senior Citizens (Halimbawa)", en: "Senior Citizens Program (Sample)" },
      offers: {
        fil: "Tulong sa pagkuha ng Senior Citizen ID, libreng bakuna kontra trangkaso, birthday cash gift endorsement, at buwanang pulong.",
        en: "Assistance with Senior Citizen ID registration, free seasonal flu shots, birthday gift endorsement, and monthly wellness assemblies."
      },
      approach: { fil: "Senior Citizens Desk — Ground Floor, Barangay Hall (Halimbawa)", en: "Senior Citizens Desk — Ground Floor, Barangay Hall (Sample)" }
    },
    {
      title: { fil: "Programa para sa Persons with Disabilities / PWDs (Halimbawa)", en: "Persons with Disabilities (PWD) Program (Sample)" },
      offers: {
        fil: "Endorsement para sa PWD ID, wheelchair/assistive device request, at priority lane sa lahat ng serbisyo ng barangay.",
        en: "PWD ID application endorsement, assistive device requests, and dedicated priority lane across all barangay windows."
      },
      approach: { fil: "Barangay PWD Focal Person — Window 2, Ground Floor (Halimbawa)", en: "Barangay PWD Focal Person — Window 2, Ground Floor (Sample)" }
    },
    {
      title: { fil: "Programa para sa Solo Parents (Halimbawa)", en: "Solo Parents Support Program (Sample)" },
      offers: {
        fil: "Katibayan para sa Solo Parent ID (RA 11861), livelihood training referrals, at educational assistance endorsement.",
        en: "Residency certification for Solo Parent ID (RA 11861), livelihood training referrals, and educational assistance endorsement."
      },
      approach: { fil: "Committee on Social Welfare — 2nd Floor, Barangay Hall (Halimbawa)", en: "Committee on Social Welfare — 2nd Floor, Barangay Hall (Sample)" }
    },
    {
      title: { fil: "Programa ng Kabataan / Sangguniang Kabataan (SK) (Halimbawa)", en: "Youth Programs — Sangguniang Kabataan (SK) (Sample)" },
      offers: {
        fil: "Libreng printing/study hub, liga at palakasan, skills workshops, at tulong sa scholarship application.",
        en: "Free student printing/study hub, community sports leagues, digital skills workshops, and scholarship application guidance."
      },
      approach: { fil: "SK Office — 2nd Floor, Barangay Hall (Halimbawa)", en: "SK Office — 2nd Floor, Barangay Hall (Sample)" }
    },
    {
      title: { fil: "Mga Programang Pangkalusugan (Halimbawa)", en: "Community Health Programs (Sample)" },
      offers: {
        fil: "Libreng bakuna ng mga bata (tuwing Miyerkules), prenatal check-up, libreng maintenance medicine (habang may suplay), at dengue misting.",
        en: "Free child immunization (every Wednesday), prenatal check-ups, maintenance medicine refills (while supplies last), and dengue prevention."
      },
      approach: { fil: "Barangay Health Center — Midwife & BHW Desk (Halimbawa)", en: "Barangay Health Center — Midwife & BHW Desk (Sample)" }
    }
  ],

  /* --- Barangay Projects (4 Sample Projects) --- */
  projects: [
    {
      id: "proj-daycare",
      status: "ongoing",
      progress: 68,
      svgType: "daycare",
      name: { fil: "Pagpapatayo ng Bagong Barangay Daycare Center (Halimbawa)", en: "Construction of New Barangay Daycare Center (Sample)" },
      description: {
        fil: "Dalawang-silid na modernong daycare facility na may maayos na bentilasyon, palikuran para sa bata, at ligtas na play area.",
        en: "Two-classroom modern daycare facility featuring improved ventilation, child-safe restrooms, and a shaded play area."
      },
      startDate: { fil: "Set 15, 2026", en: "Sep 15, 2026" },
      targetDate: { fil: "Peb 28, 2027", en: "Feb 28, 2027" }
    },
    {
      id: "proj-road",
      status: "ongoing",
      progress: 45,
      svgType: "road",
      name: { fil: "Pagkukumpuni at Pagsemento ng Kalsada sa Purok 3 (Halimbawa)", en: "Road Repair & Concreting Along Purok 3 (Sample)" },
      description: {
        fil: "Pagpapalit ng lubak-lubak na kalsada ng 180-metrong kongkretong daanan upang mapadali ang pagdaan ng mga residente at ambulansya.",
        en: "Rehabilitating damaged road sections with 180 meters of reinforced concrete pavement for safer resident and ambulance access."
      },
      startDate: { fil: "Okt 20, 2026", en: "Oct 20, 2026" },
      targetDate: { fil: "Ene 30, 2027", en: "Jan 30, 2027" }
    },
    {
      id: "proj-drainage",
      status: "planned",
      progress: 15,
      svgType: "drainage",
      name: { fil: "Pagpapabuti ng Drainage at Kanal sa Evangelista St. (Halimbawa)", en: "Drainage & Canal Improvement on Evangelista St. (Sample)" },
      description: {
        fil: "Pagpapalalim ng kanal at paglalagay ng bagong takip upang mabawasan ang pagbaha tuwing malakas ang ulan.",
        en: "Canal deepening, box culvert upgrades, and new concrete grates to reduce street flooding during heavy rains."
      },
      startDate: { fil: "Ene 15, 2027", en: "Jan 15, 2027" },
      targetDate: { fil: "Abr 30, 2027", en: "Apr 30, 2027" }
    },
    {
      id: "proj-lights",
      status: "completed",
      progress: 100,
      svgType: "lights",
      name: { fil: "Pagkakabit ng 24 Solar LED Streetlights (Halimbawa)", en: "Installation of 24 Solar LED Streetlights (Sample)" },
      description: {
        fil: "Nakumpleto ang paglalagay ng matipid sa kuryenteng solar streetlights sa mga pangunahing eskinita para sa kaligtasan sa gabi.",
        en: "Completed installation of energy-saving solar LED streetlights across key inner streets to improve nighttime safety."
      },
      startDate: { fil: "Hun 01, 2026", en: "Jun 01, 2026" },
      targetDate: { fil: "Ago 25, 2026", en: "Aug 25, 2026" }
    }
  ],

  /* --- Transparency / DILG BFDP (Loaded live from optional Transparency Sheet tab) --- */
  transparency: [],

  /* --- Barangay Officials (11 Required Roles — Generic Avatars, Office Numbers Only) --- */
  officials: [
    {
      name: "Hon. Juan Dela Cruz (Sample)",
      position: { fil: "Punong Barangay", en: "Punong Barangay (Barangay Captain)" },
      committee: { fil: "Punong Tagapagpaganap ng Barangay", en: "Chief Executive of the Barangay" },
      location: { fil: "Office of the Punong Barangay – 2nd Floor (Halimbawa)", en: "Office of the Punong Barangay – 2nd Floor (Sample)" },
      officePhone: "(046) 000-0020 (Office · Sample)"
    },
    {
      name: "Hon. Maria Santos (Sample)",
      position: { fil: "Barangay Kagawad", en: "Barangay Kagawad" },
      committee: { fil: "Committee on Health & Sanitation", en: "Committee on Health & Sanitation" },
      location: { fil: "Sangguniang Barangay Office – 2nd Floor (Halimbawa)", en: "Sangguniang Barangay Office – 2nd Floor (Sample)" },
      officePhone: "(046) 000-0021 (Office · Sample)"
    },
    {
      name: "Hon. Roberto Reyes (Sample)",
      position: { fil: "Barangay Kagawad", en: "Barangay Kagawad" },
      committee: { fil: "Committee on Peace & Order", en: "Committee on Peace & Order" },
      location: { fil: "Peace & Order Desk – Ground Floor (Halimbawa)", en: "Peace & Order Desk – Ground Floor (Sample)" },
      officePhone: "(046) 000-0022 (Office · Sample)"
    },
    {
      name: "Hon. Elena Bautista (Sample)",
      position: { fil: "Barangay Kagawad", en: "Barangay Kagawad" },
      committee: { fil: "Committee on Appropriations & Finance", en: "Committee on Appropriations & Finance" },
      location: { fil: "Sangguniang Barangay Office – 2nd Floor (Halimbawa)", en: "Sangguniang Barangay Office – 2nd Floor (Sample)" },
      officePhone: "(046) 000-0023 (Office · Sample)"
    },
    {
      name: "Hon. Carlos Mendoza (Sample)",
      position: { fil: "Barangay Kagawad", en: "Barangay Kagawad" },
      committee: { fil: "Committee on Infrastructure & Public Works", en: "Committee on Infrastructure & Public Works" },
      location: { fil: "Sangguniang Barangay Office – 2nd Floor (Halimbawa)", en: "Sangguniang Barangay Office – 2nd Floor (Sample)" },
      officePhone: "(046) 000-0024 (Office · Sample)"
    },
    {
      name: "Hon. Teresita Villanueva (Sample)",
      position: { fil: "Barangay Kagawad", en: "Barangay Kagawad" },
      committee: { fil: "Committee on Education & Culture", en: "Committee on Education & Culture" },
      location: { fil: "Sangguniang Barangay Office – 2nd Floor (Halimbawa)", en: "Sangguniang Barangay Office – 2nd Floor (Sample)" },
      officePhone: "(046) 000-0025 (Office · Sample)"
    },
    {
      name: "Hon. Danilo Aquino (Sample)",
      position: { fil: "Barangay Kagawad", en: "Barangay Kagawad" },
      committee: { fil: "Committee on Environment & Solid Waste", en: "Committee on Environment & Solid Waste" },
      location: { fil: "Sangguniang Barangay Office – 2nd Floor (Halimbawa)", en: "Sangguniang Barangay Office – 2nd Floor (Sample)" },
      officePhone: "(046) 000-0026 (Office · Sample)"
    },
    {
      name: "Hon. Lorna Ramos (Sample)",
      position: { fil: "Barangay Kagawad", en: "Barangay Kagawad" },
      committee: { fil: "Committee on Social Services & Livelihood", en: "Committee on Social Services & Livelihood" },
      location: { fil: "Social Welfare Desk – Ground Floor (Halimbawa)", en: "Social Welfare Desk – Ground Floor (Sample)" },
      officePhone: "(046) 000-0027 (Office · Sample)"
    },
    {
      name: "Hon. Paolo Mercado (Sample)",
      position: { fil: "SK Chairperson", en: "SK Chairperson (Youth Representative)" },
      committee: { fil: "Sangguniang Kabataan & Sports", en: "Sangguniang Kabataan & Sports" },
      location: { fil: "SK Office – 2nd Floor (Halimbawa)", en: "SK Office – 2nd Floor (Sample)" },
      officePhone: "(046) 000-0028 (Office · Sample)"
    },
    {
      name: "Sec. Ana Navarro (Sample)",
      position: { fil: "Barangay Secretary", en: "Barangay Secretary" },
      committee: { fil: "Records, Clearances & Documentation", en: "Records, Clearances & Documentation" },
      location: { fil: "Window 1 – Ground Floor (Halimbawa)", en: "Window 1 – Ground Floor (Sample)" },
      officePhone: "(046) 000-0029 (Office · Sample)"
    },
    {
      name: "Treas. Eduardo Castillo (Sample)",
      position: { fil: "Barangay Treasurer", en: "Barangay Treasurer" },
      committee: { fil: "Treasury, Cedula & Public Funds", en: "Treasury, Cedula & Public Funds" },
      location: { fil: "Window 3 – Ground Floor (Halimbawa)", en: "Window 3 – Ground Floor (Sample)" },
      officePhone: "(046) 000-0030 (Office · Sample)"
    }
  ],

  /* --- Upcoming Events (Loaded live from Events Sheet tab) --- */
  events: [],

  /* --- Printable Forms & Downloads (Sample Fallback — Google Drive Links via Downloads Tab) --- */
  downloads: [
    {
      id: "dl-1",
      title: {
        fil: "Barangay Clearance Application Form (PDF · Halimbawa)",
        en: "Barangay Clearance Application Form (PDF · Sample)"
      },
      description: {
        fil: "I-print at punan bago pumunta sa Window 1 para mas mabilis ang pagproseso ng Barangay Clearance.",
        en: "Print and fill out ahead of time before visiting Window 1 for faster Barangay Clearance processing."
      },
      fileUrl: "#download-placeholder",
      isLive: false
    },
    {
      id: "dl-2",
      title: {
        fil: "Certificate of Indigency Request Slip (PDF · Halimbawa)",
        en: "Certificate of Indigency Request Slip (PDF · Sample)"
      },
      description: {
        fil: "Form para sa humihiling ng Indigency Certificate para sa medical, educational, o burial assistance.",
        en: "Request form for residents applying for a Certificate of Indigency for medical, educational, or burial assistance."
      },
      fileUrl: "#download-placeholder",
      isLive: false
    },
    {
      id: "dl-3",
      title: {
        fil: "Barangay Business Clearance Form (PDF · Halimbawa)",
        en: "Barangay Business Clearance Form (PDF · Sample)"
      },
      description: {
        fil: "Application form para sa bagong negosyo o renewal ng Barangay Business Clearance.",
        en: "Application form for new businesses or annual renewal of Barangay Business Clearance."
      },
      fileUrl: "#download-placeholder",
      isLive: false
    },
    {
      id: "dl-4",
      title: {
        fil: "Senior Citizen / PWD Endorsement Form (PDF · Halimbawa)",
        en: "Senior Citizen / PWD Endorsement Form (PDF · Sample)"
      },
      description: {
        fil: "Intake form para sa pagkuha ng barangay endorsement papuntang OSCA o PDAO ng Lungsod ng Bacoor.",
        en: "Intake form for barangay endorsement to City of Bacoor OSCA or PDAO."
      },
      fileUrl: "#download-placeholder",
      isLive: false
    }
  ],

  /* --- Barangay Profile, History, Vision & Mission --- */
  profile: {
    vision: {
      fil: "Isang mapayapa, maunlad, malinis, at handa sa sakunang Barangay Poblacion kung saan bawat pamilya ay may patas at mabilis na serbisyong publiko.",
      en: "A peaceful, progressive, clean, and disaster-resilient Barangay Poblacion where every household receives fair, transparent, and responsive public service."
    },
    mission: {
      fil: "Maghatid ng tapat, mabilis, at makataong pamamahala sa pamamagitan ng pagpapaunlad ng kalusugan, edukasyon, kaligtasan, imprastraktura, at aktibong pakikilahok ng mga residente.",
      en: "To deliver honest, efficient, and people-centered local governance through health, education, public safety, sustainable infrastructure, and active citizen participation."
    },
    history: {
      fil: "Ang Barangay Poblacion ang isa sa mga makasaysayang sentro ng Lungsod ng Bacoor, Cavite. Kilala ito sa masiglang komunidad, malapit na ugnayan ng mga purok, at aktibong pakikiisa ng mga residente sa mga programang pambarangay.",
      en: "Barangay Poblacion is one of the historic town-center communities of the City of Bacoor, Cavite—known for its vibrant neighborhoods, strong bayanihan spirit across its puroks, and active civic participation."
    },
    facts: {
      cityDistrict: { fil: "City of Bacoor", en: "City of Bacoor" },
      zipCode: "4102",
      purokCount: { fil: "", en: "" },
      fiesta: { fil: "", en: "" }
    }
  },

  /* --- Barangay Ordinances & Resolutions Archive (Loaded live from optional Ordinances Sheet tab) --- */
  ordinances: [],

  /* --- Garbage Collection & Street Sweeping Schedule (Loaded live from optional GarbageSchedule Sheet tab) --- */
  garbageSchedule: [],

  /* --- Purok / Sitio Directory (Loaded live from optional Puroks Sheet tab) --- */
  puroks: [],

  /* --- Katarungang Pambarangay (Lupong Tagapamayapa) Guide --- */
  luponGuide: {
    hours: { fil: "Lunes–Biyernes, 9:00 AM – 4:00 PM · Lupon Desk, 2nd Floor", en: "Monday–Friday, 9:00 AM – 4:00 PM · Lupon Desk, 2nd Floor" },
    feeNote: { fil: "Minimal na filing fee ayon sa Barangay Revenue Code (Libre para sa mga Indigent na residente).", en: "Minimal filing fee per Barangay Revenue Code (Free for certified Indigent residents)." },
    steps: [
      {
        step: "1",
        title: { fil: "Paghahain ng Reklamo (Filing of Complaint)", en: "Filing of Complaint (KP Form 7)" },
        desc: {
          fil: "Pumunta sa Lupon Secretary Desk dala ang valid ID at isalaysay nang malinaw ang reklamo laban sa kapwa residente ng barangay.",
          en: "Visit the Lupon Secretary Desk with a valid ID and state the complaint involving a dispute between barangay residents."
        }
      },
      {
        step: "2",
        title: { fil: "Pagpapadala ng Patawag (Issuance of Summons)", en: "Issuance of Summons (Within 3 Days)" },
        desc: {
          fil: "Maglalabas ng opisyal na Summons ang Punong Barangay upang ipatawag ang magkabilang panig sa takdang petsa ng pag-uusap.",
          en: "The Punong Barangay issues an official summons notifying both parties of the scheduled mediation date."
        }
      },
      {
        step: "3",
        title: { fil: "Mediation at Pangkat Conciliation", en: "Mediation & Pangkat Conciliation" },
        desc: {
          fil: "Haharap ang magkabilang panig sa Punong Barangay (hanggang 15 araw) o sa 3-kataong Pangkat ng Tagapagkasundo upang maabot ang mapayapang kasunduan.",
          en: "Both parties meet with the Punong Barangay (up to 15 days) or a 3-member Pangkat ng Tagapagkasundo to reach an amicable settlement."
        }
      },
      {
        step: "4",
        title: { fil: "Kasunduan o Certificate to File Action (CFA)", en: "Amicable Settlement or Certificate to File Action" },
        desc: {
          fil: "Kapag nagkasundo, pipirmahan ang Amicable Settlement. Kung hindi magkasundo pagkatapos ng proseso, mag-iisyu ng CFA para sa korte.",
          en: "If settled, both sides sign a binding Amicable Settlement. If unresolved after conciliation, a Certificate to File Action (CFA) is issued for court filing."
        }
      }
    ]
  },

  /* --- Public Ticket Status Lookup Map (Wired to optional TicketStatus Sheet Tab) --- */
  ticketStatuses: []
};
