import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

import React, { useState } from "react";
import { auth } from "../firebase/firebase.init";
import { useLocation } from "react-router";
const provider = new GoogleAuthProvider();
const Home = () => {
  const location = useLocation()
  console.log(location);
    const [e,sete]=useState("")
    const [success,setSuccess]=useState(false)
  // const handleGoogle =()=>{
  //     signInWithPopup(auth,provider)
  //     .then(result=>{
  //         const user = result.user;
  //         console.log(user.displayName);
  //     })
  //     .catch(e=>{
  //         console.log(e.message);
  //     })
  // }

  const handleForm = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email, password);
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        console.log("user",user);
        sete("")
        setSuccess(true)
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode,errorMessage);
        // ..
        sete(error.message)
        setSuccess(false)
      });
  };
  return (
    <div>
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm">
          <h2 className="text-2xl font-bold text-center mb-5">Hello This is Home Login</h2>

          <form onSubmit={handleForm} className="space-y-4">
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Login
            </button>
            <p>{e}</p>
            {
                success && <p> User Created Successfully </p>
            }
          </form>
        </div>
      </div>
      {/* <button onClick={handleGoogle} className='btn btn-secondary'>Google Login</button> */}
    </div>
  );
};

export default Home;
