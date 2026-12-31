// everything the site says lives here. alibot's corpus is built from this file too,
// and that runs in plain node, so keep it to data (no image imports).

export const ALIBOT_README = 'https://github.com/alirad1/alirad.dev/blob/master/alibot/README.md';
export const REPO = 'https://github.com/alirad1/alirad.dev';
export const EMAIL = 'alizrad07@gmail.com';
export const GITHUB = 'https://github.com/alirad1';
export const LINKEDIN = 'https://www.linkedin.com/in/alirad07/';

export const intro = {
  hello: "Hi, I'm Ali.",
  study: 'I study computer engineering at Texas A&M.',
  body:
    "I lead the team building IRIS, a robot arm that follows a surgeon's hand with a light. " +
    "At Houston Methodist I study how MS changes the brain's white matter. " +
    "I'm also a musician, and have been playing the piano for 15 years.",
  looking: "I'm looking for a summer 2027 internship.",
};

// the plain facts, for alibot and llms.txt
export const about =
  'Ali Rad studies computer engineering at Texas A&M University in College Station, Texas, graduating in May 2029. ' +
  'Ali is looking for a summer 2027 internship. Ali writes C++, Python, TypeScript, JavaScript, Java and SQL, has ' +
  'designed FPGA circuits in Verilog, and is in the USACO Gold Division.';

export const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'involvement', label: 'Involvement' },
  { id: 'photos', label: 'Photos' },
  { id: 'contact', label: 'Contact' },
] as const;

export type Link = { href: string; label: string };

export type Project = {
  slug: string;
  repo?: string; // alibot reads the readme from here
  title: string;
  desc: string;
  stack: string;
  links: Link[]; // empty if there's nothing public to link to
  img: { file: string; alt: string };
  more?: { file: string; alt: string }[]; // extra photos, these get stacked up under the main one
  size: 'lead' | 'big' | 'small'; // how much room it gets on the page
};

export type Entry = {
  slug: string;
  org: string;
  role: string;
  when: string;
  desc?: string;
  links?: Link[];
  img?: { file: string; alt: string };
  small?: boolean; // older or minor stuff, shown on one line
};

export type Photo = { id: string; label: string; file: string; alt: string; cap: string };

// straight apostrophes are easier to type, curly ones look better on the page
export const nice = (text: string) => text.replaceAll("'", '’');

// alibot's citations look these ids up on the page, so don't rename slugs casually
export function chunkId(kind: 'proj' | 'exp' | 'moment', slug: string): string {
  return `${kind}-${slug}`;
}

export const projects: Project[] = [
  {
    slug: 'iris',
    repo: 'alirad1/IRIS',
    title: 'IRIS',
    // best ones first, most people only look at the top one
    img: { file: 'iris-expo-win.jpg', alt: 'The IRIS team with their trophies and a $1,000 first place check' },
    more: [
      { file: 'iris-demo.jpg', alt: 'Ali kneeling with a hand out while the IRIS arm follows it' },
      { file: 'iris-pitch.jpg', alt: 'Ali presenting next to the arm, with four teammates and slides behind them' },
      { file: 'iris.jpg', alt: 'The IRIS arm in the workshop: clear acrylic links and servos hanging from a wooden stand' },
      { file: 'iris-expo-booth.jpg', alt: 'The team giving a thumbs up around the IRIS poster and arm at the expo' },
      { file: 'iris-parts.jpg', alt: 'A workbench covered in servos, wires, tools and brackets' },
    ],
    size: 'lead',
    desc:
      "A robot arm that points a surgical light wherever the surgeon's hand goes, so nobody has to touch it in " +
      'a sterile field. I lead the electrical and computer vision team, and I rewrote the hand tracking and ' +
      'motor control. It reacts in under 100 ms. In 2026 it won 1st place at Good Bull Pitch, the $2,500 Meloy ' +
      'Innovators Award, and 1st place at the December Aggies Create Innovation Expo, where we came 2nd in the spring.',
    stack: 'Python, OpenCV, MediaPipe, Raspberry Pi',
    links: [{ href: 'https://github.com/alirad1/IRIS', label: 'Code' }],
  },
  {
    slug: 'lapsecam',
    repo: 'alirad1/LapseCam',
    title: 'LapseCam',
    img: { file: 'lapsecam.png', alt: 'The LapseCam window recording a study session, with a webcam overlay' },
    size: 'big',
    desc:
      'A free Windows and Mac app that records your screen, your webcam or both and turns a study session into a ' +
      'time-lapse. It takes a photo every few seconds, and FFmpeg joins them into a video when you press stop. ' +
      'Nothing gets uploaded.',
    stack: 'Electron, JavaScript, FFmpeg',
    links: [
      { href: 'https://lapsecam.alirad.dev', label: 'Website' },
      { href: 'https://github.com/alirad1/LapseCam', label: 'Code' },
    ],
  },
  {
    slug: 'tms-nav',
    repo: 'ar-ab-research/TMS-Nav',
    title: 'TMS-Nav',
    img: { file: 'tms-nav.png', alt: 'A 3D head in the TMS-Nav viewer with electrode sites and the coil drawn on it' },
    size: 'big',
    desc:
      'Research software for the Khavari Lab. It compares two ways of aiming a brain stimulation coil, an EEG cap ' +
      'and MRI-guided navigation, and shows the results on a 3D head.',
    stack: 'Python, SimNIBS, Three.js',
    links: [
      { href: 'https://ar-ab-research.github.io/TMS-Nav/', label: 'Viewer' },
      { href: 'https://github.com/ar-ab-research/TMS-Nav', label: 'Code' },
    ],
  },
  {
    slug: 'ms-whitematter',
    repo: 'ar-ab-research/MS-WhiteMatter',
    title: 'MS-WhiteMatter',
    img: { file: 'ms-viewer.png', alt: 'The MS-WhiteMatter viewer showing a sample brain scan with the lesions marked in red' },
    size: 'big',
    desc:
      'The code behind my MS study. You give it brain scans, and it finds the lesions, measures the white matter, ' +
      'runs the statistics and opens a viewer where you can look through every scan and result. The demo only ' +
      'uses public scans and made-up patient data.',
    stack: 'Python, PyTorch, JavaScript',
    links: [
      { href: 'https://ar-ab-research.github.io/MS-WhiteMatter/', label: 'Viewer' },
      { href: 'https://github.com/ar-ab-research/MS-WhiteMatter', label: 'Code' },
    ],
  },
  {
    slug: 'alibot',
    repo: 'alirad1/alirad.dev',
    title: 'AliBot',
    img: { file: 'alibot.png', alt: 'The AliBot chat window with three suggested questions' },
    size: 'big',
    desc:
      "The chatbot on this page. It looks up what I've written here and in my READMEs, answers " +
      'only from that, and links to where each answer came from. I test it with 33 questions, including ones ' +
      'that try to trick it. In that test it always found the right source, and a typical answer took 1.9 ' +
      'seconds.',
    stack: 'TypeScript, Cloudflare Workers, Vectorize, Llama 3.3 70B',
    links: [
      { href: ALIBOT_README, label: 'How it works' },
      { href: `${REPO}/tree/master/alibot`, label: 'Code' },
    ],
  },
  {
    slug: 'dynamic-wallpapers',
    repo: 'alirad1/dynamic-wallpapers',
    title: 'Dynamic Wallpapers',
    img: { file: 'dynamic-wallpapers.png', alt: 'Setting up a countdown wallpaper, with a phone preview showing 90 days left' },
    size: 'big',
    desc:
      'Phone lock screens that update every morning: the year so far, your life in weeks, or a countdown to a goal. ' +
      'You point your phone at a URL and it draws a new image each day.',
    stack: 'Next.js, TypeScript, Tailwind',
    links: [
      { href: 'https://dynamicwallpapers.alirad.dev', label: 'Website' },
      { href: 'https://github.com/alirad1/dynamic-wallpapers', label: 'Code' },
    ],
  },
  {
    slug: 'closet',
    title: "Ali's Closet",
    img: { file: 'closet.png', alt: "An outfit laid out in Ali's Closet: a puffer jacket, t-shirt, jeans and sneakers" },
    size: 'big',
    desc:
      'My wardrobe as a website, so I can put outfits together without pulling everything out. I take photos of my ' +
      'clothes, and AI models running on my own PC find each piece, redraw it as a clean product photo and cut out ' +
      "the background. The site can also suggest outfits and make packing lists for trips. It's private, so " +
      "there's no link.",
    stack: 'React, TypeScript, Python, Qwen3-VL, FLUX.2',
    links: [],
  },
  {
    slug: 'alichart',
    title: 'AliChart',
    img: { file: 'alichart.jpg', alt: 'The AliChart sign-in page over the patient and doctor screens' },
    size: 'big',
    desc:
      'A practice patient records app, modeled on how real healthcare data gets handled. There are three kinds of ' +
      'user, and each one only sees what they should.',
    stack: 'JavaScript, PostgreSQL, AWS',
    links: [{ href: 'https://chart.alirad.dev', label: 'Website' }],
  },
  {
    slug: 'home-server',
    title: 'Home Server',
    img: { file: 'home-server.jpg', alt: "The server's start page, showing its temperature, free space and the apps running on it" },
    size: 'big',
    desc:
      'I wiped an old laptop, put Ubuntu Server on it, and now it stays on all the time. It runs a photo library for my ' +
      "family, an ad blocker, and monitoring that's set up to message me on Discord if an app stops. You can only " +
      'open it from my home network.',
    stack: 'Ubuntu Server, Docker, Immich, AdGuard Home, Caddy',
    links: [],
  },
  {
    slug: 'milo',
    title: 'Milo',
    img: { file: 'milo.png', alt: 'The Milo home page, with an orange and white cat' },
    size: 'small',
    desc: 'A goal tracker with streaks and a chat buddy named Milo, inspired by orange tabby cats.',
    stack: 'JavaScript, Postgres, Netlify',
    links: [{ href: 'https://milo.alirad.dev', label: 'Website' }],
  },
  {
    slug: 'marketscope',
    repo: 'alirad1/MarketScope-FREEworks',
    title: 'MarketScope',
    img: { file: 'marketscope.png', alt: 'The MarketScope dashboard comparing several stocks' },
    size: 'small',
    desc:
      'A dashboard for comparing stocks with live prices, returns and volatility. It won 2nd place in the ' +
      'computer science track at FREEWORKS 2025, a Texas A&M competition.',
    stack: 'Python, Streamlit, pandas',
    links: [{ href: 'https://github.com/alirad1/MarketScope-FREEworks', label: 'Code' }],
  },
  {
    slug: 'aggiequest',
    repo: 'alirad1/AggieQuest-HowdyHack25',
    title: 'AggieQuest',
    img: { file: 'aggiequest.png', alt: 'The AggieQuest page showing the challenge of the day' },
    size: 'small',
    desc: 'A HowdyHack hackathon app that gives students a new challenge every day. I built the backend.',
    stack: 'Python, Flask',
    links: [{ href: 'https://github.com/alirad1/AggieQuest-HowdyHack25', label: 'Code' }],
  },
  {
    slug: 'radgame',
    repo: 'alirad1/RadGame',
    title: 'RadGame',
    img: { file: 'radgame.png', alt: 'A green block on a gray field in RadGame, with a health bar' },
    size: 'small',
    desc: 'A 3D game I wrote to learn graphics programming, with movement, collisions and simple enemies.',
    stack: 'Java, LWJGL, ImGui',
    links: [{ href: 'https://github.com/alirad1/RadGame', label: 'Code' }],
  },
];

export const research: Entry[] = [
  {
    slug: 'khavari-lab',
    org: 'Khavari NeuroUrology Lab, Houston Methodist',
    role: 'Researcher',
    when: 'Jun 2026 to now',
    desc:
      "I'm leading a study of how MS lesions and white matter damage relate to bladder problems and to how the " +
      'brain is connected. I wrote the Python pipeline that takes patient MRI scans, finds the lesions and ' +
      'measures the white matter. Before that, I worked out the statistics for a study asking whether an EEG cap ' +
      'can aim magnetic brain stimulation (TMS) as well as MRI-guided navigation can.',
    links: [
      { href: 'https://ar-ab-research.github.io/MS-WhiteMatter/', label: 'Viewer with made-up patient data' },
      { href: 'https://github.com/ar-ab-research/MS-WhiteMatter', label: 'Code' },
    ],
    img: { file: 'ms-whitematter.jpg', alt: 'Three slices of a brain scan in the study viewer, with the white matter lit up' },
  },
  {
    slug: 'neuman-lab',
    org: 'Neuman Lab, Texas A&M',
    role: 'Bioinformatics research assistant and peer mentor',
    when: 'Jan 2026 to now',
    desc:
      "I've annotated more than 25 virus genomes, and I mentor 30 undergraduates who are learning to do the same. " +
      "I'm also building a website and Python tools so all 180 student researchers can work in one place. I " +
      'presented posters at the EIS and SACNAS symposiums in April 2026.',
    links: [
      {
        href: 'https://artsci.tamu.edu/biology/updates/citizen-scientists-uncover-unknown-viruses.html',
        label: 'About the lab',
      },
    ],
  },
];

export const experience: Entry[] = [
  {
    slug: 'tamu',
    org: 'Texas A&M University',
    role: 'B.S. in Computer Engineering',
    when: 'Graduating May 2029',
    desc:
      "I write C++, Python, TypeScript, JavaScript, Java and SQL, and I've designed FPGA circuits in Verilog. I'm in " +
      'the USACO Gold Division.',
  },
  {
    slug: 'clements',
    org: 'Clements High School',
    role: 'Summa cum laude, AP Scholar with Distinction',
    when: 'Graduated 2025',
    desc:
      'I played varsity soccer, was an orchestra officer, and made TMEA All-Region and All-Area on piano. I also ' +
      'ran the Key Club website and did marketing for Notelove.',
  },
  {
    slug: 'pc-builder',
    org: 'Self-employed',
    role: 'Custom PC builder',
    when: 'Feb 2020 to Jul 2025',
    desc: 'Picked parts to fit each budget, then built and tested the computer.',
    small: true,
  },
  {
    slug: 'music-teacher',
    org: 'Self-employed',
    role: 'Piano and guitar teacher',
    when: 'Oct 2023 to Apr 2025',
    desc: 'Weekly lessons for students at different levels.',
    small: true,
  },
  {
    slug: 'aws-academy',
    org: 'AWS Academy',
    role: 'Cloud Foundations',
    when: 'Apr 2025',
    small: true,
    links: [{ href: 'https://www.credly.com/badges/897bab94-9c65-44ef-ac9b-bbc286a62d82', label: 'Badge' }],
  },
  {
    slug: 'lifeguard',
    org: 'A-Beautiful Pools and Sweetwater Pools',
    role: 'Lifeguard',
    when: 'May to Sep 2022',
    small: true,
  },
];

export const involvement: Entry[] = [
  {
    slug: 'student-senate',
    org: 'Texas A&M Student Senate',
    role: 'Senator and Engineering Caucus leader',
    when: 'Mar 2026 to now',
    desc:
      'I represent more than 25,000 engineering students, elected with the most votes in the caucus (over 600). I ' +
      "lead its 9 senators, and I've written and passed several pieces of legislation on curriculum and academic resources.",
    links: [{ href: 'https://senate.tamu.edu/', label: 'Website' }],
  },
  {
    slug: 'aggiescreate',
    org: 'Aggies Create',
    role: 'Outreach Director',
    when: 'Jan 2026 to now',
    desc: "I run outreach, marketing and social media for A&M's student innovation organization. IRIS started here.",
    links: [{ href: 'https://www.linkedin.com/company/aggies-create/', label: 'LinkedIn' }],
  },
  {
    slug: 'free',
    org: 'Freshman Reaching Excellence in Engineering (FREE)',
    role: 'Big, Internal Committee',
    when: 'Now',
    small: true,
    links: [{ href: 'https://www.instagram.com/tamufree/', label: 'Instagram' }],
  },
  {
    slug: 'ieee',
    org: 'IEEE',
    role: 'Member',
    when: 'Now',
    small: true,
    links: [{ href: 'https://ieeetamu.org/', label: 'Website' }],
  },
  {
    slug: 'ewb',
    org: 'Engineers Without Borders',
    role: 'Member',
    when: 'Aug 2025 to May 2026',
    small: true,
    desc: 'Helped design a portable solar power system for farms that are off the grid.',
    links: [{ href: 'https://www.ewb-tamu.org/', label: 'Website' }],
  },
  {
    slug: 'quantam',
    org: 'QuantA&M',
    role: 'Member, quantitative finance club',
    when: 'Aug 2025 to May 2026',
    small: true,
    links: [{ href: 'https://quantamu.github.io/', label: 'Website' }],
  },
  {
    slug: 'csnhs',
    org: 'Computer Science National Honor Society',
    role: 'Officer (Event Coordinator)',
    when: 'High school',
    small: true,
    desc: 'Tutored students, ran programming contests and volunteered at middle schools.',
  },
];

// the photos that pop up in the hero, in the order they land. the last one ends up on top
export const collage: { file: string; alt: string }[] = [
  { file: 'senate.jpg', alt: 'The Texas A&M Student Senate standing on a set of steps' },
  { file: 'prom-king.jpg', alt: 'Ali at prom in a crown and a prom king sash' },
  { file: 'iris-pitching.jpg', alt: 'Ali speaking into a microphone while pitching IRIS' },
  { file: 'first-piano.jpg', alt: 'Ali as a toddler, reaching up to play a piano' },
  { file: 'good-bull-check.jpg', alt: 'Ali holding the $500 check from Good Bull Pitch' },
  { file: 'conducting.jpg', alt: 'Ali conducting a high school orchestra' },
];

export const photos: Photo[] = [
  {
    id: '01',
    label: 'Good Bull Pitch',
    file: 'good-bull-pitch.jpg',
    alt: 'Ali and four teammates giving a thumbs up behind a $500 check made out to IRIS',
    cap: 'The IRIS team after winning Good Bull Pitch, with $500 to keep building.',
  },
  {
    id: '05',
    label: 'Conducting',
    file: 'conducting.jpg',
    alt: 'Ali conducting a high school orchestra',
    cap: "Conducting one of my high school's orchestras. I'm fairly sure this was Aladdin.",
  },
  {
    id: '09',
    label: 'First piano',
    file: 'first-piano.jpg',
    alt: 'Ali as a toddler, standing up to reach the keys of a piano',
    cap: 'The oldest photo I have of myself at a piano.',
  },
  {
    id: '07',
    label: 'Chamber recital',
    file: 'chamber-recital.jpg',
    alt: 'Ali with his chamber group after a performance',
    cap: 'My chamber group right after we survived the Dvořák Piano Quintet.',
  },
  {
    id: '04',
    label: 'Playoff win',
    file: 'playoff-win.jpg',
    alt: 'Ali with his soccer teammates after a playoff win',
    cap: 'Our first playoff win in three years.',
  },
  {
    id: '03',
    label: 'Fish Camp',
    file: 'fish-camp.jpg',
    alt: 'Ali with his group on the last day of Fish Camp',
    cap: 'The last day of Fish Camp, when I officially became an Aggie.',
  },
  {
    id: '02',
    label: 'FREE formal',
    file: 'free-formal.jpg',
    alt: 'Ali with his FREE committee at the winter formal',
    cap: 'Winter formal with my FREE committee.',
  },
  {
    id: '06',
    label: 'Orchestra award',
    file: 'orchestra-award.jpg',
    alt: 'Ali receiving a district orchestra award',
    cap: 'Getting a district award for leadership in orchestra.',
  },
  {
    id: '08',
    label: 'Senior awards',
    file: 'senior-awards.jpg',
    alt: 'Ali at his high school senior awards',
    cap: 'Senior year. Nominated for most school spirit, and somehow also prom king.',
  },
];
