import React,{useState} from 'react';
import RestaurantMenuCTGItem from "./RestaurantMenuCTGItem";
import { useDispatch } from 'react-redux';
import { addItem } from '../ReduxStore/cartSlice';


const RestaurantMenuCTG = ({id,ctg,hideORCollapseChild,hideORCollapseme})=>{

    const hideme = hideORCollapseme
    const dispatch = useDispatch();

    //const [hideItemlist,sethideItemlist] = useState(false);//this is being controled with its own state variable so it is uncontroled component
  const addToCart = (item) => {
    dispatch(addItem(item))
  }
    return ((
      <div  key={id} className="categoryStyle">
        <span className="categoryHeader" onClick={()=>{//sethideItemlist(!hideItemlist)
        hideme();
        }}>
          <span><b>{ctg?.title + "(" + ctg.itemCards.length + ")"}</b></span>
          <span>🔽</span>
        </span>

        <div>
          {/* {!hideItemlist&& */}
          {hideORCollapseChild &&
      <div>
        {ctg?.itemCards?.map(item => (
          <RestaurantMenuCTGItem key={item?.card?.info?.id} ctgItem={item} additemToCart={()=>{addToCart(item)}} />
        ))}
      </div>}
    </div>
   
  </div>
))
}
export default RestaurantMenuCTG
