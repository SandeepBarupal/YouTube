
import {
  MoreVertical,
  CheckCircle2,
  Clock,
  ThumbsUp
} from "lucide-react";

import "./videocard.css";

function VideoCard({
  video,
  onVideoClick,
  onWatchLater,
  onLikeVideo
}) {

  const handleWatchLater = (e) => {
    e.stopPropagation();
    onWatchLater?.(video);
  };

  const handleLike = (e) => {
    e.stopPropagation();
    onLikeVideo?.(video);
  };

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
            {video.views} · {video.uploaded}
          </p>

        </div>

        {/* More Options */}
        <div className="video-actions">

          <button
            className="video-more-btn"
            title="Watch Later"
            onClick={handleWatchLater}
          >
            <Clock size={18} />
          </button>

          <button
            className="video-more-btn"
            title="Like Video"
            onClick={handleLike}
          >
            <ThumbsUp size={18} />
          </button>

          <button
            className="video-more-btn"
            title="More Options"
            onClick={(e) => e.stopPropagation()}
          >
            <MoreVertical size={19} />
          </button>

        </div>

      </div>

    </div>
  );
}

export default VideoCard;
