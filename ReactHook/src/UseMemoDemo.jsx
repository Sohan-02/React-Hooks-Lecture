import React from 'react'
import { useMemo, useState } from 'react'

function UseMemoDemo() {
    const [count, setCount] = useState(0);

    const result = useMemo(() => {return count * 10;}, [count]);

    //[count] This is called the dependency array.
  return (
    <>
    <h2>Count: {count}</h2>
    <h2>Result: {result}</h2>
    <button onClick={() => setCount(count + 1)}>
      Increment
    </button>
    <button onClick={() => setCount(count - 1)}>
      Decrement
    </button>
    </>
  )
}

export default UseMemoDemo