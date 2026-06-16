import {useContext,useState} from "react";

import {
CartContext
} from "../context/CartContext";


import {
FaTrash,
FaPlus,
FaMinus,
FaTruck
} from "react-icons/fa";



function Cart(){


const {

cart,
removeCart,
increase,
decrease,
clearCart

}=useContext(CartContext);



const [ordered,setOrdered]=useState(false);



const subtotal = cart.reduce(

(total,item)=>

total + item.price * item.qty,

0

);



const shipping = subtotal > 500 ? 0 : 20;



const total = subtotal + shipping;





function checkout(){


setOrdered(true);


clearCart();



}





return (

<div className="cart-page">



<h1>
Shopping Cart
</h1>





{

cart.length===0 && !ordered &&

<h2 className="empty">

Your cart is empty

</h2>

}






{

cart.map(item=>(


<div className="cart-item"


key={item.id}



>


<img

src={item.image}

/>




<div>


<h2>
{item.title}
</h2>



<p>
${item.price}
</p>





<div className="quantity">


<button

onClick={()=>decrease(item.id)}

>

<FaMinus/>

</button>



<span>

{item.qty}

</span>



<button

onClick={()=>increase(item.id)}

>

<FaPlus/>

</button>


</div>



</div>




<button

className="delete"

onClick={()=>removeCart(item.id)}

>

<FaTrash/>

</button>




</div>



))

}





{

cart.length>0 &&



<div className="checkout-box">



<h2>
Order Summary
</h2>



<div>

Subtotal:

<strong>
${subtotal}
</strong>

</div>



<div>

<FaTruck/>

Delivery:

<strong>

{
shipping===0

?
"FREE"

:
"$20"

}

</strong>


</div>




<hr/>


<h2>

Total:
${total}

</h2>





<select>


<option>

Standard Delivery

</option>


<option>

Express Delivery

</option>


</select>




<button

className="checkout"

onClick={checkout}

>

Place Order

</button>





</div>



}







{

ordered &&


<div className="success">


<h1>

🎉 Order Placed Successfully

</h1>


<p>

Thank you for shopping with GreenCart

</p>


</div>


}




</div>

)


}


export default Cart;