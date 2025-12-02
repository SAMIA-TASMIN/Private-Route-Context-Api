import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './LayOutes/Root.jsx';
import Home from './Components/Home.jsx';
import Login from './Components/Login.jsx';
import Registration from './Components/Registration.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
import Orders from './Components/Orders.jsx';
import Profile from './Components/Profile.jsx';
import Dashboard from './Components/Dashboard.jsx';
import PrivateRoutes from './Routes/PrivateRoutes.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
    
        { index: true, Component: Home },
        {path:'/login',Component:Login},
        { path:"/register", Component:Registration},
        {path:'/orders',Component:Orders},
        {
          path:'/profile',
          Component:Profile
        },
        {path:'/dashboard',
          element: <PrivateRoutes> <Dashboard></Dashboard> </PrivateRoutes> }
     
    ]
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
     <RouterProvider router={router} />,
   </AuthProvider>
  </StrictMode>,
)
