import RestaurantMenuCTGItem from "./RestaurantMenuCTGItem";
import { useDispatch,useSelector } from "react-redux";
import { clearCart } from "../ReduxStore/cartSlice";

const Cart = ()=>{
    const dispatch = useDispatch()
    const cartItems = useSelector((state)=>{return state.cart.items })
return (
    <div className="Restaurantmenu">
<h1>
    Cart
    </h1>
    <button onClick={()=>{dispatch(clearCart())}}>Clear Cart</button>
    {cartItems.length <0 ? (<h1>Cart is Empty Add items to the cart</h1>): cartItems.map((item)=>(<RestaurantMenuCTGItem key={item?.card?.info?.id} ctgItem={item} />))}
   
</div>
    )
}
export default Cart;