import React from 'react'
import SecHead from './SecHead'
import img1 from '../assets/Figure 8.png'
import img2 from '../assets/Figure 9.png'
import img3 from '../assets/Figure 10.png'
import img4 from '../assets/Figure 8.11png'

const Testimonials = () => {
  return (
    <div className="bg-[#161A2D] bg-[url('./assets/bg.png')] bg-cover bg-center bg-no-repeat py-25">
      <SecHead
        
            title="Testimonials"
            heading="What our customers say about their experience"
            className="text-white text-center w-187.25 mx-auto"
            titlecss="justify-center"
            bgCss="bg-white"
          />
        
            <div className=" group duration-200  hover:bg-primary shrink-0  p-10 w-86.5 h-105 rounded-[20px] bg-[#ffffff13] ">
            <div className=" relative w-full h-10.5 rounded-full ">
              <div className=" absolute  ">
                <img className="w-full h-full" src={img1} alt="" />
              </div>
              <div className=" absolute left-8 ">
                <img className="w-full h-full" src={img2} alt="" />
              </div>
              <div className=" absolute left-16 ">
                <img className="w-full h-full" src={img3} alt="" />
              </div>
              <div className=" absolute left-24  ">
                <img className="w-full h-full" src={img4} alt="" />
              </div>
            </div>
             </div>
            
         
      
    </div>
  )
}

export default Testimonials
