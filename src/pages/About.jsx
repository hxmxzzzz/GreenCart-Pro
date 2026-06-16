import {motion} from "framer-motion";

import {
FaTruck,
FaShieldAlt,
FaHeadset,
FaShoppingBag
} from "react-icons/fa";


function About(){


const features=[

{
icon:<FaTruck/>,
title:"Fast Delivery",
text:"Quick and secure delivery service for every customer."
},


{
icon:<FaShieldAlt/>,
title:"Secure Shopping",
text:"Your information and payments are protected."
},


{
icon:<FaHeadset/>,
title:"24/7 Support",
text:"Our team is always ready to help you."
},


{
icon:<FaShoppingBag/>,
title:"Premium Products",
text:"Carefully selected products from trusted brands."
}

];



const timeline=[

"2022 - GreenCart idea started",

"2023 - Online marketplace launched",

"2024 - 10,000+ happy customers",

"2026 - Expanding worldwide"


];



return (

<div className="about-page">



{/* HERO */}


<motion.section

className="about-hero"

initial={{
opacity:0,
y:40
}}

animate={{
opacity:1,
y:0
}}

>


<h1>
About GreenCart Marketplace
</h1>


<p>

A modern shopping destination where quality,
technology and convenience meet.

</p>


</motion.section>





{/* STORY */}



<section className="about-section">


<h2>
Our Story
</h2>


<p>

GreenCart Marketplace was created with one goal:
to make online shopping simple, fast and enjoyable.

We bring electronics, fashion, home essentials and
lifestyle products together in one place.

Our platform focuses on quality products,
smooth user experience and customer satisfaction.

</p>


</section>





{/* MISSION VISION */}



<div className="mission-grid">


<div className="info-box">

<h2>
Our Mission
</h2>

<p>

To provide customers with reliable products
at affordable prices while creating a better
online shopping experience.

</p>

</div>



<div className="info-box">

<h2>
Our Vision
</h2>

<p>

To become a trusted global marketplace
where everyone can shop confidently.

</p>

</div>


</div>






{/* FEATURES */}



<h1>
Why Choose Us?
</h1>


<div className="grid">


{

features.map((item,index)=>(


<motion.div

className="feature-card"

key={index}

whileHover={{
scale:1.05
}}

>


<div className="icon">

{item.icon}

</div>


<h2>
{item.title}
</h2>


<p>
{item.text}
</p>



</motion.div>



))

}



</div>







{/* STATS */}


<div className="stats">


<div>

<h1>
50K+
</h1>

<p>
Products
</p>

</div>



<div>

<h1>
25K+
</h1>

<p>
Customers
</p>

</div>




<div>

<h1>
99%
</h1>

<p>
Satisfaction
</p>

</div>



<div>

<h1>
24/7
</h1>

<p>
Support
</p>

</div>



</div>






{/* TIMELINE */}



<section className="timeline">


<h1>
Our Journey
</h1>


{

timeline.map((item,index)=>(


<div className="timeline-item"

key={index}

>


<span>

{index+1}

</span>


<p>

{item}

</p>


</div>


))


}


</section>





</div>

)

}


export default About;