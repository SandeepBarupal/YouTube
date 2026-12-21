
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
  },
  {
    id: 5,
    title: "HTML and CSS Complete Tutorial",
    channel: "Code Academy",
    views: "95K views",
    uploaded: "4 days ago",
    duration: "32:15",
    category: "Programming",
    thumbnail: "https://picsum.photos/seed/htmlcss/600/340",
    channelImage: "https://i.pravatar.cc/100?img=16",
    videoUrl: "",
    description: "Learn HTML and CSS from basics."
  },
  {
    id: 6,
    title: "Python Programming for Beginners",
    channel: "Tech Learning",
    views: "150K views",
    uploaded: "1 day ago",
    duration: "45:20",
    category: "Programming",
    thumbnail: "https://picsum.photos/seed/python/600/340",
    channelImage: "https://i.pravatar.cc/100?img=17",
    videoUrl: "",
    description: "Python programming beginner course."
  },
  {
    id: 7,
    title: "Best Gaming Moments 2026",
    channel: "Gaming Zone",
    views: "300K views",
    uploaded: "6 hours ago",
    duration: "15:30",
    category: "Gaming",
    thumbnail: "https://picsum.photos/seed/gaming/600/340",
    channelImage: "https://i.pravatar.cc/100?img=18",
    videoUrl: "",
    description: "Amazing gaming highlights."
  },
  {
    id: 8,
    title: "Top 10 Travel Destinations",
    channel: "Travel World",
    views: "75K views",
    uploaded: "2 weeks ago",
    duration: "20:45",
    category: "Travel",
    thumbnail: "https://picsum.photos/seed/travel/600/340",
    channelImage: "https://i.pravatar.cc/100?img=19",
    videoUrl: "",
    description: "Explore beautiful travel destinations."
  },
  {
    id: 9,
    title: "AI and Machine Learning Explained",
    channel: "AI Universe",
    views: "180K views",
    uploaded: "3 days ago",
    duration: "28:10",
    category: "Technology",
    thumbnail: "https://picsum.photos/seed/ai/600/340",
    channelImage: "https://i.pravatar.cc/100?img=20",
    videoUrl: "",
    description: "Introduction to AI and machine learning."
  },
  {
    id: 10,
    title: "Amazing Football Skills",
    channel: "Sports Central",
    views: "220K views",
    uploaded: "1 day ago",
    duration: "11:25",
    category: "Sports",
    thumbnail: "https://picsum.photos/seed/football/600/340",
    channelImage: "https://i.pravatar.cc/100?img=21",
    videoUrl: "",
    description: "Best football skills and highlights."
  },
  {
    id: 11,
    title: "How to Build a Website",
    channel: "Web Dev Pro",
    views: "65K views",
    uploaded: "5 days ago",
    duration: "35:40",
    category: "Programming",
    thumbnail: "https://picsum.photos/seed/website/600/340",
    channelImage: "https://i.pravatar.cc/100?img=22",
    videoUrl: "",
    description: "Build a responsive website from scratch."
  },
  {
    id: 12,
    title: "Latest Smartphone Review",
    channel: "Gadget Review",
    views: "90K views",
    uploaded: "2 days ago",
    duration: "14:50",
    category: "Technology",
    thumbnail: "https://picsum.photos/seed/mobile/600/340",
    channelImage: "https://i.pravatar.cc/100?img=23",
    videoUrl: "",
    description: "Latest smartphone features and review."
  },
  {
    id: 13,
    title: "Relaxing Music for Study",
    channel: "Music Station",
    views: "500K views",
    uploaded: "1 month ago",
    duration: "60:00",
    category: "Music",
    thumbnail: "https://picsum.photos/seed/music/600/340",
    channelImage: "https://i.pravatar.cc/100?img=24",
    videoUrl: "",
    description: "Relaxing background music for studying."
  },
  {
    id: 14,
    title: "Healthy Lifestyle Tips",
    channel: "Daily Fitness",
    views: "110K views",
    uploaded: "1 week ago",
    duration: "16:20",
    category: "Fitness",
    thumbnail: "https://picsum.photos/seed/fitness/600/340",
    channelImage: "https://i.pravatar.cc/100?img=25",
    videoUrl: "",
    description: "Simple tips for a healthy lifestyle."
  },
  {
    id: 15,
    title: "React Hooks Explained",
    channel: "Frontend Master",
    views: "140K views",
    uploaded: "4 days ago",
    duration: "22:35",
    category: "Programming",
    thumbnail: "https://picsum.photos/seed/hooks/600/340",
    channelImage: "https://i.pravatar.cc/100?img=26",
    videoUrl: "",
    description: "Understand React hooks with practical examples."
  },
  {
    id: 16,
    title: "Amazing Space Discoveries",
    channel: "Space Explorer",
    views: "250K views",
    uploaded: "2 weeks ago",
    duration: "27:45",
    category: "Science",
    thumbnail: "https://picsum.photos/seed/space/600/340",
    channelImage: "https://i.pravatar.cc/100?img=27",
    videoUrl: "",
    description: "Explore the universe and space discoveries."
  },
  {
    id: 17,
    title: "How to Edit Videos Professionally",
    channel: "Creative Studio",
    views: "80K views",
    uploaded: "3 days ago",
    duration: "19:30",
    category: "Education",
    thumbnail: "https://picsum.photos/seed/editing/600/340",
    channelImage: "https://i.pravatar.cc/100?img=28",
    videoUrl: "",
    description: "Learn professional video editing techniques."
  },
  {
    id: 18,
    title: "Digital Marketing Complete Guide",
    channel: "Marketing Pro",
    views: "70K views",
    uploaded: "6 days ago",
    duration: "38:15",
    category: "Education",
    thumbnail: "https://picsum.photos/seed/marketing/600/340",
    channelImage: "https://i.pravatar.cc/100?img=29",
    videoUrl: "",
    description: "Learn digital marketing from beginner to advanced."
  },
  {
    id: 19,
    title: "Beautiful Village Life",
    channel: "Village Vlogs",
    views: "400K views",
    uploaded: "1 day ago",
    duration: "21:10",
    category: "Lifestyle",
    thumbnail: "https://picsum.photos/seed/village/600/340",
    channelImage: "https://i.pravatar.cc/100?img=30",
    videoUrl: "",
    description: "Experience peaceful village life."
  },
  {
    id: 20,
    title: "CSS Animation Masterclass",
    channel: "Frontend School",
    views: "55K views",
    uploaded: "1 week ago",
    duration: "24:50",
    category: "Programming",
    thumbnail: "https://picsum.photos/seed/cssanimation/600/340",
    channelImage: "https://i.pravatar.cc/100?img=31",
    videoUrl: "",
    description: "Create amazing animations using CSS."
  },
  {
    id: 21,
    title: "Best Cricket Highlights",
    channel: "Cricket World",
    views: "350K views",
    uploaded: "8 hours ago",
    duration: "13:40",
    category: "Sports",
    thumbnail: "https://picsum.photos/seed/cricket/600/340",
    channelImage: "https://i.pravatar.cc/100?img=32",
    videoUrl: "",
    description: "Exciting cricket match highlights."
  },
  {
    id: 22,
    title: "Learn Node.js and Express",
    channel: "Backend Academy",
    views: "100K views",
    uploaded: "2 days ago",
    duration: "40:20",
    category: "Programming",
    thumbnail: "https://picsum.photos/seed/nodejs/600/340",
    channelImage: "https://i.pravatar.cc/100?img=33",
    videoUrl: "",
    description: "Learn backend development using Node.js."
  },
  {
    id: 23,
    title: "Amazing Street Food Around India",
    channel: "Food Explorer",
    views: "190K views",
    uploaded: "4 days ago",
    duration: "17:55",
    category: "Food",
    thumbnail: "https://picsum.photos/seed/food/600/340",
    channelImage: "https://i.pravatar.cc/100?img=34",
    videoUrl: "",
    description: "Discover delicious Indian street food."
  },
  {
    id: 24,
    title: "Personal Finance for Beginners",
    channel: "Finance Guide",
    views: "60K views",
    uploaded: "1 week ago",
    duration: "26:30",
    category: "Education",
    thumbnail: "https://picsum.photos/seed/finance/600/340",
    channelImage: "https://i.pravatar.cc/100?img=35",
    videoUrl: "",
    description: "Understand budgeting and personal finance basics."
  },
  {
    id: 25,
    title: "Full Stack Development Roadmap",
    channel: "Developer World",
    views: "210K views",
    uploaded: "3 days ago",
    duration: "33:15",
    category: "Programming",
    thumbnail: "https://picsum.photos/seed/fullstack/600/340",
    channelImage: "https://i.pravatar.cc/100?img=36",
    videoUrl: "",
    description: "Complete roadmap to becoming a full stack developer."
  }
];


  const [activeCategory, setActiveCategory] = useState("All");

  const filteredVideos =
    activeCategory === "All"
      ? videos
      : videos.filter(video => video.category === activeCategory);

  // Save video to Watch Later (localStorage)
  const handleWatchLater = (video) => {
    try {
      const savedVideos = JSON.parse(
        localStorage.getItem("watchLater") || "[]"
      );

      const alreadySaved = savedVideos.some(
        (savedVideo) => savedVideo.id === video.id
      );

      if (!alreadySaved) {
        const updatedVideos = [
          ...savedVideos,
          { ...video, added: "Added today" }
        ];

        localStorage.setItem("watchLater", JSON.stringify(updatedVideos));
      }
    } catch (error) {
      console.error("Unable to save Watch Later video:", error);
    }
  };

  // Add video to Liked Videos (localStorage)
  const handleLikeVideo = (video) => {
    try {
      const likedVideos = JSON.parse(
        localStorage.getItem("likedVideos") || "[]"
      );

      const alreadyLiked = likedVideos.some(
        (likedVideo) => likedVideo.id === video.id
      );

      if (!alreadyLiked) {
        localStorage.setItem(
          "likedVideos",
          JSON.stringify([...likedVideos, video])
        );
      }
    } catch (error) {
      console.error("Unable to like video:", error);
    }
  };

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
          onWatchLater={handleWatchLater}
          onLikeVideo={handleLikeVideo}
        />
      </div>
    </main>
  );
}

export default Home;
