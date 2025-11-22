import React from "react";
import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Sec_3 from "./components/Section/Sec_3";
import Sec_4 from "./components/Section_4/sec_4";
import Sec_5 from "./components/Section_5/Sec_5";
import Sec_6 from "./components/Section_6/Sec_6";
import Sec_7 from "./components/Section_7/Sec_7";
import Sec_8 from "./components/Section_8/Sec_8";
import Sec_9 from "./components/Section_9/Sec_9";
import Sec_10 from "./components/Section_10/Sec_10";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Sec_3 />
      <Sec_4 />
      <Sec_5 />
      <Sec_6 />
      <Sec_7 />
      <Sec_8 />
      <Sec_9 />
      <Sec_10 />
      <Footer />
    </div>
  );
}

export default App;
