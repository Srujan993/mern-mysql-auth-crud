import { useState } from 'react';
import API from '../api/axios';

export default function Login() {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  const login = async () => {
    const res = await API.post('/auth/login',{email,password});
    localStorage.setItem("token", res.data.token);
    window.location="/dashboard";
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      
      <div className="card p-4 shadow" style={{width:"300px"}}>
        <h3 className="text-center mb-3">Login</h3>

        <input className="form-control mb-2" placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/>
        <input className="form-control mb-2" type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)}/>

        <button className="btn btn-primary w-100" onClick={login}>
          Login
        </button>

        <a href="/register" className="text-center mt-2">Register</a>
      </div>

    </div>
  );
}