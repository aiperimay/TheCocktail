import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import "./Welcom.css"
import Card from '../../componets/Card/Card'
import apiClient from '../../axios/apiClient'

function Welcom() {
    const {text} = useParams()
    const [drinks, setDrinks] = useState([])

    async function getSearchDrinks() {
        try {
            const res = await apiClient.get(`/search.php?s=${text}`)
            console.log(res)
            setDrinks(res.data.drinks)
        } catch (error) {
            
        }
    }
    useEffect(() => {
        getSearchDrinks()
    }, [])

  return (
    <div>
      <div className="container">
          { 
            drinks.map((item) => (
                <Card key={item.idDrink} food={item}/>
            )) 
        }
      </div>
    </div>
  )
}
export default Welcom
