import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getProducts, getProductsDetail, getSebet, postSebet } from "../Service";
import { FaAngleDown, FaHeart, FaRegHeart, FaWhatsapp } from "react-icons/fa";
import { SiWhatsapp } from "react-icons/si";
import { IoChevronDownSharp } from "react-icons/io5";
import CustomPaging from "./CustomPaging";
import App from "./CustomPaging";


import "swiper/css";
import "swiper/css/pagination";
import { FreeMode, Pagination } from "swiper/modules";
import { CiHeart } from "react-icons/ci";
import { Swiper, SwiperSlide } from "swiper/react";
import { add } from "../Service/wishlist.slice";
import { useDispatch, useSelector } from "react-redux";
import { toggle } from "../Service/basket.slice";
import { toast } from "react-toastify";



const Details = () => {
  const { id } = useParams();
  const [detProduct, setDetProduct] = useState();
  const [selectedsize, setSelectedsize] = useState(null);
  const [selectedcolor, setSelectedcolor] = useState(null);
  const [basketProduct, setBasketProduct] = useState([]);
  console.log(selectedsize);
  console.log(selectedcolor);
  
  const [flag, setFlag] = useState(false);
  const [flag2, setFlag2] = useState(false);
  const [flag3, setFlag3] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    const getData = async () => {
      const data = await getProductsDetail(id);
      setDetProduct(data);
    };

    getData();
  }, [id]);

  const [recommended, setRecommended] = useState();

  useEffect(() => {
    const getData = async () => {
      const result = await getProducts();
      setRecommended(result);
    };

    getData();
  }, []);


  const getSebetData = async () => {
        const result = await getSebet();
        setBasketProduct(result);
      };
  
    useEffect(() => {
      getSebetData();
    }, []);

    const handleSebetclick = async () => {
      const token = localStorage.getItem("token");
      const result = await postSebet({size: selectedsize, color: selectedcolor,productId: +id, count:1})
      getSebetData()
      dispatch(toggle())
      if(!token) {
        toast.error("Please login to add to cart")
        return
      }
    }

    const [discount, setDiscount] = useState([])

  useEffect(() => {
    const getData = async() => {
      const data = await getProducts()
      let discount10 = data?.data.filter(item => item.discount === 10)
      setDiscount(discount10)
    }
    getData()
  }, [])
    
  console.log(detProduct);
  console.log(recommended);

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
    <div className="wrapper flex item mx-auto flex-col font-[Montserrat]">
      <section className="flex w-full !flex-col md:!flex-row gap-5 md:gap-0 my-6">
        <div className="w-full md:!w-[376px] lg:!w-[450px] xl:!w-[460px]">
          <App detProduct={detProduct} />
        </div>
        <div className="!w-full md:!w-[40%] md:mx-10">
          <div className="py-2">
            <h1 className="text-3xl md:text-4xl my-4">
              {detProduct?.Brands?.name}
            </h1>
            <h2 className="text-base">{detProduct?.name}</h2>
          </div>
          <div className="py-2">
            <p className="flex items-center gap-1">
              <span>{detProduct?.price}</span>
              <span>USD</span>
            </p>
          </div>
          <div className="py-2">
            <p className="pb-4">Color:</p>
            <div className="flex gap-2">
              {detProduct?.Colors?.map((color, index) => (
                <div
                  onClick={() => setSelectedcolor(color)}
                  key={index}
                  className={`w-8 h-8 rounded-full cursor-pointer ${selectedcolor ? "border-2 border-white" : "border-0"}`}
                  style={{ backgroundColor: colorMap[color] || "transparent" }}
                ></div>
              ))}
            </div>
          </div>
          <div className="py-2">
            <p className="py-2">Size:</p>
            <ul className="grid grid-cols-4 gap-5">
              {detProduct?.Size.map((size, sizeind) => (
                <li
                  onClick={() => setSelectedsize(size)}
                  key={sizeind}
                  className={`text-center py-2 px-2 flex items-center justify-center w-full cursor-pointer border border-black rounded-sm focus:bg-black focus:text-white bg-white
                  ${
                    selectedsize === size
                    
                      ? "!bg-black text-white"
                      : "bg-white text-black"
                  }`}
                >
                  {size}
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full py-2">
            <button onClick={() => handleSebetclick()} className="h-full w-full">
              <span className="uppercase h-11 text-sm bg-black text-white hover:bg-white hover:text-black border border-black duration-200 flex items-center justify-center text-center rounded-md cursor-pointer">
                Add to card
              </span>
            </button>
            <button className="h-full w-full !my-4">
              <span className="uppercase px-5 h-[50px] w-full text-sm bg-white text-black hover:bg-black hover:text-white border border-black duration-200 flex items-center justify-center text-center rounded-sm cursor-pointer">
                <a target="_blank" href="https://api.whatsapp.com/send?phone=994512259696&text=https://www.emporium.az/az/products/yves-saint-laurent-libre-labsolu-platine-eau-de-parfum-263641" className="flex !items-center gap-4 font-[Montserrat] font-medium">
                  <span>
                    <SiWhatsapp size={25} />
                  </span>
                  <span>Send us a message</span>
                </a>
              </span>
            </button>
            <button className="h-full w-full !my-2">
              <span className="uppercase px-5 pb-5 h-12 w-full text-sm border-b-[0.5px] border-[#0000001A] flex items-center justify-center text-center rounded-sm cursor-pointer">
                <div onClick={() => {
                  dispatch(add(detProduct))
                  setFlag2(prev => !prev)
                  }} className="flex !items-center gap-4 font-[Montserrat] font-medium">
                  <span>
                    {flag2 ? <FaHeart onClick={() => setFlag2(prev => !prev)} size={20} /> : <FaRegHeart size={20} onClick={() => setFlag2(prev => !prev)} />}
                  </span>
                  <span>{flag2 ? "Added to wishlist": "Add to wishlist"}</span>
                </div>
              </span>
            </button>
          </div>
          <section className="w-full py-2 border-b-[0.5px] border-[#0000001A]">
            <div
              onClick={() => setFlag((prev) => !prev)}
              className="w-full flex items-center justify-between cursor-pointer"
            >
              <span className="font-[Cormorant_Garamond] text-2xl">
                Description
              </span>
              <button className="cursor-pointer">
                <IoChevronDownSharp />
              </button>
            </div>
            <div className="py-2">
              {flag ? <p className="text-sm">{detProduct?.description}</p> : ""}
            </div>
          </section>
        </div>
      </section>
      <section className="w-full my-6 md:my-10">
        <h2 className="text-2xl font-[Cormorant_Garamond] font-medium">
          You might also like
        </h2>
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
          discount.map((elm, i) => (
            <SwiperSlide key={elm?.id} className="!h-[600px]">
              <Link to={`/details/${elm.id}`}>
                <div className="h-[311px] md:h-[476px] w-full rounded-lg">
                  <div className="w-full pt-2.5 flex elms-center justify-between">
                    <span className="bg-[#B5314A] text-white text-sm md:text-base rounded-md px-2 md:px-4">
                      {elm.discount}%
                    </span>
                    <FaRegHeart className="text-[1.2rem] cursor-pointer" />
                  </div>
                  <div>
                    <img
                      src={elm.images[0]}
                      onMouseOver={(e) => (e.currentTarget.src = elm.images[1])}
                      onMouseOut={(e) => (e.currentTarget.src = elm.images[0])}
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
                </div>
              </Link>
            </SwiperSlide>
          ))}
      </Swiper>
      </section>
    </div>
  );
};

export default Details;
