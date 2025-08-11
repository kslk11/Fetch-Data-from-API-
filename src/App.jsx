import { useState } from 'react'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Fatch from './Fetch.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Fatch/>}/>
      </Routes>
     </BrowserRouter>
   
  )
}

export default App
