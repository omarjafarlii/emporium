import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { Link } from "react-router";
import { add, remove } from "../Service/wishlist.slice";
import { useDispatch, useSelector } from "react-redux";

const Slider2 = ({ discount }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((store) => store.wishlist.item);

  return (
    <Swiper
      breakpoints={{
        0: {
          slidesPerView: 2,
        },
        768: {
          slidesPerView: 3,
        },
        1020: {
          slidesPerView: 4,
        },
      }}
      spaceBetween={15}
      freeMode={true}
      loop={true}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination]}
      className="mySwiper font-[Montserrat]"
    >
      {Array.isArray(discount) &&
        discount.map((elm) => {
          const isWishlist = wishlist.length
            ? wishlist.find((w) => w.id === elm.id)
            : null;

          return (
            <SwiperSlide key={elm?.id} className="!h-[600px]">
              <div className="h-[311px] md:h-[476px] w-full rounded-lg">
                <div className="w-full pt-2.5 flex items-center justify-between">
                  <span className="bg-[#B5314A] text-white text-sm md:text-base rounded-md px-2 md:px-4">
                    {elm.discount}%
                  </span>

                  {isWishlist ? (
                    <FaHeart
                      onClick={() => dispatch(add(elm))}
                      className="text-[1.2rem] cursor-pointer"
                    />
                  ) : (
                    <FaRegHeart
                      onClick={() => dispatch(add(elm))}
                      className="text-[1.2rem] cursor-pointer"
                    />
                  )}
                </div>

                <Link to={`/details/${elm.id}`}>
                  <div>
                    <img
                      src={elm.images[0]}
                      onMouseOver={(e) =>
                        (e.currentTarget.src = elm.images[1])
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.src = elm.images[0])
                      }
                      alt="Image"
                      className="rounded-t-lg w-full !object-cover xl:h-[300px] sm:h-[270px] h-[208px] cursor-pointer"
                    />
                  </div>
                  <div className="p-2.5 w-full text-left">
                    <div className="h-14 mb-3 w-full">
                      <p className="font-bold mb-3 text-base">
                        {elm.Brands.name}
                      </p>
                      <p className="text-sm text-[#777]">{elm.name}</p>
                    </div>
                  </div>
                  <div className="py-2.5 ml-2 text-left w-full">
                    {elm.price} $
                  </div>
                </Link>
              </div>
            </SwiperSlide>
          );
        })}
    </Swiper>
  );
};

export default Slider2;
