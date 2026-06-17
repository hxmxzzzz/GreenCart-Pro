import {motion} from "framer-motion";

import ProductCard from "../components/ProductCard";

import products from "../data/products";
import {Link} from "react-router-dom";

import {
FaTruck,
FaShieldAlt,
FaStar,
FaShoppingBag
} from "react-icons/fa";



function Home(){


return (

<div className="home">





{/* HERO */}



<section className="home-hero">



<div className="hero-content">


<motion.h1

initial={{
opacity:0,
x:-60
}}

animate={{
opacity:1,
x:0
}}

>

Shop Smarter With
<span> GreenCart</span>

</motion.h1>



<p>

Discover premium electronics, fashion,
home essentials and lifestyle products.

</p>



<div className="hero-buttons">


<Link to="/products">
  <button>Shop Now</button>
</Link>


<Link to="/categories">
  <button className="outline">Explore</button>
</Link>


</div>



</div>






{/* 3D CART */}



<motion.div

className="floating-cart"

animate={{

y:[0,-25,0],

rotate:[0,5,-5,0]

}}

transition={{

duration:4,

repeat:Infinity

}}

>


<div className="cart-3d">


🛒


</div>


</motion.div>




</section>








{/* FEATURES */}



<section className="home-features">



<div>

<FaTruck/>

<h3>
Fast Delivery
</h3>

<p>
Quick and safe shipping
</p>

</div>



<div>

<FaShieldAlt/>

<h3>
Secure Payment
</h3>

<p>
Safe checkout system
</p>

</div>




<div>

<FaStar/>

<h3>
Top Quality
</h3>

<p>
Premium products
</p>

</div>




<div>

<FaShoppingBag/>

<h3>
Huge Collection
</h3>

<p>
Thousands of items
</p>

</div>



</section>









{/* TRENDING */}



<h1 className="section-title">

Trending Products

</h1>




<div className="grid">


{

products.slice(0,6).map(product=>(


<ProductCard

key={product.id}

product={product}

/>


))


}


</div>









{/* OFFER */}




<section className="big-offer">


<motion.div

whileHover={{
scale:1.05
}}

>


<h1>

Mega Shopping Sale 🔥

</h1>


<p>

Get amazing discounts on your favourite products.

</p>




<Link to="/products">
  <button>Start Shopping</button>
</Link>


</motion.div>


</section>









{/* WHY US */}





<section className="why">


<h1>

Why GreenCart?

</h1>


<div>


<div className="why-card">

<h2>

100%

</h2>

<p>

Customer Satisfaction

</p>


</div>



<div className="why-card">

<h2>

50K+

</h2>

<p>

Happy Customers

</p>


</div>



<div className="why-card">

<h2>

24/7

</h2>

<p>

Support

</p>


</div>



</div>



</section>







{/* CTA */}




<section className="cta">


<h1>

Ready to shop?

</h1>


<p>

Join thousands of customers today.

</p>


<Link to="/signup">

<button>
Create Account
</button>

</Link>



</section>





</div>


)


}


export default Home;