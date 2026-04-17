import React, { useEffect,useState } from 'react'
import { Restaurant_menu_URL } from './constants'
const useRestaurantMenu = (resId)=>{
    const [resInfo,setResInfo] = useState(null)
    useEffect(()=>{fetchData(resId)},[])
    const fetchData =async (resId)=>{
        let response = await fetch(Restaurant_menu_URL);
        response = await response.json();
        setResInfo(response)
    }
return resInfo
}
export default useRestaurantMenu