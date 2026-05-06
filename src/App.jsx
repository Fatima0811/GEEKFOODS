import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InfoSection from './components/InfoSection';
import Testimonials from './components/Testimonials';
import QuotePage from './components/QuotePage';
import Restaurants from './components/Restaurants';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Ek Home component banaya hai jo main page par sab dikhayega
const Home = () => {
  return (
    <>
      <Hero />
      <InfoSection />
      <Testimonials />
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          {/* Default path "/" par Home dikhayega */}
          <Route path="/" element={<Home />} />
          
          {/* Baki pages ke paths */}
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;