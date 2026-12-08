// import {useEffect, useState} from 'react'


// function App(){
   
//   const [users, setUsers] = useState([]);//here we are using array because we are going to store multiple users in it.
  
//   async function getUsers(){
//     const response = await fetch("https://api.github.com/users");
//     const data = await response.json();
//     setUsers(data);
//     console.log("hello");
//   }
//   getUsers();


//   return(
//     <>
//     <h1>GithubUsers</h1>
//     <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center"}}>
//       {
//         users.map(user=>(
//           <img key={user.id} src={user.avatar_url} style={{height:"100px",width:"100px",margin:"10px"}}/>
//         ))
//       }
//     </div>
//     </>
//   )
// }
// export default App;

// if we are using useState hook in url or fetching data from api then we have to use useEffect hook because if we are not using useEffect hook then it will create infinite loop because when we are fetching data from api then it will re-render the component and again it will fetch the data from api and again it will re-render the component and this process will continue infinitely. so to avoid this infinite loop we have to use useEffect hook.
// lets understand how this infinite loop is created. first App() called from main function then getUsers() is called from App() function then fetch data from api and setUsers(data) is called then it will re-render the component and again App() is called and again getUsers() is called and again fetch data from api and setUsers(data) is called and this process will continue infinitely. so to avoid this infinite loop we have to use useEffect hook.

// feacture of useeffect hook  to avoid infinite loop is that it will run only once when the component is mounted and it will not run again when the component is re-rendered. so we have to use useEffect hook to avoid infinite loop.
// useeffect is a function which called only once , when we face problem where any function call repeatedly then we can use useeffect hook to avoid that problem. it will call only once when the component is updated. it will not call again when the component is re-rendered. so we have to use useEffect hook to avoid infinite loop.

// we keep that function inside useEffect hook which we want to call only once when the component is created. so we have to keep getUsers() function inside useEffect hook to avoid infinite loop. so we have to use useEffect hook to avoid infinite loop.
// structure of useEffect hook is that it takes two arguments first is a function and second is an array. the function will be called only once when the component is mounted and the array is used to specify the dependencies of the function. if any of the dependencies change then the function will be called again. if we want to call the function only once when the component is mounted then we have to pass an empty array as second argument. so we have to pass an empty array as second argument to useEffect hook to avoid infinite loop. 
import {useEffect, useState} from 'react'


function App(){
   
  const [users, setUsers] = useState([]);//here we are using array because we are going to store multiple users in it.
  const [count, setCount] = useState(30);//here we are using count to check how many times the component is re-rendered. if we are not using useEffect hook then it will re-render the component infinite times and count will be infinite. so to avoid this infinite loop we have to use useEffect hook.
  
  async function getUsers(){
    const response = await fetch(`https://api.github.com/users?per_page=${count}`);
    const data = await response.json();
    setUsers(data);
    console.log("hello");
  }
  useEffect(() => {
    getUsers();
  }, [count]);//here we are passing count as dependency to useEffect hook because we want to call getUsers() function only when count is changed. so we have to pass count as dependency to useEffect hook. 

  return(
    <>
    <h1>GithubUsers</h1>
    <input type="number" value={count} onChange={(e)=>setCount(e.target.value)} style={{marginBottom:"20px"}}/>
    <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center"}}>
      {
        users.map(user=>(
          <img key={user.id} src={user.avatar_url} style={{height:"100px",width:"100px",margin:"10px"}}/>
        ))
      }
    </div>
    </>
  )
}
export default App;