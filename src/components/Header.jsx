
import { useState } from "react";

import {
  Menu,
  Search,
  Mic,
  Plus,
  Bell,
  Video,
  X,
  Settings,
  UserRound,
  LogOut
} from "lucide-react";

import "./header.css";

function Header({ appname, onMenuClick, onSearch, onNavigate }) {

  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // Search
  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      onSearch?.(search.trim());
      setShowProfile(false);
      setShowNotifications(false);
    }
  };

  // Voice Search
  const handleVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice search is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript =
        event.results[0][0].transcript;

      setSearch(transcript);
      onSearch?.(transcript);
    };

    recognition.onerror = () => {
      alert("Voice search failed. Please try again.");
    };

    recognition.start();
  };

  // Create
  const handleCreate = () => {
    onNavigate?.("Your Videos");
  };

  // Profile Navigation
  const handleProfile = (page) => {
    onNavigate?.(page);
    setShowProfile(false);
  };

  return (
    <header className="header">

      {/* Left Section */}
      <div className="header-left">

        <button
          className="header-icon-btn menu-btn"
          onClick={onMenuClick}
          title="Menu"
        >
          <Menu size={21} />
        </button>

        <div className="youtube-brand">
          <div className="youtube-brand-icon">
            <Video size={20} fill="white" />
          </div>

          <h2>{appname}</h2>
          <sup>IN</sup>
        </div>

      </div>

      {/* Center Search */}
      <div className="header-center">

        <form
          className="search-container"
          onSubmit={handleSearch}
        >

          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearch("")}
              title="Clear search"
            >
              <X size={18} />
            </button>
          )}

          <button
            type="submit"
            className="search-submit"
            aria-label="Search"
          >
            <Search size={21} />
          </button>

        </form>

        <button
          className="header-icon-btn mic-btn"
          title="Voice Search"
          onClick={handleVoiceSearch}
        >
          <Mic size={20} />
        </button>

      </div>

      {/* Right Section */}
      <div className="header-right">

        {/* Create */}
        <button
          className="create-btn"
          onClick={handleCreate}
        >
          <Plus size={20} />
          <span>Create</span>
        </button>

        {/* Notifications */}
        <div className="header-dropdown-wrapper">

          <button
            className="header-icon-btn notification-btn"
            title="Notifications"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
          >
            <Bell size={21} />
            <span className="notification-badge"></span>
          </button>

          {showNotifications && (
            <div className="header-dropdown notification-dropdown">

              <h3>Notifications</h3>

              <div className="notification-item">
                <Video size={20} />
                <div>
                  <strong>Welcome to YouTube!</strong>
                  <p>Your video updates will appear here.</p>
                </div>
              </div>

              <div className="notification-item">
                <Bell size={20} />
                <div>
                  <strong>Stay updated</strong>
                  <p>Check your subscribed channels.</p>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Profile */}
        <div className="header-dropdown-wrapper">

          <button
            className="profile-btn"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            title="Profile"
          >
            S
          </button>

          {showProfile && (
            <div className="header-dropdown profile-dropdown">

              <div className="profile-info">
                <div className="profile-avatar">S</div>

                <div>
                  <strong>Sandeep</strong>
                  <p>@sandeep</p>
                </div>
              </div>

              <hr />

              <button onClick={() => handleProfile("Your Videos")}>
                <UserRound size={18} />
                Your Videos
              </button>

              <button onClick={() => handleProfile("Settings")}>
                <Settings size={18} />
                Settings
              </button>

              <button onClick={() => handleProfile("Home")}>
                <LogOut size={18} />
                Back to Home
              </button>

            </div>
          )}

        </div>

      </div>

    </header>
  );
}

export default Header;
