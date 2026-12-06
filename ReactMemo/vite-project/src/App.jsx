import { useState,useMemo } from 'react';
import Sum from './Sum.jsx';

function App(){
  const[count,setCount]=useState(0);
  const[number,setNumber]=useState(10000);

  const prime=useMemo(()=>{
    let count=0;
            
              for(let i=2;i<=number;i++){
                let isPrime=true;
                for(let j=2;j<=Math.sqrt(i);j++){
                  if(i%j===0){
                    isPrime=false;
                    break;
                  }
                }
                if(isPrime){
                  count++;
                }
              }
              return count;
},[number])
// on using useMemo, the prime number calculation will only re-run if the number state has changed. If the number state has not changed, it will return the previous calculated output. This will help us to avoid unnecessary re-calculation of prime numbers and improve the performance of our application.
  const totalPrime=prime;
  console.log("app");
  return(
   <>
     <h1>Count: {count}</h1>
     <button onClick={()=>setCount(count+1)}>Increment</button>
     <h1>your current number :{number}</h1>
     <button onClick={()=>setNumber(number+100)}>Increment number</button>
     <button>Total Prime Numbers : {totalPrime}</button> 
     <Sum number={number}></Sum>
   </>

  )
}
export default App;
//difference between React.memo and useMemo: React.memo is a higher order component that will help us to avoid unnecessary re-rendering of our component. It will only re-render the component if the props of the component have changed. If the props have not changed, it will return the previous rendered output. On the other hand, useMemo is a hook that will help us to avoid unnecessary re-calculation of our function. It will only re-run the function if the dependencies of the function have changed. If the dependencies have not changed, it will return the previous calculated output.

//difference between useefect and useMemo: useEffect is a hook that will help us to perform side effects in our component. It will run the function after the component has rendered. On the other hand, useMemo is a hook that will help us to avoid unnecessary re-calculation of our function. It will only re-run the function if the dependencies of the function have changed. If the dependencies have not changed, it will return the previous calculated output.
