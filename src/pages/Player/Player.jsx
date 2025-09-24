import React, { useEffect, useState } from 'react'
import './Player.css'
import { FaRegArrowAltCircleLeft } from "react-icons/fa";
import { useNavigate, useParams } from 'react-router-dom'; 


export const Player = () => {

const usenavigate = useNavigate();
// id find krne ke liye ham params use krte hai //
const {id} = useParams();



  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NzAxNzU0MDQ0YzkwMTk4YzJlNTkyYzQ3ZDAxNDBhYiIsIm5iZiI6MTc1ODYzMzA2Ni4wOTUsInN1YiI6IjY4ZDI5YzZhMzVjY2QwOTI0Y2FjOGU0OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.iNDeuEjQKjXH4-IyS-RJZhkKE5ZAfSBSEM0pS0H2yFQ'
  }
};


const [videoData, setvideoData] = useState({
  name: "",
  key: "",
  published_at: "",
  typeof: ""
})

useEffect(() => {
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setvideoData(res.results[0]))
    .catch(err => console.error(err));


}, [])





  return (
    <div className='player'>
    <FaRegArrowAltCircleLeft onClick={()=> usenavigate('/')} className='ArrImg' />
    <iframe width="90%" height="90%" src={`https://www.youtube.com/embed/${videoData.key}`} title="trailer" frameBorder='0' allowFullScreen></iframe>
    <div className="player-info">
      <p> {videoData.published_at.slice(0,10)} </p>
      <p> {videoData.name} </p>
      <p> {videoData.type} </p>
    </div>
    </div>
  )
}
