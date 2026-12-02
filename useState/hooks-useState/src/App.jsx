

import { useState } from 'react'

function App() {
  let [count, setCount] = useState(0)
  function increment(){
    console.log("hello")
    setCount(count=count+1)
  }
  return (
    <>
      <p>Counter: {count}</p>
      <button onClick={increment}>Increment</button>
      
    </>
  )
}

export default App; 