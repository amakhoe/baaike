"use client"
import T1 from '@/assets/images/baaike1.jpeg'
import T2 from '@/assets/images/roda_trs.jpeg'

import { useState } from 'react';
import { BsChevronCompactLeft, BsChevronCompactRight } from 'react-icons/bs';
import { RxDotFilled } from 'react-icons/rx';


const slides = [
{
  title: 'One',
  img: T1,
},
{
  title: 'Two',
  img: T2,
},
];
export const ProductShow = () => { 
  const [currentIndex, setCurrentIndex] = useState(0);
const prevSlide = () => {
  const isFirstSlide = currentIndex === 0;
  const newIndex = isFirstSlide ? slides.length -1 : currentIndex - 1;
  setCurrentIndex(newIndex);
}; 

const NextSlide = () => {
  const isLastSlide = currentIndex === slides.length -1;
  const newIndex = isLastSlide ?  0 : currentIndex  + 1;
  setCurrentIndex(newIndex)
};
  return (
   <div className='h-[100vh] w-full m-auto relative group'>
    <div className='bg-center bg-cover duration-500' style={{backgroundImage: `url(${slides[currentIndex].img})`}}>
    
      <div className="absolute top-0 left-0 w-full h-full opacity-65"/>
    </div>
    {/* Left Arrow */}
    <div className='absolute top-[50%] -translate-x-0 translate-y-[-50%] left-5 text-2xl rounded-full p-2
    group-hover:bg-black/20 text-white cursor-pointer'>
      <BsChevronCompactLeft size={30} onClick={prevSlide}/>
    </div>
      {/* Left Arrow */}
    <div className='absolute top-[50%] -translate-x-0 translate-y-[-50%] right-5 text-2xl rounded-full p-2
    group-hover:bg-black/20 text-white cursor-pointer'>
      <BsChevronCompactRight size={30} onClick={NextSlide}/>
    </div>
    <div className='flex justify-center py-2 top-4'>
      <RxDotFilled/>
    </div>
   </div>
  );
}




  
  
         