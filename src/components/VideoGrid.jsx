
import VideoCard from "./VideoCard";
import "./videogrid.css";

function VideoGrid({
  videos = [],
  onVideoClick,
  onWatchLater,
  onLikeVideo
}) {

  return (
    <div className="video-grid">

      {videos.length > 0 ? (

        videos.map((video) => (

          <VideoCard
            key={video.id}
            video={video}
            onVideoClick={onVideoClick}
            onWatchLater={onWatchLater}
            onLikeVideo={onLikeVideo}
          />

        ))

      ) : (

        <p className="no-videos">No videos found.</p>

      )}

    </div>
  );
}

export default VideoGrid;
