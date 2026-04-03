import { useState } from 'react'
import './App.css'

function App() {

  const [fullname, setFullname] = useState('')
  const [username, setUsername] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission logic here

    fetch('http://localhost:3000/user', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ fullname, username, age, gender })
    })
    .then(res => res.json())
    .then(data => console.log(data));

    console.log(JSON.stringify({ fullname, username, age, gender }));

  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Input Fullname */}
      <label>Fullname</label>
      <input type='text' value={fullname} onChange={(e) => setFullname(e.target.value)} />
      <br />
      {/* Input username */}
      <label>Username</label>
      <input type='text' value={username} onChange={(e) => setUsername(e.target.value)} />
      <br />
      {/* Input age */}
      <label>Age</label>
      <input type='text' value={age} onChange={(e) => setAge(e.target.value)} />
      <br />
      {/* Input gender */}
      <label>gender</label>
      <input type='text' value={gender} onChange={(e) => setGender(e.target.value)} />
      <br />
      <button type='submit'>Submit</button>
    </form>
  )
}

export default App
