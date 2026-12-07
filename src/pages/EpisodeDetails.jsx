import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import "./EpisodeDetails.css";

function EpisodeDetails() {
  const { id } = useParams();
  const [episode, setEpisode] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEpisode = async () => {
      try {
        const response = await api.get("/episodes");
        const foundEpisode = response.data.episodes.find(
          (item) => item._id === id,
        );

        if (!foundEpisode) {
          setError("Episode not found.");
          return;
        }

        setEpisode(foundEpisode);
      } catch (error) {
        console.error("Failed to fetch episode:", error);
        setError("Unable to load this episode. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchEpisode();
  }, [id]);

  if (isLoading) {
    return <p>Loading episode...</p>;
  }

  if (error || !episode) {
    return <p>{error || "Episode not found."}</p>;
  }

  return (
    <div className="episode-details-page">
      <Link className="back-link" to="/episodes">
        Back to episodes
      </Link>

      <div className="episode-details-img">
        <img src={episode.thumbnail?.url} alt={episode.title} />
      </div>

      <div className="episode-details-contents">
        <p>{episode.category}</p>
        <h1>{episode.title}</h1>
        <p>{episode.presenter}</p>
        <p>{episode.description}</p>
      </div>
    </div>
  );
}

export default EpisodeDetails;
