import { FaPlay, FaPause } from "react-icons/fa";

function VideoPlayButton({
  isPlaying,
  onToggle,
  duration,
  currentTime,
  className,
}) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <button
      className={className}
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Pause video" : "Play video"}
    >
      {isPlaying ? <FaPause /> : <FaPlay />}

      <span>
        {formatTime(currentTime)} / {formatTime(duration)}
      </span>

      <div className="video-progress">
        <div
          className="video-progress-filled"
          style={{ width: `${progress}%` }}
        />
      </div>
    </button>
  );
}

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export default VideoPlayButton;
