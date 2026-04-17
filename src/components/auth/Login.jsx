import React from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <div className='auth-form'>
      <form>
        <h3>Login</h3>
        <div className='input-item'>
            <label>email</label>
            <input name="email" type="email" />
        </div>
        <div className='input-item'>
            <label>password</label>
            <input name="password" type="password" />
        </div>
        {/* submit button */}
        <button className='auth-button'>Login</button>
        <p>Don't have an account? <Link to="/Signup">Signup</Link></p>
      </form>
    </div>
  )
}
