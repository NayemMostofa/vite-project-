import React, { useState } from 'react'
import img1 from '../assets/about.png'
import Container from './Container'
import SecHead from './SecHead'
import img2 from '../assets/heart.png'
import img3 from '../assets/shop.png'
import Button from './Button'
import img4 from '../assets/call.png'

const About = () => {
  const [active, setActive] = useState("mission") 

  return (
    <div className="py-25">
      <Container>
        <div className="flex justify-between">
       
          <div>
            <img src={img1} alt="About" />
          </div>

          
          <div>
            <SecHead 
              title="About Us"
              heading="Behind this event"
              
            />

            <p className="leading-[25.6px] text-[#737681] py-11 w-165.75">
              Discover the vision that drives this event—a commitment to bringing together innovators,
              <span className="block">
                leaders, and changemakers to share knowledge, spark inspiration, and create meaningful connections.
              </span>
            </p>
               
       
            <div className="flex gap-7 p-2.5 bg-[#F6F6F7] rounded-[10px]">
              <div  
                onClick={() => setActive("mission")} 
                className={`${active === "mission" ? "bg-white" : "bg-transparent"} font-bold leading-5 py-5 px-15 rounded-[10px] cursor-pointer`}>
                Our Mission
              </div>

              <div 
                onClick={() => setActive("vision")} 
                className={`${active === "vision" ? "bg-white" : "bg-transparent"} font-bold leading-5 py-5 px-15 rounded-[10px] cursor-pointer`}>
                Our Vision
              </div>

              <div 
                onClick={() => setActive("goal")} 
                className={`${active === "goal" ? "bg-white" : "bg-transparent"} font-bold leading-5 py-5 px-15 rounded-[10px] cursor-pointer`}>
                Our Goal
              </div>
            </div>

            
            {active === "mission" && (
              <p className='leading-[25.6px] text-[#737681] py-11 w-178.75 h-13'>
                Our mission is to empower communities, inspire collaboration, and drive impactful change.
              </p>
            )}

            {active === "vision" && (
              <p className='leading-[25.6px] text-[#737681] py-11 w-178.75 h-13'>
                Our vision is to build a global community where collaboration fuels innovation. 
                We aim to encourage fresh thinking, spark inspiring dialogues, and create a space.
              </p>
            )}

            {active === "goal" && (
              <p className='leading-[25.6px] text-[#737681] py-11 w-178.75 h-13'>
                Our goal is to create meaningful connections, foster leadership, and spark growth through innovation.
              </p>
            )}

            <div className='flex gap-[87.39px] pt-[59.55px]'>
              <div className='flex gap-3.75'>
                <img src={img2} alt="Heart" />
                <h3 className='text-5 font-bold text-[#161A2D] leading-5.5 w-56.75'>
                  Receive real-time event updates.
                </h3>
              </div>
              <div className='flex gap-3.75'>
                <img src={img3} alt="Shop" />
                <h3 className='text-5 font-bold text-[#161A2D] leading-5.5 w-56.75'>
                  Stay connected with our community.
                </h3>
              </div>
            </div>

            <div className='flex gap-[87.39px] pt-[59.55px]'>
              <Button title="Learn More About" />
              <div className='flex gap-3.75'>
                <img src={img4} alt="Call" />
                <div>
                  <h3 className='text-5 font-bold text-[#161A2D] leading-5.5 w-56.75'>Call Now!</h3>
                  <h4>01976309069</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default About
