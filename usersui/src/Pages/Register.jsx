import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Register = () => {


     const [register,setregister]=useState({
                "name":"",
                "email":"",
                "phonenumber":"",
                "password":""
     })


function handleingdata(value,field){
         setregister((prev)=>({...prev,[field]:value}));
}




const navigate=useNavigate();


async function registerfun(){
   console.log(register);

   let obj={
       method:"POST",
       headers:{
          "Content-Type": "application/json"  
       },
       body:JSON.stringify(register)
   }
  //  const response=await fetch("http://localhost:8080/register",obj);
  //  console.log("response ",response.json());
 //   if(response.ok){
         navigate("/");
   // }


}

  return (

    
    <div>Register

     <div>
          enter name
        <input value={register.name} onChange={(e)=>{handleingdata(e.target.value,"name")}}/>

         enter email
        <input value={register.email} onChange={(e)=>{handleingdata(e.target.value,"email")}}/>

         enter phonenumber
        <input value={register.phonenumber} onChange={(e)=>{handleingdata(e.target.value,"phonenumber")}} />

         enter password
        <input value={register.password} onChange={(e)=>{handleingdata(e.target.value,"password")}}/>

    <button onClick={()=>{registerfun()}}>register</button>
     </div>



    </div>
      

  )
}

export default Register





