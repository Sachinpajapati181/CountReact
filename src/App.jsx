import './index.css'

import './App.css'
import { useState } from 'react'
function App() {
  const [count,setcount] = useState(0);
  function decreaseHandler() {
    setcount(count - 1);
  }
   function increaseHandler  () {
    setcount(count + 1);
  }
  function resetHandler() {
    setcount(0);
  }
  return (
    <>
    <div className='container'>
       <div className='text'>
       Increment && Decement
      </div>

      <div className='decrement'>
       
        <button className='dec' onClick={decreaseHandler}> - </button>

       <div className='count'> {count} </div>

       <button className='inc' onClick={increaseHandler}> + </button>
      
      </div>

     <button className='reset' onClick={resetHandler}>Reset</button>
    </div>
      
    </>
  )
}

export default App
