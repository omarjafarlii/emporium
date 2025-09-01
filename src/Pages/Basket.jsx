import React, { useEffect, useState } from "react";
import { addCount, deleteBasket, getSebet } from "../Service";
import { HiMinusSmall, HiPlusSmall } from "react-icons/hi2";
import { FaXmark } from "react-icons/fa6";
import { Link } from "react-router";

const Basket = () => {
  const [basketProduct, setBasketProduct] = useState([]);

  const getSebetData = async () => {
    const result = await getSebet();
    setBasketProduct(result);
  };

  useEffect(() => {
    getSebetData();
  }, []);

  const total = basketProduct.reduce((acc, item) => {
    return acc + item.count * item.product_id.price;
  }, 0);

  const handleclickAdd = async (productId) => {
    const result = await addCount({ productId: productId, count: 1 });
    getSebetData();
  };

  const handleclickMinus = async (productId) => {
    const result = await addCount({ productId: productId, count: -1 });
    getSebetData();
  };

  const handleDelete = async (id) => {
    const result = await deleteBasket(id);
    getSebetData();
  };

  const colorMap = {
    YELLOW: "#FFFF00",
    BLACK: "#000000",
    RED: "#FF0000",
    BLUE: "#0000FF",
    GREEN: "#008000",
    ORANGE: "#FFA500",
    WHITE: "#FFFFFF",
    PURPLE: "#800080",
    PINK: "#FFC0CB",
    BROWN: "#A52A2A",
    GRAY: "#808080",
    CYAN: "#00FFFF",
    MAGENTA: "#FF00FF",
    NAVY: "#000080",
    TEAL: "#008080",
    LIME: "#00FF00",
    MAROON: "#800000",
    OLIVE: "#808000",
  };

  return (
    <div className="wrapper mx-auto">
      <div className="mb-4">
        <h2 className="text-3xl md:text-5xl font-[Cormorant_Garamond]">
          Shopping bag
        </h2>
        <p className="mt-2">{basketProduct.length} items</p>
      </div>
      <section className="w-full !flex flex-col md:flex-row justify-between">
        <div className="w-full md:w-[70%]">
          {basketProduct.map((item, index) => (
          <section key={item.id} className="w-full mt-5">
            <div className="py-4 px-0 border-b border-[#0000001A] font-[Montserrat] flex items-start justify-between">
              <div className="flex items-start relative w-full">
                <div className="w-[120px] h-40">
                  <img src={item?.product_id?.images[0]} alt="ProductImage" />
                </div>
                <div className="ml-4">
                  <div className="mb-4">
                    <h3 className="mb-1 uppercase text-sm">
                      {item.product_id.name}
                    </h3>
                    <h3 className="mb-1 uppercase text-sm text-[#777]">
                      size: {item.Size}
                    </h3>
                    <h3 className="mb-1 uppercase text-sm text-[#777]">
                      Qty: {item.count}
                    </h3>
                  </div>
                  <div>
                    <p className="uppercase text-sm">
                      {item.product_id.price} usd
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <p>Color:</p>
                    <div
                      key={index}
                      className={`w-6 h-6 rounded-full`}
                      style={{
                        backgroundColor: colorMap[item.Color] || "transparent",
                      }}
                    ></div>
                  </div>
                  <div className="flex items-center my-4 gap-2">
                    <button
                      onClick={() => handleclickMinus(item.product_id.id)}
                      className={`w-8 h-8 flex items-center justify-center border border-black hover:bg-black duration-300 hover:text-white ${
                        item.count <= 1
                          ? "opacity-30 cursor-not-allowed"
                          : "opacity-100 cursor-pointer"
                      }`}
                    >
                      <HiMinusSmall />
                    </button>
                    <span>{item.count}</span>
                    <button
                      onClick={() => handleclickAdd(item.product_id.id)}
                      className={`w-8 h-8 flex items-center justify-center border border-black hover:bg-black duration-300 hover:text-white cursor-pointer`}
                    >
                      <HiPlusSmall />
                    </button>
                  </div>
                </div>
              </div>
              <FaXmark
                onClick={() => handleDelete(item.id)}
                size={15}
                className="cursor-pointer"
              />
            </div>
          </section>
        ))}
        </div>
        <section className="w-full h-full md:w-[30%] md:ml-12 md:sticky md:top-32">
          {basketProduct.length === 0 ? (
            ""
          ) : (
            <section className="py-5 uppercase text-[13px] mt-1 font-[Montserrat] m-5 font-medium">
              <div className="border-b-[0.5px] border-[#0000001A] pb-4">
                <h1 className="text-xl font-[Cormorant_Garamond] font-[300]">Order summary</h1>
              </div>
              <ul className="flex items-center flex-col gap-2 pt-4">
                <li className="flex items-center justify-between w-full">
                  <span>Items total</span>
                  <span>{total} $</span>
                </li>
                <li className="flex items-center justify-between w-full font-medium">
                  <span>Delivery</span>
                  <span>FREE</span>
                </li>
                <li className="w-full font-medium">
                  <span>Promo code (Mobile number)</span>
                  <form action="" className="h-11 mt-3 px-5 flex items-center justify-between border border-[#0000001A]">
                    <input type="text" className="outline-0 text-sm" placeholder="Mobile number" />
                  </form>
                </li>
                <li className="flex items-center justify-between w-full font-medium mt-3">
                  <span>Subtotal</span>
                  <span>{total} $</span>
                </li>
              </ul>
              <div className="w-full flex flex-col items-center justify-center">
                <Link to="/checkout" className="w-full">
                  <button
                    onClick={() => setFlag3(false)}
                    className="h-11 !w-full !my-4 text-white bg-black hover:bg-white hover:text-black duration-200 hover:border border-black cursor-pointer text-sm rounded-md"
                  >
                    Continue to checkout
                  </button>
                </Link>
              </div>
            </section>
          )}
        </section>
      </section>
    </div>
  );
};

export default Basket;
