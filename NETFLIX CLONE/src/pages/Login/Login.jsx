import React, { useState } from 'react'
import './Login.css'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [signState, setSignState] = useState("Sign In")
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const user_auth = (e) => {
    e.preventDefault()
    sessionStorage.setItem('loggedIn', 'yes')
    navigate('/')
  }

  return (
    <div className='login'>
      <div className='login-header'>
        <h2 style={{ color: '#fff' }}>MovieBox (student demo)</h2>
      </div>

      <div className='login-form-container'>
        <div className='login-form'>
          <h1>{signState}</h1>
          <form onSubmit={user_auth}>
            {signState === "Sign Up" && (
              <div className='form-group'>
                <input type="text" placeholder="Your Name" value={name}
                  onChange={(e) => setName(e.target.value)} required />
              </div>
            )}
            <div className='form-group'>
              <input type="text" placeholder="Enter your username or Email" value={email}
                onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className='form-group'>
              <input type="password" placeholder="Enter password" value={password}
                onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className='signin-btn'>{signState}</button>
          </form>

          <div className='signup-link'>
            {signState === "Sign In" ? (
              <p>New here? <span onClick={() => setSignState("Sign Up")} style={{ cursor: "pointer", color: "#fff" }}>Sign up now</span></p>
            ) : (
              <p>Already have account? <span onClick={() => setSignState("Sign In")} style={{ cursor: "pointer", color: "#fff" }}>Sign in now</span></p>
            )}
          </div>

          <div className='recaptcha'>
            <p>Demo only. Do not enter a real password.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login