import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'

export default function ProductPage(){
  const { id } = useParams()
  const [product,setProduct] = useState(null)

  useEffect(()=>{ api.getProduct(id).then(r=> setProduct(r.data)) },[id])

  if(!product) return <div>Loading...</div>

  function buyNow(){
    api.addToCart({productId: product._id, qty:1}).then(()=> window.location.href='/cart')
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <img src={product.images?.[0]} alt={product.name} className="w-full h-96 object-cover" />
        <h2 className="mt-4 text-2xl font-bold">{product.name}</h2>
        <p className="mt-2 text-gray-600">{product.description}</p>
      </div>
      <div className="p-4 bg-white rounded shadow">
        <div className="text-2xl font-bold">₹{product.price}</div>
        <div className="mt-2">Stock: {product.stock}</div>
        <div className="mt-4 flex gap-2">
          <button className="px-3 py-2 border rounded" onClick={buyNow}>Add to cart</button>
        </div>
      </div>
    </div>
  )
}