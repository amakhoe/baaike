"use client"

import { FaFacebook,  FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import grain from "@/assets/images/1763161748293.jpg"


export const Follow = () => { 

  
    return (
<div className="bg-[#0F0F6D] py-20 relative z-0">
  <div className="absolute inset-0 -z-30 opacity-10" style={{
    backgroundImage: `url(${grain.src})`,
  }}/>
      <div className="container">
      <div className="items-center justify-center  flex flex-col">
        <h1 className="text-white text-3xl md:text-4xl lg:text-5xl tracking-wider font-light text-center title">Baaike esta online!</h1>
        </div>
        <div className="items-center justify-center mt-10 ">
          <div className="items-center justify-center flex gap-12  flex-none">
        <FaFacebook size={40} className="text-white hover:text-blue-400 transition-all duration-500 cursor-pointer"/>
        <FaInstagram size={40} className="text-white hover:text-blue-400 transition-all duration-700 ease-in-out cursor-pointer"/>
        <FaTwitter size={40} className="text-white ml-3 hover:text-blue-400 transition-all duration-700 ease-in-out cursor-pointer"/>
        <FaLinkedinIn size={40} className="text-white hover:text-blue-400 transition-all duration-700 ease-in-out cursor-pointer"/>
                  
              
          </div>
        </div>
      </div>  
    </div>    )
};
