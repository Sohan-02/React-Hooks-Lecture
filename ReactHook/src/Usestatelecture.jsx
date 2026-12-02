import React from 'react'

function Usestatelecture() {
 const [count, setCount] = React.useState(0);
    function increment() {
        setCount(count + 1);
    }
    function decrement() {
        setCount(count - 1);
    }
  return (
    <>
    <h1>This us Use state Lecture</h1>

    <p>Count: {count}</p>
    <button onClick={increment}>Increment</button>
    <button onClick={decrement}>Decrement</button>
    </>
  )
}

export default Usestatelecture