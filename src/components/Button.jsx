import React from "react";
const Button = ( {title, btnCss}) => {
    return(
       <button className={`py-3.75 px-6 rounded-full font-bold text-white bg-primary ${btnCss}`}>
        {title}
       </button> 
    )
}
export default Button ;