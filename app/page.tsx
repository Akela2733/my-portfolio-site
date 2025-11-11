import Image from "next/image";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import About from "./Components/About";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img 
          src="/Off-white-background-image.jpg" 
          alt="Background" 
          className='w-full h-full object-cover'
        />
      </div>
      
      {/* Content */}
      <div className="mx-20 ">
        <Header/>
        <Hero/>
        <About/>
      </div>
    </div>
  );
}
