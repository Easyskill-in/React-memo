import React, { useEffect } from 'react'
import { fethchProducts } from './Store/ProductSlice.jsx'
import { useDispatch, useSelector } from 'react-redux'
import Loading from './Loading.jsx'

import './App.css'

const App = () => {
  const { products, isLoading, error } = useSelector(state => state.Product)
  console.log(products)
  console.log(isLoading)
  console.log(error)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fethchProducts())
  }, [])

  if (isLoading) {
    return <Loading />
  }
  return (
    <div>
      <h1>Products</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div className='products'>
        {products.map(product => (
          <div className='product' key={product.id}>
            <img src={product.image} alt={product.title} />
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
