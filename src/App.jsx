import React from 'react';
import { Mail, ChevronRight, Server, Database, Activity, ExternalLink, Code2 } from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Navbar = () => (
  <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6">
    <nav className="glass-nav rounded-full px-6 py-3 flex items-center space-x-8 shadow-2xl animate-fade-in">
      <a href="#" className="font-bold tracking-tight text-white flex items-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
        <span>DIVITH S</span>
      </a>
      <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
        <a href="#skills" className="text-text-secondary hover:text-white transition-colors">Skills</a>
        <a href="#projects" className="text-text-secondary hover:text-white transition-colors">Projects</a>
        <a href="#metrics" className="text-text-secondary hover:text-white transition-colors">Metrics</a>
      </div>
    </nav>
  </div>
);

const Hero = () => (
  <section className="min-h-screen flex items-center pt-20 pb-12 px-6 max-w-6xl mx-auto relative overflow-hidden">
    {/* Ambient Background Glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

    <div className="flex flex-col-reverse md:flex-row items-center gap-16 w-full relative z-10 animate-fade-up">
      {/* Text Content */}
      <div className="flex-1 space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span>Available for new opportunities</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            Full-Stack Developer & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-emerald-300">
              MLOps Student
            </span>
          </h1>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
            Building robust backend architectures, dynamic MERN platforms, and safe IoT environments. 
            Delivering performance-driven applications with frictionless user experiences.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a href="mailto:diviths72@gmail.com" className="flex items-center space-x-2 bg-white text-background px-6 py-3 rounded-full font-medium hover:bg-neutral-200 transition-colors">
            <Mail className="w-4 h-4" />
            <span>Contact Me</span>
          </a>
          <a href="https://github.com/Divith72" target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 rounded-full glass-card hover:bg-white/10 hover:border-accent/50 hover:text-accent transition-all group">
            <GithubIcon className="w-5 h-5 text-text-secondary group-hover:text-accent transition-colors" />
          </a>
          <a href="https://www.linkedin.com/in/divith-s-a822bb326/" target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 rounded-full glass-card hover:bg-white/10 hover:border-accent/50 hover:text-accent transition-all group">
            <LinkedinIcon className="w-5 h-5 text-text-secondary group-hover:text-accent transition-colors" />
          </a>
        </div>
      </div>

      {/* Profile Photo */}
      <div className="w-64 h-64 md:w-96 md:h-96 shrink-0 relative group">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent to-emerald-300 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
        <div className="absolute inset-0 rounded-full border-2 border-accent/30 scale-[1.05] group-hover:scale-[1.02] transition-transform duration-700"></div>
        <div className="w-full h-full rounded-full overflow-hidden border border-white/10 bg-surface relative z-10">
          <img 
            src="/profile.jpg" 
            alt="Divith S" 
            className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </div>
  </section>
);

const Skills = () => {
  const categories = [
    { title: "Languages", items: ["Java", "Python", "C/C++", "JavaScript", "HTML/CSS"] },
    { title: "Frameworks & Backend", items: ["Spring Boot", "Node.js", "Express.js", "React"] },
    { title: "Database & Cloud", items: ["AWS ", "MySQL", "Terraform", "MongoDB Atlas", "Docker"] },
    { title: "Core Fundamentals", items: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS"] }
  ];

  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5">
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-white tracking-tight mb-4">Technical Arsenal</h2>
        <p className="text-text-secondary max-w-2xl">A curated stack of technologies I utilize to build scalable, resilient, and performant systems.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((category, idx) => (
          <div key={idx} className="glass-card rounded-2xl p-8 hover:border-white/20 transition-colors">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center space-x-2">
              <Code2 className="w-5 h-5 text-accent" />
              <span>{category.title}</span>
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.items.map(skill => (
                <span key={skill} className="px-4 py-2 rounded-full bg-white/5 border border-white/5 text-sm text-text-primary hover:bg-accent/10 hover:border-accent/30 hover:text-accent transition-all cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const ProjectCard = ({ title, tags, description, tech, icon: Icon, link }) => (
  <div className="glass-card rounded-3xl p-8 group hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300">
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent/10 group-hover:border-accent/30 group-hover:text-accent transition-all">
          <Icon className="w-6 h-6 text-text-secondary group-hover:text-accent transition-colors" />
        </div>
        
        <h3 className="text-2xl font-bold text-white tracking-tight mb-3 flex items-center space-x-2">
          <span>{title}</span>
        </h3>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map(tag => (
            <span key={tag} className="text-xs font-mono px-2.5 py-1 rounded-md bg-background border border-white/5 text-text-secondary">
              {tag}
            </span>
          ))}
        </div>

        <p className="text-text-secondary leading-relaxed mb-8">
          {description}
        </p>
      </div>

      <div>
        <div className="pt-6 border-t border-white/5">
          <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Engineering Detail</h4>
          <p className="text-sm text-text-secondary">{tech}</p>
        </div>
      </div>
    </div>
  </div>
);

const Projects = () => (
  <section id="projects" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5">
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-white tracking-tight mb-4">Featured Deployments</h2>
      <p className="text-text-secondary max-w-2xl">Showcasing complex architectural builds, from enterprise management to hardware-native IoT environments.</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <ProjectCard 
        title="FoodLoop"
        tags={['React', 'Node', 'Express.js', 'MongoDB']}
        description="Full-stack MERN platform built for frictionless online food ordering. Incorporates dynamic menu routing, automated shopping carts, and a lightweight UX removing unnecessary login friction."
        tech="RESTful API engineering using Node/Express handling fast operational routing and active state management."
        icon={Server}
      />
      <ProjectCard 
        title="Hotel Management Engine"
        tags={['Java', 'Spring Boot', 'MySQL', 'JPA/Hibernate']}
        description="Multi-tiered enterprise web platform automating booking systems, real-time food requests, billing ledgers, and inventory controls."
        tech="Structural layered architecture (Controller, Service, Repository). Optimized relational schema and query transactions via JPA abstraction layers."
        icon={Database}
      />
      <ProjectCard 
        title="Guardian Safety System"
        tags={['ESP32', 'IoT', 'Embedded C', 'Sensors']}
        description="Hardware-native automated system using an ESP32 to detect and deter aggressive stray animals via ultrasonic acoustic wave fields."
        tech="360-degree environmental spatial threat mapping matrix via multiple HC-SR04 ultrasonic arrays and hardware interrupts. Features dynamic manual overrides."
        icon={Activity}
      />
    </div>
  </section>
);

const Metrics = () => (
  <section id="metrics" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5">
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-white tracking-tight mb-4">Performance Metrics & Certifications</h2>
      <p className="text-text-secondary max-w-2xl">Quantifiable achievements and continuous learning milestones.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
      <div className="glass-card rounded-3xl p-8 flex flex-col justify-center items-center text-center">
        <h3 className="text-5xl font-bold text-white mb-2 tracking-tighter">200<span className="text-accent">+</span></h3>
        <p className="text-text-secondary font-medium mb-1">LeetCode Problems</p>
        <span className="text-xs font-mono text-text-muted bg-white/5 px-2 py-1 rounded">Rank: 855,212</span>
      </div>
      <div className="glass-card rounded-3xl p-8 flex flex-col justify-center items-center text-center">
        <h3 className="text-5xl font-bold text-white mb-2 tracking-tighter">600<span className="text-accent">+</span></h3>
        <p className="text-text-secondary font-medium mb-1">SkillRack Problems</p>
        <span className="text-xs font-mono text-text-muted bg-white/5 px-2 py-1 rounded">Rank: 17,323</span>
      </div>
      <div className="glass-card rounded-3xl p-8 flex flex-col justify-center items-start text-left">
        <h3 className="text-lg font-bold text-white mb-6 w-full border-b border-white/5 pb-4">Certifications</h3>
        <ul className="space-y-4 w-full">
          <li>
            <p className="text-sm text-white font-medium">Advanced DSA Core (C/C++)</p>
            <p className="text-xs text-text-muted mt-1">Udemy • 2025</p>
          </li>
          <li>
            <p className="text-sm text-white font-medium">Advanced C++ Certification</p>
            <p className="text-xs text-text-muted mt-1">IIT Bombay • Score: 87%</p>
          </li>
          <li>
            <p className="text-sm text-white font-medium">Production-ready MERN Stack</p>
            <p className="text-xs text-text-muted mt-1">Capstone Specialization • Dec 2025</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-white/5 py-16 px-6">
    <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6">
        <Mail className="w-5 h-5 text-accent" />
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">Let's build something great.</h2>
      <p className="text-text-secondary mb-8">Currently open for new opportunities and exciting projects.</p>
      
      <div className="flex items-center space-x-6 mb-12">
        <a href="https://github.com/Divith72" target="_blank" rel="noreferrer" className="text-text-secondary hover:text-white hover:-translate-y-1 transition-all">
          <span className="sr-only">GitHub</span>
          <GithubIcon className="w-6 h-6" />
        </a>
        <a href="https://www.linkedin.com/in/divith-s-a822bb326/" target="_blank" rel="noreferrer" className="text-text-secondary hover:text-[#0A66C2] hover:-translate-y-1 transition-all">
          <span className="sr-only">LinkedIn</span>
          <LinkedinIcon className="w-6 h-6" />
        </a>
        <a href="mailto:diviths72@gmail.com" className="text-text-secondary hover:text-white hover:-translate-y-1 transition-all">
          <span className="sr-only">Email</span>
          <Mail className="w-6 h-6" />
        </a>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between w-full pt-8 border-t border-white/5 text-sm text-text-muted">
        <p>© 2026 Divith S. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed & Engineered with precision.</p>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="min-h-screen bg-background selection:bg-accent/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Metrics />
      </main>
      <Footer />
    </div>
  );
}

export default App;
