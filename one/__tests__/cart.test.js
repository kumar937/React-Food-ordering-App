import { Provider } from "react-redux"
import appStore from "../src/ReduxStore/appStore"
import Header from "../src/Components/Header"
import RestaurantMenu from "../src/Components/RestaurentMenu"
import { BrowserRouter } from "react-router-dom"
import {fireEvent, render,screen} from '@testing-library/react'
import "@testing-library/jest-dom"
import Cart from "../src/Components/Cart"


describe("Should check weather the item got added to cart on clicking add on menu item",()=>{
    beforeEach(()=>{
    render(
        <BrowserRouter>
    <Provider store={appStore}><Header/>
    <RestaurantMenu/>
    <Cart/>
    </Provider>
    </BrowserRouter>
    )
})
it("Should check weather menu items got displayed on click of accordian",()=>{
  const accordian = screen.getByText("Ultimate Cheese Crust Pizza(8)")
    fireEvent.click(accordian);
    const accordianItems = screen.getAllByTestId('menu-item')
    expect(accordianItems.length).toBe(8)
})

it("Should check weather on clik of add button item getting added to cart and header cart item count updated or not",()=>{
     const accordian = screen.getByText("Ultimate Cheese Crust Pizza(8)")
    fireEvent.click(accordian);
    let cartCount = screen.getByText('Cart-0')
    expect(cartCount).toBeInTheDocument()
    const addBtns = screen.getAllByRole('button',{name:'+Add'})
    fireEvent.click(addBtns[0])
    
    cartCount = screen.getByText('Cart-1')
    expect(cartCount).toBeInTheDocument()
    //checking weather the added items present in the cart page or not 
    let cartItems = screen.getAllByTestId('menu-item')
    expect(cartItems.length).toBe(9)
    //checking weather the cart items getting cleared on click of clear cart
    const clearCartBtn = screen.getByRole('button',{name:'Clear Cart'})
    fireEvent.click(clearCartBtn)
    cartItems = screen.getAllByTestId('menu-item')
    expect(cartItems.length).toBe(8);
})

  
})