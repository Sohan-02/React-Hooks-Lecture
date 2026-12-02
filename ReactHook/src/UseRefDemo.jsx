import React from 'react'
import { useRef } from 'react'

export default function UseRefDemo() {

    const constRef = useRef(0);
    function increase() {
        constRef.current = constRef.current + 1;
        console.log(constRef.current);
    }
  return (
    <>
    <button onClick={increase}>
      Increase
    </button>
    </>
  )
}
