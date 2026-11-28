import React from "react";
import { Link } from "react-router-dom";
import {
  FaBullhorn,
  FaGraduationCap,
  FaHandsHelping,
  FaArrowRight,
} from "react-icons/fa";

function VolunteerSection() {
  return (
    <section className="volunteer-section" id="ways-to-help">
      <div className="volunteer-container">
        <div className="section-heading">
          <p className="section-eyebrow">FIND YOUR WAY TO HELP</p>
          <h2>There Are Many Ways to Make a Difference.</h2>
          <p>
            Whether you have time, skills, experience or simply a passion for
            helping children, there is a meaningful way for you to contribute.
          </p>
        </div>

        <div className="volunteer-grid">
          <article className="volunteer-card">
            <div className="volunteer-card-top">
              <div className="volunteer-icon">
                <FaBullhorn />
              </div>
              <span>01</span>
            </div>

            <h3>Individuals</h3>
            <p>
              Be a voice for the voiceless — in your community or online. Raise
              awareness, speak up and help protect the rights of children.
            </p>

            <Link to="/getInvolved/volunteer" className="volunteer-link">
              Get involved <FaArrowRight />
            </Link>
          </article>

          <article className="volunteer-card volunteer-card-featured">
            <div className="volunteer-card-top">
              <div className="volunteer-icon">
                <FaGraduationCap />
              </div>
              <span>02</span>
            </div>

            <h3>Internship & Youth Programmes</h3>
            <p>
              Learn, grow and serve as a youth advocate. Develop your skills
              while contributing to meaningful work that empowers children.
            </p>

            <Link to="/getInvolved/youth-programmes" className="volunteer-link">
              Explore programmes <FaArrowRight />
            </Link>
          </article>

          <article className="volunteer-card">
            <div className="volunteer-card-top">
              <div className="volunteer-icon">
                <FaHandsHelping />
              </div>
              <span>03</span>
            </div>

            <h3>Volunteer Your Skills</h3>
            <p>
              Share your professional knowledge, creativity and talents to
              support initiatives that improve children's lives.
            </p>

            <Link to="/getInvolved/volunteer" className="volunteer-link">
              Share your skills <FaArrowRight />
            </Link>
          </article>
        </div>

        <div className="volunteer-closing">
          <span>Your hands. Your heart. Your voice.</span>
          <h3>They can all make a difference.</h3>
        </div>
      </div>
    </section>
  );
}

export default VolunteerSection;
