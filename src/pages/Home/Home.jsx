import React from 'react'
import  './Home.css'
import { Navbar } from '../../Components/Navbar/Navbar'
import capLogo from '/public/capLogo.png'
import banner from '/public/banner.webp'
import { FaPlay } from "react-icons/fa";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { TitleCards } from '../../Components/Navbar/TitleCards/TitleCards';
import { Footer } from '../../Components/Footer/Footer';




export const Home = () => {

const HomeVal = {
  width: "100%",
  display: "block",
  overflow: "auto",
}

  return (
    <div className='Home' style={HomeVal}>
   <Navbar/>
   <div className="hero">
    <img src={banner} className='hero_banner'/>
    <div className="hero_caption">
      <img src={capLogo} className='caption_img'/>
    <p> The film is a direct continuation of the television series, set during World War II and featuring returning stars like Cillian Murphy alongside new cast members. </p>
    <div className="hero_btn">
     <button className='btn'> <FaPlay className='img' /> Play </button> 
     <button className='btn dark-btn'> <IoIosInformationCircleOutline className='img'/> More Info </button> 
    </div>
   <TitleCards/>
    </div>

   </div>
   <div className="more-cards">
   <TitleCards title={"Blockbuster Movies"} category={"top_rated"}/>
   <TitleCards title={"Only on Netflix"} category={"popular"} />
   <TitleCards title={"Upcoming"} category={"upcoming"}/>
   <TitleCards title={"Top Pics for You"} category={"now_playing"}/>
   </div>
   <Footer/>
    </div>
  )
}
