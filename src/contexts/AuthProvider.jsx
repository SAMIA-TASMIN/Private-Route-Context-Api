import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../firebase/firebase.init";

const AuthProvider = ({ children }) => {

    const [user,setUser]=useState(null)
    const [loader,setLoader]=useState(true)

  const createUser = (email, pass) => {
    setLoader(true)
    return createUserWithEmailAndPassword(auth, email, pass);
  };

  const signin=(e,p)=>{
    setLoader(true)
    return signInWithEmailAndPassword(auth,e,p)
  }

const signOutUser =()=>{
    setLoader(true)
    return signOut(auth)
}

useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,u=>{
        console.log('inside the useEffect',u);
        setUser(u)
        setLoader(false)
    })
    return ()=> {
        unsubscribe()
    }
},[])
  const info = {
    createUser,
    loader,
    user,
    signin,signOutUser
  };
  return <AuthContext value={info}>{children}</AuthContext>;
};

export default AuthProvider;
