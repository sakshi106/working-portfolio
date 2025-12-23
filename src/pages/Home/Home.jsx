import React, { useEffect, useState } from "react";
import "./Home.css";
import Spline from "@splinetool/react-spline";

const Home = () => {
  const roles = [
    "Full Stack Developer",
    "MERN Developer",
    "Web Developer",
    "UI/UX Designer",
  ];

  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing Animation
  useEffect(() => {
    let typingSpeed = 120;
    const currentRole = roles[roleIndex];
    let i = 0;

    const type = () => {
      if (!isDeleting) {
        if (i < currentRole.length) {
          setText(currentRole.slice(0, i + 1));
          i++;
          setTimeout(type, typingSpeed);
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (i >= 0) {
          setText(currentRole.slice(0, i));
          i--;
          setTimeout(type, 50);
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };
    type();
  }, [roleIndex, isDeleting]);

  // Smoky Cursor
  useEffect(() => {
    const createSmoke = (e) => {
      const smoke = document.createElement("div");
      smoke.className = "smoke";
      smoke.style.left = `${e.pageX - 15}px`;
      smoke.style.top = `${e.pageY - 15}px`;
      document.body.appendChild(smoke);

      setTimeout(() => smoke.remove(), 3000);
    };

    window.addEventListener("mousemove", createSmoke);
    return () => window.removeEventListener("mousemove", createSmoke);
  }, []);

  return (
    <section className="hero-section">
      <div className="background-spline">
        <Spline scene="https://prod.spline.design/nCUzUsBh2N18fdS8/scene.splinecode" />
      </div>

      <div className="hero-content">
        <div className="hero-left">
          <h1 className="intro">
            Hi, I’m <span className="name">Sakshi</span> 👋
          </h1>
          <h2 className="typing">
            I’m <span className="typed-text">{text}</span>
            <span className="cursor">|</span>
          </h2>

          <p className="desc">
            Building high-end, interactive, and modern digital experiences using
            React, Node.js, and 3D design aesthetics.
          </p>

          <div className="btn-group">
            <button className="btn primary">View Projects</button>
            <button className="btn secondary">Contact Me</button>
          </div>
        </div>

        <div className="hero-right">
          <Spline scene="https://prod.spline.design/y8ZNQ2ASWUlrrJup/scene.splinecode" />
        </div>
      </div>
    </section>
  );
};

export default Home;
