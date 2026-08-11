import React, { useEffect, useState } from 'react'
import axios from 'axios'
import DialogBoxAddSchool from './DialogBoxAddSchool'
import SchoolList from './SchoolList'

const School = ({ limitNumb }) => {

    const [getBodies, setGetBodies] = useState({ limitBody: 3, skipBody: 0, sortBody: { name: 1 }, searchBody: {} })
    const [school, setSchool] = useState([])
    const [schoolRecord, setSchoolRecord] = useState(0)
    const [addOpenComp, setAddOpenComp] = useState(false)
    const [loading, setLoading] = useState(false)
    const [dataId, setDataId] = useState('')

    const TotalCount = Math.ceil(schoolRecord / getBodies?.limitBody)

    const arrCount = Array.from({ length: TotalCount }, (_, i) => i)

    const tableData = async () => {
        setLoading(true)

        const x = await axios.post('http://localhost:5000/api/schools/getSchool', getBodies)
        // console.log(x.data.data)
        setSchool(x.data.data)
        // console.log(x.count)

        setSchoolRecord(x.data.count)
        setLoading(false)
    }

    const handleNameSearch = (e) => {

        setGetBodies((p) => ({ ...p, searchBody: { ...p.searchBody, name: e.target.value }, skipBody: 0 }))
    }
    const handleSelectPage = (e) => {
        setGetBodies((p) => ({ ...p, limitBody: e.target.value, skipBody: 0 }))

    }

    const handlePageButton = (d) => {
        setGetBodies((p) => ({ ...p, skipBody: d }))
    }

    const handleAddSchoolComp = () => {
        setAddOpenComp(true)
    }


    // useEffect(() => {
    //     console.log('>>>>>>>>>>>>>>>>>>', school)
    // }, [school])

    useEffect(() => {
        tableData()
    }, [getBodies, addOpenComp])

    return (
        <>
        {loading && <h1> Loading....</h1>}
            { !loading && ( addOpenComp == false ? 
             <SchoolList setDataId={setDataId} handleNameSearch={handleNameSearch} getBodies={getBodies} handleAddSchoolComp={handleAddSchoolComp} school={school} handleSelectPage={handleSelectPage} limitNumb={limitNumb} TotalCount={TotalCount} arrCount={arrCount} getBodies={getBodies} handlePageButton={handlePageButton}  /> 
            : <DialogBoxAddSchool setDataId={setDataId} dataId={dataId} setAddOpenComp={setAddOpenComp} setSchool={setSchool} />)
               }
        </>
    )
}

export default School
