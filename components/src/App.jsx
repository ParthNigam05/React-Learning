import React from 'react'
import Card from './components/card'
import Navbar from './components/Navbar'

const App = () => {
  const user='nigam'
  return (
    <div>
      <Navbar/>
     <Card/>
     <Navbar/>
    </div>
  )
}

export default App
