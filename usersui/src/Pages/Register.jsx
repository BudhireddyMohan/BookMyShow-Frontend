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

async function registerfun() {
    try {
        console.log(register);

        const response = await fetch(
            "https://bookmyshow-backend-lb9y.onrender.com/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(register)
            }
        );

        const data = await response.json();

        console.log("Response:", data);

        if (response.ok) {
            window.alert("Registration successful");
            navigate("/");
        } else {
            window.alert("Registration failed: " + JSON.stringify(data));
        }

    } catch (error) {
        console.log("Registration error:", error);
    }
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





