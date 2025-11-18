"use client";
import { useEffect, useRef, useState } from "react";
import { AnimationPlaybackControls, motion, useAnimate } from "framer-motion";
import { GiEcology } from "react-icons/gi";

/* eslint-disable-next-line @typescript-eslint/no-unused-vars */
const projects = [
  {
    icon: <GiEcology />,
    name: "Ride the Change",
    desc: "Every recycled bike moves us toward a cleaner future. 🚴‍♀️",
  },
  {
    icon: <GiEcology />,
    name: "Turn Rust into Trust",
    desc: "Sustainable cycling starts with recycling.",
  },
  {
    icon: <GiEcology />,
    name: "co-Friendly Ride",
    desc: "Recycling bikes keeps our cities cleaner.",
  },
  {
    icon: <GiEcology />,
    name: "Reduce Waste, Reuse Wheels",
    desc: "Keep metal and rubber rolling, not rotting.",
  },
  {
    icon: <GiEcology />,
    name: "Cut Carbon, Not Fun",
    desc: "Recycled bikes mean less production pollution.",
  },
  {
    icon: <GiEcology />,
    desc: "Help Your Community",
    name: "Donated bikes can change lives.",
  },
  {
    icon: <GiEcology />,
    name: "Save Money, Ride Smart",
    desc: "Refurbished bikes cost less and work great.",
  },
 
  {
    icon: <GiEcology />,
    name: "Give Old Bikes New Life",
    desc: "What’s junk to you can be joy to someone else.",
  },
  {
    icon: <GiEcology />,
    name: "Save the Planet",
    desc: "Fewer bikes in landfills, more green on Earth",
  },
];

export const Projects = () => { 

  const [isHovered, setIsHovered] = useState(false);
  const animation = useRef<AnimationPlaybackControls>();
  const [scope, animate] = useAnimate();

  useEffect(() => {
      animation.current = animate(
        scope.current,
        {x: "-50%"},
        {duration: 30, ease: "linear", repeat: Infinity}
      );
  }, [animate]);

  useEffect(() => {
      if(animation.current) {
        if(isHovered) {
          animation.current.speed = 0.5;
        } else {
          animation.current.speed = 2;
        }
      }
  }, [isHovered]);
  return (
    <div className="bg-white py-16">
      <div className="container">
      <div className="items-center justify-center  flex flex-col">
        <h1 className="text-[#0F0F6D] text-3xl md:text-4xl lg:text-5xl tracking-wider text-center font-medium title">Why Baaike?</h1>
        <p className="text-[#0F0F6D] py-2 text-center text-lg md:text-xl max-w-2xl mx-auto tracking-tight">Baaike, agrega valores muito fortes</p>
        </div>
        <div className="overflow-hidden mt-10 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
          <motion.div className="flex gap-5 pr-5 flex-none"
          ref={scope}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}>
              {projects.map((project) => (
                <div className="border border-[#212A27] hover:border-[#9D988F] p-6 md:p-10 rounded-xl bg-[linear-gradient(to_bottom_left,#42463e,#212a27),black] max-w-xs md:max-w-md flex-none cursor-pointer" key={project.name}>
                  <div className="tracking-tight text-gray-600 text-2xl md:text-3xl">{project.name}</div>
                  <div className="flex items-center gap-3 mt-5">
                    <div className="">
                      <div className="text-sm text-gray-600">{project.desc}</div>
                      </div>
                    </div>
                  </div>
              ))}
          </motion.div>
        </div>
      </div>  
    </div>
  )
};


 