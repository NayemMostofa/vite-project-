import React from 'react'
import NavBar from '../components/NavBer'
import Banner from '../components/Banner'
import About from '../components/About'
import Services from '../components/Services'
import Introducing from '../components/Introducing'
import Event from '../components/Event'
import LogoSlider from '../components/LogoSlider'
import Discover from '../components/Discover'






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
    
    </>
  )
}

export default Home
