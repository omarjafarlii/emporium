import React, { useEffect, useState } from "react";
import { addCount, deleteBasket, getSebet } from "../Service";
import { HiMinusSmall, HiPlusSmall } from "react-icons/hi2";
import { FaXmark } from "react-icons/fa6";
import { Link } from "react-router";
import { SiWhatsapp } from "react-icons/si";
import { MdOutlineEdit } from "react-icons/md";

const Checkout = () => {
  const [basketProduct, setBasketProduct] = useState([]);
  const [selectedMethod, setSelectedMethod] = useState("delivery");
  const [deliveryCost, setDeliveryCost] = useState(0);
  const [deliveryDetails, setDeliveryDetails] = useState(false)
  const [firstName, setFirstName] = useState()
  const [lastName, setLastName] = useState()
  const [mobileNumber, setMobileNumber] = useState()
  const [emailAdress, setEmailAdress] = useState()
  const [address, setAdress] = useState()
  const [deliveryOptions, setDeliveryOptions] = useState()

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
    <div>
      <div className="wrapper mx-auto mt-5">
        <section className="w-full !flex flex-col md:flex-row justify-between">
          <div className="w-full md:w-[70%]">
            <div className="w-full font-[Montserrat]">
              <h2 className="text-xl text-center leading-6">Secure Checkout</h2>
              <div className="w-full grid grid-cols-3">
                <div className="relative pt-6">
                  <div className="w-11 h-11 rounded-full mx-auto flex items-center justify-center border border-black">
                    <span className="text-center font-medium">1</span>
                  </div>
                  <p className="text-center font-medium py-2">Delivery</p>
                  <div className="absolute top-[46px] h-[1px] border left-[50%] right-0 ml-[26px]"></div>
                </div>
                <div className="relative pt-6">
                  <div className="w-11 h-11 rounded-full mx-auto flex items-center justify-center border">
                    <span className="text-center font-medium">2</span>
                  </div>
                  <p className="text-center font-medium py-2">
                    Review &amp; Pay
                  </p>
                  <div className="absolute top-[46px] h-[1px] border right-[50%] left-0  mr-[26px]"></div>
                  <div className="absolute top-[46px] h-[1px] border left-[50%] right-0  ml-[26px]"></div>
                </div>
                <div className="relative pt-6">
                  <div className="w-11 h-11 rounded-full mx-auto flex items-center justify-center border">
                    <span className="text-center font-medium">3</span>
                  </div>
                  <p className="text-center font-medium py-2">Complete</p>
                  <div className="absolute top-[46px] h-[1px] border right-[50%] left-0  mr-[26px]"></div>
                </div>
              </div>
            </div>
            <div className={`w-full block ${deliveryDetails ? "hidden" : "block"} py-9`}>
              <h4 className="text-xl leading-5 font-[Cormorant_Garamond]">
                Select delivery methods
              </h4>
              <div className="w-full py-8">
                <div className="my-4 flex items-center">
                  <button
                    onClick={() => setSelectedMethod("delivery")}
                    className={`px-4 py-3 mr-3 cursor-pointer text-base border
                      ${
                        selectedMethod === "delivery"
                          ? "bg-black text-white border-black"
                          : "bg-white text-black border-black"
                      }
                    `}
                  >
                    Delivery
                  </button>
                  <button
                    onClick={() => setSelectedMethod("Pick")}
                    className={`px-4 py-3 mr-3 cursor-pointer text-base border
                      ${
                        selectedMethod === "Pick"
                          ? "bg-black text-white border-black"
                          : "bg-white text-black border-black"
                      }
                    `}
                  >
                    Pickup from the store
                  </button>
                </div>
              </div>
              <ul
                className={`font-[Montserrat] block ${
                  selectedMethod === "delivery" ? "block" : "hidden"
                }`}
              >
                <li
                  onClick={() => setDeliveryCost(0)}
                  className="py-5 flex cursor-pointer"
                >
                  <div className="w-4 h-4 border-2 border-[#EAEAE6] rounded-full flex items-center justify-center mr-4">
                    <div
                      className={`w-2 h-2 ${
                        deliveryCost === 0 ? "bg-black" : "bg-white"
                      } rounded-full bg-black`}
                    ></div>
                  </div>
                  <div className="w-full">
                    <div className="w-full uppercase text-sm flex items-center justify-between mb-4">
                      <p>Standart delivery</p>
                      <p>Free</p>
                    </div>
                    <div className="text-[#777] text-sm md:text-base">
                      <span>
                        Orders before 16:00 will be delivered on the same day.
                      </span>
                      <span>After 16:00 will be delivered on next day.</span>
                    </div>
                  </div>
                </li>
                <li
                  onClick={() => setDeliveryCost(15)}
                  className="py-5 flex cursor-pointer"
                >
                  <div className="w-4 h-4 border-2 border-[#EAEAE6] rounded-full flex items-center justify-center mr-4">
                    <div
                      className={`w-2 h-2 ${
                        deliveryCost === 15 ? "bg-black" : "bg-white"
                      } rounded-full `}
                    ></div>
                  </div>
                  <div className="w-full">
                    <div className="w-full uppercase text-sm flex items-center justify-between mb-4">
                      <p>Urgent delivery</p>
                      <p>15 $</p>
                    </div>
                    <div className="text-[#777] text-sm md:text-base">
                      <span>Order will now be prepared and sent you</span>
                    </div>
                  </div>
                </li>
              </ul>
              <div
                className={`w-full flex flex-col md:flex-row ${
                  selectedMethod === "delivery"
                    ? "border-0"
                    : "border-[0.5px] border-[#0000001A]"
                } ${selectedMethod === "Pick" ? "block" : "hidden"}`}
              >
                <div className="w-full md:w-1/2 h-[40vh]">
                  <div className="w-full h-full">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6079.041606305356!2d49.857723575825204!3d40.37514857144622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d71b8e4c5b9%3A0xfe50781c5645b252!2sPort%20Baku%20Mall!5e0!3m2!1str!2saz!4v1756372277868!5m2!1str!2saz"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
                <div className="w-full h-1/2 md:w-1/2 md:h-full p-4">
                  <h4 className="mb-5 text-xl font-bold font-[Cormorant_Garamond]">
                    Port Baku Mall
                  </h4>
                  <div className="flex justify-between text-sm">
                    <div>
                      <p className="py-2">Store Adress</p>
                      <p className="text-[#777]">
                        153 Neftcilar Ave, AZ1001, Baku, Azerbaijan
                      </p>
                    </div>
                    <div>
                      <p className="py-2">Opening hours</p>
                      <p className="text-[#777]">Monday-Sunday: 10am-10pm</p>
                    </div>
                  </div>
                </div>
              </div>
            <section className="w-full">
              <div>
                <div className="py-9 font-[Montserrat]">
                  <h2 className="text-xl font-[Cormorant_Garamond]">
                    Delivery details
                  </h2>
                  <section className="py-4">
                    <div className="flex w-full">
                      <div className="mr-4 w-[50%]">
                        <form action="#">
                          <label
                            htmlFor="first-name"
                            className="uppercase text-sm"
                          >
                            First name
                          </label>
                          <div className="h-11 w-full border !border-[#0000001A] px-5 mt-1 flex items-center justify-center">
                            <input
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                              name="first-name"
                              id="first-name"
                              type="text"
                              className="!outline-0 w-full text-sm md:text-base"
                              placeholder="First name"
                            />
                          </div>
                        </form>
                      </div>
                      <div className="mr-4 w-[50%]">
                        <div>
                          <label
                            htmlFor="last-name"
                            className="uppercase text-sm"
                          >
                            Last name
                          </label>
                          <div className="h-11 w-full border !border-[#0000001A] px-5 mt-1 flex items-center justify-center">
                            <input
                              value={lastName}
                              onChange={(e) => setLastName(e.target.value)}
                              name="last-name"
                              id="last-name"
                              type="text"
                              className="!outline-0 w-full text-sm md:text-base"
                              placeholder="Last name"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex w-full my-4">
                      <div className="mr-4 w-[50%]">
                        <div>
                          <label
                            htmlFor="mobile-number"
                            className="uppercase text-sm"
                          >
                            Mobile number
                          </label>
                          <div className="h-11 w-full border !border-[#0000001A] px-5 mt-1 flex items-center justify-center">
                            <input
                              value={mobileNumber}
                              onChange={(e) => setMobileNumber(e.target.value)}
                              name="mobile-number"
                              id="mobile-number"
                              type="text"
                              className="!outline-0 w-full text-sm md:text-base"
                              placeholder="Mobile number"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="mr-4 w-[50%]">
                        <div>
                          <label
                            htmlFor="email-address"
                            className="uppercase text-sm"
                          >
                            Email address
                          </label>
                          <div className="h-11 w-full border !border-[#0000001A] px-5 mt-1 flex items-center justify-center">
                            <input
                              value={emailAdress}
                              onChange={(e) => setEmailAdress(e.target.value)}
                              name="email-address"
                              id="email-address"
                              type="email"
                              className="!outline-0 w-full text-sm md:text-base"
                              placeholder="Email"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="w-full">
                      <label htmlFor="Address" className="uppercase text-sm">
                        Address
                      </label>
                      <div className="h-11 w-full border !border-[#0000001A] px-5 mt-1 flex items-center justify-center">
                        <input
                          required
                          value={address}
                          onChange={(e) => setAdress(e.target.value)}
                          name="Address"
                          id="Address"
                          type="text"
                          className="!outline-0 w-full text-sm md:text-base"
                          placeholder="Address"
                        />
                      </div>
                    </div>
                  </section>
                  <section className="w-full py-4">
                    <div>
                      <h2 className="text-xl font-[Cormorant_Garamond]">
                        Gift options
                      </h2>
                      <p className="text-sm text-[#777] py-2">
                        Please make sure the delivery address belongs to the one
                        receiving the gift
                      </p>
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          name="gift"
                          id="gift"
                          className="w-[15px] h-[15px]"
                        />
                        <span id="gift" className="text-sm px-3">
                          Send this order as a gift
                        </span>
                      </div>
                    </div>
                  </section>
                  <section className="w-full">
                    <button type="submit" onClick={() => setDeliveryDetails(prev => !prev)} className="w-full h-11 bg-black text-white uppercase text-sm hover:bg-white hover:text-black border border-black rounded-md cursor-pointer duration-200">
                      Proceed to payment
                    </button>
                    <button className="w-full h-11 pt-8 ">
                      <Link
                        to="/Basket"
                        className="pb-1 flex items-center justify-center"
                      >
                        <div className="uppercase text-sm group">
                          <span>Back to shopping cart</span>
                          <div className="h-[1.5px] w-full opacity-100 bg-black group-hover:opacity-0 group-hover:w-0 duration-300 mx-auto"></div>
                        </div>
                      </Link>
                    </button>
                  </section>
                </div>
              </div>
            </section>
            <section className="mt-5 pt-3 border-t border-b border-[#0000001A]">
              <h2 className="text-xl text-center font-[Cormorant_Garamond]">Need help?</h2>
              <div className="pt-5">
                <button className="h-full w-full !my-4">
                  <span className="uppercase px-5 h-[50px] w-full text-sm bg-white text-black hover:bg-black hover:text-white border border-black duration-200 flex items-center justify-center text-center rounded-sm cursor-pointer">
                    <a
                      target="_blank"
                      href="https://api.whatsapp.com/send?phone=994512259696&text=https://www.emporium.az/az/products/yves-saint-laurent-libre-labsolu-platine-eau-de-parfum-263641"
                      className="flex !items-center gap-4 font-[Montserrat] font-medium"
                    >
                      <span>
                        <SiWhatsapp size={25} />
                      </span>
                      <span>Send us a message</span>
                    </a>
                  </span>
                </button>
              </div>
            </section>
            </div>
            <div className={`${deliveryDetails ? "block" : "hidden"} w-full py-9`}>
              <h4 className="text-xl leading-5 font-[Cormorant_Garamond]">
                Delivery Details
              </h4>
              <section className="py-8 flex flex-col sm:flex-row gap-5 font-[Montserrat]">
                <div className="text-sm w-full">
                  <h2 className="mb-5 font-medium">Customer information</h2>
                  <ul className="mb-6">
                    <li className="!mb-2">{firstName} {lastName}</li>
                    <li className="!mb-2">{mobileNumber}</li>
                    <li className="!mb-2">{emailAdress}</li>
                    <li className="!mb-2">{address}</li>
                  </ul>
                  <button onClick={() => setDeliveryDetails(prev => !prev)} className="uppercase text-sm px-2 h-9 hover:border-black hover:border cursor-pointer flex items-center gap-1.5">
                    <MdOutlineEdit size={20} />
                    <span>Change</span>
                  </button>
                </div>
                <div className="text-sm w-full">
                  <h2 className="mb-5 font-medium">Delivery options</h2>
                  <ul className="mb-6">
                    <li className="mb-2">{deliveryCost === 0 ? "Standart - Free" : "Urgent - 15 $"}</li>
                  </ul>
                  <button onClick={() => setDeliveryDetails(prev => !prev)} className="uppercase text-sm px-2 h-9 hover:border-black hover:border cursor-pointer flex items-center gap-1.5">
                    <MdOutlineEdit size={20} />
                    <span>Change</span>
                  </button>
                </div>
              </section>
            </div>
          </div>
          <section className="w-full h-full bg-[#F7F7F2] md:w-[30%] md:ml-12 md:sticky md:top-36">
            {basketProduct.length === 0 ? (
              ""
            ) : (
              <section className="py-5 uppercase text-[13px] mt-1 font-[Montserrat] m-5 font-medium">
                <div className="border-b-[0.5px] border-[#0000001A] pb-4">
                  <h1 className="text-xl font-[Cormorant_Garamond] font-[300]">
                    Order summary
                  </h1>
                </div>
                <div className="h-[40vh] custom-scrollbar overflow-y-auto">
                  {basketProduct.map((item, index) => (
                    <section key={item.id} className="w-full mt-5">
                      <div className="py-4 px-0 border-b border-[#0000001A] font-[Montserrat] flex items-start justify-between">
                        <div className="flex items-start relative w-full">
                          <div className="w-[70px] h-[93px]">
                            <img
                              src={item?.product_id?.images[0]}
                              alt="ProductImage"
                            />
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
                          </div>
                        </div>
                      </div>
                    </section>
                  ))}
                </div>
                <ul className="flex items-center flex-col gap-2 pt-4">
                  <li className="flex items-center justify-between w-full">
                    <span>Items total</span>
                    <span>{total} $</span>
                  </li>
                  <li className="flex items-center justify-between w-full font-medium">
                    <span>Delivery</span>
                    <span>{deliveryCost === 0 ? "FREE" : "15 $"}</span>
                  </li>
                  <li className="w-full font-medium">
                    <span>Promo code (Mobile number)</span>
                    <form
                      action=""
                      className="h-11 mt-3 px-5 flex items-center justify-between border border-[#0000001A]"
                    >
                      <input
                        type="text"
                        className="outline-0 text-sm"
                        placeholder="Mobile number"
                      />
                    </form>
                  </li>
                  <li className="flex items-center justify-between w-full font-medium mt-3">
                    <span>Subtotal</span>
                    <span>{total + deliveryCost} $</span>
                  </li>
                </ul>
              </section>
            )}
          </section>
        </section>
      </div>
    </div>
  );
};

export default Checkout;
