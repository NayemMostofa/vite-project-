import React, { useState } from 'react'
import SecHead from './SecHead'
import Container from './Container'
import bgImg from '../assets/Background.jpg'
import img13 from '../assets/Figure.png'
import img14 from '../assets/Border.png'
import img15 from '../assets/Figure 1.png'
import img16 from '../assets/Figure 2.png'
import img17 from '../assets/Figure 3.png'

const Event = () => {
  const [active, setActive] = useState("Day 01")

  return (
    
    <div className='bg-[url("./assets/Background.jpg")] bg-center bg-no-repeat bg-cover'>
      <Container>
        <div className='py-25 text-center'>
          <SecHead
            title="Our Event Schedule"
            heading="Explore the complete schedule for our event"
            className="text-white text-center w-187.25 mx-auto"
            titlecss="justify-center"
            bgCss="bg-white"
          />
        </div>

        <div className='flex gap-7.25 justify-center items-center p-2.5 bg-[#ffffff10] w-125.25 mx-auto rounded-full'>
          <div
            onClick={() => setActive("Day 01")}
            className={`${active === "Day 01" ? "bg-white text-black" : "bg-transparent text-white"} font-bold leading-5 py-4.25 px-9.25 rounded-full text-xl cursor-pointer`}>
            Day 01
          </div>

          <div
            onClick={() => setActive("Day 02")}
            className={`${active === "Day 02" ? "bg-white text-black" : "bg-transparent text-white"} font-bold leading-5 py-4.25 px-9.25 rounded-full text-xl cursor-pointer`}>
            Day 02
          </div>

          <div
            onClick={() => setActive("Day 03")}
            className={`${active === "Day 03" ? "bg-white text-black" : "bg-transparent text-white"} font-bold leading-5 py-4.25 px-9.25 rounded-full text-xl cursor-pointer`}>
            Day 03
          </div>
        </div>
<div className='pb-25'>
  
        {active === "Day 01" && (
        <div>
            <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img13} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>9:00 AM - 5:30 PM</h3>
                <h3 className='leading-[25.6px]'>22 March 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Professional Skills Development Workshop</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>

           <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img15} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>10:00 AM - 4:00 PM</h3>
                <h3 className='leading-[25.6px]'>205 May 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Leadership & Growth Conference</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>

           <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img16} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>8:30 AM - 6:00 PM</h3>
                <h3 className='leading-[25.6px]'>20 June 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Leadership & Growth Conference</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>

           <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img17} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>11:00 AM - 3:00 PM</h3>
                <h3 className='leading-[25.6px]'>10 April 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Annual Innovation Summit 2025</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>
        </div>
        )}

        {active === "Day 02" && (
          <div>
            <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img13} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>9:00 AM - 5:30 PM</h3>
                <h3 className='leading-[25.6px]'>22 March 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Professional Skills Development Workshop</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>

           <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img15} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>10:00 AM - 4:00 PM</h3>
                <h3 className='leading-[25.6px]'>205 May 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Leadership & Growth Conference</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>

           <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img16} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>8:30 AM - 6:00 PM</h3>
                <h3 className='leading-[25.6px]'>20 June 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Leadership & Growth Conference</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>

           <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img17} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>11:00 AM - 3:00 PM</h3>
                <h3 className='leading-[25.6px]'>10 April 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Annual Innovation Summit 2025</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>
        </div>
        )}

        {active === "Day 03" && (
           <div>
            <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img13} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>9:00 AM - 5:30 PM</h3>
                <h3 className='leading-[25.6px]'>22 March 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Professional Skills Development Workshop</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>

           <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img15} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>10:00 AM - 4:00 PM</h3>
                <h3 className='leading-[25.6px]'>205 May 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Leadership & Growth Conference</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>

           <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img16} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>8:30 AM - 6:00 PM</h3>
                <h3 className='leading-[25.6px]'>20 June 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Leadership & Growth Conference</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>

           <div className='flex justify-center items-center gap-17.5 text-white pt-20'>
            <div className='flex gap-7.25 items-center'>
              <img src={img17} alt="" />
              <div className='text-white'>
                <h3 className='text-5 font-bold leading-5.5'>11:00 AM - 3:00 PM</h3>
                <h3 className='leading-[25.6px]'>10 April 2025</h3>
              </div>
            </div>
            <div>
              <h2 className='text-5 font-bold leading-5.5'>Annual Innovation Summit 2025</h2>
              <p className='leading-[25.6px]'>Unlock your potential and elevate your career with our Professional Skills
                <span className='block'>Development designed students, working professionals.</span>
              </p>
            </div>
            <div className='flex items-center gap-[2px]'>
              <img src={img14} alt="" />
              <p className='leading-[25.5px]'>Street, Block 12
                <span className='block'>Sector 4, Ipsum City</span>
              </p>
            </div>
          </div>
        </div>
        )}
</div>
   </Container>   
    </div>
    
  )
}

export default Event