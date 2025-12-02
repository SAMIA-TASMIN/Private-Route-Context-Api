import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const Registration = () => {
const {createUser} = use(AuthContext)
  const handleReg =(e)=>{
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const pass = e.target.password.value;
    createUser(email,pass)
    .then(res=>{
      console.log(res);
    })
    .catch(e=>{
      console.log(e);
    })
  }
     return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-5">Register</h2>

        <form onSubmit={handleReg} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            name='name'
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="email"
            placeholder="Email"
            name='email'
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            name='password'
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white p-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registration;

