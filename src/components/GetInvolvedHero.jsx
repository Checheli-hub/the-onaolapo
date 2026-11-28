import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaHandsHelping } from "react-icons/fa";

function GetInvolvedHero() {
  return (
    <section className="get-involved-hero">
      <div className="get-involved-hero-inner">
        <div className="get-involved-hero-content">
          <p className="get-involved-eyebrow">BE PART OF THE CHANGE</p>

          <h1>
            There Is a Place for <span>Everyone</span> in This Fight.
          </h1>

          <p className="get-involved-hero-description">
            You don't have to be a superhero to protect children — just someone
            who cares. Your time, voice, skills and support can help create a
            safer future for every child.
          </p>

          <div className="get-involved-hero-actions">
            <Link
              to="/getInvolved/volunteer"
              className="get-involved-primary-btn"
            >
              Find Your Place <FaArrowRight />
            </Link>

            <a href="#ways-to-help" className="get-involved-text-link">
              Explore opportunities
            </a>
          </div>
        </div>

        <div className="get-involved-hero-art">
          <div className="hero-art-circle hero-art-circle-one"></div>
          <div className="hero-art-circle hero-art-circle-two"></div>

          <div className="hero-art-content">
            <div className="hero-art-icon">
              <FaHandsHelping />
            </div>
            <p>Every act of care</p>
            <h2>Can change a life.</h2>
            <span>Together, we can do more.</span>
          </div>

          <div className="hero-art-label">
            <span></span>
            CHILDREN FIRST. ALWAYS.
          </div>
        </div>
      </div>

      <div className="get-involved-hero-bottom">
        <span>YOUR TIME</span>
        <span className="hero-bottom-line"></span>
        <span>YOUR VOICE</span>
        <span className="hero-bottom-line"></span>
        <span>YOUR IMPACT</span>
      </div>
    </section>
  );
}

export default GetInvolvedHero;
