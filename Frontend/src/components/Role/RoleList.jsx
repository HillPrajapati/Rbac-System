import React from 'react'
import RoleForm from './RoleForm'
import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';

const RoleList = () => {

    const [addCompOpen, setAddCompOpen] = useState(false)
    const [allRoles, setAllRoles] = useState([])

    // const handleGetApi = async (onj, bool, handleAddCLick, arr) => {

    //     // const g = await axios.post('http://localhost:5000/api/role/getRole')
    //     // setAllRoles(g.data.data)
    //     // console.log(g.data.data)
    //     handleAddCLick()
    // }

  
    useEffect(() => {
    },[])

    const handleAddCLick = () => {
        setAddCompOpen(true)
    }

    return (
        <div>

            {!addCompOpen ?
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center' }}>
                        <div>
                            <h3> Role </h3>
                        </div>

                        <div>
                            <input type='text' placeholder='Search By Name' />

                            <button onClick={handleAddCLick}> Add </button>
                        </div>
                    </div>

                    <table style={{ border: '1px solid black ' }}>
                        <tr>
                            <th style={{ border: "1px solid black", padding: "8px" }}> Name</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}> CreatedAt</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}> UpdatedAt</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}> isActive</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}> isDelete</th>
                        </tr>

                        {allRoles.map((d) =>
                            <tr>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.name}</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.createdAt}</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.updatedAt}</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.isActive ? 'true' : 'false' }</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.isDeleted ? 'true' : 'false'}</td>

                            </tr>)}
                    </table>

                    <div style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center' }}>

                        <div>
                            <h4> Rows Per Limit:</h4>
                        </div>

                        <div>
                            <select>
                                <option> Select Page </option>
                                <option> 1</option>
                                <option> 2</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex' }}>
                        <h4> Total Page :</h4>
                    </div>
                </div>
                :
                <RoleForm setAddCompOpen={setAddCompOpen} />
            }


        </div>
    )
}

export default RoleList
