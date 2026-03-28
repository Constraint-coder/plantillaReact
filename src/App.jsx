import { useState, useEffect } from "react"
import { Evento, Boton } from "./views/eventos"

function App() {
  const [data, setData] = useState([])
  const url = 'https://jsonplaceholder.typicode.com/posts'

  const fetchData = async () => {
    try {
      const response = await fetch(url)
      const resultado = await response.json()
      setData(resultado)
    } catch (error) {
      alert(error.message)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    console.log(data)
  }, [data])

  return (
    <>

    <h1>app</h1>
      <Evento data={data} />
    </>
  )
}

export default App