import { useState } from "react";
function App(){
  const [name,setName]=useState(" ");
  const [age,setAge]=useState("");
  const [password,setPass]=useState("");
  function handleSubmit(e){
    e.preventDefault();
    console.log(name);
    console.log(age);
    console.log(password);
  }
  console.log("render");
  return (
    <>
      <form onSubmit={handleSubmit}>
          <div>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="enter your name here"></input>
          </div>
          <div>
            <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} placeholder="Enter your age here"></input>
          </div>
          <div>
            <input type="password" value={password} onChange={(e)=>setPass(e.target.value)} placeholder="enter your password"></input>
          </div>
          <button>Submit</button>
      </form>
    </>
  )
}export default App;
//problem: without using react-hook-form it re-render at each char input . also difficult to validate password, age,and difficult to handle error.so these all handled by react hook form .

//how to install react hook form :
// type command in the terminal : npm install react-hook-form
// after installing react-hook-form , we can use it to craete login form. 