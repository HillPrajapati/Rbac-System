import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getLoginFrontend } from '../Slice/LoginSlice'
import { useNavigate } from 'react-router-dom'


const Login = () => {

    const [login, setLogin] = useState({ email: '', password: '' })

    const dispatch = useDispatch()
    const navigate = useNavigate();

    const { token, userData } = useSelector((state) => {
        
            console.log(state.Login)
            return state.Login
        
    })


    const handleChange = (e) => {

        const { name, value } = e.target

        setLogin((p) => ({ ...p, [name]: value }))

    }

    const handleLogin = async () => {

        await dispatch(getLoginFrontend(login))
        console.log('>>>>>>>>>>>>>>>>',token)
        localStorage.setItem('Token',token)
        navigate('/page')
        setLogin({ email: '', password: '' })
    }

    return (
        <div>

            <h1> Login Form </h1>

            <input type='text' placeholder='Enter Email' value={login.email} name='email' onChange={(e) => handleChange(e)} />

            <input type='text' placeholder='Enter Password' value={login.password} name='password' onChange={(e) => handleChange(e)} />

            <button onClick={handleLogin}> Login </button>

        </div>
    )
}

export default Login
