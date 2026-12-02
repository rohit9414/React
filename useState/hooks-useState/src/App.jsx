

import { useState } from 'react'// we are using useState hook thats why we have to import from react.

function App() {
  let [count, setCounte] = useState(0);
  
  return (
    <>
      <p>Counter: {count}</p>
      <button onClick={()=>setCounte(count+1)}>Increment</button>
      
    </>
  )
}

export default App; 