import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const SchoolList = ({setDataId, setSchoolParticularData, handleNameSearch, handleAddSchoolComp, school, handleSelectPage, limitNumb, TotalCount, arrCount, getBodies, handlePageButton }) => {


    const handleEdit = (s) => {
         handleAddSchoolComp()
         setDataId(s._id)
    }

    const handleDelete = (s) => {

    } 
 

  return (
    <div>
                <div
                    style={{
                        flex: 1,
                        padding: "20px",
                    }}
                >

                    {/* andar nano navbar no div */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                        {/* left side no div main title */}
                        <div>
                            <h3> School </h3>
                        </div>

                        {/* Right side no div  */}
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>

                            <div>
                                <input type="text" placeholder="Search by name" onChange={(e) => handleNameSearch(e)} />
                            </div>

                            <div>
                                <button onClick={handleAddSchoolComp}> Add </button>

                            </div>
                        </div>
                    </div>

                    {/* table */}

                    <div style={{ padding: '5%' }}>

                        <table
                            style={{
                                borderCollapse: "collapse",
                                width: "80%",
                            }}
                        >
                            <thead>
                                <tr>

                                    <th style={{ border: "1px solid black", padding: "8px" }}>Name</th>
                                    <th style={{ border: "1px solid black", padding: "8px" }}>CreatedAt</th>
                                    <th style={{ border: "1px solid black", padding: "8px" }}>UpdatedAt</th>
                                    <th style={{ border: "1px solid black", padding: "8px" }}>isActive</th>
                                    <th style={{ border: "1px solid black", padding: "8px" }}>isDelete</th>

                                </tr>
                            </thead>

                            <tbody>

                                {/* <td style={{ border: "1px solid black", padding: "8px" }}>John</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}>Active</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}>34</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}>Manager</td> */}
                                {school.map((s) => (
                                    <tr>
                                        <td style={{ border: "1px solid black", padding: "8px" }}>{s.name}</td>
                                        <td style={{ border: "1px solid black", padding: "8px" }}>{s.createdAt}</td>
                                        <td style={{ border: "1px solid black", padding: "8px" }}>{s.updatedAt}</td>
                                        <td style={{ border: "1px solid black", padding: "8px" }}>{s.isActive === true ? 'true' : 'false'}</td>
                                        <td style={{ border: "1px solid black", padding: "8px" }}>{s.isDeleted === true ? 'true' : 'false'}</td>
                                          <td style={{ border: "1px solid black", padding: "8px" }}> <button onClick={() => handleEdit(s)}>Edit</button> </td>
                                        <td style={{ border: "1px solid black", padding: "8px" }}> <button onClick={() => handleDelete(s)}>Delete</button> </td>

                                    </tr>

                                ))}
                                {/* <td style={{ border: "1px solid black", padding: "8px" }}> <button> Edit </button> <button> Delete</button></td> */}





                            </tbody>
                        </table>

                        {/* //rows per page section */}
                        <div>

                            {/* //rows vadu section left side */}
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <div >
                                    <h4> Rows per limit :-  </h4>
                                </div>

                                <div>
                                    <select onChange={(e) => handleSelectPage(e)} value={getBodies?.limitBody}>
                                        {limitNumb.map((p) => (
                                            <option value={p}> {p} </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* //pagis and data rows vadu section right side */}
                            <div>

                                <h4> TOtal Page: {TotalCount} </h4>


                                {arrCount.map((d) => (
                                    d == getBodies.skipBody ?
                                        <button style={{ background: 'red' }} onClick={() => handlePageButton(d)}>{d}</button>
                                        : <button onClick={() => handlePageButton(d)}>{d}</button>

                                ))}

                            </div>
                        </div>
                    </div>
                </div>
            </div> 
  )
}

export default SchoolList
