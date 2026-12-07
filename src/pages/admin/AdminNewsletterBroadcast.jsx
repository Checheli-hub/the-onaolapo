import { useEffect, useState } from "react";
import api from "../../api/axios";
import "./AdminNewsletterBroadcast.css";

function AdminNewsletterBroadcast() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [loadingSubscribers, setLoadingSubscribers] = useState(true);
  const [sending, setSending] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubscribers = async () => {
      try {
        const response = await api.get("/admin/subscribers");
        const subscribers = response.data.subscribers || [];

        const eligibleSubscribers = subscribers.filter(
          (subscriber) => subscriber.isSubscribed && subscriber.consentGiven,
        );

        setSubscriberCount(eligibleSubscribers.length);
      } catch (error) {
        setError("Unable to load the active subscriber count.");
      } finally {
        setLoadingSubscribers(false);
      }
    };

    fetchSubscribers();
  }, []);

  const handleSend = async () => {
    setSending(true);
    setError("");
    setResult(null);
    setShowConfirmation(false);

    try {
      const response = await api.post("/admin/newsletter/broadcast", {
        subject,
        message,
      });

      setResult(response.data);
      setSubject("");
      setMessage("");
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to send the newsletter.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="admin-broadcast">
      <div className="broadcast-intro">
        <div>
          <h2>Newsletter Broadcast</h2>
          <p>
            Write and send updates to people who have subscribed to The Onaolapo
            newsletter.
          </p>
        </div>

        <div className="broadcast-count">
          <span>Eligible subscribers</span>
          <strong>{loadingSubscribers ? "..." : subscriberCount}</strong>
        </div>
      </div>

      <div className="broadcast-form">
        <div className="broadcast-field">
          <label htmlFor="broadcast-subject">Email Subject</label>
          <input
            id="broadcast-subject"
            type="text"
            maxLength={150}
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            placeholder="Enter your newsletter subject"
          />
          <small>{subject.length}/150 characters</small>
        </div>

        <div className="broadcast-field">
          <label htmlFor="broadcast-message">Newsletter Message</label>
          <textarea
            id="broadcast-message"
            rows={12}
            maxLength={10000}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Write your newsletter message here..."
          />
          <small>{message.length}/10,000 characters</small>
        </div>

        {error && <p className="broadcast-error">{error}</p>}

        {result && (
          <div className="broadcast-result">
            <h3>Broadcast completed</h3>
            <p>Total recipients: {result.total}</p>
            <p>Successfully sent: {result.sent}</p>
            <p>Failed deliveries: {result.failed}</p>
          </div>
        )}

        <div className="broadcast-actions">
          <button
            type="button"
            className="broadcast-preview-button"
            onClick={() => setShowPreview(true)}
            disabled={!subject.trim() || !message.trim()}
          >
            Preview Newsletter
          </button>

          <button
            type="button"
            className="broadcast-send-button"
            onClick={() => setShowConfirmation(true)}
            disabled={
              !subject.trim() ||
              !message.trim() ||
              loadingSubscribers ||
              subscriberCount === 0 ||
              sending
            }
          >
            Send Newsletter
          </button>
        </div>
      </div>

      {showPreview && (
        <div className="broadcast-modal-overlay">
          <div className="broadcast-modal">
            <button
              type="button"
              className="broadcast-modal-close"
              onClick={() => setShowPreview(false)}
            >
              ×
            </button>

            <h2>Newsletter Preview</h2>
            <h3>{subject}</h3>
            <p className="broadcast-preview-message">{message}</p>
            <p className="broadcast-preview-footer">The Onaolapo Team</p>

            <button
              type="button"
              className="broadcast-send-button"
              onClick={() => {
                setShowPreview(false);
                setShowConfirmation(true);
              }}
            >
              Continue to Send
            </button>
          </div>
        </div>
      )}

      {showConfirmation && (
        <div className="broadcast-modal-overlay">
          <div className="broadcast-modal">
            <h2>Confirm Newsletter</h2>
            <p>
              You are about to send this newsletter to{" "}
              <strong>{subscriberCount} eligible subscribers</strong>.
            </p>
            <p>Each subscriber will receive a separate email.</p>
            <p>This action cannot be undone after sending.</p>

            <div className="broadcast-actions">
              <button
                type="button"
                className="broadcast-preview-button"
                onClick={() => setShowConfirmation(false)}
                disabled={sending}
              >
                Cancel
              </button>

              <button
                type="button"
                className="broadcast-send-button"
                onClick={handleSend}
                disabled={sending}
              >
                {sending ? "Sending..." : "Confirm and Send"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminNewsletterBroadcast;
