import {useParams} from "react-router-dom";


import products from "../data/products";

import ProductCard from "../components/ProductCard";



function CategoryDetails(){



const {name}=useParams();



const filtered = products.filter(

item=>

item.category.toLowerCase()

===

name.toLowerCase()

);



return (

<div>


<div className="category-banner">


<h1>

{name}

Collection

</h1>


<p>

Discover premium {name} products

</p>


</div>





<h1>

Products

</h1>



<div className="grid">


{


filtered.length ?


filtered.map(product=>(


<ProductCard

key={product.id}

product={product}

/>


))


:

<h2>

No Products Found

</h2>



}


</div>



</div>


)


}


export default CategoryDetails;