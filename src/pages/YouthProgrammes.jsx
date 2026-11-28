import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./YouthProgrammes.css";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  applicantType: "",
  guardianName: "",
  guardianPhone: "",
  programmeInterest: "",
  message: "",
};

function YouthProgrammes() {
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
            _subject: "New Youth Programme Enquiry - The Onaolapo",
            _template: "table",
            _replyto: formData.email,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok || String(result.success) !== "true") {
        throw new Error(
          result.message ||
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
    <main className="youth-page">
      <section className="youth-hero">
        <div className="youth-hero-content">
          <p className="youth-eyebrow">YOUTH PROGRAMMES</p>
          <h1>Helping Young People Find Their Voice and Their Purpose.</h1>
          <p>
            Every young person deserves the opportunity to learn, grow and
            become a positive force in their community. We create opportunities
            that encourage confidence, knowledge and meaningful change.
          </p>
          <a href="#youth-application" className="youth-hero-btn">
            Express Your Interest
          </a>
        </div>
      </section>

      <section className="youth-intro">
        <p className="youth-eyebrow">GROW. LEARN. LEAD.</p>
        <h2>Opportunities That Help Young People Thrive</h2>
        <p>
          Our youth programme areas are designed to encourage personal
          development, strengthen communities and build a future where every
          child and young person can feel safe, heard and supported.
        </p>
      </section>

      <section className="youth-programmes">
        <article className="youth-programme-card">
          <span className="youth-card-number">01</span>
          <h3>Leadership &amp; Mentorship</h3>
          <p>
            Helping young people build confidence, develop leadership skills and
            discover how they can make a positive difference in their
            communities.
          </p>
        </article>

        <article className="youth-programme-card">
          <span className="youth-card-number">02</span>
          <h3>Education &amp; Skills Development</h3>
          <p>
            Encouraging learning, creativity and practical skills that help
            young people grow, explore their abilities and prepare for future
            opportunities.
          </p>
        </article>

        <article className="youth-programme-card">
          <span className="youth-card-number">03</span>
          <h3>Child Protection &amp; Safeguarding</h3>
          <p>
            Creating awareness about children's rights, personal safety and the
            importance of protecting children from abuse, exploitation and
            neglect.
          </p>
        </article>
      </section>

      <section className="youth-application" id="youth-application">
        <div className="youth-form-intro">
          <p className="youth-eyebrow">LET'S GET STARTED</p>
          <h2>Express Your Interest</h2>
          <p>
            Whether you are a young person, parent or guardian, we'd love to
            hear from you. Tell us a little about yourself and the opportunities
            that interest you.
          </p>
        </div>

        {submitted ? (
          <div className="youth-success">
            <h3>Thank You for Reaching Out!</h3>
            <p>
              Your enquiry has been sent successfully. Our team will review your
              message and get in touch with you.
            </p>
            <button type="button" onClick={() => setSubmitted(false)}>
              Send Another Enquiry
            </button>
          </div>
        ) : (
          <form className="youth-form" onSubmit={handleSubmit}>
            <div className="youth-form-grid">
              <div className="youth-form-group">
                <label htmlFor="youth-name">Full Name</label>
                <input
                  id="youth-name"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="youth-form-group">
                <label htmlFor="youth-email">Email Address</label>
                <input
                  id="youth-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div className="youth-form-group">
                <label htmlFor="youth-phone">Phone Number</label>
                <input
                  id="youth-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div className="youth-form-group">
                <label htmlFor="youth-location">Location</label>
                <input
                  id="youth-location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City and country"
                  required
                />
              </div>

              <div className="youth-form-group youth-full-width">
                <label htmlFor="youth-applicant-type">I am applying as a</label>
                <select
                  id="youth-applicant-type"
                  name="applicantType"
                  value={formData.applicantType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose one</option>
                  <option value="Young person">Young person</option>
                  <option value="Parent">Parent</option>
                  <option value="Guardian">Guardian</option>
                </select>
              </div>

              {formData.applicantType === "Young person" && (
                <>
                  <div className="youth-form-group">
                    <label htmlFor="guardian-name">
                      Parent or Guardian's Name
                    </label>
                    <input
                      id="guardian-name"
                      type="text"
                      name="guardianName"
                      value={formData.guardianName}
                      onChange={handleChange}
                      placeholder="Enter parent or guardian's name"
                      required
                    />
                  </div>

                  <div className="youth-form-group">
                    <label htmlFor="guardian-phone">
                      Parent or Guardian's Phone
                    </label>
                    <input
                      id="guardian-phone"
                      type="tel"
                      name="guardianPhone"
                      value={formData.guardianPhone}
                      onChange={handleChange}
                      placeholder="Enter their phone number"
                      required
                    />
                  </div>
                </>
              )}

              <div className="youth-form-group youth-full-width">
                <label htmlFor="youth-interest">
                  Which programme interests you?
                </label>
                <select
                  id="youth-interest"
                  name="programmeInterest"
                  value={formData.programmeInterest}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a programme</option>
                  <option value="Leadership and Mentorship">
                    Leadership &amp; Mentorship
                  </option>
                  <option value="Education and Skills Development">
                    Education &amp; Skills Development
                  </option>
                  <option value="Child Protection and Safeguarding">
                    Child Protection &amp; Safeguarding
                  </option>
                  <option value="More than one programme">
                    More than one programme
                  </option>
                </select>
              </div>

              <div className="youth-form-group youth-full-width">
                <label htmlFor="youth-message">
                  Tell Us More About Your Interest
                </label>
                <textarea
                  id="youth-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you hope to learn, achieve or gain from this programme"
                  rows="5"
                  required
                />
              </div>
            </div>

            {error && <p className="youth-error">{error}</p>}

            <button
              type="submit"
              className="youth-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending Enquiry..." : "Submit Enquiry"}
            </button>

            <p className="youth-form-note">
              We will only use your information to respond to your enquiry. For
              young applicants, please involve a parent or guardian.
            </p>
          </form>
        )}
      </section>

      <section className="youth-bottom">
        <h2>Every Young Person Deserves a Chance to Thrive.</h2>
        <p>
          Let's create opportunities that help young people grow into confident,
          informed and compassionate leaders.
        </p>
        <Link to="/contact">Contact Our Team</Link>
      </section>
    </main>
  );
}

export default YouthProgrammes;
