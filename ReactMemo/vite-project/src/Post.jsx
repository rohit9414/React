
import { memo } from "react";

const Post=memo(({obj})=>{
     return (
          <>
          <h3>my name is {obj.name} and i am {obj.age} years old</h3>
          </>
     )
})
export default Post;


 const Child =memo(({onClick})=>{
     console.log("hi");
     return (
          <button  onClick={onClick}> Child clicked</button>
     )
})

export { Child };