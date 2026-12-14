import {useForm} from "react-hook-form"
//note: react-hook-form uses the power of useRef hook in background.
function Form(){
      function submitForm(data){//handleSubmit passess  all the data .submitForm function is defined here by user.
         console.log(data);
          }
     const {register,handleSubmit,formState:{errors}}=useForm();//handleSubmit from-hook-builtin function. 
     // register used to create differnt field like name, password,and age etc
     //while handleSubmit is function which takes a callback function  .formState used to handle errors.
     return(
          <>
            <form onSubmit={handleSubmit(submitForm)}>  
               //register create in key-value pair.
               <div>
                    <label htmlFor="first"> Name:</label>
                    <input id="first" {...register("name",{required:"Name can't be empty"})}></input>
                    {errors.name && <span>{errors.name.message}</span>}//if errors.name return true then span tage evaluate else not.
               </div>
               <div>
                    <label htmlFor="second">age:</label>
                    <input id="second" {...register("age",{
                         min:{
                              value:10,
                              message:"age should be greater than 10"
                         },
                         max:{
                              value:80,
                              message:"age should not be greater than 80"
                         }
                    })}></input>
                    {errors.age && <span>{errors.age.message}</span>}
               </div>
               <div>
                    <label htmlFor="third">password:</label>
                    <input id="third" {...register("password",{required:"password can't be empty"})}></input>
                    {errors.password &&<span>{errors.password.message}</span>}
               </div>
               <button type="submit">Submit</button>
            </form>
          </>
     )
}
//validation in the same place leave bad user experience ,code-complexity ,poor readability difficult to debug so we use jod-validation.validation on same place make code complexity. we uses jod-validation,we can use for many places not only for form validation. for better understanding you can read documentation.
export default Form;