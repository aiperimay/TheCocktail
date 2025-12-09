import React, { useState } from 'react'
import "./Welcome.css"
import { useNavigate } from 'react-router-dom'


function Welcome() {

     const [text, setText] = useState("")
  const navigate = useNavigate()

  const searchMeal = (e) => {
    if (e.keyCode == 13) {
      navigate(`/search/${text}`)
    }
  }

  return (
    <div>
             <div className="textt">
            <img className='svg' src="	https://www.thecocktaildb.com/images/cocktail_left.png" alt="" />
            <h1>Welcome to TheMealDB</h1>
            "Welcome to TheCocktailDB: An open, crowd-sourced database of recipes from around the world."
            <br />
            <p>We also offer a <a href='https://www.thecocktaildb.com/api.php'> free cocktail API</a> for anyone wanting to use it.</p>
            <br/>
            <button className='free-api'>Free API</button>
            <button className='go-premium'>Go Premium</button>
            <br />
            <p>Click above to upgrade the free Cocktail API to premium for $10 lifetime one-off
            Currently 248 supporters.</p>
            <img className='svg1' src="	https://www.thecocktaildb.com/images/cocktail_left.png" alt="" />
            <hr />
            <input value={text} onKeyDown={searchMeal} onChange={(e) => setText(e.target.value)} type="text" className="search" placeholder='Search for a Meal...'/>
            <h4>
              <img src="	https://www.thecocktaildb.com/images/icons/cocktail-logo.png" alt="" /> Total Drinks: 636 
              <img src="https://www.thecocktaildb.com/images/icons/ingredient-logo.png" alt="" /> Total Ingredients: 489 
              <img src="https://www.thecocktaildb.com/images/icons/image2.png" alt="" /> Drink Images: 636(93cc)
            </h4>
          </div>
        <hr />
        <h2>{text}</h2>
    </div>
  )
}

export default Welcome