import React from "react";
import "./Fundraising.css";

function Fundraising() {
  return (
    <main className="fundraising-page">
      <section className="fundraising-hero">
        <div className="fundraising-hero-content">
          <p className="fundraising-eyebrow">GIVE HOPE. MAKE A DIFFERENCE.</p>
          <h1>Be Part of a Future Where Every Child Can Thrive.</h1>
          <p>
            Every child deserves safety, protection and the opportunity to reach
            their full potential. Your generosity can help us make that future
            possible.
          </p>
          <a href="#donation-details" className="fundraising-hero-btn">
            Support Our Mission
          </a>
        </div>
      </section>

      <section className="fundraising-intro">
        <p className="fundraising-eyebrow">YOUR GIVING MATTERS</p>
        <h2>Small Acts of Generosity Can Create Lasting Change.</h2>
        <p>
          Behind every meaningful change is a community of people willing to
          make a difference. Your contribution helps strengthen our efforts to
          protect children, empower families and create safer communities.
        </p>
      </section>

      <section className="fundraising-impact">
        <article className="fundraising-impact-card">
          <div className="fundraising-icon">01</div>
          <h3>Protecting Children</h3>
          <p>
            Help strengthen awareness and advocacy against child abuse,
            exploitation, trafficking and other threats to children's safety.
          </p>
        </article>

        <article className="fundraising-impact-card">
          <div className="fundraising-icon">02</div>
          <h3>Empowering Young People</h3>
          <p>
            Support initiatives that encourage education, confidence, leadership
            and opportunities for young people.
          </p>
        </article>

        <article className="fundraising-impact-card">
          <div className="fundraising-icon">03</div>
          <h3>Building Safer Communities</h3>
          <p>
            Help promote awareness, stronger family support and community action
            towards a safer environment for every child.
          </p>
        </article>
      </section>

      <section className="fundraising-donation" id="donation-details">
        <div className="fundraising-donation-content">
          <p className="fundraising-eyebrow">MAKE A DIFFERENCE TODAY</p>
          <h2>Your Generosity Can Help Change Lives.</h2>
          <p>
            You can support our mission through a direct bank transfer. Every
            contribution is valued and goes towards supporting the work of The
            Onaolapo.
          </p>
          <p>
            Thank you for choosing to stand with us in the fight for children's
            safety, rights and wellbeing.
          </p>
        </div>

        <div className="fundraising-account-card">
          <p className="fundraising-account-label">DONATION ACCOUNT DETAILS</p>

          <div className="fundraising-account-detail">
            <span>Account Name</span>
            <strong>Kudus Adeyinka Yusuf</strong>
          </div>

          <div className="fundraising-account-detail">
            <span>Bank Name</span>
            <strong>OPay</strong>
          </div>

          <div className="fundraising-account-detail">
            <span>Account Number</span>
            <strong className="fundraising-account-number">7015919347</strong>
          </div>

          <p className="fundraising-account-note">
            Thank you for your generosity and support.
          </p>
        </div>
      </section>

      <section className="fundraising-confirmation">
        <p className="fundraising-eyebrow">THANK YOU FOR GIVING</p>
        <h2>Have You Made a Donation?</h2>
        <p>
          Thank you for supporting our mission. After making your transfer,
          kindly confirm your donation through WhatsApp so we can verify and
          acknowledge your contribution.
        </p>
        <a
          href={`https://wa.me/2348039387891?text=${encodeURIComponent(
            "Hello, I have made a donation to support The Onaolapo. I would like to confirm my donation. I can provide my payment receipt and details.",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Confirm Your Donation
        </a>
      </section>
    </main>
  );
}

export default Fundraising;
