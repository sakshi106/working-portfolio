# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


import React, { useEffect, useState } from "react";
import "./About.css";
import Spline from "@splinetool/react-spline";

const About = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector(".about");
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 150) {
        setVisible(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className={`about ${visible ? "visible" : ""}`} id="about">

      {/* Background Scene */}
      <div className="about-bg">
        <Spline scene="https://prod.spline.design/nCUzUsBh2N18fdS8/scene.splinecode" />
      </div>

      {/* CONTENT WRAPPER TO CENTER EVERYTHING */}
      <div className="about-wrapper">

        {/* Avatar + Text Center */}
        <div className="about-center">

          <div className="about-photo">
            <img 
              src="https://i.ibb.co/7y6nTzR/dev-avatar.png" 
              alt="Sakshi"
            />
            <div className="photo-glow"></div>
          </div>

          <h2 className="about-name">
            Hi, I'm <span>Sakshi</span>
          </h2>

          <p className="about-role">Full Stack Developer 🚀</p>

          <p className="about-desc">
            I build modern, high-performance and visually premium websites using
            cutting-edge technologies. I love creating beautiful UI + smooth UX +
            powerful backend logic.
          </p>

        </div>

        {/* BELOW CENTER → FUN FACTS + SKILLS */}
        <div className="about-bottom">

          {/* Fun Facts */}
          <div className="fun-facts">
            <div className="fact-card from-left">
              <h4>3+</h4>
              <p>Years Experience</p>
            </div>

            <div className="fact-card from-top">
              <h4>25+</h4>
              <p>Projects Completed</p>
            </div>

            <div className="fact-card from-right">
              <h4>10+</h4>
              <p>Happy Clients</p>
            </div>
          </div>

          {/* Skills + Cube */}
          <div className="skills-cube-wrapper">

            <div className="skills-box">

              <div className="skill-bar from-left">
                <span>React.js</span>
                <div className="progress"><div className="fill" style={{ width: "90%" }} /></div>
              </div>

              <div className="skill-bar from-right">
                <span>Node.js</span>
                <div className="progress"><div className="fill" style={{ width: "85%" }} /></div>
              </div>

              <div className="skill-bar from-bottom">
                <span>MongoDB</span>
                <div className="progress"><div className="fill" style={{ width: "80%" }} /></div>
              </div>

            </div>

            {/* Right side 3D cube */}
            <div className="tech-cube from-bottom">
              <Spline scene="https://prod.spline.design/y8ZNQ2ASWUlrrJup/scene.splinecode" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;





.about {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: radial-gradient(circle at 20% 50%, #01010a, #000);
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
}

/* Background Scene */
.about-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  opacity: 0.25;
  z-index: 0;
}

/* Center Wrapper */
.about-wrapper {
  position: relative;
  z-index: 5;
  width: 90%;
  max-width: 1400px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Avatar Center */
.about-center {
  text-align: center;
  max-width: 700px;
  animation: fadeUp 1s ease forwards;
}

.about-photo {
  width: 180px;
  height: 180px;
  margin: 0 auto 1rem auto;
  position: relative;
}

.about-photo img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 3px solid #00ffff99;
  box-shadow: 0 0 25px #00ffff66;
}

.photo-glow {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  box-shadow: 0 0 40px #ff00ff55;
  animation: pulse 2.5s infinite alternate;
}

.about-name {
  font-size: 2.4rem;
}
.about-name span {
  color: #00ffff;
  text-shadow: 0 0 12px #00ffff;
}

.about-role {
  color: #ff00ff;
  margin-top: 6px;
  text-shadow: 0 0 12px #ff00ff;
}

.about-desc {
  margin-top: 12px;
  color: #ccc;
  font-size: 1rem;
  line-height: 1.7;
}

/* Bottom Section */
.about-bottom {
  width: 100%;
  margin-top: 2.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Fun Facts */
.fun-facts {
  display: flex;
  gap: 2rem;
  justify-content: center;
  margin-bottom: 2rem;
}

.fact-card {
  padding: 1.2rem 2rem;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #00ffff33;
  backdrop-filter: blur(8px);
  transition: 0.4s;
}
.fact-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 20px #00ffff44;
}

.fact-card h4 {
  color: #00ffff;
  font-size: 2rem;
}

/* Skills + Cube Side by Side */
.skills-cube-wrapper {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 4rem;
}

/* Skill Bars */
.skills-box {
  width: 45%;
}

.skill-bar span {
  display: block;
  margin-bottom: 4px;
}

.progress {
  height: 10px;
  width: 100%;
  background: #ffffff22;
  border-radius: 8px;
  overflow: hidden;
}

.fill {
  height: 100%;
  background: linear-gradient(90deg, #00ffff, #ff00ff);
  box-shadow: 0 0 18px #00ffff;
  border-radius: 8px;
}

/* Right Cube */
.tech-cube {
  width: 260px;
  height: 260px;
  opacity: 0.9;
}

/* Animations */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(50px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 0.7; }
  100% { transform: scale(1.1); opacity: 1; }
}
