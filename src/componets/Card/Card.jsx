import React from 'react'
import './Card.css'
import { Link } from 'react-router-dom'

function Card({food}) {
  return (
        <div className="card">
          <Link to={`/cocktail/${food.idDrink}`}>
           <img src={food.strDrinkThumb} alt="" />
            <p>{food.strDrink}</p>
          </Link>           
        </div>
  
  )
}

export default Card