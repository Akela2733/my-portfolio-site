import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <div className='relative flex flex-col md:flex-row gap-12 justify-center items-center w-full px-8 md:px-16 lg:px-24 py-16'> 
    
      {/* Left side - Text content */}
      <div className=' flex flex-col gap-6'>
        <h1 className='text-7xl md:text-8xl lg:text-9xl font-bold text-gray-900 dark:text-black leading-none'>
          Sakuni Akela
        </h1>
        <h2 className='text-lg md:text-xl text-gray-600 dark:text-gray-400 uppercase tracking-wide'>
          Software Engineer | Fullstack Developer
        </h2>
        <p className='text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-md'>
          With impeccable experience from concept to layout, I bring your ideas to life with clean code.
        </p>
        <a className="fancy" href="#">
          <span className="top-key"></span>
          <span className="text">Learn more</span>
          <span className="bottom-key-1"></span>
          <span className="bottom-key-2"></span>
        </a>
      </div>
        
      {/* Right side - Profile image */}
      <div className='relative'>
        <div className='w-[600px] h-[600px] justify-center md:w-[600px] md:h-[700px]  rounded-3xl overflow-hidden '>
          <img 
            src="/profile.png" 
            alt="Sakuni Akela" 
            className='w-full h-full object-contain'
          />
        </div>
        {/* Decorative background shapes */}
        <div className='absolute -z-10 top-10 -right-10 w-72 h-72 bg-purple-200 dark:bg-purple-900/30 rounded-full blur-3xl'></div>
        <div className='absolute -z-10 -bottom-10 -left-10 w-72 h-72 bg-pink-200 dark:bg-pink-900/30 rounded-full blur-3xl'></div>
      </div>

      {/* CV Button - Bottom Left with fancy design */}
      <div className='absolute bottom-8 left-8'>
        <a className="fancy" href="#">
          <span className="top-key"></span>
          <span className="text">CV</span>
          <span className="bottom-key-1"></span>
          <span className="bottom-key-2"></span>
        </a>
      </div>
    </div>
  )
}

export default Hero
