import {Component} from "react"
import UsersClass from "./UsersClass"
class ParentClass extends Component{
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
            <div>
                <h1>This is Food delivery App developed with React </h1>
                <UsersClass name="Child1" location="vijayawada" />
                <UsersClass name="Child2" location="vijayawada" />
            </div>
        )
    }
}
export default  ParentClass