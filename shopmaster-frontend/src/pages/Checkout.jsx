import React from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Checkout(){
  const nav = useNavigate()

  async function handleCheckout(){
    try{
      await api.checkout({paymentMethod: 'mock'})
      alert('Order placed')
      nav('/orders')
    }catch(e){ alert('Checkout failed') }
  }

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded">
      <h2 className="text-xl font-bold mb-4">Checkout (Mock)</h2>
      <p>Payment: Mock payment will be used for demo. Orders will be created and stock decremented by backend.</p>
      <div className="mt-4">
        <button className="px-4 py-2 border rounded" onClick={handleCheckout}>Place Order</button>
      </div>
    </div>
  )
}