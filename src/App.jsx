import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Home } from './pages/Home/Home'
import {Routes, Router, Route, useNavigate} from 'react-router-dom'
import { Login } from './pages/Login/Login'
import {Player} from '../src/pages/Player/Player'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
 import { ToastContainer, toast } from 'react-toastify';


// <Router/>
    //  <Navbar/>
    //    <Routes>
        // <Route path='/' element={<Home/>}/>
    //     <Routes/>
    //  <Router/>



function App() {


  const navigate = useNavigate();

  useEffect(() => {
   onAuthStateChanged(auth, async(user)=>{
    if(user){
      console.log("Logged In");
      navigate('/')
    }else{
      console.log("Logged Out");
      navigate('/login')
    }
   })
  }, [])
  
const newStyle = {
  width: "auto",
  display: "grid",
  height: "100vh",
}


  return (
    <>

<div style={newStyle}>
<ToastContainer theme='dark'/>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/login' element={<Login/>}/>
  <Route path='/player/:id' element={<Player/>}/>
</Routes>
</div>

   {/* <Home/> */}
    </>
  )
}

export default App
