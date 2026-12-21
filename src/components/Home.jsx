
import React, { useState } from "react";
import CategoryBar from "./CategoryBar";
import VideoGrid from "./VideoGrid";
import VideoPlayer from "./VideoPlayer";
import "./home.css";

function Home() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videos = [
    {
      id: 1,
      title: "Learn React JS Complete Course",
      channel: "Code With Harry",
      views: "120K views",
      uploaded: "2 days ago",
      duration: "25:40",
      category: "Programming",
      thumbnail: "https://picsum.photos/seed/react/600/340",
      channelImage: "https://i.pravatar.cc/100?img=12",
      videoUrl: "",
      description: "Learn React JS step by step."
    },
    {
      id: 2,
      title: "JavaScript Full Course",
      channel: "Programming Hub",
      views: "85K views",
      uploaded: "1 week ago",
      duration: "18:20",
      category: "Programming",
      thumbnail: "https://picsum.photos/seed/javascript/600/340",
      channelImage: "https://i.pravatar.cc/100?img=13",
      videoUrl: "",
      description: "Complete JavaScript tutorial."
    },
    {
      id: 3,
      title: "Top Technology Trends",
      channel: "Tech World",
      views: "50K views",
      uploaded: "3 days ago",
      duration: "12:15",
      category: "Technology",
      thumbnail: "https://picsum.photos/seed/technology/600/340",
      channelImage: "https://i.pravatar.cc/100?img=14",
      videoUrl: "",
      description: "Latest technology trends."
    },
    {
      id: 4,
      title: "Amazing Nature Documentary",
      channel: "Nature TV",
      views: "200K views",
      uploaded: "5 days ago",
      duration: "30:10",
      category: "Nature",
      thumbnail: "https://picsum.photos/seed/nature/600/340",
      channelImage: "https://i.pravatar.cc/100?img=15",
      videoUrl: "",
      description: "Explore beautiful nature."
    }
  ];

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredVideos =
    activeCategory === "All"
      ? videos
      : videos.filter(video => video.category === activeCategory);

  if (selectedVideo) {
    return (
      <VideoPlayer
        video={selectedVideo}
        onBack={() => setSelectedVideo(null)}
      />
    );
  }

  return (
    <main className="home-page">
      <CategoryBar onSelectCategory={setActiveCategory} />

      <div className="home-content">
        <VideoGrid
          videos={filteredVideos}
          onVideoClick={setSelectedVideo}
        />
      </div>
    </main>
  );
}

export default Home;
