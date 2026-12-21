
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "./categorybar.css";

function CategoryBar({ onSelectCategory }) {

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Music",
    "Gaming",
    "Live",
    "News",
    "Sports",
    "Movies",
    "Technology",
    "Coding",
    "Education",
    "Comedy",
    "Podcasts",
    "Recently Uploaded",
    "Watched",
    "New to You"
  ];

  const selectCategory = (category) => {
    setActiveCategory(category);
    onSelectCategory?.(category);
  };

  return (
    <div className="category-wrapper">

      <button className="category-arrow">
        <ChevronLeft size={19} />
      </button>

      <div className="category-bar">

        {categories.map((category) => (

          <button
            key={category}
            className={`category-btn ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => selectCategory(category)}
          >
            {category}
          </button>

        ))}

      </div>

      <button className="category-arrow">
        <ChevronRight size={19} />
      </button>

    </div>
  );
}

export default CategoryBar;
