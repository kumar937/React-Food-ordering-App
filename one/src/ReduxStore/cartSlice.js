import {createSlice,current}from '@reduxjs/toolkit';
const cartSlice = createSlice({
    name:"cart",
    initialState:{
        items:[]
    },
    reducers:{
        addItem:(state,action)=>{state.items.push(action.payload)},
        removeItem:(state,action)=>{state.items.pop()},
        clearCart:(state)=>{
            //state.items.length=0
           // console.log("what is in state:",state) we can not see actual data because this will print proxy object
            //console.log("cart items",state.items);same as above 
           console.log("currentState",current(state));//this will print the actual data inside current state
            //console.log("items array",state.items);proxy object
            console.log("currentState items array",current(state.items));
           console.log("cart items length",state.items.length);
           //state=[] this will initialize the local state variable with [] but not changes the original state cart items would not be cleared
            state.items=[]// this makes the cart empty
            console.log("after assigning items to empty array",state.items)
            //or
            //return {items:[]} we can use this to make items array empty because what ever we return it will replace this in original state
        }
    }
}
)
export const {addItem,removeItem,clearCart}=cartSlice.actions
export default cartSlice.reducer;

//basically createslice will do create an object {actions{addItem,removeItem,clearCart}}