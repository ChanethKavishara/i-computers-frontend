import toast from "react-hot-toast";

export function getCart(){
    const cartString = localStorage.getItem("cart");

    if(cartString == null){
        localStorage.setItem("cart", JSON.stringify([]));
        return []
    }else{

        const cart = JSON.parse(cartString);
        return cart;
    }
}

export function addToCart(product,quantity){

    const cart = getCart();

    const exisstingProductIndex = cart.findIndex(
        (item)=>{
            return item.product.productId == product.productId
        }
    )

    if(exisstingProductIndex == -1){
        if(quantity > 0){
            cart.push(
                {
                    product : {
                        productId : product.productId,
                        name : product.name,
                        image : product.images[0],
                        lablelledPrice : product.lablelledPrice,
                        price :product.price

                    },
                    quantity : quantity
                }
            )
        }
    }else{
        const newQty = cart[exisstingProductIndex].quantity + quantity;

        if(newQty>0){
            cart[exisstingProductIndex].quantity = newQty;
        }else{
            cart.splice(exisstingProductIndex,1)
        }
    }

    const cartString = JSON.stringify(cart);

    localStorage.setItem("cart",cartString);

}
export function getCartTotal(cart){
    let total = 0;

    for(let i = 0 ;i < cart.length; i++){

        total += cart[i].product.price * cart[i].quantity
    }
    return total
}