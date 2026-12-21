import { useState } from "react";
import { Clock, Play, Trash2 } from "lucide-react";
import "./watchlater.css";

const initialVideos = [
  { id: 1, title: "React Router Complete Guide", channel: "Code Academy", duration: "21:35", added: "Added today", color: "#2563eb" },
  { id: 2, title: "UI Design Principles for Beginners", channel: "Design Studio", duration: "16:08", added: "Added yesterday", color: "#9333ea" },
  { id: 3, title: "Understanding APIs and Fetch", channel: "Dev World", duration: "14:50", added: "Added 3 days ago", color: "#0f766e" }
];

function WatchLater() {
  const [videos, setVideos] = useState(initialVideos);

  return (
    <main className="watchlater-page">
      <section className="watchlater-hero">
        <div className="watchlater-hero-icon"><Clock size={30} /></div>
        <h1>Watch later</h1>
        <p>{videos.length} videos · Private</p>
        <button disabled={!videos.length} className="watchlater-play"><Play size={17} fill="currentColor" /> Play all</button>
      </section>
      <section className="watchlater-list">
        {videos.length ? videos.map((video) => (
          <article className="watchlater-item" key={video.id}>
            <div className="watchlater-thumb" style={{ background: `linear-gradient(135deg, ${video.color}, #111827)` }}><span>{video.duration}</span></div>
            <div className="watchlater-info"><h3>{video.title}</h3><p>{video.channel}</p><span>{video.added}</span></div>
            <button className="watchlater-remove" title="Remove video" onClick={() => setVideos((prev) => prev.filter((x) => x.id !== video.id))}><Trash2 size={18} /></button>
          </article>
        )) : <div className="watchlater-empty"><Clock size={32} /><h3>Your Watch Later list is empty</h3><p>Save videos here to watch them later.</p></div>}
      </section>
    </main>
  );
}
export default WatchLater;
