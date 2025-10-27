import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)


  function dothis(){
    window.alert ("Hello");
  }
  return (
    <>
      <h1> Hii there, I am Engineer.</h1>
      <h2> Added code...</h2>
      <button onClick={dothis}>Click me</button>
      
    </>
  )
}

export default App
