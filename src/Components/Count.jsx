import React from 'react'
import useCustomcounter from './Customcounter'


function Counter({count}){
 
  // const {increment,decrement,reset,count}=useCustomcounter(0)


  return(
    <>
    <h1>count:{count}</h1>
    </>
  )
}

export default  Counter