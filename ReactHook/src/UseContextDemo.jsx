import React from 'react'
import{ createContext, useContext} from 'react'

//create context
const NameContext = createContext();
function Student() {
    const name = useContext(NameContext);
    return(<h1>My name is{name}</h1>);
}

//main function component
function UseContextDemo() {
  return (
    //context provider
    <NameContext.Provider value="Rohan">
      <Student />
    </NameContext.Provider>
  )
}

export default UseContextDemo