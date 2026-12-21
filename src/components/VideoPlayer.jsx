
import { useState } from "react";

import {
  ThumbsUp,
  ThumbsDown,
  Share2,
  Download,
  MoreHorizontal,
  Bell
} from "lucide-react";

import "./videoplayer.css";

function VideoPlayer({ video, onBack }) {

  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  if (!video) {
    return (
      <div className="player-empty">
        <h3>No video selected</h3>
        <button onClick={onBack}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="video-player-page">

      {/* Video */}
      <div className="player-screen">

        <video
          src={video.videoUrl}
          controls
          autoPlay
          poster={video.thumbnail}
        />

      </div>

      {/* Video Title */}
      <h2 className="player-title">
        {video.title}
      </h2>

      {/* Video Information */}
      <div className="player-actions">

        <div className="player-channel">

          <div className="player-avatar">
            {video.channel?.charAt(0)}
          </div>

          <div className="player-channel-info">
            <h4>{video.channel}</h4>
            <span>{video.subscribers || "Subscribers"}</span>
          </div>

          <button
            className={`subscribe-btn ${
              subscribed ? "subscribed" : ""
            }`}
            onClick={() => setSubscribed(!subscribed)}
          >
            {subscribed ? (
              <>
                <Bell size={16} />
                Subscribed
              </>
            ) : (
              "Subscribe"
            )}
          </button>

        </div>

        <div className="player-buttons">

          <button
            className={liked ? "liked" : ""}
            onClick={() => setLiked(!liked)}
          >
            <ThumbsUp size={18} />
            {liked ? "Liked" : "Like"}
          </button>

          <button>
            <ThumbsDown size={18} />
          </button>

          <button>
            <Share2 size={18} />
            Share
          </button>

          <button>
            <Download size={18} />
            Download
          </button>

          <button>
            <MoreHorizontal size={20} />
          </button>

        </div>

      </div>

      {/* Description */}
      <div className="player-description">

        <p>
          {video.views} views · {video.uploaded}
        </p>

        <p>{video.description || "No description available."}</p>

      </div>

      <button className="back-btn" onClick={onBack}>
        Back to Videos
      </button>

    </div>
  );
}

export default VideoPlayer;
