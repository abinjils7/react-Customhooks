import React from "react";
import "./style.css";
import Counter from './Components/Count'
import Increment from './Components/Increment1'
import Decrement from './Components/Decrement'
import Reset2 from './Components/Reset2'

import useCustomcounter from './Components/Customcounter';



export default function App() {

  const {increment,decrement,reset,count} = useCustomcounter(0);
  return (
    <div>
      <Counter count = {count} />
      <Increment increment={increment} /><Decrement decrement={decrement} /><Reset2 reset={reset}/>

    </div>
  );
}
