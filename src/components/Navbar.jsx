import {useState,useContext} from "react";

import {Link, NavLink} from "react-router-dom";

import {
FaShoppingCart,
FaLeaf,
FaBars,
FaTimes
} from "react-icons/fa";


import {CartContext} from "../context/CartContext";



function Navbar(){


const {cart}=useContext(CartContext);


const [open,setOpen]=useState(false);



return (


<nav className="navbar">



{/* LOGO */}



<Link to="/" className="brand">


<div className="logo-box">


<FaLeaf/>


</div>



<div>

<h2>

Green<span>Cart</span>

</h2>


<p>
Marketplace
</p>


</div>



</Link>






{/* MOBILE BUTTON */}


<div

className="menu"

onClick={()=>setOpen(!open)}

>


{

open ?

<FaTimes/>

:

<FaBars/>

}


</div>







{/* LINKS */}



<div

className={

open ?

"nav-links active"

:

"nav-links"

}


>



<NavLink to="/">

Home

</NavLink>



<NavLink to="/products">

Products

</NavLink>



<NavLink to="/categories">

Categories

</NavLink>



<NavLink to="/about">

About

</NavLink>



<NavLink to="/contact">

Contact

</NavLink>





<Link to="/cart" className="cart-icon">


<FaShoppingCart/>


<span>

{cart.length}

</span>


</Link>




<button className="login-btn">

Login

</button>




</div>




</nav>


)


}



export default Navbar;