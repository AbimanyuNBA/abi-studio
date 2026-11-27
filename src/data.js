/* ════════════════════════════════════════════════════════════════
   SEMUA KONTEN PORTOFOLIO ADA DI FILE INI.
   Ubah teks / path gambar di sini — komponen tidak perlu disentuh.

   GAMBAR: taruh file di folder /public/images/... lalu tulis path-nya
   (contoh: "/images/design/01.jpg"). Kalau file belum ada, otomatis
   tampil kotak placeholder bergaris, jadi aman dibiarkan kosong dulu.

   Teks bertanda "20XX" / "Add ..." adalah placeholder — ganti dengan datamu.
   ════════════════════════════════════════════════════════════════ */

export const site = {
  name: "Abimanyu Narendra Berlian Amirudin",
  shortName: "Abimanyu N. B. Amirudin",
  email: "abimanyuamirudin6@gmail.com", // ← ganti dengan emailmu
  resume: "/resume.pdf", // ← taruh file CV di /public/resume.pdf
  year: "2026",
  location: "Bangka Belitung, ID",
  timezone: "Asia/Jakarta",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/AbimanyuNBA" },
  { label: "Instagram", href: "https://instagram.com/abiiproxx" },
  { label: "LinkedIn", href: "https://linkedin.com/in/abi-manyu-3634a729a" },
  // { label: "Behance", href: "https://behance.net/your-username" },
];

export const nav = [
  { id: "about", no: "01", label: "About" },
  { id: "design", no: "02", label: "Design & Events" },
  { id: "experience", no: "03", label: "Experience" },
  // { id: "projects", no: "04", label: "Projects" },
];

/* ───────────── HERO (layar CRT) ───────────── */
export const hero = {
  script: "Abimanyu", // huruf sambung
  lineA: "PORT", // dua kata besar
  lineB: "FOLIO",
  // Foto latar yang akan di-blur ala rekaman VHS. Opsional.
  image: "/images/hero.jpg",
  welcome: ["Welcome to", "my creative lab"],
  version: "The latest version",
  status: "Work",
};

/* ───────────── [01] ABOUT ───────────── */
export const about = {
  portrait: { src: "/images/profile/portrait.png", caption: "Abi, 2026" },
  lead:
    "Software engineering student with a designer's eye — I shape interfaces, brands and small films where the grid is strict and the grain is warm.",
  body:
    "Based in Sungailiat, rooted in Bangka Belitung. I move between Figma and Laravel, between a camera and a code editor — building web and mobile products, mentoring others in web programming, and producing media that feels considered rather than merely finished.",
  facts: [
    ["Based", "Pangkal Pinang, Kepulauan Bangka Belitung"],
    ["Origin", "Bangka Belitung"],
    ["Roles", "Freelance Web Developer · Web Programming Mentor · Media Production Specialist"],
    ["Focus", "UI/UX · Graphic Design · Web & Mobile · Photography"],
  ],
  fyi: "Open for freelance, collaborations and the occasional strange idea.",
  hardSkills: [
    "UI/UX Design",
    "Graphic Design",
    "Branding",
    "Web Development",
    "Mobile Development",
    "Photography",
    "Media Production",
    "Mentoring",
  ],
  software: [
    "Figma",
    "Laravel",
    "PHP",
    "JavaScript",
    "HTML / CSS",
    "Tailwind CSS",
    "Vercel",
    "Photoshop",
    "Illustrator",
    "Lightroom"
    // tambahkan software desain lain (Photoshop, Illustrator, Lightroom, dll.)
  ],
  education: [
    {
      period: "2022 — 2025",
      school: "SMKN 1 Airgegas",
      detail: "Visual Communication Design",
      tag: "SMK",
    },
    {
      period: "2025 — Present",
      school: "Politeknik Manufaktur Negeri Bangka Belitung",
      detail: "Software Engineering Technology",
      tag: "Kuliah",
    },
  ],
};

/* ───────────── [02] DESIGN & EVENTS ─────────────
   category: Branding | UI/UX | Photography | Competition | Event
   (kategori baru otomatis jadi filter baru)
   ratio: rasio gambar, mis. "4/5", "1/1", "16/10"  */
export const gallery = [
  // {
  //   id: "g01",
  //   title: "Brand Identity Study",
  //   category: "Branding",
  //   year: "20XX",
  //   role: "Art direction, logo, collateral",
  //   note: "An identity system built on a single typeface and a restrained palette.",
  //   image: "/images/design/01.jpg",
  //   ratio: "4/5",
  // },
  {
    id: "g02",
    title: "App Interface Exploration",
    categories: ["UI/UX", "Competition"],
    year: "2026",
    role: "UI/UX design",
    note: "Mobile screens exploring rhythm, hierarchy and quiet motion.",
    image: "/images/design/02.jpg",
    ratio: "3/4",
  },
  // {
  //   id: "g03",
  //   title: "UI/UX at Digicom National",
  //   category: "Competition",
  //   year: "2025",
  //   role: "UI/UX DESIGN",
  //   note: "Made for a design competition.",
  //   result: "2nd",
  //   image: "/images/design/03.jpg",
  //   ratio: "3/4",
  // },
  // {
  //   id: "g04",
  //   title: "Event Visual Identity",
  //   category: "Event",
  //   year: "20XX",
  //   role: "Committee — design & documentation",
  //   note: "Key visual, signage and social templates for a campus event.",
  //   image: "/images/design/04.jpg",
  //   ratio: "1/1",
  // },
  // {
  //   id: "g05",
  //   title: "Family Photo at Taman Timah",
  //   category: "Photography",
  //   year: "2026",
  //   role: "Photography",
  //   note: "Found moments, shot on the way somewhere else.",
  //   image: "/images/design/05.jpg",
  //   ratio: "3/4",
  // },
  // {
  //   id: "g06",
  //   title: "Book Cover Mockup",
  //   category: "Branding",
  //   year: "20XX",
  //   role: "Cover design",
  //   note: "A cover study with print grain and a soft plastic sheen.",
  //   image: "/images/design/06.jpg",
  //   ratio: "2/3",
  // },
  {
    id: "g07",
    title: "LetMe — Peer-to-Peer Assistance App",
    categories: ["UI/UX", "Competition"],
    year: "2025",
    role: "UI design, prototyping",
    note: "Designed an intuitive mobile interface and interactive prototype for a community help platform, focusing on effortless request posting, clear task status tracking, and trustworthy user interactions.",
    image: "/images/design/03.jpg",
    ratio: "16/10",
  },
{
    id: "g08",
    title: "Web Development Competition",
    category: "Competition",
    year: "2026",
    role: "UI/UX Design, Frontend & Backend Development",
    note: "The main challenge was architecting and building a responsive, functional web application under strict competition time constraints—balancing clean UI/UX aesthetics with solid performance and seamless user flow.",
    result: "Awarded 2nd Place (Runner-Up) by successfully delivering a fully functional, responsive web prototype with intuitive navigation and high performance within the tight competition deadline.",
    image: "/images/design/08.jpg",
    ratio: "3/4",
  },
  {
    id: "g09",
    title: "Portrait Series",
    category: "Photography",
    year: "2026",
    role: "Photography, retouching",
    note: "Natural light, minimal retouching.",
    image: "/images/design/09.jpg",
    ratio: "4/5",
  },
  {
    id: "g10",
    title: "Jumadi, S.Pd.",
    category: "Photography",
    year: "2026",
    role: "Photography",
    note: "Wisudawan Program Studi Bimbingan dan Konseling Islam (Bachelor of Islamic Educational Guidance and Counseling) di IAIN Syaikh Abdurrahman Siddik Bangka Belitung, Angkatan 2026.",
    image: "/images/design/10.jpg",
    ratio: "3/4",
  },
  
];

/* ───────────── [03] EXPERIENCE ───────────── */
export const experience = [
  {
    period: "2025 — 2026",
    role: "Freelance Web Developer",
    org: "Independent",
    type: "Freelance",
    points: [
      "Design and build websites and web apps from Figma to deployment on Vercel.",
      "Laravel, JavaScript and Tailwind CSS for the front and back end.",
    ],
  },
  {
    period: "2025",
    role: "Web Programming Mentor",
    org: "Add organisation",
    type: "Part-time",
    points: [
      "Guide learners through HTML/CSS, JavaScript and Laravel fundamentals.",
      "Prepare practical modules, exercises and code walkthroughs.",
    ],
  },
  {
    period: "2025 — 2026",
    role: "Media Production Specialist",
    org: "Add organisation",
    type: "Freelance",
    points: [
      "Concept, shooting and editing for short films and visual / educational content.",
      "Art direction for on-screen graphics and props.",
    ],
  },
];

/* ───────────── [04] PROJECTS ─────────────
   phase: "SMK" | "Kuliah" | "Work"
   links: { live, repo } — opsional  */
export const projects = [
  {
    id: "p01",
    phase: "Kuliah",
    year: "2026",
    title: "SIPANDU",
    context: "Health-tech web app for Posyandu (community health posts) — child growth monitoring.",
    deliverables: [
      "Admin & kader role system",
      "WHO z-score nutritional status engine",
      "Multi-posyandu support",
      "Editorial Blade UI",
    ],
    concept:
      "A teal, editorial interface that makes growth data readable at a glance for volunteers who are not technologists. Admins create kader accounts; kader record measurements; the system classifies nutritional status from WHO LMS reference tables.",
    goal: "Replace paper registers with a dependable multi-posyandu record that surfaces stunting risk early.",
    stack: ["Laravel", "PHP", "Blade"],
    image: "/images/projects/sipandu.jpg",
    links: {},
  },
  {
    id: "p02",
    phase: "Kuliah",
    year: "2026",
    title: "Smart Composting IoT Dashboard",
    context: "IoT dashboard to monitor and control a composting unit in real time.",
    deliverables: [
      "Realtime web dashboard",
      "ESP32 firmware",
      "Control feedback loop",
      "ONNX Random Forest model",
    ],
    concept:
      "A Laravel dashboard reads sensor data from Firebase Realtime Database, fed by an ESP32. A Random Forest model, exported to ONNX, advises on compost conditions — and a feedback handshake shows each device's actual state, not just the command that was sent.",
    goal: "Make composting measurable and remotely controllable, with honest device status.",
    stack: ["Laravel", "Firebase", "ESP32", "ONNX", "Python"],
    image: "/images/projects/composting.jpg",
    links: {},
  },
  {
    id: "p03",
    phase: "Kuliah",
    year: "2026",
    title: "Self-Care Mobile App",
    context: "Creative mobile app course — a self-care landing experience built with Flutter.",
    deliverables: [
      "Splash screen with Lottie",
      "Four main menus with routing",
      "Mood check-in form with validation",
      "Student profile page",
    ],
    concept:
      "A dark canvas with pastel pink, mint and blue accents — one gentle visual language across cards, buttons and Google Fonts typography.",
    goal: "Practise clean Flutter structure — navigation, forms and reusable widgets — kept simple enough to explain live.",
    stack: ["Flutter", "Dart", "Lottie"],
    image: "/images/projects/self-care.jpg",
    links: {},
  },
  {
    id: "p04",
    phase: "SMK",
    year: "20XX",
    title: "Visual Communication Work",
    context: "SMKN 1 Airgegas — Visual Communication Design coursework.",
    deliverables: ["Add deliverables here", "Poster / logo / packaging / photo set"],
    concept: "Replace this with one or two sentences about the idea behind the piece.",
    goal: "Replace this with the outcome you were aiming for.",
    stack: ["Design"],
    image: "/images/projects/smk-01.jpg",
    links: {},
  },
  {
    id: "p05",
    phase: "Work",
    year: "20XX",
    title: "Semua Milik Kita",
    context: "Short film — media production work.",
    deliverables: [
      "Short film",
      "Script manipulation tooling",
      "Period-accurate HTML/CSS prop documents",
    ],
    concept:
      "On-screen documents rebuilt in HTML and CSS so every prop feels true to its period, supported by custom tooling for handling the script.",
    goal: "Let small visual details do the quiet storytelling.",
    stack: ["Film", "HTML/CSS", "Tooling"],
    image: "/images/projects/short-film.jpg",
    links: {},
  },
  {
    id: "p06",
    phase: "Work",
    year: "20XX",
    title: "Client Website",
    context: "Freelance — a website for a client. Replace with the real project.",
    deliverables: ["UI design in Figma", "Responsive front end", "Deployment on Vercel"],
    concept: "Replace this with the idea behind the design and the problem it solved.",
    goal: "Replace this with the measurable or visible result for the client.",
    stack: ["Figma", "Laravel", "Tailwind CSS"],
    image: "/images/projects/client-01.jpg",
    links: { live: "", repo: "" },
  },
];
