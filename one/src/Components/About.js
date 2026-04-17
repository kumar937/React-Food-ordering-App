import {Component} from "react"
import UsersClass from "./UsersClass";
import UserContext from "../utils/UserContext";
// const About = ()=>{
// return(
//     <div>
// <h1>This is Food delivery App developed with React </h1>
// <UsersClass  name="Ravi" location="vijayawada"/>
// </div>
// )
// }
class About extends Component{
    constructor(props){
        super(props)
console.log("Parent constructor")
    }
     
    componentDidMount(){
        console.log("Parent did mount")
    }

    render(){
        console.log("parent render")
        return (
            <UserContext.Consumer >
                {({loggedInUser})=>(

                     <div>

                    <h1>{loggedInUser}</h1>
                    
                <h1>This is Food delivery App developed with React </h1>
                <UsersClass name="Child1" location="vijayawada" />
                <UsersClass name="Child2" location="vijayawada" />
            </div>
                )}
            
            </UserContext.Consumer>
        )
    }
}
export default About;