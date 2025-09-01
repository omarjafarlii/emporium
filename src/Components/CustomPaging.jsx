import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";

export default function App( {detProduct} ) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  console.log(detProduct);
  

  return (
    <div className="text-black w-full">
      {/* Böyük şəkillər */}

      <Swiper
      id="carousel"
        style={{
          "--swiper-navigation-color": "#fff",
          "--swiper-pagination-color": "#fff",
        }}
        loop={true}
        spaceBetween={0}
        navigation={true}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Thumbs]}
        className="w-full !h-[500px] mx-auto mySwiper2 cursor-grab"
      >
        {detProduct?.images.map((img, i) => 
          <SwiperSlide key={i}>
            <img
              src={img}
              id="carousel"
              className="block w-full h-full !object-cover"
            />
          </SwiperSlide>
        )}
      </Swiper>

      {/* Thumbnail hissə */}

      <Swiper
        onSwiper={setThumbsSwiper}
        loop={true}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="w-full box-border py-[10px] mySwiper bg-black"
      >
        {detProduct?.images.map((img, i) => 
          <SwiperSlide
            key={i}
            className="w-1/4 !h-[120px] opacity-40 [&.swiper-slide-thumb-active]:opacity-100 cursor-pointer"
          >
            <img
              src={img}
              className="w-full h-full !object-cover"
            />

          </SwiperSlide>
        )}
      </Swiper>
    </div>
  );
}
