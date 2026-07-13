import React from 'react'
import Overly from '../assets/Overlay.png'
import button from '../assets/Button.png'
import logo from '../assets/logo.png';
import Container from './Container'
import Item from '../assets/Item1.png'
import Item1 from "../assets/Item 2.png"
import Item2 from '../assets/Item 3.png'

const Footer = () => {
  return (
    <div className='bg-[url("/src/assets/Footer.png")] bg-center bg-no-repeat bg-cover h-[831.56px]'>
      <Container>
        <div className='flex items-center gap-88  pt-[107.79px] '>
          <div>
            <h1 className='text-white text-[48px] font-semibold leading-[52.8px] tracking-[-0.96px]'>Join our newsletter for event <span className='block'>important announcement</span></h1>
          </div>
          <div className='flex flex-col gap-[22.6px]'>
            <div className='flex gap-3.75 items-center'>
            <img src={Overly} alt="" />
            <p className='leading-[25.6px] text-white'>Stay informed with instant updates delivered straight to <span className='block'>your inbox.</span></p>
          </div>
          <div className='h-15 w-120 bg-[#ffffff10] rounded-[20px]'>
            <img src={button} className='float-right py-2.5 pr-2.5' alt="" />
          </div>
          </div>
        </div>
        <div className='pt-40 flex gap-92.5 '>
          <div>
            <img src={logo} alt="" />
            <p className='pt-[31.72px] pb-[42.6px] leading-[25.6px] text-white'>Experience a world-class conference design<span className='block'>to inspire innovation, empower professionals,</span>and connect leaders from around the globe.</p>
            <div className='flex gap-3.75 pb-15'>
              <img src={Item} alt="" />
              <img src={Item} alt="" />
              <img src={Item1} alt="" />
              <img src={Item2} alt="" />
            </div>
            </div>
         <div className='flex gap-22.5'>
           <div>
            <h1 className='text-5 font-bold leading-5.5 text-white pb-7.5'>Schedules</h1>
            <ul className='text-white leading-6 '>
              <li>Event Management</li>
              <li className='pt-4.5'>Live Streaming</li>
              <li className='pt-4.5'>Virtual Event Setup</li>
              <li className='pt-4.5'>Keynote Sessions</li>
              <li className='pt-4.5'>Networking Programs</li>
            </ul>
          </div>
          <div>
            <h1 className='text-5 font-bold leading-5.5 text-white pb-7.5'>Quick Links</h1>
            <ul className='text-white leading-6 '>
              <li>Home</li>
              <li className='pt-4.5'>About Us</li>
              <li className='pt-4.5'>Speakers</li>
              <li className='pt-4.5'>Events</li>
              <li className='pt-4.5'>Contact Us</li>
            </ul>
          </div>
          <div>
            <h1 className='text-5 font-bold leading-5.5 text-white pb-7.5'>Get In Touch</h1>
            <ul className='text-white leading-6 '>
              <li>01976309069</li>
              <li className='pt-4.5'>mdnayemmostofa9650@gmail.com</li>
             
              <li className='pt-13.75'>45/2 Central Business Innovation <span className='block'>Near International Trade Tower</span></li>
            </ul>
          </div>
         </div>
        </div>
        <p className='leading-25.6 text-white text-center pt-15.75'>Copyright © 2025 All Rights Reserved.</p>
      </Container>
    </div>
  )
}

export default Footer
