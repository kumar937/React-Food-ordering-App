import React from 'react';
import ReactDOM from 'react-dom/client';
const Greetings = <div id="welcomestyle">Welcome to React
<h1 className='heading'>Let's do it now</h1>
</div>
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(Greetings);

//React Applications are built by React functional Components

const FirstFuncComponent = () => <h1>Hello world1</h1>;
const SecondFuncComponent = () => {
    return <h1>Hello world2</h1>
};
root.render(<div><FirstFuncComponent/> <SecondFuncComponent/></div>);
// we can mix js and html in JSX

const number = 101;
//React functional component example
const Fun1 = ()=>{
    return <h2>React with JSX {101}% easy</h2>
}
root.render(<Fun1/>);
const Fun12 = ()=>{
   return  <div>
 {Greetings} 
 <h2>React with JSX {101}% easy</h2>
 </div>
};

const Fun123 = ()=>(
     <div>
 {Greetings} 
 <h2>React with JSX {101}% easy</h2>
 </div>
);
root.render(<Fun123/>);

const ele = <div>hello GK<Fun123/></div>
root.render(ele);

