import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, CheckCircle2 } from "lucide-react";
import "./searchresults.css";

const sampleResults = [
  { id: 1, title: "React JS Full Course for Beginners", channel: "Code Academy", views: "125K views", age: "2 days ago", duration: "2:14:35", description: "Learn React from basics including components, props, state and hooks.", color: "#2563eb", verified: true },
  { id: 2, title: "JavaScript Complete Tutorial", channel: "Frontend School", views: "89K views", age: "1 week ago", duration: "1:48:20", description: "A practical guide to modern JavaScript and ES6 features.", color: "#d97706", verified: true },
  { id: 3, title: "Build a Modern YouTube UI with React", channel: "Dev World", views: "42K views", age: "4 days ago", duration: "38:12", description: "Create reusable components and responsive layouts in React.", color: "#7c3aed", verified: false }
];

function SearchResults({ query: initialQuery = "" }) {
  const [query, setQuery] = useState(initialQuery);
  const [submitted, setSubmitted] = useState(initialQuery);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    if (!submitted.trim()) return sampleResults;
    const matches = sampleResults.filter((item) => `${item.title} ${item.channel} ${item.description}`.toLowerCase().includes(submitted.toLowerCase()));
    return matches;
  }, [submitted]);

  const submitSearch = (e) => { e.preventDefault(); setSubmitted(query.trim()); };

  return (
    <main className="search-results-page">
      <form className="results-search" onSubmit={submitSearch}>
        <Search size={18} />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search videos" />
        <button type="submit">Search</button>
      </form>
      <button className="results-filter" onClick={() => setShowFilters((v) => !v)}><SlidersHorizontal size={17} /> Filters</button>
      {showFilters && <div className="results-filter-panel"><span>Sort by</span><button onClick={() => setShowFilters(false)}>Relevance</button><button onClick={() => setShowFilters(false)}>Upload date</button><button onClick={() => setShowFilters(false)}>View count</button></div>}
      <p className="results-summary">{submitted ? `Search results for “${submitted}”` : "Recommended videos"}</p>
      <section className="results-list">
        {results.length ? results.map((video) => (
          <article className="result-item" key={video.id}>
            <div className="result-thumb" style={{ background: `linear-gradient(135deg, ${video.color}, #111827)` }}><span>{video.duration}</span></div>
            <div className="result-info">
              <h2>{video.title}</h2>
              <p>{video.views} · {video.age}</p>
              <div className="result-channel"><span className="result-avatar" style={{ background: video.color }}>{video.channel[0]}</span>{video.channel}{video.verified && <CheckCircle2 size={13} />}</div>
              <p className="result-description">{video.description}</p>
            </div>
          </article>
        )) : <div className="results-empty"><Search size={32} /><h3>No results found</h3><p>Try a different search term.</p></div>}
      </section>
    </main>
  );
}
export default SearchResults;
