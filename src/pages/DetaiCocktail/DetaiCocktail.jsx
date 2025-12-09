import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate, useParams } from 'react-router-dom'

import "./DetaiCocktail.css"
import apiClient from '../../axios/apiClient'

const IMAGES = "https://www.thecocktaildb.com/images/ingredients/"



function DetaiCocktail() {
  const {id} = useParams()
  const [info, setInfo] = useState({})
  const navigate = useNavigate()



  async function getDetailMeal() {
    try {
      const res = await apiClient.get(`lookup.php?i=${id}`)
      console.log(res)
      console.log(res.data.drinks)
      setInfo(res.data.drinks[0])
    } catch (error) {
    }    
  }
  useEffect(() => {
    getDetailMeal()
  }, [id])

  let array = []
  for (let i = 1; i <= 20; i++) {
    let nameIng = info["strIngredient"+i]
    if (nameIng){
      array.push({name: nameIng})
    }
  }
  console.log(array)

  function setId() {
    let changetID = Number(id) + 1
    navigate(`/cocktail/${changetID}`)
  }
  function setID() {
    let changetID = Number(id) - 1
    navigate(`/cocktail/${changetID}`)
  }

  return (
    <div className='detail-cocktail'>
      <div className="top">
        <h1>{info.strMeal}</h1>
         <div className="flags">
        <img onClick={() => setId()} src="https://www.thecocktaildb.com/images/icons/Arrow-Left.png" alt="" className="left" />
        <img onClick={() => setID()} src="https://www.thecocktaildb.com/images/icons/Arrow-Right.png" alt="" className="right" />
      </div>
      </div>
      <div className="center">
        <div className="left">
          <img src={info.strMealThumb}/>
        </div>
        <div className="right">
          {
            array.map((item, index) => (
              <div key={index}>
                <Link to={`/ingredient/${item.name}`}>
                 <img src={`${IMAGES}/${item.name}.png`}/>
                </Link>
               
              </div>
            ))
          }
        </div>
      </div>
      <div className="end">
        {/* <h1>Instructions</h1> */}
        <p> 
          {info.strInstructions}
        </p>
      </div>

    </div>
  )
}

export default DetaiCocktail