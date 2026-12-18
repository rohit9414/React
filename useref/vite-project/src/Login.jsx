import { useRef, useState } from "react";
// withuot useRef : without useRef on every typing ,Login function get rendered 
// function Login(){
//      const [email,setEmail]=useState("");
//      const [pass,setPass]=useState("");
//      function handleSubmit(e){
//           e.preventDefault();
//           console.log(email);
//           console.log(pass);
          
//      }
//      console.log("Render");
//      return(
//           <>
//           <h1>Login form</h1>
//           <form onSubmit={handleSubmit}>
//           <input type="email" value={email} placeholder="enter your email" onChange={(e)=>{setEmail(e.target.value)}}></input>
//           <input type="password" value={pass} placeholder="enter your password" onChange={(e)=>{setPass(e.target.value)}}></input>
//           <button type="submit">submit </button>
//           </form>
//           </>
//      )
// }
// export default Login;

// using useRef : it gives power to dom to handle in dom directly , that means if dom directly handle this then no requiremnet of rendering ,if it is handled by react then it rendered it for showing on ui ,but we give it to Dom directly to handle it there directly, and we acess the value through useRef. this way we can avoid re-rendring at each input.
 
function Login(){
     const emailRef=useRef(null);
     const passRef=useRef(null);

     function handleSubmit(e){
          e.preventDefault();
          console.log(emailRef.current.value);
          console.log(passRef.current.value);
          
     }
      
     console.log("Rendedr");
     return(
          <>
          <h1>Login form</h1>
          <form onSubmit={handleSubmit}>
          <input type="email" ref={emailRef}></input>//ref referencing the emailRef which directly referencing the real dom input element.basically input is handled by Dom and value is accessed by eamilRef.
          <input type="password" ref={passRef}></input>//same for this also.
          <button type="submit">submit </button>
          </form>
          </>
     )
}
export default Login;