/** Portfolio content for Priyojit Chowdhury. Only confirmed details are included. */
export const profile = {
  name: "Priyojit Chowdhury",
  first: "Priyojit",
  role: "Computer Science & Engineering Student | Aspiring Software Developer",
  stack: ["C", "Python", "JavaScript", "React", "Node.js"],
  location: "Bolpur, West Bengal, India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  intro: "I am a Computer Science & Engineering student interested in software development, web technologies, AI-enabled applications and thoughtful digital experiences. I enjoy learning by building projects across web, productivity and creative technology.",
  links: {
    github: "https://github.com/priyojit04",
    linkedin: "https://www.linkedin.com/in/priyojit-chowdhury-506694252/",
    email: "priyojitchowdhury2001@gmail.com",
    resume: "/resume.pdf",
  },
};

export const site = {
  url: "https://priyojit04.github.io/",
  title: "Priyojit Chowdhury · Computer Science & Engineering",
  description: "Portfolio of Priyojit Chowdhury, a Computer Science and Engineering student interested in software development, web technologies and AI-enabled projects.",
};

export const signature = { text: "Priyojit Chowdhury" };

export const copy = {
  status: "Open to opportunities",
  headline: "Curious mind. Practical builds. Continuous learning.",
  work: {
    heading: "Ideas I am exploring.",
    intro: "A collection of software and technology project concepts across web development, AI and everyday problem-solving.",
  },
  projects: {
    heading: "Things I am building and exploring.",
    moreTitle: "Explore my GitHub.",
  },
  roadmapHeading: "My learning journey.",
  skillsHeading: "Tools and technologies I work with.",
  contactIntro: "Explore my work, open my résumé, or connect with me through the links below.",
  deskNote: "Open to learning, collaboration & opportunities",
  deskNoteSmall: "West Bengal, India",
  photoCaption: "Priyojit Chowdhury",
  year: "2026",
};

export const about = {
  paragraphs: [
    "I am Priyojit Chowdhury, a Computer Science & Engineering student at Government College of Engineering and Leather Technology (GCELT), Kolkata.",
    "My interests include programming, web development, AI-based applications, UI/UX and creative digital work. I enjoy exploring ideas and turning them into practical projects while continuously improving my skills.",
  ],
  values: [
    "Keep learning and stay curious.",
    "Build practical projects to strengthen fundamentals.",
    "Focus on clear, responsive and user-friendly experiences.",
    "Be open to feedback, collaboration and improvement.",
  ],
  award: "",
};

export const screenCode = {
  shipped: [
    { key: "focus", value: "Build and learn" },
    { key: "interests", value: "Web · AI · UI/UX" },
    { key: "location", value: "Kolkata, India" },
  ],
};

export const metrics = [
  { value: "8", label: "portfolio project concepts" },
  { value: "78.6%", label: "Higher Secondary result" },
  { value: "66.86%", label: "Madhyamik result" },
  { value: "674", label: "WBJEE 2023 SC rank" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

// No employment case studies or measured outcomes have been supplied yet.
export const caseStudies: CaseStudy[] = [];

/** Education only; no unverified employment history is presented. */
export const experience = [
  {
    role: "B.Tech – Computer Science & Engineering",
    company: "Government College of Engineering and Leather Technology (GCELT)",
    period: "Current",
    place: "Kolkata, West Bengal",
    points: ["Pursuing undergraduate studies in Computer Science & Engineering."],
  },
  {
    role: "Higher Secondary (WBCHSE)",
    company: "Bolpur N.N.B. High School",
    period: "2021 · 78.6%",
    place: "Bolpur, West Bengal",
    points: ["Completed Higher Secondary education under WBCHSE."],
  },
  {
    role: "Madhyamik (WBBSE)",
    company: "Bolpur High School",
    period: "2019 · 66.86%",
    place: "Bolpur, West Bengal",
    points: ["Completed Madhyamik education under WBBSE."],
  },
];

export const projects = [
  { title: "PriMi AI – Personal AI Assistant", tag: "AI · Personal Assistant", description: "A personal AI assistant project concept exploring helpful AI-powered interactions.", stack: ["AI", "Web Development"], repo: "https://github.com/priyojit04", live: "", image: "" },
  { title: "Doctor Appointment Booking System", tag: "Web · Healthcare", description: "A healthcare-focused appointment booking system concept.", stack: ["Web Development", "UI/UX"], repo: "https://github.com/priyojit04", live: "", image: "/images/project-sample.png" },
  { title: "IPL Central Intelligence", tag: "Sports · Data", description: "A cricket information and analysis project concept centered on the IPL.", stack: ["Web Development", "Data"], repo: "https://github.com/priyojit04", live: "", image: "" },
  { title: "Personal Finance Tracker", tag: "Productivity · Finance", description: "A personal finance and expense tracking application concept.", stack: ["Web Development", "Database"], repo: "https://github.com/priyojit04", live: "", image: "" },
  { title: "AI-Based Fake News Detection System", tag: "AI · Information", description: "An AI-based concept for assessing the credibility of news content.", stack: ["Python", "AI"], repo: "https://github.com/priyojit04", live: "", image: "" },
  { title: "AI Digital Scam & Phishing Detection Assistant", tag: "AI · Cyber Awareness", description: "A digital safety assistant concept focused on scam and phishing awareness.", stack: ["AI", "Web Development"], repo: "https://github.com/priyojit04", live: "", image: "" },
  { title: "E-Commerce Website", tag: "Web · E-Commerce", description: "An online shopping website project concept.", stack: ["HTML", "CSS", "JavaScript"], repo: "https://github.com/priyojit04", live: "", image: "" },
  { title: "Smart Home Management System", tag: "IoT · Automation", description: "A smart home management and automation project concept.", stack: ["Web Development", "Automation"], repo: "https://github.com/priyojit04", live: "", image: "" },
];

export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Priyojit Chowdhury", sub: "CSE Student", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and what I enjoy", color: "#22396e" },
  work: { title: "Explorations", sub: "Ideas and concepts", color: "#8a6420" },
  projects: { title: "Projects", sub: "Built and explored", color: "#7a2a22" },
  journey: { title: "My journey", sub: "Education and learning", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "My toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let's connect", color: "#8f5a1e" },
};

export const journey = [
  { year: "2019", title: "Madhyamik", place: "Bolpur High School", text: "Completed WBBSE Madhyamik with 66.86%.", tag: "Education" },
  { year: "2021", title: "Higher Secondary", place: "Bolpur N.N.B. High School", text: "Completed WBCHSE Higher Secondary with 78.6%.", tag: "Education" },
  { year: "2023", title: "WBJEE", place: "West Bengal", text: "WBJEE 2023: GMR 10335 and SC category rank 674.", tag: "Entrance exam" },
  { year: "Now", title: "B.Tech CSE", place: "GCELT, Kolkata", text: "Pursuing Computer Science & Engineering and developing project ideas.", tag: "Education" },
];

export const moreRepos = [
  { name: "GitHub Profile", note: "Explore my repositories and development work" },
];

export const skills = [
  { group: "Programming", items: ["C", "Python", "JavaScript"] },
  { group: "Frontend", items: ["HTML", "CSS", "React", "Responsive Design"] },
  { group: "Backend & Database", items: ["Node.js", "REST APIs", "MySQL", "SQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Visual Studio Code"] },
  { group: "Design & Media", items: ["UI/UX", "Canva", "Online Art", "Photo Editing", "Video Editing"] },
];
