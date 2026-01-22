import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Career from "./pages/Career";
import NgoLogin from "./pages/NGOLogin";
import IndividualLogin from "./pages/IndividualLogin";
import Help from "./pages/Help";
import HelpRequest from "./pages/HelpRequest";
import VolunteerRegistration from "./pages/VolunteerRegisteration";
import NgoRegistration from "./pages/NGORegister";
import RoleDetails from "./components/RoleDetails";
import ForgotPassword from "./components/ForgotPassword";
import PrivacyPolicy from "./pages/PrivacyPolicy";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/career" element={<Career />} />
        <Route path="/NGOLogin" element={<NgoLogin />} />
        <Route path="/IndividualLogin" element={<IndividualLogin />} />
        <Route path="/help" element={<Help />} />
        <Route path="/help-request" element={<HelpRequest />} />
        <Route path="/volunteer_register" element={<VolunteerRegistration />} />
        <Route path="/ngo_register" element={<NgoRegistration />} />
        <Route path="/role-details/:roleName" element={<RoleDetails />} />
        <Route path="/forgot-password/:accType" element={<ForgotPassword />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
