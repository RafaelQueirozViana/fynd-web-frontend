import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Header from "../Components/Header/Header"
import Login from '../Pages/Login/Login';
import WebpageLayout from '../Components/WebpageLayout'
import Admin from '../Pages/Admin/Admin'
import Home from '../Pages/Home/Home'



export default function Router() {
  const isLogged = sessionStorage.getItem("isLogged");

  return (

      <BrowserRouter>

        <Header />  
    
        <Routes>
    <Route path='/' element={<WebpageLayout><Home/></WebpageLayout>}></Route>

          <Route
            path="/admin"
            element={ isLogged ? 
              <WebpageLayout>
                <Admin/>
              </WebpageLayout>
              : 
              <Navigate to="/login"/>
            }
          ></Route>

          <Route path="/login" element={!isLogged ? <WebpageLayout><Login/></WebpageLayout> : <Navigate to="/admin"/> }></Route>

          <Route path="*" element={<div>HTTP 404 - Not Found</div>}></Route>
        </Routes>
      </BrowserRouter>
  )
}
