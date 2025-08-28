import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'

export default function CartPage(){
  const [cart, setCart] = useState({items:[]})

  useEffect(()=>{ api.getCart().then(r=> setCart(r.data)) },[])

  if(!cart) return <div>No Items</div>

  const total = (cart.items || []).reduce((s,i)=> s + i.qty * i.product.price, 0)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <div className="space-y-4">
        {cart.items.map(i=> (
          <div className="flex items-center gap-4 bg-white p-3 rounded" key={i.product._id}>
            <img src={i.product.images?.[0]} className="h-20 w-20 object-cover" />
            <div className="flex-1">
              <div className="font-semibold">{i.product.name}</div>
              <div>Qty: {i.qty}</div>
            </div>
            <div>₹{i.product.price * i.qty}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between items-center">
        <div className="text-xl font-bold">Total: ₹{total}</div>
        <Link to="/checkout" className="px-4 py-2 border rounded">Checkout</Link>
      </div>
    </div>
  )
}