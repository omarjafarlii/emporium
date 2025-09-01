import React, { useEffect, useState } from "react";
import { getCategoryProducts } from "../Service";
import { Link, useParams } from "react-router";
import Slider from "../Components/Slider";
import Collection from "./Collection";

const CategoryPage = () => {
  const { id } = useParams();
  const [products, setProducts] = useState();
  console.log(id);

  useEffect(() => {
    const getData = async () => {
      let dataProduct;
      if (id) {
        dataProduct = await getCategoryProducts(id);
      }
      setProducts(dataProduct);
    };
    getData();
  }, [id]);
  console.log(products?.data)

  function imageGender() {
    if (id === "1") {
      return (
        <img
          className="w-full"
          src="/assets/img/WomenCategoryimage.jpg"
          alt="WomenCategoryImage"
        />
      );
    } else if (id === "2") {
      return (
        <img
          className="w-full"
          src="/assets/img/menCategoryimage.jpg"
          alt="MenCategoryImage"
        />
      );
    } else if (id === "3") {
      return (
        <img
          className="w-full"
          src="/assets/img/kidsCategoryimage.jpg"
          alt="KidsCategoryImage"
        />
      );
    } else if (id === "4") {
      return (
        <img
          className="w-full"
          src="/assets/img/jewelleryCategoryimage.jpg"
          alt="JewlleryCategoryImage"
        />
      );
    } else if (id === "5") {
      return (
        <img
          className="w-full"
          src="/assets/img/beautyCategoryimage.jpg"
          alt="BeautyCategoryImage"
        />
      );
    } else if (id === "6") {
      return (
        <img
          className="w-full"
          src="/assets/img/homeCategoryimage.jpg"
          alt="HomeCategoryImage"
        />
      );
    }
  }
  function gifGender() {
    if (id === "1") {
      return (
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <Link to='/Collection/2' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Clothing</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden">
            <img src="https://tradium.ibradev.me/img/0609triple-banner-1-.gif" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/3' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Shoes</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden">
            <img src="https://tradium.ibradev.me/img/0609triple-banner-2.jpg" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Bags</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden">
            <img src="	https://tradium.ibradev.me/img/0609Triple-banner-3-.gif" alt="Image" />
          </div>
          </Link>
        </div>
      );
    } else if (id === "2") {
      return (
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <Link to='/Collection/6' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Clothing</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24Triple-man-1_.jpeg" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/7' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Shoes</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-man-2.gif" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/8' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Bags</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-man-3.jpg" alt="Image" />
          </div>
          </Link>
        </div>
      );
    } else if (id === "3") {
      return (
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <Link to='/Collection/11' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Nursery & baby</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-kids-banner-1.jpg" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/12' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Baby Girls (0-3 years)</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-kids-banner-2.jpg" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/13' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Baby boys (0-3 years)</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-kids-banner-3.jpg" alt="Image" />
          </div>
          </Link>
        </div>
      );
    } else if (id === "4") {
      return (
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <Link to='/Collection/22' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Earrings</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-jewelry-1.jpg" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/23' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Bracelets</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/jewellery_triple_banner_2.jpg" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/24' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Necklaces</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/jewellery_triple_banner_3.jpg" alt="Image" />
          </div>
          </Link>
        </div>
      );
    } else if (id === "5") {
      return (
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <Link to='/Collection/16' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Skincare</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-banner-beauty-1.jpg" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/17' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Makeup</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-beauty-2.jpg" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/18' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Hair Care</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-banner-3.jpg" alt="Image" />
          </div>
          </Link>
        </div>
      );
    } else if (id === "6") {
      return (
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <Link to='/Collection/27' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Bath</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-home-11.jpg" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/28' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Bedroom</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-home-2.jpg" alt="Image" />
          </div>
          </Link>
          <Link to='/Collection/29' className="w-full relative group">
            <div className="flex items-center flex-col h-full w-full justify-center absolute">
              <h1 className="text-3xl md:text-[2.5em] text-[#F6F7F9]">Dining & Entertaining</h1>
            </div>
          <div className="w-full h-full overflow-x-hidden overflow-hidden">
            <img className="group-hover:scale-110 object-cover duration-500" src="https://tradium.ibradev.me/img/24triple-home-12.jpg" alt="Image" />
          </div>
          </Link>
        </div>
      );
    }
  }

  function pCategory() {
    if (id === "3") {
      return <p>Kids</p>;
    } else if (id === "4") {
      return <p>Jewellery</p>;
    } else if (id === "5") {
      return <p>Beauty</p>;
    } else if (id === "6") {
      return <p>Home</p>;
    }
  }

  console.log(products?.data);

  return (
    <div className="wrapper mx-auto mt-5 md:relative font-[Montserrat]">
      <div>
        <section>
          <div className="w-full md:relative">
            {imageGender()}
            <div className="md:!absolute !bottom-10 left-10 my-4 md:text-[#F6F7F9]">
              <div>
                <h2 className="text-4xl md:text-6xl mb-4 md:mb-6 font-[Cormorant_Garamond]">
                  {products?.data[0]?.category?.name}
                  {pCategory()}
                </h2>
                <p className="mb-4 md:mb-8">New Collection</p>
              </div>
            </div>
          </div>
        </section>
        <section className="flex items-center justify-between flex-col md:flex-row gap-9 md:gap-5 my-10 md:px-5">
          <div>
            <div className="w-full flex items-center mx-auto justify-center flex-col md:w-[15%] text-center">
              <p className="uppercase whitespace-nowrap text-[1.2em]">
                New arrivals
              </p>
              <h2 className="my-6 text-6xl font-[Cormorant_Garamond]">
                {products?.meta?.totalProducts}
              </h2>
              <Link to="/" className="hidden md:block">
                <button className="uppercase whitespace-nowrap cursor-pointer duration-300 bg-black text-white px-8 h-[50px] hover:bg-white hover:text-black border border-black">
                  Shop Now
                </button>
              </Link>
            </div>
          </div>
          <div className="w-full md:!w-[80%]">
            <Slider products={products?.data} />
          </div>
          <Link to="/" className="block md:hidden">
            <button className="uppercase whitespace-nowrap cursor-pointer duration-300 bg-black text-white px-8 h-[50px] hover:bg-white hover:text-black border border-black">
              Shop Now
            </button>
          </Link>
        </section>
      </div>
      <div>
        {gifGender()}
      </div>
    </div>
  );
};
export default CategoryPage;
