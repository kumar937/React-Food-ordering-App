import { CDN_URL } from "../utils/constants";
const RestoCard = ({cardData})=>(
     <div data-testid = "restaurant-card" className = "res-card" style={{backgroundColor: "#f0f0f0"}}>
    <div >
        <img className= "itemLogo" src={CDN_URL+cardData.cloudinaryImageId}/>
    </div>
    <h4 className="resName">
        {cardData.name}
    </h4>
    <h4 className="itemDesc">
        {cardData.cuisines.length >5?cardData.cuisines.splice(1,5).join(', ')+'..':cardData.cuisines.join(', ')}
    </h4>
    <h4>
        {cardData.avgRating}
    </h4>
        <h4>
        {cardData.costForTwo}
    </h4>
    <h4>
        {cardData.areaName}
    </h4>
    </div>
);

export const withLabel = (RestoCard)=>{
    return(
        (props)=>{
            return(         <div>
                <span className="OpenRestocard">Open</span>
                <RestoCard  {...props}/>
                </div>   )
        })

}
export default  RestoCard;