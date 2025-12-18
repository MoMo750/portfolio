import React from "react";
import "./index.css";
import ReactDOM from "react-dom/client";
import FrameworkeContener from "./component/Skills/FrameworkeContener.jsx";
import Footer from "./component/footer/footer.jsx";
import Header from "./component/Header/Header.jsx";
import Projects from "./component/Projects/Projects.jsx";
import Contact from "./component/Contact/Contact.jsx";
import Landing from "./component/Landing/Landing.jsx";
import About from "./component/About/About";

// import './App.css';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Header />
    <Landing />
    <About />
    <FrameworkeContener />
    <Projects />
    <Contact />
    <Footer />
  </React.StrictMode>
);
