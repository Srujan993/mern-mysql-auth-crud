import { useEffect, useState } from 'react';
import API from '../api/axios';

export default function Dashboard() {
  const [items,setItems]=useState([]);
  const [title,setTitle]=useState('');

  const fetchItems = async () => {
    const res = await API.get('/items');
    setItems(res.data);
  };

  const addItem = async () => {
    if (!title) return;
    await API.post('/items',{title});
    setTitle("");
    fetchItems();
  };

  const deleteItem = async (id) => {
    await API.delete(`/items/${id}`);
    fetchItems();
  };

  useEffect(()=>{ fetchItems(); },[]);

  return (
    <div className="container mt-5">

      <h2 className="mb-4">Dashboard</h2>

      <div className="input-group mb-3">
        <input 
          className="form-control"
          value={title}
          placeholder="New Task"
          onChange={(e)=>setTitle(e.target.value)}
        />
        <button className="btn btn-primary" onClick={addItem}>
          Add
        </button>
      </div>

      {items.map(item=>(
        <div key={item.id} className="card p-3 mb-2 d-flex justify-content-between flex-row">
          <span>{item.title}</span>
          <button className="btn btn-danger btn-sm" onClick={()=>deleteItem(item.id)}>
            Delete
          </button>
        </div>
      ))}

    </div>
  );
}