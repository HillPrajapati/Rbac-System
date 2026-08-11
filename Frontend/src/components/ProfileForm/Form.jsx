import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const Form = ({setAddCompOpen}) => {

    const [formObj, setFormObj] = useState({ email: '', password: '', username: '', memborship: [], education: [] })
    //memborship
    const [role, setRole] = useState('')
    const [depart, setDepart] = useState('')
    const [primary, setPrimary] = useState(false)
    const [error, setError] = useState('')
    const [passwordVisible, setPasswordVisible] = useState(false)
    //education
    const [degree, setDegree] = useState('')
    const [institution, setInstitution] = useState('')
    const [year, setYear] = useState(0)
    const [cgpa, setCgpa] = useState(0)
    //rolelistapi
    const [roleList, setRoleList] = useState([])


    const handleChange = (e) => {

        const { name, value } = e.target

        setFormObj((p) => ({ ...p, [name]: value }))
    }

    const handleSelectorChange = (e) => {

        // const{ name, value} = e.target

        setRole(e.target.value)

        // setFormObj((p) => ({...p, roleDepartArr:[...roleDepartArr, {[name]: value}]}))
    }

    const handleDepartChange = (e) => {

        setDepart(e.target.value)
    }

    const handlePrimary = (e) => {
        setPrimary(e.target.checked)
        console.log(primary)
    }


    const handleAddStore = () => {

        const obj = { roleId: role, departmentId: depart, isPrimary: primary }

        let f = formObj.memborship.find(m => m.roleId == role && m.departmentId == depart)
        if (!f) {
            setFormObj((p) => ({ ...p, memborship: [...p.memborship, obj] }))
        }

        else {
            setError('This role and department is already exists')
        }
        setRole('')
        setDepart('')
        setPrimary(false)
    }

    const handleEducationAddStore = () => {

        const eObject = { degree: degree, institution: institution, year: year, cgpa: cgpa }

        const h = formObj.education.find(e => e.degree == degree && e.institution == institution && e.year == year)

        if (h) {
            return setError('This Education detail is already exists')
        }
        else {
            setFormObj((p) => ({ ...p, education: [...p.education, eObject] }))

        }
        setDegree('')
        setInstitution('')
        setCgpa(0)
        setYear(0)
    }

    const handleSave = async () => {

        const r = await axios.post('http://localhost:5000/api/userProfile/createUserProfile', formObj)
        console.log(r)
    }

    const roleListApi = async () => {

        const x = await axios.post('http://localhost:5000/api/role/getRole')
        setRoleList(x.data.data)
    }

    useEffect(() => {

        roleListApi()
    }, [])


    return (
        <div>

            <h2> Profile Details </h2>

            <button onClick={() => setAddCompOpen(false)}> FormClose </button>


            <input type='text' placeholder='Email' name='email' value={formObj.email} onChange={(e) => handleChange(e)} />
            <br />
            <br />
            <input type={passwordVisible ? 'text' : 'password'} placeholder='Password' name='password' value={formObj.password} onChange={(e) => handleChange(e)} />

            <button onClick={() => setPasswordVisible((p) => !p)}> {passwordVisible ? 'Hide' : 'show'} </button>

            <br />
            <br />
            <input type='text' placeholder='userName' name='username' value={formObj.username} onChange={(e) => handleChange(e)} />
            <br />
            <br />

            <select onChange={(e) => handleSelectorChange(e)} name='roleId' value={role}>
                <option> Select Role</option>
                {roleList.map((r) => 
                <>
                <option value={r._id}> {r.name} </option>
                </>)}
            </select>

            <select onChange={(e) => handleDepartChange(e)} name='departmentId' value={depart}>
                <option> Select Department</option>
                <option value={'DA'}> DA </option>
                <option value={'DB'}> DB </option>
            </select>


            <label>
                <input type='checkbox' checked={primary} onChange={(e) => handlePrimary(e)} /> IsPrimary
            </label>

            <button onClick={handleAddStore}> Add </button>
            <br /><br />


            {formObj.memborship.map((d) => (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div> {d.roleId}</div>
                    <div> {d.departmentId}</div>
                    <div> {d.isPrimary ? 'true' : 'false'}</div>
                </div>
            ))}

            <h2> Education Details </h2>

            <input type='text' placeholder='Institution' name='institution' value={institution} onChange={(e) => setInstitution(e.target.value)} />
            <input type='text' placeholder='Degree' name='degree' value={degree} onChange={(e) => setDegree(e.target.value)} />
            <input type='number' placeholder='year' name='year' value={year} onChange={(e) => setYear(e.target.value)} />
            <input type='number' placeholder='cgpa' name='cgpa' value={cgpa} onChange={(e) => setCgpa(e.target.value)} />

            <button onClick={handleEducationAddStore}> Add </button>

            {formObj.education.map((e) => (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>

                    <div> {e.degree} </div>
                    <div> {e.institution} </div>
                    <div> {e.year} </div>
                    <div> {e.cgpa} </div>
                </div>
            ))}

            <br /><br />
            {error.length !== 0 && <div style={{ color: 'red' }}> {error} </div>}

            <button onClick={() => setError('')}> Err Close </button>

            <button onClick={handleSave}> Save </button>

        </div>
    )
}

export default Form
