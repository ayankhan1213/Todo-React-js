import React, { useState } from 'react'

const App = () => {
  const handleInput = (e) => {
    setInput(e.target.value)
  }
  const handleSubmit = () => {
    setTodos([...todos, input])
    setInput("")
  }

  const del = (idx) => {
    const updated = todos.filter((_, i) => i !== idx)
    setTodos(updated)
  }
  const [input, setInput] = useState("")
  const [todos, setTodos] = useState([])
  return (
    <>
      <div className='todos'>
        <h2>Todo Web App</h2>
        <div className="container">
          <input value={input} onChange={handleInput} type="text" placeholder='Enter Todo' />
          <button onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSubmit()
            }
          }} onClick={handleSubmit}>Add</button>
        </div>

        {
          todos.map((todo, idx) => {
            return (
              <ul key={idx}>
                <li className='todo'>{todo}</li>
                <button onClick={() => {
                  del(idx)
                }}>Delete</button>
              </ul>
            )
          })
        }

      </div>




    </>
  )
}

export default App