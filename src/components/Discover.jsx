import React from 'react'
import SecHead from './SecHead'
import photo from '../assets/Background (16).png'
import right from '../assets/Symbol.png'
import Button from './Button'
import photo1 from '../assets/Background (17).png'
import photo2 from '../assets/Background (18).png'
import photo3 from '../assets/Background (19).png'

const Discover = () => {
  return (
    <div>
      <div className=' pt-25 '>
          <SecHead
            title="Pricing Plan"
            heading="Discover our flexible pricing plans for attendees "
            className="text-[#161A2D] text-center w-184 mx-auto"
            titlecss="justify-center"
                     
          />
        </div>
   
       <div className='flex justify-center gap-7.25 pt-20 pb-20'>
        
        <div className="h-168.75 w-117.75 bg-[#F6F6F7] rounded-[20px]">
        <div className='flex gap-5 items-center pt-10 pl-10'>
          <img src={photo} alt="" />
          <div>
            <h3 className='text-5 font-bold leading-5.5'>Basic Package</h3>
            <p className='leading-[25.6px]'>Perfect for first-time attendees</p>
          </div>
        </div>
         <div className='flex items-center gap-2.5 pt-9.25 pl-10 pb-[25.79px]'>
        <h2 className='text-[48px] font-bold leading-13'>$49</h2>
        <h4 className=' leading-5.25'> /One-Time</h4>
      </div>
     <div className='px-2.5 pb-2.5'>
       <div className='w-112.75 h-112.5 bg-[#ffff] rounded-[10px] pt-10 pl-10'>
        <h2 className='text-[20px] font-bold leading-5.5 pb-3'>What's Included:</h2>
        <p className='leading-[25.6px] pb-21'>It could relate to a subscription</p>
        <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Entry to all standard sessions</h1>
        </div>
         <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Reserved seating in select session</h1>
        </div>
         <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Meet & greet with speakers</h1>
        </div>
         <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Premium networking lounge</h1>
        </div>

        <Button 
        title="Get Standard Pass"
        btnCss="py-[15px] px-[112px]"
         />

        <div>
        </div>
      </div>
     </div>
      </div>
     
       <div className="h-168.75 w-117.75 bg-[#F6F6F7] rounded-[20px] ">
        <div className='flex gap-5 items-center pt-10 pl-10'>
          <img src={photo1} alt="" />
          <div>
            <h3 className='text-5 font-bold leading-5.5'>Standard Pass</h3>
            <p className='leading-[25.6px]'>Perfect for first-time attend</p>
          </div>
        </div>
         <div className='flex items-center gap-2.5 pt-9.25 pl-10 pb-[25.79px]'>
        <h2 className='text-[48px] font-bold leading-13'>$59</h2>
        <h4 className=' leading-5.25'> /One-Time</h4>
      </div>
      <div className='px-2.5 pb-2.5'>
        <div className='w-112.75 h-112.5 bg-[#ffff] rounded-[10px] pt-10 pl-10'>
        <h2 className='text-[20px] font-bold leading-5.5 pb-3'>What's Included:</h2>
        <p className='leading-[25.6px] pb-21'>It could relate to a subscription</p>
        <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Entry to all standard sessions</h1>
        </div>
         <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Reserved seating in select session</h1>
        </div>
         <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Meet & greet with speakers</h1>
        </div>
         <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Premium networking lounge</h1>
        </div>

        <Button 
        title="Get Standard Pass"
        btnCss="py-[15px] px-[112px]"
         />

        <div>
        </div>
      </div>
      </div>
      </div>
     
       <div className="h-168.75 w-117.75 bg-[#F6F6F7] rounded-[20px]">
        <div className='flex gap-5 items-center pt-10 pl-10'>
          <img src={photo2} alt="" />
          <div>
            <h3 className='text-5 font-bold leading-5.5'>Premium Pass</h3>
            <p className='leading-[25.6px]'>Perfect for first-time attendees</p>
          </div>
        </div>
         <div className='flex items-center gap-2.5 pt-9.25 pl-10 pb-[25.79px]'>
        <h2 className='text-[48px] font-bold leading-13'>$69</h2>
        <h4 className=' leading-5.25'> /One-Time</h4>
      </div>
      <div className='px-2.5 pb-2.5'>
        <div className='w-112.75 h-112.5 bg-[#ffff] rounded-[10px] pt-10 pl-10'>
        <h2 className='text-[20px] font-bold leading-5.5 pb-3'>What's Included:</h2>
        <p className='leading-[25.6px] pb-21'>It could relate to a subscription</p>
        <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Entry to all standard sessions</h1>
        </div>
         <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Reserved seating in select session</h1>
        </div>
         <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Meet & greet with speakers</h1>
        </div>
         <div className='flex gap-[6.69px] items-center pb-4.25'>
          <div>
            <img src={right} alt="" />
          </div>
          <h1 className='leading-6'>Premium networking lounge</h1>
        </div>

        <Button 
        title="Get Standard Pass"
        btnCss="py-[15px] px-[112px]"
         />

          </div>
      </div>
      </div>
      </div>
     </div>
   
  )
}

export default Discover
