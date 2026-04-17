import React from 'react';
import { CDN_URL } from '../utils/constants';
import { useDispatch } from 'react-redux';
import { addItem } from '../ReduxStore/cartSlice';

const RestaurantMenuCTGItem = ({ ctgItem ,additemToCart}) => {
   const dispatch = useDispatch()
   
  const addItem=()=>{
    
    additemToCart(ctgItem)
  }
 
  
  return (
    <div data-testid = "menu-item">
        
    <div className="container my-2">
        
         <div className='col-6 text-end'style={{position:"relative",display:"inline-block"}}>
          <img 
            className="menuitemLogo" 
            src={CDN_URL + ctgItem?.card?.info?.imageId} 
            alt={ctgItem?.card?.info?.name}
            style={{ maxWidth: "300px", height: "auto", objectFit: "cover" }}
          />
          <button className="itemAddButton" onClick={()=>{addItem()}}>+Add</button>
        </div>
      <div className='row align-items-start'>
        <div className='col-6' style={{padding:"10px",margin:"10px"}}>
          <div>{ctgItem?.card?.info?.isVeg ? "🟢" : "🔴"}</div>
          <h4><div>{ctgItem?.card?.info?.name}</div></h4>
          <div>{"₹" + (ctgItem?.card?.info?.defaultPrice? ctgItem?.card?.info?.defaultPrice/ 100:ctgItem?.card?.info?.price/100)}</div>
          <div>
            {"⭐ " + ctgItem?.card?.info?.ratings?.aggregatedRating?.rating + 
             " (" + ctgItem?.card?.info?.ratings?.aggregatedRating?.ratingCountV2 + ")"}
          </div>
          <div className="smallText">
  {ctgItem?.card?.info?.description.slice(0,100)}
</div>
        </div>
       
      </div>
    </div>
     <hr></hr>
    </div>
    
  );
};

export default RestaurantMenuCTGItem;