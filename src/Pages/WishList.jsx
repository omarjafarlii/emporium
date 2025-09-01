import React from "react";
import { CiHeart } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { SlHeart } from "react-icons/sl";
import { useDispatch, useSelector } from "react-redux";
import { store } from "../Service/store";
import { Link } from "react-router";
import { HiMiniXMark } from "react-icons/hi2";
import { remove } from "../Service/wishlist.slice";

const WishList = () => {
  const wishlist = useSelector((store) => store.wishlist.item);
  console.log(wishlist);
  const dispatch = useDispatch()

  return (
    <div className="wrapper flex items-start flex-col mx-auto">
      <div className="w-full">
        <h1 className="text-5xl font-[Cormorant_Garamond]">Wishlist</h1>
      </div>
      {wishlist.length === 0 ? <section className="flex items-center flex-col justify-center mx-auto w-full">
        <CiHeart size={120} />
        <h1 className="text-3xl mt-8 font-[Cormorant_Garamond]">
          Your wishlist is empty
        </h1>
      </section> : <section>
        <div>
      <div className="grid grid-cols-2 xs:grid-cols-3 xl:grid-cols-4 gap-10">
        {Array.isArray(wishlist) &&
          wishlist.map((wishlist, i) => (
            <div key={wishlist?.id} className="!h-[480px]">
                <div className="h-[311px] md:h-[476px] w-full rounded-lg">
                  <div onClick={() => dispatch(remove(wishlist))} className="w-full pt-2.5 flex products-center cursor-pointer justify-end">
                    <HiMiniXMark size={20} />
                  </div>
                <Link to={`/details/${wishlist.id}`} key={wishlist?.id}>
                  <div>
                    <img
                      src={wishlist.images[0]}
                      onMouseOver={(e) =>
                        (e.currentTarget.src = wishlist.images[1])
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.src = wishlist.images[0])
                      }
                      alt="Image"
                      className="rounded-t-lg w-full !object-cover xl:h-[300px] sm:h-[270px] h-[208px] cursor-pointer"
                    />
                  </div>
                  <div className="p-2.5 w-full text-left">
                    <div className="h-14 mb-3 w-full">
                      <p className="font-bold mb-3 text-base">
                        {wishlist.Brands.name}
                      </p>
                      <p className="text-sm text-[#777]">{wishlist.name}</p>
                    </div>
                  </div>
                  <div className="py-2.5 ml-2 text-left w-full">
                    {wishlist.price} $
                  </div>
            </Link>
                </div>
              </div>
          ))}
      </div>
    </div>
      </section>}
    </div>
  );
};

export default WishList;
