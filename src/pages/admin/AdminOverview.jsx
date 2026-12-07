import { useEffect, useState } from "react";
import api from "../../api/axios";
import "./AdminOverview.css";

function AdminOverview() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const response = await api.get("/admin/overview");
        setOverview(response.data);
        setError("");
      } catch (error) {
        console.error("Failed to load dashboard overview:", error);
        setError("Unable to load dashboard information. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();

    const interval = setInterval(fetchOverview, 10000);

    return () => clearInterval(interval);
  }, []);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <section className="admin-overview">
        <p className="overview-message">Loading dashboard information...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="admin-overview">
        <p className="overview-error">{error}</p>
      </section>
    );
  }

  const statistics = overview.statistics;

  const statCards = [
    {
      title: "Total Episodes",
      value: statistics.totalEpisodes,
      description: "All episodes",
    },
    {
      title: "Published Episodes",
      value: statistics.publishedEpisodes,
      description: "Visible on the website",
    },
    {
      title: "Unpublished Episodes",
      value: statistics.unpublishedEpisodes,
      description: "Not yet visible",
    },
    {
      title: "Home Videos",
      value: statistics.totalHomeVideos,
      description: "Videos on the homepage",
    },
    {
      title: "Active Subscribers",
      value: statistics.totalSubscribers,
      description: "Currently subscribed",
    },
    {
      title: "Unsubscribed",
      value: statistics.unsubscribedSubscribers,
      description: "No longer subscribed",
    },
  ];

  return (
    <section className="admin-overview">
      <div className="overview-intro">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Here's an overview of your website's content and subscribers.</p>
        </div>
      </div>

      <div className="overview-stats">
        {statCards.map((card) => (
          <article className="overview-stat-card" key={card.title}>
            <p>{card.title}</p>
            <h3>{card.value}</h3>
            <span>{card.description}</span>
          </article>
        ))}
      </div>

      <div className="overview-recent">
        <div className="overview-section">
          <div className="overview-section-header">
            <h3>Recent Episodes</h3>
            <span>{overview.recentEpisodes.length} latest</span>
          </div>

          {overview.recentEpisodes.length > 0 ? (
            <div className="overview-list">
              {overview.recentEpisodes.map((episode) => (
                <article className="overview-list-item" key={episode._id}>
                  <div>
                    <h4>{episode.title}</h4>
                    <p>
                      {episode.category || "Uncategorised"} ·{" "}
                      {formatDate(episode.createdAt)}
                    </p>
                  </div>

                  <span
                    className={`overview-status ${
                      episode.published ? "published" : "unpublished"
                    }`}
                  >
                    {episode.published ? "Published" : "Unpublished"}
                  </span>
                </article>
              ))}
            </div>
          ) : (
            <p className="overview-empty">No episodes have been added yet.</p>
          )}
        </div>

        <div className="overview-section">
          <div className="overview-section-header">
            <h3>Recent Home Videos</h3>
            <span>{overview.recentHomeVideos.length} latest</span>
          </div>

          {overview.recentHomeVideos.length > 0 ? (
            <div className="overview-list">
              {overview.recentHomeVideos.map((video) => (
                <article className="overview-list-item" key={video._id}>
                  <div>
                    <h4>{video.title}</h4>
                    <p>
                      {video.category || "Home video"} ·{" "}
                      {formatDate(video.createdAt)}
                    </p>
                  </div>
                  <span className="overview-status published">Added</span>
                </article>
              ))}
            </div>
          ) : (
            <p className="overview-empty">
              No home videos have been added yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminOverview;
