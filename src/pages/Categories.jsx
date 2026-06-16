import {Link} from "react-router-dom";
import CategoryCard from "../components/CategoryCard";


function Categories(){


const categories=[


{
name:"Electronics",
image:
"https://images.unsplash.com/photo-1498049794561-7780e7231661",
description:
"Latest gadgets, laptops, headphones and smart devices."
},


{
name:"Fashion",
image:
"https://images.unsplash.com/photo-1445205170230-053b83016050",
description:
"Trending clothes, shoes and accessories."
},


{
name:"Furniture",
image:
"https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
description:
"Modern furniture for your dream home."
},


{
name:"Gaming",
image:
"https://images.unsplash.com/photo-1593305841991-05c297ba4575",
description:
"Gaming setups, accessories and devices."
},


{
name:"Beauty",
image:
"https://images.unsplash.com/photo-1596462502278-27bfdc403348",
description:
"Premium beauty and skincare products."
}


]



return (

<section>


<h1>
Explore Categories
</h1>


<div className="grid">


{

categories.map(category=>(


<Link

key={category.name}

to={`/category/${category.name}`}

>


<CategoryCard

name={category.name}

image={category.image}

/>


</Link>


))


}


</div>



</section>

)


}


export default Categories;