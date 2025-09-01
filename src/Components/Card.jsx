import React, { useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import wishlist, { add, remove } from "../Service/wishlist.slice";
import { FaHeart } from "react-icons/fa6";
import { store } from "../Service/store";

const Card = ({ product }) => {
  const dispatch = useDispatch();
  const [flag5, setFlag5] = useState(false);

  const wishlist = useSelector((store) => store.wishlist.item);

  return (
    <div>
      <div className="grid grid-cols-2 xs:grid-cols-3 xl:grid-cols-4 gap-10">
        {Array.isArray(product) &&
          product.map((product, i) => {
            console.log(wishlist, product?.id);
            const isWishlist = wishlist.length
              ? wishlist?.find((item) => product.id == item.id)
              : null;
            console.log(isWishlist);
            return (
              <div key={product?.id} className="!h-[480px]">
                <div className="h-[311px] md:h-[476px] w-full rounded-lg">
                  <div className="w-full pt-2.5 flex products-center justify-end">
                    {isWishlist ? (
                      <FaHeart
                        onClick={() => {
                          dispatch(add(product));
                        }}
                        className={`text-[1.2rem] cursor-pointer`}
                      />
                    ) : (
                      <FaRegHeart
                        onClick={() => {
                          dispatch(add(product));
                          // setFlag6(true)
                        }}
                        className={`text-[1.2rem] cursor-pointer`}
                      />
                    )}
                  </div>
                  <Link to={`/details/${product.id}`} key={product?.id}>
                    <div>
                      <img
                        src={product.images[0]}
                        onMouseOver={(e) =>
                          (e.currentTarget.src = product.images[1])
                        }
                        onMouseOut={(e) =>
                          (e.currentTarget.src = product.images[0])
                        }
                        alt="Image"
                        className="rounded-t-lg w-full !object-cover xl:h-[300px] sm:h-[270px] h-[208px] cursor-pointer"
                      />
                    </div>
                    <div className="p-2.5 w-full text-left">
                      <div className="h-14 mb-3 w-full">
                        <p className="font-bold mb-3 text-base">
                          {product.Brands.name}
                        </p>
                        <p className="text-sm text-[#777]">{product.name}</p>
                      </div>
                    </div>
                    <div className="py-2.5 ml-2 text-left w-full">
                      {product.price} $
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Card;
