import { React, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import AOS from "aos";
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurProducts from './components/OurProducts';
import Collections from './pages/Collections';
import Home from './pages/Home';
import Footer from './components/Footer';
import StoryPage from './pages/StoryPage';
import News from './pages/News';
import ScrollToTop from './components/functions/ScrollToTop';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/story" element={<StoryPage />} />
        <Route path="/news" element={<News />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
