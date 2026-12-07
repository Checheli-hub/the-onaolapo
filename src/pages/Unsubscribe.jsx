import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./Unsubscribe.css";
function Unsubscribe() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleUnsubscribe = async () => {
    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/newsletter/unsubscribe",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to unsubscribe.");
      }

      setMessage(data.message);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="unsubscribe-page">
      <div className="unsubscribe-container">
        <h1>Unsubscribe from our Newsletter</h1>

        {message ? (
          <p>{message}</p>
        ) : (
          <>
            <p>
              Are you sure you no longer want to receive updates from The
              Onaolapo Show?
            </p>

            {error && <p>{error}</p>}

            <button onClick={handleUnsubscribe} disabled={isLoading || !token}>
              {isLoading ? "Processing..." : "Confirm Unsubscribe"}
            </button>

            {!token && <p>This unsubscribe link is invalid or incomplete.</p>}
          </>
        )}
      </div>
    </section>
  );
}

export default Unsubscribe;
