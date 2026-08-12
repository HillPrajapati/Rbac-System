import React from 'react'
import RoleForm from './RoleForm'
import { useNavigate } from "react-router-dom";
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { deletRoleFrontend, getRoleFrontend } from '../../Slice/RoleSlice';
import { useDispatch, useSelector } from 'react-redux';

const RoleList = ({ limitNumb }) => {

    const [addCompOpen, setAddCompOpen] = useState(false)
    const [ filterBody, setFilterBody] = useState({limitBody:1, skipBody:0})
    const [editId, setEditId] =  useState('')

    const dispatch = useDispatch()
    const { roles, count } = useSelector((state) => state.Role)

    let finalCount = Math.ceil( count / filterBody.limitBody)
    const ArrOfFinalCount = Array.from({length: finalCount}, (_,i) => i )


    const handleGetApi = async () => {
        await dispatch(getRoleFrontend(filterBody))
    }

    useEffect(() => {

        handleGetApi()
    }, [filterBody])

    const handleAddCLick = () => {
        setAddCompOpen(true)
    }

    const handleLimitChange = (e) => {
        setFilterBody((p) => ({...p, limitBody: e.target.value, skipBody:0}))
    }

    const handleButtonCount = (a) => {
         setFilterBody((p) => ({...p, skipBody:a}))
    }

    const handleEdit = (d) => {
        setAddCompOpen(true)
         setEditId(d)
    }

    const handleDelete = async(d) => {
        await dispatch(deletRoleFrontend(d))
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

                        {roles.map((d) =>
                            <tr>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.name}</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.createdAt}</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.updatedAt}</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.isActive ? 'true' : 'false'}</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> {d.isDeleted ? 'true' : 'false'}</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> <button onClick={() =>handleEdit(d._id)}> Edit </button></td>
                                <td style={{ border: "1px solid black", padding: "8px" }}> <button onClick={() => handleDelete(d._id)}> Delete </button></td>


                            </tr>)}
                    </table>

                    <div style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center' }}>

                        <div>
                            <h4> Rows Per Limit:</h4>
                        </div>

                        <div>
                            <select onChange={(e) =>handleLimitChange(e)}>
                                        <option> Select Page </option>
                                
                                {limitNumb.map((p) =>
                                    <>
                                        <option value={p}> {p}</option>
                                    </>)}
                            </select>
                        </div>
                    </div>

                    {ArrOfFinalCount.map((a) => (
                        <button onClick={() => handleButtonCount(a)}> {a} </button>
                    ))}

                    <div style={{ display: 'flex' }}>
                        <h4> Total count : {count} </h4>
                    </div>
                </div>
                :
                <RoleForm setAddCompOpen={setAddCompOpen} id={editId} />
            }


        </div>
    )
}

export default RoleList
