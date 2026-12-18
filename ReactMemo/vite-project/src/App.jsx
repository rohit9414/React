import { useState,useMemo,useCallback } from 'react';//find in react builtin library.
import Sum from './Sum.jsx';

import Post, { Child } from './Post.jsx';//find in current directory

function App(){
  const[count,setCount]=useState(0);    
  const[number,setNumber]=useState(10000);                                 
  
  const handleClick=useCallback(()=>{
    console.log("button clicked");
  },[]);//it stores the function in memory and returns the same function instance between re-renders. It will only re-create the function if the dependencies of the function have changed. If the dependencies have not changed, it will return the previous created function.

  const obj=useMemo(()=>{//it stores the object in memory and returns the same object instance between re-renders. It will only re-create the object if the dependencies of the object have changed. If the dependencies have not changed, it will return the previous created object.
    return {name:"Rohit",age:23}
  },[])//we wraping inside useMemo because in every function call the object reference will be different and due to which the Post component will re-render even if the props have not changed. React.memo work is rendering the component only if the props have changed. So, we are using useMemo to store the object in memory and return the same object instance between re-renders. It will only re-create the object if the dependencies of the object have changed. If the dependencies have not changed, it will return the previous created object.
 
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
// on using useMemo, the prime number calculation will only re-run if the number state has changed. If the number state has not changed, it will return the previous calculated output. This will help us to avoid unnecessary re-calculation of prime numbers and improve the performance of our application. it actually store the result , it send the same result untill dependency changes this way we avoid re-calculation and saves time and effort from processing. 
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
     <button onClick={handleClick}>Click me</button>
     <Post obj={obj}></Post>
     <Child onClick={handleClick}> Child clicked</Child>
   </>

  )
}
export default App;
//difference between React.memo and useMemo: React.memo is a higher order component that will help us to avoid unnecessary re-rendering of our component. It will only re-render the component if the props of the component have changed. If the props have not changed, it will return the previous rendered output. On the other hand, useMemo is a hook that will help us to avoid unnecessary re-calculation of our function. It will only re-run the function if the dependencies of the function have changed. If the dependencies have not changed, it will return the previous calculated output.

//difference between useEffect and useMemo: useEffect is a hook that will help us to perform side effects in our component. It will run the function after the component has rendered. On the other hand, useMemo is a hook that will help us to avoid unnecessary re-calculation of our function. It will only re-run the function if the dependencies of the function have changed. If the dependencies have not changed, it will return the previous calculated output.

// useCallback is a hook that will help us to avoid unnecessary re-creation of our function. It will only re-create the function if the dependencies of the function have changed. If the dependencies have not changed, it will return the previous created function.it remebers the function and returns the same function instance between re-renders. 
//difference between useMemo and useCallback: useMemo is a hook that will help us to avoid unnecessary re-calculation of our function. It will only re-run the function if the dependencies of the function have changed. If the dependencies have not changed, it will return the previous calculated output. On the other hand, useCallback is a hook that will help us to avoid unnecessary re-creation of our function. It will only re-create the function if the dependencies of the function have changed. If the dependencies have not changed, it will return the previous created function.