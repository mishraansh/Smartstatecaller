import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
   const [countToSet, setCountToSet] = useState(0)
  // count = count +1; do not do this
  // const increment = (numval) => {
  //   setCount(numval+1)
  //   setCount((prev) => prev+numVal+1)
  // }


  return (
    <>
    
    <div className='card' >
       <h1>Counter is on {count}</h1>
      
    </div>
    <div>
      
      <button onClick={ () => setCount(count+1)} style={{margin: "0 5px" }}>Increase</button>
      <button onClick={ () =>  setCount((count) => Math.max(count-1, 0))} style={{margin: "0 5px" }}>Descrease</button>
      <button onClick={ () =>  setCount((count) => 0)} style={{margin: "0 5px" }}>Reset</button>

    </div>
    <div style={{ margin: "10px 0"}}>
      <input 
      
      style={{
        width: "100px",
        border:"1px solid white",
        margin: "0.5px",
        padding: "0.6em 1.2em "
      }}
      value={countToSet}
      onChange={(e) => setCountToSet(Number(e.target.value))}
      type="text"

      
      />
      <button
      style={{margin: "0 5px"}}
      onClick={() => {
        setCount(Number(countToSet))
        setCountToSet(0);
      }}
      >
        Set to {countToSet}

      </button>
    </div>
     
       
    </>
  )
}

export default App

{/* <button onClick={ () => {}} style={{margin: "0 5px" }}>Reset</button> */}
