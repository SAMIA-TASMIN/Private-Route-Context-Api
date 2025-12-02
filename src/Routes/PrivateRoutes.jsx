import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoutes = ({children}) => {
    const location =useLocation()
    console.log(location);
    const {user,loader} = use(AuthContext)
    if(loader){
        return <span className="loading loading-spinner text-error"></span>
    }
    if(!user){
        return <Navigate state={location?.pathname} to='/login'></Navigate>
       
    }

    return children
};

export default PrivateRoutes;