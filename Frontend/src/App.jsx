import React from 'react'
import Form from './components/ProfileForm/Form'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleForm from './components/Role/RoleForm';
import Page from './components/Page'
import Register from './components/Register';
import Login from './components/Login';

const App = () => {
  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/role" element={<RoleForm/>} />

        <Route path="/page" element={<Page />} />

        <Route path="/register" element={<Register/>} />

        <Route path="/login" element={<Login/>} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
