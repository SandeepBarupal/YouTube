
import { useState, useEffect } from "react";
import {
  UserRound,
  Bell,
  Shield,
  PlayCircle,
  Languages,
  Moon,
  Save
} from "lucide-react";

import "./settings.css";

function Settings() {

  const [settings, setSettings] = useState(() => ({
    notifications: true,
    autoplay: true,
    restricted: false,
    darkMode: localStorage.getItem("darkMode") === "true"
  }));

  const [saved, setSaved] = useState(false);

  // Apply theme globally
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      settings.darkMode ? "dark" : "light"
    );

    localStorage.setItem(
      "darkMode",
      String(settings.darkMode)
    );
  }, [settings.darkMode]);

  // Toggle settings
  const toggle = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));

    setSaved(false);
  };

  const rows = [
    {
      key: "notifications",
      title: "Notifications",
      description: "Receive updates about channels and activity.",
      icon: Bell
    },
    {
      key: "autoplay",
      title: "Autoplay",
      description: "Automatically play another suggested video.",
      icon: PlayCircle
    },
    {
      key: "restricted",
      title: "Restricted Mode",
      description: "Help hide potentially mature videos.",
      icon: Shield
    },
    {
      key: "darkMode",
      title: "Dark theme",
      description: "Use a darker appearance for this demo app.",
      icon: Moon
    }
  ];

  return (
    <main className="settings-page">

      <div className="settings-heading">
        <h1>Settings</h1>
        <p>Manage your app preferences</p>
      </div>

      <section className="settings-section">

        <h2>
          <UserRound size={19} /> Account
        </h2>

        <div className="settings-account">
          <div className="settings-user-avatar">S</div>

          <div>
            <h3>Sandeep</h3>
            <p>Manage your profile and account preferences</p>
          </div>
        </div>

      </section>

      <section className="settings-section">

        <h2>
          <Languages size={19} /> Preferences
        </h2>

        {rows.map(({ key, title, description, icon: Icon }) => (

          <div className="settings-row" key={key}>

            <div className="settings-row-icon">
              <Icon size={19} />
            </div>

            <div className="settings-row-copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>

            <button
              type="button"
              className={`settings-toggle ${settings[key] ? "on" : ""}`}
              onClick={() => toggle(key)}
              role="switch"
              aria-checked={settings[key]}
              aria-label={title}
            >
              <span />
            </button>

          </div>

        ))}

      </section>

      <button
        className="settings-save"
        onClick={() => setSaved(true)}
      >
        <Save size={17} />
        {saved ? "Preferences saved" : "Save preferences"}
      </button>

    </main>
  );
}

export default Settings;
