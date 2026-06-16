import {useParams} from "react-router-dom";

import products from "../data/products";

import {useContext} from "react";

import {CartContext} from "../context/CartContext";


function ProductDetails(){


const {id}=useParams();


const product = products.find(

p=>p.id === Number(id)

);



const {addCart}=useContext(CartContext);



if(!product){

return <h1>Product Not Found</h1>

}



return (

<div className="page">


<img

src={product.image}

alt={product.title}

/>



<h1>

{product.title}

</h1>



<h2>

${product.price}

</h2>



<p>

{product.description}

</p>



<h3>
Specifications
</h3>


<ul>

{

product.specs.map(

(item,index)=>(

<li key={index}>
{item}
</li>

)

)

}


</ul>



<button

onClick={()=>addCart(product)}

>

Add To Cart

</button>


</div>

)


}


export default ProductDetails;