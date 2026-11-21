import React from "react";
import "./WhatGuidedUs.css";

function WhatGuidedUs() {
  return (
    <section className="what-guided-us">
      <div className="what-guided-us-card">
        <div className="introduction">
          <p className="introduction-paragraph">WHAT GUIDED US</p>
          <h2 className="introduction-heading">
            Our values. In every conversation.
          </h2>
        </div>
        <div className="our-values-box-container">
          <div>
            <p className="numbers">01</p>
            <h3>Child-First Advocacy </h3>
          </div>
          <div>
            <p className="numbers">02</p>
            <h3>Courageous Action </h3>
          </div>
          <div>
            <p className="numbers">03</p>
            <h3>Integrity & Compassion </h3>
          </div>
          <div>
            <p className="numbers">04</p>
            <h3>Global Impact, Local Roots </h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhatGuidedUs;
