import React from 'react'

import EventoComponent from '../../components/eventos/EventoComponent'

export function Evento({data}) {

  console.log("recibe:",data)

  return (
    <div>
      
     {data.map(item=> (
       <EventoComponent item={item} />

     ))}

    </div>
  )
}
