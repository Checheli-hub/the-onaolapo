import React from "react";
import "./MissionVision.css";

function MissionVision() {
  return (
    <section className="mission-vision">
      <div className="mission-vision-box-container">
        <div className="mission-box">
          <p className="mission-number">01</p>
          <h3 className="mission-title">Our mission</h3>
          <p className="mission-paragraph">
            To advocate, protect, and provide for children’s rights, especially
            the girl child, through advocacy, education, media, and direct
            action.
          </p>
        </div>

        <div className="vision-box">
          <p className="vision-number">02</p>
          <h3 className="vision-title">Our vision</h3>
          <p className="vision-paragraph">
            A world where every child — regardless of background — can grow up
            safe, free, educated, and empowered.
          </p>
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
