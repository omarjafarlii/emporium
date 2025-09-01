import React, { useState, useEffect } from "react";
import { CiSearch } from "react-icons/ci";
import { FaXmark } from "react-icons/fa6";
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router";
import { searchProduct } from "../Service";

const SearchModal = ({ flag4, setFlag4, search, setSearch }) => {
  const [value, setValue] = useState();

  useEffect(() => {
    const getData = async () => {
      if(value == '') {
       return setSearch([])
      }
      value && setSearch(await searchProduct(value));
    };
    getData();
  }, [value]);

  return (
    <div
      className={` w-full ${
        flag4
          ? "translate-x-0 lg:translate-y-0"
          : "-translate-x-full lg:translate-x-0 lg:-translate-y-full"
      } fixed text-black top-[61px] h-screen  lg:h-auto  lg:left-0 lg:shadow-2xl w-full p-6 bg-white
            flex justify-start items-center flex-col duration-300 lm:duration-0 lg:duration-300 z-100 lg:fixed
            left-0 
            lg:top-0`}
    >
      <div className="w-full hidden lg:flex justify-end">
        <div className="w-[55%] flex items-center justify-between">
          <div className="w-[165px] h-[40px] flex items-center">
            <Link to="/">
              <img
                src="/assets/img/tradium.png"
                alt="Logo"
                className="max-w-full"
              />
            </Link>
          </div>
          <FaXmark
            onClick={() => setFlag4(false)}
            size={20}
            className="cursor-pointer"
          />
        </div>
      </div>
      <div className="max-w-[700px] w-full">
        <div className="flex flex-col">
          <div className="flex items-center justify-center gap-4">
            <div className="w-[90%] lg:w-full h-11 pl-5 pr-2 border border-[#0000001A] my-5 flex items-center justify-between">
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search..."
                className="outline-none w-full"
              />
              <FiSearch size={20} />
            </div>
            <FaXmark
            onClick={() => setFlag4(false)}
            size={20}
            className="cursor-pointer block lg:hidden"
          />
          </div>
        </div>
        <div className="w-full mt-5 flex flex-col gap-5 overflow-y-auto max-h-[70vh] lg:max-h-[50vh]">
          {Array.isArray(search) && search.map((item, index) => <Link onClick={() => setFlag4(false)} className="flex items-center justify-between" to={`/details/${item.id}`} key={item.id}>
            <div className="flex items-center gap-5">
              <img src={item.images[0]} alt="Image" className="w-12 h-16 object-cover" />
              <h2>{item.name}</h2>
            </div>
            <p>{item.price} $</p>
          </Link>)}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
