import React from 'react'
import './Footer.css'
import { IoLogoFacebook } from "react-icons/io";
import { IoLogoInstagram } from "react-icons/io";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";


export const Footer = () => {
  return (
    <div className='footer'>
    <div className="footer-icons">
     <IoLogoFacebook />
     <IoLogoInstagram />
     <FaTwitter />
    <FaYoutube /> 
    </div>
    <ul>
      <li> Audio Description </li> 
      <li> Help Centre </li> 
      <li> Gift Cards </li> 
      <li> Media Centre </li> 
      <li> Investor Relations </li> 
      <li> Jobs </li> 
      <li> Terms of Use </li> 
      <li> Privacy </li> 
      <li> Legal Notices </li> 
      <li> Cookie Preferences </li> 
      <li> Corporate Information </li> 
      <li> Contact Us </li> 
    </ul>
    <p className="copyright-text"> © 1990-2025 Netflix, Inc. </p>
    </div>
  )
}
