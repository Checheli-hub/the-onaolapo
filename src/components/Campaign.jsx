import React from "react";
import Button from "../reusable/Button";
import { Link } from "react-router-dom";
import "./Campaign.css";

function Campaign() {
  return (
    <section className="campaign-section">
      <div className="campaign-left">
        <div className="campaign-content">
          <p>CAMPAIGN SPOTLIGHT</p>
          <h1>
            Every Girl Deserves Safety –
            <br />
            Help Us Fight Trafficking
          </h1>
        </div>

        <div className="campaign-action">
          <p className="campaign-description">
            Stand with us for a future free from exploitation. Your support can
            help turn awareness into meaningful action.
          </p>

          <div className="campaign-actions">
            <Button
              className="campaign-btn"
              text="Support this campaign ↗"
              to="/getInvolved/fundraising"
            />

            <Link
              to="/getInvolved/volunteer"
              className="campaign-volunteer-link"
            >
              Volunteer today ↗
            </Link>
          </div>
        </div>
      </div>

      <div className="campaign-right">
        <h2>
          HER
          <br />
          FUTURE
          <br />
          MATTERS.
        </h2>
      </div>
    </section>
  );
}

export default Campaign;
