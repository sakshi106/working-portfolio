import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home/Home";
// ✅ baaki pages jab ready ho tab add karna
import About from "./pages/About/About";
import Skills from "./pages/Skills/Skills";
// import Projects from "./pages/Projects/Projects";
// import Journey from "./pages/Journey/Journey";
// import Achievements from "./pages/Achievements/Achievements";
// import Contact from "./pages/Contact/Contact";
// import Blog from "./pages/Blog/Blog";
import "./App.css";
import ServicesPage from "./pages/Services/services";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/services" element={<ServicesPage/>} />
        {/* <Route path="/journey" element={<Journey />} /> */}
        {/* <Route path="/achievements" element={<Achievements />} /> */}
        {/* <Route path="/contact" element={<Contact />} /> */}
        {/* <Route path="/blog" element={<Blog />} />  */}
      </Routes>
    </Router>
  );
}

export default App;
