import React from 'react'

const Header = () => {
  return (
    <div className='flex flex-row items-center justify-between w-full py-10'>
        <h1 className='text-5xl font-bold'>
            Sakuni Akela
        </h1>
        <div className='flex text-white gap-24 bg-black rounded-4xl px-28 py-3 items-center justify-between '>
            <div>Home</div>
            <div>About</div>
            <div>Portfolio</div>
            <div>Hobby</div>
            <div>Contact</div>
        </div>
        <div className='flex flex-row w-60 px-5 py-3 rounded-4xl justify-between text-shadow-gray-500 bg-transparent border-2 border-gray-300'>
            Search
        </div>
      
    </div>
  )
}

export default Header
