import axios from 'axios'
import React from 'react'
import { useState } from 'react'

const RoleForm = ({setAddCompOpen}) => {

    const [name, setName] = useState('')

    const handleCHange = (e) => {

        setName(e.target.value)
    }

    const handleSave = async() => {
         
        const r = await axios.post('http://localhost:5000/api/role/createRole', {name})
    }

  return (
    <div>

        <button onClick={() => setAddCompOpen(false)}> X</button>
       
       <input type='text' placeholder='ROle Name' onChange={(e) => handleCHange(e)}/>

       <button onClick={handleSave}> Save </button>
    </div>
  )
}

export default RoleForm
