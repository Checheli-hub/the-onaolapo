import React from "react";
import EpisodeCard from "./EpisodeCard";

function EpisodeList({ episodes }) {
  if (episodes.length === 0) {
    return <p>No episodes found try another search</p>;
  }
  return (
    <section>
      <h2 className="list-heading">Explore the conversations</h2>
      <div className="episode-list-grid">
        {episodes.map((episode) => (
          <EpisodeCard key={episode.id} episode={episode} />
        ))}
      </div>
    </section>
  );
}

export default EpisodeList;
