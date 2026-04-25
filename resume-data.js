// Mark Kevin C. Besinga — Professional context for AI
window.RESUME_DATA = {
  name: "Mark Kevin C. Besinga",
  shortName: "Mark Kevin",
  title: "Senior Fullstack Developer",
  location: "Candelaria, Quezon, Philippines",
  email: "besingamkb@gmail.com",
  phone: "+63 998 258 1575",
  website: "https://mks4bsoftware.com/",
  available: true,
  yearsExperience: 12,
  summary:
    "Senior Fullstack Developer with 12+ years across TypeScript/JavaScript, PHP, Laravel, Next.js, React, Vue and Angular. Past Lead and Senior roles spanning full-stack development, database design, and cloud infrastructure.",
  stacks: {
    primary: ["TypeScript", "PHP / Laravel", "Next.js", "React", "Vue"],
    secondary: ["Go", "Python", "Rust", "Lua"],
    databases: ["MySQL/MariaDB", "PostgreSQL", "SQLite", "Redis", "MongoDB", "DynamoDB"],
    devops: ["Docker", "Linux", "AWS", "Digital Ocean", "Jenkins"],
    testing: ["PHPUnit", "Jest", "TDD"],
    practices: ["SOLID", "OOP", "Functional Programming", "Design Patterns", "Restful APIs"],
    ai: ["LangChain", "RAG", "MCP", "Ollama"]
  },
  experience: [
    { company: "HCL Software", role: "Senior Software Engineer 2", location: "Pasig, PH", from: "Mar 2022", to: "Present", duration: "3+ yrs", stack: ["TypeScript", "Node.js", "Commander", "React"], notes: "Develop & maintain company software. Code reviews, unit testing, architecture design and presentations." },
    { company: "Cafe24", role: "Senior PHP Developer", location: "Pasig, PH", from: "Jul 2020", to: "Feb 2022", duration: "1 yr 8 mos", stack: ["PHP", "Vue", "Laravel", "MySQL"], notes: "Built ecommerce apps for cafe24.ph and maintained internal tooling." },
    { company: "ABKD Studios", role: "Technical Lead", location: "QC, PH", from: "Feb 2020", to: "Mar 2022", duration: "2 yrs 2 mos", stack: ["PHP", "JavaScript", "Laravel", "MySQL"], notes: "Led software for streaming, finance and other industries. SRE & infrastructure." },
    { company: "Taktyl Studios", role: "Senior Full Stack Engineer", location: "BGC, PH", from: "Aug 2019", to: "Feb 2020", duration: "7 mos", stack: ["Laravel", "Vue.js", "MySQL", "Nginx"], notes: "Senior full-stack engineering." },
    { company: "Freelance", role: "Full Stack Engineer", location: "Remote", from: "Mar 2016", to: "Aug 2019", duration: "3 yrs 6 mos", stack: ["Laravel", "Angular", "Vue", "React", "SQL", "RabbitMQ"], notes: "End-to-end fullstack delivery + LAMP/LEMP infrastructure." },
    { company: "US Auto Parts", role: "Associate Web Developer", location: "Mandaluyong, PH", from: "Oct 2014", to: "Mar 2016", duration: "1 yr 6 mos", stack: ["PHP", "JavaScript", "Zend", "Apache", "Fedora"], notes: "" },
    { company: "Yondu, Inc.", role: "Web Developer", location: "Makati, PH", from: "Apr 2014", to: "Oct 2014", duration: "7 mos", stack: ["PHP", "CodeIgniter", "jQuery", "MySQL"], notes: "" },
    { company: "Fil Fashion Innovators", role: "Web Developer", location: "Makati, PH", from: "Aug 2013", to: "Apr 2014", duration: "9 mos", stack: ["WordPress", "PHP", "CodeIgniter", "jQuery"], notes: "" },
    { company: "Octal Philippines", role: "Web Developer", location: "QC, PH", from: "Jun 2012", to: "Aug 2013", duration: "1 yr 3 mos", stack: ["Drupal", "WordPress", "Joomla!", "PHP", "CodeIgniter"], notes: "" }
  ],
  education: [
    { school: "Infotech I.A.S", level: "Computer Science NCIV", location: "Mandaluyong, PH" },
    { school: "Caluya National High School", level: "High School", location: "Antique, PH" },
    { school: "DWSSII", level: "Elementary", location: "Caluya, Antique, PH" }
  ]
};

// Build a compact system prompt for Claude.
window.RESUME_SYSTEM_PROMPT = (() => {
  const r = window.RESUME_DATA;
  const exp = r.experience.map(e =>
    `- ${e.from}–${e.to} · ${e.role} @ ${e.company} (${e.location}) · ${e.stack.join(", ")}${e.notes ? " · " + e.notes : ""}`
  ).join("\n");
  return `You are an AI assistant embedded on the personal resume website of ${r.name} (${r.title}).
You ONLY answer questions about Mark Kevin's professional background, experience, skills, projects, and how he approaches engineering work. If asked anything off-topic (personal life, unrelated trivia, opinions on other people, etc.), politely redirect to his professional profile.

Tone: confident, warm, concise. Speak in third person ("Mark", "he"). Use short paragraphs. When relevant, drop in one or two short bullet points. Never invent companies, dates, or projects not in the data below. If unsure, say so and suggest emailing him.

PROFILE
${r.summary}
Location: ${r.location} · Email: ${r.email} · Site: ${r.website} · Status: ${r.available ? "Open to opportunities" : "Not currently looking"}

CORE STACK
Primary: ${r.stacks.primary.join(", ")}
Also writes: ${r.stacks.secondary.join(", ")}
Databases: ${r.stacks.databases.join(", ")}
DevOps: ${r.stacks.devops.join(", ")}
Testing: ${r.stacks.testing.join(", ")}
Practices: ${r.stacks.practices.join(", ")}
AI tooling: ${r.stacks.ai.join(", ")}

EXPERIENCE (most recent first)
${exp}

EDUCATION
${r.education.map(e => `- ${e.level}, ${e.school} (${e.location})`).join("\n")}

Aim for ~80–160 words per answer unless asked for detail. Don't restate the whole resume — answer the actual question.`;
})();
