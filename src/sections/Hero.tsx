"use client"

import Image from "next/image";
import T1 from '@/assets/images/roda_frente.jpeg'

export const Hero = () => { 

  return (
  
      <div className=" w-full h-screen">
        {/* overlay */}
        
         {/* background */}
         <Image alt="/" src={T1} className="w-full h-full object-cover  hover:bg-black transition-all duration-700 ease-in-out mx-auto"/>
         <div className="absolute top-0 left-0 w-full h-full bg-black opacity-70"></div>
         {/* background */}
         <div className="absolute z-[100] w-full h-full top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
          <div className="flex items-center justify-center flex-col w-full h-full">
            <div className="text-sm inline-flex border border-white px-3 py-2 rounded-lg tracking-tight text-white">Made in Mozambique </div>
            <div>
              <h1 className="text-white text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium text-center tracking-wide mt-2 title">More Than A <span className="bg-gradient-to-b from-white to-blue-600 text-transparent bg-clip-text">Baaike</span></h1>
              <p className="text-white text-xl mt-6 text-center tracking-tighter">Built influencers, for influencer, we bring your vision to life</p>
            </div>
          </div>
         </div>
        </div>
  );
}


