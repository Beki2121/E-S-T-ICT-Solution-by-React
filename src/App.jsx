import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header"; // Adjust the path as needed
import Home from "./components/Home/Home"; // Create a Home component
import About from "./components/About/About"; // Create an About component
// import ServicesOverview from "./components/Service-one/ServiceOne"; // Optional general services page
import EnterpriseNetwork from "./components/Service-one/EnterpriseNetworkSolutions"; // Create specific service components
import ICTConsultancy from "./components/Service-two/ICTConsultancyServices";
import ManagedICT from "./components/Service-three/ManagedICTServices";
import DataCenter from "./components/Service-four/DataCenterFacilitySolutions";
import Training from "./components/Service-five/TrainingAndCapacityBuilding";
import Projects from "./components/Projects/Projects"; // Create a Projects component
import Contact from "./components/Contact/Contact"; // Create a Contact component
import Footer from "./components/Footer/Footer";
// ... other page components

function App() {
  return (
    <>
      <Header /> {/* Your navigation header will be present on all pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/services" element={<ServicesOverview />} />{" "} */}
        {/* Optional */}
        <Route
          path="/services/enterprise-network"
          element={<EnterpriseNetwork />}
        />
        <Route path="/services/ict-consultancy" element={<ICTConsultancy />} />
        <Route path="/services/managed-ict" element={<ManagedICT />} />
        <Route path="/services/data-center" element={<DataCenter />} />
        <Route path="/services/training" element={<Training />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        {/* Add more routes for your other pages */}
      </Routes>
      <Footer />
    </>
  );
}

export default App;
