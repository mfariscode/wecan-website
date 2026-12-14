// Single source of truth for what the CMS can edit. The admin UI is generated from this.

export type FieldType =
  | "text" | "textarea" | "image" | "url" | "number" | "list" | "color"
  | "category" | "projects" | "select" | "boolean" | "ref" | "refs";

export type Field = {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
  options?: string[];
  ref?: string; // for type "ref"/"refs": key of the collection this field points to
  default?: string; // single collections only: used until the field is first saved
};

export type Collection = {
  key: string;
  label: string;
  singular: string;
  group: string;
  table: "items" | "projects" | "categories";
  title: string; // field shown in list rows
  subtitle?: string;
  fields: Field[];
  single?: boolean; // exactly one record
  ordered?: boolean; // drag to reorder
};

const img = (key = "src", label = "Image"): Field => ({ key, label, type: "image", required: true });
const t = (key: string, label: string, def: string, type: FieldType = "text", help?: string): Field => ({ key, label, type, default: def, help });
const seo = (title: string, desc: string): Field[] => [
  t("seoTitle", "Browser tab / Google title", title, "text", "Shown in the browser tab and search results."),
  t("seoDescription", "Google description", desc, "textarea"),
];

export const collections: Collection[] = [
  // ---- Projects ----
  {
    key: "categories", label: "Categories", singular: "category", group: "Projects", table: "categories",
    title: "name", ordered: true,
    fields: [
      { key: "id", label: "Slug", type: "text", required: true, help: "Lowercase, no spaces. Cannot change after creation." },
      { key: "name", label: "Name", type: "text", required: true },
      { key: "parent_id", label: "Parent category", type: "category", help: "Leave empty for a top-level category. Projects live under the 'Projects' parent." },
    ],
  },
  {
    key: "leaders", label: "Leaders & bodies", singular: "leader", group: "Projects", table: "items",
    title: "name", subtitle: "designation", ordered: true,
    fields: [
      { key: "name", label: "Name", type: "text", required: true, help: "e.g. Anwar Sadath, or a body such as Sreekandapuram Municipality." },
      { key: "designation", label: "Designation", type: "text", help: "MLA, MP, Minister, Mayor… Change it here and every project and page using this leader updates." },
      { key: "area", label: "Constituency / body", type: "text", help: "e.g. Aluva, Thrissur Corporation." },
      { key: "photo", label: "Photo", type: "image" },
    ],
  },
  {
    key: "projects", label: "Projects", singular: "project", group: "Projects", table: "projects",
    title: "name", subtitle: "place", ordered: true,
    fields: [
      { key: "id", label: "Slug", type: "text", required: true, help: "Used in URLs, e.g. 'alive'. Cannot change after creation." },
      { key: "name", label: "Project name", type: "text", required: true },
      { key: "category_id", label: "Category", type: "category", required: true },
      { key: "place", label: "Place", type: "text" },
      { key: "leader_id", label: "Leader", type: "ref", ref: "leaders", help: "Pick the MLA / MP / body this project ran with. Add new ones under Leaders & bodies." },
      { key: "lead", label: "Leader (free text)", type: "text", help: "Only used when no leader is picked above." },
      { key: "text", label: "Description", type: "textarea" },
      { key: "facts", label: "Key facts", type: "list", help: "One per line." },
      { key: "image", label: "Poster image", type: "image" },
      { key: "featured_order", label: "Home poster strip position", type: "number", help: "1, 2, 3… to show on the home page strip (the first 4 are shown). Empty = not shown." },
    ],
  },
  // ---- Programs: belong to a focus area and to the project they ran under ----
  {
    key: "programs", label: "Programs", singular: "program", group: "Programs", table: "items", title: "name", subtitle: "project", ordered: true,
    fields: [
      { key: "name", label: "Program name", type: "text", required: true },
      { key: "focusArea", label: "Focus areas", type: "refs", ref: "focusAreas", required: true, help: "Tick one or more. The program is listed under each ticked focus area on the home page." },
      { key: "project", label: "Project", type: "ref", ref: "projects", required: true, help: "Listed on this project's detail page." },
      { key: "text", label: "Description", type: "textarea" },
      { key: "img", label: "Photo", type: "image" },
      { key: "lives", label: "Lives touched", type: "number", help: "Number of people reached by this program." },
    ],
  },
  // ---- Page text: one record per page; every heading, paragraph and button label ----
  {
    key: "homePage", label: "Home page text", singular: "page text", group: "Home", table: "items", title: "heroLead", single: true,
    fields: [
      t("heroPill", "Hero: small badge", "Young social innovators · RGNIYD alumni · Kerala"),
      t("heroTitleStart", "Hero: heading (start)", "Empowering change for", "text", "Heading is start + highlighted word + end."),
      t("heroTitleEm", "Hero: heading (highlighted word)", "progressive"),
      t("heroTitleEnd", "Hero: heading (end)", "impact."),
      t("heroLead", "Hero: intro", "We Can works with elected leaders and local governments to design and run social programmes that reach students, families and whole constituencies across Kerala.", "textarea"),
      t("heroButton1", "Hero: first button", "See our 25 projects"),
      t("heroButton2", "Hero: second button", "Join an internship"),
      t("advocacyEyebrow", "Poster strip: small heading", "Innovative advocacy"),
      t("advocacyTitle", "Poster strip: heading", "25 projects with Kerala’s leaders"),
      t("advocacyButton", "Poster strip: button", "See every project"),
      t("focusEyebrow", "Focus areas: small heading", "What we work on"),
      t("focusTitle", "Focus areas: heading", "Seven focus areas"),
      t("focusText", "Focus areas: intro", "Where our programmes concentrate. Hover or tap an area to see the programs behind it.", "textarea"),
      t("focusEmpty", "Focus areas: text when an area has no programs", "Programs coming soon."),
      t("provideEyebrow", "What we provide: small heading", "What we provide"),
      t("provideTitle", "What we provide: heading", "Strategic leadership solutions for elected representatives"),
      t("provideText", "What we provide: paragraph", "We work alongside elected representatives and government bodies to deliver targeted help, so every citizen in a constituency has a fair chance to thrive. Each programme moves through the same four stages.", "textarea"),
      t("stageWord", "Stage label word", "Stage", "text", "Shown before each stage number."),
      t("impactEyebrow", "Impact across Kerala: small heading", "Impact across Kerala"),
      t("impactTitle", "Impact across Kerala: heading", "From Kasaragod to Kanyakumari"),
      t("impactText", "Impact across Kerala: paragraph", "We combine research-driven solutions with the energy of youth. Working closely with government bodies and elected representatives, we have run programmes in constituencies and local bodies from the far north of Kasaragod to Kollam in the south.", "textarea"),
      t("impactLink", "Impact across Kerala: link", "Browse projects by constituency →"),
      t("internshipEyebrow", "Internship band: small heading", "Pathways to impact"),
      t("internshipTitle", "Internship band: heading", "Learn governance from the panchayat to the Rajya Sabha"),
      t("internshipText", "Internship band: paragraph", "Our interns do field visits, need assessments and administrative work beside MLAs and local bodies. Eight programmes so far, from Kasaragod commerce projects to the UNESCO Learning City in Thrissur.", "textarea"),
      t("internshipButton", "Internship band: button", "See internship programmes"),
      t("internshipImage", "Internship band: photo", "/media/images/assembly-interns.jpg", "image"),
      t("contactEyebrow", "Contact: small heading", "Contact"),
      t("contactTitle", "Contact: heading", "Plan a programme for your constituency"),
      t("contactText", "Contact: paragraph", "Tell us about your community and what you want to change.", "textarea"),
      t("formSubject", "Contact form: email subject", "Enquiry from the We Can website"),
      t("formButton", "Contact form: button", "Send message"),
      ...seo("We Can Social Innovators", "Young social innovators from RGNIYD working with elected leaders and local governments to design and run social programmes across Kerala."),
    ],
  },
  // ---- Home ----
  {
    key: "stats", label: "Impact numbers", singular: "number", group: "Home", table: "items", title: "value", subtitle: "label", ordered: true,
    fields: [{ key: "value", label: "Value", type: "text", required: true }, { key: "label", label: "Label", type: "text", required: true }],
  },
  {
    key: "focusAreas", label: "Focus areas", singular: "focus area", group: "Home", table: "items", title: "name", ordered: true,
    fields: [
      { key: "name", label: "Full name", type: "text", required: true },
      { key: "short", label: "Short name", type: "text", required: true },
      { key: "tint", label: "Colour", type: "color" },
      { key: "icon", label: "Icon (SVG path)", type: "text", help: "24×24 stroke path data." },
      { key: "fact", label: "Highlight", type: "textarea" },
    ],
  },
  {
    key: "stages", label: "How we work (stages)", singular: "stage", group: "Home", table: "items", title: "title", subtitle: "n", ordered: true,
    fields: [{ key: "n", label: "Number", type: "text", required: true }, { key: "title", label: "Title", type: "text", required: true }, { key: "body", label: "Description", type: "textarea" }],
  },
  {
    key: "regions", label: "Where we work", singular: "region group", group: "Home", table: "items", title: "type", ordered: true,
    fields: [{ key: "type", label: "Group title", type: "text", required: true }, { key: "places", label: "Places", type: "list", help: "One per line." }],
  },
  {
    key: "quotes", label: "Testimonials", singular: "testimonial", group: "Home", table: "items", title: "name", subtitle: "role", ordered: true,
    fields: [
      { key: "text", label: "Quote", type: "textarea", required: true },
      { key: "name", label: "Name", type: "text", required: true },
      { key: "role", label: "Role", type: "text" },
      { key: "img", label: "Photo", type: "image" },
    ],
  },
  // ---- About ----
  {
    key: "aboutPage", label: "About page text", singular: "page text", group: "About", table: "items", title: "heroTitle", single: true,
    fields: [
      t("heroEyebrow", "Hero: small heading", "About us · Our story"),
      t("heroTitle", "Hero: heading", "Committed to helping communities reach their dreams"),
      t("heroLead", "Hero: intro", "We Can is a team of young social innovators from the alumni of the Rajiv Gandhi National Institute of Youth Development (RGNIYD), bringing socio-economic development to communities through elected leaders and local governments.", "textarea"),
      t("heroPhoto1", "Hero: photo", "/media/images/kasaragod-field.jpg", "image"),
      t("legacyEyebrow", "Legacy: small heading", "The We Can legacy"),
      t("legacyTitle", "Legacy: heading", "Expertise, joined with the energy of youth"),
      t("legacyLead", "Legacy: paragraph", "Established expertise combined with youthful energy is a powerful force for social change. Three RGNIYD graduates started We Can to prove it.", "textarea"),
      t("foundersLabel", "Founders: label", "The founders"),
      t("pathEyebrow", "Story steps: small heading", "Our path"),
      t("pathTitle", "Story steps: heading", "How three graduates became We Can"),
      t("visionEyebrow", "Vision: small heading", "Our vision"),
      t("visionTitle", "Vision: heading", "Empowered communities, a prosperous future for all"),
      t("visionText", "Vision: paragraph", "We see a future where our commitment to socio-economic development helps communities empower themselves. We work with elected representatives and government bodies to deliver targeted help, so every citizen can thrive and each person’s potential, and the community’s, is unlocked.", "textarea"),
      t("bringEyebrow", "What we bring: small heading", "Expertise"),
      t("bringTitle", "What we bring: heading", "What we bring"),
      t("bringText", "What we bring: intro", "Trained at RGNIYD, the national institute for youth development, in four disciplines.", "textarea"),
      t("testimonialsTitle", "Testimonials: heading", "", "text", "Leave empty to use the site-wide heading."),
      t("ctaTitle", "Bottom banner: heading", "See what we’ve built together"),
      t("ctaText", "Bottom banner: text", "25 projects with MLAs, MPs and local bodies across Kerala."),
      t("ctaButton1", "Bottom banner: first button", "Explore our work"),
      t("ctaButton2", "Bottom banner: second button", "Join with us"),
      ...seo("About", "Our story: young social innovators from RGNIYD working with elected leaders for socio-economic development in Kerala."),
    ],
  },
  {
    key: "founders", label: "Founders", singular: "founder", group: "About", table: "items", title: "name", subtitle: "role", ordered: true,
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "role", label: "Short role (e.g. CEO)", type: "text" },
      { key: "title", label: "Full title", type: "text" },
      { key: "photo", label: "Photo", type: "image" },
    ],
  },
  {
    key: "chapters", label: "Our story steps", singular: "step", group: "About", table: "items", title: "title", subtitle: "label", ordered: true,
    fields: [
      { key: "label", label: "Small label", type: "text", required: true },
      { key: "title", label: "Title", type: "text", required: true },
      { key: "body", label: "Description", type: "textarea" },
      { key: "icon", label: "Icon (SVG path)", type: "text", help: "24×24 stroke path data. Optional." },
    ],
  },
  {
    key: "expertise", label: "What we bring (disciplines)", singular: "discipline", group: "About", table: "items", title: "title", ordered: true,
    fields: [{ key: "title", label: "Title", type: "text", required: true }, { key: "body", label: "Description", type: "textarea" }],
  },
  // ---- Photos, videos and clippings (shown on several pages) ----
  {
    key: "team", label: "Team", singular: "team member", group: "About", table: "items", title: "name", subtitle: "role", ordered: true,
    fields: [{ key: "name", label: "Name", type: "text", required: true }, { key: "role", label: "Role", type: "text" }, { key: "photo", label: "Photo", type: "image" }],
  },
  { key: "logos", label: "Partner logos", singular: "logo", group: "About", table: "items", title: "alt", ordered: true, fields: [img(), { key: "alt", label: "Organisation name", type: "text", required: true }] },
  { key: "gallery", label: "Photo gallery", singular: "photo", group: "About", table: "items", title: "alt", ordered: true, fields: [img(), { key: "alt", label: "Description", type: "text", required: true }] },
  { key: "headlines", label: "Newspaper clippings", singular: "clipping", group: "About", table: "items", title: "alt", ordered: true, fields: [img(), { key: "alt", label: "Description", type: "text", required: true }] },
  {
    key: "videos", label: "Videos", singular: "video", group: "About", table: "items", title: "label", ordered: true,
    fields: [
      { key: "url", label: "YouTube URL", type: "url", required: true },
      { key: "src", label: "Thumbnail", type: "image", required: true },
      { key: "label", label: "Label", type: "text", required: true },
    ],
  },
  // ---- Internship ----
  {
    key: "internshipPage", label: "Internship page text", singular: "page text", group: "Internship", table: "items", title: "heroTitle", single: true,
    fields: [
      t("headerButton", "Top-bar button on this page", "Apply now"),
      t("headerButtonLink", "Top-bar button: link", "#apply"),
      t("heroEyebrow", "Hero: small heading", "Internships & volunteer programmes"),
      t("heroTitle", "Hero: heading", "Learn how change gets made"),
      t("heroLead", "Hero: intro", "Train with us in social work, field visits and administration alongside MLAs and local bodies. You leave knowing how governance works, from the grama panchayat to the Rajya Sabha.", "textarea"),
      t("heroButton1", "Hero: first button", "Apply for an internship"),
      t("heroButton2", "Hero: second button", "Past programmes"),
      t("heroImage", "Hero: photo", "/media/images/assembly-interns.jpg", "image"),
      t("programmesEyebrow", "Programmes: small heading", "Past programmes"),
      t("programmesTitle", "Programmes: heading", "Past internship programmes"),
      t("programmesText", "Programmes: intro", "Every intern works on a live project with a real client: a panchayat, a district office or an MLA.", "textarea"),
      t("applyEyebrow", "Apply: small heading", "Apply"),
      t("applyTitle", "Apply: heading", "Start your social impact journey"),
      t("applyText", "Apply: paragraph", "Tell us who you are and what you want to learn. We match interns to live projects as they open.", "textarea"),
      t("formCollege", "Application form: college label", "College or university"),
      t("formWhy", "Application form: motivation label", "Why do you want to join?"),
      t("formSubject", "Application form: email subject", "Internship application"),
      t("formButton", "Application form: button", "Submit application"),
      ...seo("Internship", "Internships and volunteer programmes in social work, field research and local governance across Kerala."),
    ],
  },
  {
    key: "internshipHighlights", label: "Highlight numbers", singular: "highlight", group: "Internship", table: "items", title: "title", subtitle: "value", ordered: true,
    fields: [{ key: "value", label: "Number", type: "text", required: true }, { key: "title", label: "Title", type: "text", required: true }, { key: "body", label: "Description", type: "textarea" }],
  },
  {
    key: "internshipPerks", label: "Apply checklist", singular: "point", group: "Internship", table: "items", title: "text", ordered: true,
    fields: [{ key: "text", label: "Text", type: "text", required: true }],
  },
  {
    key: "programmes", label: "Internship programmes", singular: "programme", group: "Internship", table: "items", title: "name", subtitle: "place", ordered: true,
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "place", label: "Place", type: "text" },
      { key: "when", label: "When", type: "text" },
      { key: "fact", label: "Key fact", type: "text" },
      { key: "text", label: "Description", type: "textarea" },
      { key: "img", label: "Image", type: "image" },
    ],
  },
  // ---- Our Work ----
  {
    key: "ourWorkPage", label: "Our Work page text", singular: "page text", group: "Our Work", table: "items", title: "title", single: true,
    fields: [
      t("eyebrow", "Hero: small heading", "Our work · 25 projects"),
      t("title", "Hero: heading", "Helping elected leaders turn ideas into programmes"),
      t("lead", "Hero: intro", "Change across the coast of Kerala, one constituency at a time. Each project below was designed and run with an MLA, MP or local body.", "textarea"),
      t("heroStatLabel", "Hero: label under the project count", "Projects with MLAs, MPs and local bodies", "text", "The number above it is counted automatically."),
      t("filterAll", "Filter: “all” button", "All projects"),
      t("visualTitle", "Videos section: heading", "Key visual stories"),
      t("ctaTitle", "Bottom banner: heading", "Want a programme like these in your constituency?"),
      t("ctaButton", "Bottom banner: button", "Send us a message"),
      ...seo("Our Work", "25 social programmes designed and run with MLAs, MPs and local bodies across Kerala."),
    ],
  },
  {
    key: "projectPage", label: "Project detail page text", singular: "page text", group: "Our Work", table: "items", title: "programsEyebrow", single: true,
    fields: [
      t("backLink", "Back link", "← All projects"),
      t("programsEyebrow", "Programs: small heading", "Programs under this project"),
      t("programsHeading", "Programs: heading when empty", "Programs"),
      t("programWord", "Word for one program", "program"),
      t("programsWord", "Word for several programs", "programs", "text", "Shown as “3 programs”."),
      t("nextLabel", "Next project: small heading", "Next project"),
      t("nextButton", "Next project: button", "View project →"),
      t("programsEmpty", "Text when a project has no programs", "Programs for this project will be listed here soon."),
      t("ctaTitle", "Bottom banner: heading", "Want a programme like this in your constituency?"),
      t("ctaButton", "Bottom banner: button", "Send us a message"),
    ],
  },
  // ---- Media & PR ----
  {
    key: "mediaPage", label: "Page text", singular: "page text", group: "Media & PR", table: "items", title: "title", single: true,
    fields: [
      t("eyebrow", "Hero: small heading", "Media management & public relations"),
      t("title", "Hero: heading", "Strategic communication for leaders and local bodies"),
      t("lead", "Hero: intro", "We have built the public image of MLAs and local self-government bodies across Kerala, from daily media relations to high-impact election campaigns. Our work connects leaders with the people they serve.", "textarea"),
      t("heroStat", "Hero: big number", "50+"),
      t("heroStatLabel", "Hero: label under the number", "Organisations nationwide trust us"),
      t("servicesEyebrow", "Services: small heading", "What we do"),
      t("servicesTitle", "Services: heading", "Four ways we build public trust"),
      t("clientsEyebrow", "Clients: small heading", "Clients"),
      t("clientsTitle", "Clients section heading", "Key projects and clients"),
      t("leadersTitle", "Leaders list heading", "Leaders & representatives"),
      t("bodiesTitle", "Government bodies list heading", "Government bodies & institutions"),
      t("campaignEyebrow", "Campaign: small heading", "Campaigns"),
      t("campaignTitle", "Campaign heading", "Election campaigning & candidate profiling"),
      t("campaignText", "Campaign text", "Extensive video campaigns and candidate profiles for LSGD elections across Kerala.", "textarea"),
      t("ctaTitle", "Bottom banner: heading", "Plan your next campaign with us"),
      t("ctaButton", "Bottom banner: button", "Send us a message"),
      ...seo("Media & PR", "Media management, public relations and election campaigns for MLAs and local self-government bodies in Kerala."),
    ],
  },
  { key: "mediaServices", label: "Services", singular: "service", group: "Media & PR", table: "items", title: "title", ordered: true, fields: [{ key: "title", label: "Title", type: "text", required: true }, { key: "body", label: "Description", type: "textarea" }] },
  { key: "mediaLeaders", label: "Leaders we work with", singular: "leader", group: "Media & PR", table: "items", title: "leader", subtitle: "role", ordered: true, fields: [{ key: "leader", label: "Leader", type: "ref", ref: "leaders", required: true, help: "Name, designation and photo come from Leaders & bodies." }, { key: "role", label: "Role text (optional)", type: "text", help: "Leave empty to show the leader's designation and constituency." }] },
  { key: "mediaBodies", label: "Local bodies (media work)", singular: "body", group: "Media & PR", table: "items", title: "name", subtitle: "work", ordered: true, fields: [{ key: "name", label: "Name", type: "text", required: true }, { key: "work", label: "Work done", type: "text" }] },
  { key: "campaignBodies", label: "Campaign bodies", singular: "body", group: "Media & PR", table: "items", title: "name", ordered: true, fields: [{ key: "name", label: "Name", type: "text", required: true }] },
  // ---- Site ----
  {
    key: "siteText", label: "Site-wide text", singular: "text", group: "Site", table: "items", title: "siteName", single: true,
    fields: [
      t("siteName", "Site name", "We Can Social Innovators", "text", "Used in browser tab titles and the logo alt text."),
      t("siteDescription", "Default Google description", "Young social innovators from RGNIYD working with elected leaders and local governments to design and run social programmes across Kerala.", "textarea"),
      t("headerButton", "Top-bar button (default)", "Get in touch"),
      t("footerBlurb", "Footer: about text", "Social innovators working with elected leaders for socio-economic development across Kerala."),
      t("footerPages", "Footer: pages column title", "Pages"),
      t("footerFollow", "Footer: social column title", "Follow"),
      t("footerContact", "Footer: contact column title", "Contact"),
      t("footerCopyright", "Footer: copyright name", "We Can Social Innovators", "text", "Shown after © and the year."),
      t("footerLegal", "Footer: legal text", "Terms and Conditions · Privacy Policy"),
      t("footerRights", "Footer: rights text", "All rights reserved.", "text", "Shown after the copyright name."),
      t("logo", "Logo (dark text, for light backgrounds)", "/images/wecan-logo.png", "image"),
      t("logoWhite", "Logo (white, for dark backgrounds and footer)", "/images/wecan-logo-white.png", "image"),
      t("headerButtonLink", "Top-bar button: link", "/#contact", "text", "Where the top-bar button goes, e.g. /#contact or /internship#apply."),
      t("phoneLabel", "Contact: phone label", "Phone"),
      t("emailLabel", "Contact: email label", "Email"),
      t("callLine", "Contact line above buttons", "Call {phone} or write to {email}", "text", "{phone} and {email} come from Contact details."),
      t("formName", "Form: name label", "Name"),
      t("formMessage", "Form: message label", "Message"),
      t("livesLabel", "“lives touched” wording", "lives touched", "text", "Shown after a number of people reached."),
      t("visualEyebrow", "Videos section: small heading", "Visual stories"),
      t("visualTitle", "Videos section: heading (default)", "Discover the key visual stories"),
      t("visualText", "Videos section: paragraph", "Explore our journey visually. We bring impactful programmes that help develop society nationwide.", "textarea"),
      t("visualButton", "Videos section: button", "Subscribe on YouTube"),
      t("visualLink", "Videos section: button link", "", "url", "Leave empty to use the YouTube link from Social links."),
      t("visualHint", "Videos section: scroll hint", "Swipe or scroll sideways →"),
      t("galleryEyebrow", "Gallery: small heading", "Gallery · {count} photos", "text", "{count} becomes the number of photos."),
      t("galleryTitle", "Gallery: heading", "Inspiring visions: a visual journey"),
      t("galleryLink", "Gallery: link", "See all {count} photos →"),
      t("headlinesEyebrow", "News clippings: small heading", "In the news · {count} clippings"),
      t("headlinesTitle", "News clippings: heading", "Stories that made headlines"),
      t("headlinesLink", "News clippings: link", "All {count} clippings →"),
      t("partnersTitle", "Partner logos: heading", "Trusted by 50+ organisations nationwide"),
      t("testimonialsEyebrow", "Testimonials: small heading", "Testimonials"),
      t("testimonialsTitle", "Testimonials: heading (default)", "What leaders say"),
      t("teamEyebrow", "Team: small heading", "Team"),
      t("teamTitle", "Team: heading (default)", "Meet our talented team"),
      t("teamText", "Team: intro", "Our dedicated team works behind the scenes to bring our projects to life.", "textarea"),
      t("formNote", "Contact form: note under button", "Opens your email app, addressed to {email}", "text", "{email} becomes the contact email."),
    ],
  },
  {
    key: "contact", label: "Contact details", singular: "contact", group: "Site", table: "items", title: "email", single: true,
    fields: [
      { key: "phone", label: "Phone (display)", type: "text", required: true },
      { key: "phoneHref", label: "Phone link", type: "text", required: true, help: "e.g. tel:+919400654112" },
      { key: "email", label: "Email", type: "text", required: true },
    ],
  },
  { key: "nav", label: "Navigation", singular: "link", group: "Site", table: "items", title: "label", subtitle: "href", ordered: true, fields: [{ key: "label", label: "Label", type: "text", required: true }, { key: "href", label: "Path", type: "text", required: true }] },
  { key: "socials", label: "Social links", singular: "link", group: "Site", table: "items", title: "label", subtitle: "href", ordered: true, fields: [{ key: "label", label: "Label", type: "text", required: true }, { key: "href", label: "URL", type: "url", required: true }] },
];

export const byKey = new Map(collections.map((c) => [c.key, c]));
export const itemCollections = collections.filter((c) => c.table === "items");
