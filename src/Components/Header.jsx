import React, { useEffect, useState } from "react";
import { getCategories, getSebet, searchProduct } from "../Service";
import { Link } from "react-router";
import { CiHeart, CiLogout, CiSearch, CiUser } from "react-icons/ci";
import HamburgerMenu from "./HamburgerMenu";
import { IoBagOutline } from "react-icons/io5";
import Sebet from "./Sebet";
import SearchModal from "./SearchModal";
import SearchBar from "./SearchBar";
import { useSelector } from "react-redux";
import { store } from "../Service/store";
import { toast } from "react-toastify";

const Header = () => {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState();
  const [value, setValue] = useState();
  const [flag, setFlag] = useState(false);
  const [flag3, setFlag3] = useState(false);
  const [flag4, setFlag4] = useState(false);
  const [flag5, setFlag5] = useState(false);
  const [basketProduct, setBasketProduct] = useState([]);

  const basket = useSelector((state) => state.basket.flag)
  const token = localStorage.getItem("token");
  console.log(token);
  

  useEffect(() => {
    const fetchedCategories = async () => {
      const data = await getCategories();
      setCategories(data);
    };
    fetchedCategories();
  }, []);

  useEffect(() => {
    const getSebetData = async () => {
      const result = await getSebet();
      setBasketProduct(result);
    };
    getSebetData();
  }, [basket]);

  const images = [
    "/assets/img/women-clothing.jpg",
    "/assets/img/men-clothing.jpg",
    "/assets/img/boys-clothing.jpg",
    "/assets/img/necklaces.jpg",
    "/assets/img/fragrance.jpg",
    "/assets/img/2-235-bedroom.jpg",
  ];

  useEffect(() => {
    const getData = async () => {
      value && setSearch(await searchProduct(value));
    };
    getData();
  }, [value]);

  console.log(search);

  const wishlist = useSelector((store) => store.wishlist.item);
  console.log(wishlist);

  const handleClickLogout = () => {
    localStorage.removeItem("token")
    toast.success("You have successfully signed out")
    setInterval(() => window.location.reload(), [1500])
  }

  return (
    <div className="wrapper mx-auto w-full bg-white sticky left-0 top-0 right-0 z-30 font-[Montserrat]">
      <div className="py-4 flex items-center justify-between">
        <div>
          <menu className="flex items-center gap-4 ml-[2px] relative">
            {categories.map((item, index) => (
              <li
                key={item.id}
                className="cursor-pointer group hidden lg:flex py-1 px-2 text-nowrap rounded-[3px] hover:bg-[#e4e4e4]"
              >
                <Link to={`/categoryPage/${item.id}`}>{item.name}</Link>
                <div className="absolute w-[91.2vw] h-auto py-10 hidden bg-white z-101 ml-[-5px] left-0 top-full border-b border-b-[#0000001A] group-hover:flex justify-between">
                  <ul>
                    <li className="hover:underline cursor-pointer font-semibold text-xs">
                      View all
                    </li>
                    {item?.Subcategory?.map((sub, ind) => (
                      <Link to={`/Collection/${sub.id}`} key={sub.id}>
                        <li
                          key={sub.id}
                          className="hover:underline my-2 cursor-pointer"
                        >
                          {sub.name}
                        </li>
                      </Link>
                    ))}
                  </ul>
                  <img src={images[index]} alt="Images" />
                </div>
              </li>
            ))}
          </menu>
          <ul className="flex items-center gap-4 lg:hidden">
            <li>
              <button onClick={() => setFlag((prev) => !prev)}>
                {flag ? <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 384 512" className="text-2xl cursor-pointer" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"></path></svg> : <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="0"
                  viewBox="0 0 15 15"
                  className="text-2xl cursor-pointer"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M1.5 3C1.22386 3 1 3.22386 1 3.5C1 3.77614 1.22386 4 1.5 4H13.5C13.7761 4 14 3.77614 14 3.5C14 3.22386 13.7761 3 13.5 3H1.5ZM1 7.5C1 7.22386 1.22386 7 1.5 7H13.5C13.7761 7 14 7.22386 14 7.5C14 7.77614 13.7761 8 13.5 8H1.5C1.22386 8 1 7.77614 1 7.5ZM1 11.5C1 11.2239 1.22386 11 1.5 11H13.5C13.7761 11 14 11.2239 14 11.5C14 11.7761 13.7761 12 13.5 12H1.5C1.22386 12 1 11.7761 1 11.5Z"
                    fill="currentColor"
                  ></path>
                </svg>}
              </button>
            </li>
            <li onClick={() => setFlag4((prev4) => !prev4)}>
              <button>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 512 512"
                  className="text-2xl cursor-pointer"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M443.5 420.2L336.7 312.4c20.9-26.2 33.5-59.4 33.5-95.5 0-84.5-68.5-153-153.1-153S64 132.5 64 217s68.5 153 153.1 153c36.6 0 70.1-12.8 96.5-34.2l106.1 107.1c3.2 3.4 7.6 5.1 11.9 5.1 4.1 0 8.2-1.5 11.3-4.5 6.6-6.3 6.8-16.7.6-23.3zm-226.4-83.1c-32.1 0-62.3-12.5-85-35.2-22.7-22.7-35.2-52.9-35.2-84.9 0-32.1 12.5-62.3 35.2-84.9 22.7-22.7 52.9-35.2 85-35.2s62.3 12.5 85 35.2c22.7 22.7 35.2 52.9 35.2 84.9 0 32.1-12.5 62.3-35.2 84.9-22.7 22.7-52.9 35.2-85 35.2z"></path>
                </svg>
              </button>
            </li>
          </ul>
        </div>
        <div className="overflow-x-hidden">
          <HamburgerMenu flag={flag} setFlag={setFlag} />
        </div>
        <div className="w-[130px] h-[30px] lg:w-[155px] lg:h-[30px] flex items-center justify-center !mx-auto absolute left-1/2 transform -translate-x-1/2">
          <Link to="/">
            <img
              src="/assets/img/tradium.png"
              alt="Logo"
              className="max-w-full"
            />
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <div className="cursor-pointer hidden md:block">
            {token ? <CiLogout onClick={() => handleClickLogout()} size={24} /> : <Link to="/login"><CiUser size={24} /></Link> }
          </div>
          <Link to="/wishList" className="cursor-pointer relative">
            <CiHeart size={24} />
            {wishlist.length === 0 ? null : (
              <span className="bg-black text-white flex items-center justify-center absolute text-[10px] top-0 w-[16px] h-[16px] right-[-5px] rounded-full">
                {wishlist.length}
              </span>
            )}
          </Link>
          <div
            onClick={() => setFlag3((prev) => !prev)}
            className="cursor-pointer relative flex items-start"
          >
            <IoBagOutline size={24} />
            {basketProduct.length === 0 ? null : (
              <span className="bg-black text-white flex items-center justify-center absolute text-[10px] w-[16px] h-[16px] right-[-5px] rounded-full">
                {basketProduct.length}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="overflow-x-hidden">
        <Sebet flag3={flag3} setFlag3={setFlag3} />
      </div>
      <div className="hidden lg:flex items-center justify-end">
        <div
          onClick={() => setFlag4((prev4) => !prev4)}
          className="flex items-center border relative border-[#e4e4e4] h-11 w-60 pl-5 pr-2"
        >
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            type="text"
            placeholder="Search..."
            className="outline-0"
          />
          <CiSearch className="cursor-pointer" />
        </div>
      </div>
      <div className="relative top-[10px] right-0 w-60">
        <SearchModal
          flag4={flag4}
          setFlag4={setFlag4}
          search={search}
          setSearch={setSearch}
        />
      </div>
    </div>
  );
};

export default Header;
