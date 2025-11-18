import T1 from '@/assets/images/WhatsApp Image 2025-10-09 at 9.40.32 AM.jpeg'
import Image from 'next/image';
export const BP2 = () => { 

  
   return (   
    <div className=" h-56 overflow-hidden rounded-lg md:h-96 relative w-full">       
            <Image src={T1} className="absolute block max-w-full h-auto -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt=""/>
             <div className='absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'>
              <h1 className="text-white text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium text-center tracking-wide mt-2 title">Cuidar e continuar o processo <span className="bg-gradient-to-b from-white to-blue-600 text-transparent bg-clip-text">Baaike</span></h1>
            </div>
    </div>
    

  );
}
