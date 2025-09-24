import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '/public/logo.png'
import profile from '/public/profile.jpg'
import { IoSearch } from "react-icons/io5";
import { FaRegBell } from "react-icons/fa6";
import { IoMdArrowDropdown } from "react-icons/io";
import { logout } from '../../firebase';



export const Navbar = () => {

  const navRef = useRef(); 
  // useref ko use krne ke liye Apko useEffect use krna hoga //
  // ❌ navRef.current.style.backgroundColor = "black" // ❌ ye galat hai //
  // ✅ useEffect ke andar hi use kr skte hai ✅ //
  // UseRef work nhi kr rha hai navbar pr //
  useEffect(()=>{
    window.addEventListener("scroll", ()=>{
      if(window.scrollY > 100){
        navRef.current.style.backgroundColor = "black"
      }else{
        navRef.current.style.backgroundColor = "transparent"
      }
    })
  }, [])


  return ( 
    <div ref={navRef}  className='navbar'>
    <div className='Navbar-left'>
    <img src={logo} alt='image'/>
    <ul>
   <li> Home </li>
   <li> TV Shows </li>
   <li> Movies </li>
   <li> New & Popular </li>
   <li> My List  </li>
   <li> Browse by Languages </li>
      </ul>
    </div>
    <div className='Navbar-right'>
    <IoSearch className='icons'/>
    <p> Children </p>
    <FaRegBell className='icons' />
    <div className="navbar-profile">
    <img src={profile} className='profile'/>  
    <IoMdArrowDropdown className='icons' />
    <div className="dropdown">
     <p onClick={()=> {logout()}}> Sign Out of Netflix </p> 
    </div>
    </div>
    
    </div>
    </div>
  )
}
