import React from 'react'
import Card from '../../componets/Card/Card'
import './ProductList.css'

function ProductList({data}) {
  return (
    <div className='popular-drinks'>
        <p>Popular Drinks</p>
        <div className="productlist">
          {
            data?.map((item) => (
              <Card key={item.idDrink} food={item}/>
            ))
          }
        </div>
    </div>
  )
}

export default ProductList