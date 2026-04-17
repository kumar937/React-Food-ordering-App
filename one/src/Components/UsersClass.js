import React from "react";
// import Shimmer from './Shimmer'
class UsersClass extends React.Component{
    constructor(props){
        super(props);
        console.log(this.props.name+" constructor")
        
        this.state = {
            count1:1,
            count2:2,
            users:[]
        }
    }

    async componentDidMount(){
        console.log(this.props.name+" did mount");
        const response = await fetch("https://api.github.com/users");
        const apiData = await response.json()
        this.setState({
            users: apiData
        })
        console.log("Api called");
    }
componentDidUpdate(){
    console.log(this.props.name+"did update")
    console.log("stateupdated")
}


    render(){
        console.log(this.props.name+" render")
        const {count1,count2,users} = this.state
    

        const {name,location} = this.props;
         return ( <div><h1>Users list</h1>
            {/* <ul>
                <li>{name}</li>
                <li>{location}</li>
                 <li>Count1</li>
                  <li>{count1}</li>
                  <button onClick={()=>{
                    this.setState({
                        count1:count1+1
                    })//never set state variable value directly
                  }}>UpdateCount1</button>
                   <li>count2</li>
                    <li>{count2}</li>
                    <button onClick={()=>{this.setState({
                        count2:count2+1
                    })}}>UpdateCount2</button>
            </ul> */
            
           
          
           users.length>0 && users?.map((user,index)=>{return <ul key={index}>
            <img className="menuitemLogo" src={user?.avatar_url}/>
            <li>Name {user.login}</li>
            <li>Repository {user?.repos_url}</li>
            <li>User Type  {user?.user_view_type}</li>
           </ul>})}
           
            </div>  )

            
        
    }

}
export default UsersClass;