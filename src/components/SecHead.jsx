import React from 'react'

const SecHead = ({title,heading,className,titlecss,bgCss}) => {
  return (
    <div className={`${className} text-[#161A2D]`}>
      <h5 className={`text-3.5 font-semibold flex items-center gap-3.75 ${titlecss}`}><span className=   {` block h-1.5 w-1.5 rounded-full bg-primary ${bgCss}`}></span>{title}</h5>
      <h2 className=' text-[48px] mt-10 font-semibold leading-[52.8px] tracking-[-0.96px]'>{heading}</h2>
    </div>
  )
}

export default SecHead
