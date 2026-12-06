//what is React.memo?: answer is React.memo is a higher order component that will help us to avoid unnecessary re-rendering of our component. It will only re-render the component if the props of the component have changed. If the props have not changed, it will return the previous rendered output.

//witout React.memo:
//  function Sum({number}){
//      console.log("this is our sum component");
//      let sum=0;
//      function calculateSum(){
//         for(let i=0;i<number;i++){
//            sum+=i;
//           }
//      }
//      let total=calculateSum();
//      return (
//             <>
//             <h1>This is math library</h1>
//             <h1>Sum is: {total}</h1>
//             </>
//            )
//      }
//      export default Sum;

//with React.memo:
import React from "react";
import { memo } from "react";
const Sum=React.memo(
     ({number})=>{
            console.log("sum");
     let sum=0;
     function calculateSum(){
        for(let i=0;i<number;i++){
           sum+=i;
          }
          return sum;
     }
     let total=calculateSum();
     return (
            <>
            <h1>This is math library</h1>
            <h1>Sum is: {total}</h1>     
            </>
           )
     }
)
export default Sum;
// on using React.memo, the sum component will only re-render if the props of the component have changed. If the props have not changed, it will return the previous rendered output. This will help us to avoid unnecessary re-rendering of our component and improve the performance of our application.

// syntax of React.memo: React.memo(Component, [areEqual(prevProps, nextProps)]) => Component
// where 