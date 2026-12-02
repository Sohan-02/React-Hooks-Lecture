import React from 'react'


export default function ConditionRendering2() {

    const userpresent = false;
    



  return (
    <>
    <div>
    {userpresent ? <h1>user is on home page</h1> : <h1>user is not in home page</h1>}
    </div>
    </>
  )
}
