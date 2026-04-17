import React from 'react';
import ReactDOM from 'react-dom/client';
// React.createElement => returns react elemnt JS object =>  htmlElement(render)
const Greetings = React.createElement("h1",{id:"welcomestyle"},"Welcome to React");
let root = ReactDOM.createRoot(document.getElementById("root"))
root.render(Greetings);

//lets try JSX to do same thing//
//JSX (babel (jsx-r)) => React.createElement => react elemnt JS object =>  htmlElement(render)
const JSXGreetings = <h1 id="welcomestyle">Welcome to React by JSX</h1>
root.render(JSXGreetings);