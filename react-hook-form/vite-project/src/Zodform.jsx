import {useForm} from "react-hook-form"
// used for creatinng zodform

import {z} from "zod"
// to install Zodform : npm install zod,formshema is defind using zod
// defining schema for  form . this schema used to validate the form. schema is defined with the help of zod. 

import {zodResolver} from '@hookform/resolvers/zod'//zodResolver basically used to attach the formschema with the zodform.


// validating the formschema here
const formshema=z.object({
     name: z.coerce.string().min(5,"minimum length should be 5").max(20,"maximum length should be 20"),
     age : z.coerce.number().min(10,"minimum age should be 10").max(80,"maximum age should be 80"),
     // as it is handled by browser ,as we submit then whatever data we entered, it taken as string but here we used age as number data type.for this we have to apply type casting on age
     // The browser gives you the input value as a string, even when the input type is number. 
     // z.coerce.number()->Converts string into number->25 (Number),coerce ke baad jo data type aata hai wo uske undar convert kar deta hai.
     password : z.coerce.string().min(6,"minimum length should be 6").max(20,"maximum length should be 20")
})

// we have to connect or attach the schema with the form then we should require form-resolver 
//first install: npm i @hookform/resolvers ,to use form-resolver 

function Zodform(){// this form is handled by the browser.
      function submitForm(data){
         console.log(data);
      }

      //{register,handleSubmit,formState:{errors}}=useForm(); this is react-hook-form used to create different input like:
      // <input id="first" {...register("name")}></input>

     const {register,handleSubmit,formState:{errors}}=useForm(
          {resolver:zodResolver(formshema)}//conecting formschema with the zodform
     );


     return(
          <>
            <form onSubmit={handleSubmit(submitForm)}>  
               //register create data in key-value pair.
               <div>
                    <label htmlFor="first"> Name:</label>
                    <input id="first" {...register("name",{required:"Name can't be empty"})}></input>
                    {errors.name && <span>{errors.name.message}</span>}/
               </div>
               <div>
                    <label htmlFor="second">age:</label>
                    <input id="second" {...register("age")}></input>
                    {errors.age && <span>{errors.age.message}</span>}
               </div>
               <div>
                    <label htmlFor="third">password:</label>
                    <input id="third" {...register("password")}></input>
                    {errors.password &&<span>{errors.password.message}</span>}
               </div>

               <button>Submit</button>
            </form>
          </>
     )
}
export default Zodform;