import React, { useState } from 'react'
import api from '../services/api'

export default function ProductForm(){
  const [form,setForm] = useState({name:'',price:0,stock:0,description:'',images:[]})

  function handleChange(e){
    setForm({...form, [e.target.name]: e.target.value})
  }

  async function handleSubmit(e){
    e.preventDefault()
    // For demo we assume backend accepts multipart/form-data or JSON array of image urls.
    try{
      await api.createProduct(form)
      alert('Product created')
      window.location.href = '/seller'
    }catch(e){ alert('Failed') }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded">
      <label className="block mb-2">Name <input name="name" onChange={handleChange} className="border p-1 w-full" /></label>
      <label className="block mb-2">Price <input name="price" type="number" onChange={handleChange} className="border p-1 w-full" /></label>
      <label className="block mb-2">Stock <input name="stock" type="number" onChange={handleChange} className="border p-1 w-full" /></label>
      <label className="block mb-2">Description <textarea name="description" onChange={handleChange} className="border p-1 w-full" /></label>
      <label className="block mb-2">Images (comma-separated URLs) <input name="images" onChange={(e)=> setForm({...form, images: e.target.value.split(',').map(s=>s.trim())})} className="border p-1 w-full" /></label>
      <button className="px-4 py-2 border rounded">Create</button>
    </form>
  )
}