import { useState } from 'react'
import './App.css'

function App() {
  const[color,setColor]=useState({
    backgroundColor:"yellow"

  })
  return (
    <div className="container" style={color}>
      <div className='red'onClick={()=>setColor({backgroundColor:"orangered"})}></div>
      <div className='grey'onClick={()=>setColor({backgroundColor:"grey"})}></div>
      <div className='aqua'onClick={()=>setColor({backgroundColor:"aqua"})}></div>
      <div className='green'onClick={()=>setColor({backgroundColor:"green"})}></div>
</div>
    
  )
}

export default App
