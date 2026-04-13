import { useState } from 'react';
import API from '../api/axios';

export default function Register() {
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  const register = async () => {
    await API.post('/auth/register',{name,email,password});
    window.location="/";
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <div className="card p-4 shadow" style={{width:"300px"}}>
        <h3 className="text-center mb-3">Register</h3>

        <input className="form-control mb-2" placeholder="Name" onChange={(e)=>setName(e.target.value)}/>
        <input className="form-control mb-2" placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/>
        <input className="form-control mb-2" type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)}/>

        <button className="btn btn-success w-100" onClick={register}>
          Register
        </button>
      </div>

    </div>
  );
}