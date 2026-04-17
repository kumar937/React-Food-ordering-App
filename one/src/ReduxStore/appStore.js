import {configureStore} from '@reduxjs/toolkit';
import cartReducer from './cartSlice'
const appStore = configureStore({
    reducer:{
        cart:cartReducer,//basically we are creating the cart slice and appending the reducer we exported in cartSlice.js
    }
});
export default appStore;