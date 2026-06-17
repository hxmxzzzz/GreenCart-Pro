import {useState,useContext} from "react";
import {Link,useNavigate} from "react-router-dom";

import {AuthContext} from "../context/AuthContext";



function Login(){


const {login}=useContext(AuthContext);


const nav=useNavigate();


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");



function submit(e){

e.preventDefault();


if(login(email,password)){

nav("/profile");

}

}



return (

<div className="auth-page">


<form className="auth-box" onSubmit={submit}>


<h1>
Welcome Back 🌱
</h1>


<p>
Login to GreenCart
</p>



<input

placeholder="Email"

onChange={e=>setEmail(e.target.value)}

/>



<input

type="password"

placeholder="Password"

onChange={e=>setPassword(e.target.value)}

/>



<button>

Login

</button>



<Link to="/signup">

Create Account

</Link>



</form>


</div>

)

}


export default Login;