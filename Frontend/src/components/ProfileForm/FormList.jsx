import React from 'react'
import Form from './Form'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

const FormList = ({ limitNumb }) => {

    const [addCompOpen, setAddCompOpen] = useState(false)
    const [allProfiles, setAllProfiles] = useState([])
    const [filterBody, setFilterbody] = useState({ limitBody: 1, skipBody: 0, searchBody: {} })
    const [editId, setEditId] = useState('')

    const handleAdd = () => {

        setAddCompOpen(true)

    }

    const handleGetProfiles = async () => {
        const r = await axios.post('http://localhost:5000/api/userProfile/getUserProfile', filterBody)
        setAllProfiles(r.data.data)
    }

    useEffect(() => {

            handleGetProfiles()
        
    }, [ filterBody])

    useEffect(() => {

        if (!addCompOpen) {
            handleGetProfiles()
        }

    }, [ addCompOpen])

    const handleSelectLimitChange = (e) => {

        setFilterbody((p) => ({ ...p, limitBody: e.target.value }))
    }

    const handleEdit = (a) => {
        setEditId(a)
        setAddCompOpen(true)
    }

    return (
        <div>

            {!addCompOpen ?
                <div>

                    <div style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center' }}>
                        <div>
                            <h3> Profile Lists </h3>
                        </div>

                        <div>
                            <input type='text' placeholder='Search By Name' />

                            <button onClick={handleAdd}> Add </button>
                        </div>
                    </div>

                    <table style={{ border: '1 px' }}>
                        <tr>
                            <th style={{ border: "1px solid black", padding: "8px" }}> username</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}> email</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}> Education</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}> MemborShip</th>

                        </tr>

                        {allProfiles.map((a) =>
                            <>
                                <tr>
                                    <td style={{ border: "1px solid black", padding: "8px" }}> {a.profileData.username}</td>
                                    <td style={{ border: "1px solid black", padding: "8px" }}> {a.email}</td>
                                    <td style={{ border: "1px solid black", padding: "8px" }}>

                                        <tr>
                                            <th style={{ border: "1px solid black", padding: "8px" }}> degree</th>
                                            <th style={{ border: "1px solid black", padding: "8px" }}> institution</th>
                                            <th style={{ border: "1px solid black", padding: "8px" }}> year</th>
                                            <th style={{ border: "1px solid black", padding: "8px" }}> cgpa</th>
                                        </tr>

                                        {a.profileData.education.map((e) =>

                                            <tr>
                                                <td style={{ border: "1px solid black", padding: "8px" }}> {e.degree}</td>
                                                <td style={{ border: "1px solid black", padding: "8px" }}> {e.institution}</td>
                                                <td style={{ border: "1px solid black", padding: "8px" }}> {e.year}</td>
                                                <td style={{ border: "1px solid black", padding: "8px" }}> {e.cgpa}</td>
                                            </tr>

                                        )}</td>


                                    <td style={{ border: "1px solid black", padding: "8px" }}>

                                        <tr>
                                            <th style={{ border: "1px solid black", padding: "8px" }}> Role Name </th>
                                            <th style={{ border: "1px solid black", padding: "8px" }}> Department Name </th>
                                        </tr>

                                        {a.memberships.map((m) =>
                                            <>

                                                <tr>

                                                    <td style={{ border: "1px solid black", padding: "8px" }}>
                                                        {m.roleData.name}
                                                    </td>

                                                    <td style={{ border: "1px solid black", padding: "8px" }}>
                                                        {m.departmentData.name}
                                                    </td>
                                                </tr>

                                            </>

                                        )}</td>


                                    <td style={{ border: "1px solid black", padding: "8px" }}> <button onClick={() => handleEdit(a._id)}> Edit </button></td>
                                    <td style={{ border: "1px solid black", padding: "8px" }}> <button> Delete </button></td>

                                </tr>
                            </>)
                        }
                    </table>

                    <div style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center' }}>

                        <div>
                            <h4> Rows Per Limit:</h4>
                        </div>

                        <div>
                            <select onChange={(e) => handleSelectLimitChange(e)} value={filterBody.limitBody}>
                                <option> Select Page </option>

                                {limitNumb.map((l) =>
                                    <>
                                        <option value={l}> {l} </option>
                                    </>)}
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex' }}>
                        <h4> Total Page :</h4>
                    </div>

                </div> : <Form setAddCompOpen={setAddCompOpen} id={editId} />}

        </div>
    )
}

export default FormList
