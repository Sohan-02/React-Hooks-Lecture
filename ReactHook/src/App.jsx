import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Eventlecture from './Eventlecture'
import Eventlecture2 from './Eventlecture2'
import Usestatelecture from './Usestatelecture'
import './App.css'
import UseEffectdemo from './UseEffectdemo'
import UseContextDemo from './UseContextDemo'
import UseReducerDemo from './UseReducerDemo'
import UseMemoDemo from './UseMemoDemo'
import UseRefDemo from './UseRefDemo'

import UseCallbackDemo from './UseCallbackDemo'
import ConditionRendering from './ConditionRendering'
import ConditionRendering2 from './ConditionRendering2'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Eventlecture />

    <Eventlecture2 />

    <Usestatelecture/>    

    <UseEffectdemo/>

    <UseContextDemo/>

    <UseReducerDemo/>

    <UseMemoDemo/>

    <UseRefDemo/>

    <UseCallbackDemo/>
    <ConditionRendering/>
    <ConditionRendering2/>
      </>
  )
}

export default App
