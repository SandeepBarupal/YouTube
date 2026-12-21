import { useState } from "react";
import { ThumbsUp, Play, X } from "lucide-react";
import "./likedvideos.css";

const initialLiked = [
  { id: 1, title: "Build a Todo App with React", channel: "Code Academy", duration: "28:10", color: "#2563eb" },
  { id: 2, title: "CSS Flexbox and Grid Explained", channel: "Frontend School", duration: "19:45", color: "#0891b2" },
  { id: 3, title: "Best VS Code Extensions", channel: "Dev World", duration: "11:20", color: "#7c3aed" }
];

function LikedVideos() {
  const [videos, setVideos] = useState(initialLiked);

  return (
    <main className="liked-page">
      <section className="liked-hero">
        <div className="liked-icon"><ThumbsUp size={29} /></div>
        <h1>Liked videos</h1>
        <p>{videos.length} videos · Private</p>
        <button disabled={!videos.length} className="liked-play"><Play size={17} fill="currentColor" /> Play all</button>
      </section>
      <section className="liked-list">
        {videos.length ? videos.map((video) => (
          <article className="liked-item" key={video.id}>
            <div className="liked-thumb" style={{ background: `linear-gradient(135deg, ${video.color}, #171717)` }}><span>{video.duration}</span></div>
            <div className="liked-info"><h3>{video.title}</h3><p>{video.channel}</p></div>
            <button title="Remove from liked videos" onClick={() => setVideos((prev) => prev.filter((x) => x.id !== video.id))}><X size={18} /></button>
          </article>
        )) : <div className="liked-empty"><ThumbsUp size={32} /><h3>No liked videos yet</h3><p>Videos you like will appear here.</p></div>}
      </section>
    </main>
  );
}
export default LikedVideos;
