import React from "react";
import cards from "../data/podcastMatters";
import Cards from "./Cards";
import "./WhyPodcast.css";

function WhyPodcast() {
  return (
    <section className="podcast-matters">
      <div className="podcast-header">
        <div className="podcast-heading">
          <p>WHY THIS PODCAST MATTERS</p>
          <h3>
            A microphone for stories.
            <br />A movement for change.
          </h3>
        </div>

        <div className="podcast-description">
          <p>
            At The Onaolapo, we fight for a world where every child — especially
            the girl child — is safe, educated, and empowered.
          </p>
        </div>
      </div>

      <div className="podcast-cards">
        {cards.map((card) => (
          <Cards
            key={card.id}
            number={card.number}
            title={card.title}
            description={card.description}
            className="card-box"
          />
        ))}
      </div>
    </section>
  );
}

export default WhyPodcast;
