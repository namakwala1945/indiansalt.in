"use client";

import { useEffect, useState } from "react";
import config from "../config/index.json";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const CertificationSlider = () => {
  const certifications = config.brand.certifications.certification;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (isMobile) {
    return (
      <section className="w-full mb-16 px-4">
        <h2 className="text-center text-3xl font-bold mb-8">
          Certifications
        </h2>

        <div className="grid grid-cols-1 gap-4">
          {certifications.map((item, i) => (
            <div key={i} className="bg-white rounded-xl p-5 text-center shadow-sm">
              <img
                src={item.image}
                alt={item.title}
                className="h-16 mx-auto object-contain mb-3"
              />
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="text-xs text-gray-500 mt-1">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="w-full mb-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-8">
        Certifications
      </h2>

      <div className="relative max-w-6xl mx-auto px-4">
        <Swiper
          modules={[Navigation, Autoplay]}
          slidesPerView={4}
          spaceBetween={24}
          loop
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation={{
            nextEl: ".cert-next",
            prevEl: ".cert-prev",
          }}
        >
          {certifications.map((item, i) => (
            <SwiperSlide key={i} className="flex h-auto" >
              <div
                className="
                  bg-white
                  shadow-md 
                  transition-all 
                  duration-300
                  hover:-translate-y-2 
                  hover:shadow-xl
                  p-4
                  text-center
                  h-full
                  min-h-[190px]
                  sm:min-h-[190px]
                  lg:min-h-[190px]
                  flex
                  flex-col
                  justify-between
                "
              >
                {/* IMAGE */}
                <div className="mb-2 flex justify-center items-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-20 object-contain"
                  />
                </div>

                {/* TEXT */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>

          ))}
        </Swiper>

        <button className="cert-prev slider-arrow left-0">‹</button>
        <button className="cert-next slider-arrow right-0">›</button>
      </div>
    </section>
  );
};

export default CertificationSlider;
