import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Volunteer.css";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  interest: "",
  skills: "",
  motivation: "",
};

function Volunteer() {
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
            _subject: "New Volunteer Application - The Onaolapo",
            _template: "table",
            _replyto: formData.email,
          }),
        },
      );

      const result = await response.json();

      if (
        !response.ok ||
        (result.success !== true && result.success !== "true")
      ) {
        throw new Error(
          "Your application could not be sent. Please try again.",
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
    <main className="volunteer-page">
      <section className="volunteer-hero">
        <div className="volunteer-hero-content">
          <p className="volunteer-eyebrow">BECOME A VOLUNTEER</p>
          <h1>Your Time and Passion Can Change a Child's Life.</h1>
          <p>
            You don't need to have everything figured out to make a difference.
            All you need is a willingness to care, serve and stand up for
            children.
          </p>
          <a href="#volunteer-application" className="volunteer-hero-btn">
            Apply to Volunteer
          </a>
        </div>
      </section>

      <section className="volunteer-why">
        <div className="volunteer-why-content">
          <p className="volunteer-eyebrow">WHY VOLUNTEER?</p>
          <h2>Be Part of Something That Matters</h2>
          <p>
            Protecting and empowering children takes a community. Volunteers
            help us spread awareness, support our initiatives and create
            meaningful change. Whether you have a few hours to spare or specific
            skills to share, your contribution matters.
          </p>
        </div>

        <div className="volunteer-opportunities">
          <article>
            <h3>Community Advocacy</h3>
            <p>
              Raise awareness about child protection and children's rights
              within your community.
            </p>
          </article>

          <article>
            <h3>Digital Advocacy</h3>
            <p>
              Use your online presence to share important messages and amplify
              the voices of children.
            </p>
          </article>

          <article>
            <h3>Skills and Support</h3>
            <p>
              Contribute your professional, creative or organisational skills to
              support our work.
            </p>
          </article>
        </div>
      </section>

      <section className="volunteer-application" id="volunteer-application">
        <div className="volunteer-form-intro">
          <p className="volunteer-eyebrow">TAKE THE FIRST STEP</p>
          <h2>Become a Volunteer</h2>
          <p>
            Tell us a little about yourself and how you would like to
            contribute. Our team can then follow up with you about suitable
            opportunities.
          </p>
        </div>

        {submitted ? (
          <div className="volunteer-success">
            <h3>Thank You for Stepping Forward!</h3>
            <p>
              Your volunteer application has been sent successfully. Our team
              will review your message and get in touch with you.
            </p>
            <button type="button" onClick={() => setSubmitted(false)}>
              Submit another application
            </button>
          </div>
        ) : (
          <form className="volunteer-form" onSubmit={handleSubmit}>
            <div className="volunteer-form-grid">
              <div className="volunteer-form-group">
                <label htmlFor="volunteer-name">Full Name</label>
                <input
                  id="volunteer-name"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="volunteer-form-group">
                <label htmlFor="volunteer-email">Email Address</label>
                <input
                  id="volunteer-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div className="volunteer-form-group">
                <label htmlFor="volunteer-phone">Phone Number</label>
                <input
                  id="volunteer-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div className="volunteer-form-group">
                <label htmlFor="volunteer-location">Location</label>
                <input
                  id="volunteer-location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City and country"
                  required
                />
              </div>

              <div className="volunteer-form-group volunteer-full-width">
                <label htmlFor="volunteer-interest">
                  How would you like to contribute?
                </label>
                <textarea
                  id="volunteer-interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  placeholder="Tell us the kind of volunteering you are interested in"
                  rows="4"
                  required
                />
              </div>

              <div className="volunteer-form-group volunteer-full-width">
                <label htmlFor="volunteer-skills">Skills or Experience</label>
                <textarea
                  id="volunteer-skills"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="Share any skills, experience or knowledge you would like to bring"
                  rows="4"
                />
              </div>

              <div className="volunteer-form-group volunteer-full-width">
                <label htmlFor="volunteer-motivation">
                  What inspires you to volunteer?
                </label>
                <textarea
                  id="volunteer-motivation"
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleChange}
                  placeholder="Tell us why this work matters to you"
                  rows="5"
                  required
                />
              </div>
            </div>

            {error && <p className="volunteer-error">{error}</p>}

            <button
              type="submit"
              className="volunteer-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending Application..." : "Submit Application"}
            </button>

            <p className="volunteer-form-note">
              Your information will only be used to follow up on your volunteer
              application.
            </p>
          </form>
        )}
      </section>

      <section className="volunteer-bottom">
        <h2>Not Sure Where to Start?</h2>
        <p>
          Reach out to us and let's explore how you can contribute to protecting
          and empowering children.
        </p>
        <Link to="/contact">Contact Our Team</Link>
      </section>
    </main>
  );
}

export default Volunteer;
