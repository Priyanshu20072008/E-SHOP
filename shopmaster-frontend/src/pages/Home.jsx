import React, { useEffect, useState } from 'react'
import api from '../services/api'
import ProductCard from '../components/ProductCard'

export default function Home(){
  const [products, setProducts] = useState([])

  useEffect(()=>{
    fetchProducts()
  },[])

  async function fetchProducts(){
    const res = await api.getProducts({limit:12})
    setProducts(res.data || [])
  }

  function addToCart(p){
    api.addToCart({productId: p._id, qty:1}).then(()=> alert('Added to cart')).catch(()=> alert('Login to add'))
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Featured Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {products.map(p => <ProductCard key={p._id} product={p} onAdd={addToCart} />)}
      </div>
    </div>
  )
}