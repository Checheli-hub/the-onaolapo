import React from "react";
import noah from "../assets/images/noah.png";
import gold from "../assets/images/gold.png";
import "./PeopleBehindPurpose.css";

function PeopleBehindPurpose() {
  return (
    <section className="people-behind-purpose">
      <div className="purpose-container">
        <p className="purpose-title">THE PEOPLE BEHIND THE PURPOSE</p>
        <h2 className="purpose-heading">Meet Noah & Heavenly-Gold</h2>
        <div className="hosts-cards">
          <div className="co-host-card">
            <img src={noah} alt="Noah Onaolapo" />
            <div className="co-host-details">
              <h3 className="host-name">Noah</h3>
              <p className="co-host">Founder & co-host</p>
              <p className="co-host-info">
                A father and advocate for children’s rights, bringing family,
                care, and courageous conversations to the microphone.
              </p>
              <p className="the-onaolapo-show">The Onaolapo Show</p>
            </div>
          </div>
          <div className="co-host-card">
            <img src={gold} alt="Heavenly-Gold Onaolapo" />
            <div className="co-host-details">
              <h3 className="host-name">Heavenly-Gold</h3>
              <p className="co-host">Co-host & young voice</p>
              <p className="co-host-info">
                Exploring the world through a child’s eyes and making space for
                children’s voices to be heard and respected.
              </p>
              <p className="the-onaolapo-show">The Onaolapo Show</p>
            </div>
          </div>
        </div>
        <p className="purpose-footer">
          From founders to contributors and volunteers, we are united by one
          goal: a better future for children.
        </p>
      </div>
    </section>
  );
}

export default PeopleBehindPurpose;
