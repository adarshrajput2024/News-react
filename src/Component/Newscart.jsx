import React from 'react'
import Card from './Card'
import'./newscart.css'


export default function Newscart({data}) {
  return (
    <div className='newscart'>
        
        { 

        data && data.length > 0
        ?
            data.map((e)=>  (<Card   e={e} />))
            : <h3>loading...</h3>
        }

    </div>
  )
}
