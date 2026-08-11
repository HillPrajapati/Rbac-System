import axios from 'axios'
import React, { useState } from 'react'
import { useEffect } from 'react'

const Branch = ({ limitNumb }) => {

    const [allBranch, setAllBranch] = useState([])
    const [totalCount, setTotalCount] = useState(0)
    const [branchFilter, setBranchFilter] = useState({ limitBody: 1, skipBody: 0, sortBody: { name: 1 }, searchBody: {} })
    const [openDialogAdd, setOpenDialogAdd] = useState(false)
    const [dataId, setDataId] = useState('')

    const pageButton = Math.ceil(totalCount / branchFilter.limitBody)
    const arrPage = Array.from({ length: pageButton }, (_, i) => i)

    const tableForBranch = async (signal) => {
        try {
            const r = await axios.post(
                "http://localhost:5000/api/branch/getBranch",
                branchFilter,
                { signal }
            );

            setAllBranch(r.data.data);
            setTotalCount(r.data.count)

        } catch (err) {
            if (err.name === "CanceledError" || err.name === "AbortError") {
                console.log("Request cancelled");
            } else {
                console.error(err);
            }
        }
    };


    const handlePageLimit = async (e) => {

        setBranchFilter((p) => ({ ...p, limitBody: e.target.value }))

    }

    const handlePageClick = (c) => {
        setBranchFilter((p) => ({ ...p, skipBody: c }))
    }

    const handleInputChange = (e) => {
        setBranchFilter((p) => ({ ...p, searchBody: { name: e.target.value } }))
    }

    // useEffect(() => {
    //     tableForBranch()
    // }, [branchFilter])

    const handleBranchAdd = () => {
        setOpenDialogAdd(true)
    }

    const handleEdit = (s) => {

        setOpenDialogAdd(true)
        setDataId(s._id)
    }

    const handleDelete = async(s) => {

        setDataId(s._id)
        const r = await axios.post(`http://localhost:5000/api/branch/deleteBranch/${s._id}`, dataId)
        tableForBranch()
    }

    useEffect(() => {
        const controller = new AbortController();

        tableForBranch(controller.signal);
        console.log(allBranch)


        return () => {
            controller.abort(); // Cancels the request on unmount or before next effect
        };
    }, [branchFilter, openDialogAdd]);

    return (
        <div>
            {!openDialogAdd  &&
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
                            <h3> Branch </h3>
                        </div>

                        {/* Right side no div  */}
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>

                            <div>
                                <input type="text" placeholder="Search by name" onChange={(e) => handleInputChange(e)} />
                            </div>

                            <div>
                                <button onClick={handleBranchAdd}> Add Branch</button>

                                {/* {openDialogAdd == true && <AddBranchComponent/>} */}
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

                                {allBranch.map((s) => (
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

                            </tbody>
                        </table>

                        {/* //rows per page section */}
                        <div>

                            {/* //rows vadu section left side */}
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <div >
                                    <h4> Rows per Limit :-  </h4>
                                </div>

                                <div>
                                    <select onChange={(e) => handlePageLimit(e)}>
                                        {limitNumb.map((p) => (
                                            <option> {p} </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* //pagis and data rows vadu section right side */}
                            <div>

                                {arrPage.map((c) => (
                                    <button onClick={() => handlePageClick(c)}> {c} </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>}

            {openDialogAdd  && <AddBranchComponent setDataId={setDataId} dataId={dataId} setOpenDialogAdd={setOpenDialogAdd} />}
        </div>
    )
}

export default Branch


const AddBranchComponent = ({ setOpenDialogAdd, dataId, setDataId }) => {

    const isEdit = dataId.length > 0 ? true : false
    const [addObj, setAddObject] = useState({ name: '', isPrimary: false })

    const handleCheck = (e) => {
        setAddObject((p) => ({ ...p, isPrimary: e.target.checked }))
    }

    const handleInputChange = (e) => {
        setAddObject((p) => ({ ...p, name: e.target.value }))
    }

    const handleAdd = async () => {
        const r = await axios.post('http://localhost:5000/api/branch/createBranch', addObj)
        setOpenDialogAdd(false)
    }

    const handleEditting = async() => {
        const r = await axios.post(`http://localhost:5000/api/branch/updateBranch/${dataId}`, addObj)
      setOpenDialogAdd(false)        
    }

    const handleApiGetEdt = async () => {
        const r = await axios.post('http://localhost:5000/api/branch/getParticularBranch', { _id: dataId })
        setAddObject (r.data.data )
    }

    const handleClose = () => {
        setOpenDialogAdd(false)
        setDataId('')
    }

    useEffect(() => {
        isEdit && handleApiGetEdt()

    }, [isEdit])

    return (
        <>
            <button onClick={handleClose} > X </button>

            <input placeholder='Add Branch' value={addObj.name} onChange={(e) => handleInputChange(e)} />

            <label>
                <input type='checkbox' checked={addObj.isPrimary} value={addObj.isPrimary} onChange={(e) => handleCheck(e)} /> IsPrimary
            </label>

            {isEdit ? <button onClick={handleEditting}> Edit </button>
                :
                <button onClick={handleAdd}> Add </button>}
        </>
    )
}
