import React,{lazy,Suspense} from 'react';
import ReactDOM from 'react-dom/client'
import Header from './Components/Header.js'
import Body from './Components/Body.js'
import {createBrowserRouter,RouterProvider,Outlet} from 'react-router-dom'
//import About from './Components/About.js'
import Contact from './Components/Contact.js'
import Error from './Components/Error.js'
import RestaurantMenu from './Components/RestaurentMenu.js';
import Shimmer from './Components/Shimmer.js';
import UserContext from './utils/UserContext';
import { useContext,useState } from 'react';
import Cart from './Components/Cart.js';

//redux imports
import appStore from './ReduxStore/appStore.js';// importing the Redux store we created
import {Provider} from 'react-redux'; //this will provide the configured store to react app

//import Groceries from './Components/Groceries.js'; 
//Lazy loading 
//dynamic Loading
//code splitting
//chunking
//dynamic import
const Groceries = lazy(()=>import('./Components/Groceries.js'))

const About = lazy(()=>import('./Components/About.js'))

//suppose here we are doing authentication and on getting successfull response form api we are setting value of user name


const AppLayout = ()=>{
const [username,setUserName] = useState("Ganesh Kumar");
  return (
    //we are passing our store as paramenter to provider which will make the store available for app level because we wrapped it on top of our application
    <Provider store={appStore}>
    <UserContext.Provider value={{loggedInUser:username,setUserName}}>
    <div id="app">
  <Header/>
    {/* <Body/> */}
    <Outlet/>

    </div>
    </UserContext.Provider>
    </Provider>//now we have provided the store to app
    )
}
const root = ReactDOM.createRoot(document.getElementById("root"));


const routes = createBrowserRouter([{
  path:'/',
  element:<AppLayout/>,
  errorElement:<Error/>,
  children:[ 
    {
      path:'/',
      element:<Body/>
    },
    {
    path:'about',
    element:<Suspense fallback = {<Shimmer/>}><About/></Suspense>,
    
  },
  {
    path:'contact',
    element:<Contact/>,
    
  },
  {
    path:'restaurantmenu/:resId',
    element: <RestaurantMenu/>
  },
  {
    path:'/groceries',
    element:<Suspense fallback={<h1>Groceries component will be dispayed here once it is bundled by bundler</h1>}><Groceries/></Suspense>
  },
  {
    path:'/cart',
    element:<Cart/>
  }
]// based on route one of this components will replace <Outlet/>
},
  {
    path:'/about',
    element:<Suspense fallback={<Shimmer/>}><About/></Suspense>,
    
  },
  {
    path:'/contact',
    element:<Contact/>,
    
  },
  
])
root.render(<RouterProvider router={routes}/>);