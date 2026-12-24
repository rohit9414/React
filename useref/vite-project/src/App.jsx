import { useRef } from 'react';
import{useState} from 'react';


function App(){
  
  const[count ,setCount]=useState(0);
  //let intervalId=null;// here we initialized the intervalId by Null and also store the address of the setInterval function when we call handleStart() function in first time but as SetCount called then it re-render the App function again then intervalId again setted by null when we click on handleStop then it does not stop because it stored the null value so avoid this error we use useRef which basically create an object which contain current key which basically store the the value.like given below. it also store reference of any DOM element . 
  let intervalId=useRef(null);//it initially initialized the value by null.using intervalid.current=SetInterval we can set the adderess of the function.it is created only once intervalId={ current : null  }
    function handleStart(){
        if(intervalId.current !=null)
        {
          return ;
        }
        intervalId.current=setInterval(()=>{ //intervalId={ current:setInterval addrress}
          //setInterval(count+1);//when we write like this then value of count=0 is locked by webapi and setInterval(count+1) given to webAPI which in every time take count value =0.that means it never increase the value greater than 1. so we write callback function in setinterval function which in every call take the the latest value of the count.callback function we write setCount(count=>count+1) for latest value.
          setCount(count=>count+1)
        },1000);
     }
    function  handleStop(){
      clearInterval(intervalId.current);//it clear the setInterval function from web api.
      intervalId.current=null;//it set the useref current to null.
    //intervalId={ current : null }
    }
    function handleReset(){
      setCount(0);
      clearInterval(intervalId.current);
      intervalId.current=null;
    }
  return(

    <>
     <h1>StopWatch : {count}</h1>
     <button onClick={handleStart}>Start</button>
     <button onClick={handleStop}>Stop</button>
     <button onClick={handleReset}>Reset</button>
    </>
  )
}
export default App;