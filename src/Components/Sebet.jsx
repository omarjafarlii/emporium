import React, { useEffect, useState } from "react";
import { FaXmark } from "react-icons/fa6";
import { HiMinusSmall, HiPlusSmall, HiXMark } from "react-icons/hi2";
import { addCount, deleteBasket, getSebet } from "../Service";
import { LuMinus } from "react-icons/lu";
import { IoBagOutline } from "react-icons/io5";
import { Link } from "react-router";
import basket, { toggle } from "../Service/basket.slice";
import { useDispatch, useSelector } from "react-redux";

const Sebet = ({ flag3, setFlag3 }) => {
  const [basketProduct, setBasketProduct] = useState([]);
  const dispatch = useDispatch()
    const basket = useSelector((state) => state.basket.flag)

  const getSebetData = async () => {
      const result = await getSebet();
      setBasketProduct(result);
    };

  useEffect(() => {
    getSebetData();
  }, [basket]);

  const total = basketProduct.reduce((acc, item) => {
    return acc + item.count * item.product_id.price;
  }, 0);

  const handleclickAdd = async (productId) => {
    const result = await addCount({ productId: productId, count: 1 });
    getSebetData()
  };
  
  const handleclickMinus = async (productId) => {
    const result = await addCount({ productId: productId, count: -1 });
    getSebetData()
  };
  

  const handleDelete = async (id) => {
    const result = await deleteBasket(id);
    getSebetData()
    dispatch(toggle())
  };

  console.log(basketProduct);

  return (
    <div
      className={`fixed ${
        flag3 ? "translate-x-0" : "translate-x-full"
      } z-10 top-0 bottom-0 bg-white h-dvh max-w-[350px] w-full border-l border-[#0000001A] right-0 duration-500 font-[Cormorant_Garamond]`}
    >
      <div className={`${basketProduct.length === 0 ? "border-0" : "border-b-[0.5px] "} border-[#0000001A]`}>
        <div className="flex items-center border-b-[0.5px] border-[#0000001A] justify-between px-5 pt-5 pb-10">
          <div className="text-xl leading-6">Shopping bag</div>
          <button>
            <HiXMark
              onClick={() => setFlag3(false)}
              className="cursor-pointer"
              size={20}
            />
          </button>
        </div>
        {basketProduct.length === 0 ? (
          <div className="flex items-center h-full flex-col p-8 !justify-center mx-auto w-full">
            <IoBagOutline size={100} />
            <h1 className="text-3xl mt-8 font-[Cormorant_Garamond]">
              Your cart is empty
            </h1>
          </div>
        ) : (
          <section className="h-[59vh] !overflow-y-auto">
            {Array.isArray(basketProduct) &&
              basketProduct.map((item, index) => (
                <div
                  key={item.id}
                  className={`py-4 px-5 border-[#0000001A] border-b-[0.5px] font-[Montserrat]`}
                >
                  <div className="flex items-start justify-between w-full">
                    <div className="flex items-start">
                      <section className="w-[70px] h-[93px]">
                        <img
                          src={item.product_id.images[0]}
                          alt={item.product_id.images[0]}
                        />
                      </section>
                      <section className="ml-4">
                        <div className="mb-4">
                          <h3 className="mb-1 uppercase text-sm">
                            {item.product_id.name}
                          </h3>
                          <p className="mb-1 text-[#777] uppercase text-sm">
                            size: {item.Size}
                          </p>
                          <p className="mb-1 text-[#777] uppercase text-sm">
                            QTY: {item.count}
                          </p>
                        </div>
                        <div className="uppercase flex items-center gap-1 text-sm">
                          {item.product_id.price}
                          <p>USD</p>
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
                      </section>
                    </div>
                    <FaXmark
                      onClick={() => handleDelete(item.id)}
                      size={15}
                      className="cursor-pointer"
                    />
                  </div>
                </div>
              ))}
          </section>
        )}
      </div>
      {basketProduct.length === 0 ? '' : <section className="py-5 uppercase text-[13px] mt-1 font-[Montserrat] m-5 font-medium">
        <ul className="flex items-center flex-col gap-2">
          <li className="flex items-center justify-between w-full">
            <span>Items total</span>
            <span>{total} $</span>
          </li>
          <li className="flex items-center justify-between w-full font-medium">
            <span>Delivery</span>
            <span>Free</span>
          </li>
          <li className="flex items-center justify-between w-full font-medium">
            <span>Subtotal</span>
            <span>{total} $</span>
          </li>
        </ul>
        <div className="w-full flex flex-col items-center justify-center">
          <Link to='/Basket' className="w-full">
            <button onClick={() => setFlag3(false)} className="h-11 !w-full my-4 text-white bg-black hover:bg-white hover:text-black duration-200 hover:border border-black cursor-pointer text-sm rounded-md">
              Go to card
            </button>
          </Link>
          <button onClick={() => setFlag3(false)} className="pb-1 border-b-[0.5px] cursor-pointer border-black font-[Montserrat]">CONTINUE SHOPPING</button>
        </div>
      </section>}
    </div>
  );
};

export default Sebet;
