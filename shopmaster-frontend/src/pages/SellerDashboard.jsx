import React from 'react'
import { Link } from 'react-router-dom'
import SellerProducts from './SellerProducts'

export default function SellerDashboard(){
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Seller Dashboard</h1>
        <Link to="/seller/add" className="px-3 py-1 border rounded">Add Product</Link>
      </div>
      <SellerProducts />
    </div>
  )
}