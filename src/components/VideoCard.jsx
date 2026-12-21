
import {
  MoreVertical,
  CheckCircle2
} from "lucide-react";

import "./videocard.css";

function VideoCard({ video, onVideoClick }) {

  return (
    <div
      className="video-card"
      onClick={() => onVideoClick?.(video)}
    >

      {/* Thumbnail */}
      <div className="video-thumbnail">

        <img
          src={video.thumbnail}
          alt={video.title}
        />

        <span className="video-duration">
          {video.duration}
        </span>

      </div>

      {/* Video Details */}
      <div className="video-details">

        {/* Channel Avatar */}
        <div className="channel-avatar">
          {video.channelImage ? (
            <img
              src={video.channelImage}
              alt={video.channel}
            />
          ) : (
            video.channel?.charAt(0)
          )}
        </div>

        {/* Information */}
        <div className="video-info">

          <h3>{video.title}</h3>

          <div className="channel-name">
            <span>{video.channel}</span>

            {video.verified && (
              <CheckCircle2 size={13} />
            )}
          </div>

          <p>
            {video.views} views · {video.uploaded}
          </p>

        </div>

        {/* More Options */}
        <button
          className="video-more-btn"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreVertical size={19} />
        </button>

      </div>

    </div>
  );
}

export default VideoCard;
