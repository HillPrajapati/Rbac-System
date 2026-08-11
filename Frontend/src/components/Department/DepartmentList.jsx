import React from 'react'
import DepartmentForm from './DepartmentForm'
import { deleteDepartmentInFrontend, getDepartments } from '../../Slice/DepartmentSlice'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { useEffect } from 'react'


const DepartmentList = ({ limitNumb }) => {

    const [addCompOpen, setAddCompOpen] = useState(false)
    const [filterData, setFilterData] = useState({

        limitBody: 1, skipBody: 0, searchBody: {}
    })
    const [editId, setEditId] = useState('')

    const dispatch = useDispatch()
    const { departments, loading, count } = useSelector((state) => state.department)


    const handleAddCLick = () => {
        setAddCompOpen(true)
    }

    useEffect(() => {
        dispatch(getDepartments(filterData))
    }, [filterData])

    const handlePageChange = (e) => {
        setFilterData((p) => ({ ...p, limitBody: e.target.value, skipBody:0 }))
    }

    const borderStyle = { border: '1px solid black' }
    
    let finalCountPage = Math.ceil(count / filterData.limitBody)

    const arrOfFinalCountPage = Array.from({length: finalCountPage},(_,i) => i )


    const handlePageClick = (page) => {
        setFilterData((p) => ({...p, skipBody: page}))
    }


    const handleEdit = (d) => {
        setAddCompOpen(true)
        setEditId(d)
    }

    const handleDelete =async(d) => {
       await dispatch(deleteDepartmentInFrontend(d))
    }

    return (
        <div>

            {!addCompOpen ?

                <div>

                    <div style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center' }}>
                        <div>
                            <h3> Department </h3>
                        </div>

                        <div>
                            <input type='text' placeholder='Search By Name' />

                            <button onClick={handleAddCLick}> Add </button>
                        </div>
                    </div>

                    <table style={borderStyle}>
                        <tr>
                            <th style={borderStyle}> Name</th>
                            <th style={borderStyle}> CreatedAt</th>
                            <th style={borderStyle}> UpdatedAt</th>
                            <th style={borderStyle}> isActive</th>
                            <th style={borderStyle}> isDelete</th>
                        </tr>

                        {departments.map((d) => (
                            <tr>
                                <td style={borderStyle}> {d.name}</td>
                                <td style={borderStyle}> {d.createdAt}</td>
                                <td style={borderStyle}> {d.updatedAt}</td>
                                <td style={borderStyle}> {d.isActive ? 'true' : 'false'}</td>
                                <td style={borderStyle}> {d.isDeleted ? 'true' : 'false'}</td>
                                <td style={borderStyle}> <button onClick={() =>handleEdit(d._id)}> Edit </button></td>
                                <td style={borderStyle}> <button onClick={() => handleDelete(d._id)}> Delete </button></td>

                            </tr>)
                        )}
                    </table>

                    <div style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center' }}>

                        <div>
                            <h4> Rows Per Limit:</h4>
                        </div>

                        <div>
                            <select onChange={(e) => handlePageChange(e)} value={filterData.limitBody} >
                                <option> Select Limit </option>
                                {limitNumb.map((p) =>
                                    <option value={p}> {p} </option>

                                )}
                            </select>
                        </div>
                    </div>

                    {arrOfFinalCountPage.map((p) =>
                        // <button style={{}} onClick={() => handlePageClick(p)} > {p}  </button>
                        <button style={filterData.skipBody == p? {background:'red'}: {background:'green'}} onClick={() => handlePageClick(p)} > {p}  </button>

                    )}


                    <div style={{ display: 'flex' }}>
                        <h4> Total Page : {count}</h4>
                    </div>
                </div> : <DepartmentForm setEditId={setEditId} setAddCompOpen={setAddCompOpen} id={editId} />}


        </div>
    )
}

export default DepartmentList
