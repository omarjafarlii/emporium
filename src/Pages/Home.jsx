import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { getProducts } from "../Service";
import Slider2 from "../Components/Slider2";

const Home = () => {

  const [discount, setDiscount] = useState([])

  useEffect(() => {
    const getData = async() => {
      const data = await getProducts()
      let discount10 = data?.data.filter(item => item.discount === 10)
      setDiscount(discount10)
    }
    getData()
  }, [])
  
  return (
    <div className="wrapper mx-auto mt-5">
      <div className="w-full h-[60vh] md:h-[80vh] group overflow-hidden relative">
        <img
          src="/assets/img/qadin.jpg"
          alt="Home-Image"
          className="w-full h-full group-hover:scale-110  duration-500 object-cover md:object-top"
        />
        <div className="absolute text-center max-w-[500px] mx-auto bottom-[3%] left-0 right-0 text-white">
          <div className="w-full">
            <h1 className="text-3xl md:text-5xl mb-4 font-[Cormorant_Garamond]">New Now</h1>
            <div className="flex items-center flex-col md:flex-row justify-center gap-4 !m-2 font-[Montserrat]">
              <Link
                to={"/categoryPage/1"}
                className="w-[80%] cursor-pointer min-w-[190px] bg-transparent border-2 border-white hover:bg-white duration-300 hover:text-black px-6 py-4"
              >
                <button>Women</button>
              </Link>
              <Link
                to={"/categoryPage/2"}
                className="w-[80%] cursor-pointer min-w-[190px] bg-transparent border-2 border-white hover:bg-white duration-300 hover:text-black px-6 py-4"
              >
                <button>Men</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between my-10">
          <div className="h-[1px] w-full border border-[#EAEAE6]"></div>
          <h1 className="text-[2em] whitespace-nowrap text-center px-4 font-[Cormorant_Garamond]">
            Choose a department
          </h1>
          <div className="h-[1px] w-full border border-[#EAEAE6]"></div>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Link to="/categoryPage/3">
            <div className="relative w-full h-full overflow-hidden group">
                <div>
                    <img
                    className="w-full relative object-cover group-hover:scale-110 duration-300"
                    src="/assets/img/kidsCategoryimage.jpg"
                    
                    alt="KidsCategoryImage"
                    />
                    <div className="absolute top-1/2 left-1/2 transform -translate-1/2">
                        <span className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Kids</span>
                    </div>
                </div>
            </div>
          </Link>
          <Link to="/categoryPage/4">
            <div className="relative w-full h-full overflow-hidden group">
                <div>
                    <img
                    className="w-full relative object-cover group-hover:scale-110 duration-300"
                    src="/assets/img/jewelleryCategoryimage.jpg"
                    alt="KidsCategoryImage"
                    />
                    <div className="absolute top-1/2 left-1/2 transform -translate-1/2">
                        <span className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Jewellery</span>
                    </div>
                </div>
            </div>
          </Link>
          <Link to="/categoryPage/5 ">
            <div className="relative w-full h-full overflow-hidden group">
                <div>
                    <img
                    className="w-full relative object-cover group-hover:scale-110 duration-300"
                    src="/assets/img/beautyCategoryimage.jpg"
                    alt="KidsCategoryImage"
                    />
                    <div className="absolute top-1/2 left-1/2 transform -translate-1/2">
                        <span className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Beauty</span>
                    </div>
                </div>
            </div>
          </Link>
          <Link to="/categoryPage/6">
            <div className="relative group w-full h-full overflow-hidden">
                <div>
                    <img
                    className="w-full relative group-hover:scale-110 duration-300 object-cover"
                    src="/assets/img/homeCategoryimage.jpg"
                    alt="KidsCategoryImage"
                    />
                    <div className="absolute top-1/2 left-1/2 transform -translate-1/2">
                        <span className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Home</span>
                    </div>
                </div>
            </div>
          </Link>
        </div>
      </div>
      <div className="my-10" id="sliderHome">
        <div>
          <div className="mb-10 font-[Cormorant_Garamond]">
            <div className="text-3xl md:text-5xl flex flex-col items-start justify-start font-medium gap-0.5 ml-2">
              <span>Discover Our</span>
              <span>Discounted Products!</span>
            </div>
          </div>
          <div className="w-full">
            <Slider2 discount={discount} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
