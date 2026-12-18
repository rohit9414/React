import { useState,useEffect } from "react";
function Clock(){
     const [show,setShow]=useState(true);
     const [time,setTime]=useState(new Date().toLocaleTimeString());

    useEffect(() => {// useEffect only return callback function or null.
    const intervalId = setInterval(() => {
    setTime(new Date().toLocaleTimeString());
    console.log("Hi");
  }, 1000);

  return () => {
    clearInterval(intervalId);
  };
}, [show]);//as show changes then it run the clearinterval function and then it run the setInterval function again. so it will not create multiple intervals. if we are not using show as dependency then it will create multiple intervals because when we click on hide button then it will run the cleanup function and then it will run the setInterval function again and again and it will create multiple intervals. so we have to use show as dependency to avoid multiple intervals.
    
     return(
         <>
         <button button onClick={() => setShow(!show)} > {show? "Hide" : "Show"} </button>
          {
            show&&<h1>clock:{time}</h1>//if show is true then it will return time otherwise it will return null.
          }
         </>
     )
}
export default Clock;