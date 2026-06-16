import products from "../data/products";

import ProductCard from "../components/ProductCard";


function Products(){


return (

<section>


<h1>
All Products
</h1>


<div className="grid">


{

products.map(product=>(


<ProductCard

key={product.id}

product={product}

/>


))

}



</div>


</section>


)

}


export default Products;