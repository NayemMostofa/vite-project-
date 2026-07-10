import React from "react";
const Button = ( {title}) => {
    return(
       <button className="py-3.75 px-6 rounded-full font-bold text-white bg-primary">
        {title}
       </button> 
    )
}
export default Button ;