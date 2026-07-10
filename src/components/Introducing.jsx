import React from 'react'
import SecHead from './SecHead'
import img8 from '../assets/Link (3).png'
import img9 from '../assets/Link (4).png'
import img10 from '../assets/Link (5).png'
import img11 from '../assets/Link (6).png'




const Introducing = () => {
  return (
    <div className='text-[#161A2D] pt-25 pb-48'>
      <SecHead
            title="Our Speakers"
            heading="Introducing the expert speakers"
            className="text-[#161A2D]  text-center"
            titlecss="justify-center"
      />
      <div className='flex justify-center pt-22.5'>
        <div className='h-[636.53px] w-117.75 rounded-[20px] bg-]#F6F6F7]'>
            <div>
                <img src={img8} alt="" />
            <div className='flex gap-42.25 items-center'>
                <div className='pl-10 pt-7'>
                    <h4 className='text-5 font-bold leading-5.5 pb-2.75'>Sophia Rodrigues</h4>
            <p>Global Marketing Director</p>
                </div>
                <div>
                    <img src={img9} alt="" />
                </div>
            </div>
            </div>
        </div>

        <div className='h-[636.53px] w-117.75 rounded-[20px] bg-]#F6F6F7]'>
            <div>
                <img src={img10} alt="" />
            <div className='flex gap-42.25 items-center'>
                <div className='pl-10 pt-7'>
                    <h4 className='text-5 font-bold leading-5.5 pb-2.75'>Lead AI Research Scientist</h4>
            <p>Lead AI Research Scientist</p>
                </div>
                <div>
                    <img src={img9} alt="" />
                </div>
            </div>
            </div>
        </div>

        <div className='h-[636.53px] w-117.75 rounded-[20px] bg-]#F6F6F7]'>
            <div>
                <img src={img11} alt="" />
            <div className='flex gap-42.25 items-center'>
                <div className='pl-10 pt-7'>
                    <h4 className='text-5 font-bold leading-5.5 pb-2.75'>Innovation Strategy Expert</h4>
            <p>Innovation Strategy Expert</p>
                </div>
                <div>
                    <img src={img9} alt="" />
                </div>
            </div>
            </div>
        </div>
      </div>
     
    </div>
  )
}

export default Introducing
