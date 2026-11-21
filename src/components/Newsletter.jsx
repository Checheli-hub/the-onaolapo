import React, { useState } from "react";
import "./Newsletter.css";

function Newsletter() {
  const [formData, setFormData] = useState({
    email: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);

    setFormData({ email: "" });
    setSuccessMessage("Thanks for subscribing!");
  };

  return (
    <section className="news-letter">
      <div className="newsletter-container">
        <div className="newsletter-content">
          <p>STAY CONNECTED. BE THEIR VOICE.</p>
          <h2>Good stories. Meaningful change.</h2>
          <p>
            New conversations, campaign updates, and ways to make a difference.
          </p>
        </div>

        <div className="newsletter-form">
          <form onSubmit={handleSubmit}>
            <input
              id="email"
              value={formData.email}
              name="email"
              type="email"
              placeholder="Your Email"
              onChange={handleChange}
              required
              autoComplete="email"
            />
            <button type="submit">Subscribe for updates ↗</button>
          </form>
          <p className="newsletter-privacy">
            By subscribing, you agree to our Privacy Policy. Unsubscribe
            anytime.
          </p>
          {successMessage && (
            <p className="success-message">{successMessage}</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
