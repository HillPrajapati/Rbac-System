import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import ModuleForm from './ModuleForm'

const ModuleList = () => {

    const [openAddForm, setopenAddForm] = useState(false)
    const [allModules, setAllModules] = useState([])
    const [editId, setEditId] = useState('')

    const handleAdd = () => {
        setopenAddForm(true)
    }

    const handleEdit = (id) => {
        setopenAddForm(true)
        setEditId(id)
    }

    const handleGetApi = async () => {

        const r = await axios.post('http://localhost:5000/api/module/getModule')
        setAllModules(r.data.data)

    }

    useEffect(() => {

        if (!openAddForm) {
            handleGetApi()
        }
    }, [openAddForm])

    return (
        <div>


            {!openAddForm ?
                <>
                    <h1> Module list </h1>

                    <table style={{ border: '1px solid black ' }}>
                        <tr>
                            <th style={{ border: "1px solid black", padding: "8px" }}> Name</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}> Permissions</th>

                        </tr>

                        {allModules.map((d) =>
                            <tr>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.name}</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}>

                                    <tr>
                                        <th style={{ border: "1px solid black", padding: "8px" }}> Name</th>
                                    </tr>

                                    {d.permission.map((p) =>

                                        <tr>
                                            <td style={{ border: "1px solid black", padding: "8px" }}> {p.name}</td>

                                        </tr>
                                    )}

                                </td>

                                <td style={{ border: "1px solid black", padding: "8px" }}> <button onClick={() => handleEdit(d._id)}> Edit </button></td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> <button onClick={() => handleDelete(d._id)}> Delete </button></td>


                            </tr>)}
                    </table>
                </>
                : <ModuleForm setopenAddForm={setopenAddForm} editId={editId} />}
            <br />

            <button onClick={handleAdd}> Add </button>
        </div>
    )
}

export default ModuleList
