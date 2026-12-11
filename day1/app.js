function Header(){

     return (
          <>
          <h1 >Wellcome to website guyes</h1>
          </>
     )
}
function Main(){

     return (
          <>
          <p > you guies getting all the services related to the services desk , and troubleshooting technical issues </p>
          </>
     )
}
function Footer( prop ){//prop passed as object, prop ={
      //                          person:{age:18,
      //                                 name:"Rohit king"
     //                                  }
     //                                                 }
     return (
          <>
          <span id="first">you guies contact us on phone no 8810409459 {prop.person.age >= 18 ? "you are an adult, you can vote" : "you are under 18, you can't vote"} {prop.person.name}</span>
          <span id="second">you guies email us on rohit6201164441@gmail.com</span>
          </>
     )
}
const prop={age:18,name:"Rohit king"}
function App(){
     
     return (
          <>
          <Header></Header>
          <Main></Main>
          <Footer person={prop}></Footer>
          </>
     )
}




const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<App></App>);