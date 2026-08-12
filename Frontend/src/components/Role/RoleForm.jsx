import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addRoleFrontend, editRoleFrontend, findByIdRoleFrontend } from '../../Slice/RoleSlice'

const RoleForm = ({setAddCompOpen, id}) => {

    const [name, setName] = useState('')

      const dispatch = useDispatch()
    const { roles, roleObj } = useSelector((state) => state.Role) 
  
    useEffect(() => {
        if(id.length >0) {
            dispatch(findByIdRoleFrontend(id))
        }
    },[id])

    
    useEffect(() => {

      if(roleObj){
         setName( roleObj.name )

      }
    }, [roleObj])

    
    const handleCHange = (e) => {

        setName(e.target.value)
    }

    const handleSave = async() => {

       if(id.length >0) {
          await dispatch(editRoleFrontend({id:id, name: name}))
       } 

       else{
        await dispatch(addRoleFrontend(name))
       }

       setAddCompOpen(false) 

    }

  return (
    <div>

        <button onClick={() => setAddCompOpen(false)}> X</button>
       
       <input type='text' placeholder='ROle Name' value={name} onChange={(e) => handleCHange(e)}/>

       <button onClick={handleSave}> {id.length>0 ? 'Edit' : 'Save'} </button>
    </div>
  )
}

export default RoleForm
