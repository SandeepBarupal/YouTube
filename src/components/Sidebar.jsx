
import {
  Home,
  PlaySquare,
  Users,
  History,
  Video,
  Clock,
  ThumbsUp,
  Settings,
  Search
} from "lucide-react";

import "./sidebar.css";

function Sidebar({
  activeList = "Home",
  onSelectList,
  appname = "YouTube"
}) {

  const menuItems = [
    { name: "Home", icon: Home },
    { name: "Shorts", icon: PlaySquare },
    { name: "Subscriptions", icon: Users },
    { name: "History", icon: History },
    { name: "Your Videos", icon: Video },
    { name: "Watch later", icon: Clock },
    { name: "Liked videos", icon: ThumbsUp },
    { name: "Search", icon: Search }
  ];

  return (
    <aside className="sidebar">

      {/* Sidebar Header */}
      <div className="sidebar-header">
        <h2>{appname}</h2>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`sidebar-item ${
                activeList === item.name ? "active" : ""
              }`}
              onClick={() => onSelectList?.(item.name)}
            >

              <Icon size={20} strokeWidth={2} />

              <span>{item.name}</span>

            </button>
          );

        })}

      </nav>

      {/* Bottom Settings */}
      <div className="sidebar-footer">

        <button
          className={`sidebar-item ${
            activeList === "Settings" ? "active" : ""
          }`}
          onClick={() => onSelectList?.("Settings")}
        >
          <Settings size={20} />
          <span>Settings</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
