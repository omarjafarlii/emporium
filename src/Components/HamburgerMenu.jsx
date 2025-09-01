import React, { useEffect, useState } from "react";
import { CiUser } from "react-icons/ci";
import { getCategories } from "../Service";
import { Link } from "react-router";

const HamburgerMenu = ({ flag, setFlag }) => {
  const [categories, setCategories] = useState();
  const [openCategory, setOpenCategory] = useState(null);

  useEffect(() => {
    const fetchedCategories = async () => {
      const data = await getCategories();
      setCategories(data);
    };
    fetchedCategories();
  }, []);

  const handleclickcategory = (id) => {
    setOpenCategory((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <div
        className={`w-full h-[100vh] ${
          flag ? "translate-x-0" : "-translate-x-[150%]"
        } bg-white fixed top-[61px] left-0 right-0 z-101 font-[Montserrat] duration-600`}
      >
        <div className="wrappper mx-auto fixed w-full">
          <section>
            <div className="px-5 flex items-start justify-end w-full">
              <button onClick={() => setFlag(false)} className="flex items-center justify-end border border-[#EAEAE6] py-2 px-3 h-12">
                <CiUser size={20} />
                <Link to="/login">
                  <span className="text-md pl-2">Sign in</span>
                </Link>
              </button>
            </div>
          </section>
          <section className="px-5 pt-5 pb-10">
            <menu className="flex flex-wrap w-full -ml-4 ">
              {Array.isArray(categories) &&
                categories.map((item) => (
                  <li
                    onClick={() => handleclickcategory(item.id)}
                    key={item.id}
                    className="cursor-pointer group py-1 px-2 ml-[2px] text-nowrap mb-1"
                  >
                    <Link to={`/categoryPage/${item.id}`}>{item.name}</Link>
                    {openCategory === item.id && (
                      <div className="absolute px-[2.5%] w-[91.2vw] block h-[350px] bg-white z-101 wrapper left-0 top-full border-b border-b-[#0000001A]">
                        <ul>
                          <li className="hover:underline cursor-pointer font-semibold text-xs">
                            View all
                          </li>
                          {item?.Subcategory?.map((sub) => (
                            <Link onClick={() => setFlag(false)} to={`/Collection/${sub.id}`} key={sub.id}>
                              <li
                                key={sub.id}
                                className="hover:underline my-2 text-base cursor-pointer"
                              >
                                {sub.name}
                              </li>
                            </Link>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                ))}
            </menu>
          </section>
        </div>
      </div>
    </>
  );
};

export default HamburgerMenu;
