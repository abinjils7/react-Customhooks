import React ,{useState} from 'react'



function useCustomcounter(){

  const [count, setCount]=useState(0)

  const increment=()=>setCount(prev=>prev+1)
  const decrement=()=>setCount(prev=>prev-1)
  const reset=()=>setCount(0)

  return{increment,decrement,reset,count}


}

export default useCustomcounter;