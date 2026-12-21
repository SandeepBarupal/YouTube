
import { useState, useEffect } from "react";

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
  const [searchQuery, setSearchQuery] = useState("");

  // Global Dark Mode
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDarkMode ? "dark" : "light"
    );

    localStorage.setItem("darkMode", String(isDarkMode));
  }, [isDarkMode]);

  // Navigation
  const handleNavigation = (page) => {
    setActiveList(page);
  };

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
        return <Home />;
    }
  };

  return (
    <div className={`app ${isDarkMode ? "dark-mode" : "light-mode"}`}>

      <Header
        appname="YouTube"
        onMenuClick={() => setSidebarOpen(prev => !prev)}
        onSearch={(query) => {
          setSearchQuery(query);
          handleNavigation("Search");
        }}
        onNavigate={handleNavigation}
        isDarkMode={isDarkMode}
        onThemeToggle={() => setIsDarkMode(prev => !prev)}
      />

      <div className="app-layout">

        {sidebarOpen && (
          <Sidebar
            activeList={activeList}
            onSelectList={handleNavigation}
            appname="YouTube"
          />
        )}

        <main className={`app-main ${!sidebarOpen ? "expanded" : ""}`}>
          {renderPage()}
        </main>

      </div>

    </div>
  );
}

export default App;
