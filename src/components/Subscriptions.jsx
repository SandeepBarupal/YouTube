import { useState } from "react";
import { Bell, Play } from "lucide-react";
import "./subscriptions.css";

const channels = [
  { id: 1, name: "Code Academy", handle: "@codeacademy", videos: "React tutorials and web development", avatar: "C", color: "#2563eb", latest: "Complete React Course for Beginners" },
  { id: 2, name: "Tech World", handle: "@techworld", videos: "Technology news and reviews", avatar: "T", color: "#7c3aed", latest: "Latest AI Tools You Should Know" },
  { id: 3, name: "Design Studio", handle: "@designstudio", videos: "UI/UX design inspiration", avatar: "D", color: "#db2777", latest: "Modern Website Design Tips" }
];

function Subscriptions() {
  const [notifications, setNotifications] = useState([]);

  const toggleNotifications = (id) => {
    setNotifications((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  return (
    <main className="subscriptions-page">
      <div className="subscriptions-heading">
        <div>
          <h1>Subscriptions</h1>
          <p>Latest videos from your subscribed channels</p>
        </div>
      </div>

      <section className="subscription-list">
        {channels.map((channel) => (
          <article className="subscription-card" key={channel.id}>
            <div className="subscription-channel">
              <div className="subscription-avatar" style={{ background: channel.color }}>{channel.avatar}</div>
              <div className="subscription-channel-info">
                <h3>{channel.name}</h3>
                <span>{channel.handle}</span>
                <p>{channel.videos}</p>
              </div>
              <button
                className={`subscription-bell ${notifications.includes(channel.id) ? "enabled" : ""}`}
                onClick={() => toggleNotifications(channel.id)}
                aria-label="Toggle channel notifications"
                title="Toggle notifications"
              >
                <Bell size={19} />
              </button>
            </div>
            <div className="subscription-latest">
              <div className="subscription-thumbnail"><Play size={28} fill="white" /></div>
              <div>
                <span className="subscription-label">LATEST VIDEO</span>
                <h4>{channel.latest}</h4>
                <p>Recently uploaded</p>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Subscriptions;
