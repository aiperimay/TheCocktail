import React, { useEffect, useState } from 'react'

import Welcome from '../../componets/Welcome/Welcome'
import apiClient from '../../axios/apiClient'
import ProductList from '../../componets/ProductlList/ProductList'

function Home() {
  const [product, setProduct] = useState([])

  async function getProduct() {
    try {
      const res = await apiClient.get("/search.php?s=a")  
      console.log(res.data.drinks)
      setProduct(res.data.drinks)  
      return res.data.drinks
    } catch (error) {
      console.error(error)
    }    
  }

  console.log(product);
  

  useEffect(() => {
    getProduct()
  }, [])

  return (
    <div>
      <Welcome/>
      <ProductList data={product}/>
      
    </div>
  )
}

export default Home