"use client"

import { motion, useAnimate } from "framer-motion";
import { useEffect } from "react";
import SplitType from "split-type";

import { stagger } from "motion";

const texto = 'Edições limitadas, processos inéditos e histórias novas — diretamente para o seu email, no tempo certo. ';
export const About = () => { 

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
    <div className="py-20 md:py-24 ">
        <div className="container">
            <div className="items-center justify-center  flex flex-col">
                <p className="mb-3 text-2xl">Which Baaike is right for you?</p>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-8xl  mx-auto tracking-wider text-center mb-3 title text-[#0F0F6D]">Esteja Onde Começa!</h2>
                        <motion.p 
                ref={titleScope}
                initial={{opacity: 0}}
                animate={{opacity: 1}} 
                className="text-center font-light mx-auto max-w-fit text-gray-600">
                    {texto}
                </motion.p>
            <button  className="bg-black hover:bg-slate-800  rounded-full px-4 py-4 text-white  mt-8 text-center">Explore The new season</button>
        </div>
    </div>
</div>
    )
};
