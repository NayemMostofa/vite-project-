import React from 'react'
import Button from './Button.jsx';
import PlayButton from '../assets/Link (2).png'
import Group from '../assets/Group 6.png'
import CountDown from './CountDown.jsx';
import Container from './Container.jsx';


const Banner = () => {
  return (
    
    <div className='bg-[url("./assets/Background3.png")] bg-center bg-no-repeat pb-37 pt-62.5 text-center w-full bg-cover'>
     <Container>
        <div className='flex justify-center items-center mb-[15.5px] mx-auto backdrop-blur-sm bg-[#ffffff00] rounded-xl w-60.5 h-[42.41px]'>
            <img src={Group} alt="" />
            <p className='text-3.5 font-semibold leading-[22.4px] text-white'>Ideas that spark change.</p>
        </div>

        <h1 className='text-[76px] text-white font-extrabold leading-[83.5px] tracking-[1.52px] '>Connecting Minds to Shape
        <span className='block'>Tomorrow's Big Ideas</span></h1>
        <p className='text-white leading-[25.5px] mt-3.5 mb-13'>Experience a powerful gathering of visionaries, creators, and industry experts united by one goal—<span className='block'>exchanging ideas that spark growth, innovation, and meaningful change.</span>
        </p>
        <div className='flex justify-center items-center gap-10'>
          <Button title="Explore Schedule"/>
          <div className='flex justify-center gap-5 items-center'>
              <img src={PlayButton} alt="" />
              <p className='text-white'>Watch Video</p>
          </div>
        </div>
        <p className='font-bold text-5 leading-5.5 text-white pt-15 pb-10'>Upcoming Speaker Reveal - Don't Miss Out</p>

        <CountDown/>
      </Container> 
    </div>
    
  )
}

export default Banner;