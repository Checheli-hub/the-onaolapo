import React from "react";
import episodes from "../data/episodes";
import { Link, useParams } from "react-router-dom";
import "./EpisodeDetails.css";

function EpisodeDetails() {
  const { id } = useParams();

  const details = episodes.find((item) => String(item.id) === id);
  if (!details) {
    return <p>Episode not found</p>;
  }
  return (
    <div className="episode-details-page">
      <Link className="back-link" to="/episodes">
        Back to episodes
      </Link>
      <div className="episode-details-img">
        <img src={details.thumbnail} alt="Heavenly-gold" />
      </div>
      <div className="episode-details-contents">
        <p>{details.category}</p>
        <h1>{details.title}</h1>
        <p>{details.presenter}</p>
        <p>{details.description}</p>
      </div>
    </div>
  );
}

export default EpisodeDetails;
