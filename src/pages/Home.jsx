import React from "react";
import Hero from "./../components/Hero";
import story from "../assets/videos/story.mp4";
import StorySection from "../components/StorySection";
import Conversation from "../components/Conversation";
import Button from "../reusable/Button";
import WhyPodcast from "../components/WhyPodcast";
import MeetYourHost from "../components/MeetYourHost";
import Campaign from "../components/Campaign";
import EveryonesPlace from "../components/EveryonesPlace";
function Home() {
  return (
    <div>
      <Hero />
      <StorySection videoSrc={story} />
      <Conversation videoSrc={story} />
      <Button
        className="view-episodes-btn"
        text="View all episodes ↗"
        to="episodes"
      />
      <MeetYourHost />
      <EveryonesPlace />
      <Campaign />
      <WhyPodcast />
    </div>
  );
}

export default Home;
