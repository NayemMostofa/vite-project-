import React from 'react'
import LogoLoop from './LogoLoop/LogoLoop'


const LogoSlider = () => {
  const imageLogos = [
    { src: "/src/assets/logoloop slider.png" },
    { src: "/src/assets/logoloop slider.png" },
    { src: "/src/assets/logoloop slider.png" },
  ];

  return (
    
      <div className='bg-primary'>
        <LogoLoop
          logos={imageLogos}
          speed={100}
          direction="left"
          logoHeight={60}
          gap={60}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#ffffff"
          ariaLabel="Technology partners"
        />
      </div>
     
  )
}

export default LogoSlider