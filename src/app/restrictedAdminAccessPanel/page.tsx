"use client";
import React, { useState } from 'react';
import { supabase } from '../supabase/supabase';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash, faPen, faTimes } from '@fortawesome/free-solid-svg-icons';
import { Product } from '../Data/Data';
import { verifyAdmin } from '../actions/adminAuth';

interface Orders {
  date: string;
  name: string;
  quantity: number;
  price: number;
}

export default function AdminPage() {
  const [isAuth, setIsAuth] = useState(false);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Orders[]>([]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', price: 0, stock: 0, ImgURL: '' });

  const fetchData = async () => {
    const { data: prod } = await supabase.from('Products').select('*');
    const { data: ord } = await supabase.from('Orders').select('*');
    setProducts(prod || []);
    setOrders(ord || []);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const isAuthenticated = await verifyAdmin(email, pass);

      if (isAuthenticated) {
        const { error: authError } = await supabase.auth.signInWithPassword({
          email: email,
          password: pass,
        });
        if (authError) {
          alert("Supabase Database Auth Failed: " + authError.message);
          return;
        }
        setIsAuth(true);
        await fetchData();
      } else {
        alert("Invalid Credentials");
      }
    } catch (error) {
      console.error("Auth error:", error);
      alert("An error occurred during login.");
    }
  };

  const saveProduct = async () => {
    const parsedPrice = Number(formData.price);
    const parsedStock = Number(formData.stock);

    if (!formData.name.trim()) {
      alert("Product name cannot be empty.");
      return;
    }
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      alert("Price must be a valid positive number greater than 0.");
      return;
    }
    if (isNaN(parsedStock) || parsedStock < 0) {
      alert("Stock must be a valid non-negative number.");
      return;
    }
    if (!formData.ImgURL.trim()) {
      alert("Product Image URL cannot be empty.");
      return;
    }

    const cleanPayload = {
      name: formData.name.trim(),
      price: parsedPrice,
      stock: parsedStock,
      ImgURL: formData.ImgURL.trim()
    };

    if (editingId) {
      const { error } = await supabase.from('Products').update(cleanPayload).eq('id', editingId);
      if (!error) {
        setEditingId(null);
        setShowForm(false);
        fetchData();
      } else alert("Error updating: " + error.message);
    } else {
      const { error } = await supabase.from('Products').insert([cleanPayload]);
      if (!error) {
        setShowForm(false);
        fetchData();
      } else alert("Error adding: " + error.message);
    }
    setFormData({ name: '', price: 0, stock: 0, ImgURL: '' });
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setFormData({ name: product.name, price: product.price, stock: product.stock, ImgURL: product.ImgURL });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', price: 0, stock: 0, ImgURL: '' });
  };

  if (!isAuth) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-100 p-4">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm">
          <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
          <input className="border w-full p-3 rounded-lg mb-4" type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
          <input className="border w-full p-3 rounded-lg mb-6" type="password" placeholder="Password" onChange={(e) => setPass(e.target.value)} />
          <button className="bg-primary text-white w-full py-3 rounded-lg font-bold hover:bg-lime-700">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Products</h2>
          <button
            onClick={() => { if (showForm) closeForm(); else setShowForm(true); }}
            className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700"
          >
            {showForm ? "Cancel" : "+ Add Product"}
          </button>
        </div>

        {showForm && (
          <div className="bg-gray-50 p-6 rounded-xl mb-6 border border-gray-200 relative">
            <button onClick={closeForm} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <FontAwesomeIcon icon={faTimes} />
            </button>
            <h3 className="font-bold mb-4">{editingId ? "Edit Product" : "New Product Details"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className="border p-3 rounded-lg" placeholder="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
              <input className="border p-3 rounded-lg" type="number" placeholder="Price" value={formData.price ?? ''} onChange={e => setFormData({ ...formData, price: e.target.value === '' ? 0 : Number(e.target.value) })} />
              <input className="border p-3 rounded-lg" type="number" placeholder="Stock" value={formData.stock ?? ''} onChange={e => setFormData({ ...formData, stock: e.target.value === '' ? 0 : Number(e.target.value) })} />
              <input className="border p-3 rounded-lg" placeholder="Image URL" value={formData.ImgURL} onChange={e => setFormData({ ...formData, ImgURL: e.target.value })} />
            </div>
            <button onClick={saveProduct} className="mt-4 bg-primary text-white px-6 py-2 rounded-lg font-bold">
              {editingId ? "Update Product" : "Save Product"}
            </button>
          </div>
        )}

        <div className="overflow-x-auto border rounded-lg">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 uppercase text-xs">
              <tr><th className="p-4">Name</th><th className="p-4">Price</th><th className="p-4">Stock</th><th className="p-4">Image URL</th><th className="p-4">Actions</th></tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium">{p.name}</td>
                  <td className="p-4">Rs. {p.price}</td>
                  <td className="p-4">{p.stock}</td>
                  <td className="p-4 truncate max-w-[150px]">{p.ImgURL}</td>
                  <td className="p-4 flex gap-2">
                    <button className="text-blue-600" onClick={() => startEdit(p)}><FontAwesomeIcon icon={faPen} /></button>
                    <button className="text-red-600" onClick={async () => {
                      await supabase.from('Products').delete().eq('id', p.id);
                      fetchData();
                    }}><FontAwesomeIcon icon={faTrash} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mb-4">Customer Orders</h2>
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 uppercase text-xs">
            <tr><th className="p-4">Date</th><th className="p-4">Name</th><th className="p-4">Qty</th><th className="p-4">Price</th></tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={i} className="border-b">
                <td className="p-4">{o.date}</td>
                <td className="p-4">{o.name}</td>
                <td className="p-4">{o.quantity}</td>
                <td className="p-4">Rs. {o.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}