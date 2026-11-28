import React from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaArrowRight } from "react-icons/fa";

function FundraisingSection() {
  return (
    <section className="fundraising-section">
      <div className="fundraising-container">
        <div className="fundraising-content">
          <p className="fundraising-eyebrow">HELP DRIVE THE MISSION</p>

          <h2>Turn Your Passion Into Action.</h2>

          <p>
            You can help raise the resources needed to protect children and
            strengthen our work. Organise a fundraiser, rally your community or
            help spread the word.
          </p>

          <Link to="/getInvolved/fundraising" className="fundraising-button">
            Explore Fundraising <FaArrowRight />
          </Link>
        </div>

        <div className="fundraising-art">
          <div className="fundraising-art-circle">
            <FaHeart />
          </div>
          <p>Small acts.</p>
          <h3>Lasting impact.</h3>
        </div>
      </div>
    </section>
  );
}

export default FundraisingSection;
