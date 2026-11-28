import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Episodes from "./pages/Episodes";
import GetInvolved from "./pages/GetInvolved";
import Impact from "./pages/Impact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import Newsletter from "./components/Newsletter";
import EpisodeDetails from "./pages/EpisodeDetails";
import Volunteer from "./pages/Volunteer";
import Partnership from "./pages/Partnership";
import YouthProgrammes from "./pages/YouthProgrammes";
import Fundraising from "./pages/Fundraising";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/episodes" element={<Episodes />} />
        <Route path="/episodes/:id" element={<EpisodeDetails />} />
        <Route path="/getInvolved" element={<GetInvolved />} />
        <Route path="/getInvolved" element={<GetInvolved />} />
        <Route path="/getInvolved/volunteer" element={<Volunteer />} />
        <Route path="/getInvolved/partnership" element={<Partnership />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsConditions />} />
        <Route
          path="/getInvolved/youth-programmes"
          element={<YouthProgrammes />}
        />
        <Route path="/getInvolved/fundraising" element={<Fundraising />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Newsletter />
      <Footer />
    </>
  );
}

export default App;
