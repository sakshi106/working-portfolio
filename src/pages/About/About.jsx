import React from "react";
import "./About.css";

import {
  Code2, Sparkles, Zap, Cpu, Database, LayoutPanelLeft,
  User, Award, Heart, BriefcaseBusiness, Rocket, Target,
  BookOpen, Trophy, Globe, PenTool, Layers, Laptop
} from "lucide-react";

import profile from "../../assets/profile.png";

const About = () => {
  return (
    <div className="about-page">

      {/* 1. HERO / INTRO */}
      <section className="hero-section">
        <video autoPlay loop muted className="hero-bg">
          <source src="/video/ecom-hero.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <div className="hero-left">
            <div className="profile-glow">
              <img src={profile} className="profile-pic" />
            </div>
          </div>

          <div className="hero-right">
            <h1 className="hero-title glitch">
              Hi, I’m <span>Sakshi</span>
            </h1>

            <p className="hero-subtitle">
              Full Stack Developer • UI/UX Designer • Creative Engineer
            </p>

            <p className="hero-desc">
              I combine engineering, animation, design and storytelling to build
              meaningful, futuristic digital experiences.
            </p>

            <div className="hero-buttons">
              <button className="btn-primary">Contact Me</button>
              <button className="btn-outline">Download Resume</button>
            </div>
          </div>
        </div>
      </section>


      {/* 2. PROFESSIONAL SUMMARY */}
      <section className="summary-section">
        <h2 className="section-title">Professional Summary</h2>

        <p className="summary-text">
          I am a multidisciplinary developer who focuses on performance, precision,
          micro-interactions and immersive user interfaces. My approach blends
          design thinking, clean architecture and modern engineering.
        </p>
      </section>


      {/* 3. SKILLS (FRONTEND / BACKEND / DEVOPS) */}
      <section className="skills-section">
        <h2 className="section-title">Skills Overview</h2>

        <div className="skill-categories">

          {/* Frontend */}
          <div className="skill-card">
            <LayoutPanelLeft className="skill-icon" />
            <h3>Frontend Development</h3>
            <ul>
              <li>HTML5, CSS3, JavaScript</li>
              <li>React.js + Vite</li>
              <li>Animations, Lottie, Framer Motion</li>
              <li>Responsive UI / Pixel Perfect</li>
            </ul>
          </div>

          {/* Backend */}
          <div className="skill-card">
            <Cpu className="skill-icon" />
            <h3>Backend Development</h3>
            <ul>
              <li>Node.js, Express.js</li>
              <li>REST APIs</li>
              <li>MongoDB, SQL, MySQL</li>
              <li>Authentication & JWT</li>
            </ul>
          </div>

          {/* DevOps */}
          <div className="skill-card">
            <Database className="skill-icon" />
            <h3>DevOps & Tools</h3>
            <ul>
              <li>Git / GitHub</li>
              <li>Firebase</li>
              <li>CI/CD basics</li>
              <li>Linux / Shell</li>
            </ul>
          </div>

        </div>
      </section>


      {/* 4. EXPERIENCE TIMELINE */}
      <section className="timeline-section">
        <h2 className="section-title">Experience Timeline</h2>

        <div className="timeline">

          <div className="timeline-item">
            <BriefcaseBusiness className="timeline-icon" />
            <div className="timeline-content">
              <h3>Full Stack Developer — XYZ Company</h3>
              <p className="timeline-year">2022 - Present</p>
              <p>
                Developed high-performance MERN applications, optimized UI flows
                and built scalable architectures.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <Rocket className="timeline-icon" />
            <div className="timeline-content">
              <h3>Frontend Engineer — ABC Studio</h3>
              <p className="timeline-year">2021 - 2022</p>
              <p>
                Delivered pixel-perfect UIs, interactive animation systems and
                design-driven development workflows.
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* 5. WHAT I DO (SERVICES) */}
      <section className="services-section">
        <h2 className="section-title">What I Do</h2>

        <div className="services-grid">
          <div className="service-card">
            <Code2 className="service-icon" />
            <h3>Web Development</h3>
            <p>Modern, fast and scalable full-stack applications.</p>
          </div>

          <div className="service-card">
            <PenTool className="service-icon" />
            <h3>UI/UX Design</h3>
            <p>Neon UI, micro-interactions and professional design systems.</p>
          </div>

          <div className="service-card">
            <Zap className="service-icon" />
            <h3>Animations</h3>
            <p>Futuristic motion, 3D effects, and dynamic Lottie integration.</p>
          </div>

          <div className="service-card">
            <Laptop className="service-icon" />
            <h3>Frontend Engineering</h3>
            <p>Performance-first, responsive and smooth user experiences.</p>
          </div>
        </div>
      </section>


      {/* 6. WORK PHILOSOPHY */}
      <section className="philosophy-section">
        <h2 className="section-title">Work Philosophy</h2>

        <p className="philosophy-text">
          I believe in minimal, purposeful, user-centered design. My work focuses on
          performance, accessibility, scalability and aesthetics. Code should be
          clean, animations natural, and user journey delightful.
        </p>
      </section>


      {/* 7. MY TECH JOURNEY */}
      <section className="journey-section">
        <h2 className="section-title">My Tech Journey</h2>

        <div className="journey-box">
          <BookOpen className="journey-icon" />
          <p>
            Started coding from curiosity → became passion → now building
            high-end digital experiences with creativity, engineering and vision.
          </p>
        </div>
      </section>


      {/* 8. ACHIEVEMENTS */}
      <section className="achievement-section">
        <h2 className="section-title">Achievements</h2>

        <div className="achievements-grid">
          <div className="achievement-card">
            <Trophy className="achievement-icon" />
            <p>Top Performer Developer — 2023</p>
          </div>

          <div className="achievement-card">
            <Award className="achievement-icon" />
            <p>UI Excellence Award</p>
          </div>

          <div className="achievement-card">
            <Globe className="achievement-icon" />
            <p>15+ Completed Projects Globally</p>
          </div>
        </div>
      </section>


      {/* 9. PERSONAL SIDE */}
      <section className="personal-section">
        <h2 className="section-title">Personal Side</h2>

        <div className="personal-grid">
          <div className="personal-card">
            <Heart className="personal-icon" />
            <p>Love creating visually stunning designs</p>
          </div>
          <div className="personal-card">
            <Sparkles className="personal-icon" />
            <p>Always learning advanced animation</p>
          </div>
          <div className="personal-card">
            <Target className="personal-icon" />
            <p>Focused, consistent and detail-oriented</p>
          </div>
        </div>
      </section>


      {/* 10. CTA */}
      <section className="cta-section">
        <h2>Let’s Build Something Amazing</h2>

        <div className="cta-buttons">
          <button className="btn-primary">Contact Me</button>
          <button className="btn-outline">Resume</button>
        </div>
      </section>

    </div>
  );
};

export default About;
