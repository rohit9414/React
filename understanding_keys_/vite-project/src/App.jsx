import { useState } from "react"
import List from "./List";
function App(){
  const [item,setItem]= useState(["Apple","Orang","Banana"]);

  function increament(){
    setItem(["Mango",...item]);// here we are using spread operator to open the all element of item and put it into new array to keep the mango in front.
  }

  return (

    <>
        <button onClick={increament} >Increament</button>
        <List foods={item} ></List>
    </>
  )
}
export default App;