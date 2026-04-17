import React from "react";
class ChildClass extends React.Component{
    constructor(props){
        super(props);
        console.log(this.props.name+" constructor")
        
        this.state = {
            count1:1,
            count2:2
        }
    }

    componentDidMount(){
        console.log(this.props.name+" did mount")
    }
    render(){
        console.log(this.props.name+" render")
        const {count1,count2} = this.state
    

        const {name,location} = this.props;
        return (<div><h1>Users list</h1>
            <ul>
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
            </ul></div> 
        )

    }

}
export default ChildClass;