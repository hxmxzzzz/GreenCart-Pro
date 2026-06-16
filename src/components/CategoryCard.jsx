import {motion} from "framer-motion";


function CategoryCard({name,image}){


return (

<motion.div

className="category-card"

whileHover={{
scale:1.08
}}

>


<img src={image}/>



<div className="category-overlay">


<h2>
{name}
</h2>


<button>

Explore

</button>



</div>


</motion.div>

)


}


export default CategoryCard;