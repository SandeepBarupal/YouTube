
import { useState } from "react";

// Components
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

// Main Components
import Home from "./components/Home";
import Shorts from "./components/Shorts";

// Additional Components
import Subscriptions from "./components/Subscriptions";
import History from "./components/History";
import YourVideos from "./components/YourVideos";
import WatchLater from "./components/WatchLater";
import LikedVideos from "./components/LikedVideos";
import SearchResults from "./components/SearchResults";
import Settings from "./components/Settings";

import "./App.css";

function App() {

  const [activeList, setActiveList] = useState("Home");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Dark Mode
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Search Query
  const [searchQuery, setSearchQuery] = useState("");

  // Page Routing
  const renderPage = () => {

    switch (activeList) {

      case "Home":
        return <Home />;

      case "Shorts":
        return <Shorts />;

      case "Subscriptions":
        return <Subscriptions />;

      case "History":
        return <History />;

      case "Your Videos":
        return <YourVideos />;

      case "Watch Later":
        return <WatchLater />;

      case "Liked Videos":
        return <LikedVideos />;

      case "Search":
        return <SearchResults query={searchQuery} />;

      case "Settings":
        return <Settings />;

      default:
        return (
          <div className="page-placeholder">
            <h2>{activeList}</h2>
            <p>This page is coming soon.</p>
          </div>
        );
    }
  };

  return (

    <div
      className={`app ${
        isDarkMode ? "dark-mode" : "light-mode"
      }`}
    >

      {/* Header */}
      <Header
        appname="YouTube"
        onMenuClick={() => setSidebarOpen(prev => !prev)}
        onSearch={(query) => {
          setSearchQuery(query);
          setActiveList("Search");
        }}
        onNavigate={setActiveList}
        isDarkMode={isDarkMode}
        onThemeToggle={() => {
          setIsDarkMode(prev => !prev);
        }}
      />

      {/* Main Layout */}
      <div className="app-layout">

        {/* Sidebar */}
        {sidebarOpen && (
          <Sidebar
            activeList={activeList}
            onSelectList={setActiveList}
            appname="YouTube"
          />
        )}

        {/* Main Content */}
        <main
          className={`app-main ${
            !sidebarOpen ? "expanded" : ""
          }`}
        >

          {renderPage()}

        </main>

      </div>

    </div>
  );
}

export default App;
