import { useState } from 'react'
import Counter from './Counter'
import Foam from './Foam'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  const increase = () =>{
    setCount(count+1);
  }


  return (
    <>
      <div className='app'>
        <Counter count={count}/>
        <Foam onSubmitSuccess={increase}/>
      </div>
    </>
  )
}

export default App
