import React from "react";
import { Link } from "react-router-dom";
import { FaHandshake, FaArrowRight } from "react-icons/fa";

function PartnershipSection() {
  return (
    <section className="partnership-section">
      <div className="partnership-container">
        <div className="partnership-visual">
          <div className="partnership-visual-circle">
            <FaHandshake />
          </div>
          <span className="partnership-visual-label">STRONGER TOGETHER</span>
        </div>

        <div className="partnership-content">
          <p className="section-eyebrow">FOR ORGANISATIONS</p>

          <h2>Your Organisation Can Help Us Reach Further.</h2>

          <p>
            Are you a school, business, NGO, community group or institution that
            shares our commitment to protecting children? Partner with us to
            expand our impact and create lasting change.
          </p>

          <Link to="/getInvolved/partnership" className="partnership-button">
            Become a Partner <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PartnershipSection;
