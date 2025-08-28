import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getUser, logout } from '../utils/auth'

export default function Navbar(){
  const user = getUser()
  const nav = useNavigate()

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">ShopMaster</Link>
        <div className="flex items-center gap-4">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          {user ? (
            <>
              {user.role === 'seller' && <Link to="/seller">Seller</Link>}
              <button className="px-3 py-1 border rounded" onClick={()=>{logout(); nav('/')}}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 border rounded">Login</Link>
              <Link to="/register" className="px-3 py-1 border rounded">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}