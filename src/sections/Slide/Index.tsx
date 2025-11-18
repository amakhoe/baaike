"use client"


import { IndexSlides } from "./Slide";

export const Slide = () => { 
  return (
     <div className="pt-20 pb-20" id="history">
        {/*Section Heading */}
        <div className="container">
        <div className="flex flex-col justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-center tracking-tighter text-[#0F0F6D]">O Processo De Crescimento da Baaike</h2>
            <p className=" text-gray-600 py-2 text-lg md:text-xl max-w-2xl mx-auto tracking-tight text-center mt-5"> from small to large enterprise our ai</p>
        </div>
        </div>
        <div className="mt-14 w-[80%] mx-auto">
            <IndexSlides/>
        </div>
     </div>
  )
};
