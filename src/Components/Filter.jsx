import React, { useEffect, useState } from "react";
import { FaXmark } from "react-icons/fa6";
import { IoIosArrowUp } from "react-icons/io";
import { useLocation, useNavigate, useParams } from "react-router";
import { getBrands, getSubProducts } from "../Service";

const Filter = ({flagFilter, setFlagFilter}) => {
    const { id } = useParams();
  const [product, setProduct] = useState();
  const [subc, setSubsc] = useState();
  const [totalProducts, setTotalProducts] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [flagcolor, setFlagcolor] = useState(true);
  const [flagbrands, setFlagbrands] = useState(true);
  const [flagdiscount, setFlagdiscount] = useState(true);
  const [flagsize, setFlagsize] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [brandsFilter, setBrandsFilter] = useState()

   const navigate = useNavigate();
  const { pathname } = useLocation();

  const getSubData = async (query) => {
    const data = await getSubProducts(
      id,
      currentPage != 1 ? currentPage : undefined,
      query
    );
    setTotalProducts(data?.meta?.totalProducts);
    setCurrentPage(data?.meta?.currentPage);
    setTotalPages(data?.meta?.totalPages);
    setProduct(data?.data);

    setSubsc(new Set(data?.data?.map((item) => item.subcategory.name)));
  };

  useEffect(() => {
    getSubData();
  }, [id, currentPage]);

  const toggleColor = (color) => {
    const value = color.toUpperCase();
    const check = selectedColors.includes(value);

    if (check) {
      setSelectedColors(selectedColors.filter((item) => item !== value));
    } else {
      setSelectedColors([...selectedColors, value]);
    }
  };

  const toggleBrand = (brand) => {
    const value = brand.toUpperCase();
    const check = selectedBrand.includes(value);

    if (check) {
      setSelectedBrand(selectedBrand.filter((item) => item !== value));
    } else {
      setSelectedBrand([...selectedBrand, value]);
    }
  };

  const toggleSize = (size) => {
    const check = selectedSizes.includes(size);

    if (check) {
      setSelectedSizes(selectedSizes.filter((item) => item != size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  useEffect(() => {
    const url = new URLSearchParams();

    selectedColors.forEach((item) => url.append("color", item));
    selectedBrand.forEach((item) => url.append("brandId", item));
    selectedSizes.forEach((item) => url.append("size", item));

    navigate(pathname + "?" + url.toString());
    getSubData(url.toString());
  }, [selectedColors, selectedBrand, selectedSizes]);

  useEffect(() => {
    const getdata = async() => {
      const Brands = await getBrands()
      setBrandsFilter(Brands)
    }
    getdata()
  }, [])
  return (
    <section className={`w-full h-full wrapper mx-auto  ${flagFilter ? "translate-x-0" : "translate-x-[110%]"} lg:hidden bg-white fixed z-101 !top-0 bottom-0 left-0 right-0 duration-500 overflow-y-auto`}>
        <div className="w-full flex items-center justify-end py-5">
            <FaXmark onClick={() => setFlagFilter(false)} size={20} className="cursor-pointer" />
        </div>
      <div className="block lg:hidden !fixed w-full md:!sticky border-t border-[#0000001A] h-full z-20 lg:w-96 ">
                  <section className="w-full lg:h-[772px] overflow-y-auto custom-scrollbar">
                    <section>
                      <div
                        onClick={() => setFlagcolor((prev) => !prev)}
                        className="flex items-center justify-between py-4 cursor-pointer font-[Montserrat]"
                      >
                        <h2 className="text-sm font-bold">Color</h2>
                        <IoIosArrowUp
                          size={20}
                          className={`${flagcolor ? "rotate-0" : "rotate-180"}`}
                        />
                      </div>
                      <ul
                        className={`uppercase w-full overflow-y-auto custom-scrollbar2 ${
                          flagcolor ? "max-h-[288px] opacity-100" : "max-h-0 opacity-0"
                        }  duration-300`}
                      >
                        <li
                          onClick={() => toggleColor("red")}
                          className="py-2 flex items-center gap-2 cursor-pointer text-black"
                        >
                          <div className="rounded-full h-5 w-5 bg-red-500"></div>
                          <span>RED</span>
                        </li>
                        <li
                          onClick={() => toggleColor("green")}
                          className="py-2 flex items-center gap-2 cursor-pointer text-black"
                        >
                          <div className="rounded-full h-5 w-5 bg-green-700"></div>
                          <span>GREEN</span>
                        </li>
                        <li
                          onClick={() => toggleColor("blue")}
                          className="py-2 flex items-center gap-2 cursor-pointer text-black"
                        >
                          <div className="rounded-full h-5 w-5 bg-blue-700"></div>
                          <span>BLUE</span>
                        </li>
                        <li
                          onClick={() => toggleColor("yellow")}
                          className="py-2 flex items-center gap-2 cursor-pointer text-black"
                        >
                          <div className="rounded-full h-5 w-5 bg-yellow-300"></div>
                          <span>YELLOW</span>
                        </li>
                        <li
                          onClick={() => toggleColor("black")}
                          className="py-2 flex items-center gap-2 cursor-pointer text-black"
                        >
                          <div className="rounded-full h-5 w-5 bg-black"></div>
                          <span>BLACK</span>
                        </li>
                        <li
                          onClick={() => toggleColor("white")}
                          className="py-2 flex items-center gap-2 cursor-pointer text-black"
                        >
                          <div className="rounded-full h-5 w-5 bg-white border border-black"></div>
                          <span>WHITE</span>
                        </li>
                        <li
                          onClick={() => toggleColor("orange")}
                          className="py-2 flex items-center gap-2 cursor-pointer text-black"
                        >
                          <div className="rounded-full h-5 w-5 bg-orange-500"></div>
                          <span>ORANGE</span>
                        </li>
                        <li
                          onClick={() => toggleColor("purple")}
                          className="py-2 flex items-center gap-2 cursor-pointer text-black"
                        >
                          <div className="rounded-full h-5 w-5 bg-purple-600"></div>
                          <span>PURPLE</span>
                        </li>
                        <li
                          onClick={() => toggleColor("indigo")}
                          className="py-2 flex items-center gap-2 cursor-pointer text-black"
                        >
                          <div className="rounded-full h-5 w-5 bg-indigo-800"></div>
                          <span>INDIGO</span>
                        </li>
                        <li
                          onClick={() => toggleColor("violet")}
                          className="py-2 flex items-center gap-2 cursor-pointer text-black"
                        >
                          <div className="rounded-full h-5 w-5 bg-violet-400"></div>
                          <span>VIOLET</span>
                        </li>
                      </ul>
                    </section>
                    <section className="border-t border-[#0000001A]">
                      <div
                        onClick={() => setFlagbrands((prev) => !prev)}
                        className="flex items-center justify-between py-4 cursor-pointer font-[Montserrat]"
                      >
                        <h2 className="text-sm font-bold">Brands</h2>
                        <IoIosArrowUp
                          size={20}
                          className={`${flagbrands ? "rotate-0" : "rotate-180"}`}
                        />
                      </div>
                      <ul
                        className={`w-full duration-300 ${
                          flagbrands ? "max-h-[450px] opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        {brandsFilter?.map((brand, brandi) => <li key={brandi} className="py-2 flex items-center gap-2 cursor-pointer  text-black">
                          <input
                            type="checkbox"
                            name={brand.id}
                            checked={selectedBrand.includes(String(brand.id))} // Dizi içinde kontrol edin
                            onChange={() => toggleBrand(`${brand.id}`)}
                            id={brand.id}
                            className="w-[18px] h-[18px] font-bold"
                          />
                          <label htmlFor={brand.name}>
                            <h2 className="cursor-pointer">{brand.name}</h2>
                          </label>
                        </li>)}
                      </ul>
                    </section>
                    <section className="border-t border-[#0000001A]">
                      <div
                        onClick={() => setFlagdiscount((prev) => !prev)}
                        className="flex items-center justify-between py-4 cursor-pointer font-[Montserrat]"
                      >
                        <h2 className="text-sm font-bold">Discount</h2>
                        <IoIosArrowUp
                          size={20}
                          className={`${flagdiscount ? "rotate-0" : "rotate-180"}`}
                        />
                      </div>
                      <ul
                        className={`w-full duration-300 ${
                          flagdiscount
                            ? "max-h-[250px] opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <li className="py-2 flex items-center gap-2 cursor-pointer text-black">
                          <input
                            type="checkbox"
                            name="Dicount"
                            id="Dicount"
                            className="w-[18px] h-[18px] font-bold"
                          />
                          <label htmlFor="Dicount">
                            <h2 className="cursor-pointer">Dicount</h2>
                          </label>
                        </li>
                      </ul>
                    </section>
                    <section className="border-t border-b border-[#0000001A]">
                      <div
                        onClick={() => setFlagsize((prev) => !prev)}
                        className="flex items-center justify-between py-4 cursor-pointer font-[Montserrat]"
                      >
                        <h2 className="text-sm font-bold">Size</h2>
                        <IoIosArrowUp
                          size={20}
                          className={`${flagsize ? "rotate-0" : "rotate-180"}`}
                        />
                      </div>
                      <ul
                        className={`w-full duration-300 ${
                          flagsize ? "max-h-[250px] opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <li className="py-2 flex items-center gap-2 cursor-pointer text-black">
                          <input
                            type="checkbox"
                            name="S"
                            id="S"
                            checked={selectedSizes.includes("S")}
                            onChange={() => toggleSize("S")}
                            className="w-[18px] h-[18px] font-bold"
                          />
                          <label htmlFor="S">
                            <h2 className="cursor-pointer">S</h2>
                          </label>
                        </li>
                        <li className="py-2 flex items-center gap-2 cursor-pointer text-black">
                          <input
                            type="checkbox"
                            name="M"
                            checked={selectedSizes.includes("M")}
                            onChange={() => toggleSize("M")}
                            id="M"
                            className="w-[18px] h-[18px] font-bold"
                          />
                          <label htmlFor="M">
                            <h2 className="cursor-pointer">M</h2>
                          </label>
                        </li>
                        <li className="py-2 flex items-center gap-2 cursor-pointer text-black">
                          <input
                            type="checkbox"
                            name="L"
                            checked={selectedSizes.includes("L")}
                            onChange={() => toggleSize("L")}
                            id="L"
                            className="w-[18px] h-[18px] font-bold"
                          />
                          <label htmlFor="S">
                            <h2 className="cursor-pointer">L</h2>
                          </label>
                        </li>
                        <li className="py-2 flex items-center gap-2 cursor-pointer text-black">
                          <input
                            type="checkbox"
                            name="XL"
                            checked={selectedSizes.includes("XL")}
                            onChange={() => toggleSize("Xl")}
                            id="XL"
                            className="w-[18px] h-[18px] font-bold"
                          />
                          <label htmlFor="XL">
                            <h2 className="cursor-pointer">XL</h2>
                          </label>
                        </li>
                        <li className="py-2 flex items-center gap-2 cursor-pointer text-black">
                          <input
                            type="checkbox"
                            name="XXL"
                            id="XXL"
                            checked={selectedSizes.includes("XXL")}
                            onChange={() => toggleSize("XXL")}
                            className="w-[18px] h-[18px] font-bold"
                          />
                          <label htmlFor="XXL">
                            <h2 className="cursor-pointer">XXL</h2>
                          </label>
                        </li>
                      </ul>
                    </section>
                  </section>
                </div>
    </section>
  );
};

export default Filter;
