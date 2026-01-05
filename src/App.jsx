import React, { useMemo, useState } from 'react'
import Greet from './Greet'
import './App.css'
const App = () => {
  const [user, setUser] = useState("")
  const [count, setCount] = useState(0)

  function Task() {
    console.log("Hello from Task")
    for (let i = 0; i < 1000000000; i++) { }
    return count
  }

  const T = useMemo(() => {
    console.log("Hello from Task")
    for (let i = 0; i < 1000000000; i++) { }
    return count
  }, [count])



  return (
    <div >
      <input type="text" onChange={(e) => {
        setUser(e.target.value)
      }} />
      <br />
      <hr />
      <h1>Hello {user}</h1>
      <h1>Task is {T}</h1>
      <button onClick={() => {
        setCount(c => c + 1)
      }}>Click Me!{count}</button>

      <Greet username={count} />
    </div>
  )
}

export default App
