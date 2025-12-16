import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header/Header";
import Section from "./components/Section/Section";
import About from "./page/About/About";
import Portfolio from "./page/Portfolio/Portfolio";
import Contact from "./page/Contact/Contact";
import SingleProject from "./pages/SinglePage/SinglePage";
import ScrollToTop from "./components/ScrollTop/ScrollTop";
import Loader from "./components/Loader/loader";
import Loader1 from "./components/Loader/Loader1";
import Loader2 from "./components/Loader/Loader2";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5600);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Section />} />
        <Route path="/AboutMe" element={<About />} />
        <Route path="/MyPortfolio" element={<Portfolio />} />
        <Route path="/MyPortfolio/:id" element={<SingleProject />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
