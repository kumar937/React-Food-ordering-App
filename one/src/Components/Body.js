import {useState,useEffect} from 'react';
import RestoCard,{withLabel} from "./RestoCard";
import Shimmer from './Shimmer';
import {Link} from 'react-router-dom'
import { Restaurants_URL } from '../utils/constants'; 
import UserContext from '../utils/UserContext';
import {useContext} from 'react';
import Restaurant from './Restaurant';
// import {resList} from "../utils/mockdata";

const Body = ()=>{
    let {loggedInUser,setUserName}= useContext(UserContext);
    const RestoCardWithLabel = withLabel(RestoCard);
    
    const [resCards, setResCards] = useState([]);
    const [filteredResCards, setFilteredResCards] = useState(resCards);
   
    const fetchData = async ()=>{
        const apiData = await fetch(Restaurants_URL);
        //const apiData = await fetch("https://namastedev.com/api/v1/listRestaurants");
        const response = await apiData.json();
        //console.log(response);
        const restaurantsCard = response?.data?.cards.find(card=>card?.card?.card?.gridElements?.infoWithStyle?.restaurants)
        setResCards(restaurantsCard?.card?.card?.gridElements?.infoWithStyle?.restaurants)
        setFilteredResCards(restaurantsCard?.card?.card?.gridElements?.infoWithStyle?.restaurants)
    }

   

     useEffect(()=>{fetchData()},[]);

    //   if(resCards.length == 0){
    //     // return "Loading..."
    //     return <Shimmer/>
    // }
    const  [search,setSearch]=useState('')
    const setSearchString = (value)=>{
           setSearch(value?value:'');
    }
    return ( resCards?.length === 0 ?  <Shimmer/> :  
    <div className="body" >
        <div className="search">
            <input 
            type="text" 
            data-testid="search-input"
            value={search}
            placeholder='Search for the receipe'
            onChange={(event)=>setSearchString(event.target.value)}
            />

            <button className = "searchButton"onClick={(event)=>{
                event.preventDefault();
                setFilteredResCards(search?.length > 0 ? resCards.filter((card)=>card.info.name.toUpperCase().includes(search.toUpperCase())) : resCards)
            }}>Search</button>
        </div>

        <div className = "filterTopRatedRes"> 
            <button onClick= {()=>{
               let filteredCards = resCards.filter((card)=> card.info.avgRating > "4")
               setFilteredResCards(filteredCards);
            }}>
                Top Rated Restaurents
            </button>
             <input
            className='inputBox'
            vlaue={{loggedInUser}}
            onChange = {(e)=>{setUserName(e.target.value)}}
            />
        </div>
        

        <div>

        </div>
        
            <div className="container">
                {filteredResCards?.length > 0 ? (
                    <Restaurant restaurants = {filteredResCards}/>
                    // filteredResCards.map((res) => (
                    //     <Link key={res.info.id} to={'/restaurantmenu/'+res.info.id}>{+res.info.id%2==0? <RestoCardWithLabel key={res.info.id} cardData={res.info}/>:<RestoCard key={res.info.id} cardData={res.info} />}</Link>
                    // ))
                ) : (
                    <div className="no-results">
                        <h3>No Matches Found </h3>
                    </div>
                )}
            </div>
        
    </div>
    )
};// here no need to return bcoz we used () means return () it will by default returns everything that is present in them
export default Body;