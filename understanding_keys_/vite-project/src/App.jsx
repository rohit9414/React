import { useState } from "react"
import List from "./List";
function App(){
  const [item,setItem]= useState(["Apple","Orang","Banana"]);

  function increament(){
    setItem(["Mango",...item]);
  }

  return (

    <>
        <button onClick={increament} >Increament</button>
        <List foods={item} ></List>
    </>
  )
}
export default App;