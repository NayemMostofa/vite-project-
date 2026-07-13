import React from 'react'
import SecHead from './SecHead'
import Container from './Container'
import  img5 from '../assets/Background (12).png'
import  img6 from '../assets/Background (13).png'
import  img7 from '../assets/Background (14).png'
import  img8 from '../assets/Background (15).png'
import img18 from '../assets/Item.png'



const Services = () => {
  return (
 
  <div className='bg-[url("./assets/services.png")] bg-center bg-no-repeat bg-cover '>
   <Container>    
          <div className='py-25 text-center'>
            <SecHead 
            title="Core Feature"
            heading="Core features that power our exceptional services"
            className="text-white text-center w-200.25 mx-auto"
            titlecss="justify-center"
            bgCss="bg-white"
          />
          </div>
<div className="flex justify-center gap-7.25  pb-15.5 ">
  <div className="h-105 w-86.5 bg-[#ffffff10] rounded-[20px] text-white hover:bg-[#734BDF] transition-colors duration-300">
    <img src={img5} alt="" className="pt-10 pl-[40px] pb-24.75" />
    <h2 className="text-5 font-bold leading-5.5  pb-3 pl-10">
      Event Planning Manage
    </h2>
    <p className="leading-[25.6px] pl-[40px] text-start">
      Deliver seamless virtual experience 
      <span className="block">with high-quality streaming and</span> 
      interactive tools.
    </p>
  </div>

  <div className="h-105 w-86.5 bg-[#ffffff10] rounded-[20px] text-white hover:bg-[#734BDF] transition-colors duration-300">
    <img src={img6} alt="" className="pt-10 pl-[40px] pb-24.75" />
    <h2 className="text-5 font-bold leading-5.5  pb-3 pl-10">
      Conference Coordination
    </h2>
    <p className="leading-[25.6px] pl-[40px] text-start">
      Deliver seamless virtual experience 
      <span className="block">with high-quality streaming and</span> 
      interactive tools.
    </p>
  </div>

  <div className="h-105 w-86.5 bg-[#ffffff10] rounded-[20px] text-white hover:bg-[#734BDF] transition-colors duration-300">
    <img src={img7} alt="" className="pt-10 pl-[40px] pb-24.75" />
    <h2 className="text-5 font-bold leading-5.5  pb-3 pl-10">
      Venue Booking & Setup
    </h2>
    <p className="leading-[25.6px] pl-[40px] text-start">
      Deliver seamless virtual experience 
      <span className="block">with high-quality streaming and</span> 
      interactive tools.
    </p>
  </div>

  <div className="h-105 w-86.5 bg-[#ffffff10] rounded-[20px] text-white hover:bg-[#734BDF] transition-colors duration-300">
    <img src={img8} alt="" className="pt-10 pl-[40px] pb-24.75" />
    <h2 className="text-5 font-bold leading-5.5  pb-3">
      Post-Event Analytics
    </h2>
    <p className="leading-[25.6px] pl-[40px] text-start">
      Deliver seamless virtual experience 
      <span className="block">with high-quality streaming and</span> 
      interactive tools.
    </p>
  </div>
         </div>


         <p className='text-white leading-[25-6px] text-center'>Join our team and help weave innovation, quality, and success together worldwide.</p>
        <div className='flex justify-center items-center gap-5 pt-10 text-white pb-25'>
          <h5 className='text-5 font-bold'>4.9/5</h5>
          <div>
            <img src={img18} alt="" />
          </div>
          <h5 className='text-5 font-bold'>Our 4200 Review</h5>
        </div>
    </Container>   
      </div>
    

      
  )
}

export default Services
