
import { useState } from "react";

import {
  Upload,
  Search,
  MoreVertical,
  Eye,
  Clock,
  Pencil,
  Trash2,
  PlayCircle,
  Video
} from "lucide-react";

import "./yourvideos.css";

const initialVideos = [
  {
    id: 1,
    title: "React JS Complete Tutorial for Beginners",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
    views: "12.5K",
    date: "2 days ago",
    duration: "18:45",
    visibility: "Public"
  },
  {
    id: 2,
    title: "JavaScript Important Concepts",
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600",
    views: "8.2K",
    date: "5 days ago",
    duration: "12:30",
    visibility: "Public"
  },
  {
    id: 3,
    title: "HTML and CSS Website Design",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    views: "4.6K",
    date: "1 week ago",
    duration: "22:10",
    visibility: "Private"
  }
];

function YourVideos() {

  const [videos, setVideos] = useState(initialVideos);
  const [search, setSearch] = useState("");

  const filteredVideos = videos.filter(video =>
    video.title.toLowerCase().includes(search.toLowerCase())
  );

  const deleteVideo = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this video?"
    );

    if (confirmDelete) {
      setVideos(prev => prev.filter(video => video.id !== id));
    }
  };

  return (
    <div className="your-videos-page">

      {/* Header */}
      <div className="your-videos-header">

        <div>
          <h1>Your Videos</h1>
          <p>Manage and organize your uploaded videos.</p>
        </div>

        <button className="upload-video-btn">
          <Upload size={19} />
          Upload Video
        </button>

      </div>

      {/* Stats */}
      <div className="video-stats">

        <div className="video-stat-card">
          <Video size={23} />
          <div>
            <h3>{videos.length}</h3>
            <p>Total Videos</p>
          </div>
        </div>

        <div className="video-stat-card">
          <Eye size={23} />
          <div>
            <h3>25.3K</h3>
            <p>Total Views</p>
          </div>
        </div>

        <div className="video-stat-card">
          <Clock size={23} />
          <div>
            <h3>3</h3>
            <p>Recent Uploads</p>
          </div>
        </div>

      </div>

      {/* Video Management */}
      <div className="your-videos-content">

        <div className="your-videos-toolbar">

          <h2>Videos</h2>

          <div className="video-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search your videos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </div>

        {/* Video List */}
        <div className="your-videos-list">

          {filteredVideos.length > 0 ? (

            filteredVideos.map(video => (

              <div className="your-video-item" key={video.id}>

                <div className="your-video-thumbnail">

                  <img
                    src={video.thumbnail}
                    alt={video.title}
                  />

                  <span>{video.duration}</span>

                </div>

                <div className="your-video-info">

                  <h3>{video.title}</h3>

                  <p>
                    {video.views} views · Uploaded {video.date}
                  </p>

                  <span className={`video-visibility ${
                    video.visibility.toLowerCase()
                  }`}>
                    {video.visibility}
                  </span>

                </div>

                <div className="your-video-actions">

                  <button title="Edit video">
                    <Pencil size={19} />
                  </button>

                  <button
                    title="Delete video"
                    onClick={() => deleteVideo(video.id)}
                  >
                    <Trash2 size={19} />
                  </button>

                  <button title="More options">
                    <MoreVertical size={20} />
                  </button>

                </div>

              </div>

            ))

          ) : (

            <div className="no-videos">
              <PlayCircle size={45} />
              <h3>No videos found</h3>
              <p>Try searching with another video title.</p>
            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default YourVideos;
