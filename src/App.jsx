import { useEffect, useRef, useState } from "react";

const GITHUB = "https://github.com/Prasadeni";
const LINKEDIN = "https://www.linkedin.com/in/chamodi-prasadeni-de-silva-75279a330/";
const EMAIL = "chamodiprasadenidesilva@gmail.com";

// Put project screenshots in public/projects/ using these image names.
// Paste each repository link into "repo".
const projects = [
  { name: "SmartCare Baby", image: "smartcare.jpg", repo: "https://github.com/Prasadeni/SmartCare-Baby",
  text: "A bilingual (English and Sinhala) healthcare platform supporting mothers and caregivers through pregnancy and early childhood. I contributed to both frontend and backend development.",
  features: [
    "Pregnancy tracking and baby growth monitoring",
    "Vaccination records and developmental milestone checklists",
    "Symptom assessment and specialist booking",
    "Printable clinical reports",
    "Secure login with JWT authentication",
    "AI assistant using Gemini API and RAG",
  ],
  tags: ["React", "Node.js", "Express", "MongoDB", "Gemini API"] },

  { name: "EcoWatt", image: "ecowatt.jpg", repo: "https://github.com/Prasadeni/EcoWatt",
  text: "An AI-powered energy intelligence platform that helps Sri Lankan households monitor and optimise rooftop solar systems and make smarter energy decisions.",
  features: [
    "Solar performance monitoring with SolisCloud API",
    "Energy analytics and weather integration",
    "Electricity bill savings insights and CEB bill analysis",
    "Generation-drop detection",
    "Anomaly detection using Isolation Forest",
    "EV charging recommendations",
  ],
  tags: ["React Native", "Expo", "SolisCloud API", "OpenWeather API", "Isolation Forest"] },

{ name: "Future Finder", image: "futurefinder.jpg", repo: "https://github.com/Prasadeni/Future-Finder",
  text: "A smart career guidance platform that helps students find suitable career paths. As team leader, I guided development and contributed to the core functionality.",
  features: [
    "Weighted skills assessment",
    "Personalised career recommendations",
    "Skill-gap analysis and career roadmaps",
    "Career comparison and learning resources",
    "CV generation",
    "45 test cases passed (100%), 4.6/5 in user testing",
  ],
  tags: ["PHP", "MySQL", "JavaScript", "PHPMailer"] },

{ name: "Employee Leave Management", image: "leave.jpg", repo: "https://github.com/Prasadeni/Employee_Leave_Management_System",
  text: "A web application that simplifies employee leave administration, with separate access for employees and administrators.",
  features: [
    "Employee and administrator authentication",
    "Leave applications and approval management",
    "Leave request history",
    "Administrative dashboard",
    "Visual leave calendar",
    "Object-oriented PHP with a MySQL database",
  ],
  tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"] },

];
const skills = {
  "Frontend": ["React", "JavaScript", "HTML5", "CSS", "Bootstrap"],
  "Backend and data": ["Java", "PHP", "C", "MySQL", "Database design"],
  "Tools": ["Git", "GitHub", "VS Code", "XAMPP", "Excel", "PowerPoint"],
  "People and business": ["Leadership", "Communication", "Problem solving", "Management"],
};
// Create a free form at formspree.io and paste its link here.
const FORM_URL = "";

const icon = (n, v = "original") => `https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/${n}/${n}-${v}.svg`;
const icons = { React: icon("react"), JavaScript: icon("javascript"), HTML5: icon("html5"), CSS: icon("css3"), Bootstrap: icon("bootstrap"), Java: icon("java"), PHP: icon("php"), C: icon("c"), MySQL: icon("mysql"), Git: icon("git"), GitHub: icon("github"), "VS Code": icon("vscode") };

function ContactForm() {
  const [status, setStatus] = useState("");
  async function send(e) {
    e.preventDefault();
    const form = e.target, data = new FormData(form);
    if (!FORM_URL) {
      const body = `${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(body)}`;
      setStatus("Your email app should open. Press send there to deliver it.");
      return;
    }
    setStatus("Sending…");
    try {
      const res = await fetch(FORM_URL, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset(); setStatus("Thank you! Your message was sent.");
    } catch { setStatus("Sorry, it didn’t send. Please email me directly."); }
  }
  return (
    <form onSubmit={send}>
      <label>Name<input name="name" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Subject<input name="subject" required /></label>
      <label>Message<textarea name="message" rows="5" required /></label>
      <button className="btn main">Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}

const about = [
  ["What I study", "I'm pursuing a BSc Honours in Industrial Information Technology at Uva Wellassa University of Sri Lanka, where I explore the connection between information technology, business and management."],
  ["What I build", "I enjoy developing web and mobile applications that solve practical problems. My interests include frontend development, ASP.NET full-stack development, database-driven applications and creating intuitive user interfaces."],
  ["How I work", "I'm a curious and creative learner who values collaboration, continuous improvement and problem-solving. I enjoy exploring new technologies, sharing ideas and approaching challenges with both analytical thinking and creativity."],
];
const links = ["About", "Education", "Projects", "Skills", "Contact"];

const Tags = ({ list }) => <ul className="tags">{list.map(t => <li key={t}>{t}</li>)}</ul>;
const Out = ({ href, className, children }) => <a className={className} href={href} target="_blank" rel="noopener">{children}</a>;

const stats = [[projects.length, "+", "Featured Projects"], [12, "+", "Technologies"], [45, "", "Test Cases Passed"], [4.6, "/5", "User Rating"]];
const education = [
  ["uwu.png", "2024 – Present", "BSc Honours in Industrial Information Technology", "Uva Wellassa University of Sri Lanka, Badulla"],
  ["southlands.png", "2020 – 2022", "GCE Advanced Level (Arts Stream)", "G/Southlands College, Galle Fort"],
];

function Count({ to, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    let frame;
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      const start = performance.now();
      const step = t => {
        const p = Math.max(0, Math.min((t - start) / 1400, 1));
        setN(to * p);
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    o.observe(ref.current);
    return () => { o.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <strong ref={ref}>{Number.isInteger(to) ? Math.round(n) : n.toFixed(1)}{suffix}</strong>;
}

function Logo({ file, name }) {
  const [missing, setMissing] = useState(false);
  return <span className="logo-box">{missing ? (file === "uwu.png" ? "UWU" : "SC") : <img src={`logos/${file}`} alt={`${name} logo`} onError={() => setMissing(true)} />}</span>;
}

function ProjectCard({ p }) {
  const [missing, setMissing] = useState(false);
  return (
    <article className="card project reveal">
      <div className="shot">{missing ? <span>{p.name}</span> : <img src={`projects/${p.image}`} alt={`${p.name} screenshot`} onError={() => setMissing(true)} />}</div>
      <div className="body"><h3>{p.name}</h3><p>{p.text}</p>
      {p.features && (
  <details className="features">
    <summary>Key Features</summary>
    <ul>{p.features.map(f => <li key={f}>{f}</li>)}</ul>
  </details>
)}
      <Tags list={p.tags} />
        <Out href={p.repo || GITHUB} className="btn main">{p.repo ? "Visit GitHub" : "Visit My GitHub"}</Out></div>
    </article>
  );
}

export default function App() {
  const [active, setActive] = useState("");
  const [tab, setTab] = useState(0);
  const [group, setGroup] = useState(Object.keys(skills)[0]);
  useEffect(() => {
    const reveal = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("show"); reveal.unobserve(e.target); }
    }), { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));
    const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("section").forEach(el => spy.observe(el));
    return () => { reveal.disconnect(); spy.disconnect(); };
  }, []);

  return (
    <>
      <div className="orbs" aria-hidden="true"><i /><i /><i /></div>
      <nav>
        <a className="logo" href="#top">Chamodi Prasadeni</a>
        <div>{links.map(l => <a key={l} href={"#" + l.toLowerCase()} className={active === l.toLowerCase() ? "on" : ""}>{l}</a>)}</div>
      </nav>
      <div className="band">
      <div className="stripes" aria-hidden="true">{[0,1,2,3,4,5,6].map(n => <i key={n} style={{ animationDelay: `${n * 0.18}s` }} />)}</div>
      <header id="top" className="wrap hero">
        <div className="intro">
          <span className="badge">Open to Internships and Full-time roles</span>
          <h1><small>HELLO, I’M</small><em>Chamodi Prasadeni</em></h1>
          <p className="sub">Industrial IT Undergraduate</p>
          <p className="role">Aspiring ASP.NET Full-Stack Developer | Aspiring Business Analytics Professional</p>
          <p>I’m passionate about building creative, user-friendly digital experiences. With an interest in frontend development, UI/UX design and business analytics, I enjoy transforming ideas into practical solutions through technology, innovation and creativity.</p>
          <ul className="focus">{["Frontend Development", "UI/UX Design", "Innovation", "Business Analytics"].map(f => <li key={f}>{f}</li>)}</ul>
          <div className="btns"><a className="btn main" href="cv.pdf" download="Chamodi_Prasadeni_CV.pdf">Download CV</a>
            <Out href={GITHUB} className="btn">GitHub</Out><Out href={LINKEDIN} className="btn">LinkedIn</Out></div>
        </div>
        <div className="photo"><img src="photo.jpg" alt="Chamodi Prasadeni" /></div>
      </header>
      </div>
      <div className="wrap stats reveal">{stats.map(([n, x, label]) => <div className="card" key={label}><Count to={n} suffix={x} /><span>{label}</span></div>)}</div>
      <main className="wrap">
        <section id="about" className="split">
          <div className="reveal"><h2>About Me</h2><p>I believe the best way to learn is by creating. Through hands-on projects, I've explored different areas of technology, from database design and PHP to React, React Native and AI-powered features.
                                                      <br></br>As an Industrial Information Technology undergraduate, I'm interested in the intersection of technology, creativity and business. I enjoy building user-friendly digital experiences, exploring UI/UX design and turning ideas into practical solutions.</p></div>
          <div className="reveal">{about.map(([t, d], i) => <button key={t} className={"tab" + (tab === i ? " on" : "")} aria-expanded={tab === i} onClick={() => setTab(i)}><h3>{t}</h3>{tab === i && <p>{d}</p>}</button>)}</div>
        </section>
        <section id="education"><h2 className="reveal">Education</h2><ol className="line">{education.map(([logo, y, t, d]) => <li className="card pad reveal edu" key={t}><Logo file={logo} name={d} /><div><span className="badge">{y}</span><h3>{t}</h3><p>{d}</p></div></li>)}</ol></section>
        <section id="projects"><h2 className="reveal">Featured Projects</h2><div className="four">{projects.map(p => <ProjectCard p={p} key={p.name} />)}</div></section>
        <section id="skills"><h2 className="reveal">Skills</h2>
          <div className="filters reveal">{Object.keys(skills).map(k => <button key={k} className={"btn" + (group === k ? " main" : "")} aria-pressed={group === k} onClick={() => setGroup(k)}>{k}</button>)}</div>
          <ul className="tech" key={group}>{skills[group].map((t, i) => <li key={t} style={{ animationDelay: `${i * 80}ms` }}>{icons[t] ? <img src={icons[t]} alt="" /> : <b>✦</b>}{t}</li>)}</ul>
        </section>
        <section id="contact">
  <div className="connect reveal">
    <div className="connect-info">
      <h2>Let’s Connect</h2>
      <p>Have an internship, project or idea in mind? I’d love to hear from you.</p>
      <div className="socials">
        <a href={"mailto:" + EMAIL} aria-label="Email" title="Email">
          <svg viewBox="0 0 24 24" fill="none" stroke="#ea4335" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M3 6l9 7 9-7" /></svg>
        </a>
        <a href={GITHUB} target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">
          <img src={icon("github")} alt="" />
        </a>
        <a href={LINKEDIN} target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">
          <img src={icon("linkedin")} alt="" />
        </a>
      </div>
      <p className="place">📍 Galle, Sri Lanka</p>
    </div>
    <div className="connect-form"><ContactForm /></div>
  </div>
</section>
      </main>
      <footer className="wrap">© 2026 Chamodi Prasadeni Priyantha De Silva</footer>
    </>
  );
}