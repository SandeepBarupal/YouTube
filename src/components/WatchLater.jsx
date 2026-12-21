
import { useState, useEffect } from "react";
import { Clock, Play, Trash2 } from "lucide-react";
import "./watchlater.css";

function WatchLater() {

  const [videos, setVideos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("watchLater")) || [];
    } catch {
      return [];
    }
  });

  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    localStorage.setItem("watchLater", JSON.stringify(videos));
  }, [videos]);

  const removeVideo = (id) => {
    setVideos(prev => prev.filter(video => video.id !== id));
  };

  const playVideo = (video) => {
    if (!video.videoUrl) {
      alert("Video URL is not available yet.");
      return;
    }

    setSelectedVideo(video);
  };

  const playAll = () => {
    if (videos.length) {
      playVideo(videos[0]);
    }
  };

  return (
    <main className="watchlater-page">

      <section className="watchlater-hero">

        <div className="watchlater-hero-icon">
          <Clock size={30} />
        </div>

        <h1>Watch Later</h1>

        <p>{videos.length} videos · Private</p>

        <button
          disabled={!videos.length}
          className="watchlater-play"
          onClick={playAll}
        >
          <Play size={17} fill="currentColor" />
          Play all
        </button>

      </section>

      <section className="watchlater-list">

        {videos.length ? (

          videos.map(video => (

            <article className="watchlater-item" key={video.id}>

              <div
                className="watchlater-thumb"
                onClick={() => playVideo(video)}
                style={{
                  background: video.thumbnail
                    ? `url(${video.thumbnail}) center/cover`
                    : `linear-gradient(135deg, ${video.color || "#2563eb"}, #111827)`
                }}
              >
                <span>{video.duration}</span>
              </div>

              <div className="watchlater-info">

                <h3
                  onClick={() => playVideo(video)}
                  style={{ cursor: "pointer" }}
                >
                  {video.title}
                </h3>

                <p>{video.channel}</p>

                <span>{video.added || "Saved video"}</span>

              </div>

              <button
                className="watchlater-remove"
                title="Remove video"
                onClick={() => removeVideo(video.id)}
              >
                <Trash2 size={18} />
              </button>

            </article>

          ))

        ) : (

          <div className="watchlater-empty">
            <Clock size={32} />
            <h3>Your Watch Later list is empty</h3>
            <p>Save videos here to watch them later.</p>
          </div>

        )}

      </section>

      {selectedVideo && (

        <div className="watchlater-player">

          <div className="watchlater-player-content">

            <button
              className="watchlater-close"
              onClick={() => setSelectedVideo(null)}
            >
              ✕
            </button>

            <video
              src={selectedVideo.videoUrl}
              controls
              autoPlay
              playsInline
            />

            <h3>{selectedVideo.title}</h3>

          </div>

        </div>

      )}

    </main>
  );
}

export default WatchLater;
