import {useState,useEffect,lazy} from 'react';
import { useContext } from 'react';
import { LOGO_URL } from "../utils/constants";
import {Link} from 'react-router-dom';
import useOnlineStatus from '../utils/UseOnlineStatus';
import UserContext from '../utils/UserContext';
import {useSelector} from 'react-redux';
//to read the data in store or to subscribe it we need this hook


const Header = ()=>{ 
    const cartItems = useSelector((state)=> state.cart.items)
    //console.log(cartItems);
const [label,setLabel] = useState("Login")
    // useEffect(()=>{console.log("useeffect called")});//gets called for every render of header component
    // useEffect(()=>{console.log("useeffect called")},[]);// if u pass empty dependency array it will get called for initial load not for every render so it will get called only once.
    // useEffect(()=>{console.log("useeffeect called")},[label])//it will be called whenever the label variable is updated.
    const {loggedInUser} = useContext(UserContext);
    //console.log(loggedInUser);
    return <div className='header'>
            <div>
               {/* <img className='h-25 w-25' src= {LOGO_URL}/> */}
               <img className='logo' src= {LOGO_URL}/>
            </div>
            <div className='nav-list'>
               <ul>
                <li>Online Staus{useOnlineStatus()?"✅":"🔴"}</li>
                <li><Link to = '/'>Home</Link></li>
                <li> <Link to = '/about'> About</Link></li>
                <li> <Link to = '/contact'> Contact</Link></li>
                <li><Link to='/groceries'>Groceries</Link></li>
                <li><Link to='/cart'>Cart-{cartItems.length}</Link></li>
                <li className="logout">
                    <button onClick = {()=>{
                        setLabel( label==="Login" ? "LogOut" : "Login")
                    }}>
                        {label}
                    </button>
               </li>
               <li>
                {loggedInUser}
                </li>
               </ul>
               
            </div>
        </div>
}//here we used return bcoz of {} it tells what we have to return in entire func
export default Header;