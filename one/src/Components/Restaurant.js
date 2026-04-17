import RestoCard,{withLabel} from "./RestoCard";
import {Link} from 'react-router-dom'

const Restaurant = ({restaurants})=>{
    //console.log("restaurants: ",restaurants)
    const RestoCardWithLabel = withLabel(RestoCard);
return (restaurants.map((res)=>{
    
   return <Link key={res.info.id} to={'/restaurantmenu/'+res.info.id}>{+res.info.id%2==0? <RestoCardWithLabel key={res.info.id} cardData={res.info}/>:<RestoCard key={res.info.id} cardData={res.info} />}</Link>
}))
}
export default Restaurant