import React, { useState } from "react";
import "./Skills.css";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
  FaPython, FaGitAlt
} from "react-icons/fa";
import { SiMongodb } from "react-icons/si";

const allSkills = [
  {
    name: "HTML",
    category: "Frontend",
    icon: <FaHtml5 />,
    level: 95,
    info: "HTML is used to build the structure of web pages.",
    uses: [
      "Semantic Structure",
      "SEO Friendly Layouts",
      "Building Landing Pages",
      "Accessibility Setup"
    ]
  },
  {
    name: "CSS",
    category: "Frontend",
    icon: <FaCss3Alt />,
    level: 90,
    info: "CSS is responsible for website design, animations & layouts.",
    uses: [
      "Responsive Design",
      "Animations",
      "Glassmorphism UI",
      "Neon Themes"
    ]
  },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: <FaJs />,
    level: 85,
    info: "JavaScript makes websites interactive & dynamic.",
    uses: [
      "DOM Manipulation",
      "APIs & Fetching",
      "Complex UI Logic",
      "Frontend Animations"
    ]
  },
  {
    name: "React",
    category: "Frontend",
    icon: <FaReact />,
    level: 80,
    info: "React is used to build fast, modern UI using components.",
    uses: [
      "Reusable Components",
      "SPA Development",
      "State Management",
      "Hooks & Routing"
    ]
  },

  /* ========== BACKEND ========== */
  {
    name: "Node.js",
    category: "Backend",
    icon: <FaNodeJs />,
    level: 75,
    info: "Node.js handles backend logic & server-side features.",
    uses: ["APIs", "Auth Systems", "Real-time Apps", "Database Integration"]
  },
  {
    name: "MongoDB",
    category: "Backend",
    icon: <SiMongodb />,
    level: 70,
    info: "MongoDB stores application data in flexible NoSQL format.",
    uses: ["User Data Storage", "Analytics Data", "Fast Queries", "Scalable DB"]
  },

  /* ========== TOOLS ========== */
  {
    name: "Python",
    category: "Tools",
    icon: <FaPython />,
    level: 60,
    info: "Python powers automation, AI and backend logic.",
    uses: ["Automation Scripts", "Fast Prototyping", "AI/ML Basics", "Utility Tools"]
  },
  {
    name: "Git",
    category: "Tools",
    icon: <FaGitAlt />,
    level: 80,
    info: "Git helps track changes and collaborate on large projects.",
    uses: ["Version Control", "Branching", "Team Collaboration", "Open-source Projects"]
  },

  /* ========== EXTRA SKILLS YOU REQUESTED ========== */
  {
    name: "Java",
    category: "Backend",
    icon: <FaReact style={{ transform: "rotate(180deg)" }} />, // placeholder icon
    level: 70,
    info: "Java powers backend systems and enterprise-grade applications.",
    uses: ["OOP Concepts", "Large Scale Apps", "Backend Logic", "APIs"]
  },
  {
    name: "C++",
    category: "Backend",
    icon: <FaJs style={{ transform: "scale(1.2)" }} />, // placeholder icon
    level: 65,
    info: "C++ is used for high-performance applications & system level programming.",
    uses: ["DSA", "High-performance Apps", "Game Engines", "System Software"]
  },
  {
    name: "SQL",
    category: "Backend",
    icon: <FaPython style={{ transform: "scale(1.1)" }} />, // placeholder
    level: 85,
    info: "SQL is used to manage and query relational databases.",
    uses: ["CRUD Operations", "Data Storage", "Reports", "Dashboards"]
  },
  {
    name: "VS Code",
    category: "Tools",
    icon: <FaReact />, // neon theme compatible
    level: 95,
    info: "World’s most used and powerful coding editor.",
    uses: ["Coding", "Debugging", "Extensions", "Project Management"]
  },
  {
    name: "Canva",
    category: "Tools",
    icon: <FaCss3Alt />, // aesthetic match
    level: 85,
    info: "Canva is an online graphic design tool.",
    uses: ["Social Media Posts", "Posters", "Brand Kits", "Quick Designs"]
  },
  {
    name: "Figma",
    category: "Tools",
    icon: <FaHtml5 />, // looks clean with neon theme
    level: 90,
    info: "Figma is used to design UI/UX & create prototypes.",
    uses: ["Wireframes", "UI Design", "Prototypes", "Team Collaboration"]
  },
  {
    name: "Spline",
    category: "Frontend",
    icon: <FaReact />, // 3D symbol style match
    level: 60,
    info: "Spline is used for creating 3D elements for web.",
    uses: ["3D UI", "3D Animations", "Interactive Scenes"]
  },
  {
    name: "Lottie",
    category: "Frontend",
    icon: <FaJs />, // animation vibes
    level: 75,
    info: "Lottie provides lightweight vector animations.",
    uses: ["Loaders", "UI Animations", "Brand Animations"]
  }
];

const Skills = () => {
  const [filter, setFilter] = useState("All");

  const filteredSkills =
    filter === "All"
      ? allSkills
      : allSkills.filter((s) => s.category === filter);

  return (
    <div className="skills-page">

      <h1 className="skills-title">My Skills</h1>

      {/* FILTER BUTTONS */}
      <div className="filter-buttons">
        {["All", "Frontend", "Backend", "Tools"].map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* SKILL CARDS */}
      <div className="skills-grid">
        {filteredSkills.map((skill, i) => (
          <div
            className="skill-card"
            key={skill.name}
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div className="card-inner">

              {/* FRONT SIDE */}
              <div className="card-front">
                <div className="progress-ring">
                  <svg>
                    <circle cx="70" cy="70" r="60"></circle>
                    <circle
                      cx="70"
                      cy="70"
                      r="60"
                      style={{ "--percent": skill.level }}
                    ></circle>
                  </svg>
                  <div className="progress-text">{skill.level}%</div>
                </div>

                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.name}</h3>
                <p className="skill-info">{skill.info}</p>
              </div>

              {/* BACK SIDE */}
              <div className="card-back">
                <h3>{skill.name} Uses</h3>
                <ul>
                  {skill.uses.map((u, idx) => (
                    <li key={idx}>• {u}</li>
                  ))}
                </ul>

                <div className="back-animated-bg"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Skills;
