import React from "react";
import logo from '../assets/logo.png';
import Button from './Button';

const NavBar = () => {
    return (
        <nav className="py-7 backdrop-blur-sm bg-[#ffffff00] absolute w-full">
            <div className="container">
                <div className="flex justify-between items-center ">
                    <div>
                        <img src={logo} alt="" />
                    </div>
                    <ul className="flex gap-5 font-medium text-white">
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Schedule</li>
                        <li>Blog</li>
                        <li>Pages</li>
                        <li>Contact Us</li>
                    </ul>
                    <div>
                        <Button title="Join the Conference"/>
                    </div>
                </div>

            </div>
        </nav>
    )
}
export default NavBar;