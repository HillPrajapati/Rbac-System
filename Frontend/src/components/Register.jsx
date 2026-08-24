import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const Register = () => {

  const [register, setRegister] = useState({ email: '', password: '', username: '', education: [] })
  const [educationObj, setEducationObj] = useState({ degree: '', institution: '', year: 0, cgpa: 0 })

  const navigate = useNavigate();

  const handleChange = (e) => {

    const { name, value } = e.target

    setRegister((p) => ({ ...p, [name]: value }))

  }

  const handleEducationChange = (e) => {

    const { name, value } = e.target

    setEducationObj((p) => ({ ...p, [name]: value }))

  }

  const handleAdd = () => {

    const obj = { degree: educationObj.degree, institution: educationObj.institution, year: educationObj.year, cgpa: educationObj.cgpa }

    setRegister((p) => ({ ...p, education: [...p.education, obj] }))
    setEducationObj({ degree: '', institution: '', year: 0, cgpa: 0 })
  }

  const handleRegister = async () => {

    const r = await axios.post('http://localhost:5000/api/register-login/register', register)
    setRegister({ email: '', password: '', username: '', education: [] })

    navigate('/login')
  }

  return (

    <div>

      <h1> Register Form </h1>

      <input type='text' placeholder='Enter Email' onChange={(e) => handleChange(e)} name='email' value={register.email} />

      <input type='text' placeholder='Enter UserName' onChange={(e) => handleChange(e)} name='username' value={register.username} />

      <input type='text' placeholder='Enter Password' onChange={(e) => handleChange(e)} name='password' value={register.password} />

      <h3> Education details</h3>

      <input type='text' placeholder='Degree' name='degree' value={educationObj.degree} onChange={(e) => handleEducationChange(e)} />

      <input type='text' placeholder='Institution' name='institution' value={educationObj.institution} onChange={(e) => handleEducationChange(e)} />

      <input type='number' placeholder='Year' name='year' value={educationObj.year} onChange={(e) => handleEducationChange(e)} />
      <input type='number' placeholder='CGPA' name='cgpa' value={educationObj.cgpa} onChange={(e) => handleEducationChange(e)} />

      <button onClick={handleAdd}> Add </button>

      {register.education.map((e) => (
        <>
          <h4> Degree:-{e.degree} - Institution:-{e.institution} - year:-{e.year} - CGPA:-{e.cgpa} </h4>
        </>
      ))}

      <br /><br />
      <button onClick={handleRegister}> Register </button>

    </div>
  )
}

export default Register

