import React, { useState } from "react";
import "./Newsletter.css";

function Newsletter() {
  const [formData, setFormData] = useState({
    email: "",
    consentGiven: false,
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setSuccessMessage(data.message);
      setFormData({
        email: "",
        consentGiven: false,
      });
    } catch (error) {
      setErrorMessage(
        error.message || "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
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
            <div className="newsletter-input-group">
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

              <button type="submit" disabled={isLoading}>
                {isLoading ? "Subscribing..." : "Subscribe for updates ↗"}
              </button>
            </div>

            <label className="newsletter-consent">
              <input
                type="checkbox"
                name="consentGiven"
                checked={formData.consentGiven}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    consentGiven: e.target.checked,
                  }))
                }
                required
              />

              <span>
                I agree to receive email updates about new podcast episodes,
                campaigns, and important news from The Onaolapo. I can
                unsubscribe at any time.
              </span>
            </label>
          </form>
          <p className="newsletter-privacy">
            By subscribing, you agree to our Privacy Policy. Unsubscribe
            anytime.
          </p>{" "}
          {successMessage && (
            <p className="success-message">{successMessage}</p>
          )}
          {errorMessage && <p className="error-message">{errorMessage}</p>}
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
