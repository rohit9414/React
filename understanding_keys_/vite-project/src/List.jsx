//props={
//.     foods:{ "Apple","Orange","Banana"}
//}
//here in the function List we using destructering to extract foods from props. 

function List({foods}){//basically props are passed as object here curly braces { } used to destructre the object .

     return(

          <>
            
               {
                    foods.map(food=>(
                     <ol key={food}>{food}</ol>
                    ))
               }
            
          </>
     )
}
export default List;