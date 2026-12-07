import React from "react";
import EpisodeCard from "./EpisodeCard";

function EpisodeList({ episodes, activeVideoId, setActiveVideoId }) {
  if (episodes.length === 0) {
    return <p>No episodes found. Try another search.</p>;
  }

  return (
    <section>
      <h2 className="list-heading">Explore the conversations</h2>

      <div className="episode-list-grid">
        {episodes.map((episode) => (
          <EpisodeCard
            key={episode._id}
            episode={episode}
            activeVideoId={activeVideoId}
            setActiveVideoId={setActiveVideoId}
          />
        ))}
      </div>
    </section>
  );
}

export default EpisodeList;
