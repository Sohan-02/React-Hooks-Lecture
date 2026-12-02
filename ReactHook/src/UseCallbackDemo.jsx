import React from 'react'
import { useState, useCallback } from 'react'


export default function UseCallbackDemo() {

    const [count, setCount] = useState(0);
    const showMessage = useCallback(() => { console.log("Hello World") }, []);
  return (
    <>
   <h1>Count: {count}</h1> 
   <button onClick={() => setCount(count + 1)}>Increase</button>

   <button onClick={showMessage}>
    Show Message
   </button>

    </>
  )
}
