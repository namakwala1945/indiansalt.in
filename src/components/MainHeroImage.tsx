import React, { useState, useEffect } from "react";
const MainHeroSlider = () => {
  const heroImages = [
    "/assets/images/banner/banner-1.jpg",
    "/assets/images/banner/banner-2.jpg",
    "/assets/images/banner/banner-3.jpg",
  ];

  const [current, setCurrent] = useState(0);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 h-56 sm:h-72 md:h-96 lg:h-full overflow-hidden">
      {heroImages.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Hero image ${index + 1}`}
          className={`
            absolute top-0 left-0 w-full h-full object-cover
            transition-opacity duration-1000 ease-in-out
            ${index === current ? "opacity-100" : "opacity-0"}
          `}
        />
      ))}
    </div>
  );
};

export default MainHeroSlider;
