import React from 'react';
import useCustomcounter from './Customcounter';

function Decrement({decrement}) {
  // const {increment,decrement,reset,count} = useCustomcounter(0);
  return <button onClick={decrement}>decre</button>;
}
export default Decrement