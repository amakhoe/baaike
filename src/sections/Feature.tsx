import { FaLeaf, FaRecycle } from "react-icons/fa"
import { FaEarthAfrica, FaSheetPlastic } from "react-icons/fa6"

export const Features = () => { 
return (
    <section className="py-12 bg-gradient-to-b from-[#ffffff] to-[#d2dcff]">
        <div className ="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className ="mb-14 text-center">
                <h2 className ="text-[#0F0F6D] text-3xl md:text-4xl lg:text-5xl xl:text-6xl tracking-wider text-center font-medium title">
                    Revolutionary Features
                </h2>
            </div>
            <div className ="flex justify-center items-center gap-x-5 gap-y-8 lg:gap-y-0 flex-wrap md:flex-wrap lg:flex-nowrap lg:flex-row lg:justify-between lg:gap-x-8">
                <div className ="relative w-full text-center max-md:max-w-sm max-md:mx-auto group md:w-2/5 lg:w-1/4 flex gap-3 items-center border-r border-black">
                    <div className ="flex-col">
                        <div className ="stroke-[#0F0F6D] transition-all duration-500 group-hover:stroke-white">
                            <FaRecycle size={40} className="text-[#1b8ce9]"/>
                        </div>
                    </div>
                    <div className="flex-col ml-3">
                    <h4 className="text-xl font-bold text-gray-900  capitalize">
                        Envio com Cuidado
                    </h4>
                    <p className="text-sm font-normal text-gray-500">
                        Sustentável. Rastreável. Seguro.
                    </p>
                    </div>
                </div>
                <div className ="relative w-full text-center max-md:max-w-sm max-md:mx-auto group md:w-2/5 lg:w-1/4 flex gap-2 items-center border-r border-black">
                    <div className ="flex-col">
                        <div className ="stroke-[#0F0F6D] transition-all duration-500 group-hover:stroke-white">
                            <FaEarthAfrica size={50} className="text-[#1b8ce9]"/>
                        </div>
                    </div>
                    <div className="flex-col ml-3 items-start justify-end">
                    <h4 className="text-xl font-bold text-gray-900 mb-2 capitalize">
                        Artesanato vivo
                    </h4>
                    <p className="text-sm font-normal text-gray-500">
                        Sustentável. Rastreável. Seguro.
                    </p>
                    </div>
                </div>
              <div className ="relative w-full text-center max-md:max-w-sm max-md:mx-auto group md:w-2/5 lg:w-1/4 flex gap-3 items-center border-r border-black">
                    <div className ="flex-col">
                        <div className ="stroke-[#0F0F6D] transition-all duration-500 group-hover:stroke-white">
                            <FaLeaf size={50} className="text-[#1b8ce9]"/>
                        </div>
                    </div>
                    <div className="flex-col ml-3">
                    <h4 className="text-xl font-bold text-gray-900  capitalize">
                        Envio com Cuidado
                    </h4>
                    <p className="text-sm font-normal text-gray-500">
                        Sustentável. Rastreável. Seguro.
                    </p>
                    </div>
                </div>
                 <div className ="relative w-full text-center max-md:max-w-sm max-md:mx-auto group md:w-2/5 lg:w-1/4 flex gap-3 items-center ">
                    <div className ="flex-col">
                        <div className ="stroke-[#0F0F6D] transition-all duration-500 group-hover:stroke-white">
                            <FaSheetPlastic size={40} className="text-[#1b8ce9]"/>
                        </div>
                    </div>
                    <div className="flex-col ml-3">
                    <h4 className="text-xl font-bold text-gray-900  capitalize">
                        Envio com Cuidado
                    </h4>
                    <p className="text-sm font-normal text-gray-500">
                        Sustentável. Rastreável. Seguro.
                    </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
                                            
)
}

