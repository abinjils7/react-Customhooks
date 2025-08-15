import React from 'react';
import useCustomcounter from './Customcounter';

function Increment1({increment}) {
  // const {increment,decrement,reset,count} = useCustomcounter(0);
  return <button onClick={increment}>incr</button>;
}

export default Increment1
