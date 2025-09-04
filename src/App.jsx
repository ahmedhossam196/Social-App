import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import NotFound from './components/NotFound/NotFound';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import Profile from './components/Profile/Profile';
import Home from './components/Home/Home';
import UserContextProvider from './Context/UserContext';
import ProtectedRout from './components/protectedRout/protectedRout';
import PostContextProvider from './Context/postContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"


const query = new QueryClient();


const x = createBrowserRouter([
  
  {path:"" , element: <Layout/> , children:[
    
    {index: true , element: (
    <ProtectedRout>
    <Home/>
    </ProtectedRout>
 
  )},
     {path:"Profile" , element:(
    <ProtectedRout>  
    <Profile/> 
    </ProtectedRout> 
    )
    
      },
    {path:"Register" , element: <Register/>},
    {path:"Login" , element: <Login/>},
    {path:"*" , element: <NotFound/>},
  ]}

])

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <UserContextProvider>
      <PostContextProvider>
        <QueryClientProvider  client={query}>
     <RouterProvider router={x}></RouterProvider>
     <ReactQueryDevtools/>
     </QueryClientProvider>
     </PostContextProvider>
    </UserContextProvider> 
    </>
  )
}
 
export default App
