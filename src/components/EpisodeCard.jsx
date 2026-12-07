import React from "react";
import { Link } from "react-router-dom";
import YouTubeVideoPlayer from "../reusable/YoutubeVideoPlayer";
import "./EpisodeCard.css";

function EpisodeCard({ episode, activeVideoId, setActiveVideoId }) {
  return (
    <section className="episode-card">
      <YouTubeVideoPlayer
        video={episode}
        activeVideoId={activeVideoId}
        setActiveVideoId={setActiveVideoId}
      />

      <div className="episode-card-content">
        <p className="episode-card-category">{episode.category}</p>
        <p className="episode-card-title">{episode.title}</p>
        <p className="episode-card-description">{episode.shortDescription}</p>
        <Link className="episode-card-link" to={`/episodes/${episode._id}`}>
          View episode details
        </Link>
      </div>
    </section>
  );
}

export default EpisodeCard;
