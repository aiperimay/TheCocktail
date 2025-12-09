import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Header.css'
import { useState } from 'react'

function Header() {
      const [text, setText] = useState("")
  const navigate = useNavigate()

  const searchMeal = (e) => {
    if (e.keyCode == 13) {
      navigate(`/search/${text}`)
    }
  }

  return (
    <div>
        <div className="header">
          <Link to="/">
          <img className='logo' src="https://www.thecocktaildb.com/images/logo.png" alt="" />
          </Link>
          <div className="buttons">
            <button className="home">Home</button>
            <button className="api">API</button>
            <input valuo={text} onKeyDown={searchMeal} onChange={() => setText(e.target.value)}  type="text" className='Search' placeholder='Search'/>
            <h1>{text}</h1>
          </div>
        </div>
        
        
    </div>
  )
}

export default Header