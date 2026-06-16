import {
motion
}
from "framer-motion";


function Hero(){


return (

<section className="hero">


<motion.div

initial={{opacity:0,y:50}}

animate={{opacity:1,y:0}}

>


<h1>
Shop Smart With GreenCart
</h1>


<p>
Electronics, Fashion, Home & Lifestyle
</p>


<button>
Explore Now
</button>


</motion.div>


</section>


)


}


export default Hero;