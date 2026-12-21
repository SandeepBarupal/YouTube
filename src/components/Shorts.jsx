
import { useEffect, useRef, useState } from "react";

import {
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Share2,
  MoreVertical,
  Volume2,
  VolumeX,
  Play,
  Pause,
  X,
  Flag,
  EyeOff,
  Send
} from "lucide-react";

import "./shorts.css";

const initialShorts = [
  {
    id: 1,
    title: "Learn React in 60 Seconds 🚀",
    channel: "Code Academy",
    likes: 25000,
    comments: 120,
    video: "/videos/short1.mp4",
    description: "Quick React learning tips!",
    channelAvatar: "C"
  },
  {
    id: 2,
    title: "Amazing JavaScript Tricks 🔥",
    channel: "Dev World",
    likes: 18000,
    comments: 90,
    video: "/videos/short2.mp4",
    description: "Useful JavaScript tricks.",
    channelAvatar: "D"
  },
  {
    id: 3,
    title: "Top 5 Coding Tips 💻",
    channel: "Tech Studio",
    likes: 42000,
    comments: 250,
    video: "/videos/short3.mp4",
    description: "Become a better developer.",
    channelAvatar: "T"
  }
];

const formatCount = (number) => {
  if (number >= 1000000) {
    return `${(number / 1000000).toFixed(1)}M`;
  }

  if (number >= 1000) {
    return `${(number / 1000).toFixed(1)}K`;
  }

  return number;
};

function Shorts() {
  const [shorts] = useState(initialShorts);

  const [liked, setLiked] = useState([]);
  const [disliked, setDisliked] = useState([]);
  const [subscribed, setSubscribed] = useState([]);

  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState({});
  const [activeShort, setActiveShort] = useState(1);

  const [commentShort, setCommentShort] = useState(null);
  const [commentText, setCommentText] = useState("");

  const [comments, setComments] = useState({
    1: ["Great tutorial!", "Very helpful 🔥"],
    2: ["Amazing tricks!", "Thanks for sharing."],
    3: ["Nice video!"]
  });

  const [menuShort, setMenuShort] = useState(null);
  const [toast, setToast] = useState("");

  const videoRefs = useRef({});
  const feedRef = useRef(null);

  // Show small feedback message
  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  // Automatically play the visible Short
  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = Number(entry.target.dataset.id);
          const video = videoRefs.current[id];

          if (!video) return;

          if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
            setActiveShort(id);
            video.play().then(() => {
              setPlaying((prev) => ({ ...prev, [id]: true }));
            }).catch(() => {
              setPlaying((prev) => ({ ...prev, [id]: false }));
            });
          } else {
            video.pause();
            setPlaying((prev) => ({ ...prev, [id]: false }));
          }
        });
      },
      {
        root: feed,
        threshold: [0.65]
      }
    );

    feed.querySelectorAll(".short-card").forEach((card) => {
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [shorts]);

  // Sync mute setting to videos
  useEffect(() => {
    Object.values(videoRefs.current).forEach((video) => {
      if (video) video.muted = muted;
    });
  }, [muted]);

  const togglePlay = (id) => {
    const video = videoRefs.current[id];
    if (!video) return;

    if (video.paused) {
      video.play().then(() => {
        setPlaying((prev) => ({ ...prev, [id]: true }));
      }).catch(() => showToast("Video could not be played"));
    } else {
      video.pause();
      setPlaying((prev) => ({ ...prev, [id]: false }));
    }
  };

  const toggleLike = (id) => {
    setLiked((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );

    setDisliked((prev) => prev.filter((item) => item !== id));
  };

  const toggleDislike = (id) => {
    setDisliked((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );

    setLiked((prev) => prev.filter((item) => item !== id));
  };

  const toggleSubscribe = (channel) => {
    setSubscribed((prev) =>
      prev.includes(channel)
        ? prev.filter((item) => item !== channel)
        : [...prev, channel]
    );
  };

  const handleShare = async (short) => {
    const url = `${window.location.origin}/shorts/${short.id}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: short.title,
          text: `Watch ${short.title}`,
          url
        });
      } else {
        await navigator.clipboard.writeText(url);
        showToast("Short link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        showToast("Unable to share this Short");
      }
    }
  };

  const addComment = (id) => {
    if (!commentText.trim()) return;

    setComments((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), commentText.trim()]
    }));

    setCommentText("");
    showToast("Comment added!");
  };

  const reportShort = () => {
    setMenuShort(null);
    showToast("Report option selected");
  };

  const notInterested = (id) => {
    setMenuShort(null);
    showToast("We'll show you fewer similar Shorts");
  };

  return (
    <div className="shorts-page">

      <div className="shorts-feed" ref={feedRef}>

        {shorts.map((short) => (
          <div
            className="short-card"
            key={short.id}
            data-id={short.id}
          >

            {/* Video */}
            <div className="short-video">

              <video
                ref={(element) => {
                  videoRefs.current[short.id] = element;
                }}
                src={short.video}
                loop
                muted={muted}
                playsInline
                preload="metadata"
                onClick={() => togglePlay(short.id)}
                onPlay={() =>
                  setPlaying((prev) => ({
                    ...prev,
                    [short.id]: true
                  }))
                }
                onPause={() =>
                  setPlaying((prev) => ({
                    ...prev,
                    [short.id]: false
                  }))
                }
              />

              {/* Play/Pause */}
              {!playing[short.id] && (
                <button
                  className="short-play-btn"
                  onClick={() => togglePlay(short.id)}
                  aria-label="Play video"
                >
                  <Play size={32} fill="white" />
                </button>
              )}

              <div className="short-overlay">

                <div className="short-top">

                  <button
                    className="short-top-btn"
                    onClick={() => setMuted(!muted)}
                    title={muted ? "Unmute" : "Mute"}
                  >
                    {muted
                      ? <VolumeX size={21} />
                      : <Volume2 size={21} />
                    }
                  </button>

                  <button
                    className="short-top-btn"
                    onClick={() =>
                      setMenuShort(
                        menuShort === short.id ? null : short.id
                      )
                    }
                    title="More options"
                  >
                    <MoreVertical size={22} />
                  </button>

                  {menuShort === short.id && (
                    <div className="short-menu">

                      <button onClick={() => notInterested(short.id)}>
                        <EyeOff size={17} />
                        Not interested
                      </button>

                      <button onClick={reportShort}>
                        <Flag size={17} />
                        Report
                      </button>

                    </div>
                  )}

                </div>

                <div className="short-bottom">

                  <h3>{short.title}</h3>
                  <p>{short.description}</p>

                  <div className="short-channel">

                    <span className="short-avatar">
                      {short.channelAvatar}
                    </span>

                    <strong>{short.channel}</strong>

                    <button
                      onClick={() => toggleSubscribe(short.channel)}
                    >
                      {subscribed.includes(short.channel)
                        ? "Subscribed"
                        : "Subscribe"}
                    </button>

                  </div>

                </div>

              </div>

            </div>

            {/* Action Buttons */}
            <div className="short-actions">

              <button
                className={liked.includes(short.id) ? "liked" : ""}
                onClick={() => toggleLike(short.id)}
              >
                <ThumbsUp size={23} />
                <span>
                  {formatCount(
                    short.likes + (liked.includes(short.id) ? 1 : 0)
                  )}
                </span>
              </button>

              <button
                className={disliked.includes(short.id) ? "disliked" : ""}
                onClick={() => toggleDislike(short.id)}
              >
                <ThumbsDown size={23} />
                <span>Dislike</span>
              </button>

              <button onClick={() => setCommentShort(short.id)}>
                <MessageCircle size={23} />
                <span>{formatCount(
                  (short.comments) + (comments[short.id]?.length || 0) -
                  (short.id === 1 ? 2 : short.id === 2 ? 2 : 1)
                )}</span>
              </button>

              <button onClick={() => handleShare(short)}>
                <Share2 size={23} />
                <span>Share</span>
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* Comments Panel */}
      {commentShort !== null && (
        <div
          className="short-comments-backdrop"
          onClick={() => setCommentShort(null)}
        >
          <div
            className="short-comments-panel"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="short-comments-header">
              <h3>Comments</h3>

              <button onClick={() => setCommentShort(null)}>
                <X size={22} />
              </button>
            </div>

            <div className="short-comments-list">

              {(comments[commentShort] || []).map((comment, index) => (
                <div className="short-comment" key={index}>
                  <span className="short-comment-avatar">U</span>
                  <p>{comment}</p>
                </div>
              ))}

            </div>

            <form
              className="short-comment-form"
              onSubmit={(e) => {
                e.preventDefault();
                addComment(commentShort);
              }}
            >

              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
              />

              <button type="submit" disabled={!commentText.trim()}>
                <Send size={19} />
              </button>

            </form>

          </div>
        </div>
      )}

      {/* Feedback */}
      {toast && (
        <div className="short-toast">
          {toast}
        </div>
      )}

    </div>
  );
}

export default Shorts;
