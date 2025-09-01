import React, { useState } from "react";
import { BsBox2 } from "react-icons/bs";
import { CiCreditCard1 } from "react-icons/ci";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { IoChevronDown, IoChevronUp } from "react-icons/io5";
import { TbTruckDelivery } from "react-icons/tb";
import { Link } from "react-router";

const Footer = () => {
  const [flag, setFlag] = useState(false)
  const [flag2, setFlag2] = useState(true)
  const [flag3, setFlag3] = useState(true)
  const [flag4, setFlag4] = useState(true)
  const [flag5, setFlag5] = useState(true)

  

  return (
    <footer className="wrapper mx-auto font-[Montserrat]">
      <section className="my-8 h-full">
        <h2 className="uppercase !mb-4 pl-2 text-sm">@tradiumbaku</h2>
        <div className="grid grid-cols-3 md:grid-cols-6  items-center gap-2">
          <img src="/assets/img/instagram-1.jpg" alt="instagram-1.jpg" />
          <img src="/assets/img/instagram-2.jpg" alt="instagram-2.jpg" />
          <img src="/assets/img/instagram-3.jpg" alt="instagram-3.jpg" />
          <img
            src="/assets/img/instagram-4.jpg"
            alt="instagram-4.jpg"
            className="hidden md:block"
          />
          <img
            src="/assets/img/instagram-5.jpg"
            alt="instagram-5.jpg"
            className="hidden md:block"
          />
          <img
            src="/assets/img/instagram-6.jpg"
            alt="instagram-6.jpg"
            className="hidden md:block"
          />
        </div>
      </section>
      <section className="bg-[#F7F7F2] py-8 flex items-center justify-center flex-col">
        <div className="max-w-[420px] p-4">
          <div className="py-4 text-center font-[Cormorant_Garamond]">
            <h2 className="text-3xl lg:text-[2.65em]">Join our newsletter</h2>
          </div>
          <div className="py-4 text-center">
            <span>
              By signing up to Tradium, you’ll be the first to hear about
              special offers, our new arrivals, new brands and fashion trends.
            </span>
          </div>
        </div>
        <div className="mt-4 mb-2 gap-2 !p-2 md:flex items-center justify-between md:w-[472px]">
          <input type="text" className="h-11 px-5 bg-white w-full md:!w-[90%] border border-[#0000001A]" placeholder="Enter your email addres" />
          <button className="bg-black my-4 md:my-0  text-white h-11 md:w-1/2 w-full rounded-md cursor-pointer hover:bg-white hover:text-black border border-black duration-200">
            <Link to="/">Subcribe</Link>
          </button>
        </div>
      </section>
      <section className="py-10 flex items-center flex-col gap-[10px] md:flex-row justify-between">
        <div className="py-4 px-5 border border-[#0000001A] flex items-center gap-4 w-full md:w-[31%] cursor-pointer">
          <CiCreditCard1 size={25} />
          <span className="text-sm md:text-base">Safe & Easy Payments</span>
        </div>
        <div className="py-4 px-5 border border-[#0000001A] flex items-center gap-4 w-full md:w-[31%] cursor-pointer">
          <TbTruckDelivery size={25} />
          <span className="text-sm md:text-base">Express delivery</span>
        </div>
        <div className="py-4 px-5 border border-[#0000001A] flex items-center gap-4 w-full md:w-[31%] cursor-pointer">
          <BsBox2 size={25} />
          <span className="text-sm md:text-base">Quick & easy returns</span>
        </div>
      </section>
      <section className="py-5 flex items-start flex-col md:flex-row justify-between w-full">
        <div className="!mb-4 md:mb-0 w-full cursor-pointer">
          <div>
            <div onClick={() => setFlag2(prev => !prev)} className="flex items-center justify-between">
              <h4 className="uppercase text-base">Tradium</h4>
              <span className="md:hidden">
                {flag2 ? <IoChevronDown /> : <IoChevronUp /> }
              </span>
            </div>
            <ul className={`mt-2 ${flag2 ? "hidden" : "block"} font-[Montserrat] md:flex flex-col`}>
              <li className="py-2">About Us</li>
              <li className="py-2">Store Information</li>
            </ul>
          </div>
        </div>
        <div className="!mb-4 md:mb-0 w-full cursor-pointer">
          <div>
            <div onClick={() => setFlag3(prev => !prev)} className="flex items-center justify-between">
              <h4 className="uppercase text-base">Costumer Service</h4>
              <span className="md:hidden">
                {flag3 ? <IoChevronDown /> : <IoChevronUp /> }
              </span>
            </div>
            <ul className={`mt-2 ${flag3 ? "hidden" : "block"} font-[Montserrat] md:flex flex-col`}>
              <li className="py-2">Gift Cards</li>
              <li className="py-2">Loyalty Program</li>
              <li className="py-2">FAQ</li>
              <li className="py-2">Contact Us</li>
            </ul>
          </div>
        </div>
        <div className="!mb-4 md:mb-0 w-full cursor-pointer">
          <div>
            <div onClick={() => setFlag4(prev => !prev)} className="flex items-center justify-between">
              <h4 className="uppercase text-base">Online Shopping</h4>
              <span className="md:hidden">
                {flag4 ? <IoChevronDown /> : <IoChevronUp /> }
              </span>
            </div>
            <ul className={`mt-2 ${flag4 ? "hidden" : "block"} font-[Montserrat] md:flex flex-col`}>
              <li className="py-2">Delivery Terms</li>
              <li className="py-2">Return And Exchange</li>
              <li className="py-2">Payment Methods</li>
            </ul>
          </div>
        </div>
        <div className="!mb-4 md:mb-0 w-full cursor-pointer">
          <div>
            <div onClick={() => setFlag5(prev => !prev)} className="flex items-center justify-between">
              <h4 className="uppercase text-base">Store Contact</h4>
              <span className="md:hidden">
                {flag5 ? <IoChevronDown /> : <IoChevronUp /> }
              </span>
            </div>
            <ul className={`mt-2 ${flag5 ? "hidden" : "block"} font-[Montserrat] te md:flex flex-col`}>
              <li className="py-2">+994 51 225 96 96</li>
              <li className="py-2">51, 153 Neftchiler Avenue</li>
            </ul>
          </div>
        </div>
        <div className="!mb-4 md:mb-0 w-full cursor-pointer">
          <div>
            <div className="flex items-center justify-between">
              <h4 className="uppercase text-base">Social Media</h4>
            </div>
            <div className="flex items-center gap-2">
              <div className="mt-2">
                <a href="https://www.facebook.com/EmporiumBaku/" target="_blank">
                  <span className="w-10 h-10 bg-white text-black flex items-center justify-center rounded-full border border-black cursor-pointer hover:bg-black hover:text-white duration-300">
                    <FaFacebookF size={22} />
                  </span>
                </a>
              </div>
              <div className="mt-2">
                <a href="https://www.instagram.com/emporiumbaku/" target="_blank">
                  <span className="w-10 h-10 bg-white text-black flex items-center justify-center rounded-full border border-black cursor-pointer hover:bg-black hover:text-white duration-300">
                    <FaInstagram size={22} />
                  </span>
                </a>
              </div>
              <div className="mt-2">
                <a href="https://api.whatsapp.com/send?phone=994512259696" target="_blank">
                  <span className="w-10 h-10 bg-white text-black flex items-center justify-center rounded-full border border-black cursor-pointer hover:bg-black hover:text-white duration-300">
                    <FaWhatsapp size={22} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div>&copy; Copyright 2024 Tradium.</div>
      </section>
    </footer>
  );
};

export default Footer;
