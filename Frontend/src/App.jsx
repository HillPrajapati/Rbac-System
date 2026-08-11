import React from 'react'
import Form from './components/ProfileForm/Form'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleForm from './components/Role/RoleForm';
import Page from './components/Page'

const App = () => {
  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/role" element={<RoleForm/>} />

        <Route path="/page" element={<Page />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
