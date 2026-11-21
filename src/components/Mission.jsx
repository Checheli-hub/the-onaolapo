import React from "react";
import noah from "../assets/images/noah.png";
import gold from "../assets/images/gold.png";

import "./Mission.css";

function Mission() {
  return (
    <section className="mission-section">
      <div className="mission-container">
        <div className="mission-contents">
          <p className="mission-content-head">MORE THAN A NAME</p>
          <h2 className="mission-content-heading">
            It’s a mission. And it starts with family.
          </h2>
          <p className="mission-content-paragraph">
            The Onaolapo is more than a name — it’s a mission. Founded by Noah
            and his daughter, Heavenly-Gold, we are a family-driven organization
            standing for the rights of children worldwide.
          </p>
          <p className="mission-content-footer">
            Our work is grounded in love, justice, and the belief that no child
            should suffer abuse, neglect, or exploitation.
          </p>
        </div>

        <div className="mission-images">
          <img src={noah} alt="Noah Onaolapo" />
          <img src={gold} alt="Heavenly-Gold Onaolapo" />
        </div>
      </div>
    </section>
  );
}

export default Mission;
