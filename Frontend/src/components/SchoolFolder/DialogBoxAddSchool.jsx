import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const DialogBoxAddSchool = ({setAddOpenComp, setDataId, dataId,  setSchool}) => {

    const [addObject, setAddObject] = useState({name:'', isPrimary:false})

    const isEdit = dataId.length > 0 ? true : false


    const handleClose = () => {
       setAddOpenComp(false)
    }

    const handleInputAdd = (e) => {
        setAddObject((p) => ({...p, name: e.target.value}))
    }

    const handleCheckPrimary = (e) => {
        setAddObject((p) => ({...p, isPrimary: e.target.checked}))
    }

    const handleAddApi = async() => {

        const r = await axios.post('http://localhost:5000/api/schools/createSchool', addObject)
        handleClose()
    }

    const handleEditApi = async() => {
        const r = await axios.post(`http://localhost:5000/api/schools/updateSchool/${dataId}`, addObject)
        setDataId('')
        handleClose()
        
    }


    const getSchoolByParticular = async() => {
         const r = await axios.post('http://localhost:5000/api/schools/getParticularSchool', { _id: dataId })
        setAddObject(r.data.data)
    }

    useEffect(() => {
        isEdit && getSchoolByParticular()
    },[isEdit])

  return (
    <div>

      <button onClick={handleClose}> X </button>

      <input type='text' placeholder='Add School name' value={addObject?.name} onChange={(e) =>handleInputAdd(e)}/>

      <label>
        <input
          type="checkbox"
          checked={addObject?.isPrimary}
          value={addObject?.isPrimary}
          onChange={(e) => handleCheckPrimary(e)}
        />
        isPrimary
      </label>


        <button onClick={ isEdit ? handleEditApi : handleAddApi}> { isEdit ? 'Edit' : 'Add'} </button>
    </div>
  )
}

export default DialogBoxAddSchool
