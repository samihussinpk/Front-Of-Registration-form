import React from 'react'
import css from "../assets/pictures/CSS.jpg"
import js from "../assets/pictures/javascript.png"
import next from "../assets/pictures/next.png"
import java from "../assets/pictures/java.jpg"
import python from "../assets/pictures/python.jpg"
import ai from "../assets/pictures/AI.jpg"

const Home = () => {
  return (
    <div>
      <h1 className='text-4xl text-center font-bold '>Home</h1>
              <h1 className='text-3xl text-center font-bold text-cyan-600 pt-6'>Books</h1>
      <div className='grid grid-cols-3 gap-10 p-10'>
        <div className='flex justify-center'><img src={css} alt="css book" className='w-[70%]'/></div>
        <div  className='flex justify-center'><img src={js} alt="js book" className='w-[75%]' /></div>
        <div  className='flex justify-center'><img src={next} alt="next.js book" className='w-[72%]' /></div>
        <div  className='flex justify-center'><img src={java} alt="java book" className='w-[72%]' /></div>
        <div  className='flex justify-center'><img src={python} alt="python book" className='w-[72%]' /></div>
        <div  className='flex justify-center'><img src={ai} alt="AI book" className='w-[72%]' /></div>
      </div>
    </div>
  )
}

export default Home
