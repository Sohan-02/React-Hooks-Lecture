import React from 'react'

function Eventlecture() {

    function buttonclicked() {
        alert('Form is submitted!');
    }

     function demomouseover() {
        alert('Mouse is over');
    }
  return (
    <>


    <button onClick={buttonclicked}> Click</button>
    <button onClick={()=>alert('This is inline function')}> submit button</button>
    <button onClick={()=>console.log('This is react')}> submit button</button>
    
       
        <h1>Welcome to event lecture</h1>
        <button>submit</button>
       
       <br />
       <br />
         <button onClick={buttonclicked}>Click</button>
         <br />
         <button onDoubleClick={buttonclicked}>Double Click</button>
         <br />
         <button onMouseEnter={buttonclicked}>Mouse Enter</button>
         <br />
         <button onMouseLeave={buttonclicked}>Mouse Leave</button>
         <br />
         <button onMouseOver={buttonclicked}>Mouse Over</button>
         <br />
         <button onMouseOut={buttonclicked}>Mouse Out</button>
         <br />
         <button onMouseDown={buttonclicked}>Mouse Down</button>
         <br />
         <button onMouseUp={buttonclicked}>Mouse Up</button>
         <br />
         <button onContextMenu={buttonclicked}>context menu</button>
         <br />
         
<p onMouseOver={demomouseover} onDoubleClick={buttonclicked}>Welcome to page</p>
       
       
    </>
  )
}

export default Eventlecture