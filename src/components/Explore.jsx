import React from 'react'
import SecHead from './SecHead'
import Container from './Container'
import Figure from '../assets/Figure 4.png'
import Author from '../assets/icon-author.svg fill.png'
import image from '../assets/Image.png'
import Figure5 from '../assets/Figure 5.png'
import Link from '../assets/Link.png'

const Explore = () => {
  return (
    <div className='py-25'>
      <Container>
        <div>
      <SecHead
       title="Latest Blog"
            heading="Explore our latest insights stories and updates"
             className="text-[#161A2D] text-center w-184 mx-auto"
            titlecss="justify-center"
            bgCss="bg-[#161A2D]"
      />
    </div>
   <div className='flex gap-7.25 mt-20'>
     <div className='h-185.5 w-180.25 bg-[#F6F6F7] rounded-[20px]  '>
        <div className='pt-2.5 px-2.5'>
            <img src={Figure} alt="" />
        </div>
        <div>
            <div className='pt-7.5 pl-10 flex gap-2.5 items-center'>
            <img src={Author} alt="" />
            <p>Esther Howard</p>
        </div>
        <h2 className='text-5 font-bold leading-7 pt-5.25 pl-10'>Mastering Public Speaking: Expert Tips for Confiden <span className='block'>Presentations</span></h2>
        <p className='pt-3.5 pl-10 leading-[25.6px]'>Improve your communication skills with proven techniques used by world-class <span className='block'>speakers to captivate and inspire audiences.</span></p>
        <div className='flex items-center  gap-2.5 pt-[63.6px] pl-10'>
            <h1 className='font-bold'>Read more</h1>
            <img src={image} alt="" />
        </div>
        </div>
    </div>
  
       <div className='flex flex-col gap-10'>
         <div className='h-88.5 w-180.25 bg-[#F6F6F7] rounded-[20px]'>
              <div className='flex'>
            <div className='py-2.5 pl-2.5'>
                <img src={Figure5} alt="" />
            </div>
            <div>
                   <div className='pt-12.5 pl-7.25 pb-5.25 flex gap-2.5 items-center'>
            <img src={Author} alt="" />
            <p>Esther Howard</p>
        </div>
        <h2 className='text-5 font-bold leading-7  pl-10.75'>Simple Self-Defense Skills <span className='block'>Everyone Should Learn for</span>Safety</h2>
       
       
        <div className='flex items-center  gap-2.5 pt-[79.43px] pl-7.25'>
            <h1 className='font-bold'>Read more</h1>
            <img src={image} alt="" />
        </div>
            </div>
        </div>
    </div>
     <div className='h-88.5 w-180.25 bg-[#F6F6F7] rounded-[20px]'>
              <div className='flex'>
            <div className='py-2.5 pl-2.5'>
                <img src={Link} alt="" />
            </div>
            <div>
                   <div className='pt-12.5 pl-7.25 pb-5.25 flex gap-2.5 items-center'>
            <img src={Author} alt="" />
            <p>Esther Howard</p>
        </div>
        <h2 className='text-5 font-bold leading-7  pl-10.75'>The Power of Networking: <span className='block'>Building Connections That Last</span></h2>
       
       
        <div className='flex items-center  gap-2.5 pt-[79.43px] pl-7.25'>
            <h1 className='font-bold'>Read more</h1>
            <img src={image} alt="" />
        </div>
            </div>
        </div>
    </div>
       </div>

    
   </div>
      </Container>
    </div>
  )
}

export default Explore
