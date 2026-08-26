import React from 'react'
import Form from './components/ProfileForm/Form'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleForm from './components/Role/RoleForm';
import Page from './components/Page'
import Register from './components/Register';
import Login from './components/Login';
import Public from './components/Private-public/Public'
import Private from './components/Private-public/Private';

const App = () => {
  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />

        <Route path="/page" element={ <Private> <Page /> </Private>} />

        <Route path="/register" element={<Public> <Register/> </Public>} />

        <Route  path="/login" element={<Public> <Login/> </Public>} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
