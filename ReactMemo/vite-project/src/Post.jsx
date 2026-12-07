
import { memo } from "react";

const Post=memo(({obj})=>{
     return (
          <>
          <h3>my name is {obj.name} and i am {obj.age} years old</h3>
          </>
     )
})
export default Post;
function Child({onClick}){

     return (
          <button  onClick={onClick}> Click me</button>
     )
}
export { Child };