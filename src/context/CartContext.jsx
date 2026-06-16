import {
createContext,
useState
} from "react";


export const CartContext=createContext();



export function CartProvider({children}){


const [cart,setCart]=useState(

JSON.parse(localStorage.getItem("cart")) || []

);



const saveCart=(data)=>{

setCart(data);

localStorage.setItem(
"cart",
JSON.stringify(data)
);

};




function addCart(product){


let existing = cart.find(

item=>item.id===product.id

);



let updated;



if(existing){


updated = cart.map(item=>

item.id===product.id

?

{
...item,
qty:item.qty+1
}

:item

)


}

else{


updated=[

...cart,

{
...product,
qty:1
}

]


}



saveCart(updated);


}




function increase(id){


let updated = cart.map(item=>


item.id===id

?

{
...item,
qty:item.qty+1
}

:item


);



saveCart(updated);


}




function decrease(id){


let updated = cart.map(item=>


item.id===id && item.qty>1

?

{
...item,
qty:item.qty-1
}

:item


);



saveCart(updated);


}





function removeCart(id){


let updated=

cart.filter(
item=>item.id!==id
);



saveCart(updated);


}




function clearCart(){

saveCart([]);

}




return (

<CartContext.Provider


value={{

cart,
addCart,
removeCart,
increase,
decrease,
clearCart

}}


>


{children}


</CartContext.Provider>


)


}