import React from 'react'
import './cart.css'

export default function Card({e}) {
  return (
    <div className='cards'>
     
        {e.urlToImage &&( <img src={e.urlToImage} alt="News" width='300'/> )}
        <h2>{e.title}</h2>
        <p>{e.author}</p>
        <a href={e.url} target='_blank' >Read more</a>      
     
        

    </div>
  )
}
