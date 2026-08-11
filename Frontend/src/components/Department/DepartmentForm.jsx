import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addDepartment, editDepartment, findByIdDepartment } from '../../Slice/DepartmentSlice'

const DepartmentForm = ({ setAddCompOpen, id, setEditId }) => {

    const dispatch = useDispatch()
    const { departments, departmentObj, loading } = useSelector((state) => state.department)

    const [name, setName] = useState('')

    const handleCHange = (e) => {

        setName(e.target.value)
    }

    const handleSave = async () => {

        if (id.length > 0) {
            await dispatch(editDepartment({ name: name, id: id }))
        }

        else {
            await dispatch(addDepartment({ name: name }))
        }

        handleClose()
    }

    const handleClose = () => {
        setAddCompOpen(false)
        setEditId('')
    }

    useEffect(() => {

        if (id?.length > 0) {
            dispatch(findByIdDepartment(id))
        }


    }, [id])

    useEffect(() => {
        if (departmentObj) {
            setName(departmentObj.name || '')
        }

    }, [departmentObj])

    return (
        <div>

            <button onClick={handleClose}> X</button>

            <input type='text' placeholder='Department Name' value={name} onChange={(e) => handleCHange(e)} />

            <button onClick={handleSave}> {id.length > 0 ? 'Edit' : 'Save'} </button>
        </div>
    )
}

export default DepartmentForm
