import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({product, onAdd}){
  return (
    <div className="border rounded p-3 bg-white">
      <img src={product.images?.[0] || '/placeholder.png'} alt={product.name} className="h-40 w-full object-cover" />
      <h3 className="mt-2 font-semibold text-lg">{product.name}</h3>
      <p className="text-sm text-gray-600">{product.sellerName}</p>
      <div className="flex justify-between items-center mt-2">
        <div className="font-bold">₹{product.price}</div>
        <div className="flex gap-2">
          <Link to={`/product/${product._id}`} className="text-sm underline">View</Link>
          <button className="text-sm px-2 py-1 border rounded" onClick={() => onAdd(product)}>Add</button>
        </div>
      </div>
    </div>
  )
}