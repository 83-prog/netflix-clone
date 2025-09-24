import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../../assets/cards/Cards_data'

import {Link} from 'react-router-dom'

export const TitleCards = ({title, category}) => {

const [apiData, setapiData] = useState([])  

const [cardValue, setcardValue] = useState(cards_data)

const cardsref = useRef();

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NzAxNzU0MDQ0YzkwMTk4YzJlNTkyYzQ3ZDAxNDBhYiIsIm5iZiI6MTc1ODYzMzA2Ni4wOTUsInN1YiI6IjY4ZDI5YzZhMzVjY2QwOTI0Y2FjOGU0OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.iNDeuEjQKjXH4-IyS-RJZhkKE5ZAfSBSEM0pS0H2yFQ'
  }
};



const handleWheel =(event)=>{
  // console.log(event)
event.preventDefault();
cardsref.current.scrollLeft += event.deltaY;
}

useEffect(() => {

fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setapiData(res.results))
  .catch(err => console.error(err));



setcardValue(cardValue)

cardsref.current.addEventListener('wheel', handleWheel) 

}, [cardValue])




  return (
    <div className='title-cards'>
        <div className='titlecards'>
         <h2> {title ? title : "Popular on Netflix"}  </h2>
          </div>

    <div className='card_listval' ref={cardsref}>

    {
      apiData.map((elem, index)=>{
        let {poster_path, 
backdrop_path, title} = elem
        console.log(elem.id)
        return (
        <> 
        {/* Hamne link mai convert kr diya isko onClick nhi use kiya yaha */}
        <Link to={`/player/${elem.id}`} key={index} className='card-List'> 
        <img src={`https://image.tmdb.org/t/p/w500/${backdrop_path}`} />
        <p>  
         {title}
        </p>
        </Link>
        </>
      )
    })
  }
  </div>

     </div>
  )
}
