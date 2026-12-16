
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function FeaturedTilesCarousel({ tiles }) {
  return (
    <Swiper
      modules={[Navigation, Pagination, A11y]}
      spaceBetween={24}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      breakpoints={{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
      }}
      className="featured-swiper pb-12"
    >
      {tiles.map((tile) => (
        <SwiperSlide key={tile.id}>
          <article className="group">
            <a href={`/tile/${tile.id}`}>
              <div className="overflow-hidden bg-[#eee9df]">
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="w-full h-[280px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex justify-between items-start gap-3 mt-5">
                <div>
                  <h3 className="text-xl font-serif text-[#292820]">
                    {tile.title}
                  </h3>

                  <p className="text-sm text-[#8b8173] mt-2">
                    {tile.material} · {tile.style}
                  </p>
                </div>

                <span className="text-[#8b7355] text-lg">↗</span>
              </div>

              <p className="text-sm text-[#8b7355] mt-4">
                View Details
              </p>
            </a>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
