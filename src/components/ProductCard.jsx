import {useContext} from "react";

import {CartContext} from "../context/CartContext";


import {FaHeart} from "react-icons/fa";


function ProductCard({product}){


const {addCart}=useContext(CartContext);





return(

<div className="card">





<img src={product.image}/>


<h3>{product.title}</h3>


<p>
⭐ {product.rating}
</p>


<h2>
${product.price}
</h2>



<button

onClick={()=>addCart(product)}

>

Add Cart

</button>



</div>

)

}


export default ProductCard;