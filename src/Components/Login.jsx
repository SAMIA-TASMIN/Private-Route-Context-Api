import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { useLocation, useNavigate } from 'react-router';

const Login = () => {
  const {signin}=use(AuthContext);
  const navigate =useNavigate()
  const location = useLocation()
  console.log(location);
  const handleLog=(e)=>{
    e.preventDefault()
    const email = e.target.email.value;
    const pass=e.target.password.value;


    signin(email,pass)
    .then(r=>{
       navigate(location?.state || '/')
      console.log(r.user);
     
    })
    .catch(e=>{
      console.log(e);
    })

  }
     return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-5">Login</h2>

        <form onSubmit={handleLog} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            name='email'
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="password"
            name='password'
            placeholder="Password"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;


