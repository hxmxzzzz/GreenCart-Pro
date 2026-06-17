import {createContext,useState} from "react";


export const AuthContext=createContext();



export function AuthProvider({children}){


const [user,setUser]=useState(

JSON.parse(localStorage.getItem("user"))

);



function signup(data){

localStorage.setItem(
"user",
JSON.stringify(data)
);


setUser(data);

}



function login(email,password){


let saved =
JSON.parse(
localStorage.getItem("user")
);



if(saved && saved.email===email){


setUser(saved);

return true;


}


return false;


}



function logout(){

localStorage.removeItem("user");

setUser(null);

}



return (

<AuthContext.Provider

value={{
user,
signup,
login,
logout
}}

>

{children}

</AuthContext.Provider>


)

}