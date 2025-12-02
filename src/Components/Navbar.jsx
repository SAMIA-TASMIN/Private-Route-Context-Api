import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';

const Navbar = () => {

  const {user,signOutUser}=use(AuthContext)
  console.log(user);
 const handleSignOut =()=>{
  signOutUser().then(res=>{
    console.log(res);
  })
  .catch(e=>{
    console.log(e);
  })
 }
    const links = <>
    <li> <Link to="/">Home</Link> </li>
    <li> <Link to="/login">Login</Link> </li>
    <li> <Link to="/register">Register</Link> </li>
    <li> <Link to="/dashboard">Dashboard</Link> </li>
    {
      user &&  <>
      <li> <Link to="/profile">Profile</Link> </li>
    <li> <Link to="/orders">orders</Link> </li>
    
      </>
    }
    </>
    return (
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end">
   {
    user ?  <div>
      <span> {user.email} </span>
      <a onClick={handleSignOut} className="btn">SignOut</a>
    </div> : <Link to={`/login`}>Login</Link>
   }
  </div>
</div>
    );
};

export default Navbar;