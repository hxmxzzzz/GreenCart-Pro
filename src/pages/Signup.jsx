import {useState,useContext} from "react";
import {useNavigate} from "react-router-dom";


import {AuthContext} from "../context/AuthContext";



function Signup(){


const {signup}=useContext(AuthContext);


const nav=useNavigate();


const [form,setForm]=useState({});



function submit(e){

e.preventDefault();


signup(form);


nav("/profile");


}



return (

<div className="auth-page">


<form

className="auth-box"

onSubmit={submit}

>


<h1>

Join GreenCart 🚀

</h1>



<input

placeholder="Name"

onChange={
e=>setForm({...form,name:e.target.value})
}

/>



<input

placeholder="Email"

onChange={
e=>setForm({...form,email:e.target.value})
}

/>




<input

type="password"

placeholder="Password"

onChange={
e=>setForm({...form,password:e.target.value})
}

/>



<button>

Create Account

</button>



</form>



</div>

)


}



export default Signup;