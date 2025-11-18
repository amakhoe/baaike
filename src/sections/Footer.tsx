"use client"

import { motion, useAnimate} from "framer-motion";
import { useEffect } from "react";
import SplitType from "split-type";
import { stagger } from "motion";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";


export const Footer = () => { 

  const [titleScope, titleAnimate] = useAnimate();

  useEffect(() => {
      new SplitType(titleScope.current, {
          types: "lines,words",
          tagName: "span",
      });
      titleAnimate(
          titleScope.current.querySelectorAll('.word'),
      {
          transform: 'translateY(0)',
      }, {
          duration: .5,
          delay: stagger(.2)
      })
  })
  return (
    <div className="bg-[#0F0F6D] pb-10 pt-10 ">
      <div className="relative">
        <div className="absolute h-full w-full bottom-0 left-1/2 -translate-x-1/2 bg-emerald-300/30
         [mask-image-gradient(50%_50%_at_bottom_center,black_transparent)] -z-10"/>
     <div className="container">
      <div className="section border-b border-white py-5">
          <div className="flex items-center gap-3">
            <div className="size-4 rounded-full bg-green-600 animate-pulse"></div>
            <span className="text-white">Estamos disponiveis para uma volta</span>
          </div>
          <div className="grid md:grid-cols-3 md:items-center">
            <div className="md:col-span-2">
          <motion.h2
      ref={titleScope}
      initial={{opacity: 0}}
      animate={{opacity: 1}}
                
      className="mt-6 text-4xl font-extralight text-white">Let’s redesign mobility! </motion.h2>
      </div>
      <div>
        <div className="flex flex-col gap-4 md:items-end mt-5 md:mt-0 text-white">
          <p className="text-xl font-bold tracking-wide">Contactos</p>
          <p>+258 86 407 0001</p>
          <p>hello@baaike.co</p>
        </div>
        </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:justify-between items-center gap-8">
      <p className="text-center text-white py-7">&copy; 2025 Baaike. Todos direitos reservados. Desenvolvido por 
         <a className="ml-1" href="vhonanitech.com">Vhonani Tech, Lda.</a></p>
      <nav className="flex flex-col md:flex-row items-center gap-8">
        <a href="https://www.instagram.com/baai.ke/" className="inline-flex items-center gap-1.5">
          <span className="font-semibold text-white hover:text-[#bd4d65]">
            <FaInstagram size={30} />
          </span>
        </a>
        <a href="https://www.facebook.com/baai.ke" className="inline-flex items-center gap-1.5 text-white">
          <span className="font-semibold hover:text-[#324ae5]">
            <FaFacebook size={30} />
          </span>
        </a>
        <a href="https://www.linkedin.com/company/baaike/" className="inline-flex items-center gap-1.5 text-white">
          <span className="font-semibold hover:text-[#4e88df]">
            <FaLinkedin size={30} />
          </span>
        </a>
      </nav>
      </div>
     </div>
     </div>
    </div>
  )
};
