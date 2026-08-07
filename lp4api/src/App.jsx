import { useState } from 'react'
import PrimeiroComponente from './components/primeiroComponente'
import SegundoComponente from './components/segundoComponente'
import Componente from './components/componente'
import Evento from './evento'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <h1>IFMS</h1>
      <h2>LP4 + REACT</h2>
      <PrimeiroComponente/>
      <SegundoComponente/>
      <Componente/>
      <Evento/>
    </div>

    </>
  )
}

export default App
