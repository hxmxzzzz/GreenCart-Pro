import {Link} from "react-router-dom";

import {
FaInstagram,
FaFacebook,
FaTwitter,
FaYoutube
} from "react-icons/fa";


function Footer(){


return (

<footer className="footer">



<div className="footer-container">



{/* Company */}


<div className="footer-box">


<h2>
GreenCart
</h2>


<p>

Your modern online marketplace
for electronics, fashion and lifestyle products.

</p>



<div className="social">


<a href="#">

<FaInstagram/>

</a>


<a href="#">

<FaFacebook/>

</a>


<a href="#">

<FaTwitter/>

</a>


<a href="#">

<FaYoutube/>

</a>


</div>



</div>







{/* Navigation */}



<div className="footer-box">


<h3>
Quick Links
</h3>


<Link to="/">
Home
</Link>


<Link to="/products">
Products
</Link>


<Link to="/categories">
Categories
</Link>


<Link to="/about">
About Us
</Link>


<Link to="/contact">
Contact
</Link>



</div>







{/* Categories */}



<div className="footer-box">


<h3>
Categories
</h3>


<p>
Electronics
</p>

<p>
Fashion
</p>

<p>
Furniture
</p>

<p>
Gaming
</p>

<p>
Beauty
</p>



</div>







{/* Newsletter */}



<div className="footer-box">


<h3>
Newsletter
</h3>



<p>
Subscribe for latest offers.
</p>



<div className="subscribe">


<input

placeholder="Email"

/>


<button>

Join

</button>


</div>




</div>





</div>






<div className="footer-bottom">


<p>

© 2026 GreenCart Marketplace.
All Rights Reserved.

</p>


</div>




</footer>


)


}



export default Footer;