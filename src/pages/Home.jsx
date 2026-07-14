import React from 'react'
import NavBar from '../components/NavBer'
import Banner from '../components/Banner'
import About from '../components/About'
import Services from '../components/Services'
import Introducing from '../components/Introducing'
import Event from '../components/Event'
import LogoSlider from '../components/LogoSlider'
import Discover from '../components/Discover'
import Vedio from '../components/Vedio'
import Explore from '../components/Explore'
import Fotter from '../components/Footer'
import Experience from '../components/Experience'







const Home = () => {
  return (
    <>
      <NavBar/>
       <Banner/>
       <LogoSlider/>
       <About/>
       <Services />
      <Introducing/>
       <Event />
       <Discover />
       <Vedio />
       <Experience />
       


       <Explore />
       <Fotter />
    
    </>
  )
}

export default Home
