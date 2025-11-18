"use client"
import Image from "next/image";
import Carousel from "react-multi-carousel";
import a1 from '@/assets/images/roda_frente.jpeg'
import a2 from '@/assets/images/WhatsApp Image 2025-10-09 at 9.40.32 AM (4).jpeg'
import a3 from '@/assets/images/WhatsApp Image 2025-10-09 at 9.40.32 AM.jpeg'
import a4 from '@/assets/images/roda_trs.jpeg'
import 'react-multi-carousel/lib/styles.css'; 
const responsive = {
   desktop: {
      breakpoint: {max: 3000, min: 1324},
      items: 5,
      slidesToSlide: 1,
   },
    tablet: {
      breakpoint: {max: 1324, min: 764},
      items: 2,
      slidesToSlide: 1,
   },
    mobile: {
      breakpoint: {max: 764, min: 0},
      items: 1,
      slidesToSlide: 1,
   },
}

export const Destination = [
    {
        id: 1,
        image: a1,
        country: "Maputo Forward",
        desc: "evento de apreciacao"
    },
     {
        id: 2,
        image: a2,
        country: "Maputo Forward",
        desc: "evento de apreciacao"
    },
     {
        id: 3,
        image: a3,
        country: "Maputo Forward",
        desc: "evento de apreciacao"
    },
     {
        id: 4,
        image: a4,
        country: "Maputo Forward",
        desc: "evento de apreciacao"
    },
       {
        id: 5,
        image: a4,
        country: "Maputo Forward",
        desc: "evento de apreciacao"
    },
       {
        id: 6,
        image: a4,
        country: "Maputo Forward",
        desc: "evento de apreciacao"
    },
       {
        id: 7,
        image: a4,
        country: "Maputo Forward",
        desc: "evento de apreciacao"
    },
];
export const IndexSlides = () => { 
  return (
    <Carousel 
               responsive={responsive}
               infinite={true}
               autoPlay={true}
               autoPlaySpeed={5000}
               keyBoardControl={true}>
                 {Destination.map((index)=> { 
                      return (
                          <div key={index.id} className="m-3">
                              <div className="relative h-[500px] rounded overflow-hidden group">
                                  {/*Overlay */}
                                  <div className="absolute inset-0 bg-black opacity-25 rounded-lg"></div>
                                  {/*Image */}
                                  <Image 
                                  src={index.image}
                                  alt={index.country}
                                  width={500}
                                  height={500}
                                  className="h-full w-full object-cover rounded-lg transition-transform duration-700 group-hover:scale-110"
                                  />
                                  <div className="absolute inset-x-0 h-[30%] top-0 left-0 w-full bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-65 transition-opacity duration-700 z-0"/>
                                  <div className="absolute p-4 bottom-0 left-0 z-10 flex justify-between items-center w-full px-4 py-3 translate-y-full
                                  group-hover:translate-y-0 transition-transform duration-700">
                                    <p className="text-2xl text-white font-bold">{index.country}</p>
                                     <h1 className="text-xl  text-white font-medium">{index.desc}</h1>
                                    </div>
                              </div>
                              
                          </div>
                      )
                  })}
               </Carousel>
  )
};
