import React from "react";
import GetInvolvedHero from "../components/GetInvolvedHero";
import VolunteerSection from "../components/VolunteerSection";
import PartnershipSection from "../components/PartnershipSection";
import FundraisingSection from "../components/FundraisingSection";
import "./GetInvolved.css";

function GetInvolved() {
  return (
    <main className="get-involved-page">
      <GetInvolvedHero />
      <VolunteerSection />
      <PartnershipSection />
      <FundraisingSection />
    </main>
  );
}

export default GetInvolved;
