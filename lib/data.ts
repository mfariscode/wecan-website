// Site content, taken from wecansocialinnovators.in.

export const stats = [
  { value: "10 lakh+", label: "Lives touched" },
  { value: "50+", label: "Unique projects" },
  { value: "20+", label: "Constituencies" },
  { value: "2+", label: "Years of dedicated service" },
];

// SVG path data for 24×24 stroke icons. `fact` and `projects` come from the Our Work projects below.
export const focusAreas = [
  {
    name: "Education & lifelong learning", short: "Education", tint: "#102CD9",
    icon: "M2 9l10-5 10 5-10 5L2 9zm4 2v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
    fact: "Career guidance reached 13,000 high school students across 75 schools in Aluva alone.",
    projects: [{ name: "ALIVE", id: "alive" }, { name: "STEPS", id: "steps" }, { name: "Ranni Pathfinder", id: "ranni" }],
  },
  {
    name: "Disaster resilience & recovery", short: "Resilience", tint: "#0A1FA0",
    icon: "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4zm-3 9l2 2 4-4",
    fact: "Rehabilitating communities hit by the Chooralmala–Mundakkai landslide, through education and livelihoods.",
    projects: [{ name: "Revive Wayanad", id: "revive" }],
  },
  {
    name: "Entrepreneurship & workforce development", short: "Enterprise", tint: "#0B5FA8",
    icon: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
    fact: "Young entrepreneurs start in school, with a financial literacy workshop, Commerce Conclave and Commerce Quest.",
    projects: [{ name: "Young Commerce Brigade", id: "ycb" }, { name: "Prajyothi", id: "prajyothi" }],
  },
  {
    name: "Health & well-being", short: "Well-being", tint: "#087A73",
    icon: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
    fact: "Menstrual hygiene awareness, an anti-drug campaign and a child development programme in two model villages.",
    projects: [{ name: "Sansad Adarsh Gram Yojana", id: "sagy" }],
  },
  {
    name: "Tourism & cultural inclusion", short: "Culture", tint: "#D94E12",
    icon: "M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    fact: "Biodiversity tourism projects, cultural fests and cleaner tourist centres that bring visitors back.",
    projects: [{ name: "Kannur Cleaning Squad", id: "kannur" }, { name: "Connect 2022", id: "connect22" }],
  },
  {
    name: "Digital innovation & public sector efficiency", short: "Digital", tint: "#0A1A6B",
    icon: "M4 5h16v11H4zM8 20h8M12 16v4M8 10l2 2 4-4",
    fact: "Planning 100 villages into smart villages, with people ahead of technology for its own sake.",
    projects: [{ name: "KREA Commune", id: "krea" }, { name: "Smart Brigades", id: "smart" }],
  },
  {
    name: "Environmental conservation & restoration", short: "Environment", tint: "#1A6B52",
    icon: "M5 19c0-8 6-14 14-14 0 8-6 14-14 14zm0 0l7-7",
    fact: "Mangrove cleanups and mega-cleaning drives along the Kannur coast with NCC and NSS students.",
    projects: [{ name: "Kannur Cleaning Squad", id: "kannur" }, { name: "Connect 2022", id: "connect22" }],
  },
];

export const stages = [
  { n: "01", title: "Need assessment", body: "Our research team studies socio-economic challenges, collects data and turns it into practical solutions." },
  { n: "02", title: "Policy formulation", body: "We design evidence-based policies that address local issues and create lasting change." },
  { n: "03", title: "Campaigns & events", body: "From high-impact campaigns to community events, we bring people together online and on the ground." },
  { n: "04", title: "Documentation & evaluation", body: "Storytelling, digital outreach and data help us record, share and scale every initiative." },
];

export const regions = [
  {
    type: "Legislative Assembly constituencies",
    places: ["Manjeshwar", "Irikkur", "Kalpetta", "Sulthan Bathery", "Perinthalmanna", "Kottakkal", "Palakkad", "Kaipamangalam", "Chalakudy", "Aluva", "Ernakulam", "Vaikom", "Kaduthuruthy", "Puthuppally", "Haripad", "Ranni", "Kundara"],
  },
  { type: "Lok Sabha constituency", places: ["Idukki"] },
  { type: "District bodies", places: ["Kasaragod District Panchayat", "Wayanad District Panchayat", "Kannur District Administration"] },
  { type: "Municipal & local bodies", places: ["Thrissur Municipal Corporation", "Sreekandapuram Municipality", "Perumbadappu Gramapanchayat"] },
];

export const quotes = [
  { text: "Even though I’ve been part of many programmes before, never have I seen one as unique as Walk with MLA. I wish to honour Sri. Sajeev Joseph by running the same programme in my constituency.", name: "V D Satheeshan", role: "Leader of the Opposition, Kerala Assembly", img: "/images/live/quote-satheesan.png" },
  { text: "MILES wouldn’t have happened in Manjeshwar without We Can. It’s one of my most loved projects, and it happened within a year because of the constant support from the team.", name: "A K M Ashraf MLA", role: "Manjeshwar constituency", img: "/images/live/quote-akm.png" },
  { text: "Despite many rejections and long delays, the team’s consistency made many things possible for my constituency. Now I understand the name. They can.", name: "Member of Lok Sabha", role: "Kerala", img: "/images/live/quote-mp.png" },
  { text: "I was impressed by Team We Can’s insight and knowledge when I first met them with an MLA from Kannur. I’m sure PRATHYASHA will be a beacon of hope for many.", name: "P Prasad", role: "Minister for Agriculture, Kerala", img: "/images/p-prasad.jpg" },
  { text: "Instead of taking the conventional path to corporate jobs, they formed this organisation to drive socio-economic progress and help students reach their career goals across Kerala.", name: "P C Vishnunadh MLA", role: "Kundara Legislative Assembly", img: "/images/pc-vishnunadh.jpg" },
  { text: "The We Can team coordinates with representatives across the state and makes all kinds of educational and social events happen.", name: "Anwar Sadath MLA", role: "Aluva Legislative Assembly", img: "/images/anwar-sadath.jpg" },
];

// [name, role, photo file in /images/live/ when the live site has one]
export const team: [string, string, string?][] = [
  ["Amulya K P", "Project Coordinator", "team-amulya.png"], ["Sana Parvin M", "Project Coordinator", "team-sana.png"], ["Airin Joy", "Team member", "team-airin.png"],
  ["Aparna Catherine Jose", "Team member", "team-aparna.png"], ["Salkumar E S", "Team member", "team-salkumar.png"], ["Pranav P P", "Team member", "team-pranav.png"],
  ["AthulKrishna C G", "Team member", "team-athul.png"], ["Sanjay Sathyan T", "Team member", "team-sanjay.png"], ["Naeema K.A", "Team member", "team-naeema.png"],
  ["Maidhini Mohan", "Team member", "team-maidhini.png"], ["Ashmiya A", "Team member", "team-ashmiya.png"], ["Safeetha Jasmin M T", "Team member"],
  ["Ishar Hussain M", "Content Creator"], ["Arthana T. P", "Social Media Manager"], ["Abhinav Anil", "Video Editor"],
  ["Neeraj P M", "Video Editor"], ["Muhammed Swabih R S", "Videographer"], ["David Antony", "Team member"],
];

const pad = (n: number) => String(n).padStart(2, "0");

const logoNames: Record<number, string> = {
  2: "Elance", 5: "MaCampus by Manappuram Foundation", 9: "Manappuram Civil Service Academy",
  12: "SLBS Marklance", 16: "Thanal", 17: "Malabar Charitable Trust",
};

export const logos = Array.from({ length: 17 }, (_, i) => ({
  src: `/images/live/logo${pad(i + 1)}.png`,
  alt: logoNames[i + 1] ?? "Partner organisation logo",
}));

export const gallery = Array.from({ length: 34 }, (_, i) => ({
  src: `/images/live/gal${pad(i + 1)}.jpg`,
  alt: `We Can programme photo ${i + 1}`,
}));

export const headlines = Array.from({ length: 24 }, (_, i) => ({
  src: `/images/live/news${pad(i + 1)}.jpg`,
  alt: `Newspaper clipping about a We Can programme ${i + 1}`,
}));

const videoIds = [
  "V8TSaKG3s5Y", "R30G3S3cgnE", "iGOu6xvhy-Y", "dDFiaKidS6U", "c5ON7KDf-4I", "w32KKTyfLvc", "jFnRKyGDsyo", "GzT6fU_LqtY",
  "hkuusEj4fMQ", "u6osZxnrENw", "utu5VjsUO9A", "zlfxpZucjD4", "nS60RzHBUXk", "tSAYvEGjFsI", "UbFTwvsBdVM", "fnrQYSkTQCg",
];

export const videos = videoIds.map((id, i) => ({
  src: `/images/live/vid${pad(i + 1)}-${id}.jpg`,
  url: `https://www.youtube.com/watch?v=${id}`,
  label: `Watch video ${i + 1} on YouTube`,
}));

export const projectImg = (id: string) => `/images/live/proj-${id}.jpg`;

export type BodyKind = "lac" | "ls" | "dist" | "local";

export type Project = {
  id: string;
  place: string;
  kind: BodyKind;
  body: string;
  lead: string;
  name: string;
  text: string;
  facts: string[];
};

export const projects: Project[] = [
  { id: "miles", place: "Manjeshwar", kind: "lac", body: "Legislative Assembly", lead: "A.K.M. Ashraf MLA", name: "MILES & MILES 2.0", text: "Built around the Ente Schoolilekku project, MILES began with a 60-day survey that mapped community needs against the UN Sustainable Development Goals. MILES 2.0 added awareness classes, a MILES club and exam-preparation training for higher secondary students.", facts: ["1,500+ people surveyed", "60-day survey"] },
  { id: "sagy", place: "Idukki", kind: "ls", body: "Lok Sabha", lead: "Adv. Dean Kuriakose MP", name: "Sansad Adarsh Gram Yojana", text: "Model-village work in Peruvanthanam and Vathikudy under SAGY: an anti-drug campaign, menstrual hygiene awareness, Yoga Day, the Kuttikoottam child development programme and biodiversity tourism projects.", facts: ["2 model villages"] },
  { id: "alive", place: "Aluva", kind: "lac", body: "Legislative Assembly", lead: "Anwar Sadath MLA", name: "ALIVE", text: "Career Vandi guides high school students towards central universities and new career paths, and Lakshyam gives college students job orientation. Alive Career Vandi 2.0 continues the work.", facts: ["13,000 students", "75 schools", "1,000 college students"] },
  { id: "krea", place: "Perinthalmanna", kind: "lac", body: "Legislative Assembly", lead: "Najeeb Kanthapuram MLA", name: "KREA Commune", text: "An effort to develop 100 villages into smart villages, with holistic development ahead of technology for its own sake. Each village gets a plan shaped by its own challenges.", facts: ["100 villages"] },
  { id: "walk", place: "Irikkur", kind: "lac", body: "Legislative Assembly", lead: "Adv. Sajeev Joseph MLA", name: "Walk with MLA", text: "An internship that gives university students hands-on governance experience through Panchayat Secretary sessions, Legislative Assembly meetings and visits rooted in Gandhian values.", facts: ["5-month internship"] },
  { id: "connect", place: "Kundara", kind: "lac", body: "Legislative Assembly", lead: "P.C. Vishnunadh MLA", name: "Connect Kundara", text: "Launched in November 2023 for high school, higher secondary and college students. Connect Leaders and Scholars Cap build civic responsibility, financial literacy and career readiness.", facts: ["Since Nov 2023"] },
  { id: "chirak", place: "Chalakudy", kind: "lac", body: "Legislative Assembly", lead: "Saneesh Kumar Joseph MLA", name: "CHIRAK & CHIRAK 2.0", text: "The Chirak Career CAP raises central university enrolment. Chirak 2.0 widens the goal to holistic development for the whole constituency.", facts: ["250,000 residents targeted"] },
  { id: "connect22", place: "Kasaragod", kind: "dist", body: "District Panchayat", lead: "Baby Balakrishnan", name: "Connect 2022", text: "An orientation on central universities, courses and admissions, run with VCAN and AIITECH. It also completed child workshops with DCPU, the Samam Samskarikam cultural fest and a Green Worms mangrove cleanup.", facts: ["~200 students & parents"] },
  { id: "uyare", place: "Wayanad", kind: "dist", body: "District Panchayat", lead: "Samshad Marakkar", name: "UYARE", text: "Tutors and a help desk supported SC/ST students preparing for entrance exams, alongside the Career Path programme connecting students with top universities.", facts: ["600 SC/ST students", "346 cleared CUET", "20,000 reached by Career Path"] },
  { id: "prathyasha", place: "Vaikom", kind: "lac", body: "Legislative Assembly", lead: "C.K. Asha MLA", name: "PRATHYASHA", text: "Targeted CUET training for higher secondary students, with flexible online classes and a help desk running from February to March.", facts: ["600 students"] },
  { id: "vidhya", place: "Puthuppally", kind: "lac", body: "Legislative Assembly", lead: "Chandi Oommen MLA", name: "Oommen Chandi Vidhya Jyoti", text: "Awareness classes, clubs, specialised training and continued support to prepare higher secondary students for common university entrance exams.", facts: ["Higher secondary"] },
  { id: "hope", place: "Haripad", kind: "lac", body: "Legislative Assembly", lead: "Ramesh Chennithala MLA", name: "HOPE", text: "Awareness classes, HOPE clubs, specialised training and a help desk that prepare higher secondary students for higher education.", facts: ["Higher secondary"] },
  { id: "ycb", place: "Ernakulam", kind: "lac", body: "Legislative Assembly", lead: "T.J. Vinod MLA", name: "Young Commerce Brigade", text: "With Elance, a programme for young entrepreneurs in school: a financial literacy workshop, the Commerce Conclave and Commerce Quest.", facts: ["High & higher secondary"] },
  { id: "flare", place: "Sulthan Bathery", kind: "lac", body: "Legislative Assembly", lead: "I.C. Balakrishnan MLA", name: "FLARE Edu-Cadets", text: "Holistic development for local youth that builds practical skills while nurturing each student’s own talents and ambitions.", facts: ["Youth development"] },
  { id: "thilakkam", place: "Thrissur", kind: "local", body: "Municipal Corporation", lead: "Mayor M.K. Varghese", name: "Thilakkam: a learning hub", text: "Supporting Thrissur’s UNESCO Learning City status through five pillars: knowledge, happiness, technology, earning and upskilling. Sub-projects included Learning City Cadets, Pathfinder, SENSE 2023 and CAN 2023 for civil service aspirants.", facts: ["174 students in SENSE 2023", "UNESCO Learning City"] },
  { id: "smart", place: "Palakkad", kind: "lac", body: "Legislative Assembly", lead: "Shafi Parambil MLA", name: "Smart Brigades", text: "Skill workshops in 5 colleges, 17 high schools and 17 higher secondary schools.", facts: ["500+ students", "39 institutions"] },
  { id: "kannur", place: "Kannur", kind: "dist", body: "District Administration", lead: "Arun K Vijayan", name: "Kannur Cleaning Squad", text: "Cleanliness drives at five key tourist centres, starting with a mega-cleaning at the Thalassery Sea Bridge with NCC and NSS students and Haritha Karma Sena.", facts: ["5 tourist centres"] },
  { id: "steps", place: "Kottakkal", kind: "lac", body: "Legislative Assembly", lead: "Prof. K.K. Abid Hussain Thangal MLA", name: "STEPS", text: "Aptitude assessments, career counselling, industry interactions, commerce webinars and cadet training that connect students with professionals.", facts: ["Career guidance"] },
  { id: "ranni", place: "Ranni", kind: "lac", body: "Legislative Assembly", lead: "Adv. Pramod Narayan MLA", name: "Ranni Knowledge Village: Pathfinder", text: "Aptitude tests, career counselling, industry conclaves, Mega Commerce Science Webinars and Olympia Scholarship Training.", facts: ["5,000+ students"] },
  { id: "revive", place: "Kalpetta", kind: "lac", body: "Legislative Assembly", lead: "T. Siddique MLA", name: "Revive Wayanad", text: "Rehabilitation after the Chooralmala–Mundakkai landslide, covering education, livelihoods and community rebuilding. Includes SPARK for career guidance and Thalir, with Malabar Group, supporting Plus Two students in Meppadi.", facts: ["Disaster recovery"] },
  { id: "sumedha", place: "Kaipamangalam", kind: "lac", body: "Legislative Assembly", lead: "E.T. Taison Master MLA", name: "SUMEDHA", text: "The Sumedha Mega Quiz, LSS and USS exam training, career guidance and a cadets programme for academic excellence.", facts: ["Mega Quiz", "LSS / USS training"] },
  { id: "smart2", place: "Palakkad", kind: "lac", body: "Legislative Assembly", lead: "Rahul Mamkoottathil MLA", name: "Smart Brigade", text: "Education technology, aptitude assessment and specialised Science and Commerce Brigade programmes that prepare students for a changing job market.", facts: ["Science & Commerce Brigades"] },
  { id: "kites", place: "Kaduthuruthy", kind: "lac", body: "Legislative Assembly", lead: "Adv. Mons Joseph MLA", name: "KITES", text: "A Mega Scholarship Exam that rewards meritorious students, plus aptitude tests and expert career guidance sessions.", facts: ["Mega Scholarship Exam"] },
  { id: "prajyothi", place: "Sreekandapuram", kind: "local", body: "Municipality", lead: "Sreekandapuram Municipality", name: "Prajyothi", text: "Financial literacy for women collectives, frontline workers, students, livelihood groups and small traders under the Annual Plan 2025–26. Sreekandapuram became the first municipality declared financially literate.", facts: ["First financially literate municipality"] },
  // TODO: the live site has no description for DISHA yet.
  { id: "disha", place: "Perumbadappu", kind: "local", body: "Gramapanchayat", lead: "Perumbadappu Gramapanchayat", name: "DISHA", text: "A programme with Perumbadappu Gramapanchayat. Full project summary coming soon.", facts: ["Gramapanchayat"] },
];

export const projectGroups: { key: BodyKind | "all"; label: string }[] = [
  { key: "all", label: "All projects" },
  { key: "lac", label: "Legislative Assembly" },
  { key: "ls", label: "Lok Sabha" },
  { key: "dist", label: "District bodies" },
  { key: "local", label: "Municipal & local" },
];

export const programmes = [
  { place: "Kasaragod", when: "Jul–Aug 2021", name: "Kasaragod commerce project", fact: "20 interns · 18 projects · 2 studies", text: "Inaugurated by Minister M.V. Govindan, interns worked with the district’s Department of Commerce. One project, Loka Kasargod Sabha, was implemented." },
  { place: "Kasaragod", when: "Term 2", name: "CUET orientation sessions", fact: "600+ Plus Two students", text: "Interns from Malayalam University ran orientation sessions on the Common Universities Entrance Test for higher secondary students." },
  { place: "Manjeshwar", when: "Nov–Dec 2023", name: "Need assessment in Manjeshwar", fact: "20 interns · 3 programmes", text: "Interns visited every panchayat and ran focus groups with youth, older adults, women, children, SC/ST communities and administrators on health, education and coastal needs." },
  { place: "Perinthalmanna", when: "KREA 100 Brigade", name: "KREA Commune project", fact: "400 students at Genesis camp", text: "Field work and needs assessment for 100 model villages, opening with Genesis, a two-day training camp." },
  { place: "Idukki", when: "1 month", name: "Sansad Adarsh Gram Yojana", fact: "Trained by KILA faculty", text: "Interns from Mariyan College and St. Antony’s College assessed needs and drafted a development policy document for Peruvanthanam Panchayat." },
  { place: "Irikkur", when: "5 months", name: "Walk with MLA", fact: "10 interns", text: "Interns followed the government system from grama panchayat to Rajya Sabha, met the Assembly Speaker, assisted the MLA daily and visited Ezhimala Naval Academy." },
  { place: "Kundara", when: "Field visits", name: "Community needs study", fact: "15 interns · Calicut University", text: "Interns learned resource mapping and focus group methods, then submitted their report to the Kundara MLA." },
  { place: "Thrissur", when: "6 programmes", name: "UNESCO Learning City", fact: "12 interns", text: "Interns worked on SENSE, Civil Aspirants Nexus, Career Path, Learning City Cadets, Career Cell and CUET orientation." },
].map((p, i) => ({
  ...p,
  img: `/images/live/intern-${["kasaragod", "cuet", "manjeshwar", "krea", "sagy", "irikkur", "kundara", "thrissur"][i]}.jpg`,
}));

// Home "Innovative advocacy" strip, in the live site's order.
export const posterOrder = [
  "sagy", "miles", "krea", "walk", "connect", "alive", "chirak", "connect22", "uyare", "prathyasha", "vidhya", "hope", "ycb",
  "flare", "thilakkam", "smart", "kannur", "steps", "ranni", "revive", "sumedha", "smart2", "kites", "prajyothi", "disha",
];

export const mediaServices = [
  { title: "Daily media relations", body: "Press notes, briefings and coordination with news desks." },
  { title: "Image building", body: "A consistent public profile for representatives and institutions." },
  { title: "Development documentaries", body: "Films that record what a local body has delivered." },
  { title: "Election campaigns", body: "Video campaigns and candidate profiling for LSGD elections." },
];

export const mediaLeaders = [
  { name: "Adv. Mons Joseph", role: "MLA, Kaduthuruthy" },
  { name: "Saneesh Kumar Joseph", role: "MLA, Chalakudy" },
  { name: "M.K. Varghese", role: "Mayor, Thrissur Corporation" },
  { name: "P.N. Vaishak", role: "Councillor, Wadakkanchery Municipality" },
];

export const mediaBodies = [
  { name: "Thrissur Corporation", work: "Media & PR management" },
  { name: "Chalakudy Municipality", work: "Development documentary" },
  { name: "Perumbadappu Gramapanchayat", work: "Media & PR" },
];

export const campaignBodies = ["Vadakara Municipality", "Thiruvallur Gramapanchayat", "Kottiyur Gramapanchayat", "Padiyur Gramapanchayat"];
