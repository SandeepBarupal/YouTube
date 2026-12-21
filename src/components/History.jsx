import { useState } from "react";
import { Search, Trash2, Clock3 } from "lucide-react";
import "./history.css";

const initialHistory = [
  { id: 1, title: "React JS Complete Tutorial", channel: "Code Academy", time: "Watched today", duration: "24:18", color: "#2563eb" },
  { id: 2, title: "JavaScript Array Methods Explained", channel: "Dev World", time: "Watched yesterday", duration: "18:42", color: "#d97706" },
  { id: 3, title: "Build a Modern Website UI", channel: "Design Studio", time: "Watched 2 days ago", duration: "12:05", color: "#db2777" }
];

function History() {
  const [items, setItems] = useState(initialHistory);
  const [query, setQuery] = useState("");

  const filtered = items.filter((item) => `${item.title} ${item.channel}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="history-page">
      <div className="history-main">
        <div className="history-heading">
          <div><h1>Watch history</h1><p>Videos you've watched recently</p></div>
          <button className="history-clear" onClick={() => setItems([])}><Trash2 size={16} /> Clear history</button>
        </div>
        <label className="history-search"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search watch history" /></label>
        <div className="history-items">
          {filtered.length ? filtered.map((item) => (
            <article className="history-item" key={item.id}>
              <div className="history-thumb" style={{ background: `linear-gradient(135deg, ${item.color}, #171717)` }}><span>{item.duration}</span></div>
              <div className="history-info"><h3>{item.title}</h3><p>{item.channel}</p><span><Clock3 size={13} /> {item.time}</span></div>
              <button className="history-remove" title="Remove from history" onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}><Trash2 size={17} /></button>
            </article>
          )) : <div className="history-empty"><Clock3 size={30} /><h3>No history found</h3><p>Your watched videos will appear here.</p></div>}
        </div>
      </div>
      <aside className="history-side"><h3>History type</h3><p>Watch history</p><p>Community activity</p><p>Manage all history</p></aside>
    </main>
  );
}
export default History;
