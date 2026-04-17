import {useState,useEffect} from 'react';
import {useParams} from 'react-router-dom';
import Shimmer from './Shimmer';
import { CDN_URL,Restaurant_menu_URL } from '../utils/constants';
import useRestaurantMenu from '../utils/useRestaurantMenu';
import { MenuData } from '../utils/MenuMockData';
import RestaurantMenuCTG from './RestaurantMenuCTG';
const RestaurantMenu = ()=>{
    //const [menu,setMenu] = useState([]);
    const {resId} = useParams()
    const [restaurantMenu,setRestaurantmenu] = useState([]);
    const [hideORColapseItem,sethideORColapseItem]= useState(null);//controlled component example
    const [isCollapsed, setisCollapsed] = useState(true);
    const decide=(index)=>{
            sethideORColapseItem(hideORColapseItem==index ? null :index)
    }
    // const fetchRestaurantmenu = async ()=>{
    //     const response = await fetch(Restaurant_menu_URL);
    //     //const response = await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.956924&lng=77.701127&restaurantId="+resId);
    //     const menu = await response.json()
    //     setMenu(menu);
    // }
//     useEffect(()=>{fetchRestaurantmenu()
  
// }
//      ,[])
    //lets create acustom hook to fetch data by sending resId useRestaurantMenu
   
    //const menu = useRestaurantMenu(resId)
    const menu  = MenuData
   const menus = menu.data.cards[4].groupedCard.cardGroupMap.REGULAR.cards.filter((item)=>item?.card?.card["@type"].includes("type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"));
   //console.log(menus)
    return (
        menu?.length <= 0 ? <Shimmer /> :
            <div className="Restaurantmenu">
                <div style={{ width: "60%", margin: "0 auto" }}>
                    <h1>{menu?.data?.cards[2]?.card?.card?.info?.name}</h1>
                    <br></br>
                    <img className="itemLogo" src={CDN_URL + menu?.data?.cards[2]?.card?.card?.info?.cloudinaryImageId} />
                    <h3>{menu?.data?.cards[2]?.card?.card?.info?.cuisines.join(",")}-{"" + (+menu?.data?.cards[2]?.card?.card?.info?.costForTwo / 100)}</h3>
                </div>
                {menus.map((MasterCard, index) => {
                    if (!MasterCard.card) { return }
                    //console.log("prinitng", MasterCard)
                    const card = MasterCard?.card?.card;
                    return <RestaurantMenuCTG key={index} id={index} ctg={card} hideORCollapseme={()=>decide(index)} hideORCollapseChild={index==hideORColapseItem}/>
                })
                }
            </div>
    );
}


export default RestaurantMenu;
