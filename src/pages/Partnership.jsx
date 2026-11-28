import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Partnership.css";

const initialFormData = {
  organisationName: "",
  contactPerson: "",
  email: "",
  phone: "",
  location: "",
  organisationType: "",
  partnershipIdea: "",
};

function Partnership() {
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/abdulkudusyusuf79@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...formData,
            _subject: "New Partnership Enquiry - The Onaolapo",
            _template: "table",
            _replyto: formData.email,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok || String(result.success) !== "true") {
        throw new Error(
          result.message || "Your enquiry could not be sent. Please try again.",
        );
      }

      setSubmitted(true);
      setFormData(initialFormData);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="partnership-page">
      <section className="partnership-hero">
        <div className="partnership-hero-content">
          <p className="partnership-eyebrow">PARTNER WITH US</p>
          <h1>Together, We Can Create a Safer Future for Every Child.</h1>
          <p>
            Meaningful change happens when people and organisations come
            together. Join us in protecting children, strengthening families and
            building communities where every child has the opportunity to
            thrive.
          </p>
          <a href="#partnership-form" className="partnership-hero-btn">
            Explore Partnership
          </a>
        </div>
      </section>

      <section className="partnership-intro">
        <p className="partnership-eyebrow">STRONGER TOGETHER</p>
        <h2>Let's Make a Greater Difference Together</h2>
        <p>
          We believe that protecting and empowering children requires
          collaboration. By bringing together organisations, institutions and
          people who share this commitment, we can extend our reach and create
          lasting impact.
        </p>
      </section>

      <section className="partnership-benefits">
        <article className="partnership-benefit-card">
          <span className="partnership-number">01</span>
          <h3>Shared Purpose</h3>
          <p>
            Work alongside a team committed to children's rights, safety,
            education and wellbeing.
          </p>
        </article>

        <article className="partnership-benefit-card">
          <span className="partnership-number">02</span>
          <h3>Greater Reach</h3>
          <p>
            Bring your networks, experience and resources together to reach more
            children and communities.
          </p>
        </article>

        <article className="partnership-benefit-card">
          <span className="partnership-number">03</span>
          <h3>Lasting Impact</h3>
          <p>
            Explore meaningful ways to support initiatives that create safer and
            more supportive environments for children.
          </p>
        </article>
      </section>

      <section className="partnership-opportunities">
        <div className="partnership-opportunities-content">
          <p className="partnership-eyebrow">WAYS TO WORK TOGETHER</p>
          <h2>Partnership Opportunities</h2>
          <p>
            Every organisation has something valuable to contribute. We welcome
            conversations about different ways to work together.
          </p>
        </div>

        <div className="partnership-opportunity-grid">
          <article>
            <h3>Institutional Partnerships</h3>
            <p>
              Collaborate on initiatives that support child protection,
              education and community development.
            </p>
          </article>

          <article>
            <h3>Community Partnerships</h3>
            <p>
              Work with us to raise awareness and encourage positive action
              within local communities.
            </p>
          </article>

          <article>
            <h3>Corporate Partnerships</h3>
            <p>
              Explore ways your organisation can contribute its resources,
              expertise and support to our work.
            </p>
          </article>

          <article>
            <h3>Programme Collaboration</h3>
            <p>
              Bring your experience and ideas to initiatives that promote
              children's rights, safety and development.
            </p>
          </article>
        </div>
      </section>

      <section className="partnership-form-section" id="partnership-form">
        <div className="partnership-form-intro">
          <p className="partnership-eyebrow">LET'S START A CONVERSATION</p>
          <h2>Tell Us About Your Organisation</h2>
          <p>
            We'd love to learn about your work and explore how we can
            collaborate. Share your details and tell us what kind of partnership
            you have in mind.
          </p>
        </div>

        {submitted ? (
          <div className="partnership-success">
            <h3>Thank You for Reaching Out!</h3>
            <p>
              Your partnership enquiry has been sent successfully. Our team will
              review your message and get in touch with you.
            </p>
            <button type="button" onClick={() => setSubmitted(false)}>
              Send Another Enquiry
            </button>
          </div>
        ) : (
          <form className="partnership-form" onSubmit={handleSubmit}>
            <div className="partnership-form-grid">
              <div className="partnership-form-group">
                <label htmlFor="partnership-organisation">
                  Organisation Name
                </label>
                <input
                  id="partnership-organisation"
                  type="text"
                  name="organisationName"
                  value={formData.organisationName}
                  onChange={handleChange}
                  placeholder="Enter your organisation's name"
                  required
                />
              </div>

              <div className="partnership-form-group">
                <label htmlFor="partnership-contact">Contact Person</label>
                <input
                  id="partnership-contact"
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="partnership-form-group">
                <label htmlFor="partnership-email">Email Address</label>
                <input
                  id="partnership-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div className="partnership-form-group">
                <label htmlFor="partnership-phone">Phone Number</label>
                <input
                  id="partnership-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div className="partnership-form-group">
                <label htmlFor="partnership-location">Location</label>
                <input
                  id="partnership-location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City and country"
                  required
                />
              </div>

              <div className="partnership-form-group">
                <label htmlFor="partnership-type">Type of Organisation</label>
                <select
                  id="partnership-type"
                  name="organisationType"
                  value={formData.organisationType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select organisation type</option>
                  <option value="NGO or Non-profit">NGO or Non-profit</option>
                  <option value="School or Educational Institution">
                    School or Educational Institution
                  </option>
                  <option value="Corporate Organisation">
                    Corporate Organisation
                  </option>
                  <option value="Community Organisation">
                    Community Organisation
                  </option>
                  <option value="Government Institution">
                    Government Institution
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="partnership-form-group partnership-full-width">
                <label htmlFor="partnership-idea">
                  How Would You Like to Partner With Us?
                </label>
                <textarea
                  id="partnership-idea"
                  name="partnershipIdea"
                  value={formData.partnershipIdea}
                  onChange={handleChange}
                  placeholder="Tell us about your organisation, the work you do and the kind of partnership you would like to explore."
                  rows="6"
                  required
                />
              </div>
            </div>

            {error && <p className="partnership-error">{error}</p>}

            <button
              type="submit"
              className="partnership-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Sending Enquiry..."
                : "Submit Partnership Enquiry"}
            </button>

            <p className="partnership-form-note">
              Your information will only be used to respond to your partnership
              enquiry.
            </p>
          </form>
        )}
      </section>

      <section className="partnership-bottom">
        <h2>Let's Build Something Meaningful Together.</h2>
        <p>
          Have a question before submitting an enquiry? Our team would be happy
          to hear from you.
        </p>
        <Link to="/contact">Contact Our Team</Link>
      </section>
    </main>
  );
}

export default Partnership;
