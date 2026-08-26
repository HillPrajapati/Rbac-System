import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const ModuleForm = ({ setopenAddForm, editId }) => {

  const [moduleForm, setModuleForm] = useState({ name: '', permission: [] })
  const [permName, setPermName] = useState('')

  const handleChange = (e) => {
    setModuleForm((p) => ({ ...p, name: e.target.value }))
  }

  const handleChangeP = (e) => {
    setPermName(e.target.value)
  }

  const handlePermissionChange = (e) => {

    setModuleForm((p) => {
      return ({ ...p, permission: [...p.permission, { name: permName }] })
    })
    setPermName('')
  }

  const handleSave = async () => {

    if (editId) {
      const r = await axios.post('http://localhost:5000/api/module/editModule', { ...moduleForm, id: editId })
      setopenAddForm(false)

    }

    else {

      const r = await axios.post('http://localhost:5000/api/module/createModule', moduleForm)
      setopenAddForm(false)
    }

    setModuleForm({ name: '', permission: [] })

  }

  const handleByIdResponse = async () => {

    const r = await axios.post('http://localhost:5000/api/module/editById', { id: editId })
    setModuleForm({name: r.data.data.name, permission: r.data.data.permission})
  }

  const handleCancel= (p) => {
      
    let filter = moduleForm.permission.filter((f)=> f !== p)
    setModuleForm((p) => ({...p, permission: filter}))
  }

  useEffect(() => {
    if (editId) {
      //api call kro
      handleByIdResponse()
      //setmodule ma set
    }
  }, [editId])


  return (
    <div>

      <button onClick={() => setopenAddForm(false)}> X </button>

      <h1> Module Form </h1>

      <input type='text' placeholder='module Name' value={moduleForm.name} onChange={(e) => handleChange(e)} />

      <input type='text' placeholder='enter Permission' value={permName} onChange={(e) => handleChangeP(e)} />

      <button onClick={handlePermissionChange}> Add </button>
      {moduleForm.permission.map((p) => (
        <div style={{display:'flex' , alignItems:'center'}}>
          <h3> {p.name} </h3> 
          <button onClick={() =>handleCancel(p)}> X </button>
        </div>
      ))}

      <br /><br />
      <button onClick={handleSave}> {editId ? 'Edit' : 'Save'} </button>


    </div>
  )
}

export default ModuleForm



