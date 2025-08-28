import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'

export default function SellerProducts(){
  const [products,setProducts] = useState([])
  useEffect(()=>{ api.api.get('/sellers/products').then(r=> setProducts(r.data)) },[])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {products.map(p => (
        <div key={p._id} className="p-4 bg-white rounded shadow">
          <div className="flex gap-4">
            <img src={p.images?.[0]} className="h-24 w-24 object-cover" />
            <div className="flex-1">
              <div className="font-semibold">{p.name}</div>
              <div>Stock: {p.stock}</div>
            </div>
            <div className="flex flex-col gap-2">
              <Link to={`/seller/edit/${p._id}`} className="text-sm underline">Edit</Link>
              <button className="text-sm border px-2 py-1">Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}