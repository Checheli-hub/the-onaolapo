import { useEffect, useState } from "react";
import api from "../../api/axios";
import "./AdminSubscribers.css";

function AdminSubscribers() {
  const [subscribers, setSubscribers] = useState([]);
  const [totalSubscribers, setTotalSubscribers] = useState(0);
  const [newSubscribers, setNewSubscribers] = useState(0);
  const [unsubscribedCount, setUnsubscribedCount] = useState(0);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubscribers = async () => {
      try {
        const response = await api.get("/admin/subscribers");

        setSubscribers(response.data.subscribers || []);
        setTotalSubscribers(response.data.totalSubscribers || 0);
        setNewSubscribers(response.data.newSubscribers || 0);
        setUnsubscribedCount(response.data.unsubscribedCount || 0);
        setError("");
      } catch (error) {
        console.error("Fetch subscribers error:", error);
        setError(
          error.response?.data?.message ||
            "Unable to load subscribers. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSubscribers();

    const interval = setInterval(fetchSubscribers, 10000);

    return () => clearInterval(interval);
  }, []);

  const filteredSubscribers = subscribers.filter((subscriber) => {
    const matchesSearch = subscriber.email
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "active" && subscriber.isSubscribed) ||
      (filter === "unsubscribed" && !subscriber.isSubscribed);

    return matchesSearch && matchesFilter;
  });

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="admin-subscribers">
      <div className="subscribers-heading">
        <div>
          <h2>Newsletter Subscribers</h2>
          <p>View and manage your newsletter subscriber records.</p>
        </div>
      </div>

      <div className="subscriber-stats">
        <article className="subscriber-stat-card">
          <p>Active Subscribers</p>
          <h3>{totalSubscribers}</h3>
        </article>

        <article className="subscriber-stat-card">
          <p>New in the Last 7 Days</p>
          <h3>{newSubscribers}</h3>
        </article>

        <article className="subscriber-stat-card">
          <p>Unsubscribed</p>
          <h3>{unsubscribedCount}</h3>
        </article>
      </div>

      <div className="subscriber-list">
        <div className="subscriber-list-heading">
          <div>
            <h3>Subscriber List</h3>
            <p>{filteredSubscribers.length} records found</p>
          </div>

          <div className="subscriber-controls">
            <input
              type="search"
              placeholder="Search by email..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option value="all">All Subscribers</option>
              <option value="active">Active</option>
              <option value="unsubscribed">Unsubscribed</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="subscriber-message">Loading subscribers...</p>
        ) : error ? (
          <p className="subscriber-error">{error}</p>
        ) : filteredSubscribers.length === 0 ? (
          <p className="subscriber-message">No subscribers found.</p>
        ) : (
          <div className="subscriber-table-wrapper">
            <table className="subscriber-table">
              <thead>
                <tr>
                  <th>Email Address</th>
                  <th>Subscription Date</th>
                  <th>Status</th>
                  <th>Unsubscribed Date</th>
                </tr>
              </thead>

              <tbody>
                {filteredSubscribers.map((subscriber) => (
                  <tr key={subscriber._id}>
                    <td>{subscriber.email}</td>
                    <td>{formatDate(subscriber.subscribedAt)}</td>
                    <td>
                      <span
                        className={`subscriber-status ${
                          subscriber.isSubscribed ? "active" : "inactive"
                        }`}
                      >
                        {subscriber.isSubscribed ? "Active" : "Unsubscribed"}
                      </span>
                    </td>
                    <td>{formatDate(subscriber.unsubscribedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminSubscribers;
