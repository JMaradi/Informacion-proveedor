import React, { useState, useEffect } from 'react'
import { Toaster, toast } from 'react-hot-toast'

function App() {
  const [proveedores, setProveedores] = useState(() => {
    const datos = localStorage.getItem('proveedores')
    return datos ? JSON.parse(datos) : []
  })

  const [form, setForm] = useState({
    nombre: '',
    contacto: '',
    direccion: '',
    telefono: '',
    email: ''
  })

  const [editId, setEditId] = useState(null)

  useEffect(() => {
    localStorage.setItem('proveedores', JSON.stringify(proveedores))
  }, [proveedores])

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'telefono') {
      const soloNumeros = value.replace(/\D/g, '')
      setForm({ ...form, [name]: soloNumeros })
    } else {
      setForm({ ...form, [name]: value })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (Object.values(form).some(val => val === '')) {
      toast.error('Todos los campos son obligatorios')
      return
    }

    if (editId) {
      setProveedores(proveedores.map(p => p.id === editId ? { id: editId, ...form } : p))
      toast.success('Proveedor editado correctamente')
      setEditId(null)
    } else {
      setProveedores([...proveedores, { id: Date.now(), ...form }])
      toast.success('Proveedor agregado correctamente')
    }

    setForm({ nombre: '', contacto: '', direccion: '', telefono: '', email: '' })
  }

  const handleDelete = (id) => {
    setProveedores(proveedores.filter(p => p.id !== id))
    toast.success('Proveedor eliminado correctamente')
  }

  const handleEdit = (p) => {
    setForm({ nombre: p.nombre, contacto: p.contacto, direccion: p.direccion, telefono: p.telefono, email: p.email })
    setEditId(p.id)
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <Toaster position="top-right" reverseOrder={false} />
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Gestión de Proveedores</h1>

      <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400" />
          <input name="contacto" placeholder="Contacto" value={form.contacto} onChange={handleChange} className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400" />
          <input name="direccion" placeholder="Dirección" value={form.direccion} onChange={handleChange} className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400" />
          <input name="telefono" type="tel" placeholder="Teléfono" value={form.telefono} onChange={handleChange} className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400" />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400 md:col-span-2" />
        </div>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold p-3 mt-4 w-full rounded">
          {editId ? 'Guardar Cambios' : 'Agregar Proveedor'}
        </button>
      </form>

      <table className="w-full border border-gray-300 rounded-lg overflow-hidden shadow-md">
        <thead className="bg-gray-200">
          <tr>
            <th className="border-b p-3 text-left">Nombre</th>
            <th className="border-b p-3 text-left">Contacto</th>
            <th className="border-b p-3 text-left">Dirección</th>
            <th className="border-b p-3 text-left">Teléfono</th>
            <th className="border-b p-3 text-left">Email</th>
            <th className="border-b p-3 text-left">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {proveedores.map((p, index) => (
            <tr key={p.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50 hover:bg-gray-100'}>
              <td className="border-b p-3">{p.nombre}</td>
              <td className="border-b p-3">{p.contacto}</td>
              <td className="border-b p-3">{p.direccion}</td>
              <td className="border-b p-3">{p.telefono}</td>
              <td className="border-b p-3">{p.email}</td>
              <td className="border-b p-3 flex gap-2">
                <button onClick={() => handleEdit(p)} className="bg-yellow-500 hover:bg-yellow-600 text-white p-1 rounded">Editar</button>
                <button onClick={() => handleDelete(p.id)} className="bg-red-500 hover:bg-red-600 text-white p-1 rounded">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App