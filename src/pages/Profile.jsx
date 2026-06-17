import {useContext} from "react";

import {AuthContext} from "../context/AuthContext";

import {FaUser,FaBox,FaHeart} from "react-icons/fa";



function Profile(){


const {user,logout}=useContext(AuthContext);



if(!user)

return <h1>Please Login</h1>



return (

<div className="profile">


<div className="profile-card">


<FaUser/>


<h1>

{user.name}

</h1>


<p>

{user.email}

</p>


<button onClick={logout}>

Logout

</button>


</div>




<div className="dashboard">


<div>

<FaBox/>

<h2>

Orders

</h2>

<p>
No orders yet
</p>

</div>



<div>



<p>
Saved products

</p>

</div>


</div>


</div>

)


}


export default Profile;