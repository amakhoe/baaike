import { About } from "@/sections/About";
import { Footer } from "@/sections/Footer";



import { Hero } from "@/sections/Hero";
import { Projects } from "@/sections/Projects";
import { Slide } from "@/sections/Slide/Index";
import { NavBar } from "@/sections/NavBar";
import { Follow } from "@/sections/Follow";

import { Features } from "@/sections/Feature";
import Gallery from "@/sections/Testimonials";
import { BP2 } from "@/sections/p2";
export default function Home() {
  return (
    <div>
      <NavBar/>
        <Hero/>
        <Gallery/>
        <Features/>
        <BP2/>
        <Slide/>
        <Projects/>
        <Follow/>
        <About />
      <Footer/>
    </div>
  )
}
