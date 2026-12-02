import React from 'react'

import { useEffect , useState} from 'react'

function UseEffectdemo() {

  const [count, setCount] = React.useState(0);
  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 500);
  })


  return (
    <>
     <h1>I have render {count} times !</h1>
    </>
  )
}

export default UseEffectdemo